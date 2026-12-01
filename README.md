# AMIRNET English Master

An interactive app (Arabic interface, RTL) that helps Arabic-speaking students in Israel prepare for the **AMIRNET** English placement exam.
It is built with plain HTML, CSS and JavaScript only: no frameworks, no backend and no paid APIs.

## How to run it

1. Unzip the folder.
2. Double-click **`index.html`** to open it in Chrome, Edge, Firefox or Safari.

No installation or internet connection is needed. With internet access the IBM Plex Sans Arabic and Source Serif fonts load; without it, the app uses system fonts.
Progress is saved in the browser's `localStorage`. Use **Settings → Export progress** to move it to another device.

## Contents

| Section | Contents |
|---|---|
| Vocabulary bank | 1,000 words in 10 categories (100 each). Each word has IPA, Arabic meaning, part of speech, an English example with its Arabic translation, synonyms, antonyms and a level (B1/B2/C1) |
| Sentence completion | 100 questions (30 B1 / 40 B2 / 30 C1). Each has an Arabic translation, an explanation of the correct word and a reason why each distractor is wrong |
| Restatements | 100 questions (30/40/30) covering 10 structures (cause and effect, concession, conditionals, passive voice, comparison, negation, relative clauses, inversion, synonyms, academic expressions) |
| Reading comprehension | 20 original passages (225–272 words) in 10 subjects, with 5 questions each (main idea, detail, inference, vocabulary in context, author's purpose), a full Arabic translation and a glossary |
| Mock exam | Six timed sections that follow the current official structure. The structure can be edited from Settings |

**Features:** three modes (learning, practice, exam); flashcards with spaced repetition (Leitner boxes: difficult words come back sooner); word of the day; daily vocabulary challenge; daily goals and a streak; mistakes notebook and saved questions; weakness analysis; personal word lists (words from every answered question are also collected automatically); search and filters; random practice; browser speech pronunciation; import and export of progress.

## Project structure

```
index.html  style.css  script.js  vocabulary.js  questions.js
data/registry.js              ← converts compact rows into the full schema + validation
data/vocabulary-1.js … -10.js ← 100 words per category
data/sentence-completion.js   data/restatements.js   data/reading-passages.js
tools/validate.js             ← validation: node tools/validate.js --write
VALIDATION-REPORT.md
```

In the data files, **the first option is always the correct one**. `registry.js` then shuffles the options with a fixed seed based on the question id, so answer positions vary (A/B/C/D: 74/72/84/70) and stay the same on every load. `vocabWords` resolve to `vocabularyIds` at load time.

## Sources and honesty

- The exam structure (sentence completion: sections 1, 2 and 6, 4 questions / 4 minutes each; reading: section 3, 5 questions / 15 minutes; restatements: sections 4 and 5, 3 questions / 6 minutes each) comes from the official NITE pages:
  - https://www.nite.org.il/other-tests/amirnet/
  - https://www.nite.org.il/other-tests/amirnet/tips/?lang=en  (Arabic: `?lang=ar`)
  - https://www.nite.org.il/other-tests/amirnet/practice-test/  (official practice test, recommended)
- **All questions and passages are original.** They were written in the AMIRNET format and do not copy any question bank. The app does not claim to contain every question available online.
- **The mock-exam result is a practice estimate, not an official AMIRNET score.**
- This app is independent and is not affiliated with NITE.
