/* Builds both prompts from one specification and the current source, so they can never disagree. Run: node prompt/build.js */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const E = require('../js/engine.js'), S = require('../js/samples.js'), Store = require('../js/store.js');
const FILES = ['.gitattributes', '.gitignore', 'vercel.json', 'README.md', 'favicon.svg', 'index.html', 'css/style.css', 'js/engine.js', 'js/samples.js', 'js/files.js', 'js/store.js', 'js/app.js', 'tests/engine.test.js'];
const TODAY = '2027-01-04';

const read = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const files = FILES.map((name) => ({ name, text: read(name) }));
for (const f of files) if (!f.text.endsWith('\n') || f.text.endsWith('\n\n') || f.text.includes('~~~~')) throw new Error('Check the ending of ' + f.name);

const manifest = '| File | Bytes | SHA-256 |\n|---|---|---|\n' + files.map((f) => `| ${f.name} | ${Buffer.byteLength(f.text)} | ${crypto.createHash('sha256').update(f.text).digest('hex')} |`).join('\n');
const sources = files.map((f) => `===== BEGIN FILE: ${f.name} =====\n~~~~\n${f.text}~~~~\n===== END FILE: ${f.name} =====`).join('\n\n');

const lib = S.workspace.evidence;
const golden = S.documents.map((d, i) => {
  const bid = E.createBid('B-1', E.fillDates(d.text, TODAY), TODAY, lib), f = bid.facts, advice = E.bidAdvice(bid, TODAY);
  E.draftAll(bid, lib);
  E.assignAll(bid, S.workspace.team, TODAY);
  const r = E.readiness(bid, TODAY);
  return [
    `### 9.${i + 1} Sample ${d.type}: ${d.name}`, '',
    `- Issuer: ${f.issuer}`, `- Reference: ${f.reference}`, `- Type: ${f.type}`, `- Deadline: ${E.formatDate(f.deadline)}, found on line ${f.deadlineLine}`,
    `- Questions due: ${E.formatDate(f.questionsDue)}`, `- Budget: ${E.formatMoney(f.budget)}`, `- Duration: ${f.duration || 'Not found'}`, `- Page limit: ${f.pageLimit || 'Not found'}`,
    `- Criteria: ${f.criteria.map((c) => c.name + ' ' + c.weight).join(', ')}`, `- Warnings: ${bid.warnings.length || 'none'}`, `- Buyer notes: ${bid.buyerNotes.map((n) => 'line ' + n.line).join(', ') || 'none'}`,
    `- Suggestion: ${advice.result}. ${advice.reasons.join(' ')}`, `- Readiness after all drafts are written and all work is assigned: ${r.score} (${r.parts.map((p) => p.name + ' ' + p.points).join(', ')})`, '',
    ...bid.requirements.flatMap((q) => {
      const item = bid.items[q.id], ev = E.findById(lib, item.evidenceId);
      return [`**${q.id}**, line ${q.line}, ${q.priority}, ${q.category}, ${q.needsEvidence ? (ev ? 'evidence: ' + ev.title : 'evidence missing') : 'no evidence needed'}, owner ${E.findById(S.workspace.team, item.owner).name}, due ${E.formatDate(item.due)}. Draft: ${item.response}`, ''];
    })
  ].join('\n');
}).join('\n') + '\n### 9.4 Sample workspace\n\n' + Store.sample(S, TODAY).bids.map((b) => { const r = E.readiness(b, TODAY); return `- ${b.id}, ${b.facts.title}: stage ${E.STAGES[b.stage]}, readiness ${r.score}, ${r.label}. Next actions: ${r.actions.map((a) => a.text).join('; ')}.`; }).join('\n');

const part = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8').replace(/\r\n/g, '\n');
const spec = part('spec.md');
const titles = '1. How to work\n' + [...spec.matchAll(/^## PART (\d+)\. (.)(.+)$/gm)].map((m) => m[1] + '. ' + m[2] + m[3].toLowerCase()).join('\n');
const values = {
  MANIFEST: manifest, FILES: sources, GOLDEN: golden, PATHS: FILES.join(' '), COUNT: String(files.length), CONTENTS: titles,
  TESTS: String((read('tests/engine.test.js').match(/^test\(/gm) || []).length),
  EXACT: part('exact.md').trim(), STYLE: part('style.md').trim(), EXTRACT: part('extract.cjs'), PREVIEW: part('preview.cjs')
};
for (const [intro, target] of [['judges.md', 'MASTER_PROMPT.md'], ['builder.md', 'BUILDER_PROMPT.md']]) {
  const out = (part(intro) + spec).replace(/\{\{([A-Z]+)\}\}/g, (all, k) => (k in values ? values[k] : all));
  fs.writeFileSync(path.join(root, target), out);
  console.log(target + ': ' + out.split(/\s+/).filter(Boolean).length + ' words, ' + Buffer.byteLength(out) + ' bytes');
}
