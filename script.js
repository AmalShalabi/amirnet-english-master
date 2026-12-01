/* =========================================================
   AMIRNET English Master — script.js
   UI: router, dashboard, vocabulary, practice sessions,
   mock exam, mistakes notebook, statistics, settings.
   ========================================================= */
(function () {
  'use strict';
  var D = AMIR_DATA.finalize();
  Store.load();
  var esc = U.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var view = $('#view');
  var LETTERS = ['A', 'B', 'C', 'D'];
  var NITE = {
    main: 'https://www.nite.org.il/other-tests/amirnet/',
    tips: 'https://www.nite.org.il/other-tests/amirnet/tips/?lang=en',
    tipsAr: 'https://www.nite.org.il/other-tests/amirnet/tips/?lang=ar',
    practice: 'https://www.nite.org.il/other-tests/amirnet/practice-test/'
  };

  /* =================== Small helpers =================== */
  function ic(name, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function en(t, cls) { return '<span class="en ' + (cls || '') + '" dir="ltr">' + esc(t) + '</span>'; }
  function lvl(L) { return '<span class="badge ' + esc(L) + '" dir="ltr">' + esc(L) + '</span>'; }
  function bar(p, cls) { return '<div class="bar ' + (cls || '') + '"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></div>'; }
  function attr(o) { return Object.keys(o).map(function (k) { return 'data-' + k + '="' + esc(o[k]) + '"'; }).join(' '); }
  function iconBtn(icon, act, data, cls, label) {
    return '<button type="button" class="icon-btn ' + (cls || '') + '" data-act="' + act + '" ' + attr(data || {}) + ' aria-label="' + esc(label || '') + '" title="' + esc(label || '') + '">' + ic(icon) + '</button>';
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function phraseParts(s) {
    return String(s).replace(/\([^)]*\)/g, '').split(/\.\.\.|…/).map(function (x) { return x.trim().replace(/^[,;:]+|[,;:]+$/g, '').trim(); })
      .filter(function (x) { return x.length > 1 && /[A-Za-z]/.test(x); });
  }
  function highlight(text, phrases, cls) {
    var out = esc(text);
    phrases.forEach(function (p) {
      var re = new RegExp(escRe(esc(p)).replace(/\s+/g, '\\s+'), 'i');
      out = out.replace(re, function (m) { return '<mark class="' + (cls || 'k1') + '">' + m + '</mark>'; });
    });
    return out;
  }
  function dateStr(ts) { var d = new Date(ts); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function toast(msg, type) {
    var t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = msg;
    $('#toast').appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }
  function modal(o) {
    var m = $('#modal');
    m.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true" aria-label="' + esc(o.title) + '"><h3>' + esc(o.title) + '</h3><div class="modal-body">' + (o.body || '') + '</div><div class="modal-actions"></div></div>';
    var box = $('.modal-actions', m);
    (o.actions || [{ label: 'إغلاق' }]).forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ' + (a.cls || 'ghost'); b.textContent = a.label;
      b.onclick = function () { if (a.onClick && a.onClick(m) === false) return; closeModal(); };
      box.appendChild(b);
    });
    m.hidden = false;
    m.onclick = function (e) { if (e.target === m) closeModal(); };
    if (o.onOpen) o.onOpen(m);
    var first = $('.modal-box input, .modal-box button', m); if (first) first.focus();
  }
  function closeModal() { var m = $('#modal'); m.hidden = true; m.innerHTML = ''; }
  function confirmBox(title, text, yes, onYes, danger) {
    modal({ title: title, body: '<p>' + esc(text) + '</p>', actions: [
      { label: yes, cls: danger ? 'burg' : 'primary', onClick: function () { onYes(); } },
      { label: 'إلغاء', cls: 'ghost' }
    ] });
  }
  function go(h) { if (location.hash === h) render(); else location.hash = h; }

  /* =================== Router =================== */
  var routes = {};
  var timerId = null;
  function clearTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function parseHash() {
    var h = (location.hash || '#/home').replace(/^#\/?/, '');
    var parts = h.split('/').map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    return { name: parts[0] || 'home', arg: parts.slice(1) };
  }
  function setNav(name) {
    var practice = ['sc', 'rs', 'rc', 'practice'], more = ['more', 'mistakes', 'stats', 'settings'];
    $$('[data-nav]').forEach(function (a) {
      var n = a.getAttribute('data-nav');
      var on = n === name || (n === 'practice' && practice.indexOf(name) >= 0) || (n === 'more' && more.indexOf(name) >= 0);
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function render() {
    clearTimer(); closeModal();
    var r = parseHash();
    var fn = routes[r.name] || routes.home;
    setNav(r.name);
    document.body.classList.toggle('in-session', r.name === 'session');
    try { fn(r.arg); }
    catch (err) {
      console.error(err);
      view.innerHTML = '<div class="card empty">' + ic('alert') + '<p>حدث خطأ غير متوقّع أثناء عرض الصفحة.</p><a class="btn" href="#/home">العودة إلى الرئيسية</a></div>';
    }
    updateChips();
    view.classList.remove('enter'); void view.offsetHeight; view.classList.add('enter');
    window.scrollTo(0, 0);
  }
  function updateChips() {
    var d = Store.day(), s = Store.state.settings, st = Store.streak();
    $('#topChips').innerHTML =
      '<span class="chip fire" title="سلسلة الأيام المتتالية">' + ic('fire') + st + ' ' + (st === 1 ? 'يوم' : 'أيام') + '</span>' +
      '<span class="chip teal" title="هدف اليوم من الأسئلة">' + ic('check') + '<span dir="ltr">' + d.q + '/' + s.goalQ + '</span> سؤال</span>';
  }
  window.addEventListener('hashchange', render);

  /* =================== Delegated actions =================== */
  var Actions = {
    speak: function (el) { if (!Speech.speak(el.dataset.text)) toast('النطق الصوتي غير مدعوم في هذا المتصفّح', 'bad'); },
    wtoggle: function (el) {
      var id = +el.dataset.id, f = el.dataset.field;
      var on = Vocab.toggle(id, f);
      var msgs = { fav: on ? 'أُضيفت إلى المفضّلة' : 'أُزيلت من المفضّلة', diff: on ? 'عُلّمت كصعبة — ستظهر في المراجعة أكثر' : 'أُزيلت علامة «صعبة»', learned: on ? 'عُلّمت كمحفوظة' : 'أُزيلت علامة «محفوظة»' };
      toast(msgs[f], on ? 'ok' : '');
      $$('.word-actions[data-wid="' + id + '"]').forEach(function (box) { box.innerHTML = wordActionsInner(id); });
      updateChips();
    },
    wexpand: function (el) {
      var art = el.closest('.word'); var more = $('.word-more', art);
      more.hidden = !more.hidden; el.setAttribute('aria-expanded', String(!more.hidden));
    },
    addlist: function (el) { listPicker(+el.dataset.id); },
    bookmark: function (el) {
      var on = QBank.toggleBookmark(+el.dataset.qid);
      el.classList.toggle('on-gold', on);
      toast(on ? 'حُفظ السؤال في «المحفوظة»' : 'أُزيل السؤال من «المحفوظة»');
    },
    showev: function (el) {
      if (!S) return;
      S.hl = +el.dataset.qid; S.showPassage = true;
      renderSession();
      var m = $('.passage mark'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
    passage: function (el) { passageModal(+el.dataset.pid); },
    toggle: function (el) {
      var t = document.getElementById(el.dataset.target); if (!t) return;
      t.hidden = !t.hidden; el.setAttribute('aria-expanded', String(!t.hidden));
    }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || !Actions[el.dataset.act]) return;
    e.preventDefault(); e.stopPropagation();
    Actions[el.dataset.act](el, e);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#modal').hidden) { closeModal(); return; }
    if (!$('#modal').hidden || /input|select|textarea/i.test((e.target.tagName || ''))) return;
    var r = parseHash().name;
    if (r === 'session' && S && !S.done) sessionKeys(e);
    if (r === 'vocab' && FC.deck && FC.deck.length && !FC.finished) flashKeys(e);
  });

  /* =================== Vocabulary widgets =================== */
  function wordActionsInner(id) {
    var v = Vocab.get(id), s = Vocab.st(id) || {};
    return iconBtn('speaker', 'speak', { text: v.word }, '', 'استمع للنطق') +
      iconBtn('star', 'wtoggle', { id: id, field: 'fav' }, s.fav ? 'on-gold' : '', 'مفضّلة') +
      iconBtn('flag', 'wtoggle', { id: id, field: 'diff' }, s.diff ? 'on-burg' : '', 'كلمة صعبة') +
      iconBtn('check', 'wtoggle', { id: id, field: 'learned' }, s.learned ? 'on' : '', 'محفوظة') +
      iconBtn('plus', 'addlist', { id: id }, '', 'أضف إلى قائمة');
  }
  function wordDetails(v) {
    return '<div class="example"><div class="en">' + esc(v.example) + '</div><div class="ar">' + esc(v.exampleArabic) + '</div></div>' +
      '<div class="kv">' +
      '<span>مرادفات</span><div class="pills">' + v.synonyms.map(function (s) { return '<span class="pill">' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<span>أضداد</span><div class="pills">' + (v.antonyms.length ? v.antonyms.map(function (s) { return '<span class="pill ant">' + esc(s) + '</span>'; }).join('') : '<span class="muted small">—</span>') + '</div>' +
      '<span>المستوى</span><div>' + lvl(v.level) + '</div>' +
      '<span>الفئة</span><div class="small">' + esc(CAT_AR[v.categoryIndex - 1]) + ' <span class="muted en-ui">(' + esc(v.category) + ')</span></div>' +
      '</div>';
  }
  function wordRow(v) {
    return '<article class="word">' +
      '<div class="word-head"><button type="button" class="word-main" data-act="wexpand" aria-expanded="false">' +
      '<div class="en-line"><span class="w">' + esc(v.word) + '</span><span class="ipa">' + esc(v.pronunciation) + '</span><span class="pos">' + esc(v.partOfSpeech) + '</span></div>' +
      '<div class="ar-line">' + esc(v.arabic) + '</div></button>' +
      '<div class="word-actions" data-wid="' + v.id + '">' + wordActionsInner(v.id) + '</div></div>' +
      '<div class="word-more" hidden>' + wordDetails(v) + '</div></article>';
  }
  var CAT_AR = ['أفعال أكاديمية', 'أسماء أكاديمية', 'صفات أكاديمية', 'ظروف أكاديمية', 'العلوم والبحث العلمي', 'علم النفس والسلوك البشري',
    'المجتمع والتعليم والثقافة', 'البيئة والتكنولوجيا', 'أدوات الربط والانتقال', 'كلمات يُخلط بينها وتعابير متقدّمة'];

  function listPicker(id) {
    var lists = Object.keys(Store.state.lists);
    var v = Vocab.get(id);
    modal({
      title: 'أضف «' + v.word + '» إلى قائمة',
      body: (lists.length ? '<div class="list-choice">' + lists.map(function (n) {
        var inList = Store.state.lists[n].indexOf(id) >= 0;
        return '<button type="button" class="btn ghost" data-list="' + esc(n) + '"><span>' + esc(n) + '</span><span class="badge ' + (inList ? 'ok' : '') + '">' + (inList ? 'موجودة' : Store.state.lists[n].length + ' كلمة') + '</span></button>';
      }).join('') + '</div>' : '<p class="muted small">لا توجد قوائم بعد. أنشئ قائمة جديدة:</p>') +
        '<div class="row" style="margin-top:12px"><input class="input" id="newListName" placeholder="اسم قائمة جديدة" maxlength="40" style="flex:1"><button type="button" class="btn soft" id="newListBtn">' + ic('plus') + 'إنشاء وإضافة</button></div>',
      onOpen: function (m) {
        $$('[data-list]', m).forEach(function (b) {
          b.onclick = function () {
            var n = b.getAttribute('data-list');
            if (Vocab.addToList(n, id)) toast('أُضيفت إلى «' + n + '»', 'ok'); else toast('الكلمة موجودة مسبقًا في القائمة');
            closeModal();
          };
        });
        $('#newListBtn', m).onclick = function () {
          var n = $('#newListName', m).value.trim();
          if (!n) { toast('اكتب اسمًا للقائمة', 'bad'); return; }
          if (!Vocab.createList(n) && !Store.state.lists[n]) { toast('تعذّر إنشاء القائمة', 'bad'); return; }
          Vocab.addToList(n, id); toast('أُنشئت القائمة وأُضيفت الكلمة', 'ok'); closeModal();
        };
      }
    });
  }
  function passageModal(pid) {
    var p = QBank.passage(pid);
    modal({
      title: p.title,
      body: '<div class="row">' + lvl(p.level) + '<span class="badge">' + esc(QBank.TOPIC_NAMES[p.topic]) + '</span></div>' +
        '<div class="passage" style="position:static;max-height:none;margin-top:10px;padding:14px"><div class="body">' + esc(p.text) + '</div>' +
        '<h4 style="margin-top:14px">الترجمة العربية</h4><div class="trans">' + esc(p.translationArabic) + '</div>' + glossaryHtml(p) + '</div>'
    });
  }
  function glossaryHtml(p) {
    return '<h4 style="margin-top:14px">مفردات صعبة</h4><div class="glossary">' + p.glossary.map(function (g) {
      return '<span><b>' + esc(g.word) + '</b> — ' + esc(g.arabic) + '</span>';
    }).join('') + '</div>';
  }

  /* =================== HOME / DASHBOARD =================== */
  routes.home = function () {
    var vc = Vocab.counts(), t = QBank.totals(), L = QBank.levelEstimate(), streak = Store.streak();
    var day = Store.day(), s = Store.state.settings;
    var pq = U.pct(day.q, s.goalQ), pw = U.pct(day.w, s.goalW);
    var w = Vocab.wordOfDay(), ws = Vocab.st(w.id) || {};
    var ch = Store.state.challenge, chDone = ch && ch.date === U.today();
    var mistakesN = Object.keys(Store.state.mistakes).length;
    var weak = QBank.weaknesses().filter(function (x) { return x.acc < 75; }).slice(0, 3);
    var answeredOf = function (list) { return list.filter(function (q) { return QBank.qst(q.id); }).length; };
    var mocks = Store.state.history.filter(function (h) { return h.kind === 'mock'; });
    var lastMock = mocks[0];

    view.innerHTML =
      '<section class="hero"><div class="hero-grid"><div>' +
      '<span class="eyebrow" style="color:#A9D2CB">' + greeting() + '</span>' +
      '<h1>استعدّ لامتحان أميرنت خطوة بخطوة</h1>' +
      '<p>مفردات أكاديمية، إكمال جمل، إعادة صياغة، فهم مقروء وامتحانات تجريبية مؤقّتة — مع شرح بالعربية لكل سؤال.</p>' +
      '<div class="row" style="margin-top:14px"><a class="btn soft" href="#/vocab/cards">' + ic('cards') + 'مراجعة المفردات</a>' +
      '<button type="button" class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,.3)" id="randomBtn">' + ic('shuffle') + 'تدريب عشوائي</button></div></div>' +
      '<div class="goal-rings"><div class="ring-wrap"><div class="ring" style="--p:' + Math.min(pq, 100) + '"><span dir="ltr">' + day.q + '<small>/ ' + s.goalQ + '</small></span></div>أسئلة اليوم</div>' +
      '<div class="ring-wrap"><div class="ring" style="--p:' + Math.min(pw, 100) + ';--c:#E7B7BD"><span dir="ltr">' + day.w + '<small>/ ' + s.goalW + '</small></span></div>مفردات اليوم</div></div>' +
      '</div></section>' +

      '<div class="grid g6" style="margin-top:18px">' +
      stat('كلمات محفوظة', vc.learned + '<small> / 1000</small>', 'book') +
      stat('أسئلة مُجاب عنها', t.answered, 'pen') +
      stat('نسبة الدقّة', t.answered ? t.accuracy + '%' : '—', 'chart') +
      stat('المستوى الحالي', '<span dir="ltr">' + esc(L.code) + '</span>', 'trophy', esc(L.name)) +
      stat('سلسلة الأيام', streak + '<small> ' + (streak === 1 ? 'يوم' : 'أيام') + '</small>', 'fire', '', 'burg') +
      stat('كلمات تحتاج مراجعة', vc.revise, 'flag', '', vc.revise ? 'burg' : '') +
      '</div>' +

      '<h2 style="margin-top:26px">أقسام التدريب</h2>' +
      '<div class="grid g3" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">' +
      sectionCard('#/vocab', 'book', 'بنك المفردات', '1000 كلمة أكاديمية مع نطق وأمثلة وبطاقات مراجعة ذكية.', vc.learned + ' / 1000 محفوظة', U.pct(vc.learned, 1000)) +
      sectionCard('#/sc', 'pen', 'إكمال الجمل', 'اختر الكلمة المناسبة للفراغ — من المتوسط إلى المتقدّم.', answeredOf(D.sentenceCompletion) + ' / 100 سؤال', answeredOf(D.sentenceCompletion)) +
      sectionCard('#/rs', 'swap', 'إعادة الصياغة', 'جد الجملة المكافئة في المعنى عبر 10 تراكيب نحوية.', answeredOf(D.restatements) + ' / 100 سؤال', answeredOf(D.restatements)) +
      sectionCard('#/rc', 'doc', 'الفهم المقروء', '20 نصًّا أكاديميًا في 10 مجالات مع ترجمة كاملة.', answeredOf(D.readingQuestions) + ' / 100 سؤال', answeredOf(D.readingQuestions)) +
      sectionCard('#/mock', 'timer', 'امتحان تجريبي', 'محاكاة مؤقّتة بأقسام تشبه البنية الرسمية.', lastMock ? 'آخر نتيجة: ' + U.pct(lastMock.correct, lastMock.total) + '%' : 'لم تُجرِ امتحانًا بعد', lastMock ? U.pct(lastMock.correct, lastMock.total) : 0, 'burg') +
      '</div>' +

      '<div class="grid g2" style="margin-top:22px">' +
      '<div class="wotd"><div class="row between"><span class="eyebrow">كلمة اليوم</span>' + lvl(w.level) + '</div>' +
      '<div class="row between" style="align-items:flex-end"><div><div class="w">' + esc(w.word) + '</div><div class="ipa">' + esc(w.pronunciation) + ' · <i>' + esc(w.partOfSpeech) + '</i></div></div>' +
      '<div class="word-actions" data-wid="' + w.id + '">' + wordActionsInner(w.id) + '</div></div>' +
      '<p style="font-size:18px;font-weight:600;margin:10px 0 8px">' + esc(w.arabic) + '</p>' +
      '<div class="example"><div class="en">' + esc(w.example) + '</div><div class="ar">' + esc(w.exampleArabic) + '</div></div></div>' +

      '<div class="card"><div class="card-title"><h3>' + ic('trophy') + ' تحدّي المفردات اليومي</h3>' + (chDone ? '<span class="badge ok">مكتمل</span>' : '<span class="badge">10 أسئلة</span>') + '</div>' +
      (chDone ? '<p>أحسنت! نتيجتك اليوم: <b dir="ltr">' + ch.score + ' / ' + ch.total + '</b>. يتجدّد التحدّي غدًا.</p><a class="btn ghost" href="#/vocab/challenge">عرض المراجعة</a>'
        : '<p class="muted">عشر كلمات جديدة كل يوم: ترجم من الإنجليزية إلى العربية وبالعكس.</p><a class="btn" href="#/vocab/challenge">ابدأ التحدّي</a>') +
      '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0">' +
      '<h3 style="margin-bottom:10px">إجراءات سريعة</h3><div class="grid g2">' +
      '<a class="btn soft" href="#/vocab/cards">' + ic('cards') + 'راجع ' + vc.revise + ' كلمة</a>' +
      '<button type="button" class="btn soft" id="mistakesBtn"' + (mistakesN ? '' : ' disabled') + '>' + ic('alert') + 'أعد ' + mistakesN + ' خطأ</button>' +
      '</div></div></div>' +

      '<div class="card" style="margin-top:18px"><div class="card-title"><h3>' + ic('chart') + ' تحليل نقاط الضعف</h3><a href="#/stats" class="small">عرض التفاصيل</a></div>' +
      (weak.length ? weak.map(function (x) {
        return '<div class="bar-row"><span>' + esc(x.label) + '</span>' + bar(x.acc, x.acc < 60 ? 'burg' : '') + '<b dir="ltr">' + x.acc + '%</b></div>';
      }).join('') : '<p class="muted small">' + (t.answered < 10 ? 'أجب عن 10 أسئلة على الأقل ليظهر تحليل نقاط ضعفك.' : 'لا توجد نقاط ضعف واضحة حاليًا — استمرّ!') + '</p>') +
      '</div>' +
      '<p class="tiny muted" style="margin-top:18px">هذا تطبيق تدريبي مستقل. الأسئلة أصلية ومكتوبة على نمط أميرنت، والنتائج تقديرية وليست علامة أميرنت رسمية. المصدر الرسمي: <a href="' + NITE.main + '" target="_blank" rel="noopener">المركز القطري للامتحانات والتقييم</a>.</p>';

    $('#randomBtn').onclick = function () { startSession(QBank.buildRandom(10), { mode: 'learn', kind: 'random', title: 'تدريب عشوائي' }); };
    $('#mistakesBtn').onclick = function () { go('#/mistakes'); };
  };
  function greeting() {
    var h = new Date().getHours();
    return h < 12 ? 'صباح الخير' : h < 18 ? 'مساء الخير' : 'مساء النور';
  }
  function stat(k, v, icon, sub, cls) {
    return '<div class="stat ' + (cls || '') + '">' + ic(icon) + '<span class="k">' + k + '</span><span class="v">' + v + '</span>' + (sub ? '<span class="tiny muted">' + sub + '</span>' : '') + '</div>';
  }
  function sectionCard(href, icon, title, desc, meta, p, cls) {
    return '<a class="section-card ' + (cls || '') + '" href="' + href + '"><span class="icon-badge">' + ic(icon) + '</span><h3>' + title + '</h3><p>' + desc + '</p><span class="meta">' + meta + '</span>' + bar(p, cls) + '</a>';
  }

  /* =================== VOCABULARY =================== */
  var VS = { search: '', category: '', level: '', status: '', list: '', shown: 40 };
  routes.vocab = function (arg) {
    var tab = arg[0] || 'browse';
    var vc = Vocab.counts();
    var tabs = [['browse', 'تصفّح وبحث', 'list'], ['cards', 'بطاقات المراجعة', 'cards'], ['lists', 'قوائمي', 'bookmark'], ['challenge', 'التحدّي اليومي', 'trophy']];
    view.innerHTML = '<div class="page-head"><div><span class="eyebrow">' + vc.learned + ' محفوظة · ' + vc.revise + ' للمراجعة · ' + vc.fav + ' مفضّلة</span><h1>بنك المفردات الأكاديمية</h1>' +
      '<p>1000 كلمة في 10 فئات، مع النطق والترجمة والأمثلة والمرادفات والأضداد.</p></div></div>' +
      '<nav class="tabs">' + tabs.map(function (t) { return '<a href="#/vocab/' + t[0] + '" class="' + (tab === t[0] ? 'active' : '') + '">' + ic(t[2]) + t[1] + '</a>'; }).join('') + '</nav>' +
      '<div id="vocabBody"></div>';
    var body = $('#vocabBody');
    if (tab === 'cards') renderFlashSetup(body);
    else if (tab === 'lists') renderLists(body);
    else if (tab === 'challenge') renderChallenge(body);
    else renderBrowse(body);
  };

  function renderBrowse(body) {
    var lists = Object.keys(Store.state.lists);
    body.innerHTML =
      (VS.list ? '<div class="card" style="padding:12px 16px;margin-bottom:12px"><div class="row between"><span>' + ic('bookmark') + ' تعرض القائمة: <b>' + esc(VS.list) + '</b></span><button type="button" class="btn sm ghost" id="clearList">عرض كل الكلمات</button></div></div>' : '') +
      '<div class="filters">' +
      '<label class="field"><span>بحث (إنجليزي أو عربي)</span><input class="input" id="vSearch" type="search" placeholder="مثال: significant أو مهم" value="' + esc(VS.search) + '"></label>' +
      '<label class="field"><span>الفئة</span><select class="input" id="vCat"><option value="">كل الفئات</option>' + CAT_AR.map(function (c, i) { return '<option value="' + (i + 1) + '"' + (String(VS.category) === String(i + 1) ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span>المستوى</span><select class="input" id="vLvl"><option value="">كل المستويات</option>' + ['B1', 'B2', 'C1'].map(function (l) { return '<option' + (VS.level === l ? ' selected' : '') + ' value="' + l + '">' + l + ' — ' + QBank.LEVEL_NAMES[l] + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span>الحالة</span><select class="input" id="vStatus">' +
      [['', 'الكل'], ['new', 'جديدة'], ['learned', 'محفوظة'], ['fav', 'المفضّلة'], ['diff', 'الصعبة'], ['due', 'تحتاج مراجعة'], ['mine', 'كلماتي (من الأسئلة)']].map(function (o) {
        return '<option value="' + o[0] + '"' + (VS.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></label></div>' +
      '<div class="row between" style="margin:14px 0 10px"><span class="muted small" id="vCount"></span>' +
      '<button type="button" class="btn sm soft" id="vPractice">' + ic('cards') + 'راجع هذه النتائج كبطاقات</button></div>' +
      '<div class="word-list" id="vList"></div><div style="text-align:center;margin-top:14px"><button type="button" class="btn ghost" id="vMore">عرض المزيد</button></div>';
    var draw = function () {
      var res = Vocab.filter(VS);
      $('#vCount').textContent = res.length + ' كلمة';
      $('#vList').innerHTML = res.length ? res.slice(0, VS.shown).map(wordRow).join('') : '<div class="card empty">' + ic('book') + '<p>لا توجد كلمات مطابقة لهذا البحث.</p></div>';
      $('#vMore').hidden = res.length <= VS.shown;
      $('#vPractice').disabled = !res.length;
    };
    var deb;
    $('#vSearch').oninput = function (e) { clearTimeout(deb); deb = setTimeout(function () { VS.search = e.target.value; VS.shown = 40; draw(); }, 180); };
    $('#vCat').onchange = function (e) { VS.category = e.target.value; VS.shown = 40; draw(); };
    $('#vLvl').onchange = function (e) { VS.level = e.target.value; VS.shown = 40; draw(); };
    $('#vStatus').onchange = function (e) { VS.status = e.target.value; VS.shown = 40; draw(); };
    $('#vMore').onclick = function () { VS.shown += 40; draw(); };
    $('#vPractice').onclick = function () {
      var ids = Vocab.filter(VS).map(function (v) { return v.id; });
      startFlash(U.shuffle(ids).slice(0, 30), 'نتائج البحث');
    };
    if ($('#clearList')) $('#clearList').onclick = function () { VS.list = ''; renderBrowse(body); };
    draw();
    if (lists) { /* lists exist — nothing else needed */ }
  }

  /* ---------- Flashcards with spaced repetition ---------- */
  var FC = { deck: null, i: 0, flipped: false, stats: null, label: '', finished: false };
  function renderFlashSetup(body) {
    if (FC.deck && FC.deck.length && !FC.finished) { renderFlash(body); return; }
    var vc = Vocab.counts(), smart = Vocab.queue({});
    var lists = Object.keys(Store.state.lists);
    body.innerHTML = '<div class="grid g2"><div class="card"><h2>' + ic('cards') + ' مراجعة ذكية بالتكرار المتباعد</h2>' +
      '<p class="muted">يعرض النظام الكلمات التي حان موعد مراجعتها أولًا (والصعبة قبل غيرها)، ثم كلمات جديدة حسب هدفك اليومي. الكلمات التي تتقنها تعود بعد فترات أطول، والصعبة تعود أسرع.</p>' +
      '<div class="kpis" style="margin:12px 0 16px"><div><b dir="ltr">' + vc.due + '</b>موعد مراجعتها</div><div><b dir="ltr">' + vc.diff + '</b>صعبة</div><div><b dir="ltr">' + Store.state.settings.newPerDay + '</b>جديدة يوميًا</div></div>' +
      '<label class="field" style="margin-bottom:12px"><span>المستوى (اختياري)</span><select class="input" id="fcLevel"><option value="">كل المستويات</option><option>B1</option><option>B2</option><option>C1</option></select></label>' +
      '<label class="field" style="margin-bottom:14px"><span>الفئة (اختياري)</span><select class="input" id="fcCat"><option value="">كل الفئات</option>' + CAT_AR.map(function (c, i) { return '<option value="' + (i + 1) + '">' + c + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="btn block" id="fcSmart">ابدأ المراجعة الذكية (' + smart.length + ' بطاقة)</button></div>' +
      '<div class="card"><h2>مجموعات خاصة</h2><p class="muted small">راجع مجموعة محدّدة بترتيب عشوائي (حتى 30 بطاقة).</p><div class="list-choice">' +
      deckBtn('learned', 'مراجعة الكلمات المحفوظة', vc.learned) +
      deckBtn('fav', 'المفضّلة', vc.fav) + deckBtn('diff', 'الكلمات الصعبة', vc.diff) +
      deckBtn('mine', 'كلماتي (جُمعت تلقائيًا من الأسئلة)', Store.state.myWords.length) +
      lists.map(function (n) { return deckBtn('list:' + n, 'قائمة: ' + n, Store.state.lists[n].length); }).join('') +
      '</div></div></div>';
    $('#fcSmart').onclick = function () {
      var q = Vocab.queue({ level: $('#fcLevel').value, category: $('#fcCat').value });
      if (!q.length) { toast('لا توجد بطاقات مستحقّة لهذا الاختيار الآن', 'bad'); return; }
      startFlash(q.map(function (v) { return v.id; }), 'المراجعة الذكية');
    };
    $$('[data-deck]', body).forEach(function (b) {
      b.onclick = function () {
        var d = b.getAttribute('data-deck'), ids;
        if (d.indexOf('list:') === 0) ids = (Store.state.lists[d.slice(5)] || []).slice();
        else if (d === 'mine') ids = Store.state.myWords.slice();
        else ids = Vocab.filter({ status: d }).map(function (v) { return v.id; });
        if (!ids.length) { toast('هذه المجموعة فارغة', 'bad'); return; }
        startFlash(U.shuffle(ids).slice(0, 30), b.textContent.trim());
      };
    });
  }
  function deckBtn(key, label, n) {
    return '<button type="button" class="btn ghost" data-deck="' + esc(key) + '"' + (n ? '' : ' disabled') + '><span>' + esc(label) + '</span><span class="badge">' + n + '</span></button>';
  }
  function startFlash(ids, label) {
    FC = { deck: ids.slice(), i: 0, flipped: false, stats: { again: 0, hard: 0, good: 0, easy: 0 }, label: label, finished: false };
    go('#/vocab/cards');
  }
  function renderFlash(body) {
    body = body || $('#vocabBody');
    if (!body) return;
    if (FC.i >= FC.deck.length) { FC.finished = true; return renderFlashDone(body); }
    var v = Vocab.get(FC.deck[FC.i]);
    body.innerHTML = '<div class="flash-wrap">' +
      '<div class="row between" style="margin-bottom:10px"><span class="muted small">' + esc(FC.label) + '</span><span class="badge" dir="ltr">' + (FC.i + 1) + ' / ' + FC.deck.length + '</span></div>' +
      bar(U.pct(FC.i, FC.deck.length)) +
      '<div class="flash' + (FC.flipped ? ' flipped' : '') + '" id="flash" role="button" tabindex="0" aria-label="اقلب البطاقة" style="margin-top:14px"><div class="flash-inner">' +
      '<div class="flash-face flash-front">' + lvl(v.level) + '<div class="w">' + esc(v.word) + '</div><div class="ipa">' + esc(v.pronunciation) + ' · <i>' + esc(v.partOfSpeech) + '</i></div>' +
      iconBtn('speaker', 'speak', { text: v.word }, '', 'استمع') + '<span class="flash-hint">اضغط على البطاقة أو مفتاح المسافة لرؤية المعنى</span></div>' +
      '<div class="flash-face flash-back"><div class="meaning">' + esc(v.arabic) + '</div><div class="en">' + esc(v.example) + '</div><div class="ar">' + esc(v.exampleArabic) + '</div>' +
      '<div class="pills" style="justify-content:center">' + v.synonyms.map(function (s) { return '<span class="pill">' + esc(s) + '</span>'; }).join('') +
      v.antonyms.map(function (s) { return '<span class="pill ant">≠ ' + esc(s) + '</span>'; }).join('') + '</div></div>' +
      '</div></div>' +
      (FC.flipped ? '<div class="rate-row">' +
        '<button type="button" class="btn rate-again" data-rate="0">مرة أخرى<small>لم أتذكّرها (1)</small></button>' +
        '<button type="button" class="btn rate-hard" data-rate="1">صعبة<small>تذكّرتها بصعوبة (2)</small></button>' +
        '<button type="button" class="btn rate-good" data-rate="2">جيدة<small>تذكّرتها (3)</small></button>' +
        '<button type="button" class="btn rate-easy" data-rate="3">سهلة<small>أعرفها جيدًا (4)</small></button></div>'
        : '<button type="button" class="btn block" id="flipBtn" style="margin-top:16px">' + ic('eye') + 'اقلب البطاقة</button>') +
      '<div class="row between" style="margin-top:14px"><div class="word-actions" data-wid="' + v.id + '">' + wordActionsInner(v.id) + '</div>' +
      '<button type="button" class="btn sm ghost" id="fcEnd">إنهاء المراجعة</button></div></div>';
    var flip = function () { FC.flipped = !FC.flipped; renderFlash(body); };
    $('#flash').onclick = function (e) { if (e.target.closest('[data-act]')) return; flip(); };
    if ($('#flipBtn')) $('#flipBtn').onclick = flip;
    $$('[data-rate]', body).forEach(function (b) { b.onclick = function () { rateCard(+b.getAttribute('data-rate')); }; });
    $('#fcEnd').onclick = function () { FC.finished = true; renderFlashDone(body); };
  }
  function rateCard(r) {
    var id = FC.deck[FC.i];
    Vocab.rate(id, r);
    FC.stats[['again', 'hard', 'good', 'easy'][r]]++;
    if (r === 0) FC.deck.splice(Math.min(FC.deck.length, FC.i + 4), 0, id); // show it again soon in this session
    FC.i++; FC.flipped = false;
    renderFlash(); updateChips();
  }
  function flashKeys(e) {
    if (parseHash().arg[0] !== 'cards') return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); FC.flipped = !FC.flipped; renderFlash(); }
    else if (FC.flipped && /^[1-4]$/.test(e.key)) rateCard(+e.key - 1);
  }
  function renderFlashDone(body) {
    var s = FC.stats || { again: 0, hard: 0, good: 0, easy: 0 };
    body.innerHTML = '<div class="card empty" style="max-width:560px;margin:0 auto">' + ic('trophy') + '<h2>انتهت المراجعة!</h2>' +
      '<div class="kpis" style="justify-content:center;margin:10px 0 18px"><div><b dir="ltr">' + s.easy + '</b>سهلة</div><div><b dir="ltr">' + s.good + '</b>جيدة</div><div><b dir="ltr">' + s.hard + '</b>صعبة</div><div><b dir="ltr">' + s.again + '</b>مرة أخرى</div></div>' +
      '<div class="row" style="justify-content:center"><button type="button" class="btn" id="fcNew">جلسة مراجعة جديدة</button><a class="btn ghost" href="#/home">الرئيسية</a></div></div>';
    $('#fcNew').onclick = function () { FC = { deck: null, i: 0, flipped: false, stats: null, label: '', finished: false }; renderFlashSetup(body); };
  }

  /* ---------- Personal lists ---------- */
  function renderLists(body) {
    var lists = Object.keys(Store.state.lists);
    body.innerHTML = '<div class="grid g2"><div class="card"><h2>' + ic('book') + ' كلماتي</h2>' +
      '<p class="muted">تُضاف كلمات كل سؤال تجيب عنه تلقائيًا إلى هذه المجموعة لتراجعها لاحقًا.</p>' +
      '<p><b dir="ltr">' + Store.state.myWords.length + '</b> كلمة</p><div class="row"><button type="button" class="btn soft" id="mineBrowse">تصفّح</button><button type="button" class="btn" id="minePractice"' + (Store.state.myWords.length ? '' : ' disabled') + '>' + ic('cards') + 'راجعها كبطاقات</button></div></div>' +
      '<div class="card"><h2>' + ic('plus') + ' قائمة جديدة</h2><p class="muted small">أنشئ قوائمك الخاصة (مثل: «كلمات الطب» أو «كلمات الامتحان القادم») وأضف إليها كلمات من زرّ + بجانب أي كلمة.</p>' +
      '<div class="row"><input class="input" id="listName" maxlength="40" placeholder="اسم القائمة" style="flex:1"><button type="button" class="btn" id="listCreate">إنشاء</button></div></div></div>' +
      '<h2 style="margin-top:22px">قوائمي الشخصية</h2>' +
      (lists.length ? '<div class="grid g3">' + lists.map(function (n) {
        var c = Store.state.lists[n].length;
        return '<div class="card"><div class="card-title"><h3>' + esc(n) + '</h3><span class="badge">' + c + ' كلمة</span></div><div class="row">' +
          '<button type="button" class="btn sm soft" data-lopen="' + esc(n) + '">فتح</button>' +
          '<button type="button" class="btn sm" data-lprac="' + esc(n) + '"' + (c ? '' : ' disabled') + '>مراجعة</button>' +
          '<button type="button" class="btn sm ghost" data-ldel="' + esc(n) + '">حذف</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty">' + ic('list') + '<p>لم تنشئ أي قائمة بعد.</p></div>');
    $('#mineBrowse').onclick = function () { VS = { search: '', category: '', level: '', status: 'mine', list: '', shown: 40 }; go('#/vocab/browse'); };
    $('#minePractice').onclick = function () { startFlash(U.shuffle(Store.state.myWords).slice(0, 30), 'كلماتي'); };
    $('#listCreate').onclick = function () {
      var n = $('#listName').value.trim();
      if (!n) { toast('اكتب اسمًا للقائمة', 'bad'); return; }
      if (Vocab.createList(n)) { toast('أُنشئت القائمة «' + n + '»', 'ok'); renderLists(body); }
      else toast('توجد قائمة بهذا الاسم', 'bad');
    };
    $$('[data-lopen]', body).forEach(function (b) { b.onclick = function () { VS = { search: '', category: '', level: '', status: '', list: b.getAttribute('data-lopen'), shown: 40 }; go('#/vocab/browse'); }; });
    $$('[data-lprac]', body).forEach(function (b) { b.onclick = function () { var n = b.getAttribute('data-lprac'); startFlash(U.shuffle(Store.state.lists[n]).slice(0, 30), 'قائمة: ' + n); }; });
    $$('[data-ldel]', body).forEach(function (b) {
      b.onclick = function () {
        var n = b.getAttribute('data-ldel');
        confirmBox('حذف القائمة', 'هل تريد حذف القائمة «' + n + '»؟ لن تُحذف الكلمات من بنك المفردات.', 'حذف', function () { Vocab.deleteList(n); toast('حُذفت القائمة'); renderLists(body); }, true);
      };
    });
  }

  /* ---------- Daily challenge ---------- */
  var CH = null;
  function renderChallenge(body) {
    var saved = Store.state.challenge;
    if (saved && saved.date === U.today() && !(CH && CH.active)) {
      var items = Vocab.dailyChallenge();
      body.innerHTML = '<div class="card" style="max-width:640px;margin:0 auto"><div class="card-title"><h2>' + ic('trophy') + ' أكملت تحدّي اليوم</h2><span class="badge ok" dir="ltr">' + saved.score + ' / ' + saved.total + '</span></div>' +
        '<p class="muted">راجع كلمات اليوم، وعُد غدًا لتحدٍّ جديد.</p><div class="word-list">' + items.map(function (it) { return wordRow(it.word); }).join('') + '</div></div>';
      return;
    }
    if (!CH || !CH.active) {
      body.innerHTML = '<div class="card empty" style="max-width:560px;margin:0 auto">' + ic('trophy') + '<h2>تحدّي المفردات اليومي</h2><p>10 أسئلة سريعة: نصفها من الإنجليزية إلى العربية ونصفها بالعكس. الكلمات التي تخطئ فيها تُجدول للمراجعة قريبًا.</p>' +
        '<button type="button" class="btn" id="chStart">ابدأ الآن</button></div>';
      $('#chStart').onclick = function () { CH = { active: true, items: Vocab.dailyChallenge(), i: 0, score: 0, picked: null }; renderChallenge(body); };
      return;
    }
    var it = CH.items[CH.i];
    body.innerHTML = '<div class="card" style="max-width:640px;margin:0 auto"><div class="row between"><span class="muted small">' + (it.toArabic ? 'اختر المعنى العربي الصحيح' : 'اختر الكلمة الإنجليزية الصحيحة') + '</span><span class="badge" dir="ltr">' + (CH.i + 1) + ' / 10</span></div>' +
      bar(U.pct(CH.i, 10)) +
      '<div class="challenge-word ' + (it.toArabic ? 'en' : '') + '" ' + (it.toArabic ? 'dir="ltr"' : '') + '>' + esc(it.prompt) +
      (it.toArabic ? ' ' + iconBtn('speaker', 'speak', { text: it.word.word }, '', 'استمع') : '') + '</div>' +
      '<div class="options" style="direction:' + (it.toArabic ? 'rtl' : 'ltr') + '">' + it.options.map(function (o, i) {
        var cls = '';
        if (CH.picked != null) { if (i === it.answer) cls = 'correct'; else if (i === CH.picked) cls = 'wrong'; }
        return '<button type="button" class="opt challenge-opt ' + cls + '" data-ch="' + i + '"' + (CH.picked != null ? ' disabled' : '') + ' style="' + (it.toArabic ? 'text-align:right;font-family:var(--font-ar)' : '') + '"><span class="letter">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>' +
      (CH.picked != null ? '<div class="fb ' + (CH.picked === it.answer ? 'ok' : 'bad') + '"><div class="fb-head">' + ic(CH.picked === it.answer ? 'check' : 'x') + (CH.picked === it.answer ? 'صحيح!' : 'ليس تمامًا') + '</div>' +
        '<p><b class="en">' + esc(it.word.word) + '</b> = ' + esc(it.word.arabic) + '</p><div class="example"><div class="en">' + esc(it.word.example) + '</div><div class="ar">' + esc(it.word.exampleArabic) + '</div></div>' +
        '<button type="button" class="btn" id="chNext">' + (CH.i === 9 ? 'عرض النتيجة' : 'التالي') + '</button></div>' : '') +
      '</div>';
    $$('[data-ch]', body).forEach(function (b) {
      b.onclick = function () {
        if (CH.picked != null) return;
        CH.picked = +b.getAttribute('data-ch');
        var ok = CH.picked === it.answer;
        if (ok) CH.score++;
        Vocab.rate(it.word.id, ok ? 2 : 0);
        if (!ok) Vocab.addMyWord(it.word.id);
        renderChallenge(body); updateChips();
      };
    });
    if ($('#chNext')) $('#chNext').onclick = function () {
      if (CH.i === 9) {
        Store.state.challenge = { date: U.today(), score: CH.score, total: 10 };
        Store.save(); CH.active = false;
        toast('أنهيت التحدّي: ' + CH.score + ' من 10', 'ok');
        renderChallenge(body);
      } else { CH.i++; CH.picked = null; renderChallenge(body); }
    };
  }

  /* =================== PRACTICE HUB & SECTION SETUP =================== */
  routes.practice = function () {
    view.innerHTML = '<div class="page-head"><div><h1>اختر نوع التدريب</h1><p>ثلاثة أنواع من الأسئلة كما في امتحان أميرنت، ولكلٍّ منها ثلاثة أوضاع.</p></div></div>' +
      '<div class="grid g3">' +
      sectionCard('#/sc', 'pen', 'إكمال الجمل', 'Sentence Completion — 100 سؤال', 'ابدأ', 0) +
      sectionCard('#/rs', 'swap', 'إعادة الصياغة', 'Restatements — 100 سؤال', 'ابدأ', 0) +
      sectionCard('#/rc', 'doc', 'الفهم المقروء', 'Reading Comprehension — 20 نصًّا', 'ابدأ', 0) +
      '</div><div class="grid g2" style="margin-top:16px">' +
      '<button type="button" class="btn soft" id="pRandom">' + ic('shuffle') + 'تدريب عشوائي مختلط (10 أسئلة)</button>' +
      '<a class="btn ghost" href="#/mistakes">' + ic('alert') + 'دفتر الأخطاء</a></div>';
    $('#pRandom').onclick = function () { startSession(QBank.buildRandom(10), { mode: 'learn', kind: 'random', title: 'تدريب عشوائي' }); };
  };

  var SECTION_INFO = {
    sc: {
      title: 'إكمال الجمل', en: 'Sentence Completion', icon: 'pen',
      desc: 'تظهر جملة فيها فراغ، وعليك اختيار الكلمة أو العبارة الأنسب من بين أربعة خيارات.',
      official: 'في الامتحان الرسمي: 3 أقسام (1، 2، 6)، في كل قسم 4 أسئلة و4 دقائق.',
      tips: ['اقرأ الجملة كاملة قبل النظر إلى الخيارات، وتوقّع نوع الكلمة المطلوبة (فعل، اسم، صفة...).', 'ابحث عن كلمات الإشارة: although/but تعني تناقضًا، because/so تعني سببًا ونتيجة.', 'انتبه للكلمات المتشابهة في الشكل (affect/effect، adapt/adopt).', 'في الامتحان المحوسب تظهر إجابتك داخل الجملة — اقرأها مجددًا للتأكّد.']
    },
    rs: {
      title: 'إعادة الصياغة', en: 'Restatements', icon: 'swap',
      desc: 'تظهر جملة أصلية وأربع جمل بديلة؛ اختر الجملة التي تحمل المعنى نفسه تمامًا.',
      official: 'في الامتحان الرسمي: قسمان (4، 5)، في كل قسم 3 أسئلة و6 دقائق.',
      tips: ['حدّد العلاقة المنطقية في الجملة الأصلية: سبب؟ تناقض؟ شرط؟ مقارنة؟', 'أشهر الفخاخ: عكس السبب والنتيجة، تغيير some/all، حذف النفي، تغيير الزمن.', 'الجملة الصحيحة قد تستخدم كلمات مختلفة تمامًا — ركّز على المعنى لا على الكلمات المشتركة.', 'استبعد كل خيار يضيف معلومة غير موجودة في الأصل.']
    },
    rc: {
      title: 'الفهم المقروء', en: 'Reading Comprehension', icon: 'doc',
      desc: 'نص أكاديمي تتبعه خمسة أسئلة: الفكرة الرئيسية، معلومة محدّدة، استنتاج، مفردات في السياق، وهدف الكاتب.',
      official: 'في الامتحان الرسمي: قسم واحد (3) فيه نص و5 أسئلة و15 دقيقة.',
      tips: ['اقرأ الأسئلة بسرعة أولًا لتعرف عمّا تبحث.', 'الفكرة الرئيسية غالبًا في الفقرة الأولى أو الأخيرة.', 'في أسئلة الاستنتاج: الإجابة غير مكتوبة حرفيًا لكنها تُفهم بوضوح من النص.', 'في الامتحان الرسمي يمكنك إخفاء الأسئلة لقراءة النص، وتُظلَّل الكلمات التي يشير إليها السؤال.']
    }
  };
  var PS = {
    sc: { mode: 'learn', level: '', source: 'all', order: 'progressive', count: '10' },
    rs: { mode: 'learn', level: '', source: 'all', order: 'progressive', count: '10', structure: '' },
    rc: { mode: 'learn', level: '', source: 'all', order: 'progressive', count: '1', topic: '' }
  };
  function sectionSetup(type) {
    var info = SECTION_INFO[type], ps = PS[type];
    var list = type === 'sc' ? D.sentenceCompletion : type === 'rs' ? D.restatements : D.readingQuestions;
    var answered = list.filter(function (q) { return QBank.qst(q.id); }).length;
    var by = QBank.breakdown(function (q) { return q.level; }, list);
    var acc = QBank.breakdown(function () { return 'all'; }, list).all;
    var countOpts = type === 'rc' ? [['1', 'نصّ واحد'], ['2', 'نصّان'], ['3', '3 نصوص'], ['all', 'كل النصوص']] : [['5', '5'], ['10', '10'], ['20', '20'], ['all', 'الكل']];
    var mistakes = list.filter(function (q) { return Store.state.mistakes[q.id]; }).length;
    var bms = list.filter(function (q) { return Store.state.bookmarks[q.id]; }).length;
    view.innerHTML = '<div class="page-head"><div><span class="eyebrow en-ui">' + info.en + '</span><h1>' + info.title + '</h1><p>' + info.desc + '</p></div></div>' +
      '<div class="grid g2"><div class="card"><h2>إعداد التدريب</h2>' +
      '<div class="field"><span>الوضع</span><div class="mode-cards" id="modeCards">' +
      modeCard('learn', 'التعلّم', 'بلا وقت، وشرح فوري بعد كل سؤال.', ps.mode) +
      modeCard('practice', 'التدريب', 'بلا شرح فوري، والنتائج والشرح في النهاية.', ps.mode) +
      modeCard('exam', 'الامتحان', 'وقت محدّد، بلا تلميحات، وتقرير أداء نهائي.', ps.mode) + '</div></div>' +
      '<div class="grid g2" style="margin-top:14px">' +
      selectField('sLevel', 'المستوى', [['', 'كل المستويات'], ['B1', 'B1 — متوسط'], ['B2', 'B2 — فوق المتوسط'], ['C1', 'C1 — متقدّم']], ps.level) +
      selectField('sSource', 'الأسئلة', [['all', 'كل الأسئلة'], ['new', 'لم أُجب عنها بعد'], ['mistakes', 'أخطائي (' + mistakes + ')'], ['bookmarks', 'المحفوظة (' + bms + ')']], ps.source) +
      selectField('sOrder', 'الترتيب', [['progressive', 'متدرّج من السهل إلى الصعب'], ['random', 'عشوائي']], ps.order) +
      selectField('sCount', type === 'rc' ? 'عدد النصوص' : 'عدد الأسئلة', countOpts, ps.count) +
      (type === 'rs' ? selectField('sStruct', 'التركيب النحوي', [['', 'كل التراكيب']].concat(Object.keys(QBank.STRUCTURE_NAMES).map(function (k) { return [k, QBank.STRUCTURE_NAMES[k]]; })), ps.structure) : '') +
      (type === 'rc' ? selectField('sTopic', 'المجال', [['', 'كل المجالات']].concat(Object.keys(QBank.TOPIC_NAMES).map(function (k) { return [k, QBank.TOPIC_NAMES[k]]; })), ps.topic) : '') +
      '</div><button type="button" class="btn block" id="startBtn" style="margin-top:18px">' + ic('arrow') + 'ابدأ</button></div>' +
      '<div class="stack"><div class="card"><h3>عن هذا القسم</h3><p class="small"><b>' + info.official + '</b> <a href="' + NITE.tips + '" target="_blank" rel="noopener">(المصدر: نصائح NITE الرسمية)</a></p>' +
      '<ul class="tip-list">' + info.tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>تقدّمك</h3><div class="kpis" style="margin-bottom:10px"><div><b dir="ltr">' + answered + ' / ' + list.length + '</b>أسئلة جرّبتها</div><div><b dir="ltr">' + (acc ? acc.acc + '%' : '—') + '</b>الدقّة</div></div>' +
      ['B1', 'B2', 'C1'].map(function (L) { var b = by[L]; return '<div class="bar-row"><span>' + L + ' — ' + QBank.LEVEL_NAMES[L] + '</span>' + bar(b ? b.acc : 0) + '<b dir="ltr">' + (b ? b.acc + '%' : '—') + '</b></div>'; }).join('') +
      '</div></div></div>';
    $$('[data-mode]').forEach(function (b) { b.onclick = function () { ps.mode = b.getAttribute('data-mode'); $$('[data-mode]').forEach(function (x) { x.classList.toggle('active', x === b); }); }; });
    $('#startBtn').onclick = function () {
      ps.level = $('#sLevel').value; ps.source = $('#sSource').value; ps.order = $('#sOrder').value; ps.count = $('#sCount').value;
      if (type === 'rs') ps.structure = $('#sStruct').value;
      if (type === 'rc') ps.topic = $('#sTopic').value;
      var sess = QBank.buildSession(type, ps);
      if (!sess) { toast('لا توجد أسئلة مطابقة لهذه الخيارات', 'bad'); return; }
      startSession(sess, { mode: ps.mode, kind: 'practice', title: info.title });
    };
  }
  function modeCard(k, t, d, cur) { return '<button type="button" class="mode-card' + (cur === k ? ' active' : '') + '" data-mode="' + k + '"><b>' + t + '</b><span>' + d + '</span></button>'; }
  function selectField(id, label, opts, cur) {
    return '<label class="field"><span>' + label + '</span><select class="input" id="' + id + '">' + opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select></label>';
  }
  routes.sc = function () { sectionSetup('sc'); };
  routes.rs = function () { sectionSetup('rs'); };
  routes.rc = function () { sectionSetup('rc'); };

  /* =================== SESSION ENGINE =================== */
  var S = null, LAST = null;
  var SECS = { sc: 60, rs: 120, rc: 900 }; // exam-mode time: per question (sc/rs) or per passage (rc)

  function startSession(sess, o) {
    S = {
      kind: o.kind || 'practice', mode: o.mode || 'learn', title: o.title || '', type: sess.type,
      items: sess.items, groups: sess.groups || null, answers: {}, locked: {}, idx: 0, gidx: 0,
      start: Date.now(), deadline: null, sections: null, sec: 0, hl: null, done: false, showPassage: true, showTr: false, hideQ: false
    };
    if (S.mode === 'exam') {
      var secs = 0;
      if (S.type === 'rc') secs = S.groups.length * SECS.rc;
      else S.items.forEach(function (id) { secs += SECS[QBank.typeOf(QBank.get(id))]; });
      S.deadline = Date.now() + secs * 1000;
    }
    go('#/session');
  }
  function startMock() {
    var m = QBank.buildMock(Store.state.settings.exam);
    if (!m.sections.length) { toast('إعدادات الامتحان غير صالحة', 'bad'); return; }
    S = {
      kind: 'mock', mode: 'exam', title: 'امتحان تجريبي', sections: m.sections, sec: 0, answers: {}, locked: {}, idx: 0, gidx: 0,
      start: Date.now(), deadline: Date.now() + m.sections[0].minutes * 60000, hl: null, done: false, showPassage: true, showTr: false, hideQ: false, secTimes: []
    };
    go('#/session');
  }
  function cur() {
    if (S.kind === 'mock') { var s = S.sections[S.sec]; return { type: s.type, items: s.items, groups: s.groups || null }; }
    return { type: S.type, items: S.items, groups: S.groups };
  }
  function allItems() {
    if (S.kind === 'mock') return S.sections.reduce(function (a, s) { return a.concat(s.items); }, []);
    return S.items;
  }

  routes.session = function () {
    if (!S || S.done) {
      view.innerHTML = '<div class="card empty">' + ic('pen') + '<h2>لا توجد جلسة نشطة</h2><p>اختر نوع التدريب للبدء.</p><div class="row" style="justify-content:center"><a class="btn" href="#/practice">التدريب</a><a class="btn ghost" href="#/mock">امتحان تجريبي</a></div></div>';
      return;
    }
    renderSession();
    if (S.deadline) { tick(); if (S && !S.done && parseHash().name === 'session') timerId = setInterval(tick, 1000); }
  };
  function tick() {
    if (!S || !S.deadline || S.done) { clearTimer(); return; }
    var left = (S.deadline - Date.now()) / 1000;
    var el = $('#timer');
    if (el) { $('b', el).textContent = U.fmtTime(left); el.classList.toggle('warn', left <= 30); }
    if (left <= 0) {
      clearTimer();
      if (S.kind === 'mock') { toast('انتهى وقت هذا القسم', 'bad'); nextSection(); }
      else { toast('انتهى الوقت', 'bad'); finishSession(); }
    }
  }

  function renderSession() {
    var c = cur(), isRC = c.type === 'rc';
    var answeredN = c.items.filter(function (id) { return S.answers[id] != null; }).length;
    var modeName = { learn: 'وضع التعلّم', practice: 'وضع التدريب', exam: 'وضع الامتحان' }[S.mode];
    var head = '<div class="session-head"><button type="button" class="icon-btn" id="exitBtn" aria-label="خروج" title="خروج">' + ic('x') + '</button>' +
      '<div><h2>' + esc(S.title) + '</h2><span class="tiny muted">' + modeName +
      (S.kind === 'mock' ? ' · القسم ' + (S.sec + 1) + ' من ' + S.sections.length + ' — ' + QBank.TYPE_NAMES[c.type] : '') + '</span></div><span class="spacer"></span>' +
      '<span class="badge" dir="ltr">' + answeredN + ' / ' + c.items.length + '</span>' +
      (S.deadline ? '<span class="timer" id="timer">' + ic('timer') + '<b>' + U.fmtTime((S.deadline - Date.now()) / 1000) + '</b></span>' : '') + '</div>' +
      bar(U.pct(answeredN, c.items.length));
    view.innerHTML = head + '<div id="sessBody" style="margin-top:16px"></div>';
    $('#exitBtn').onclick = function () {
      confirmBox('الخروج من الجلسة', S.mode === 'learn' ? 'إجاباتك محفوظة. هل تريد إنهاء الجلسة وعرض النتائج؟' : 'هل تريد إنهاء الجلسة الآن وعرض النتائج؟ ستُحتسب الأسئلة غير المُجاب عنها خاطئة.', 'إنهاء وعرض النتائج', finishSession, true);
    };
    if (isRC) renderReading($('#sessBody'), c); else renderSingle($('#sessBody'), c);
  }

  /* ---------- Single question (sentence completion / restatement) ---------- */
  function renderSingle(body, c) {
    var qid = c.items[S.idx], q = QBank.get(qid), t = QBank.typeOf(q);
    var chosen = S.answers[qid], locked = !!S.locked[qid];
    var learn = S.mode === 'learn';
    var meta = '<div class="q-meta"><span class="badge teal">' + QBank.TYPE_NAMES[t] + '</span>' + lvl(q.level) +
      (t === 'rs' && learn ? '<span class="badge">' + esc(QBank.STRUCTURE_NAMES[q.structure]) + '</span>' : '') +
      '<span class="spacer"></span>' + iconBtn('bookmark', 'bookmark', { qid: qid }, Store.state.bookmarks[qid] ? 'on-gold' : '', 'احفظ السؤال') + '</div>';
    var stem;
    if (t === 'sc') {
      var fill = locked ? '<span class="blank filled ok">' + esc(q.options[q.correctAnswer]) + '</span>' : chosen != null ? '<span class="blank filled">' + esc(q.options[chosen]) + '</span>' : '<span class="blank">&nbsp;</span>';
      stem = '<div class="q-text">' + esc(q.question).replace(/_{3,}/, fill) + '</div>';
    } else {
      stem = '<p class="small muted stem-label" style="margin-bottom:6px">الجملة الأصلية:</p><div class="original">' + esc(q.question) + '</div><p class="small muted stem-label">اختر الجملة الأقرب في معناها إلى الجملة الأصلية:</p>';
    }
    var opts = '<div class="options">' + q.options.map(function (o, i) {
      var cls = '';
      if (locked) { if (i === q.correctAnswer) cls = 'correct'; else if (i === chosen) cls = 'wrong'; else cls = 'dim'; }
      else if (i === chosen) cls = 'selected';
      return '<button type="button" class="opt ' + cls + '" data-opt="' + i + '"' + (locked ? ' disabled' : '') + '><span class="letter">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
    }).join('') + '</div>';
    var fb = locked ? feedback(q, chosen, true) : '';
    var last = S.idx === c.items.length - 1;
    var nav = '<div class="q-nav' + (c.items.length > 20 ? ' many' : '') + '"><button type="button" class="btn ghost" id="prevBtn"' + (S.idx === 0 ? ' disabled' : '') + '>' + ic('arrow-r') + 'السابق</button>' +
      '<span class="q-count" dir="ltr">' + (S.idx + 1) + ' / ' + c.items.length + '</span><div class="dots">' + c.items.map(function (id, i) {
        var cls = i === S.idx ? 'current ' : '';
        if (learn && S.locked[id]) cls += S.answers[id] === QBank.get(id).correctAnswer ? 'ok' : 'bad';
        else if (S.answers[id] != null) cls += 'answered';
        return '<button type="button" class="dot ' + cls + '" data-jump="' + i + '" aria-label="سؤال ' + (i + 1) + '">' + (i + 1) + '</button>';
      }).join('') + '</div>' +
      (last ? '<button type="button" class="btn ' + (S.kind === 'mock' ? 'burg' : '') + '" id="finishBtn">' + (S.kind === 'mock' ? (S.sec < S.sections.length - 1 ? 'إنهاء القسم' : 'إنهاء الامتحان') : 'إنهاء وعرض النتائج') + '</button>'
        : '<button type="button" class="btn" id="nextBtn"' + (learn && !locked ? ' disabled' : '') + '>التالي' + ic('arrow') + '</button>') + '</div>';
    body.innerHTML = '<div class="q-card' + (locked ? ' answered' : '') + '">' + meta + stem + opts + fb + nav + '</div>' +
      (S.kind === 'mock' ? '<p class="tiny muted" style="margin-top:10px">يمكنك التنقّل بين أسئلة هذا القسم وتغيير إجاباتك حتى ينتهي وقته. الوقت غير المستخدم لا يُنقل إلى القسم التالي.</p>' :
        learn ? '<p class="tiny muted session-tip" style="margin-top:10px">اختصارات: 1–4 لاختيار إجابة، Enter للسؤال التالي.</p>' : '');
    $$('[data-opt]', body).forEach(function (b) { b.onclick = function () { choose(qid, +b.getAttribute('data-opt')); }; });
    $$('[data-jump]', body).forEach(function (b) { b.onclick = function () { S.idx = +b.getAttribute('data-jump'); renderSession(); }; });
    $('#prevBtn').onclick = function () { if (S.idx > 0) { S.idx--; renderSession(); } };
    if ($('#nextBtn')) $('#nextBtn').onclick = function () { S.idx++; renderSession(); };
    if ($('#finishBtn')) $('#finishBtn').onclick = finishPrompt;
    if (S.justAnswered) window.scrollTo(0, 0);
    S.justAnswered = false;
  }
  function choose(qid, i) {
    if (S.locked[qid]) return;
    S.answers[qid] = i;
    if (S.mode === 'learn') {
      S.locked[qid] = true; S.justAnswered = true; S.fresh = qid;
      var ok = QBank.record(qid, i); Store.save();
      void ok;
      updateChips();
    }
    renderSession();
  }
  function finishPrompt() {
    var c = cur();
    var un = c.items.filter(function (id) { return S.answers[id] == null; }).length;
    var isMockSec = S.kind === 'mock' && S.sec < S.sections.length - 1;
    var go2 = isMockSec ? nextSection : finishSession;
    if (un) confirmBox(isMockSec ? 'إنهاء القسم' : 'إنهاء الجلسة', 'لم تُجب عن ' + un + ' ' + (un === 1 ? 'سؤال' : 'أسئلة') + '. لا خصم على التخمين — هل تريد المتابعة على أي حال؟', 'نعم، تابع', go2);
    else go2();
  }
  function nextSection() {
    if (!S) return;
    S.secTimes.push(Math.round((Date.now() - (S.secStart || S.start)) / 1000));
    if (S.sec < S.sections.length - 1) {
      S.sec++; S.idx = 0; S.gidx = 0; S.hl = null; S.showTr = false; S.secStart = Date.now();
      S.deadline = Date.now() + S.sections[S.sec].minutes * 60000;
      clearTimer(); renderSession(); timerId = setInterval(tick, 1000); window.scrollTo(0, 0);
    } else finishSession();
  }
  function sessionKeys(e) {
    var c = cur(); if (c.type === 'rc') return;
    var qid = c.items[S.idx];
    var k = e.key.toUpperCase();
    var map = { '1': 0, '2': 1, '3': 2, '4': 3, 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
    if (map[k] != null && !S.locked[qid]) { e.preventDefault(); choose(qid, map[k]); }
    else if (e.key === 'Enter') {
      if (S.mode === 'learn' && !S.locked[qid]) return;
      e.preventDefault();
      if (S.idx < c.items.length - 1) { S.idx++; renderSession(); }
    }
  }

  /* ---------- Feedback blocks ---------- */
  function feedback(q, chosen, live) {
    var t = QBank.typeOf(q), ok = chosen === q.correctAnswer, c = q.correctAnswer;
    var det = function (title, html, open) { return '<details class="more"' + (open ? ' open' : '') + '><summary>' + title + '</summary><div class="more-body">' + html + '</div></details>'; };
    var head = '<div class="fb-head">' + ic(ok ? 'check' : 'x') + (ok ? 'إجابة صحيحة' : (chosen == null ? 'لم تُجب' : 'إجابة غير صحيحة')) +
      (t === 'rs' ? '<span class="badge">' + esc(QBank.STRUCTURE_NAMES[q.structure]) + '</span>' : '') +
      '<span class="spacer"></span><span class="small" style="font-weight:600">الصحيحة: <span dir="ltr">' + LETTERS[c] + '</span></span></div>';
    var body = '';
    if (t === 'sc') {
      if (!live) body += '<div class="en-block">' + esc(q.question).replace(/_{3,}/, '<mark>' + esc(q.options[c]) + '</mark>') + '</div>';
      body += '<div class="ar-block">' + esc(q.translationArabic) + '</div>' +
        '<p class="fb-ex">' + esc(q.explanationArabic) + '</p>' + det('لماذا الخيارات الأخرى خاطئة؟', whyList(q));
    } else if (t === 'rs') {
      var k0 = [], k1 = [];
      q.keyExpressions.forEach(function (p) { k0 = k0.concat(phraseParts(p[0])); k1 = k1.concat(phraseParts(p[1])); });
      body += '<p class="fb-ex">' + esc(q.explanationArabic) + '</p>' +
        det('الترجمة والتعابير المتكافئة',
          '<div class="en-block">' + highlight(q.question, k0, 'k1') + '</div><div class="ar-block">' + esc(q.translationArabic) + '</div>' +
          '<div class="en-block" style="margin-top:8px">' + highlight(q.options[c], k1, 'k2') + '</div><div class="ar-block">' + esc(q.translationCorrectArabic) + '</div>' +
          (q.keyExpressions.length ? '<div class="pairs" style="margin-top:8px">' + q.keyExpressions.map(function (p) {
            return '<div class="pair"><mark class="k1">' + esc(p[0]) + '</mark><span class="arrow">⟷</span><mark class="k2">' + esc(p[1]) + '</mark></div>';
          }).join('') + '</div>' : ''), !live) +
        det('لماذا الخيارات الأخرى خاطئة؟', whyList(q));
    } else {
      body += '<p class="fb-ex">' + esc(q.explanationArabic) + '</p>' +
        det('الدليل من النص', '<div class="en-block">“' + esc(q.evidence) + '”</div>' +
          (live && S && !S.done ? '<button type="button" class="btn sm soft" data-act="showev" data-qid="' + q.id + '">' + ic('eye') + 'أظهر الدليل في النص</button>' : ''), !live);
    }
    var vids = (q.vocabularyIds || []).filter(Boolean);
    if (vids.length) {
      body += det('كلمات من السؤال (' + vids.length + ') — أُضيفت إلى «كلماتي»', '<div class="vocab-mini">' + vids.map(function (id) {
        var v = Vocab.get(id);
        return '<span class="vm"><span class="en">' + esc(v.word) + '</span><span>' + esc(v.arabic) + '</span>' + iconBtn('speaker', 'speak', { text: v.word }, '', 'استمع') + '</span>';
      }).join('') + '</div>');
    }
    return '<div class="fb ' + (ok ? 'ok' : 'bad') + (live && S && S.fresh === q.id ? ' fresh' : '') + '">' + head + body + '</div>';
  }
  function whyList(q) {
    return '<ul>' + q.options.map(function (o, i) {
      if (i === q.correctAnswer) return '';
      return '<li><b class="en" dir="ltr">' + LETTERS[i] + '. ' + esc(o) + '</b><br>' + esc(q.whyWrong[i] || '') + '</li>';
    }).join('') + '</ul>';
  }

  /* ---------- Reading comprehension ---------- */
  function renderReading(body, c) {
    var g = c.groups[S.gidx], p = QBank.passage(g.pid), learn = S.mode === 'learn';
    var allAnswered = g.qids.every(function (id) { return S.answers[id] != null; });
    var phrases = [];
    if (S.hl) { var hq = QBank.get(S.hl); if (hq && hq.passageId === p.id) phrases = phraseParts(hq.evidence); }
    var passageHtml = '<div class="passage"><div class="row between" style="margin-bottom:6px"><span class="badge">' + esc(QBank.TOPIC_NAMES[p.topic]) + '</span>' + lvl(p.level) + '</div>' +
      '<h3>' + esc(p.title) + '</h3><div class="body">' + (phrases.length ? highlight(p.text, phrases, 'k1') : esc(p.text)) + '</div>' +
      (learn ? glossaryHtml(p) : '') +
      (learn && allAnswered ? '<button type="button" class="btn sm soft" id="trBtn" style="margin-top:14px">' + ic('globe') + (S.showTr ? 'إخفاء الترجمة العربية' : 'عرض الترجمة العربية للنص') + '</button>' +
        (S.showTr ? '<div class="trans">' + esc(p.translationArabic) + '</div>' : '') : (learn ? '<p class="tiny muted" style="margin-top:12px">تظهر الترجمة العربية بعد الإجابة عن جميع الأسئلة.</p>' : '')) +
      '</div>';
    var qs = '<div class="rc-questions">' + g.qids.map(function (qid, n) {
      var q = QBank.get(qid), chosen = S.answers[qid], locked = !!S.locked[qid];
      return '<div class="rc-q" id="rcq' + qid + '"><div class="q-meta"><span class="badge teal">سؤال ' + (n + 1) + '</span>' +
        (learn ? '<span class="badge">' + esc(QBank.RC_TYPE_NAMES[q.questionType] || q.questionType) + '</span>' : '') + '<span class="spacer"></span>' +
        iconBtn('bookmark', 'bookmark', { qid: qid }, Store.state.bookmarks[qid] ? 'on-gold' : '', 'احفظ السؤال') + '</div>' +
        '<div class="q-text">' + esc(q.question) + '</div><div class="options">' + q.options.map(function (o, i) {
          var cls = '';
          if (locked) { if (i === q.correctAnswer) cls = 'correct'; else if (i === chosen) cls = 'wrong'; }
          else if (i === chosen) cls = 'selected';
          return '<button type="button" class="opt ' + cls + '" data-q="' + qid + '" data-o="' + i + '"' + (locked ? ' disabled' : '') + '><span class="letter">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
        }).join('') + '</div>' + (locked ? feedback(q, chosen, true) : '') + '</div>';
    }).join('');
    var multi = c.groups.length > 1, lastG = S.gidx === c.groups.length - 1;
    qs += '<div class="q-nav">' + (multi ? '<button type="button" class="btn ghost" id="prevP"' + (S.gidx === 0 ? ' disabled' : '') + '>' + ic('arrow-r') + 'النص السابق</button><span class="badge" dir="ltr">' + (S.gidx + 1) + ' / ' + c.groups.length + '</span>' : '<span></span>') +
      (lastG ? '<button type="button" class="btn ' + (S.kind === 'mock' ? 'burg' : '') + '" id="finishBtn">' + (S.kind === 'mock' ? (S.sec < S.sections.length - 1 ? 'إنهاء القسم' : 'إنهاء الامتحان') : 'إنهاء وعرض النتائج') + '</button>'
        : '<button type="button" class="btn" id="nextP">النص التالي' + ic('arrow') + '</button>') + '</div></div>';
    body.innerHTML = '<div class="row" style="margin-bottom:10px"><div class="seg rc-switch" style="flex:1"><button type="button" id="swP" class="' + (S.showPassage ? 'active' : '') + '">النص</button><button type="button" id="swQ" class="' + (!S.showPassage ? 'active' : '') + '">الأسئلة</button></div>' +
      '<button type="button" class="btn sm ghost" id="hideQ">' + ic('eye') + (S.hideQ ? 'إظهار الأسئلة' : 'إخفاء الأسئلة') + '</button></div>' +
      '<div class="reading ' + (S.showPassage ? 'show-p' : 'show-q') + '"' + (S.hideQ ? ' style="grid-template-columns:1fr"' : '') + '>' + passageHtml + (S.hideQ ? '' : qs) + '</div>';
    $$('[data-q]', body).forEach(function (b) {
      b.onclick = function () {
        var qid = +b.getAttribute('data-q');
        if (S.locked[qid]) return;
        S.answers[qid] = +b.getAttribute('data-o');
        if (learn) { S.locked[qid] = true; S.fresh = qid; var ok = QBank.record(qid, S.answers[qid]); Store.save(); void ok; updateChips(); }
        var y = window.scrollY; S.showPassage = false; renderSession(); window.scrollTo(0, y);
      };
    });
    $('#swP').onclick = function () { S.showPassage = true; renderSession(); };
    $('#swQ').onclick = function () { S.showPassage = false; S.hideQ = false; renderSession(); };
    $('#hideQ').onclick = function () { S.hideQ = !S.hideQ; if (S.hideQ) S.showPassage = true; renderSession(); };
    if ($('#trBtn')) $('#trBtn').onclick = function () { S.showTr = !S.showTr; renderSession(); };
    if ($('#prevP')) $('#prevP').onclick = function () { S.gidx--; S.hl = null; S.showTr = false; S.showPassage = true; renderSession(); window.scrollTo(0, 0); };
    if ($('#nextP')) $('#nextP').onclick = function () { S.gidx++; S.hl = null; S.showTr = false; S.showPassage = true; renderSession(); window.scrollTo(0, 0); };
    if ($('#finishBtn')) $('#finishBtn').onclick = finishPrompt;
  }

  /* ---------- Finish & results ---------- */
  function finishSession() {
    if (!S || S.done) return;
    clearTimer();
    var items = allItems(), correct = 0, rows = [];
    items.forEach(function (qid) {
      var q = QBank.get(qid), ch = S.answers[qid];
      if (S.mode !== 'learn' && ch != null) QBank.record(qid, ch);
      var ok = ch === q.correctAnswer; if (ok) correct++;
      rows.push({ qid: qid, chosen: ch == null ? null : ch, ok: ok });
    });
    var secs = Math.round((Date.now() - S.start) / 1000);
    var sections = null;
    if (S.kind === 'mock') {
      if (S.secTimes.length < S.sections.length) S.secTimes.push(Math.round((Date.now() - (S.secStart || S.start)) / 1000));
      sections = S.sections.map(function (s, i) {
        var ok = s.items.filter(function (id) { return S.answers[id] === QBank.get(id).correctAnswer; }).length;
        return { type: s.type, total: s.items.length, correct: ok, minutes: s.minutes, used: S.secTimes[i] || 0 };
      });
    }
    var entry = { kind: S.kind, type: S.kind === 'mock' ? 'mock' : S.type, mode: S.mode, title: S.title, total: items.length, correct: correct, secs: secs, sections: sections };
    QBank.addHistory(entry);
    Store.save();
    LAST = Object.assign({ rows: rows }, entry);
    S.done = true;
    go('#/results');
  }
  routes.results = function () {
    if (!LAST) { view.innerHTML = '<div class="card empty">' + ic('chart') + '<p>لا توجد نتائج لعرضها.</p><a class="btn" href="#/home">الرئيسية</a></div>'; return; }
    var R = LAST, p = U.pct(R.correct, R.total);
    var wrong = R.rows.filter(function (r) { return !r.ok; });
    var byType = {};
    R.rows.forEach(function (r) { var t = QBank.typeOf(QBank.get(r.qid)); var o = byType[t] || (byType[t] = { n: 0, ok: 0 }); o.n++; if (r.ok) o.ok++; });
    var msg = p >= 85 ? 'أداء ممتاز! 🎉' : p >= 70 ? 'أداء جيد جدًا — واصل!' : p >= 50 ? 'بداية جيدة — راجع الأخطاء أدناه.' : 'لا بأس — كل خطأ فرصة للتعلّم. راجع الشروحات.';
    view.innerHTML = '<div class="page-head"><div><span class="eyebrow">' + esc(R.title) + '</span><h1>النتائج</h1></div></div>' +
      '<div class="card"><div class="score-hero"><div class="score-ring" style="--p:' + p + '"><span>' + p + '%</span></div><div>' +
      '<h2>' + msg + '</h2><div class="kpis"><div><b dir="ltr">' + R.correct + ' / ' + R.total + '</b>إجابات صحيحة</div><div><b dir="ltr">' + U.fmtTime(R.secs) + '</b>الوقت</div>' +
      Object.keys(byType).map(function (t) { return '<div><b dir="ltr">' + byType[t].ok + '/' + byType[t].n + '</b>' + QBank.TYPE_NAMES[t] + '</div>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:14px">' + (wrong.length ? '<button type="button" class="btn" id="retryWrong">' + ic('alert') + 'أعد الأسئلة الخاطئة (' + wrong.length + ')</button>' : '') +
      (R.kind === 'mock' ? '<a class="btn soft" href="#/mock">امتحان جديد</a>' : '') + '<a class="btn ghost" href="#/home">الرئيسية</a></div></div></div>' +
      (R.kind === 'mock' ? '<div class="disclaimer" style="margin-top:16px">' + ic('alert') + '<div><b>تنبيه:</b> هذه نتيجة تدريبية تقريبية لمساعدتك على قياس تقدّمك، وليست علامة أميرنت رسمية ولا تُحوَّل إلى سلّم العلامات الرسمي. العلامة الرسمية تصدر عن المركز القطري للامتحانات والتقييم فقط.</div></div>' +
        '<table class="table" style="margin-top:14px"><thead><tr><th>القسم</th><th>النوع</th><th>الصحيحة</th><th>الوقت المستخدم</th></tr></thead><tbody>' +
        R.sections.map(function (s, i) { return '<tr><td>' + (i + 1) + '</td><td>' + QBank.TYPE_NAMES[s.type] + '</td><td class="num">' + s.correct + ' / ' + s.total + '</td><td class="num">' + U.fmtTime(s.used) + ' / ' + U.fmtTime(s.minutes * 60) + '</td></tr>'; }).join('') +
        '</tbody></table>' : '') +
      '</div><h2 style="margin-top:22px">مراجعة الإجابات</h2><div id="reviewList">' + R.rows.map(function (r, i) {
        var q = QBank.get(r.qid);
        return '<div class="review-item"><button type="button" data-act="toggle" data-target="rv' + i + '" aria-expanded="false">' +
          '<span class="badge ' + (r.ok ? 'ok' : 'bad') + '">' + ic(r.ok ? 'check' : 'x') + '</span><span class="badge">' + QBank.TYPE_NAMES[QBank.typeOf(q)] + '</span>' +
          '<span class="preview">' + esc(q.question) + '</span></button><div class="review-body" id="rv' + i + '" hidden>' + reviewBody(q, r.chosen) + '</div></div>';
      }).join('') + '</div>';
    if ($('#retryWrong')) $('#retryWrong').onclick = function () {
      var ids = wrong.map(function (r) { return r.qid; });
      var rc = ids.filter(function (id) { return QBank.typeOf(QBank.get(id)) === 'rc'; });
      var other = ids.filter(function (id) { return QBank.typeOf(QBank.get(id)) !== 'rc'; });
      if (other.length) startSession({ type: 'mix', items: other }, { mode: 'learn', kind: 'retry', title: 'إعادة الأسئلة الخاطئة' });
      else startSession(QBank.buildSession('rc', { ids: rc }), { mode: 'learn', kind: 'retry', title: 'إعادة أسئلة الفهم المقروء' });
    };
  };
  function reviewBody(q, chosen) {
    var t = QBank.typeOf(q);
    var stem = t === 'rs' ? '<div class="original">' + esc(q.question) + '</div>' : t === 'rc' ? '<p class="small"><b>' + esc(QBank.passage(q.passageId).title) + '</b> · <button type="button" class="btn sm ghost" data-act="passage" data-pid="' + q.passageId + '">' + ic('doc') + 'النص والترجمة</button></p><div class="q-text" style="font-size:17px">' + esc(q.question) + '</div>' : '<div class="q-text" style="font-size:17px">' + esc(q.question) + '</div>';
    return stem + '<div class="options">' + q.options.map(function (o, i) {
      var cls = i === q.correctAnswer ? 'correct' : (i === chosen ? 'wrong' : '');
      return '<button type="button" class="opt ' + cls + '" disabled><span class="letter">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
    }).join('') + '</div>' + feedback(q, chosen);
  }

  /* =================== MOCK EXAM =================== */
  routes.mock = function () {
    var cfg = Store.state.settings.exam;
    var totalQ = cfg.reduce(function (a, s) { return a + (s.type === 'rc' ? 5 * s.count : +s.count); }, 0);
    var totalM = cfg.reduce(function (a, s) { return a + (+s.minutes); }, 0);
    var mocks = Store.state.history.filter(function (h) { return h.kind === 'mock'; }).slice(0, 8);
    var active = S && !S.done && S.kind === 'mock';
    view.innerHTML = '<div class="page-head"><div><span class="eyebrow">محاكاة مؤقّتة</span><h1>امتحان أميرنت التجريبي</h1><p>أقسام منفصلة لكلٍّ منها وقت خاص، بلا تلميحات، مع تقرير أداء مفصّل في النهاية.</p></div></div>' +
      '<div class="grid g2"><div class="card"><div class="card-title"><h2>بنية الامتحان</h2><a href="#/settings" class="small">تعديل البنية</a></div>' +
      '<table class="table"><thead><tr><th>القسم</th><th>نوع الأسئلة</th><th>عدد الأسئلة</th><th>الوقت</th></tr></thead><tbody>' +
      cfg.map(function (s, i) { return '<tr><td class="num">' + (i + 1) + '</td><td>' + QBank.TYPE_NAMES[s.type] + '</td><td class="num">' + (s.type === 'rc' ? s.count + ' نص × 5' : s.count) + '</td><td class="num">' + s.minutes + ' د</td></tr>'; }).join('') +
      '</tbody></table><div class="kpis" style="margin:14px 0"><div><b dir="ltr">' + totalQ + '</b>سؤالًا</div><div><b dir="ltr">' + totalM + '</b>دقيقة</div><div><b dir="ltr">' + cfg.length + '</b>أقسام</div></div>' +
      (active ? '<a class="btn block" href="#/session">متابعة الامتحان الجاري</a>' : '<button type="button" class="btn block burg" id="mockStart">' + ic('timer') + 'ابدأ الامتحان التجريبي</button>') + '</div>' +
      '<div class="stack"><div class="card"><h3>قبل أن تبدأ</h3><ul class="tip-list">' +
      '<li>البنية الافتراضية مأخوذة من وصف المركز القطري: إكمال جمل (أقسام 1، 2، 6 — 4 أسئلة/4 دقائق)، نص قراءة (قسم 3 — 5 أسئلة/15 دقيقة)، إعادة صياغة (أقسام 4، 5 — 3 أسئلة/6 دقائق).</li>' +
      '<li>يمكنك التنقّل داخل القسم وتغيير الإجابات حتى ينتهي وقته، ثم ينتقل الامتحان تلقائيًا إلى القسم التالي.</li>' +
      '<li>الوقت غير المستخدم لا يُنقل إلى القسم التالي. لا خصم على الإجابات الخاطئة، لذا خمّن عند الشكّ.</li>' +
      '<li>قد يغيّر المركز بنية الامتحان؛ تحقّق دائمًا من <a href="' + NITE.tips + '" target="_blank" rel="noopener">الصفحة الرسمية</a>، وعدّل البنية من الإعدادات.</li></ul>' +
      '<div class="disclaimer" style="margin-top:12px">' + ic('alert') + '<div>النتيجة هنا تدريبية فقط وليست علامة أميرنت رسمية.</div></div></div>' +
      '<div class="card"><h3>امتحاناتك السابقة</h3>' + (mocks.length ? '<table class="table"><thead><tr><th>التاريخ</th><th>النتيجة</th><th>الوقت</th></tr></thead><tbody>' +
        mocks.map(function (h) { return '<tr><td class="num">' + dateStr(h.date) + '</td><td class="num">' + U.pct(h.correct, h.total) + '% (' + h.correct + '/' + h.total + ')</td><td class="num">' + U.fmtTime(h.secs) + '</td></tr>'; }).join('') + '</tbody></table>'
        : '<p class="muted small">لم تُجرِ أي امتحان تجريبي بعد.</p>') + '</div></div></div>';
    if ($('#mockStart')) $('#mockStart').onclick = function () {
      confirmBox('بدء الامتحان التجريبي', 'سيبدأ المؤقّت فور البدء (' + totalM + ' دقيقة إجمالًا). هل أنت مستعد؟', 'ابدأ', startMock);
    };
  };

  /* =================== MISTAKES NOTEBOOK =================== */
  routes.mistakes = function (arg) {
    var tab = arg[0] === 'bookmarks' ? 'bookmarks' : 'mistakes';
    var src = tab === 'mistakes' ? Store.state.mistakes : Store.state.bookmarks;
    var ids = Object.keys(src).map(Number).filter(function (id) { return QBank.get(id); }).sort(function (a, b) { return src[b] - src[a]; });
    var by = { sc: [], rs: [], rc: [] };
    ids.forEach(function (id) { by[QBank.typeOf(QBank.get(id))].push(id); });
    view.innerHTML = '<div class="page-head"><div><h1>دفتر الأخطاء</h1><p>كل سؤال تخطئ فيه يُحفظ هنا تلقائيًا، ويُزال عندما تجيب عنه إجابة صحيحة لاحقًا.</p></div></div>' +
      '<nav class="tabs"><a href="#/mistakes" class="' + (tab === 'mistakes' ? 'active' : '') + '">' + ic('alert') + 'الأخطاء (' + Object.keys(Store.state.mistakes).length + ')</a>' +
      '<a href="#/mistakes/bookmarks" class="' + (tab === 'bookmarks' ? 'active' : '') + '">' + ic('bookmark') + 'الأسئلة المحفوظة (' + Object.keys(Store.state.bookmarks).length + ')</a></nav>' +
      (ids.length ? '<div class="grid g3" style="margin-bottom:18px">' + ['sc', 'rs', 'rc'].map(function (t) {
        return '<button type="button" class="btn ' + (by[t].length ? 'soft' : 'ghost') + '" data-prac="' + t + '"' + (by[t].length ? '' : ' disabled') + '>' + ic('arrow') + 'تدرّب: ' + QBank.TYPE_NAMES[t] + ' (' + by[t].length + ')</button>';
      }).join('') + '</div>' +
        ids.map(function (id, i) {
          var q = QBank.get(id), s = QBank.qst(id);
          return '<div class="review-item"><div class="row" style="padding:10px 14px">' +
            '<button type="button" class="spacer" style="background:none;border:0;display:flex;gap:10px;align-items:center;min-width:0;text-align:right" data-act="toggle" data-target="mk' + i + '">' +
            '<span class="badge">' + QBank.TYPE_NAMES[QBank.typeOf(q)] + '</span>' + lvl(q.level) + '<span class="preview">' + esc(q.question) + '</span></button>' +
            (s ? '<span class="tiny muted" dir="ltr">' + s.ok + '✓ ' + s.bad + '✗</span>' : '') +
            '<button type="button" class="icon-btn" data-remove="' + id + '" aria-label="إزالة" title="إزالة">' + ic('x') + '</button></div>' +
            '<div class="review-body" id="mk' + i + '" hidden>' + reviewBody(q, s ? s.lastChoice : null) + '</div></div>';
        }).join('')
        : '<div class="card empty">' + ic(tab === 'mistakes' ? 'check' : 'bookmark') + '<p>' + (tab === 'mistakes' ? 'لا توجد أخطاء محفوظة. ممتاز!' : 'لم تحفظ أي سؤال بعد. استخدم زرّ الحفظ بجانب أي سؤال.') + '</p></div>');
    $$('[data-prac]').forEach(function (b) {
      b.onclick = function () {
        var t = b.getAttribute('data-prac');
        var sess = QBank.buildSession(t, { ids: by[t] });
        startSession(sess, { mode: 'learn', kind: 'mistakes', title: (tab === 'mistakes' ? 'إعادة الأخطاء: ' : 'المحفوظة: ') + QBank.TYPE_NAMES[t] });
      };
    });
    $$('[data-remove]').forEach(function (b) {
      b.onclick = function () {
        var id = +b.getAttribute('data-remove');
        if (tab === 'mistakes') QBank.removeMistake(id); else QBank.toggleBookmark(id);
        toast('أُزيل السؤال'); render();
      };
    });
  };

  /* =================== STATISTICS =================== */
  routes.stats = function () {
    var t = QBank.totals(), vc = Vocab.counts(), L = QBank.levelEstimate();
    var byType = QBank.breakdown(function (q) { return QBank.typeOf(q); });
    var byLevel = QBank.breakdown(function (q) { return q.level; });
    var byStruct = QBank.breakdown(function (q) { return q.structure; }, D.restatements);
    var byRC = QBank.breakdown(function (q) { return q.questionType; }, D.readingQuestions);
    var byTopic = QBank.breakdown(function (q) { return QBank.passage(q.passageId).topic; }, D.readingQuestions);
    var weak = QBank.weaknesses().filter(function (x) { return x.acc < 70; }).slice(0, 5);
    var bars = function (obj, names) {
      var keys = Object.keys(obj);
      if (!keys.length) return '<p class="muted small">لا توجد بيانات بعد.</p>';
      keys.sort(function (a, b) { return obj[a].acc - obj[b].acc; });
      return keys.map(function (k) { return '<div class="bar-row"><span>' + esc(names ? (names[k] || k) : k) + ' <span class="tiny muted">(' + obj[k].n + ')</span></span>' + bar(obj[k].acc, obj[k].acc < 60 ? 'burg' : '') + '<b dir="ltr">' + obj[k].acc + '%</b></div>'; }).join('');
    };
    var days = [], dt = new Date();
    for (var i = 13; i >= 0; i--) { var d = new Date(dt.getTime() - i * 86400000); var k = U.today(d); var a = Store.state.days[k] || { q: 0, w: 0 }; days.push({ k: k, n: a.q + a.w, label: d.getDate() }); }
    var maxN = Math.max.apply(null, days.map(function (x) { return x.n; }).concat([1]));
    var hist = Store.state.history.slice(0, 15);
    var modeNames = { learn: 'تعلّم', practice: 'تدريب', exam: 'امتحان' };
    view.innerHTML = '<div class="page-head"><div><h1>الإحصاءات وتحليل نقاط الضعف</h1><p>تتبّع تقدّمك واعرف أين تحتاج إلى مزيد من التدريب.</p></div></div>' +
      '<div class="grid g4">' + stat('أسئلة مُجاب عنها', t.answered, 'pen') + stat('نسبة الدقّة', t.answered ? t.accuracy + '%' : '—', 'chart') +
      stat('المستوى التقديري', '<span dir="ltr">' + esc(L.code) + '</span>', 'trophy', esc(L.name)) + stat('كلمات محفوظة', vc.learned, 'book') + '</div>' +
      '<div class="card" style="margin-top:16px"><h2>' + ic('alert') + ' أضعف المجالات</h2>' + (weak.length ? weak.map(function (x) {
        return '<div class="bar-row"><span>' + esc(x.label) + '</span>' + bar(x.acc, 'burg') + '<b dir="ltr">' + x.acc + '%</b></div>';
      }).join('') + '<p class="small muted" style="margin-top:8px">نصيحة: ابدأ بأضعف مجال في وضع التعلّم، واقرأ شرح كل خيار خاطئ، ثم أعد الأخطاء من دفتر الأخطاء بعد يومين.</p>' +
        '<div class="row">' + ['sc', 'rs', 'rc'].map(function (k) { return '<a class="btn sm soft" href="#/' + k + '">' + QBank.TYPE_NAMES[k] + '</a>'; }).join('') + '</div>'
        : '<p class="muted small">' + (t.answered < 10 ? 'أجب عن مزيد من الأسئلة (3 محاولات على الأقل في كل مجال) ليظهر التحليل.' : 'لا توجد مجالات تقلّ دقّتك فيها عن 70%. أحسنت!') + '</p>') + '</div>' +
      '<div class="grid g2" style="margin-top:16px"><div class="card"><h3>حسب نوع السؤال</h3>' + bars(byType, QBank.TYPE_NAMES) + '<h3 style="margin-top:16px">حسب المستوى</h3>' + bars(byLevel, { B1: 'B1 — متوسط', B2: 'B2 — فوق المتوسط', C1: 'C1 — متقدّم' }) + '</div>' +
      '<div class="card"><h3>إعادة الصياغة: حسب التركيب</h3>' + bars(byStruct, QBank.STRUCTURE_NAMES) + '</div>' +
      '<div class="card"><h3>الفهم المقروء: حسب نوع السؤال</h3>' + bars(byRC, QBank.RC_TYPE_NAMES) + '<h3 style="margin-top:16px">حسب المجال</h3>' + bars(byTopic, QBank.TOPIC_NAMES) + '</div>' +
      '<div class="card"><h3>المفردات حسب الفئة</h3>' + Vocab.categoryProgress().map(function (c) {
        return '<div class="bar-row"><span>' + esc(CAT_AR[c.index - 1]) + '</span>' + bar(U.pct(c.learned, c.total)) + '<b dir="ltr">' + c.learned + '</b></div>';
      }).join('') + '</div></div>' +
      '<div class="card" style="margin-top:16px"><h3>نشاطك في آخر 14 يومًا</h3><div class="spark">' + days.map(function (x, i) {
        return '<div class="' + (i === 13 ? 'today' : '') + '" style="height:' + Math.max(3, Math.round(x.n / maxN * 100)) + '%" title="' + x.k + ': ' + x.n + '"></div>';
      }).join('') + '</div><div class="spark-labels">' + days.map(function (x) { return '<span>' + x.label + '</span>'; }).join('') + '</div></div>' +
      '<div class="card" style="margin-top:16px"><h3>سجلّ الجلسات</h3>' + (hist.length ? '<div style="overflow-x:auto"><table class="table"><thead><tr><th>التاريخ</th><th>الجلسة</th><th>الوضع</th><th>النتيجة</th><th>الوقت</th></tr></thead><tbody>' +
        hist.map(function (h) { return '<tr><td class="num">' + dateStr(h.date) + '</td><td>' + esc(h.title || '') + '</td><td>' + (modeNames[h.mode] || '') + '</td><td class="num">' + h.correct + '/' + h.total + ' (' + U.pct(h.correct, h.total) + '%)</td><td class="num">' + U.fmtTime(h.secs) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' : '<p class="muted small">لا توجد جلسات بعد.</p>') + '</div>';
  };

  /* =================== MORE (mobile) =================== */
  routes.more = function () {
    view.innerHTML = '<div class="page-head"><div><h1>المزيد</h1></div></div><div class="grid g2 more-grid">' +
      '<a href="#/mistakes">' + ic('alert') + 'دفتر الأخطاء</a><a href="#/mistakes/bookmarks">' + ic('bookmark') + 'الأسئلة المحفوظة</a>' +
      '<a href="#/stats">' + ic('chart') + 'الإحصاءات ونقاط الضعف</a><a href="#/vocab/challenge">' + ic('trophy') + 'التحدّي اليومي</a>' +
      '<a href="#/vocab/lists">' + ic('list') + 'قوائمي</a><a href="#/settings">' + ic('gear') + 'الإعدادات والمصادر</a></div>';
  };

  /* =================== SETTINGS =================== */
  routes.settings = function () {
    var s = Store.state.settings;
    var rep = D.validate();
    view.innerHTML = '<div class="page-head"><div><h1>الإعدادات</h1><p>أهدافك اليومية، النطق، بنية الامتحان التجريبي وإدارة بياناتك.</p></div></div>' +
      '<div class="grid g2"><div class="card"><h2>الأهداف اليومية</h2><div class="grid g3">' +
      numField('goalQ', 'أسئلة يوميًا', s.goalQ, 5, 200) + numField('goalW', 'مفردات يوميًا', s.goalW, 5, 200) + numField('newPerDay', 'كلمات جديدة في المراجعة', s.newPerDay, 0, 100) +
      '</div><h2 style="margin-top:18px">النطق</h2><div class="grid g2">' +
      selectField('accent', 'اللهجة', [['en-US', 'أمريكية (en-US)'], ['en-GB', 'بريطانية (en-GB)']], s.accent) +
      '<label class="field"><span>السرعة: <b id="rateVal" dir="ltr">' + s.rate + '</b></span><input type="range" id="rate" min="0.5" max="1.3" step="0.1" value="' + s.rate + '"></label></div>' +
      '<div class="row" style="margin-top:12px"><button type="button" class="btn soft" id="testVoice">' + ic('speaker') + 'جرّب النطق</button>' + (Speech.ok ? '' : '<span class="small" style="color:var(--burg-600)">المتصفّح لا يدعم النطق الصوتي.</span>') + '</div>' +
      '<button type="button" class="btn block" id="saveSettings" style="margin-top:18px">حفظ الإعدادات</button></div>' +

      '<div class="card"><h2>بنية الامتحان التجريبي</h2><p class="small muted">البنية الافتراضية تتبع الوصف الرسمي الحالي، لكن يمكنك تعديلها إذا تغيّر الامتحان. في أقسام الفهم المقروء، العدد = عدد النصوص (كل نص 5 أسئلة، حتى 3 نصوص).</p><div id="examRows"></div>' +
      '<div class="row" style="margin-top:12px"><button type="button" class="btn sm soft" id="addSec">' + ic('plus') + 'إضافة قسم</button><button type="button" class="btn sm ghost" id="resetSec">استعادة البنية الرسمية</button><span class="spacer"></span><button type="button" class="btn sm" id="saveSec">حفظ البنية</button></div></div></div>' +

      '<div class="grid g2" style="margin-top:16px"><div class="card"><h2>بياناتك</h2><p class="small muted">يُحفظ تقدّمك في هذا المتصفّح فقط (localStorage)' + (Store.available() ? '.' : ' — <b style="color:var(--burg-600)">التخزين غير متاح حاليًا، لذا لن يُحفظ التقدّم بعد إغلاق الصفحة.</b>') + ' صدّر نسخة احتياطية لنقلها إلى جهاز آخر.</p>' +
      '<div class="row"><button type="button" class="btn soft" id="exportBtn">تصدير التقدّم (JSON)</button><label class="btn ghost" style="cursor:pointer">استيراد<input type="file" id="importFile" accept=".json,application/json" hidden></label>' +
      '<button type="button" class="btn burg" id="resetBtn">إعادة ضبط كل التقدّم</button></div></div>' +

      '<div class="card"><h2>تقرير التحقّق من المحتوى</h2><div class="kpis" style="margin-bottom:10px"><div><b dir="ltr">' + rep.vocabularyEntries + '</b>كلمة</div><div><b dir="ltr">' + rep.totalQuestions + '</b>سؤالًا</div><div><b dir="ltr">' + rep.readingPassages + '</b>نصًّا</div></div><ul class="check-list">' +
      Object.keys(rep.checks).map(function (k) { return '<li class="' + (rep.checks[k] ? 'pass' : 'fail') + '">' + ic(rep.checks[k] ? 'check' : 'x') + '<span class="en-ui">' + esc(k) + '</span></li>'; }).join('') + '</ul></div></div>' +

      '<div class="card" style="margin-top:16px"><h2>عن التطبيق والمصادر</h2>' +
      '<p class="small">جميع الأسئلة والنصوص في هذا التطبيق <b>أصلية</b> وكُتبت خصيصًا على نمط امتحان أميرنت ومستواه، ولم تُنسخ من بنوك أسئلة محمية. لا يدّعي التطبيق أنه يجمع كل الأسئلة المتاحة على الإنترنت، والنتائج تدريبية وليست علامات رسمية.</p>' +
      '<p class="small">بنية الأقسام والتوقيت مأخوذة من الصفحات الرسمية للمركز القطري للامتحانات والتقييم (NITE):</p><ul class="tip-list">' +
      '<li><a href="' + NITE.main + '" target="_blank" rel="noopener">صفحة امتحان أميرنت الرسمية</a></li>' +
      '<li><a href="' + NITE.tips + '" target="_blank" rel="noopener">نصائح وبنية الأقسام (بالإنجليزية)</a> — <a href="' + NITE.tipsAr + '" target="_blank" rel="noopener">بالعربية</a></li>' +
      '<li><a href="' + NITE.practice + '" target="_blank" rel="noopener">امتحان تدريبي رسمي من المركز</a> — يُنصح بحلّه قبل الامتحان الحقيقي.</li></ul></div>';

    var rate = $('#rate');
    rate.oninput = function () { $('#rateVal').textContent = rate.value; };
    $('#testVoice').onclick = function () {
      s.accent = $('#accent').value; s.rate = +rate.value;
      if (!Speech.speak('The scientist\'s discovery had a significant impact on modern medicine.')) toast('النطق غير مدعوم', 'bad');
    };
    $('#saveSettings').onclick = function () {
      var clamp = function (v, a, b, d) { v = parseInt(v, 10); return isNaN(v) ? d : Math.max(a, Math.min(b, v)); };
      s.goalQ = clamp($('#goalQ').value, 5, 200, 20); s.goalW = clamp($('#goalW').value, 5, 200, 10); s.newPerDay = clamp($('#newPerDay').value, 0, 100, 15);
      s.accent = $('#accent').value; s.rate = +rate.value;
      Store.save(); updateChips(); toast('حُفظت الإعدادات', 'ok');
    };
    var rows = s.exam.map(function (x) { return Object.assign({}, x); });
    var drawRows = function () {
      $('#examRows').innerHTML = rows.map(function (r, i) {
        return '<div class="section-row"><label class="field"><span>القسم ' + (i + 1) + '</span><select class="input" data-f="type" data-i="' + i + '">' +
          [['sc', 'إكمال الجمل'], ['rs', 'إعادة الصياغة'], ['rc', 'الفهم المقروء']].map(function (o) { return '<option value="' + o[0] + '"' + (r.type === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
          '<label class="field"><span>' + (r.type === 'rc' ? 'نصوص' : 'أسئلة') + '</span><input class="input" type="number" min="1" max="' + (r.type === 'rc' ? 3 : 20) + '" value="' + r.count + '" data-f="count" data-i="' + i + '"></label>' +
          '<label class="field"><span>دقائق</span><input class="input" type="number" min="1" max="60" value="' + r.minutes + '" data-f="minutes" data-i="' + i + '"></label>' +
          '<button type="button" class="icon-btn" data-del="' + i + '" aria-label="حذف القسم" title="حذف"' + (rows.length < 2 ? ' disabled' : '') + '>' + ic('x') + '</button></div>';
      }).join('');
      $$('#examRows [data-f]').forEach(function (el) {
        el.onchange = function () {
          var i = +el.getAttribute('data-i'), f = el.getAttribute('data-f');
          rows[i][f] = f === 'type' ? el.value : Math.max(1, parseInt(el.value, 10) || 1);
          if (rows[i].type === 'rc') rows[i].count = Math.min(3, rows[i].count);
          if (f === 'type') drawRows();
        };
      });
      $$('#examRows [data-del]').forEach(function (b) { b.onclick = function () { rows.splice(+b.getAttribute('data-del'), 1); drawRows(); }; });
    };
    drawRows();
    $('#addSec').onclick = function () { if (rows.length >= 12) { toast('الحدّ الأقصى 12 قسمًا', 'bad'); return; } rows.push({ type: 'sc', count: 4, minutes: 4 }); drawRows(); };
    $('#resetSec').onclick = function () { rows = Store.DEFAULT_EXAM.map(function (x) { return Object.assign({}, x); }); drawRows(); toast('استُعيدت البنية الرسمية — اضغط «حفظ البنية»'); };
    $('#saveSec').onclick = function () {
      rows.forEach(function (r) { r.count = Math.max(1, Math.min(r.type === 'rc' ? 3 : 20, +r.count || 1)); r.minutes = Math.max(1, Math.min(60, +r.minutes || 1)); });
      s.exam = rows.map(function (x) { return Object.assign({}, x); }); Store.save(); toast('حُفظت بنية الامتحان', 'ok');
    };
    $('#exportBtn').onclick = function () {
      var blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'amirnet-progress-' + U.today() + '.json';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      toast('صُدّر ملف التقدّم', 'ok');
    };
    $('#importFile').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { Store.importJSON(rd.result); toast('استُورد التقدّم بنجاح', 'ok'); render(); }
        catch (err) { toast('الملف غير صالح', 'bad'); }
      };
      rd.readAsText(f);
    };
    $('#resetBtn').onclick = function () {
      confirmBox('إعادة ضبط التقدّم', 'سيُحذف كل تقدّمك (المفردات، الأسئلة، الأخطاء، القوائم، السجلّ) من هذا المتصفّح نهائيًا. هل أنت متأكّد؟', 'نعم، احذف كل شيء', function () {
        Store.reset(); S = null; LAST = null; FC = { deck: null, i: 0, flipped: false, stats: null, label: '', finished: false }; CH = null;
        toast('أُعيد ضبط التقدّم'); go('#/home');
      }, true);
    };
  };
  function numField(id, label, v, min, max) { return '<label class="field"><span>' + label + '</span><input class="input" type="number" id="' + id + '" min="' + min + '" max="' + max + '" value="' + v + '"></label>'; }

  /* =================== Boot =================== */
  if (!location.hash) location.replace('#/home');
  render();
  window.AMIR_APP = { version: '1.0.0', validate: function () { return D.validate(); } };
})();
