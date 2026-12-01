/* =========================================================
   AMIRNET English Master — questions.js
   Question bank access, filtering, session & mock-exam
   builders, answer recording, statistics and level estimate.
   ========================================================= */
(function (g) {
  'use strict';
  var D = g.AMIR_DATA, U = g.U, Store = g.Store, Vocab = g.Vocab;

  var TYPE_OF = { 'sentence-completion': 'sc', 'restatement': 'rs', 'reading': 'rc' };
  var LISTS = function () { return { sc: D.sentenceCompletion, rs: D.restatements, rc: D.readingQuestions }; };
  var LEVEL_ORDER = { B1: 0, B2: 1, C1: 2 };

  var QBank = g.QBank = {
    TYPE_NAMES: { sc: 'إكمال الجمل', rs: 'إعادة الصياغة', rc: 'الفهم المقروء' },
    LEVEL_NAMES: { B1: 'متوسط', B2: 'فوق المتوسط', C1: 'متقدّم' },
    RC_TYPE_NAMES: {
      'Main idea': 'الفكرة الرئيسية', 'Specific information': 'معلومة محدّدة', 'Inference': 'استنتاج',
      'Vocabulary in context': 'مفردات في السياق', "Author's purpose": 'هدف الكاتب',
      "Author's conclusion": 'استنتاج الكاتب', "Author's attitude": 'موقف الكاتب'
    },
    STRUCTURE_NAMES: {
      'Cause and effect': 'السبب والنتيجة', 'Contrast and concession': 'التناقض والتنازل',
      'Conditional sentences': 'الجمل الشرطية', 'Passive and active voice': 'المبني للمعلوم والمجهول',
      'Comparisons': 'المقارنة', 'Negation': 'النفي', 'Relative clauses': 'جمل الصلة',
      'Synonyms and paraphrasing': 'المرادفات وإعادة الصياغة', 'Academic expressions': 'تعابير أكاديمية',
      'Complex sentence structures': 'تراكيب معقّدة (قلب، توكيد)'
    },
    TOPIC_NAMES: {
      Biology: 'علم الأحياء', Medicine: 'الطب', Psychology: 'علم النفس', History: 'التاريخ', Technology: 'التكنولوجيا',
      Environment: 'البيئة', Astronomy: 'علم الفلك', Sociology: 'علم الاجتماع', Economics: 'الاقتصاد', Education: 'التربية والتعليم'
    },
    typeOf: function (q) { return TYPE_OF[q.type]; },
    get: function (id) { return D.questionById[id]; },
    passage: function (pid) { return D.passages[pid - 1]; },
    qst: function (id) { return Store.state.q[id] || null; },

    filter: function (type, opt) {
      opt = opt || {};
      var st = Store.state, list = LISTS()[type] || [];
      return list.filter(function (q) {
        if (opt.level && q.level !== opt.level) return false;
        if (opt.structure && q.structure !== opt.structure) return false;
        if (opt.topic && QBank.passage(q.passageId).topic !== opt.topic) return false;
        var s = st.q[q.id];
        switch (opt.source) {
          case 'new': if (s && s.n) return false; break;
          case 'mistakes': if (!st.mistakes[q.id]) return false; break;
          case 'bookmarks': if (!st.bookmarks[q.id]) return false; break;
        }
        return true;
      });
    },

    /* Build a practice session. Returns {type, items:[qid...], groups:[{pid,qids}] (rc only)} */
    buildSession: function (type, opt) {
      opt = opt || {};
      var pool = this.filter(type, opt);
      if (opt.ids) pool = opt.ids.map(function (id) { return D.questionById[id]; }).filter(Boolean);
      if (!pool.length) return null;
      if (type === 'rc') {
        var byP = {};
        pool.forEach(function (q) { (byP[q.passageId] = byP[q.passageId] || []).push(q.id); });
        var pids = Object.keys(byP).map(Number);
        if (opt.order === 'random') pids = U.shuffle(pids);
        else pids.sort(function (a, b) {
          return (LEVEL_ORDER[QBank.passage(a).level] - LEVEL_ORDER[QBank.passage(b).level]) || (a - b);
        });
        if (opt.count && opt.count !== 'all') pids = pids.slice(0, +opt.count);
        var groups = pids.map(function (pid) { return { pid: pid, qids: byP[pid] }; });
        return { type: 'rc', groups: groups, items: groups.reduce(function (a, gr) { return a.concat(gr.qids); }, []) };
      }
      if (opt.order === 'random') pool = U.shuffle(pool);
      else pool = pool.slice().sort(function (a, b) {
        var sa = Store.state.q[a.id], sb = Store.state.q[b.id];
        // progressive: easier levels first; within a level, unseen questions first
        return (LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]) || ((sa && sa.n ? 1 : 0) - (sb && sb.n ? 1 : 0)) || (a.id - b.id);
      });
      if (opt.count && opt.count !== 'all') pool = pool.slice(0, +opt.count);
      return { type: type, items: pool.map(function (q) { return q.id; }) };
    },

    /* Mixed random practice (sentence completion + restatements) */
    buildRandom: function (n) {
      var pool = U.shuffle(D.sentenceCompletion.concat(D.restatements)).slice(0, n || 10);
      return { type: 'mix', items: pool.map(function (q) { return q.id; }) };
    },

    /* Mock exam following the configurable structure */
    buildMock: function (config) {
      var used = {}, st = Store.state;
      var pick = function (list, n) {
        var unseen = U.shuffle(list.filter(function (q) { return !used[q.id] && !(st.q[q.id] && st.q[q.id].n); }));
        var seen = U.shuffle(list.filter(function (q) { return !used[q.id] && st.q[q.id] && st.q[q.id].n; }));
        var chosen = unseen.concat(seen).slice(0, n);
        chosen.forEach(function (q) { used[q.id] = 1; });
        // present each section from easier to harder
        chosen.sort(function (a, b) { return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]; });
        return chosen.map(function (q) { return q.id; });
      };
      var usedP = {};
      var sections = config.map(function (sec) {
        var count = Math.max(1, +sec.count || 1), minutes = Math.max(1, +sec.minutes || 1);
        if (sec.type === 'rc') {
          var ps = U.shuffle(D.passages.filter(function (p) { return !usedP[p.id]; }));
          ps.sort(function (a, b) {
            var na = a.questionIds.some(function (id) { return st.q[id] && st.q[id].n; }) ? 1 : 0;
            var nb = b.questionIds.some(function (id) { return st.q[id] && st.q[id].n; }) ? 1 : 0;
            return na - nb;
          });
          var chosen = ps.slice(0, Math.min(count, 3));
          chosen.forEach(function (p) { usedP[p.id] = 1; });
          return { type: 'rc', minutes: minutes, groups: chosen.map(function (p) { return { pid: p.id, qids: p.questionIds.slice() }; }),
            items: chosen.reduce(function (a, p) { return a.concat(p.questionIds); }, []) };
        }
        return { type: sec.type, minutes: minutes, items: pick(sec.type === 'sc' ? D.sentenceCompletion : D.restatements, count) };
      }).filter(function (s) { return s.items.length; });
      return { sections: sections };
    },

    /* Record one answer. Returns true if correct. */
    record: function (qid, choice) {
      var q = D.questionById[qid]; if (!q) return false;
      var st = Store.state, ok = choice === q.correctAnswer;
      var s = st.q[qid] || (st.q[qid] = { n: 0, ok: 0, bad: 0, last: 0, lastOk: false, lastChoice: null });
      s.n++; s.last = Date.now(); s.lastOk = ok; s.lastChoice = choice;
      if (ok) { s.ok++; if (st.mistakes[qid]) delete st.mistakes[qid]; }
      else { s.bad++; st.mistakes[qid] = Date.now(); }
      // automatically collect the related vocabulary into "my words"
      (q.vocabularyIds || []).forEach(function (id) { Vocab.addMyWord(id); });
      Store.logActivity('q', 1, ok ? 1 : 0);
      return ok;
    },
    toggleBookmark: function (qid) {
      var b = Store.state.bookmarks;
      if (b[qid]) delete b[qid]; else b[qid] = Date.now();
      Store.save();
      return !!b[qid];
    },
    removeMistake: function (qid) { delete Store.state.mistakes[qid]; Store.save(); },

    totals: function () {
      var n = 0, ok = 0, st = Store.state.q;
      Object.keys(st).forEach(function (id) { n += st[id].n; ok += st[id].ok; });
      return { answered: n, correct: ok, accuracy: U.pct(ok, n), unique: Object.keys(st).length };
    },

    /* Accuracy grouped by an arbitrary key */
    breakdown: function (keyFn, list) {
      var st = Store.state.q, out = {};
      (list || D.allQuestions).forEach(function (q) {
        var s = st[q.id]; if (!s || !s.n) return;
        var k = keyFn(q); if (!k) return;
        var o = out[k] || (out[k] = { n: 0, ok: 0 });
        o.n += s.n; o.ok += s.ok;
      });
      Object.keys(out).forEach(function (k) { out[k].acc = U.pct(out[k].ok, out[k].n); });
      return out;
    },
    weaknesses: function () {
      var items = [];
      var add = function (label, obj, route) {
        Object.keys(obj).forEach(function (k) {
          if (obj[k].n >= 3) items.push({ label: label(k), acc: obj[k].acc, n: obj[k].n, route: route(k) });
        });
      };
      add(function (k) { return QBank.TYPE_NAMES[k]; }, this.breakdown(function (q) { return TYPE_OF[q.type]; }), function (k) { return k; });
      add(function (k) { return 'إعادة الصياغة: ' + (QBank.STRUCTURE_NAMES[k] || k); }, this.breakdown(function (q) { return q.structure; }, D.restatements), function () { return 'rs'; });
      add(function (k) { return 'الفهم المقروء: ' + (QBank.RC_TYPE_NAMES[k] || k); }, this.breakdown(function (q) { return q.questionType; }, D.readingQuestions), function () { return 'rc'; });
      add(function (k) { return 'المستوى ' + k; }, this.breakdown(function (q) { return q.level; }), function () { return 'sc'; });
      items.sort(function (a, b) { return a.acc - b.acc; });
      return items;
    },
    /* Practice level estimate (NOT an official AMIRNET score) */
    levelEstimate: function () {
      var by = this.breakdown(function (q) { return q.level; });
      var level = null;
      ['B1', 'B2', 'C1'].forEach(function (L) { if (by[L] && by[L].n >= 8 && by[L].acc >= 70) level = L; });
      if (!level) {
        var t = this.totals();
        if (t.answered < 10) return { code: '—', name: 'ابدأ التدريب لتحديد مستواك' };
        return { code: 'A2+', name: 'أساسي — ركّز على المستوى B1' };
      }
      return { code: level, name: this.LEVEL_NAMES[level] };
    },
    addHistory: function (entry) {
      entry.date = Date.now();
      Store.state.history.unshift(entry);
      if (Store.state.history.length > 200) Store.state.history.length = 200;
      Store.save();
    }
  };
})(window);
