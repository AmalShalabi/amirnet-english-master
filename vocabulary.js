/* =========================================================
   AMIRNET English Master — vocabulary.js
   1) Store: localStorage persistence (shared by all modules)
   2) Vocab: spaced repetition, filters, word of the day,
      daily challenge, personal lists
   3) Speech: browser speech synthesis
   ========================================================= */
(function (g) {
  'use strict';
  var D = g.AMIR_DATA;
  var KEY = 'amirnet-master-v1';
  var DAY = 86400000;

  /* ------------------------- Utilities ------------------------- */
  var U = g.U = {
    today: function (d) {
      d = d || new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    },
    hash: function (str) {
      var h = 2166136261;
      for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return h >>> 0;
    },
    rng: function (seed) {
      return function () {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    shuffle: function (arr, rand) {
      rand = rand || Math.random;
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    },
    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    pct: function (a, b) { return b ? Math.round((a / b) * 100) : 0; },
    fmtTime: function (secs) {
      secs = Math.max(0, Math.round(secs));
      var m = Math.floor(secs / 60), s = secs % 60;
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
  };

  /* ------------------------- Store ------------------------- */
  var DEFAULT_EXAM = [
    { type: 'sc', count: 4, minutes: 4 },
    { type: 'sc', count: 4, minutes: 4 },
    { type: 'rc', count: 1, minutes: 15 },
    { type: 'rs', count: 3, minutes: 6 },
    { type: 'rs', count: 3, minutes: 6 },
    { type: 'sc', count: 4, minutes: 4 }
  ];
  function fresh() {
    return {
      v: 1, created: Date.now(),
      words: {}, myWords: [], lists: {},
      q: {}, mistakes: {}, bookmarks: {},
      history: [], days: {},
      settings: { goalQ: 20, goalW: 10, newPerDay: 15, rate: 0.9, accent: 'en-US', exam: DEFAULT_EXAM.map(function (s) { return Object.assign({}, s); }) },
      challenge: null
    };
  }
  var memoryOnly = false;
  var Store = g.Store = {
    DEFAULT_EXAM: DEFAULT_EXAM,
    state: null,
    load: function () {
      var s = null;
      try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { memoryOnly = true; }
      var base = fresh();
      if (s && typeof s === 'object') {
        Object.keys(base).forEach(function (k) { if (s[k] === undefined) s[k] = base[k]; });
        s.settings = Object.assign(base.settings, s.settings || {});
        if (!Array.isArray(s.settings.exam) || !s.settings.exam.length) s.settings.exam = base.settings.exam;
      } else s = base;
      this.state = s;
      return s;
    },
    save: function () {
      if (memoryOnly) return false;
      try { localStorage.setItem(KEY, JSON.stringify(this.state)); return true; }
      catch (e) { memoryOnly = true; return false; }
    },
    available: function () { return !memoryOnly; },
    reset: function () { this.state = fresh(); this.save(); },
    exportJSON: function () { return JSON.stringify(this.state, null, 1); },
    importJSON: function (text) {
      var obj = JSON.parse(text);
      if (!obj || typeof obj !== 'object' || !obj.words || !obj.q) throw new Error('bad file');
      localStorage.setItem(KEY, JSON.stringify(obj));
      this.load();
    },
    day: function (date) {
      var k = date || U.today();
      var d = this.state.days[k];
      if (!d) d = this.state.days[k] = { q: 0, ok: 0, w: 0 };
      return d;
    },
    logActivity: function (kind, n, ok) {
      var d = this.day();
      if (kind === 'q') { d.q += n || 1; d.ok += ok || 0; }
      else d.w += n || 1;
    },
    streak: function () {
      var days = this.state.days, n = 0, dt = new Date();
      var active = function (k) { var d = days[k]; return d && (d.q > 0 || d.w > 0); };
      if (!active(U.today(dt))) dt = new Date(dt.getTime() - DAY);
      while (active(U.today(dt))) { n++; dt = new Date(dt.getTime() - DAY); }
      return n;
    }
  };

  /* ------------------------- Vocabulary engine ------------------------- */
  var INTERVALS = [0, 1, 2, 4, 8, 16, 35]; // days per Leitner box
  var Vocab = g.Vocab = {
    all: function () { return D.vocab; },
    get: function (id) { return D.byId[id]; },
    st: function (id) { return Store.state.words[id] || null; },
    ensure: function (id) {
      var w = Store.state.words;
      if (!w[id]) w[id] = { b: 0, due: 0, learned: false, fav: false, diff: false, seen: 0, ok: 0, bad: 0, last: 0 };
      return w[id];
    },
    isLearned: function (id) { var s = this.st(id); return !!(s && s.learned); },
    isDue: function (id) { var s = this.st(id); return !!(s && s.seen > 0 && s.due <= Date.now()); },
    toggle: function (id, field) {
      var s = this.ensure(id);
      s[field] = !s[field];
      if (field === 'learned' && s.learned) { s.b = Math.max(s.b, 3); s.due = Date.now() + INTERVALS[s.b] * DAY; s.diff = false; Store.logActivity('w'); }
      if (field === 'diff' && s.diff) { s.learned = false; s.b = Math.min(s.b, 1); s.due = Date.now(); }
      Store.save();
      return s[field];
    },
    /* rating: 0 again, 1 hard, 2 good, 3 easy */
    rate: function (id, rating) {
      var s = this.ensure(id), now = Date.now();
      s.seen++; s.last = now;
      if (rating === 0) { s.bad++; s.b = 0; s.due = now + 60 * 1000; }
      else {
        s.ok++;
        if (rating === 1) s.b = Math.max(1, s.b);
        if (rating === 2) s.b = Math.min(INTERVALS.length - 1, s.b + 1);
        if (rating === 3) s.b = Math.min(INTERVALS.length - 1, s.b + 2);
        var days = INTERVALS[s.b] * (rating === 1 ? 0.5 : 1);
        if (s.diff) days = days / 2;            // difficult words come back sooner
        s.due = now + Math.max(days, 0.4) * DAY;
        if (s.b >= 4 && !s.diff) s.learned = true; // mastered through review
      }
      Store.logActivity('w');
      Store.save();
    },
    addMyWord: function (id) {
      var m = Store.state.myWords;
      if (id && m.indexOf(id) < 0) { m.push(id); this.ensure(id); return true; }
      return false;
    },
    counts: function () {
      var w = Store.state.words, learned = 0, due = 0, diff = 0, fav = 0, revise = {};
      var now = Date.now();
      Object.keys(w).forEach(function (id) {
        var s = w[id];
        if (s.learned) learned++;
        if (s.fav) fav++;
        if (s.diff) { diff++; revise[id] = 1; }
        if (s.seen > 0 && s.due <= now) { due++; revise[id] = 1; }
      });
      return { learned: learned, due: due, diff: diff, fav: fav, revise: Object.keys(revise).length };
    },
    filter: function (opt) {
      opt = opt || {};
      var q = (opt.search || '').trim().toLowerCase();
      var self = this, mine = Store.state.myWords, list = opt.list ? (Store.state.lists[opt.list] || []) : null;
      return D.vocab.filter(function (v) {
        if (opt.category && String(v.categoryIndex) !== String(opt.category)) return false;
        if (opt.level && v.level !== opt.level) return false;
        if (list && list.indexOf(v.id) < 0) return false;
        var s = self.st(v.id);
        switch (opt.status) {
          case 'new': if (s && (s.seen || s.learned)) return false; break;
          case 'learned': if (!s || !s.learned) return false; break;
          case 'fav': if (!s || !s.fav) return false; break;
          case 'diff': if (!s || !s.diff) return false; break;
          case 'due': if (!(s && ((s.seen > 0 && s.due <= Date.now()) || s.diff))) return false; break;
          case 'mine': if (mine.indexOf(v.id) < 0) return false; break;
        }
        if (q) {
          var hay = (v.word + ' ' + v.arabic + ' ' + v.synonyms.join(' ') + ' ' + v.antonyms.join(' ')).toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });
    },
    /* Spaced-repetition review queue */
    queue: function (opt) {
      opt = opt || {};
      var now = Date.now(), self = this;
      var pool = opt.ids ? opt.ids.map(function (id) { return D.byId[id]; }).filter(Boolean) : this.filter(opt);
      if (opt.ids || opt.anyOrder) return U.shuffle(pool).slice(0, opt.limit || 30);
      var due = [], fresh = [];
      pool.forEach(function (v) {
        var s = self.st(v.id);
        if (s && s.seen > 0) { if (s.due <= now || s.diff) due.push(v); }
        else if (!s || !s.learned) fresh.push(v);
      });
      due.sort(function (a, b) {
        var sa = self.st(a.id), sb = self.st(b.id);
        if (sa.diff !== sb.diff) return sa.diff ? -1 : 1;
        if (sa.b !== sb.b) return sa.b - sb.b;
        return sa.due - sb.due;
      });
      var lvl = { B1: 0, B2: 1, C1: 2 };
      fresh.sort(function (a, b) { return (lvl[a.level] - lvl[b.level]) || (a.id - b.id); });
      var newToday = Store.state.settings.newPerDay || 15;
      return due.slice(0, opt.limit || 40).concat(fresh.slice(0, newToday));
    },
    wordOfDay: function () {
      var r = U.rng(U.hash('wotd' + U.today()));
      var pool = D.vocab.filter(function (v) { return v.level !== 'B1' && !Vocab.isLearned(v.id); });
      if (!pool.length) pool = D.vocab;
      return pool[Math.floor(r() * pool.length)];
    },
    /* 10-question daily challenge, identical for the whole day */
    dailyChallenge: function () {
      var r = U.rng(U.hash('challenge' + U.today()));
      var picks = U.shuffle(D.vocab, r).slice(0, 10);
      return picks.map(function (v, i) {
        var sameCat = D.vocab.filter(function (x) { return x.categoryIndex === v.categoryIndex && x.id !== v.id; });
        var distract = U.shuffle(sameCat, r).slice(0, 3);
        var toArabic = i % 2 === 0;
        var opts = U.shuffle([v].concat(distract), r);
        return {
          word: v, toArabic: toArabic,
          prompt: toArabic ? v.word : v.arabic,
          options: opts.map(function (o) { return toArabic ? o.arabic : o.word; }),
          answer: opts.indexOf(v)
        };
      });
    },
    /* Personal lists */
    createList: function (name) {
      name = (name || '').trim();
      if (!name || Store.state.lists[name]) return false;
      Store.state.lists[name] = []; Store.save(); return true;
    },
    deleteList: function (name) { delete Store.state.lists[name]; Store.save(); },
    addToList: function (name, id) {
      var l = Store.state.lists[name]; if (!l) return false;
      if (l.indexOf(id) < 0) { l.push(id); this.ensure(id); Store.save(); return true; }
      return false;
    },
    removeFromList: function (name, id) {
      var l = Store.state.lists[name]; if (!l) return;
      var i = l.indexOf(id); if (i >= 0) l.splice(i, 1); Store.save();
    },
    categoryProgress: function () {
      return D.categories.map(function (name, i) {
        var ids = D.vocab.filter(function (v) { return v.categoryIndex === i + 1; });
        var learned = ids.filter(function (v) { return Vocab.isLearned(v.id); }).length;
        return { index: i + 1, name: name, total: ids.length, learned: learned };
      });
    }
  };

  /* ------------------------- Speech ------------------------- */
  var Speech = g.Speech = {
    ok: typeof g.speechSynthesis !== 'undefined' && typeof g.SpeechSynthesisUtterance !== 'undefined',
    speak: function (text) {
      if (!this.ok) return false;
      try {
        g.speechSynthesis.cancel();
        var u = new g.SpeechSynthesisUtterance(text);
        var accent = (Store.state && Store.state.settings.accent) || 'en-US';
        u.lang = accent;
        u.rate = (Store.state && Store.state.settings.rate) || 0.9;
        var voices = g.speechSynthesis.getVoices() || [];
        var v = voices.find(function (x) { return x.lang === accent; }) || voices.find(function (x) { return /^en/i.test(x.lang); });
        if (v) u.voice = v;
        g.speechSynthesis.speak(u);
        return true;
      } catch (e) { return false; }
    }
  };
  if (Speech.ok) { try { g.speechSynthesis.getVoices(); } catch (e) { /* ignore */ } }
})(window);
