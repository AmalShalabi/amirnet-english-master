// Run: node tools/validate.js   (from the project folder)
// Loads every data file exactly as the browser does and prints the validation report.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console };
ctx.globalThis = ctx; vm.createContext(ctx);
const files = ['data/registry.js'];
for (let i = 1; i <= 10; i++) files.push(`data/vocabulary-${i}.js`);
files.push('data/sentence-completion.js', 'data/restatements.js', 'data/reading-passages.js');
for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) { console.log('MISSING FILE', f); continue; }
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); }
  catch (e) { console.log('ERROR in', f, e.message); }
}
const D = ctx.AMIR_DATA; D.finalize();
const r = D.validate();
const lines = [];
lines.push('# AMIRNET English Master — Content Validation Report');
lines.push('Generated: ' + new Date().toISOString());
lines.push('');
lines.push('## Counts');
lines.push(`- Vocabulary entries: ${r.vocabularyEntries}`);
Object.entries(r.vocabularyPerCategory).forEach(([k, v]) => lines.push(`  - ${k}: ${v}`));
lines.push(`- Sentence completion: ${r.sentenceCompletion} ${JSON.stringify(r.sentenceCompletionLevels)}`);
lines.push(`- Restatements: ${r.restatements} ${JSON.stringify(r.restatementLevels)}`);
lines.push(`- Reading passages: ${r.readingPassages}`);
lines.push(`- Reading questions: ${r.readingQuestions}`);
lines.push(`- Total questions: ${r.totalQuestions}`);
lines.push(`- Passage word counts: ${r.passageWordCounts.join(', ')}`);
const pos = {}; D.sentenceCompletion.concat(D.restatements, D.readingQuestions).forEach(q => pos[q.correctAnswer] = (pos[q.correctAnswer] || 0) + 1);
lines.push(`- Correct-answer position spread (A/B/C/D): ${[0,1,2,3].map(i => pos[i] || 0).join(' / ')}`);
lines.push('');
lines.push('## Checks');
Object.entries(r.checks).forEach(([k, v]) => lines.push(`- [${v ? 'PASS' : 'FAIL'}] ${k}`));
lines.push('');
lines.push(`## Problems (${r.problems.length})`);
r.problems.slice(0, 200).forEach(p => lines.push('- ' + p));
const out = lines.join('\n');
console.log(out);
if (process.argv.includes('--write')) fs.writeFileSync(path.join(root, 'VALIDATION-REPORT.md'), out + '\n');
