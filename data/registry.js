/* =========================================================
   AMIRNET English Master — Data registry
   Every data file calls one of the add* functions below.
   Compact rows are expanded into the full schema documented
   in README.md. Options in the data files are written with the
   CORRECT answer first; they are then shuffled with a fixed
   seed (by question id) so positions are stable and varied.
   ========================================================= */
(function (g) {
  'use strict';
  var D = g.AMIR_DATA = {
    vocab: [],
    sentenceCompletion: [],
    restatements: [],
    passages: [],
    readingQuestions: [],
    categories: [],
    loadErrors: []
  };

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleOptions(id, opts, why) {
    var idx = opts.map(function (_, i) { return i; });
    var r = rng(id * 7919 + 13);
    for (var i = idx.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp;
    }
    return {
      options: idx.map(function (i) { return opts[i]; }),
      correctAnswer: idx.indexOf(0),
      whyWrong: idx.map(function (i) { return i === 0 ? null : (why && why[i - 1]) || ''; })
    };
  }
  D.shuffleOptions = shuffleOptions;

  /* ---------- Vocabulary ----------
     row = [word, ipa, arabic, partOfSpeech, example, exampleArabic,
            "syn1|syn2", "ant1|ant2", level]                        */
  D.addVocab = function (fileNo, category, rows) {
    D.categories[fileNo - 1] = category;
    rows.forEach(function (r, i) {
      D.vocab.push({
        id: (fileNo - 1) * 100 + i + 1,
        word: r[0],
        pronunciation: r[1],
        arabic: r[2],
        partOfSpeech: r[3],
        example: r[4],
        exampleArabic: r[5],
        synonyms: r[6] ? r[6].split('|') : [],
        antonyms: r[7] ? r[7].split('|') : [],
        level: r[8],
        category: category,
        categoryIndex: fileNo
      });
    });
  };

  /* ---------- Sentence completion (ids 1–100) ----------
     {l, q, o:[correct, d1, d2, d3], tr, ex, w:[why d1, why d2, why d3], v:[vocab words]} */
  D.addSentenceCompletion = function (rows) {
    rows.forEach(function (r) {
      var id = D.sentenceCompletion.length + 1, s = shuffleOptions(id, r.o, r.w);
      D.sentenceCompletion.push({
        id: id, type: 'sentence-completion', level: r.l, question: r.q,
        options: s.options, correctAnswer: s.correctAnswer, whyWrong: s.whyWrong,
        translationArabic: r.tr, explanationArabic: r.ex,
        vocabWords: r.v || [r.o[0]], vocabularyIds: []
      });
    });
  };

  /* ---------- Restatements (ids 101–200) ----------
     {l, c:structure, s:original, o:[correct,d1,d2,d3], tro, trc, ex, k:[[a,b]], w:[...], v:[...]} */
  D.addRestatements = function (rows) {
    rows.forEach(function (r) {
      var id = 100 + D.restatements.length + 1, s = shuffleOptions(id, r.o, r.w);
      D.restatements.push({
        id: id, type: 'restatement', level: r.l, structure: r.c, question: r.s,
        options: s.options, correctAnswer: s.correctAnswer, whyWrong: s.whyWrong,
        translationArabic: r.tro, translationCorrectArabic: r.trc,
        explanationArabic: r.ex, keyExpressions: r.k || [],
        vocabWords: r.v || [], vocabularyIds: []
      });
    });
  };

  /* ---------- Reading passages (question ids 201–300) ----------
     {title, topic, level, text, ar, gl:[[word, arabic]], qs:[{t, q, o:[correct,...], ex, ev, w?}]} */
  D.addPassage = function (p) {
    var pid = D.passages.length + 1;
    var qids = [];
    (p.qs || []).forEach(function (q, k) {
      var id = 200 + (pid - 1) * 5 + k + 1, s = shuffleOptions(id, q.o, q.w);
      qids.push(id);
      D.readingQuestions.push({
        id: id, type: 'reading', passageId: pid, level: p.level, questionType: q.t,
        question: q.q, options: s.options, correctAnswer: s.correctAnswer, whyWrong: s.whyWrong,
        explanationArabic: q.ex, evidence: q.ev, translationArabic: '',
        vocabWords: q.v || [], vocabularyIds: []
      });
    });
    D.passages.push({
      id: pid, title: p.title, topic: p.topic, level: p.level, text: p.text,
      translationArabic: p.ar, glossary: (p.gl || []).map(function (x) { return { word: x[0], arabic: x[1] }; }),
      questionIds: qids
    });
  };

  /* ---------- Link questions to vocabulary ---------- */
  D.finalize = function () {
    var map = {};
    D.vocab.forEach(function (v) { map[v.word.toLowerCase()] = v.id; });
    D.wordIndex = map;
    D.byId = {};
    D.vocab.forEach(function (v) { D.byId[v.id] = v; });
    D.questionById = {};
    [D.sentenceCompletion, D.restatements, D.readingQuestions].forEach(function (list) {
      list.forEach(function (q) {
        q.vocabularyIds = q.vocabWords.map(function (w) { return map[w.toLowerCase()]; });
        D.questionById[q.id] = q;
      });
    });
    D.allQuestions = D.sentenceCompletion.concat(D.restatements, D.readingQuestions);
    return D;
  };

  /* ---------- Content validation ---------- */
  D.validate = function () {
    var problems = [];
    function dupCheck(list, key, label) {
      var seen = {};
      list.forEach(function (x) {
        var k = typeof x[key] === 'string' ? x[key].toLowerCase() : x[key];
        if (seen[k]) problems.push(label + ' duplicated: ' + x[key]);
        seen[k] = true;
      });
    }
    dupCheck(D.vocab, 'id', 'Vocabulary id');
    dupCheck(D.vocab, 'word', 'Vocabulary word');
    var all = D.sentenceCompletion.concat(D.restatements, D.readingQuestions);
    dupCheck(all, 'id', 'Question id');
    // Generic reading prompts ("What is the passage mainly about?") may repeat across
    // passages, so reading questions are compared within their own passage only.
    dupCheck(all.map(function (q) {
      return { question: (q.type === 'reading' ? 'P' + q.passageId + ': ' : '') + q.question };
    }), 'question', 'Question text');

    var perCat = {};
    D.vocab.forEach(function (v) {
      perCat[v.category] = (perCat[v.category] || 0) + 1;
      ['word', 'pronunciation', 'arabic', 'partOfSpeech', 'example', 'exampleArabic', 'level'].forEach(function (f) {
        if (!v[f]) problems.push('Vocab ' + v.id + ' missing ' + f);
      });
      if (['B1', 'B2', 'C1'].indexOf(v.level) < 0) problems.push('Vocab ' + v.id + ' bad level ' + v.level);
      if (v.synonyms.length < 2 || v.synonyms.length > 4) problems.push('Vocab ' + v.id + ' (' + v.word + ') has ' + v.synonyms.length + ' synonyms');
      if (v.antonyms.length > 2) problems.push('Vocab ' + v.id + ' has >2 antonyms');
    });

    var missingRefs = 0, noArabic = 0, noEnglish = 0, badOptions = 0, badAnswer = 0;
    all.forEach(function (q) {
      if (!q.question) { noEnglish++; problems.push('Question ' + q.id + ' missing English text'); }
      if (!q.explanationArabic) { noArabic++; problems.push('Question ' + q.id + ' missing Arabic explanation'); }
      if (q.type !== 'reading' && !q.translationArabic) { noArabic++; problems.push('Question ' + q.id + ' missing Arabic translation'); }
      if (q.type === 'reading' && !q.evidence) problems.push('Question ' + q.id + ' missing evidence');
      if (!q.options || q.options.length !== 4) { badOptions++; problems.push('Question ' + q.id + ' does not have 4 options'); }
      else {
        var u = {}; q.options.forEach(function (o) { if (u[o]) problems.push('Question ' + q.id + ' repeated option: ' + o); u[o] = 1; });
      }
      if (!(q.correctAnswer >= 0 && q.correctAnswer < (q.options || []).length)) { badAnswer++; problems.push('Question ' + q.id + ' correctAnswer out of range'); }
      q.whyWrong.forEach(function (w, i) { if (i !== q.correctAnswer && !w && q.type !== 'reading') problems.push('Question ' + q.id + ' missing why-wrong for option ' + i); });
      if (q.type === 'sentence-completion' && q.question.indexOf('____') < 0) problems.push('Question ' + q.id + ' has no blank');
      q.vocabularyIds.forEach(function (id, i) {
        if (!id || !D.byId[id]) { missingRefs++; problems.push('Question ' + q.id + ' broken vocabulary reference: ' + q.vocabWords[i]); }
      });
    });
    var levelCount = function (list) {
      var c = {}; list.forEach(function (q) { c[q.level] = (c[q.level] || 0) + 1; }); return c;
    };
    var evidenceMismatch = 0;
    D.readingQuestions.forEach(function (q) {
      var p = D.passages[q.passageId - 1];
      var norm = function (t) { return t.replace(/\s+/g, ' ').replace(/[\u201C\u201D]/g, '"'); };
      norm(q.evidence).split(/\s*\.\.\.\s*/).forEach(function (frag) {
        frag = frag.replace(/^\W+|\W+$/g, '');
        if (frag && norm(p.text).indexOf(frag) < 0) { evidenceMismatch++; problems.push('Question ' + q.id + ' evidence not found in passage: ' + frag.slice(0, 60)); }
      });
    });
    D.passages.forEach(function (p) {
      if (p.questionIds.length !== 5) problems.push('Passage ' + p.id + ' has ' + p.questionIds.length + ' questions');
      var wc = p.text.split(/\s+/).filter(Boolean).length;
      p.wordCount = wc;
      if (wc < 170 || wc > 320) problems.push('Passage ' + p.id + ' word count ' + wc);
      if (!p.translationArabic) problems.push('Passage ' + p.id + ' missing Arabic translation');
    });
    var report = {
      vocabularyEntries: D.vocab.length,
      vocabularyPerCategory: perCat,
      sentenceCompletion: D.sentenceCompletion.length,
      sentenceCompletionLevels: levelCount(D.sentenceCompletion),
      restatements: D.restatements.length,
      restatementLevels: levelCount(D.restatements),
      readingPassages: D.passages.length,
      readingQuestions: D.readingQuestions.length,
      totalQuestions: all.length,
      passageWordCounts: D.passages.map(function (p) { return p.wordCount; }),
      brokenVocabularyReferences: missingRefs,
      missingArabicExplanations: noArabic,
      missingEnglishQuestions: noEnglish,
      questionsWithoutFourOptions: badOptions,
      correctAnswerOutOfRange: badAnswer,
      problems: problems
    };
    report.checks = {
      'Exactly 1,000 vocabulary entries': D.vocab.length === 1000,
      '100 words in each of 10 categories': Object.keys(perCat).length === 10 && Object.keys(perCat).every(function (k) { return perCat[k] === 100; }),
      'Exactly 300 questions': all.length === 300,
      'Exactly 100 sentence completion': D.sentenceCompletion.length === 100,
      'Exactly 100 restatements': D.restatements.length === 100,
      'Exactly 20 reading passages': D.passages.length === 20,
      'Exactly 5 questions per passage': D.passages.every(function (p) { return p.questionIds.length === 5; }),
      'No duplicate vocabulary ids/words': problems.filter(function (p) { return /^Vocabulary (id|word) dup/.test(p); }).length === 0,
      'No duplicate question ids/texts': problems.filter(function (p) { return /^Question (id|text) dup/.test(p); }).length === 0,
      'Every question has four options': badOptions === 0,
      'Every correct answer points to an option': badAnswer === 0,
      'No missing Arabic explanations': noArabic === 0,
      'No missing English questions': noEnglish === 0,
      'No broken vocabulary references': missingRefs === 0,
      'Every reading evidence quote appears in its passage': evidenceMismatch === 0,
      'No problems found': problems.length === 0
    };
    return report;
  };
})(typeof window !== 'undefined' ? window : globalThis);
