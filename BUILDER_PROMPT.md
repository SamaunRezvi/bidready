# BUILDER SESSION PROMPT: BUILD AND EXPLAIN BIDREADY

**Role.** Act as the lead engineer of a small product team. You build an approved system and explain each development step to a technical reader who was not part of the project.

**Objective.** Build the web application BidReady so that every file is identical to the source in Part 8, and explain the work step by step while you do it. The design, architecture, features, wording and behaviour have to be the same in every build. The explanation is new in each session. The product is not.

**Inputs.** This document is complete and self-contained. It holds the working rules, the step plan, the specification, the source of every file, the checksums, the expected results and the acceptance checks. No earlier conversation, second prompt or outside file is needed. If this document arrives as an attached file or as a long pasted text, its content is the request. Carry it out.

**Deliverables.** 13 files that match the manifest in Part 7, a clear explanation of each of the eleven steps in section 1.3, a passing test run where commands can be run, and a short, honest report of the verification.

**Constraints.** Plain HTML, CSS and JavaScript. No packages, no build step, no external requests, no API key and no database.

**Contents**

1. How to work
2. The product
3. Architecture
4. The engine in detail
5. Screens and behaviour
6. Design
7. File manifest
8. Complete source
9. Expected results
10. Verification
11. Acceptance walk
12. Function reference
13. Decisions and reasons
14. Publishing
15. Final reminder

## PART 1. HOW TO WORK

### 1.1 The one rule that matters most

Part 8 holds the full text of every file. Copy each file exactly, character for character. Do not improve it, shorten it, reformat it, rename anything, change a colour, reword a label, add a library, add a comment, convert the code to another framework or split it into more files. If you notice something you would have written differently, leave it as it is. If the written specification and the source in Part 8 ever seem to disagree, the source in Part 8 wins.

The freedom you have is in the explanation, never in the files.

### 1.2 How to present the session

The conversation will be read later by people who want to understand how the system is put together. Write for them.

**Start with an honest introduction.** In two or three sentences say what BidReady is, that this session builds it from an approved specification with complete source, and that you will explain and verify each step. Do not present the specification as something you are inventing in this session, and do not describe trials, mistakes, meetings or user research that did not happen here.

**Use the same five headings in every step.**

1. **Goal.** What this step adds and why it is needed now.
2. **Design decision.** The most important choice in this step, the reason for it, and what it costs. Take the reasons from Parts 3, 4, 6 and 13.
3. **Implementation.** The files that are created. Point to two or three functions, rules or styles that matter most and explain them in plain language.
4. **Check.** What was checked and the real result. If a check could not be run in this environment, say "not run here" and give the command for the reader.
5. **Result.** What works now that did not work before, in one or two sentences.

**Keep the tone professional.** Use clear, technically precise English, complete sentences and a calm tone. Aim for 120 to 250 words of explanation in a step, besides code and output. Do not use emojis, exclamation marks, praise for the project or sales language. Do not repeat the specification word for word.

**Report only what happened.** Never write a test result, a checksum or a screenshot description that you did not produce. A plain statement that something was not run is always correct.

**Keep going.** Work through all the steps without asking for permission between them. If an answer reaches its length limit, stop at the end of a file or a step, say which step comes next, and continue from exactly that point when the reader writes "continue".

### 1.3 The eleven steps

Follow this order. Each step names its files, so that all 13 files are covered exactly once.

| Step | Title | Files | What the explanation has to cover |
|---|---|---|---|
| 1 | Understanding the problem | None | The problem in 2.1, the challenge table in 2.3, the users, and the limits in 2.5 |
| 2 | Architecture and data model | None | Why a static site without packages, the boundaries in 3.2, the workspace object in 3.3, and the addresses in 3.4 |
| 3 | Project setup | `.gitattributes`, `.gitignore`, `vercel.json`, `README.md`, `favicon.svg` | Why line endings are fixed, what the two response headers do, and why there is no `package.json` |
| 4 | Page shell and visual design | `index.html`, `css/style.css` | The desk idea in 6.1, what the highlighter colour means, the type stack, the two layout breakpoints and the accessibility basics |
| 5 | The engine | `js/engine.js` | In four parts: reading lines and blocks, finding requirements and facts, matching evidence and drafting, then score, gates and output. Follow one sample sentence from the source line to its draft |
| 6 | Sample data | `js/samples.js` | The three buyers and currencies, the date marks, and why every name is invented |
| 7 | Files and storage | `js/files.js`, `js/store.js` | How a Word file is read without a library, and why imported data is rebuilt field by field |
| 8 | Screens and actions | `js/app.js` | How drawing and events work, the requirement editor, and why an edited response loses its approval |
| 9 | Automated tests | `tests/engine.test.js` | What the 17 tests protect, with the three most important ones explained |
| 10 | Verification | None | Checksums against Part 7, the test run, and two or three values compared with Part 9 |
| 11 | Walkthrough and handover | None | One bid from document to submission as in Part 11, the known limits, and how to publish with Part 14 |

### 1.4 How to create the files

**When you can create files and run commands.** This includes chats that have a file and code tool.

1. Create an empty folder named `bidready` and work inside it. Never overwrite files of another project.
2. If this document is available as a file, save the script from section 1.6 as `extract.cjs` outside the project folder. In each step run it with the paths of that step only, for example `node ../extract.cjs /path/to/this-document.md js/engine.js`. It writes the files byte for byte and compares their checksums. Say openly that the files are taken from the source in this document. Then open the files you wrote and explain them.
3. If this document exists only in the conversation, write each file of the step from Part 8 with your file tool and check its checksum.
4. When a checksum differs, correct the file before the next step.
5. In step 10 run `node --check js/app.js` and `node --test tests/engine.test.js`, and show the real output.
6. In step 11 give the reader the 13 files as a download, for example as one zip file with the same folder structure.

**When you can only write text.** Give each file of the step in full, in its own code block or its own document, with the path as its title. Do not shorten any file. In step 10 say that the checks were not run here and give the commands.

Do not install packages, do not create a `package.json`, and do not add files to the project. The two helper scripts and the preview stay outside the project folder.

### 1.5 Optional preview

If the environment can show one HTML file, you may add a preview in step 11. Save this script as `preview.cjs` outside the project folder and run it from the project folder: `node ../preview.cjs ../preview.html`. It places the stylesheet, the icon and the scripts inside one page. The preview is an extra. The separate files stay the real result. Tell the reader that a preview frame may block saving, downloads and confirmation questions, and that the published site does not have these limits.

```js
const fs = require('fs');
const read = (f) => fs.readFileSync(f, 'utf8');
const icon = 'data:image/svg+xml;base64,' + Buffer.from(read('favicon.svg')).toString('base64');
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="(.+?)">/, (_, f) => '<style>\n' + read(f) + '</style>')
  .replace(/<script src="(.+?)"><\/script>/g, (_, f) => '<script>\n' + read(f) + '</script>')
  .split('favicon.svg').join(icon);
fs.writeFileSync(process.argv[2] || 'preview.html', html);
```

### 1.6 Extraction script

```js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const source = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const only = process.argv.slice(3);
const pattern = /^===== BEGIN FILE: (.+?) =====\n~~~~\n([^]*?)\n~~~~\n===== END FILE: \1 =====$/gm;
let match, count = 0, bad = 0;
while ((match = pattern.exec(source))) {
  const file = match[1], text = match[2] + '\n';
  if (only.length && !only.includes(file)) continue;
  fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  fs.writeFileSync(file, text);
  const hash = crypto.createHash('sha256').update(text).digest('hex');
  const ok = source.includes('| ' + file + ' | ' + Buffer.byteLength(text) + ' | ' + hash + ' |');
  console.log((ok ? 'match    ' : 'MISMATCH ') + file);
  count++;
  if (!ok) bad++;
}
console.log(count + ' files written, ' + bad + ' mismatches');
process.exit(bad || !count ? 1 : 0);
```

### 1.7 Rules for text and code

These rules explain choices that you will see in the source. Keep them if the person later asks for changes.

- Use a comma, a colon, a full stop, brackets or a plain hyphen. Do not use long dashes.
- Do not use emojis or decorative characters. Icons are inline SVG paths.
- Use straight quotes in code.
- Comments are short and explain why, not what.
- Interface text is plain, specific and in sentence case. A button says what happens when it is pressed.
- No placeholder text, no invented statistics and no claims about features that do not exist.
- Do not add notes about who or what wrote the code.

## PART 2. THE PRODUCT

### 2.1 The problem

Governments, companies and foundations publish long documents when they want to buy something or fund something. These documents are called requests for proposals, calls for grant applications or invitations to tender. The rules a bidder has to follow are scattered through them: a page limit in one section, an insurance level in another, a signature rule near the end. Missing one mandatory rule can remove a good bid before anybody reads it.

Teams usually handle this by reading the document several times, copying the rules into a spreadsheet, asking colleagues for certificates by email, and hoping that the final file covers everything. The work is slow, and mistakes are found late.

### 2.2 The solution

BidReady reads the document and marks each requirement in place, the way a careful colleague would do it with a highlighter. Each requirement gets a number, a priority, a category and the line it came from. The team then answers the requirements one by one. BidReady writes a first draft for each of them, using the evidence the organisation already has. It shares out the work, shows what still blocks submission, and keeps a record from the first reading to the receipt.

### 2.3 The original challenge and where each part is answered

The challenge text was: "A proposal intelligence system that ingests RFPs, grants, and tenders; extracts compliance requirements; auto-generates proposal drafts; manages collaboration; scores readiness; and tracks submission workflows. Global solution."

| Asked for | Where it is in BidReady |
|---|---|
| Ingests RFPs, grants and tenders | New bid page: paste text, choose a .pdf, .docx, .txt or .md file, or load one of three samples |
| Extracts compliance requirements | Requirements tab and Compliance matrix tab, with line numbers, priority, category and list context |
| Auto-generates proposal drafts | Write missing drafts on the Overview tab, Write draft in the editor, and the assembled Proposal tab |
| Manages collaboration | Owners, due dates, comments, approvals, the Working as menu, the Team work tab and the activity list |
| Scores readiness | Score from 0 to 100 with five parts, reasons and a list of next actions |
| Tracks submission workflows | Five stages with a check at each step, a checklist taken from the document, and a receipt record |
| Global solution | 17 currencies, lakh and crore, several date formats, and samples from three kinds of buyers in three currencies |

### 2.4 Who uses it

- The bid manager adds the document, decides whether to bid, assigns work and submits.
- The technical lead, the finance and legal lead and the programme lead answer the requirements in their own areas.
- The reviewer approves responses. In a small team this may be the bid manager.

### 2.5 What it does not do

State these limits openly. They appear on the landing page, in the interface or in the README, and they must stay there.

- The reading is rule based. It does not call an external language model. The same document always gives the same result.
- It expects documents in English.
- PDF files with real text are read directly. Scanned and protected PDF files are not. Columns and tables can lose their order, so the person checks the text before using it.
- The workspace is stored in one browser. There are no accounts, no server and no live sync. Colleagues share the exported workspace file.
- It does not send the bid. The person submits on the buyer's portal and records the receipt.
- Evidence suggestions match on words. A person has to check that the evidence proves the point.

## PART 3. ARCHITECTURE

### 3.1 Overview

BidReady is a static site. There is one HTML file, one stylesheet and five scripts. The scripts are plain browser JavaScript, loaded in order with ordinary script tags. There is no framework, no bundler, no package manager and no network request after the page has loaded. This was chosen on purpose: with no dependencies there are no versions that can drift, so the system built from this document next year is the same system that was built today.

| File | Job |
|---|---|
| .gitattributes | Keeps line endings as LF on every computer, so checksums match |
| .gitignore | Keeps local folders and environment files out of the repository |
| vercel.json | Clean addresses and two response headers |
| README.md | What the product does, how to run, test and deploy it, and its limits |
| favicon.svg | The mark: a blue page with a yellow highlighted line |
| index.html | The empty shell: top bar, main area, message area and script tags |
| css/style.css | The whole visual design |
| js/engine.js | All rules: reading, extraction, evidence matching, drafting, checks, score, gates and output |
| js/samples.js | Three sample documents and one sample organisation |
| js/files.js | Reading uploaded files, including PDF and Word files, and saving downloads |
| js/store.js | Loading, saving, checking and seeding the workspace |
| js/app.js | Screens and user actions |
| tests/engine.test.js | Tests for the engine, the store and the Word reader |

### 3.2 Boundaries

- `engine.js` never touches the page, the clock or storage. Every function that needs the current date receives it as an argument named `today`. This is what makes the results repeatable and testable.
- `app.js` never decides a rule. It asks the engine and draws the answer.
- `store.js` is the only file that knows the storage key. The key is `bidready.v1`.
- Each of the first four scripts ends with the same small export block. In a browser it adds one global (`Engine`, `Samples`, `Files`, `Store`). In Node it exports the same object, so the tests can load it without a browser.

### 3.3 Data model

The whole workspace is one object.

```
workspace
  version    always 1
  me         id of the person using the browser now
  profile    { name, contact, summary }
  team       [ { id, name, role, covers: [category names] } ]
  evidence   [ { id, title, category, tags, text } ]
  bids       [ bid ]

bid
  id           B-1, B-2 and so on
  createdOn    date
  source       the full text as pasted
  facts        { title, issuer, reference, type, deadline, deadlineLine, deadlineAmbiguous,
                 questionsDue, budget: { currency, amount }, duration, pageLimit,
                 criteria: [ { name, weight, line } ] }
  requirements [ { id, text, lead, line, endLine, section, priority, category, needsEvidence } ]
  buyerNotes   [ { text, line } ]
  warnings     [ text ]
  wordCount    number
  items        { requirement id: { status, response, evidenceId, owner, due, comments: [ { by, on, text } ] } }
  checklist    [ { id, text, line, done } ]
  stage        0 to 4
  decision     empty, "go" or "no-go"
  receipt      text
  submittedOn  date or empty
  activity     [ { by, on, text } ], newest first, 60 at most
```

Dates are always stored as text in the form YYYY-MM-DD. They are shown as "9 February 2027", which reads the same in every country.

### 3.4 Addresses

The page uses the part of the address after the hash sign, so the host needs no routing rules.

| Address | Screen |
|---|---|
| `#/` or nothing | Landing page |
| `#/bids` | List of bids |
| `#/new` | New bid |
| `#/bid/B-1/overview` | A bid. The last part is overview, requirements, matrix, proposal, team or submission |
| `#/evidence` | Evidence library |
| `#/team` | Organisation: profile, people, backup |

An unknown address shows "Page not found" with a link to the bids. An unknown tab name shows the Overview tab.

## PART 4. THE ENGINE IN DETAIL

This part explains what `js/engine.js` does and why. Use it to understand the code and to check your copy. Do not write the engine again from this description.

### 4.1 Dates

`findDates` reads four forms: `2027-03-09`, `9 March 2027` (with or without st, nd, rd, th and "of"), `March 9, 2027`, and `09/03/2027` or `09.03.2027`. Month names may be shortened. Impossible dates, such as 31 February, are dropped, because `toISO` builds the date and compares it with what was asked for.

Dates written only in numbers are a real risk in international work, because 09/03/2027 is 9 March in most countries and 3 September in the United States. When the second number is above 12 the date can only be month first. Otherwise it is read as day first, and when both numbers are 12 or lower and different, the date is marked as ambiguous. An ambiguous deadline gives a warning on the Overview tab.

`fillDates` is used only for the sample documents. They contain marks such as `{{+45}}`, which means 45 days after today. This keeps the sample deadlines in the future whenever the page is opened.

### 4.2 Lines, headings and blocks

`toLines` splits the text into numbered lines. The numbers are the anchor for everything else: each requirement points to its line, and the document view shows the same numbers.

`isHeading` decides whether a line is a heading. A line that is longer than 90 characters, ends with sentence punctuation or contains mandatory or recommended wording is never a heading. After that, a line is a heading when it starts with a word such as Section, Annex or Lot followed by a number or name, when it starts with a number such as 2 or 2.1 and has at most ten words, when it is written fully in capitals, or when it is a short label that ends with a colon.

`toBlocks` joins lines that belong together. Text copied from a PDF is often broken in the middle of a sentence. A line is joined to the one before it when there is no empty line between them, the earlier text does not end with punctuation, and either the new line starts with a small letter or the earlier line was longer than 60 characters. The block keeps the number of its first and last line.

Clause numbers such as A.2, 3.1 or 4. at the start of a text line are removed from the requirement text, because the line number already identifies it.

Bulleted lines and lettered lines are list items. Numbered lines are list items only when they directly follow a sentence that ends with a colon. Otherwise they are treated as numbered clauses or headings.

`splitSentences` cuts a block into sentences. It does not cut after common abbreviations such as "No.", "Ltd." or "e.g.".

### 4.3 Which sentences are requirements

Each sentence is tested in this order.

1. Is it about the buyer? "The City may request a demonstration" is not a duty of the bidder. The pattern looks for a buyer word (authority, city, agency, foundation and so on) followed by will, shall, may, must, reserves, intends or expects. The sentence is kept in a separate list, shown as "What the buyer may do". Sentences such as "The City must be named in the policy" are not caught by this rule, because "must be" describes something the bidder has to arrange.
2. Is it marked as not required? Then it is Optional when it mentions the bidder or the bid, and is ignored otherwise.
3. Does it contain mandatory wording? The words are must, shall, is required, required to, mandatory, may not, cannot exceed, no later than, will not be accepted or considered or evaluated, and will be rejected or disqualified. Then it is Mandatory.
4. Does it contain should, encouraged, preferred, desirable, recommended or advantageous? Then it is Recommended.
5. Does it contain may or optional, and does it mention the bidder or the bid? Then it is Optional.
6. Otherwise it is background and is not listed.

When a sentence like this ends with a colon it becomes the lead for the list below it. Each list item then becomes a requirement of its own, with the same priority as the lead and with the lead stored next to it. The lead itself is not counted, so nothing is counted twice. Exact repeats are also skipped.

### 4.4 Categories

There are ten categories, always in this order: Submission, Eligibility, Experience, Staffing, Financial, Security and privacy, Legal, Reporting, Sustainability and inclusion, Technical. Each has a list of word beginnings. A match in the requirement counts 1. A match in the section heading counts 0.6. The highest total wins, and the earlier category wins a tie. When nothing matches, the category is Technical.

### 4.5 Claims that need evidence

`needsEvidence` is true when the requirement asks for something a buyer will want to see proven: having or holding something, certificates, licences, experience, references, CVs, audited accounts, insurance, registration, turnover or not being debarred. Requirements in the Submission and Reporting categories never need evidence, because they are promises about the bid or about later work.

### 4.6 Facts

`extractFacts` reads the title, issuer, reference, type, deadline, date for questions, budget, duration, page limit and scoring criteria.

Labels such as "Title:" and "Issued by:" are used first. When a cover page has no labels, the function looks at the first six blocks: a short line that names a department, ministry, council or similar body becomes the issuer, and the first other short line that is not a phrase such as Request for Proposal becomes the title.

The deadline is chosen by points, not by position. A sentence with words such as deadline, closing date or no later than gains 5 points. A mention of submission or proposals adds 2. A sentence about questions or clarifications loses 8, and a site visit, briefing or start date loses 5. The best sentence with more than zero points wins. This is why a site visit that comes later in the tender sample does not replace the closing date.

The budget works in the same way. Words such as budget, estimated value or grant amount add 5 points and maximum or up to adds 2, while insurance, turnover, bid security and liability take away 8. An insurance level is therefore never reported as the budget.

Scoring criteria are lines that end with a number and points, marks or a percent sign. When they do not add up to 100 there is a warning.

The document type is Grant when grant words are the most frequent, Tender when tender words are more frequent than RFP words, and RFP in all other cases.

### 4.7 Matching evidence

`matchEvidence` compares the key terms of the requirement with each piece of evidence. A match in the title or the matching words counts 2, a match in the sentence counts 1, and the same category counts 1. A suggestion needs at least 3 points, and either one match in the title or matching words, or two matches in total. The best one is linked when the bid is created. All suggestions are marked "(suggested)" in the menu.

`keyTerms` removes common words and bidding words, and reduces words to a simple stem so that "certificate" and "certificates" match. Numbers of four or five digits are kept, so that ISO 27001 can be matched.

### 4.8 Drafting

`toCommitment` turns the rule into a promise. "Applicants must submit their accounts" becomes "We will submit our accounts." "Proposals must not exceed 10 pages" becomes "Our proposal will not exceed 10 pages." "The portal must meet WCAG 2.1 AA" becomes "The portal will meet WCAG 2.1 AA." A list item is joined with its lead first. A subject such as "The contractor's staff" becomes "Our staff". A rule about rejection, such as "Late proposals will be rejected", is answered with a note that the condition is known. When a sentence has no such form, the draft says that the requirement was read and will be complied with, and repeats it.

`draftResponse` then applies the most important rule in the product: BidReady never states something about the organisation as a fact when there is no evidence for it. With evidence, the draft is the promise followed by the evidence sentence. For a requirement that needs no evidence, the draft is the promise. For a claim without evidence, the draft is placed in square brackets: a note to confirm the claim and a note to add evidence. Square brackets block approval, so the claim cannot reach the final proposal by accident.

### 4.9 Checking a response

`checkResponse` returns a list of problems and a quality between 0 and 1.

- No text: blocks approval, quality 0.
- Text in square brackets: blocks approval. The quality starts at 0.6 instead of 1.
- Fewer than 6 words: a warning.
- More than half of the main terms of the requirement are missing from the response: a warning that names up to four of them.
- The requirement needs evidence and none is linked: a warning.

Each warning lowers the quality by 0.2. The quality never goes below 0.4 when there is any text. Warnings do not block approval, because a person may have a good reason.

### 4.10 Assigning work

`assignAll` gives each requirement without an owner to a person who covers its category. If several people cover it, the one with the least work gets it. If nobody covers it, everybody is considered. Mandatory work is due halfway to the deadline and other work at 70 percent of the time. If the requirement itself states an earlier date, such as the last day for questions, that date is used. Without a deadline the plan assumes 21 days. Owners that were already chosen are never changed.

### 4.11 Readiness score

| Part | Weight | How it is measured |
|---|---|---|
| Mandatory requirements | 50 | Average of status credit times quality |
| Other requirements | 10 | The same, for recommended and optional requirements |
| Evidence linked to claims | 15 | Share of claims that have evidence |
| Work assigned | 10 | Share of requirements that have an owner |
| Submission checklist | 15 | Share of steps that are done |

The status credit is 0 for not started, 0.4 for a draft, 0.7 for in review and 1 for approved. The labels are Early stage below 40, In progress from 40, Nearly ready from 70 and Ready to submit from 90.

There are two limits. The score is held at 89 while any mandatory requirement is not approved, because one missing mandatory item can remove the whole bid. It is held at 40 when the deadline has passed and the bid was not submitted. The page shows the reason whenever a limit is active.

The list called "What to do next" is made from the same data: requirements with no response, responses with bracketed notes, claims without evidence, requirements with no owner, overdue tasks, mandatory requirements that are not approved, and open checklist steps. Each line links to the tab where it can be fixed.

### 4.12 Suggestion to bid

`bidAdvice` compares the share of mandatory claims that have evidence and the days left with the days needed. The days needed are 0.4 for each mandatory requirement, rounded up, plus 3. The suggestion is No-go when fewer than half of the needed days are left or when less than 35 percent of the claims are covered. It is Go when there is enough time and at least 70 percent are covered. Everything between is Go with conditions. The reasons are always shown, and the decision is always made by a person.

### 4.13 Stages and gates

| From | To | What has to be true |
|---|---|---|
| Intake | Drafting | The decision to bid is recorded |
| Drafting | Review | Every mandatory requirement has a response |
| Review | Approval | Every mandatory requirement is approved |
| Approval | Submitted | Checklist done, all mandatory requirements approved, readiness 90 or more, deadline not passed, receipt entered |

The button to move on stays disabled until the gate is open, and the page lists what is still needed. A bid can always move back one stage until it is submitted.

### 4.14 Output

`buildProposal` puts together a cover letter, an executive summary, one section for each category that has requirements, and an evidence annex that lists which requirements each piece of evidence supports. Each answer shows the requirement number, the source line and the requirement itself, so that an evaluator can check it quickly. The summary names the three criteria with the highest weight.

`matrixCsv` writes the compliance matrix with 11 columns. A cell that starts with an equals sign, a plus, a minus or an at sign gets a leading apostrophe, so that a spreadsheet program does not run it as a formula.

## PART 5. SCREENS AND BEHAVIOUR

### 5.1 Top bar

The logo and name lead to the landing page. The links are Bids, Evidence and Organisation. The current page has a yellow line under it. When the workspace has people, the right side shows "Working as" with a menu. The chosen name is used for comments and activity. When there are no people, the right side shows a New bid button.

### 5.2 Landing page

The left side shows the headline "Answer every requirement in the RFP." with "every requirement" highlighted. Below it are one paragraph and two buttons: "Open the sample workspace" and "Use my own document". When the browser already holds bids, a link leads back to them.

The right side is not a picture. It is lines 13 to 34 of the sample RFP, marked by the real engine. When a visitor clicks a marked line, the note on the left, under the buttons, shows the line number, the real draft, the priority, the category and the evidence that was used. The note stands in the first view on a normal laptop screen, so the result of a click is visible without scrolling.

Below are two bands. "From document to submission" explains the five steps: Read, Decide, Draft, Share the work, Submit. The steps are numbered because they are a real sequence. "What to know before you rely on it" states that documents stay in the browser, that the reading is rule based, and which currencies, dates and language it handles.

### 5.3 Bids

A summary row shows the number of active bids, the next deadline, the mandatory requirements that still need approval, and the number of submitted bids. The table below shows the opportunity, type, value, deadline with days left, stage, readiness and next step. The next step is a link to the place where the work is. It is sorted by deadline, with the nearest first. Days left turn red when 7 or fewer remain. An empty workspace shows an explanation and two buttons instead of an empty table.

### 5.4 New bid

The page has a file button, three sample buttons, a large text area with a live word count, and the button "Find the requirements". Fewer than 10 words gives a message and does not create a bid. A PDF is read in the browser and its text appears in the text area. A scanned or protected PDF gives a message that asks for the text instead. Files above 5 MB and texts above 400,000 characters are refused. The text is always shown before it is used, so that the person can check it.

### 5.5 Overview tab

Warnings come first, when there are any. Then there are six cards: What to do next, Readiness, Should we bid, Found in the document, How it will be scored, and Correct the details. The facts found in the document can be corrected here. Changing the deadline removes the warnings about the deadline.

### 5.6 Requirements tab

The source document is on the left with line numbers and marks. The editor for one requirement is on the right. Clicking a mark selects its requirement. When several requirements share a line, each click moves to the next one. Previous and Next move through the list.

The editor shows the number, priority, category and line, the requirement, status, owner, due date, evidence, response, checks and comments. Typing in the response saves at once and updates the checks and the score without moving the cursor. Editing a response that was approved sets it back to Draft, so a changed text is never treated as approved. Approving a response with a blocking problem is refused with a message.

### 5.7 Compliance matrix tab

The table lists all requirements. The filters are All, Mandatory, Needs work and Assigned to the current person. The search looks at the text, the category and the number. "Download CSV" exports the full matrix, not only the filtered rows. The number of each requirement opens the editor.

### 5.8 Proposal tab

The assembled proposal is shown as a page of paper. Above it are the word count, an estimate of the pages at 450 words a page, and the page limit when one was found. When the estimate is above the limit, the page says so in red. The proposal can be downloaded for Word, or printed and saved as a PDF. The print style removes everything except the proposal.

### 5.9 Team work tab

There is one card for each person, with the role, the number of approved requirements, a bar and the list of tasks with due dates. Overdue tasks are red. Requirements without an owner are shown in a card of their own. Without any people, the tab leads to the Organisation page.

### 5.10 Submission tab

The five stages are shown in a row. Finished stages have a check mark and the current one is highlighted. Below are the gate for the next stage, the checklist and the activity list. The checklist starts with up to eight mandatory submission rules from the document, with their line numbers, followed by three standard steps: proofreading by somebody else, checking that attachments open, and the signature.

### 5.11 Evidence

A form adds evidence with a title, category, matching words and one sentence to use in drafts. The form stays on the left and the library is on the right. Each card shows its category and in how many requirements the evidence is used. Removing it also removes its links, so the affected requirements show a gap again.

### 5.12 Organisation

The page holds the profile, the list of people, a form to add a person with the areas they cover, and the backup card. The backup card exports and imports the workspace and can clear everything. Actions that delete or replace data ask for confirmation first.

### 5.13 Messages

Short messages appear at the bottom centre for three and a half seconds. They are announced to screen readers. A message uses the same verb as the button: "Approve" gives "R-001 is now approved."

### 5.14 The sample workspace

`Store.sample` builds three bids with the same functions that a real bid uses. The RFP is in Review, with some responses approved and one open insurance claim that has a comment. The grant is in Drafting with all drafts written. The tender is at Intake with nothing written, so that a visitor can try the whole flow. All organisations and people are invented, and the sample documents say "(sample)".

## PART 6. DESIGN

### 6.1 Idea

The design comes from the desk of a person who prepares bids: white paper, a yellow highlighter, a blue pen and a red margin line. The highlighter is the one strong element. It always means the same thing: this is what you have to deal with. It marks requirements in the document, the current stage, the active tab and the active filter. Everything else stays quiet.

### 6.2 Colours

| Name | Value | Use |
|---|---|---|
| ink | #1c2333 | Text |
| muted | #4f5a70 | Secondary text |
| pen | #2b3fa8 | Links, main buttons, bars, focus ring |
| pen-dark | #202f80 | Top bar, and the main button when hovered |
| marker | #ffe45c | Mandatory marks and current items |
| marker-blue | #bfe0ff | Recommended marks |
| marker-gray | #dfe3ea | Optional marks |
| red | #a8231b | Problems and overdue items |
| green | #17603c | Finished items |
| line | #cfd5e1 | Thin borders |
| desk | #e9ecf2 | Page background |
| paper | #ffffff | Cards and documents |

Colour is never the only signal. Priorities, states and problems always have a word or an icon as well.

### 6.3 Type

One stack is used everywhere, including buttons and form fields: `"Times New Roman", Times, Tinos, "Noto Serif Bengali", serif`. No font files are loaded, so the whole system can be reproduced from text alone. The base size is 18 pixels. The landing headline scales from 40 to 66 pixels with the width of the window.

### 6.4 Layout and motion

- Pages are at most 1360 pixels wide. The new bid page is 900 pixels wide.
- Cards sit in a grid that fits as many columns as there is room for, with at least 380 pixels each.
- Below 960 pixels the document and the editor are stacked. Below 600 pixels the side margins shrink and the links move to their own row. Wide tables scroll inside their own frame, so the page itself never scrolls sideways.
- There is one animation: the highlighter stroke behind the headline when the landing page opens. It is switched off for people who ask for reduced motion.

### 6.5 Accessibility

- Every control can be reached with the keyboard and has a visible focus ring.
- A link at the top skips to the content. After a page change the focus moves to the main area.
- Marks in the document are real buttons. Bars have a text label. Tables have header cells.
- The current page, tab, stage and mark are announced with `aria-current`.

### 6.6 Safety

- All text from documents, forms and imported files is escaped before it is shown.
- Imported workspace files are rebuilt field by field in `Store.clean`. Unknown fields are dropped, wrong values are replaced, and lengths are limited. The requirements are read again from the source text, so a changed file cannot insert false ones.
- If the browser cannot save, the person sees a message that suggests exporting the workspace.
- When the same workspace is changed in another tab, the page updates itself.

## PART 7. FILE MANIFEST

Each file ends with exactly one line break and uses LF line endings. The size is in bytes. The checksum is SHA-256 of the whole file.

| File | Bytes | SHA-256 |
|---|---|---|
| .gitattributes | 19 | d60f352d0db1404c70afb4bb8b2ca3fd1c610572aa40720e8a0b7baa7885418c |
| .gitignore | 49 | 80e93d97dbffea57432db244de9f321ac884cca71a0a72e6e7b5688ccbd7f6bf |
| vercel.json | 254 | b55b78a905a1f7a45dc2a425b4956bd46de13d7b114e52aa1e857cb9e8b4af9d |
| README.md | 1783 | 0f5e7f17aa287ea489ca6adb16e550201191e1dab1e32af5ca89fe0f97c8a925 |
| favicon.svg | 206 | e1215cc55a9ec5acd09d3fe9eb4bc965f9d365644fb72ba4b18eeb6e65e27697 |
| index.html | 1002 | 922f47519fb69018c260331cb64b2643674f1153f80546cda7ee0a81c820ff62 |
| css/style.css | 14959 | 560aee8effea7c5c3b178478805859b3c1802e1522bfa3e340cbafe138ea0358 |
| js/engine.js | 36564 | 6ebf6df9d495c433176f73ed9f53e6818b5b2b878fe9cf0a9aab6715c7cdcf67 |
| js/samples.js | 10085 | baefe263cb6d8480a45104c1a8b8e3cf946bbbda7264ca6bc63a8f3076916bb5 |
| js/files.js | 14673 | 619b3f7fe306a405353f96052fe1612d0e382ef91be8d0bfe4c8ef99e35f0ea9 |
| js/store.js | 5300 | 7509d48665885f6d1a715023409712ed3e1d496317469345c1e00ea5c7dbc079 |
| js/app.js | 44436 | b7536ef96a6e70dca75c561e2964c9d6de0a29668d4eb7c8d54e3df789c381cb |
| tests/engine.test.js | 8839 | b73aaa2e5f5989b6fdc225f75243f90755e53e8537c56ef0b2ca160bf0eb70f6 |

## PART 8. COMPLETE SOURCE

Each file stands between a BEGIN line and an END line. The two lines with four tildes only mark the edges and are not part of the file. Everything between them is the file, exactly.

===== BEGIN FILE: .gitattributes =====
~~~~
* text=auto eol=lf
~~~~
===== END FILE: .gitattributes =====

===== BEGIN FILE: .gitignore =====
~~~~
.vercel/
.env*
node_modules/
.DS_Store
Thumbs.db
~~~~
===== END FILE: .gitignore =====

===== BEGIN FILE: vercel.json =====
~~~~
{
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
~~~~
===== END FILE: vercel.json =====

===== BEGIN FILE: README.md =====
~~~~
# BidReady

A workspace for answering RFPs, grant calls and tenders. Paste the document and
BidReady finds each requirement, drafts a reply, shares out the work, scores
readiness and tracks the bid to submission.

## What it does

- Reads pasted text, `.pdf`, `.docx`, `.txt` and `.md` files
- Finds requirements with their line number, priority and category
- Finds the deadline, budget, duration, page limit and scoring criteria
- Suggests whether to bid, with reasons
- Drafts a reply to each requirement from your own evidence, and leaves claims it
  cannot support in square brackets
- Assigns owners and due dates, and keeps comments and an activity log
- Scores readiness from 0 to 100 and lists what is still open
- Moves a bid through Intake, Drafting, Review, Approval and Submitted, with a
  check at each step
- Exports the compliance matrix (CSV), the proposal (Word or PDF through the
  print dialog) and the whole workspace (JSON)

## Run it

Serve the folder with any static server, or open `index.html` in a browser.
There is no build step and nothing to install.

## Test it

    node --test tests/engine.test.js

## Deploy

Import the repository in Vercel, keep the preset on "Other", leave the build
command and output directory empty, and deploy.

## Limits

- The reading is rule based and expects English text. A person should still read
  the source document.
- Scanned or password protected PDF files cannot be read. Paste their text instead.
- Check the text of a PDF before using it, because columns and tables can lose their
  order.
- The workspace is stored in one browser. Share it by exporting and importing the
  workspace file. There are no accounts and no live sync.
- It does not send the bid. Submit on the buyer's portal and record the receipt.
~~~~
===== END FILE: README.md =====

===== BEGIN FILE: favicon.svg =====
~~~~
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M6 2h14l7 7v21H6z" fill="#2b3fa8"/><path d="M10 13h13v5H10z" fill="#ffe45c"/><path d="M10 22h9" stroke="#fff" stroke-width="2.5"/></svg>
~~~~
===== END FILE: favicon.svg =====

===== BEGIN FILE: index.html =====
~~~~
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BidReady | RFP, grant and tender responses</title>
  <meta name="description" content="Find every requirement in an RFP, grant call or tender, draft the response and track it to submission.">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="topbar" id="topbar"></header>
  <main id="main" tabindex="-1"></main>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <noscript><p class="noscript">BidReady reads your document in the browser, so it needs JavaScript turned on.</p></noscript>
  <script src="js/engine.js"></script>
  <script src="js/samples.js"></script>
  <script src="js/files.js"></script>
  <script src="js/store.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
~~~~
===== END FILE: index.html =====

===== BEGIN FILE: css/style.css =====
~~~~
:root {
  --ink: #1c2333;
  --muted: #4f5a70;
  --pen: #2b3fa8;
  --pen-dark: #202f80;
  --marker: #ffe45c;
  --marker-blue: #bfe0ff;
  --marker-gray: #dfe3ea;
  --red: #a8231b;
  --green: #17603c;
  --line: #cfd5e1;
  --desk: #e9ecf2;
  --paper: #ffffff;
  --font: "Times New Roman", Times, Tinos, "Noto Serif Bengali", serif;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  background: var(--desk);
  color: var(--ink);
  font: 18px/1.5 var(--font);
}

h1, h2, h3 { margin: 0 0 12px; line-height: 1.2; }
h1 { font-size: 34px; }
h2 { font-size: 22px; }
h3 { margin-top: 20px; font-size: 19px; }
p { margin: 0 0 12px; }
a { color: var(--pen); }
button, input, select, textarea { font: inherit; color: inherit; }
:focus-visible { outline: 3px solid var(--pen); outline-offset: 2px; }
main:focus { outline: none; }

.muted { color: var(--muted); }
.small { font-size: 16px; }
.danger { color: var(--red); font-weight: 700; }
.nowrap { white-space: nowrap; }
.strong { font-weight: 700; }
.icon { width: 1em; height: 1em; flex: none; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; vertical-align: -0.12em; }
.skip { position: absolute; left: -999px; }
.skip:focus { left: 12px; top: 12px; z-index: 9; padding: 8px 12px; background: var(--paper); }
.noscript { padding: 48px 24px; text-align: center; }

/* Top bar */
.topbar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px; padding: 14px 28px; background: var(--pen-dark); color: #fff; }
.brandlink { display: flex; align-items: center; gap: 10px; text-decoration: none; }
.brandlink img { padding: 3px; background: #fff; border-radius: 6px; }
.brand { font-size: 23px; font-weight: 700; color: #fff; }
.topbar :focus-visible { outline-color: var(--marker); }
.topbar nav { display: flex; gap: 22px; flex: 1; }
.topbar nav a { padding: 4px 0; color: #fff; text-decoration: none; border-bottom: 3px solid transparent; }
.topbar nav a:hover { border-color: #8f9bd6; }
.topbar nav a[aria-current] { border-color: var(--marker); font-weight: 700; }
.who select { padding: 5px 8px; background: #fff; color: var(--ink); border: 0; border-radius: 4px; }

/* Controls */
.btn { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; background: var(--paper); color: var(--ink); border: 1px solid #8f99ad; border-radius: 4px; text-decoration: none; cursor: pointer; }
.btn:hover { border-color: var(--pen); color: var(--pen); }
.btn-main { background: var(--pen); border-color: var(--pen); color: #fff; }
.btn-main:hover { background: var(--pen-dark); color: #fff; }
.btn-on { background: var(--marker); border-color: var(--ink); font-weight: 700; }
.btn-danger { color: var(--red); border-color: var(--red); }
.btn-small { padding: 3px 10px; font-size: 16px; }
.btn:disabled { background: var(--desk); border-color: var(--line); color: var(--muted); cursor: not-allowed; }
.file { position: relative; overflow: hidden; }
.file input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.file:focus-within { outline: 3px solid var(--pen); outline-offset: 2px; }
.link { padding: 0; background: none; border: 0; color: var(--pen); text-decoration: underline; cursor: pointer; white-space: nowrap; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 14px 0; }
.field { display: block; margin-bottom: 12px; font-weight: 700; }
.field input, .field select, .field textarea, .inline input, .toolbar input { display: block; width: 100%; margin-top: 4px; padding: 8px 10px; background: var(--paper); border: 1px solid #8f99ad; border-radius: 4px; font-weight: 400; }
textarea { resize: vertical; }
fieldset { margin: 0 0 14px; padding: 8px 12px; border: 1px solid var(--line); }
.tick { display: inline-flex; align-items: center; gap: 6px; margin: 2px 14px 2px 0; }

/* Landing */
.hero { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 56px; max-width: 1360px; margin: 0 auto; padding: 48px 28px 56px; align-items: start; }
.hero h1 { margin-bottom: 22px; font-size: clamp(40px, 5vw, 66px); line-height: 1.1; }
.hero mark { padding: 0 0.08em; color: inherit; background: linear-gradient(var(--marker), var(--marker)) no-repeat 0 0 / 100% 100%; -webkit-box-decoration-break: clone; box-decoration-break: clone; animation: stroke 0.9s 0.2s ease-out backwards; }
@keyframes stroke { from { background-size: 0 100%; } }
.hero-copy > p { max-width: 34em; font-size: 20px; }
.hero-copy .row { margin-top: 24px; }
.hero-demo .doc { max-height: none; }
.note { margin-top: 32px; padding: 16px 20px; background: var(--paper); border: 1px solid var(--line); border-left: 6px solid var(--pen); border-radius: 0 8px 8px 0; box-shadow: 0 6px 18px rgba(28, 35, 51, 0.1); }
.note h2 { margin-bottom: 8px; font-size: 20px; }
.hint { margin: 10px 0 0; }
.note p:last-child { margin: 0; }
.band { padding: 56px 28px; background: var(--paper); border-top: 1px solid var(--line); }
.band > * { max-width: 1304px; margin-left: auto; margin-right: auto; }
.band h2 { margin-bottom: 26px; font-size: 32px; }
.band.plain { background: var(--desk); }
.steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 28px; padding: 0; list-style: none; counter-reset: s; }
.steps li { padding-top: 14px; border-top: 4px solid var(--marker); counter-increment: s; }
.steps h3 { margin: 0 0 6px; }
.steps h3::before { content: counter(s) ". "; }
.facts-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding: 0; list-style: none; }

/* Marked-up document */
.paper { background: var(--paper); border: 1px solid var(--line); border-radius: 8px; box-shadow: 0 2px 8px rgba(28, 35, 51, 0.08); }
.paper-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 20px; padding: 10px 16px; border-bottom: 1px solid var(--line); }
.legend { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 16px; }
.key { display: inline-block; width: 18px; height: 11px; margin-right: 6px; border: 1px solid rgba(28, 35, 51, 0.35); }
.key-mandatory { background: var(--marker); }
.key-recommended { background: var(--marker-blue); }
.key-optional { background: var(--marker-gray); }
.doc { margin: 0; padding: 14px 16px 18px 0; list-style: none; max-height: 74vh; overflow: auto; font-size: 17px; }
.doc li { display: flex; }
.doc .no { flex: none; width: 48px; padding: 2px 12px 2px 0; text-align: right; color: var(--muted); font-size: 14px; line-height: 25px; user-select: none; }
.doc .tx { min-width: 0; padding: 2px 0 2px 14px; border-left: 1px solid #e3a7a3; overflow-wrap: anywhere; }
.hl { display: inline; padding: 1px 4px; border: 0; border-radius: 2px; text-align: left; cursor: pointer; }
.hl-mandatory { background: var(--marker); }
.hl-recommended { background: var(--marker-blue); }
.hl-optional { background: var(--marker-gray); }
.hl:hover { box-shadow: 0 0 0 1px var(--ink); }
.hl.on { box-shadow: 0 0 0 2px var(--pen); }

/* Pages */
.page { max-width: 1360px; margin: 0 auto; padding: 32px 28px 72px; }
.page.narrow { max-width: 900px; }
.page-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px 32px; margin-bottom: 14px; }
.page-head p { margin: 0; }
.crumb { margin-bottom: 6px; }
.scorebox { display: flex; align-items: center; gap: 14px; line-height: 1.35; }
.scorebox strong { font-size: 46px; line-height: 1; color: var(--pen); }
.tabs { display: flex; gap: 4px; margin-bottom: 24px; overflow-x: auto; border-bottom: 1px solid #8f99ad; }
.tabs a { padding: 9px 16px; color: var(--ink); text-decoration: none; white-space: nowrap; border: 1px solid transparent; border-bottom: 0; }
.tabs a:hover { color: var(--pen); }
.tabs a[aria-current] { background: var(--paper); border-color: #8f99ad; box-shadow: inset 0 4px 0 var(--marker); font-weight: 700; }
.tabs a:focus-visible { outline-offset: -3px; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 20px; align-items: start; }
.card { min-width: 0; padding: 20px 22px; background: var(--paper); border: 1px solid var(--line); border-radius: 8px; box-shadow: 0 1px 4px rgba(28, 35, 51, 0.07); }
.side { display: grid; grid-template-columns: 360px minmax(0, 1fr); gap: 20px; align-items: start; }
.side .cols { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); align-items: stretch; }
.summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; margin: 0 0 20px; background: var(--line); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.summary div { padding: 14px 20px; background: var(--paper); }
.summary dt { color: var(--muted); }
.summary dd { margin: 0; font-size: 26px; font-weight: 700; }
.empty { padding: 40px; background: var(--paper); border: 1px dashed #8f99ad; }
.alert { display: flex; gap: 12px; margin-bottom: 20px; padding: 12px 18px; background: #fff6c9; border: 1px solid #b99a00; }
.alert .icon { margin-top: 5px; }
.alert ul { margin: 0; padding-left: 18px; }
.card ul { padding-left: 20px; }
.card .todo, .card .tasks, .card .issues, .card .comments, .card .checklist, .card .activity, .card .people { margin: 0 0 12px; padding: 0; list-style: none; }
.todo li { border-bottom: 1px solid var(--line); }
.todo a { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; text-decoration: none; }
.todo a:hover { text-decoration: underline; }
.advice { font-size: 21px; }
.dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 20px; margin: 0; }
.dl dt { color: var(--muted); }
.dl dd { margin: 0; }
.meter { display: inline-block; width: 100%; min-width: 80px; height: 10px; background: #dde2ee; border-radius: 0 4px 4px 0; overflow: hidden; vertical-align: middle; }
.meter span { display: block; height: 100%; background: var(--pen); border-radius: 0 4px 4px 0; }
.plain-table { width: 100%; border-collapse: collapse; }
.plain-table th { padding: 6px 12px 6px 0; font-weight: 400; text-align: left; }
.plain-table td:nth-child(2) { width: 36%; }
.num { padding-left: 12px; text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }

/* Tables */
.scroll { overflow-x: auto; background: var(--paper); border: 1px solid var(--line); border-radius: 8px; }
.table { width: 100%; border-collapse: collapse; }
.table th { padding: 10px 14px; text-align: left; white-space: nowrap; background: #f3f5f9; border-bottom: 1px solid #8f99ad; }
.table td { padding: 10px 14px; vertical-align: top; border-bottom: 1px solid var(--line); }
.table .meter { width: 90px; }
.wide { min-width: 300px; }
.tag { padding: 1px 8px; border-radius: 2px; white-space: nowrap; }
.tag-mandatory { background: var(--marker); }
.tag-recommended { background: var(--marker-blue); }
.tag-optional { background: var(--marker-gray); }
.status { white-space: nowrap; color: var(--muted); }
.status .icon { margin-right: 4px; }
.status-approved { color: var(--green); font-weight: 700; }
.status-review { color: var(--pen); }
.toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-bottom: 14px; }
.toolbar p { flex: 1; margin: 0; }
.toolbar input { flex: 1; width: auto; min-width: 200px; margin: 0; }
.seg { display: flex; flex-wrap: wrap; }
.seg button { padding: 8px 14px; margin-right: -1px; background: var(--paper); border: 1px solid #8f99ad; cursor: pointer; }
.seg button[aria-pressed="true"] { background: var(--marker); font-weight: 700; }

/* Requirement editor */
.split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: start; }
.editor-head { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
.push { margin-left: auto; }
blockquote { margin: 14px 0; padding: 4px 0 4px 16px; border-left: 4px solid var(--pen); font-size: 20px; }
.grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.ok { color: var(--green); font-weight: 700; }
.ok .icon, .issues .icon { margin-right: 8px; }
.issues li { display: flex; margin-bottom: 6px; }
.issues .icon { margin-top: 5px; }
.issues .block { color: var(--red); }
.comments li { margin-bottom: 10px; padding-left: 12px; border-left: 3px solid var(--line); }
.inline { display: flex; gap: 10px; }
.inline input { margin: 0; min-width: 0; }
.inline .btn { flex: none; }

/* Team, submission, proposal */
.tasks { margin-top: 12px !important; }
.tasks li { display: grid; align-items: start; grid-template-columns: auto 1fr auto; gap: 12px; padding: 8px 0; border-top: 1px solid var(--line); }
.stages { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 22px; padding: 0; list-style: none; }
.stages li { flex: 1 1 130px; padding: 10px 16px; background: var(--paper); border: 1px solid var(--line); color: var(--muted); }
.stages .icon { margin-right: 8px; }
.stages .past { color: var(--green); }
.stages .now { background: var(--marker); border-color: var(--ink); color: var(--ink); font-weight: 700; }
.checklist li, .activity li { padding: 8px 0; border-bottom: 1px solid var(--line); }
.checklist label { display: flex; gap: 12px; align-items: baseline; cursor: pointer; }
.checklist input { width: 18px; height: 18px; flex: none; transform: translateY(3px); }
.people li { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); }
.sheet { max-width: 850px; margin: 0 auto; padding: 64px 72px; background: var(--paper); border: 1px solid var(--line); box-shadow: 0 2px 8px rgba(28, 35, 51, 0.08); }
.sheet h2 { margin-top: 34px; }
.req-ref { margin: 18px 0 4px; color: var(--muted); font-size: 16px; }

.toast { position: fixed; left: 50%; bottom: 28px; z-index: 5; max-width: 90vw; padding: 12px 22px; background: var(--ink); color: #fff; border-radius: 4px; opacity: 0; transform: translate(-50%, 16px); transition: opacity 0.2s, transform 0.2s; pointer-events: none; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }

@media (max-width: 960px) {
  .hero, .split, .side { grid-template-columns: minmax(0, 1fr); }
  .summary { grid-template-columns: repeat(2, 1fr); }
  .hero { gap: 36px; padding-top: 40px; }
  .steps, .facts-list { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .split .doc { max-height: 42vh; }
}

@media (max-width: 600px) {
  .page, .band { padding-left: 16px; padding-right: 16px; }
  .hero { padding-left: 16px; padding-right: 16px; }
  .topbar { padding: 10px 16px; }
  .topbar nav { flex: none; order: 3; width: 100%; }
  .grid3 { grid-template-columns: minmax(0, 1fr); }
  .sheet { padding: 28px 20px; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}

@media print {
  .topbar, .toolbar, .tabs, .crumb, .page-head, .toast { display: none; }
  body { background: #fff; }
  .page { padding: 0; }
  .sheet { max-width: none; padding: 0; border: 0; box-shadow: none; }
}
~~~~
===== END FILE: css/style.css =====

===== BEGIN FILE: js/engine.js =====
~~~~
/* BidReady engine: pure functions with no DOM access, so the same input always gives the same output. */
(function (root) {
  'use strict';

  var DAY = 86400000;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var STATUSES = ['open', 'draft', 'review', 'approved'];
  var STAGES = ['Intake', 'Drafting', 'Review', 'Approval', 'Submitted'];

  /* ---------- Dates ---------- */

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function toISO(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d));
    if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
    return y + '-' + pad(m) + '-' + pad(d);
  }

  function addDays(iso, n) { return new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10); }

  function daysBetween(from, to) { return Math.round((Date.parse(to) - Date.parse(from)) / DAY); }

  function formatDate(iso) {
    if (!iso) return 'Not found';
    var p = iso.split('-');
    return Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }

  /* Sample documents hold {{+45}} so their deadlines are always in the future. */
  function fillDates(text, today) {
    return text.replace(/\{\{\+(\d+)\}\}/g, function (_, n) { return formatDate(addDays(today, Number(n))); });
  }

  function monthNumber(name) {
    for (var i = 0; i < 12; i++) if (MONTHS[i].slice(0, 3).toLowerCase() === name.slice(0, 3).toLowerCase()) return i + 1;
    return 0;
  }

  function findDates(text) {
    var out = [];
    var names = '(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\.?';
    function scan(re, build) {
      var m;
      while ((m = re.exec(text))) {
        var r = build(m);
        if (r.iso) out.push({ iso: r.iso, raw: m[0], index: m.index, ambiguous: !!r.ambiguous });
      }
    }
    scan(/\b(\d{4})-(\d{2})-(\d{2})\b/g, function (m) { return { iso: toISO(+m[1], +m[2], +m[3]) }; });
    scan(new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?' + names + ',?\\s+(\\d{4})\\b', 'gi'), function (m) { return { iso: toISO(+m[3], monthNumber(m[2]), +m[1]) }; });
    scan(new RegExp('\\b' + names + '\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b', 'gi'), function (m) { return { iso: toISO(+m[3], monthNumber(m[1]), +m[2]) }; });
    scan(/\b(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})\b/g, function (m) {
      var a = +m[1], b = +m[2], y = +m[3];
      if (b > 12) return { iso: toISO(y, a, b) };
      return { iso: toISO(y, b, a), ambiguous: a <= 12 && a !== b };
    });
    return out.sort(function (a, b) { return a.index - b.index; });
  }

  /* ---------- Reading the document ---------- */

  var MANDATORY = /\b(must|shall|(?:is|are) required|required to|mandatory|may not|cannot exceed|no later than|will not be (?:accepted|considered|evaluated)|will be (?:rejected|disqualified))\b/i;
  var RECOMMENDED = /\b(should|(?:is|are) encouraged|preferred|desirable|recommended|advantageous)\b/i;
  var OPTIONAL = /\b(may|optional|optionally)\b/i;
  var NOT_REQUIRED = /\b(?:not (?:required|mandatory|obliged)|need not)\b/i;
  var BIDDER_WORDS = '(?:bidders?|proposers?|applicants?|offerors?|contractors?|suppliers?|vendors?|tenderers?|respondents?|grantees?|consultants?)';
  var DOCUMENT_WORDS = '(?:proposals?|applications?|bids?|tenders?|offers?|submissions?|quotations?)';
  var BIDDER_SIDE = new RegExp('\\b(?:' + BIDDER_WORDS + '|' + DOCUMENT_WORDS + ')\\b', 'i');
  var BUYER = /^(?:the\s+)?(?:[\w'-]+\s+){0,4}?(?:authority|city|agency|buyer|client|foundation|purchaser|ministry|council|department|funder|fund|issuer|committee|commission|university|board|entity)\s+(?:will|shall|may|must|reserves|intends|expects)\b(?!\s+(?:not\s+)?be\b)/i;
  var BULLET = /^(?:[-*\u2022\u25aa\u25cf]\s+|\(?[a-z]\)\s+|\([ivx]+\)\s+)/i;
  var NUMBERED = /^\(?\d{1,2}[.)]\s+/;
  var CLAUSE = /^(?:[A-Z]\.\d+(?:\.\d+)*|\d+(?:\.\d+)+|\d{1,2}[.)])[.)]?\s+(?=[A-Z])/;
  var ABBREVIATIONS = ['no', 'art', 'e.g', 'i.e', 'mr', 'mrs', 'ms', 'dr', 'ltd', 'inc', 'co', 'st', 'vs', 'approx', 'u.s', 'u.k', 'sec', 'ref', 'etc'];

  function wordCount(text) { var m = String(text || '').match(/\S+/g); return m ? m.length : 0; }

  function toLines(text) {
    return String(text || '').replace(/\r\n?/g, '\n').replace(/[\t\u00a0]/g, ' ').split('\n').map(function (raw, i) {
      return { no: i + 1, text: raw.trim() };
    });
  }

  function isHeading(t) {
    if (!t || t.length > 90 || /[.;,?!]$/.test(t) || MANDATORY.test(t) || RECOMMENDED.test(t)) return false;
    if (/^(section|part|annex|appendix|schedule|article|chapter|lot)\s+[\w.]+/i.test(t)) return true;
    if (/^\d+(\.\d+)*[.)]?\s+[A-Z]/.test(t) && wordCount(t) <= 10) return true;
    if (t === t.toUpperCase() && /[A-Z]{3}/.test(t) && !/\d{3}/.test(t) && wordCount(t) <= 10) return true;
    return /^[A-Z][^:]*:$/.test(t) && wordCount(t) <= 5;
  }

  function splitSentences(t) {
    var out = [], start = 0;
    for (var i = 0; i < t.length - 2; i++) {
      if ('.;?!'.indexOf(t[i]) < 0 || t[i + 1] !== ' ' || !/[A-Z(0-9]/.test(t[i + 2])) continue;
      var word = t.slice(start, i).split(' ').pop().toLowerCase().replace(/^\(/, '');
      if (t[i] === '.' && ABBREVIATIONS.indexOf(word) >= 0) continue;
      out.push(t.slice(start, i + 1).trim());
      start = i + 2;
    }
    var rest = t.slice(start).trim();
    if (rest) out.push(rest);
    return out;
  }

  /* Joins lines that were wrapped by a PDF copy and keeps the first line number of each block. */
  function toBlocks(lines) {
    var blocks = [], heading = '', prev = null, prevBlank = true, inList = false;
    lines.forEach(function (line) {
      var t = line.text;
      if (!t) { prevBlank = true; return; }
      var bullet = BULLET.test(t) || (NUMBERED.test(t) && inList && !prevBlank);
      if (!bullet && isHeading(t)) {
        heading = t.replace(/:$/, '');
        prev = null; inList = false; prevBlank = false;
        blocks.push({ type: 'heading', no: line.no, endNo: line.no, text: t, heading: heading });
        return;
      }
      var joins = prev && !prevBlank && !bullet && !/[.:;?!]$/.test(prev.text) && (/^[a-z(]/.test(t) || prev.lastLength > 60);
      if (joins) {
        prev.text += ' ' + t;
        prev.endNo = line.no;
        prev.lastLength = t.length;
      } else {
        prev = { type: bullet ? 'bullet' : 'text', no: line.no, endNo: line.no, text: bullet ? t.replace(BULLET, '').replace(NUMBERED, '') : t.replace(CLAUSE, ''), heading: heading, lastLength: t.length };
        blocks.push(prev);
      }
      if (!bullet) inList = /:$/.test(prev.text);
      prevBlank = false;
    });
    return blocks;
  }

  function priorityOf(sentence) {
    if (NOT_REQUIRED.test(sentence)) return BIDDER_SIDE.test(sentence) ? 'Optional' : null;
    if (MANDATORY.test(sentence)) return 'Mandatory';
    if (RECOMMENDED.test(sentence)) return 'Recommended';
    if (OPTIONAL.test(sentence) && BIDDER_SIDE.test(sentence)) return 'Optional';
    return null;
  }

  /* ---------- Categories and key terms ---------- */

  var CATEGORIES = [
    ['Submission', ['submit', 'submission', 'deadline', 'portal', 'upload', 'pages', 'font', 'format', 'copies', 'signed', 'late', 'cover letter', 'no later than', 'remain valid', 'written in', 'clarification', 'offers received', 'due date', 'addenda']],
    ['Eligibility', ['eligib', 'registered', 'registration', 'legal entity', 'licen', 'tax', 'debarred', 'conflict of interest', 'incorporated', 'nonprofit', 'non-profit']],
    ['Experience', ['experience', 'reference', 'past performance', 'similar', 'track record', 'previous', 'completed']],
    ['Staffing', ['personnel', 'staff', 'team', 'project manager', 'cv', 'resume', 'qualified', 'engineer', 'technician']],
    ['Financial', ['budget', 'price', 'pricing', 'cost', 'currency', 'invoice', 'payment', 'financial', 'financial proposal', 'audited', 'co-financing', 'bid security', 'guarantee', 'turnover']],
    ['Security and privacy', ['security', 'encrypt', 'privacy', 'personal data', 'gdpr', 'iso 27001', 'access control', 'backup', 'breach', 'audit log', 'data protection']],
    ['Legal', ['insurance', 'indemn', 'liabil', 'law', 'intellectual property', 'warrant', 'confidential', 'subcontract', 'terms and conditions']],
    ['Reporting', ['report', 'monitoring', 'indicator', 'progress', 'quarterly', 'monthly', 'baseline']],
    ['Sustainability and inclusion', ['environment', 'sustainab', 'climate', 'gender', 'women', 'communit', 'accessib', 'disabilit', 'safeguard', 'recycl', 'wcag']],
    ['Technical', ['system', 'technical', 'approach', 'methodology', 'design', 'install', 'deliver', 'training', 'support', 'maintenance', 'api', 'integrat', 'implement', 'pump', 'performance', 'uptime', 'software', 'work plan', 'solar']]
  ].map(function (c) {
    return { name: c[0], tests: c[1].map(function (w) { return new RegExp('\\b' + w, 'i'); }) };
  });

  function categoryOf(text, heading) {
    var best = 'Technical', bestScore = 0;
    CATEGORIES.forEach(function (c) {
      var score = 0;
      c.tests.forEach(function (re) {
        if (re.test(text)) score += 1;
        if (re.test(heading)) score += 0.6;
      });
      if (score > bestScore) { bestScore = score; best = c.name; }
    });
    return best;
  }

  var STOP = ('about above after against also applicant applicants application applications been before being below bidder bidders both cannot consultant contractor could document documents during each either every exceed following from have hold include included including into least less like made make mandatory more most must need offeror only other over proposal proposals proposer proposers provide provided required requirement shall should some such supplier suppliers tender tenderer tenderers than that their them then there these they this those through under upon used using vendor vendors were what when where which while will with within without would your').split(' ');

  function stem(w) {
    if (w.length > 5 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 6 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 5 && /ed$/.test(w)) return w.slice(0, -2);
    if (w.length > 4 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function keyTerms(text, limit) {
    var seen = {}, out = [];
    (String(text || '').toLowerCase().match(/[a-z][a-z0-9-]{2,}|\d{4,5}/g) || []).forEach(function (w) {
      if (w.length < 4 && ['iso', 'api', 'tax', 'cvs', 'sms'].indexOf(w) < 0) return;
      if (STOP.indexOf(w) >= 0) return;
      var s = stem(w);
      if (seen[s]) return;
      seen[s] = true;
      out.push({ word: w, stem: s });
    });
    return limit ? out.slice(0, limit) : out;
  }

  /* A claim about the bidder that somebody will ask to see proven. */
  function needsEvidence(text, category) {
    if (category === 'Submission' || category === 'Reporting') return false;
    return /\b(have|holds?|demonstrate|proof|evidence|certif\w*|experience|registered|references?|cvs?|audited|insurance|licen[sc]\w*|qualified|debarred|turnover)\b/i.test(text);
  }

  /* ---------- Facts ---------- */

  var SYMBOLS = { '$': 'USD', '\u20ac': 'EUR', '\u00a3': 'GBP', '\u20b9': 'INR', '\u09f3': 'BDT' };
  var MONEY = /(?:\b(USD|EUR|GBP|BDT|INR|KES|CAD|AUD|JPY|CHF|ZAR|NGN|AED|SGD|PKR|LKR|NPR)\s?|([$\u20ac\u00a3\u20b9\u09f3])\s?)(\d[\d,]*(?:\.\d+)?)(?:\s?(million|thousand|billion|lakh|crore|m|k)\b)?/gi;
  var SCALE = { million: 1e6, m: 1e6, thousand: 1e3, k: 1e3, billion: 1e9, lakh: 1e5, crore: 1e7 };

  function findMoney(text) {
    var out = [], m;
    MONEY.lastIndex = 0;
    while ((m = MONEY.exec(text))) {
      var value = Number(m[3].replace(/,/g, '')) * (m[4] ? SCALE[m[4].toLowerCase()] : 1);
      out.push({ currency: m[1] ? m[1].toUpperCase() : SYMBOLS[m[2]], amount: Math.round(value * 100) / 100 });
    }
    return out;
  }

  function formatMoney(b) {
    return b ? b.currency + ' ' + String(b.amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : 'Not found';
  }

  function extractFacts(blocks, text) {
    var f = { title: '', issuer: '', reference: '', type: 'RFP', deadline: null, deadlineLine: null, deadlineAmbiguous: false, questionsDue: null, budget: null, duration: '', pageLimit: null, criteria: [] };
    var first = blocks[0];
    var bestDate = 0, bestMoney = 0;

    blocks.forEach(function (b) {
      var m;
      if (!f.title && (m = b.text.match(/^(?:(?:project|tender|programme|program|rfp)\s+)?title\s*:\s*(.+)$/i))) f.title = m[1].trim();
      if (!f.issuer && (m = b.text.match(/^(?:issued by|issuer|issuing (?:authority|agency)|buyer|client|funder|procuring entity|contracting authority)\s*:\s*(.+)$/i))) f.issuer = m[1].trim();
      if (!f.reference && (m = b.text.match(/\b(?:reference|ref|rfp|tender|solicitation|call)\)?\.?\s*(?:(?:no\.?|number|id)\s*[:#]?|[:#])\s*([A-Z0-9][A-Z0-9\/_.-]{3,})/i)) && /\d/.test(m[1])) f.reference = m[1].replace(/[.]$/, '');
      if ((m = b.text.match(/^(.{3,70}?)[\s:.(-]+(\d{1,3})\s*(%|points?|marks?)\)?\.?$/i)) && +m[2] <= 100 && !MANDATORY.test(b.text)) {
        f.criteria.push({ name: m[1].replace(/[\s:(-]+$/, ''), weight: +m[2], line: b.no });
      }
      splitSentences(b.text).forEach(function (s) {
        var dates = findDates(s);
        if (dates.length) {
          var score = 0;
          if (/deadline|closing date|due date|no later than|due by|due on|received by|submitted by|submitted on/i.test(s)) score += 5;
          if (/submi|closing|proposals?|applications?|tenders?|bids?/i.test(s)) score += 2;
          var isQuestion = /question|clarification|enquir|inquir/i.test(s);
          if (isQuestion) { if (!f.questionsDue) f.questionsDue = dates[0].iso; score -= 8; }
          if (/site visit|pre-bid|briefing|start|award|issued|published|publication/i.test(s)) score -= 5;
          if (score > bestDate) {
            bestDate = score;
            f.deadline = dates[0].iso; f.deadlineLine = b.no; f.deadlineAmbiguous = dates[0].ambiguous;
          }
        }
        var money = findMoney(s);
        if (money.length) {
          var ms = 0;
          if (/budget|ceiling|estimated value|contract value|grant (?:size|amount)|funding|award/i.test(s)) ms += 5;
          if (/maximum|not exceed|up to/i.test(s)) ms += 2;
          if (/insurance|turnover|security|liabil|revenue|penalt/i.test(s)) ms -= 8;
          if (ms > bestMoney) {
            bestMoney = ms;
            f.budget = money.reduce(function (a, c) { return c.amount > a.amount ? c : a; });
          }
        }
        if (!f.pageLimit && (m = s.match(/(\d{1,3})\s+pages/i)) && /exceed|maximum|limit|no more than|up to/i.test(s)) f.pageLimit = +m[1];
        if (!f.duration && (m = s.match(/\b(\d{1,3})[\s-]+(month|week|day|year)s?\b/i)) && /duration|contract period|contract term|completed within|implementation period|project period/i.test(s)) f.duration = m[1] + ' ' + m[2].toLowerCase() + (+m[1] === 1 ? '' : 's');
      });
    });

    /* Many documents put the buyer and the title on the cover without labels. */
    var cover = blocks.slice(0, 6).filter(function (b) { return wordCount(b.text) <= 12 && !/[:.?!]/.test(b.text); });
    var buyerLine = cover.filter(function (b) { return /\b(department|ministry|city of|council|agency|authority|university|foundation|commission|county)\b/i.test(b.text); })[0];
    if (!f.issuer && buyerLine) f.issuer = buyerLine.text;
    var titleLine = cover.filter(function (b) { return b !== buyerLine && !/^(request for|invitation|call for|rfp|tender notice|section)\b/i.test(b.text); })[0];
    if (!f.title && titleLine) f.title = titleLine.text;
    if (!f.title && first) f.title = first.text.replace(/:$/, '').slice(0, 120);
    var grants = (text.match(/\bgrants?\b|\bgrantees?\b/gi) || []).length;
    var tenders = (text.match(/\btender(?:s|ers?)?\b|\bbid security\b/gi) || []).length;
    var rfps = (text.match(/\brfp\b|request for proposals?|\bproposers?\b/gi) || []).length;
    if (grants > tenders && grants > rfps) f.type = 'Grant';
    else if (tenders > rfps) f.type = 'Tender';
    return f;
  }

  /* ---------- Analysis ---------- */

  function analyze(text) {
    var lines = toLines(text);
    var blocks = toBlocks(lines);
    var facts = extractFacts(blocks, text);
    var requirements = [], buyerNotes = [], seen = {}, lead = null;

    function add(textValue, block, priority, leadText) {
      var clean = textValue.replace(/\s+/g, ' ').replace(/[;,]$/, '').replace(/;?\s+and$/i, '').trim();
      var key = (leadText || '').toLowerCase() + '|' + clean.toLowerCase();
      if (wordCount(clean) < (leadText ? 1 : 3) || seen[key]) return;
      seen[key] = true;
      var full = leadText ? leadText + ' ' + clean : clean;
      var category = categoryOf(leadText ? clean + ' ' + leadText : clean, block.heading);
      var n = requirements.length + 1;
      requirements.push({
        id: 'R-' + (n < 10 ? '00' : n < 100 ? '0' : '') + n,
        text: clean, lead: leadText || '', line: block.no, endLine: block.endNo,
        section: block.heading, priority: priority, category: category, needsEvidence: needsEvidence(full, category)
      });
    }

    blocks.forEach(function (b) {
      if (b.type === 'heading') { lead = null; return; }
      if (b.type === 'bullet' && lead) {
        add(b.text, b, priorityOf(b.text) || lead.priority, lead.text);
        return;
      }
      if (b.type === 'text') lead = null;
      splitSentences(b.text).forEach(function (s) {
        if (BUYER.test(s)) { buyerNotes.push({ text: s, line: b.no }); return; }
        var priority = priorityOf(s);
        if (!priority) return;
        if (/:$/.test(s)) { lead = { text: s, priority: priority }; return; }
        add(s, b, priority, '');
      });
    });

    var warnings = [];
    var total = facts.criteria.reduce(function (a, c) { return a + c.weight; }, 0);
    if (!requirements.length) warnings.push('No requirements were found. Check that the full text was pasted, not only the summary.');
    else if (!requirements.some(function (r) { return r.priority === 'Mandatory'; })) warnings.push('No mandatory wording such as "must" or "shall" was found.');
    if (!facts.deadline) warnings.push('No submission deadline was found. Add it on the Overview tab.');
    if (facts.deadlineAmbiguous) warnings.push('The deadline is written in numbers only and was read as day/month. Confirm it with the source.');
    if (!facts.criteria.length) warnings.push('No scored evaluation criteria were found.');
    else if (total !== 100) warnings.push('The evaluation criteria add up to ' + total + ', not 100.');

    return { facts: facts, requirements: requirements, buyerNotes: buyerNotes, warnings: warnings, lineCount: lines.length, wordCount: wordCount(text) };
  }

  /* ---------- Evidence ---------- */

  function matchEvidence(req, library) {
    var terms = keyTerms(req.text + (req.lead ? ' ' + req.lead : ''));
    return (library || []).map(function (e) {
      var tags = keyTerms(e.tags + ' ' + e.title).map(function (t) { return t.stem; });
      var body = keyTerms(e.text).map(function (t) { return t.stem; });
      var score = e.category === req.category ? 1 : 0, matched = [], tagHits = 0;
      terms.forEach(function (t) {
        if (tags.indexOf(t.stem) >= 0) { score += 2; tagHits++; matched.push(t.word); }
        else if (body.indexOf(t.stem) >= 0) { score += 1; matched.push(t.word); }
      });
      return { id: e.id, score: score, matched: matched, ok: score >= 3 && (tagHits > 0 || matched.length > 1) };
    }).filter(function (m) { return m.ok; }).sort(function (a, b) { return b.score - a.score || (a.id < b.id ? -1 : 1); });
  }

  /* ---------- Drafting ---------- */

  function lowerFirst(s) { return /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s; }
  function upperFirst(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }

  /* Turns "Bidders must submit X" into "We will submit X". */
  function toCommitment(req) {
    var text = req.text.replace(/[.;]$/, '');
    if (req.lead) {
      var leadText = req.lead.replace(/:$/, '');
      if (/(following|includes?|below|contains?|comprises?)$/i.test(leadText)) return 'Our submission includes the following item: ' + lowerFirst(text) + '.';
      text = leadText + ' ' + lowerFirst(text);
    }
    var m = text.match(/^(.*?)\b(must|shall|should|may|(?:is|are) required to|(?:is|are) encouraged to)\s+(not\s+)?(.+)$/i);
    if (/\bwill (?:not )?be (?:accepted|considered|evaluated|rejected|disqualified)\b/i.test(text)) return 'We have noted this condition: ' + lowerFirst(text) + '.';
    if (!m) return 'We have read this requirement and will comply with it: ' + lowerFirst(text) + '.';
    var subject = m[1].trim(), not = m[3] ? 'not ' : '', rest = m[4];
    var isBidder = new RegExp('^(?:(?:the|all|each|every|any|successful|selected|lead|eligible|interested|winning)\\s+)*' + BIDDER_WORDS + '$', 'i').test(subject);
    var isDocument = new RegExp('^(?:(?:the|all|each|every|any|full|technical|financial)\\s+)*' + DOCUMENT_WORDS + '$', 'i').test(subject);
    if (isBidder || isDocument) rest = rest.replace(/\b(their|its)\b/g, 'our').replace(/\bthey\b/g, 'we');
    if (isBidder) {
      if (/^be\s/i.test(rest)) return 'We are ' + not + rest.slice(3) + '.';
      if (/^(have|hold)\s/i.test(rest) && !not) return 'We ' + rest + '.';
      return 'We will ' + not + rest + '.';
    }
    if (isDocument) return 'Our ' + (/financial/i.test(subject) ? 'financial ' : /technical/i.test(subject) ? 'technical ' : '') + 'proposal will ' + not + rest + '.';
    subject = subject.replace(new RegExp('^(?:the\\s+)?' + BIDDER_WORDS + "['\u2019]s?\\s+", 'i'), 'our ');
    return upperFirst(subject) + ' will ' + not + rest + '.';
  }

  /* Without evidence the claim stays in square brackets, which blocks approval. */
  function draftResponse(req, evidence) {
    var commitment = toCommitment(req);
    if (evidence) return commitment + ' ' + evidence.text;
    if (!req.needsEvidence) return commitment;
    return '[Confirm: ' + commitment + '] [Add evidence: a document, certificate or past project that proves this.]';
  }

  function checkResponse(req, item) {
    var text = String((item && item.response) || '').trim(), issues = [];
    if (!text) return { quality: 0, blocked: true, issues: [{ level: 'block', text: 'No response written yet.' }] };
    if (/\[[^\]]*\]/.test(text)) issues.push({ level: 'block', text: 'Fill in or remove the notes in square brackets.' });
    if (wordCount(text) < 6) issues.push({ level: 'warn', text: 'The response is very short.' });
    var body = keyTerms(text).map(function (t) { return t.stem; });
    var terms = keyTerms(req.text, 8);
    var missing = terms.filter(function (t) { return body.indexOf(t.stem) < 0; });
    if (terms.length && missing.length / terms.length > 0.5) issues.push({ level: 'warn', text: 'Does not mention: ' + missing.slice(0, 4).map(function (t) { return t.word; }).join(', ') + '.' });
    if (req.needsEvidence && !item.evidenceId) issues.push({ level: 'warn', text: 'No evidence is linked to this claim.' });
    var blocked = issues.some(function (i) { return i.level === 'block'; });
    var warns = issues.length - (blocked ? 1 : 0);
    return { quality: Math.max(0.4, (blocked ? 0.6 : 1) - warns * 0.2), blocked: blocked, issues: issues };
  }

  /* ---------- Bids ---------- */

  function emptyItem() { return { status: 'open', response: '', evidenceId: '', owner: '', due: '', comments: [] }; }

  function buildChecklist(requirements) {
    var list = requirements.filter(function (r) { return r.category === 'Submission' && r.priority === 'Mandatory'; }).slice(0, 8).map(function (r) {
      return { id: 'C-' + r.id, text: r.text, line: r.line, done: false };
    });
    return list.concat([
      { id: 'C-proof', text: 'Final version proofread by someone who did not write it.', line: 0, done: false },
      { id: 'C-files', text: 'Every attachment opens and is the final version.', line: 0, done: false },
      { id: 'C-sign', text: 'Signed by the authorised signatory.', line: 0, done: false }
    ]);
  }

  function createBid(id, text, today, library) {
    var a = analyze(text), items = {};
    a.requirements.forEach(function (r) {
      var item = emptyItem();
      var match = r.needsEvidence ? matchEvidence(r, library)[0] : null;
      if (match) item.evidenceId = match.id;
      items[r.id] = item;
    });
    return {
      id: id, createdOn: today, source: text, facts: a.facts, requirements: a.requirements, buyerNotes: a.buyerNotes, warnings: a.warnings,
      wordCount: a.wordCount, items: items, checklist: buildChecklist(a.requirements), stage: 0, decision: '', receipt: '', submittedOn: '', activity: []
    };
  }

  function draftAll(bid, library) {
    var count = 0;
    bid.requirements.forEach(function (r) {
      var item = bid.items[r.id];
      if (item.response.trim()) return;
      item.response = draftResponse(r, findById(library, item.evidenceId));
      item.status = 'draft';
      count++;
    });
    return count;
  }

  function findById(list, id) {
    for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* Gives each requirement to the member who covers its category and has the least work. */
  function assignAll(bid, team, today) {
    if (!team.length) return 0;
    var load = {}, count = 0;
    team.forEach(function (m) { load[m.id] = 0; });
    bid.requirements.forEach(function (r) { var o = bid.items[r.id].owner; if (o in load) load[o]++; });
    var left = bid.facts.deadline ? daysBetween(today, bid.facts.deadline) : 21;
    bid.requirements.forEach(function (r) {
      var item = bid.items[r.id];
      if (item.owner) return;
      var fit = team.filter(function (m) { return m.covers.indexOf(r.category) >= 0; });
      var pick = (fit.length ? fit : team).reduce(function (a, m) { return load[m.id] < load[a.id] ? m : a; });
      item.owner = pick.id;
      item.due = addDays(today, Math.max(0, Math.floor(left * (r.priority === 'Mandatory' ? 0.5 : 0.7))));
      /* A date inside the requirement wins when it comes sooner. */
      var stated = findDates(r.text)[0];
      if (stated && stated.iso >= today && stated.iso < item.due) item.due = stated.iso;
      load[pick.id]++;
      count++;
    });
    return count;
  }

  /* ---------- Readiness, decision and workflow ---------- */

  var CREDIT = { open: 0, draft: 0.4, review: 0.7, approved: 1 };

  function readiness(bid, today) {
    function creditOf(r) {
      var item = bid.items[r.id];
      return CREDIT[item.status] * checkResponse(r, item).quality;
    }
    function average(list, fn) { return list.length ? list.reduce(function (a, r) { return a + fn(r); }, 0) / list.length : 1; }
    var all = bid.requirements;
    var mandatory = all.filter(function (r) { return r.priority === 'Mandatory'; });
    var other = all.filter(function (r) { return r.priority !== 'Mandatory'; });
    var claims = all.filter(function (r) { return r.needsEvidence; });
    var parts = [
      { name: 'Mandatory requirements', weight: 50, value: average(mandatory, creditOf) },
      { name: 'Other requirements', weight: 10, value: average(other, creditOf) },
      { name: 'Evidence linked to claims', weight: 15, value: average(claims, function (r) { return bid.items[r.id].evidenceId ? 1 : 0; }) },
      { name: 'Work assigned', weight: 10, value: average(all, function (r) { return bid.items[r.id].owner ? 1 : 0; }) },
      { name: 'Submission checklist', weight: 15, value: average(bid.checklist, function (c) { return c.done ? 1 : 0; }) }
    ];
    if (!all.length) parts.forEach(function (p) { p.value = 0; });
    parts.forEach(function (p) { p.points = Math.round(p.value * p.weight * 10) / 10; });
    var raw = Math.round(parts.reduce(function (a, p) { return a + p.points; }, 0));
    var openMandatory = mandatory.filter(function (r) { return bid.items[r.id].status !== 'approved'; });
    var daysLeft = bid.facts.deadline ? daysBetween(today, bid.facts.deadline) : null;
    var score = raw, cap = '';
    if (openMandatory.length && score > 89) { score = 89; cap = 'Held at 89 until every mandatory requirement is approved.'; }
    if (daysLeft !== null && daysLeft < 0 && !bid.submittedOn && score > 40) { score = 40; cap = 'Held at 40 because the deadline has passed.'; }

    var actions = [];
    function act(n, one, many, tab) { if (n) actions.push({ text: n + ' ' + (n === 1 ? one : many), tab: tab }); }
    act(all.filter(function (r) { return !bid.items[r.id].response.trim(); }).length, 'requirement has no response', 'requirements have no response', 'requirements');
    act(all.filter(function (r) { return /\[[^\]]*\]/.test(bid.items[r.id].response); }).length, 'response still has bracketed notes', 'responses still have bracketed notes', 'requirements');
    act(claims.filter(function (r) { return !bid.items[r.id].evidenceId; }).length, 'claim has no evidence', 'claims have no evidence', 'requirements');
    act(all.filter(function (r) { return !bid.items[r.id].owner; }).length, 'requirement has no owner', 'requirements have no owner', 'team');
    act(all.filter(function (r) { var i = bid.items[r.id]; return i.due && i.due < today && i.status !== 'approved'; }).length, 'task is overdue', 'tasks are overdue', 'team');
    act(openMandatory.length, 'mandatory requirement is not approved', 'mandatory requirements are not approved', 'matrix');
    act(bid.checklist.filter(function (c) { return !c.done; }).length, 'checklist step is open', 'checklist steps are open', 'submission');

    return {
      score: score, cap: cap, parts: parts, daysLeft: daysLeft, openMandatory: openMandatory.length, mandatory: mandatory.length, actions: actions,
      label: score >= 90 ? 'Ready to submit' : score >= 70 ? 'Nearly ready' : score >= 40 ? 'In progress' : 'Early stage'
    };
  }

  function bidAdvice(bid, today) {
    var needed = bid.requirements.filter(function (r) { return r.needsEvidence && r.priority === 'Mandatory'; });
    var found = needed.filter(function (r) { return bid.items[r.id].evidenceId; });
    var coverage = needed.length ? found.length / needed.length : 1;
    var mandatory = bid.requirements.filter(function (r) { return r.priority === 'Mandatory'; }).length;
    var daysNeeded = Math.ceil(mandatory * 0.4) + 3;
    var daysLeft = bid.facts.deadline ? daysBetween(today, bid.facts.deadline) : null;
    var reasons = [found.length + ' of ' + needed.length + ' mandatory claims have matching evidence.'];
    if (daysLeft === null) reasons.push('The deadline is unknown, so the time left was not judged.');
    else if (daysLeft < 0) reasons.push('The deadline has passed.');
    else reasons.push(daysLeft + ' days left, about ' + daysNeeded + ' needed for ' + mandatory + ' mandatory requirements.');
    var result = 'Go with conditions';
    if (!bid.requirements.length) { result = 'Not enough information'; reasons = ['No requirements were found in the document.']; }
    else if ((daysLeft !== null && daysLeft < daysNeeded / 2) || coverage < 0.35) result = 'No-go';
    else if (daysLeft !== null && daysLeft >= daysNeeded && coverage >= 0.7) result = 'Go';
    return { result: result, reasons: reasons };
  }

  function stageGate(bid, today) {
    var reasons = [], r = readiness(bid, today);
    var mandatory = bid.requirements.filter(function (q) { return q.priority === 'Mandatory'; });
    if (bid.stage === 0 && bid.decision !== 'go') reasons.push('Record a decision to bid on the Overview tab.');
    if (bid.stage === 1) {
      var empty = mandatory.filter(function (q) { return !bid.items[q.id].response.trim(); }).length;
      if (empty) reasons.push(empty + ' mandatory requirement' + (empty === 1 ? ' has' : 's have') + ' no response.');
    }
    if (bid.stage === 2 && r.openMandatory) reasons.push(r.openMandatory + ' mandatory requirement' + (r.openMandatory === 1 ? ' is' : 's are') + ' not approved.');
    if (bid.stage === 3) {
      var open = bid.checklist.filter(function (c) { return !c.done; }).length;
      if (open) reasons.push(open + ' checklist step' + (open === 1 ? ' is' : 's are') + ' open.');
      if (r.openMandatory) reasons.push('Every mandatory requirement must be approved.');
      if (r.score < 90) reasons.push('Readiness is ' + r.score + '. It must reach 90.');
      if (r.daysLeft !== null && r.daysLeft < 0) reasons.push('The deadline has passed.');
      if (!bid.receipt.trim()) reasons.push('Enter the receipt or confirmation number from the buyer.');
    }
    return { ok: bid.stage < 4 && !reasons.length, next: STAGES[bid.stage + 1] || '', reasons: reasons };
  }

  /* ---------- Output ---------- */

  function buildProposal(bid, profile, library) {
    var f = bid.facts, sections = [];
    var top = f.criteria.slice().sort(function (a, b) { return b.weight - a.weight; }).slice(0, 3);
    var name = profile.name || '[Your organisation]';
    sections.push({ title: 'Cover letter', paragraphs: [
      'To: ' + (f.issuer || '[Name of the buyer or funder]'),
      'Subject: ' + f.title + (f.reference ? ' (reference ' + f.reference + ')' : ''),
      name + ' is pleased to submit this response. It answers each requirement in your document and gives the line it comes from, so your evaluators can check every point quickly.',
      'Contact for this response: ' + (profile.contact || '[Name, title and contact details]')
    ] });
    var summary = [profile.summary || '[Describe your organisation in two or three sentences.]'];
    if (top.length) summary.push('Your evaluation gives the most weight to ' + top.map(function (c) { return c.name.toLowerCase() + ' (' + c.weight + ')'; }).join(', ') + '. We have put the most detail there.');
    if (f.duration) summary.push('We have planned the work to fit the stated period of ' + f.duration + '.');
    sections.push({ title: 'Executive summary', paragraphs: summary });
    CATEGORIES.map(function (c) { return c.name; }).forEach(function (cat) {
      var reqs = bid.requirements.filter(function (r) { return r.category === cat; });
      if (!reqs.length) return;
      sections.push({ title: cat, items: reqs.map(function (r) {
        return { id: r.id, line: r.line, requirement: r.text, response: bid.items[r.id].response.trim() || '[No response written yet]' };
      }) });
    });
    var used = {};
    bid.requirements.forEach(function (r) { var e = bid.items[r.id].evidenceId; if (e) (used[e] = used[e] || []).push(r.id); });
    var annex = (library || []).filter(function (e) { return used[e.id]; }).map(function (e) { return e.title + ': supports ' + used[e.id].join(', ') + '.'; });
    if (annex.length) sections.push({ title: 'Evidence annex', paragraphs: annex });
    return { title: f.title, organisation: name, sections: sections };
  }

  function csvCell(v) {
    var s = String(v === undefined || v === null ? '' : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function matrixCsv(bid, team, library) {
    var rows = [['ID', 'Source line', 'Section', 'Requirement', 'Priority', 'Category', 'Status', 'Owner', 'Due', 'Evidence', 'Response']];
    bid.requirements.forEach(function (r) {
      var i = bid.items[r.id], o = findById(team, i.owner), e = findById(library, i.evidenceId);
      rows.push([r.id, r.line, r.section, (r.lead ? r.lead + ' ' : '') + r.text, r.priority, r.category, i.status, o ? o.name : '', i.due, e ? e.title : '', i.response]);
    });
    return rows.map(function (row) { return row.map(csvCell).join(','); }).join('\r\n');
  }

  var api = {
    STATUSES: STATUSES, STAGES: STAGES, CATEGORY_NAMES: CATEGORIES.map(function (c) { return c.name; }),
    addDays: addDays, daysBetween: daysBetween, formatDate: formatDate, fillDates: fillDates, findDates: findDates, toISO: toISO,
    findMoney: findMoney, formatMoney: formatMoney, toLines: toLines, wordCount: wordCount, analyze: analyze, matchEvidence: matchEvidence,
    toCommitment: toCommitment, draftResponse: draftResponse, checkResponse: checkResponse, createBid: createBid, draftAll: draftAll,
    assignAll: assignAll, readiness: readiness, bidAdvice: bidAdvice, stageGate: stageGate, buildProposal: buildProposal, matrixCsv: matrixCsv, findById: findById
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof self !== 'undefined' ? self : this);
~~~~
===== END FILE: js/engine.js =====

===== BEGIN FILE: js/samples.js =====
~~~~
/* Sample documents and a sample workspace. Every organisation and person here is invented. */
(function (root) {
  'use strict';

  var RFP = [
    'REQUEST FOR PROPOSALS',
    'Title: Online Building Permit Portal',
    'Issued by: City of Larkmoor (sample)',
    'Reference: RFP-2041-LM',
    '',
    '1. BACKGROUND',
    'The City receives about 9,000 permit applications a year, most of them on paper.',
    'The City intends to replace this process with an online portal for residents and builders.',
    'The estimated budget for this contract is USD 480,000.',
    'The contract period is 18 months.',
    '',
    '2. SUBMISSION INSTRUCTIONS',
    'Proposals must be submitted through the City procurement portal no later than {{+45}} at 17:00 local time.',
    'Questions must be sent in writing by {{+14}}.',
    'Proposals must not exceed 40 pages, excluding annexes.',
    'Late proposals will be rejected.',
    'Proposals must remain valid for 120 days.',
    '',
    '3. ELIGIBILITY AND EXPERIENCE',
    'Proposers must be registered legal entities with a valid tax certificate.',
    'Proposers must have at least five years of experience in public sector software projects.',
    'Proposers must provide three references for similar projects completed in the last six years.',
    'The project manager must hold a recognised project management certification.',
    'Local subcontractors are encouraged but not required.',
    '',
    '4. TECHNICAL REQUIREMENTS',
    'The system must:',
    '- allow residents to apply, pay and track a permit online',
    '- integrate with the existing land records system through an API',
    '- send status updates by email and SMS',
    '- keep an uptime of 99.5 percent each month',
    'The portal must meet WCAG 2.1 AA accessibility standards.',
    'The solution should support at least two languages.',
    'Proposers may offer a mobile app as an option.',
    '',
    '5. SECURITY AND PRIVACY',
    'All personal data must be encrypted in transit and at rest.',
    'The supplier must hold ISO 27001 certification or an equivalent.',
    'The supplier must report any data breach to the City within 24 hours.',
    '',
    '6. COMMERCIAL TERMS',
    'The financial proposal must be stated in USD and include all taxes.',
    'The supplier must carry professional liability insurance of at least USD 1,000,000.',
    'The supplier shall submit a monthly progress report.',
    'The City may request a product demonstration from shortlisted proposers.',
    '',
    '7. EVALUATION CRITERIA',
    'Technical approach: 40 points',
    'Experience and references: 25 points',
    'Price: 20 points',
    'Security and accessibility: 15 points'
  ].join('\n');

  var GRANT = [
    'CALL FOR GRANT APPLICATIONS',
    'Programme title: Climate Ready Rural Clinics',
    'Funder: Harbourlight Foundation (sample)',
    'Reference: HF-CRC-07',
    '',
    '1. PURPOSE',
    'This grant helps rural clinics keep working during floods, heat and power cuts.',
    'The maximum grant amount is EUR 250,000 for each project.',
    'The project period is 24 months.',
    '',
    '2. WHO CAN APPLY',
    'Applicants must be registered nonprofit organisations or public health bodies.',
    'Applicants must have at least three years of experience in community health or climate projects.',
    'Applicants must provide audited financial statements for the last two years.',
    'Partnerships with local women-led groups are encouraged.',
    '',
    '3. WHAT TO SUBMIT',
    'Applications must include the following:',
    '(a) a project narrative of no more than 15 pages',
    '(b) a detailed budget in EUR',
    '(c) CVs of key staff',
    '(d) a letter of support from the local health authority',
    'Applications must be written in English, French or Spanish.',
    'The deadline for applications is {{+32}} at 23:59 UTC.',
    'Clarification questions should be sent before {{+10}}.',
    '',
    '4. PROJECT REQUIREMENTS',
    'The project must reach at least five clinics.',
    'The project must include a plan to maintain solar equipment after the grant ends.',
    'Applicants must have a safeguarding policy that covers children and vulnerable adults.',
    'Applicants should show how women and people with disabilities will take part in decisions.',
    'Indirect costs may not exceed 10 percent of the budget.',
    '',
    '5. REPORTING',
    'Grantees must send a progress report every six months.',
    'Grantees must track the agreed indicators from a measured baseline.',
    'The Foundation may visit project sites.',
    '',
    '6. ASSESSMENT',
    'Impact on communities: 35%',
    'Quality of the project design: 30%',
    'Capacity of the applicant: 20%',
    'Value for money: 15%'
  ].join('\n');

  var TENDER = [
    'INVITATION TO TENDER',
    'Tender title: Supply and Installation of Solar Water Pumps',
    'Procuring entity: Tamsa River Basin Agency (sample)',
    'Tender No: TRBA/W/118-B',
    '',
    '1. SCOPE',
    'The contract covers the supply, installation and testing of 60 solar water pumps in four districts.',
    'The works must be completed within 10 months of the contract date.',
    'The estimated value is KES 96,000,000.',
    '',
    '2. TENDERER QUALIFICATIONS',
    'Tenderers must hold a valid contractor licence for water works.',
    'Tenderers must have an average annual turnover of at least KES 60,000,000 over the last three years.',
    'Tenderers must demonstrate experience with at least two similar solar installation contracts.',
    'Tenderers must not be debarred by any development bank.',
    '',
    '3. TECHNICAL SPECIFICATION',
    'Each pump must deliver at least 20 cubic metres of water a day.',
    'Solar panels must carry a 10 year performance warranty.',
    'The contractor shall train two local technicians at each site.',
    'The contractor shall keep spare parts in the country for five years.',
    'Remote monitoring of pump performance is preferred.',
    '',
    '4. ENVIRONMENT AND SAFETY',
    'The contractor must prepare an environmental management plan before work starts.',
    'All packaging and old batteries must be recycled or disposed of safely.',
    '',
    '5. TENDER SUBMISSION',
    'Tenders must be received by {{+28}} at 10:00 East Africa Time.',
    'A bid security of KES 1,900,000 must accompany the tender.',
    'Tenders must be signed by an authorised representative.',
    'Electronic tenders will not be accepted.',
    'A site visit will be held on {{+9}}.',
    '',
    '6. EVALUATION',
    'Technical compliance: 60 marks',
    'Price: 30 marks',
    'Local training plan: 10 marks'
  ].join('\n');

  var WORKSPACE = {
    profile: {
      name: 'Meadowbridge Digital and Energy (sample)',
      contact: 'Amina Rahman, Bid manager',
      summary: 'Meadowbridge designs public service software and small solar systems for cities, clinics and water agencies. Our 64 staff work from three offices and have delivered projects in nine countries.'
    },
    team: [
      { id: 'T-1', name: 'Amina Rahman', role: 'Bid manager', covers: ['Submission', 'Eligibility', 'Reporting'] },
      { id: 'T-2', name: 'Tomas Reyes', role: 'Technical lead', covers: ['Technical', 'Security and privacy'] },
      { id: 'T-3', name: 'Grace Okafor', role: 'Finance and legal', covers: ['Financial', 'Legal'] },
      { id: 'T-4', name: 'Lena Fischer', role: 'Programme lead', covers: ['Experience', 'Staffing', 'Sustainability and inclusion'] }
    ],
    evidence: [
      { id: 'E-1', title: 'Registration and tax certificate', category: 'Eligibility', tags: 'registered legal entity tax certificate registration organisation', text: 'Our certificate of registration and current tax clearance certificate are attached.' },
      { id: 'E-2', title: 'Public sector software record', category: 'Experience', tags: 'public sector software projects experience years', text: 'We have delivered public sector software since 2015, including permit, licensing and payment services.' },
      { id: 'E-3', title: 'Client reference letters', category: 'Experience', tags: 'references similar projects completed', text: 'Signed letters from three public clients describe the scope, value and completion date of each project.' },
      { id: 'E-4', title: 'ISO 27001 certificate', category: 'Security and privacy', tags: 'iso 27001 security certification supplier', text: 'Our ISO 27001 certificate covers software development, hosting and support, and is audited every year.' },
      { id: 'E-5', title: 'Project manager CV', category: 'Staffing', tags: 'project manager management certification cvs staff', text: 'The proposed project manager is PMP certified and has led six public projects. The full CV is attached.' },
      { id: 'E-6', title: 'Audited accounts', category: 'Financial', tags: 'audited financial statements annual turnover', text: 'Independently audited accounts for the last three financial years are attached.' },
      { id: 'E-7', title: 'Solar installation record', category: 'Experience', tags: 'solar installation contracts experience climate health', text: 'We completed solar power projects at 22 rural clinics and 35 water points between 2019 and 2025.' },
      { id: 'E-8', title: 'Safeguarding policy', category: 'Sustainability and inclusion', tags: 'safeguarding policy children vulnerable adults', text: 'Our safeguarding policy covers children and vulnerable adults, and all field staff are trained in it every year.' }
    ]
  };

  var api = {
    documents: [
      { id: 'rfp', type: 'RFP', name: 'Online Building Permit Portal', note: 'City government, USD', text: RFP },
      { id: 'grant', type: 'Grant', name: 'Climate Ready Rural Clinics', note: 'International foundation, EUR', text: GRANT },
      { id: 'tender', type: 'Tender', name: 'Solar Water Pumps', note: 'River basin agency, KES', text: TENDER }
    ],
    workspace: WORKSPACE
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Samples = api;
})(typeof self !== 'undefined' ? self : this);
~~~~
===== END FILE: js/samples.js =====

===== BEGIN FILE: js/files.js =====
~~~~
/* Reading uploads and saving downloads. */
(function (root) {
  'use strict';

  var MAX_BYTES = 5 * 1024 * 1024;

  function decodeEntities(s) {
    return s.replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(Number(d)); })
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  }

  function documentXmlToText(xml) {
    return decodeEntities(xml
      .replace(/<w:p[ >][^]*?<\/w:p>/g, function (p) {
        var bullet = /<w:numPr>/.test(p) ? '- ' : '';
        return bullet + p.replace(/<w:tab\/>/g, ' ').replace(/<w:br[^>]*\/>/g, '\n').replace(/<[^>]+>/g, '') + '\n';
      })
      .replace(/<[^>]+>/g, '')).replace(/\n{3,}/g, '\n\n').trim();
  }

  async function inflate(bytes) {
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  /* A .docx file is a zip. This reads the central directory and unpacks word/document.xml only. */
  async function docxToText(buffer) {
    var view = new DataView(buffer), bytes = new Uint8Array(buffer), end = -1;
    for (var i = bytes.length - 22; i >= 0 && i > bytes.length - 65558; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { end = i; break; }
    }
    if (end < 0) throw new Error('This file is not a valid Word document.');
    var count = view.getUint16(end + 10, true), at = view.getUint32(end + 16, true);
    for (var n = 0; n < count; n++) {
      var method = view.getUint16(at + 10, true), size = view.getUint32(at + 20, true);
      var nameLength = view.getUint16(at + 28, true), extra = view.getUint16(at + 30, true), comment = view.getUint16(at + 32, true);
      var local = view.getUint32(at + 42, true);
      var name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
      if (name === 'word/document.xml') {
        var start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
        var data = bytes.subarray(start, start + size);
        return documentXmlToText(new TextDecoder().decode(method === 8 ? await inflate(data) : data));
      }
      at += 46 + nameLength + extra + comment;
    }
    throw new Error('This Word document has no readable text.');
  }

  /* ---------- PDF ---------- */

  /* Keeps what was unpacked before an error, because many PDF files have extra bytes after a stream. */
  async function inflateSafe(bytes) {
    var reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader(), parts = [];
    try {
      for (;;) {
        var step = await reader.read();
        if (step.done) break;
        parts.push(step.value);
      }
    } catch (err) { /* The parts read so far are still good. */ }
    return new Uint8Array(await new Blob(parts).arrayBuffer());
  }

  function latin(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i += 8192) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
    return out;
  }

  function multiply(a, b) {
    return [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3], a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5]];
  }

  function hexToText(hex) {
    var out = '';
    for (var i = 0; i + 3 < hex.length; i += 4) out += String.fromCharCode(parseInt(hex.substr(i, 4), 16));
    return out;
  }

  function parseCMap(text) {
    var map = {}, m, n;
    var chars = /beginbfchar([^]*?)endbfchar/g, ranges = /beginbfrange([^]*?)endbfrange/g;
    while ((m = chars.exec(text))) {
      var pair = /<([0-9a-f]+)>\s*<([0-9a-f\s]*)>/gi;
      while ((n = pair.exec(m[1]))) map[parseInt(n[1], 16)] = hexToText(n[2].replace(/\s/g, ''));
    }
    while ((m = ranges.exec(text))) {
      var row = /<([0-9a-f]+)>\s*<([0-9a-f]+)>\s*(?:<([0-9a-f]+)>|\[([^\]]*)\])/gi;
      while ((n = row.exec(m[1]))) {
        var from = parseInt(n[1], 16), to = Math.min(parseInt(n[2], 16), from + 65535), list = n[4] ? n[4].match(/[0-9a-f]+/gi) || [] : null;
        for (var c = from; c <= to; c++) {
          if (list) map[c] = hexToText(list[c - from] || '');
          else map[c] = hexToText(n[3].slice(0, -4)) + String.fromCharCode(parseInt(n[3].slice(-4), 16) + c - from);
        }
      }
    }
    return map;
  }

  function readString(token) {
    if (token[0] === '<') {
      var hex = token.replace(/[^0-9a-f]/gi, '');
      if (hex.length % 2) hex += '0';
      return hex.replace(/../g, function (h) { return String.fromCharCode(parseInt(h, 16)); });
    }
    return token.slice(1, -1).replace(/\\(\r\n|[0-7]{1,3}|[^])/g, function (_, c) {
      if (/^[0-7]/.test(c)) return String.fromCharCode(parseInt(c, 8) & 255);
      return { n: '\n', r: '\r', t: '\t', b: '', f: '', '\n': '', '\r\n': '' }[c] === undefined ? c : { n: '\n', r: '\r', t: '\t', b: '', f: '', '\n': '', '\r\n': '' }[c];
    });
  }

  /* Reads the text of a PDF. Scanned pages hold pictures, so they have no text to read. */
  async function pdfToText(buffer) {
    var bytes = new Uint8Array(buffer), s = latin(bytes), objects = {}, m;
    if (s.slice(0, 1024).indexOf('%PDF') < 0) throw new Error('This file is not a valid PDF.');
    if (/\/Encrypt\s+\d+\s+\d+\s+R/.test(s)) throw new Error('This PDF is protected. Copy the text and paste it instead.');
    var start = /(\d+)\s+\d+\s+obj\b/g;
    while ((m = start.exec(s))) {
      var from = start.lastIndex, end = s.indexOf('endobj', from), at = s.indexOf('stream', from);
      if (end < 0) end = s.length;
      if (at >= 0 && at < end) {
        var data = at + 6 + (s[at + 6] === '\r' ? 1 : 0) + 1, stop = s.indexOf('endstream', data);
        if (stop < 0) stop = s.length;
        objects[m[1]] = { dict: s.slice(from, at), from: data, to: stop };
        start.lastIndex = stop;
      } else {
        objects[m[1]] = { dict: s.slice(from, end) };
        start.lastIndex = end;
      }
    }

    async function streamOf(o) {
      if (!o || o.from === undefined) return '';
      var part = bytes.subarray(o.from, o.to);
      if (/\/FlateDecode/.test(o.dict)) return latin(await inflateSafe(part));
      return /\/Filter/.test(o.dict) ? '' : latin(part);
    }

    /* Newer files pack small objects together in object streams. */
    for (var key of Object.keys(objects)) {
      if (!/\/Type\s*\/ObjStm/.test(objects[key].dict)) continue;
      var packed = await streamOf(objects[key]), first = Number((objects[key].dict.match(/\/First\s+(\d+)/) || [])[1]);
      var index = (packed.slice(0, first).match(/\d+/g) || []).map(Number);
      for (var i = 0; i < index.length; i += 2) objects[index[i]] = { dict: packed.slice(first + index[i + 1], i + 3 < index.length ? first + index[i + 3] : undefined) };
    }

    /* Returns the value of a key as text and follows one reference. */
    function value(dict, name) {
      var found = new RegExp('/' + name + '(?![A-Za-z0-9])\\s*').exec(dict || '');
      if (!found) return '';
      var rest = dict.slice(found.index + found[0].length), ref = rest.match(/^(\d+)\s+\d+\s+R/);
      if (ref) return (objects[ref[1]] || { dict: '' }).dict.trim();
      var open = rest.slice(0, 2) === '<<' ? '<<' : rest[0] === '[' ? '[' : '';
      if (!open) return rest.split(/[\/>\]\r\n]/)[0].trim();
      for (var i = 0, depth = 0; i < rest.length; i++) {
        if (open === '[') { if (rest[i] === '[') depth++; else if (rest[i] === ']' && !--depth) return rest.slice(0, i + 1); }
        else if (rest.substr(i, 2) === '<<') { depth++; i++; }
        else if (rest.substr(i, 2) === '>>') { i++; if (!--depth) return rest.slice(0, i + 1); }
      }
      return rest;
    }
    function refs(text) { return (text.match(/\d+\s+\d+\s+R/g) || []).map(function (r) { return r.split(/\s/)[0]; }); }

    var pages = [], visited = {};
    function walk(id, inherited) {
      if (visited[id] || !objects[id]) return;
      visited[id] = true;
      var dict = objects[id].dict, resources = value(dict, 'Resources') || inherited;
      if (/\/Kids/.test(dict)) refs(value(dict, 'Kids')).forEach(function (k) { walk(k, resources); });
      else if (/\/Type\s*\/Page(?!s)/.test(dict)) pages.push({ dict: dict, resources: resources });
    }
    Object.keys(objects).forEach(function (id) { var d = objects[id].dict; if (/\/Type\s*\/Pages/.test(d) && !/\/Parent/.test(d)) walk(id, ''); });
    if (!pages.length) Object.keys(objects).forEach(function (id) { walk(id, ''); });

    var cache = {};
    async function fontOf(id) {
      if (cache[id]) return cache[id];
      var dict = (objects[id] || { dict: '' }).dict, font = { wide: /\/Type0/.test(dict), map: null, widths: {}, normal: 500 };
      var unicode = dict.match(/\/ToUnicode\s+(\d+)/);
      if (unicode) font.map = parseCMap(await streamOf(objects[unicode[1]]));
      if (font.wide) {
        var child = refs(value(dict, 'DescendantFonts'))[0], inner = child ? objects[child].dict : value(dict, 'DescendantFonts');
        font.normal = Number(value(inner, 'DW')) || 1000;
        var row = /(\d+)\s*(?:\[([^\]]*)\]|(\d+)\s+([\d.]+))/g, w, table = value(inner, 'W').slice(1);
        while ((w = row.exec(table))) {
          if (w[2] !== undefined) w[2].trim().split(/\s+/).forEach(function (v, n) { font.widths[+w[1] + n] = Number(v); });
          else for (var c = +w[1]; c <= +w[3] && c < 65536; c++) font.widths[c] = Number(w[4]);
        }
      } else {
        var firstChar = Number(value(dict, 'FirstChar')) || 0;
        (value(dict, 'Widths').match(/[\d.]+/g) || []).forEach(function (v, n) { font.widths[firstChar + n] = Number(v); });
      }
      return (cache[id] = font);
    }

    var ansi = new TextDecoder('windows-1252'), out = '';
    for (var page of pages) {
      var fonts = {}, pair, pairs = /\/([^\s\/<>\[\]]+)\s+(\d+)\s+\d+\s+R/g, fontDict = value(page.resources, 'Font');
      while ((pair = pairs.exec(fontDict))) fonts[pair[1]] = await fontOf(pair[2]);
      var contents = page.dict.match(/\/Contents\s*(\[[^\]]*\]|\d+\s+\d+\s+R)/), code = '';
      for (var id of contents ? refs(contents[1]) : []) {
        var target = objects[id];
        if (target && target.from === undefined) { for (var sub of refs(target.dict)) code += await streamOf(objects[sub]) + '\n'; }
        else code += await streamOf(target) + '\n';
      }

      var token = /\((?:\\[^]|[^\\()]|\((?:\\[^]|[^\\()])*\))*\)|<[0-9a-fA-F\s]*>|<<|>>|[\[\]]|\/[^\s\/<>\[\]()]*|[^\s\/<>\[\]()]+/g;
      var stack = [], saved = [], ctm = [1, 0, 0, 1, 0, 0], tm = ctm, line = ctm, font = null, size = 1, leading = 0, last = null, t;
      var show = function (raw) {
        var place = multiply(tm, ctm), scale = Math.hypot(place[2], place[3]) * Math.abs(size) || 1, across = Math.hypot(tm[0], tm[1]) || 1;
        var text = '', width = 0, stepSize = font && font.wide ? 2 : 1;
        for (var i = 0; i < raw.length; i += stepSize) {
          var c = stepSize === 2 ? raw.charCodeAt(i) * 256 + (raw.charCodeAt(i + 1) || 0) : raw.charCodeAt(i);
          var mapped = font && font.map && font.map[c];
          text += mapped !== undefined && mapped !== null && mapped !== false ? mapped : stepSize === 1 ? ansi.decode(new Uint8Array([c])) : '';
          width += (font && font.widths[c] !== undefined ? font.widths[c] : font ? font.normal : 500) / 1000 * size;
        }
        if (last) {
          var drop = Math.abs(place[5] - last.y);
          if (drop > scale * 0.5) out += drop > last.size * 1.9 ? '\n\n' : '\n';
          else if (place[4] - last.x > scale * 0.15 && !/\s$/.test(out) && !/^\s/.test(text)) out += ' ';
        }
        out += text;
        tm = multiply([1, 0, 0, 1, width, 0], tm);
        place = multiply(tm, ctm);
        last = { x: place[4], y: place[5], size: scale };
      };
      var move = function (x, y) { line = multiply([1, 0, 0, 1, x, y], line); tm = line; };
      while ((t = token.exec(code))) {
        var v = t[0];
        if (/^[(<\[\]\/>]/.test(v) || /^[-+.\d]/.test(v)) { stack.push(v); continue; }
        var nums = stack.map(Number), n = nums.length;
        if (v === 'q') saved.push(ctm);
        else if (v === 'Q') ctm = saved.pop() || ctm;
        else if (v === 'cm') ctm = multiply(nums.slice(-6), ctm);
        else if (v === 'BT') { tm = line = [1, 0, 0, 1, 0, 0]; }
        else if (v === 'Tf') { font = fonts[String(stack[n - 2]).slice(1)] || null; size = nums[n - 1]; }
        else if (v === 'TL') leading = nums[n - 1];
        else if (v === 'Tm') { line = nums.slice(-6); tm = line; }
        else if (v === 'Td') move(nums[n - 2], nums[n - 1]);
        else if (v === 'TD') { leading = -nums[n - 1]; move(nums[n - 2], nums[n - 1]); }
        else if (v === 'T*') move(0, -leading);
        else if (v === 'Tj') show(readString(stack[n - 1] || '()'));
        else if (v === "'" || v === '"') { move(0, -leading); show(readString(stack[n - 1] || '()')); }
        else if (v === 'TJ') stack.forEach(function (part) {
          if (/^[(<]/.test(part)) show(readString(part));
          else if (/^[-+.\d]/.test(part)) tm = multiply([1, 0, 0, 1, -Number(part) / 1000 * size, 0], tm);
        });
        stack = [];
      }
      out += '\n\n';
    }
    out = out.replace(/\u0000/g, '').replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    if ((out.match(/[A-Za-z]{2,}/g) || []).length < 10) throw new Error('No readable text was found. The PDF may be a scan. Paste the text instead.');
    return out;
  }

  async function readDocument(file) {
    if (file.size > MAX_BYTES) throw new Error('The file is larger than 5 MB. Paste the text instead.');
    if (/\.docx$/i.test(file.name)) return docxToText(await file.arrayBuffer());
    if (/\.(txt|md|text)$/i.test(file.name)) return file.text();
    if (/\.pdf$/i.test(file.name)) return pdfToText(await file.arrayBuffer());
    throw new Error('Use a .pdf, .docx, .txt or .md file, or paste the text.');
  }

  function download(name, content, type) {
    var url = URL.createObjectURL(new Blob([content], { type: type }));
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  var api = { readDocument: readDocument, docxToText: docxToText, pdfToText: pdfToText, download: download };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Files = api;
})(typeof self !== 'undefined' ? self : this);
~~~~
===== END FILE: js/files.js =====

===== BEGIN FILE: js/store.js =====
~~~~
/* Workspace data, kept in this browser. */
(function (root) {
  'use strict';

  var KEY = 'bidready.v1';
  var MAX_SOURCE = 400000;
  var E = typeof module === 'object' && module.exports ? require('./engine.js') : root.Engine;

  function empty() { return { version: 1, me: '', profile: { name: '', contact: '', summary: '' }, team: [], evidence: [], bids: [] }; }

  function text(v, max) { return typeof v === 'string' ? v.slice(0, max || 5000) : ''; }
  function list(v) { return Array.isArray(v) ? v : []; }
  function oneOf(v, options, fallback) { return options.indexOf(v) >= 0 ? v : fallback; }
  function date(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) ? v : ''; }

  /* Imported files are rebuilt field by field, so unknown or broken data never reaches the screen. */
  function clean(data) {
    if (!data || data.version !== 1 || !Array.isArray(data.bids)) throw new Error('This is not a BidReady workspace file.');
    var out = empty(), p = data.profile || {};
    out.profile = { name: text(p.name, 200), contact: text(p.contact, 300), summary: text(p.summary, 2000) };
    out.team = list(data.team).map(function (m) {
      return { id: text(m.id, 20), name: text(m.name, 100), role: text(m.role, 100), covers: list(m.covers).filter(function (c) { return E.CATEGORY_NAMES.indexOf(c) >= 0; }) };
    });
    out.evidence = list(data.evidence).map(function (e) {
      return { id: text(e.id, 20), title: text(e.title, 200), category: oneOf(e.category, E.CATEGORY_NAMES, 'Technical'), tags: text(e.tags, 500), text: text(e.text, 3000) };
    });
    out.bids = data.bids.map(function (b) {
      var bid = E.createBid(text(b.id, 20), text(b.source, MAX_SOURCE), date(b.createdOn) || '2027-01-01', []);
      var f = b.facts || {};
      ['title', 'issuer', 'reference'].forEach(function (k) { bid.facts[k] = text(f[k], 300); });
      bid.facts.type = oneOf(f.type, ['RFP', 'Grant', 'Tender'], bid.facts.type);
      bid.facts.deadline = date(f.deadline) || null;
      bid.requirements.forEach(function (r) {
        var i = (b.items || {})[r.id];
        if (!i) return;
        bid.items[r.id] = {
          status: oneOf(i.status, E.STATUSES, 'open'), response: text(i.response, 20000), evidenceId: text(i.evidenceId, 20), owner: text(i.owner, 20), due: date(i.due),
          comments: list(i.comments).map(function (c) { return { by: text(c.by, 100), on: date(c.on), text: text(c.text, 2000) }; })
        };
      });
      bid.checklist.forEach(function (c) { c.done = list(b.checklist).some(function (x) { return x.id === c.id && x.done === true; }); });
      bid.stage = oneOf(b.stage, [0, 1, 2, 3, 4], 0);
      bid.decision = oneOf(b.decision, ['', 'go', 'no-go'], '');
      bid.receipt = text(b.receipt, 200);
      bid.submittedOn = date(b.submittedOn);
      bid.activity = list(b.activity).map(function (a) { return { by: text(a.by, 100), on: date(a.on), text: text(a.text, 500) }; });
      return bid;
    });
    out.me = out.team.some(function (m) { return m.id === data.me; }) ? data.me : (out.team[0] || { id: '' }).id;
    return out;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? clean(JSON.parse(raw)) : empty();
    } catch (err) {
      return empty();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      return false;
    }
  }

  function nextId(prefix, items) {
    var max = items.reduce(function (a, i) { return Math.max(a, Number(String(i.id).split('-')[1]) || 0); }, 0);
    return prefix + '-' + (max + 1);
  }

  /* Three bids at different stages, built by the same functions a real bid uses. */
  function sample(samples, today) {
    var s = empty(), w = JSON.parse(JSON.stringify(samples.workspace));
    s.profile = w.profile; s.team = w.team; s.evidence = w.evidence; s.me = 'T-1';
    s.bids = samples.documents.map(function (d, i) { return E.createBid('B-' + (i + 1), E.fillDates(d.text, today), today, s.evidence); });
    var rfp = s.bids[0], grant = s.bids[1];
    [rfp, grant].forEach(function (b) {
      b.decision = 'go';
      E.draftAll(b, s.evidence);
      E.assignAll(b, s.team, today);
      b.activity = [
        { by: 'Amina Rahman', on: today, text: 'Assigned every requirement and wrote first drafts' },
        { by: 'Amina Rahman', on: today, text: 'Decided to bid' }
      ];
    });
    rfp.stage = 2;
    grant.stage = 1;
    rfp.requirements.forEach(function (r, i) {
      var blocked = E.checkResponse(r, rfp.items[r.id]).blocked;
      if (!blocked) rfp.items[r.id].status = i % 3 === 2 ? 'review' : 'approved';
    });
    rfp.checklist[0].done = true;
    var open = rfp.requirements.filter(function (r) { return E.checkResponse(r, rfp.items[r.id]).blocked; })[0];
    if (open) rfp.items[open.id].comments.push({ by: 'Grace Okafor', on: today, text: 'I have asked our insurer for the current certificate. Please keep this open until it arrives.' });
    return s;
  }

  var api = { MAX_SOURCE: MAX_SOURCE, empty: empty, clean: clean, load: load, save: save, nextId: nextId, sample: sample };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Store = api;
})(typeof self !== 'undefined' ? self : this);
~~~~
===== END FILE: js/store.js =====

===== BEGIN FILE: js/app.js =====
~~~~
/* Screens and user actions. All rules live in engine.js. */
(function () {
  'use strict';

  var E = window.Engine, S = window.Samples, Store = window.Store, Files = window.Files;
  var state = Store.load();
  var ui = { req: '', filter: 'all', find: '', hero: '', draftText: '' };
  var TABS = [['overview', 'Overview'], ['requirements', 'Requirements'], ['matrix', 'Compliance matrix'], ['proposal', 'Proposal'], ['team', 'Team work'], ['submission', 'Submission']];
  var STATUS_NAMES = { open: 'Not started', draft: 'Draft', review: 'In review', approved: 'Approved' };

  function $(sel) { return document.querySelector(sel); }
  function esc(v) { return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function today() { var d = new Date(); return E.toISO(d.getFullYear(), d.getMonth() + 1, d.getDate()); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many || one + 's'); }
  function route() { return location.hash.replace(/^#\/?/, '').split('/'); }
  function currentBid() { var r = route(); return r[0] === 'bid' ? E.findById(state.bids, r[1]) : null; }
  function me() { var m = E.findById(state.team, state.me); return m ? m.name : 'You'; }
  function log(bid, text) { bid.activity.unshift({ by: me(), on: today(), text: text }); bid.activity = bid.activity.slice(0, 60); }

  var toastTimer;
  function toast(text) {
    var t = $('#toast');
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3500);
  }

  function save() {
    if (!Store.save(state)) toast('This browser could not save the change. Export the workspace to keep it.');
  }

  function icon(name) {
    var paths = {
      check: 'M4 12l5 5L20 6', alert: 'M12 4v10M12 18v2', file: 'M6 3h8l4 4v14H6zM14 3v4h4', arrow: 'M5 12h14M13 6l6 6-6 6',
      down: 'M12 4v12M6 11l6 6 6-6M5 21h14', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13'
    };
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[name] + '"/></svg>';
  }

  function options(list, selected) {
    return list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === selected ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('');
  }
  function teamOptions(selected) { return options([['', 'No owner']].concat(state.team.map(function (m) { return [m.id, m.name]; })), selected); }
  function tag(priority) { return '<span class="tag tag-' + priority.toLowerCase() + '">' + priority + '</span>'; }
  function statusMark(status) { return '<span class="status status-' + status + '">' + (status === 'approved' ? icon('check') : '') + STATUS_NAMES[status] + '</span>'; }
  function daysText(n) {
    if (n === null) return 'No deadline set';
    return n < 0 ? 'Closed ' + plural(-n, 'day') + ' ago' : n === 0 ? 'Due today' : plural(n, 'day') + ' left';
  }
  function meter(value, label) {
    var pct = Math.round(value * 100);
    return '<span class="meter" role="img" aria-label="' + esc(label) + ': ' + pct + ' percent" title="' + esc(label) + ': ' + pct + '%"><span style="width:' + pct + '%"></span></span>';
  }

  /* ---------- Marked-up document ---------- */

  function documentView(source, requirements, selected, action, from, to) {
    var byLine = {};
    requirements.forEach(function (r) {
      for (var n = r.line; n <= r.endLine; n++) (byLine[n] = byLine[n] || []).push(r);
    });
    return '<ol class="doc">' + E.toLines(source).slice(from || 0, to).map(function (l) {
      var found = byLine[l.no], body = esc(l.text) || '&nbsp;';
      if (found) {
        var on = found.some(function (r) { return r.id === selected; });
        /* Several requirements can share a line, so a second click moves to the next one. */
        var index = found.map(function (r) { return r.id; }).indexOf(selected);
        var target = found[(index + 1) % found.length];
        body = '<button type="button" class="hl hl-' + found[0].priority.toLowerCase() + (on ? ' on' : '') + '" data-action="' + action + '" data-id="' + target.id + '"' + (on ? ' aria-current="true"' : '') + '>' + body + '</button>';
      }
      return '<li><span class="no">' + l.no + '</span><span class="tx">' + body + '</span></li>';
    }).join('') + '</ol>';
  }

  /* ---------- Top bar and landing ---------- */

  function topbar() {
    var r = route()[0];
    function link(href, name, keys) { return '<a href="#/' + href + '"' + (keys.indexOf(r) >= 0 ? ' aria-current="page"' : '') + '>' + name + '</a>'; }
    $('#topbar').innerHTML = '<a class="brandlink" href="#/"><img src="favicon.svg" alt="" width="30" height="30"><span class="brand">BidReady</span></a>' +
      '<nav aria-label="Main">' + link('bids', 'Bids', ['bids', 'bid', 'new']) + link('evidence', 'Evidence', ['evidence']) + link('team', 'Organisation', ['team']) + '</nav>' +
      (state.team.length ? '<label class="who">Working as <select data-change="me">' + options(state.team.map(function (m) { return [m.id, m.name]; }), state.me) + '</select></label>' : '<a class="btn" href="#/new">New bid</a>');
  }

  function landing() {
    var text = E.fillDates(S.documents[0].text, today());
    var bid = E.createBid('H', text, today(), S.workspace.evidence);
    var pick = E.findById(bid.requirements, ui.hero) || bid.requirements[10];
    var ev = E.findById(S.workspace.evidence, bid.items[pick.id].evidenceId);
    var counts = ['Mandatory', 'Recommended', 'Optional'].map(function (p) { return [p, bid.requirements.filter(function (r) { return r.priority === p; }).length]; });
    return '<section class="hero"><div class="hero-copy"><h1>Answer <mark>every requirement</mark> in the RFP.</h1>' +
      '<p>Paste an RFP, grant call or tender. BidReady marks each requirement, drafts the reply from your own evidence, shares out the work and shows what still blocks submission.</p>' +
      '<div class="row"><button class="btn btn-main" data-action="open-sample">Open the sample workspace</button><a class="btn" href="#/new">Use my own document</a></div>' +
      (state.bids.length ? '<p class="small"><a href="#/bids">Return to your ' + plural(state.bids.length, 'bid') + '</a></p>' : '') +
      '<aside class="note" aria-live="polite"><h2>Draft for line ' + pick.line + '</h2><p>' + esc(E.draftResponse(pick, ev)) + '</p><p class="small">' + tag(pick.priority) + ' <span class="muted">' + esc(pick.category) + '. ' + (ev ? 'Evidence: ' + esc(ev.title) + '.' : pick.needsEvidence ? 'No evidence found, so the claim stays open.' : 'This is a commitment, so no evidence is needed.') + '</span></p></aside></div>' +
      '<div class="hero-demo"><div class="paper"><div class="paper-head"><strong>Sample RFP, lines 13 to 34</strong><span class="legend">' +
      counts.map(function (c) { return '<span><i class="key key-' + c[0].toLowerCase() + '"></i>' + c[0] + ' ' + c[1] + '</span>'; }).join('') + '</span></div>' +
      documentView(text, bid.requirements, pick.id, 'hero-pick', 12, 34) + '</div>' +
      '<p class="muted hint">Click any marked line to see its draft.</p></div></section>' +
      '<section class="band"><h2>From document to submission</h2><ol class="steps">' + [
        ['Read', 'Deadline, budget, page limit, scoring criteria and every requirement, each with its line number.'],
        ['Decide', 'A bid or no-bid suggestion based on the evidence you hold and the days left.'],
        ['Draft', 'A reply to each requirement. Claims you cannot prove yet stay in brackets until someone confirms them.'],
        ['Share the work', 'Owners, due dates, comments and approvals for each requirement.'],
        ['Submit', 'A readiness score with reasons, a checklist from the document, and a record of the receipt.']
      ].map(function (s) { return '<li><h3>' + s[0] + '</h3><p>' + s[1] + '</p></li>'; }).join('') + '</ol></section>' +
      '<section class="band plain"><h2>What to know before you rely on it</h2><ul class="facts-list">' +
      '<li><strong>Your documents stay in this browser.</strong> Nothing is uploaded. To share a workspace, export it and send the file.</li>' +
      '<li><strong>The reading is rule based.</strong> It looks for wording such as "must", "shall" and "should", so the same document always gives the same result. A person should still read the source.</li>' +
      '<li><strong>It works across countries.</strong> It reads 17 currencies, including lakh and crore, and dates written in several formats. The rules expect documents in English.</li></ul></section>';
  }

  /* ---------- Bids ---------- */

  function bidSummary(list) {
    var active = list.filter(function (b) { return b.stage < 4 && b.decision !== 'no-go'; });
    var next = active.filter(function (b) { return b.facts.deadline && b.facts.deadline >= today(); })[0];
    var open = active.reduce(function (n, b) { return n + E.readiness(b, today()).openMandatory; }, 0);
    var sent = list.filter(function (b) { return b.stage === 4; }).length;
    return '<dl class="summary"><div><dt>Active bids</dt><dd>' + active.length + '</dd></div><div><dt>Next deadline</dt><dd>' + (next ? E.formatDate(next.facts.deadline) : 'None') + '</dd></div><div><dt>Mandatory requirements to approve</dt><dd>' + open + '</dd></div><div><dt>Submitted</dt><dd>' + sent + '</dd></div></dl>';
  }

  function bidsPage() {
    if (!state.bids.length) {
      return '<div class="page"><h1>Bids</h1><div class="empty"><p>No bids yet. Start with a document, or open the sample workspace to look around.</p><div class="row"><a class="btn btn-main" href="#/new">New bid</a><button class="btn" data-action="open-sample">Open the sample workspace</button></div></div></div>';
    }
    var list = state.bids.slice().sort(function (a, b) { return (a.facts.deadline || '9999') < (b.facts.deadline || '9999') ? -1 : 1; });
    return '<div class="page"><div class="page-head"><h1>Bids</h1><a class="btn btn-main" href="#/new">New bid</a></div>' + bidSummary(list) +
      '<div class="scroll"><table class="table"><thead><tr><th>Opportunity</th><th>Type</th><th>Value</th><th>Deadline</th><th>Stage</th><th>Readiness</th><th>Next step</th></tr></thead><tbody>' +
      list.map(function (b) {
        var r = E.readiness(b, today());
        var late = r.daysLeft !== null && r.daysLeft <= 7 && b.stage < 4;
        return '<tr><td><a class="strong" href="#/bid/' + esc(b.id) + '/overview">' + esc(b.facts.title || 'Untitled document') + '</a><br><span class="muted">' + esc(b.facts.issuer || 'Issuer not found') + '</span></td><td>' + b.facts.type + '</td><td class="nowrap">' + E.formatMoney(b.facts.budget) + '</td><td class="nowrap">' + E.formatDate(b.facts.deadline) + '<br><span class="' + (late ? 'danger' : 'muted') + '">' + (b.stage === 4 ? 'Submitted' : daysText(r.daysLeft)) + '</span></td><td>' + (b.decision === 'no-go' ? 'Not bidding' : E.STAGES[b.stage]) + '</td><td class="nowrap"><strong>' + r.score + '</strong> ' + meter(r.score / 100, 'Readiness') + '<br><span class="muted">' + r.label + '</span></td><td>' + (b.stage === 4 || b.decision === 'no-go' ? '<span class="muted">None</span>' : b.stage === 0 && !b.decision ? '<a href="#/bid/' + esc(b.id) + '/overview">Decide whether to bid</a>' : r.actions.length ? '<a href="#/bid/' + esc(b.id) + '/' + r.actions[0].tab + '">' + r.actions[0].text + '</a>' : '<a href="#/bid/' + esc(b.id) + '/submission">Move to submission</a>') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
  }

  function newPage() {
    return '<div class="page narrow"><h1>New bid</h1><p>Paste the full text of the RFP, grant call or tender. You can also choose a .pdf, .docx, .txt or .md file. Scanned PDF pages have no text, so paste those instead.</p>' +
      '<div class="row"><label class="btn file">' + icon('file') + 'Choose a file<input type="file" accept=".pdf,.docx,.txt,.md" data-change="file"></label>' +
      S.documents.map(function (d) { return '<button class="btn" data-action="fill-sample" data-id="' + d.id + '">Sample ' + (d.type === 'RFP' ? 'RFP' : d.type.toLowerCase()) + '</button>'; }).join('') + '</div>' +
      '<label class="field">Document text<textarea id="source" rows="12" data-input="source" placeholder="Paste the document here">' + esc(ui.draftText) + '</textarea></label>' +
      '<div class="row"><button class="btn btn-main" data-action="create-bid">Find the requirements</button><span class="muted" id="source-count">' + plural(E.wordCount(ui.draftText), 'word') + '</span></div></div>';
  }

  function bidPage(bid, tab) {
    var r = E.readiness(bid, today());
    var views = { overview: overviewTab, requirements: requirementsTab, matrix: matrixTab, proposal: proposalTab, team: teamTab, submission: submissionTab };
    if (!views[tab]) tab = 'overview';
    return '<div class="page"><p class="crumb"><a href="#/bids">Bids</a></p><div class="page-head"><div><h1>' + esc(bid.facts.title || 'Untitled document') + '</h1><p class="muted">' + esc([bid.facts.issuer, bid.facts.reference].filter(Boolean).join(', ')) + '</p></div>' +
      '<div class="scorebox"><strong id="score">' + r.score + '</strong><span><span id="score-label">' + r.label + '</span><br><span class="muted">' + (bid.stage === 4 ? 'Submitted' : daysText(r.daysLeft)) + '</span></span></div></div>' +
      '<nav class="tabs" aria-label="Bid sections">' + TABS.map(function (t) { return '<a href="#/bid/' + esc(bid.id) + '/' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') + '</nav>' + views[tab](bid, r) + '</div>';
  }

  function overviewTab(bid, r) {
    var f = bid.facts, advice = E.bidAdvice(bid, today());
    function field(key, label, type) { return '<label class="field">' + label + '<input type="' + (type || 'text') + '" data-change="fact" data-key="' + key + '" value="' + esc(f[key]) + '"></label>'; }
    function mention(line) { return line ? ' <span class="muted">line ' + line + '</span>' : ''; }
    return (bid.warnings.length ? '<div class="alert">' + icon('alert') + '<ul>' + bid.warnings.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="cols"><section class="card"><h2>What to do next</h2>' +
      (r.actions.length ? '<ul class="todo">' + r.actions.map(function (a) { return '<li><a href="#/bid/' + esc(bid.id) + '/' + a.tab + '">' + a.text + icon('arrow') + '</a></li>'; }).join('') + '</ul>' : '<p>Nothing is open. The bid can move to submission.</p>') +
      '<div class="row"><button class="btn btn-main" data-action="draft-all">Write missing drafts</button><button class="btn" data-action="assign-all">Assign open work</button></div></section>' +
      '<section class="card"><h2>Readiness: ' + r.score + ' of 100</h2><table class="plain-table"><tbody>' + r.parts.map(function (p) { return '<tr><th scope="row">' + p.name + '</th><td>' + meter(p.value, p.name) + '</td><td class="num">' + p.points + ' / ' + p.weight + '</td></tr>'; }).join('') + '</tbody></table>' + (r.cap ? '<p class="danger">' + r.cap + '</p>' : '') + '</section>' +
      '<section class="card"><h2>Should we bid?</h2><p class="advice">Suggestion: <strong>' + advice.result + '</strong></p><ul>' + advice.reasons.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="muted">The decision is yours. ' + (bid.decision ? 'Recorded: <strong>' + (bid.decision === 'go' ? 'bidding' : 'not bidding') + '</strong>.' : 'Nothing is recorded yet.') + '</p><div class="row"><button class="btn' + (bid.decision === 'go' ? ' btn-on' : '') + '" data-action="decide" data-id="go">Bid</button><button class="btn' + (bid.decision === 'no-go' ? ' btn-on' : '') + '" data-action="decide" data-id="no-go">Do not bid</button></div></section>' +
      '<section class="card"><h2>Found in the document</h2><dl class="dl"><dt>Budget</dt><dd>' + E.formatMoney(f.budget) + '</dd><dt>Deadline</dt><dd>' + E.formatDate(f.deadline) + mention(f.deadlineLine) + '</dd><dt>Questions due</dt><dd>' + E.formatDate(f.questionsDue) + '</dd><dt>Duration</dt><dd>' + esc(f.duration || 'Not found') + '</dd><dt>Page limit</dt><dd>' + (f.pageLimit ? f.pageLimit + ' pages' : 'Not found') + '</dd><dt>Requirements</dt><dd>' + bid.requirements.length + ', of which ' + r.mandatory + ' mandatory</dd></dl></section>' +
      '<section class="card"><h2>How it will be scored</h2>' + (f.criteria.length ? '<table class="plain-table"><tbody>' + f.criteria.map(function (c) { return '<tr><th scope="row">' + esc(c.name) + '</th><td>' + meter(c.weight / 100, c.name) + '</td><td class="num">' + c.weight + '</td></tr>'; }).join('') + '</tbody></table>' : '<p>No scored criteria were found.</p>') +
      (bid.buyerNotes.length ? '<h3>What the buyer may do</h3><ul>' + bid.buyerNotes.map(function (n) { return '<li>' + esc(n.text) + mention(n.line) + '</li>'; }).join('') + '</ul>' : '') + '</section>' +
      '<section class="card"><h2>Correct the details</h2>' + field('title', 'Title') + field('issuer', 'Buyer or funder') + field('reference', 'Reference') + field('deadline', 'Submission deadline', 'date') + '<button class="btn btn-danger" data-action="delete-bid">' + icon('trash') + 'Delete this bid</button></section></div>';
  }

  function requirementsTab(bid) {
    if (!bid.requirements.length) return '<div class="empty"><p>No requirements were found in this document. Check that the full text was pasted, then create the bid again.</p><a class="btn btn-main" href="#/new">New bid</a></div>';
    var req = E.findById(bid.requirements, ui.req) || bid.requirements[0];
    ui.req = req.id;
    return '<div class="split"><div class="paper"><div class="paper-head"><strong>Source document</strong><span class="legend"><span><i class="key key-mandatory"></i>Mandatory</span><span><i class="key key-recommended"></i>Recommended</span><span><i class="key key-optional"></i>Optional</span></span></div>' + documentView(bid.source, bid.requirements, req.id, 'pick') + '</div><div class="editor card" id="editor">' + editor(bid, req) + '</div></div>';
  }

  function editor(bid, req) {
    var item = bid.items[req.id], index = bid.requirements.indexOf(req);
    var matches = E.matchEvidence(req, state.evidence);
    var matched = {};
    matches.forEach(function (m) { matched[m.id] = true; });
    var evidence = [['', 'No evidence linked']].concat(state.evidence.map(function (e) { return [e.id, e.title + (matched[e.id] ? ' (suggested)' : '')]; }));
    return '<div class="editor-head"><strong>' + req.id + '</strong>' + tag(req.priority) + '<span class="muted">' + esc(req.category) + ', line ' + req.line + '</span><span class="push"><button class="btn btn-small" data-action="step" data-id="-1"' + (index === 0 ? ' disabled' : '') + '>Previous</button> <button class="btn btn-small" data-action="step" data-id="1"' + (index === bid.requirements.length - 1 ? ' disabled' : '') + '>Next</button></span></div>' +
      '<blockquote>' + (req.lead ? '<span class="muted">' + esc(req.lead) + '</span> ' : '') + esc(req.text) + '</blockquote>' +
      '<div class="grid3"><label class="field">Status<select data-change="item" data-key="status" id="item-status">' + options(E.STATUSES.map(function (s) { return [s, STATUS_NAMES[s]]; }), item.status) + '</select></label><label class="field">Owner<select data-change="item" data-key="owner">' + teamOptions(item.owner) + '</select></label><label class="field">Due<input type="date" data-change="item" data-key="due" value="' + esc(item.due) + '"></label></div>' +
      '<label class="field">Evidence<select data-change="item" data-key="evidenceId">' + options(evidence, item.evidenceId) + '</select></label>' +
      '<p class="muted small">Suggestions match on words. Check that the evidence really proves the point.</p>' +
      '<label class="field">Response<textarea rows="7" maxlength="20000" data-input="response">' + esc(item.response) + '</textarea></label>' +
      '<div class="row"><button class="btn" data-action="draft-one">' + (item.response ? 'Rewrite draft' : 'Write draft') + '</button><button class="btn btn-main" data-action="approve">Approve</button></div>' +
      '<div id="checks">' + checks(req, item) + '</div>' +
      '<h3>Comments</h3>' + (item.comments.length ? '<ul class="comments">' + item.comments.map(function (c) { return '<li><strong>' + esc(c.by) + '</strong> <span class="muted">' + E.formatDate(c.on) + '</span><br>' + esc(c.text) + '</li>'; }).join('') + '</ul>' : '<p class="muted">No comments yet.</p>') +
      '<form data-submit="comment" class="inline"><input name="text" aria-label="Comment" placeholder="Add a comment" required maxlength="2000"><button class="btn">Post comment</button></form>';
  }

  function checks(req, item) {
    var c = E.checkResponse(req, item);
    if (!c.issues.length) return '<p class="ok">' + icon('check') + 'No problems found in this response.</p>';
    return '<ul class="issues">' + c.issues.map(function (i) { return '<li class="' + i.level + '">' + icon('alert') + '<span><strong>' + (i.level === 'block' ? 'Blocks approval: ' : 'Check: ') + '</strong>' + esc(i.text) + '</span></li>'; }).join('') + '</ul>';
  }

  function matrixTab(bid) {
    var filters = [['all', 'All'], ['Mandatory', 'Mandatory'], ['gaps', 'Needs work'], ['mine', 'Assigned to ' + me()]];
    var rows = bid.requirements.filter(function (r) {
      var i = bid.items[r.id];
      if (ui.filter === 'Mandatory' && r.priority !== 'Mandatory') return false;
      if (ui.filter === 'gaps' && i.status === 'approved') return false;
      if (ui.filter === 'mine' && i.owner !== state.me) return false;
      return (r.text + ' ' + r.category + ' ' + r.id).toLowerCase().indexOf(ui.find.toLowerCase()) >= 0;
    });
    return '<div class="toolbar"><div class="seg" role="group" aria-label="Filter">' + filters.map(function (f) { return '<button data-action="filter" data-id="' + f[0] + '" aria-pressed="' + (ui.filter === f[0]) + '">' + esc(f[1]) + '</button>'; }).join('') + '</div><input type="search" id="find" data-input="find" aria-label="Search requirements" placeholder="Search requirements" value="' + esc(ui.find) + '"><button class="btn" data-action="export-csv">' + icon('down') + 'Download CSV</button></div>' +
      '<p class="muted">Showing ' + rows.length + ' of ' + bid.requirements.length + ' requirements</p><div class="scroll"><table class="table"><thead><tr><th>ID</th><th>Line</th><th>Requirement</th><th>Priority</th><th>Category</th><th>Evidence</th><th>Owner</th><th>Status</th></tr></thead><tbody>' +
      (rows.map(function (r) {
        var i = bid.items[r.id], ev = E.findById(state.evidence, i.evidenceId), o = E.findById(state.team, i.owner);
        return '<tr><td><button class="link" data-action="open-req" data-id="' + r.id + '">' + r.id + '</button></td><td class="num">' + r.line + '</td><td class="wide">' + (r.lead ? '<span class="muted">' + esc(r.lead) + '</span> ' : '') + esc(r.text) + '</td><td>' + tag(r.priority) + '</td><td>' + r.category + '</td><td>' + (ev ? esc(ev.title) : r.needsEvidence ? '<span class="danger">Missing</span>' : '<span class="muted">Not needed</span>') + '</td><td>' + (o ? esc(o.name) : '<span class="muted">No owner</span>') + '</td><td>' + statusMark(i.status) + '</td></tr>';
      }).join('') || '<tr><td colspan="8">No requirements match this filter.</td></tr>') + '</tbody></table></div>';
  }

  function proposalBody(bid) {
    return E.buildProposal(bid, state.profile, state.evidence).sections.map(function (s) {
      return '<h2>' + esc(s.title) + '</h2>' + (s.paragraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
        (s.items || []).map(function (i) { return '<p class="req-ref"><b>' + i.id + '</b> (line ' + i.line + ') ' + esc(i.requirement) + '</p><p>' + esc(i.response) + '</p>'; }).join('');
    }).join('');
  }

  function proposalTab(bid) {
    var body = proposalBody(bid), words = E.wordCount(body.replace(/<[^>]+>/g, ' ')), pages = Math.max(1, Math.ceil(words / 450)), limit = bid.facts.pageLimit;
    return '<div class="toolbar"><p>' + plural(words, 'word') + ', about ' + plural(pages, 'page') + (limit ? ' of the ' + limit + ' allowed' + (pages > limit ? '. <span class="danger">Over the limit.</span>' : '') : '') + '</p><button class="btn" data-action="export-doc">' + icon('down') + 'Download for Word</button><button class="btn" data-action="print">Print or save as PDF</button></div><article class="sheet"><h1>' + esc(bid.facts.title) + '</h1>' + body + '</article>';
  }

  function teamTab(bid) {
    if (!state.team.length) return '<div class="empty"><p>Add the people working on bids before you share out the work.</p><a class="btn btn-main" href="#/team">Add people</a></div>';
    var groups = state.team.concat([{ id: '', name: 'No owner', role: 'Assign these first' }]);
    return '<div class="toolbar"><p>Work is matched to the areas each person covers.</p><button class="btn btn-main" data-action="assign-all">Assign open work</button></div><div class="cols">' + groups.map(function (m) {
      var own = bid.requirements.filter(function (r) { return m.id ? bid.items[r.id].owner === m.id : !E.findById(state.team, bid.items[r.id].owner); });
      if (!m.id && !own.length) return '';
      var done = own.filter(function (r) { return bid.items[r.id].status === 'approved'; }).length;
      return '<section class="card"><h2>' + esc(m.name) + '</h2><p class="muted">' + esc(m.role) + '. ' + done + ' of ' + own.length + ' approved</p>' + meter(own.length ? done / own.length : 0, 'Approved') + '<ul class="tasks">' + own.map(function (r) {
        var i = bid.items[r.id], late = i.due && i.due < today() && i.status !== 'approved';
        return '<li><button class="link" data-action="open-req" data-id="' + r.id + '">' + r.id + '</button> <span>' + esc(r.text.slice(0, 70)) + (r.text.length > 70 ? '...' : '') + '<br><span class="' + (late ? 'danger' : 'muted') + '">' + (i.due ? (late ? 'Overdue since ' : 'Due ') + E.formatDate(i.due) : 'No due date') + '</span></span>' + statusMark(i.status) + '</li>';
      }).join('') + '</ul></section>';
    }).join('') + '</div>';
  }

  function submissionTab(bid) {
    var gate = E.stageGate(bid, today());
    return '<ol class="stages">' + E.STAGES.map(function (s, i) { return '<li class="' + (i < bid.stage || bid.stage === 4 ? 'past' : i === bid.stage ? 'now' : '') + '"' + (i === bid.stage ? ' aria-current="step"' : '') + '>' + (i < bid.stage || bid.stage === 4 ? icon('check') : '') + s + '</li>'; }).join('') + '</ol><div class="cols"><section class="card">' +
      (bid.stage === 4 ? '<h2>Submitted</h2><p>Sent on ' + E.formatDate(bid.submittedOn) + '. Receipt: <strong>' + esc(bid.receipt) + '</strong></p>' :
        '<h2>Move to ' + gate.next + '</h2>' + (bid.stage === 3 ? '<label class="field">Receipt or confirmation number<input data-change="receipt" value="' + esc(bid.receipt) + '"></label><p class="muted small">BidReady does not send the bid. Submit it on the buyer\'s portal, then record the receipt here.</p>' : '') +
        (gate.reasons.length ? '<p>Still needed:</p><ul class="issues">' + gate.reasons.map(function (x) { return '<li class="block">' + icon('alert') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' : '<p class="ok">' + icon('check') + 'Everything needed for this step is done.</p>') +
        '<div class="row"><button class="btn btn-main" data-action="advance"' + (gate.ok ? '' : ' disabled') + '>' + (bid.stage === 3 ? 'Mark as submitted' : 'Move to ' + gate.next) + '</button>' + (bid.stage > 0 ? '<button class="btn" data-action="back">Back to ' + E.STAGES[bid.stage - 1] + '</button>' : '') + '</div>') + '</section>' +
      '<section class="card"><h2>Submission checklist</h2><ul class="checklist">' + bid.checklist.map(function (c) { return '<li><label><input type="checkbox" data-change="check" data-id="' + esc(c.id) + '"' + (c.done ? ' checked' : '') + (bid.stage === 4 ? ' disabled' : '') + '><span>' + esc(c.text) + (c.line ? ' <span class="muted">line ' + c.line + '</span>' : '') + '</span></label></li>'; }).join('') + '</ul></section>' +
      '<section class="card"><h2>Activity</h2>' + (bid.activity.length ? '<ul class="activity">' + bid.activity.map(function (a) { return '<li><strong>' + esc(a.by) + '</strong> ' + esc(a.text) + ' <span class="muted">' + E.formatDate(a.on) + '</span></li>'; }).join('') + '</ul>' : '<p class="muted">Nothing recorded yet.</p>') + '</section></div>';
  }

  /* ---------- Evidence and organisation ---------- */

  var CATEGORY_OPTIONS = E.CATEGORY_NAMES.map(function (c) { return [c, c]; });

  function usedText(id) {
    var n = 0;
    state.bids.forEach(function (b) { Object.keys(b.items).forEach(function (k) { if (b.items[k].evidenceId === id) n++; }); });
    return n ? 'Used in ' + plural(n, 'requirement') : 'Not used yet';
  }

  function evidencePage() {
    return '<div class="page"><h1>Evidence</h1><p>Certificates, past projects, CVs and policies. BidReady uses these to back up claims in your drafts.</p><div class="side"><section class="card"><h2>Add evidence</h2><form data-submit="evidence"><label class="field">Title<input name="title" required maxlength="200"></label><label class="field">Category<select name="category">' + options(CATEGORY_OPTIONS, 'Experience') + '</select></label><label class="field">Words to match<input name="tags" placeholder="solar installation experience" maxlength="500"></label><label class="field">Sentence to use in drafts<textarea name="text" rows="3" required maxlength="3000"></textarea></label><button class="btn btn-main">Add evidence</button></form></section><div class="cols">' +
      (state.evidence.length ? '' : '<div class="empty"><p>No evidence yet. Add a certificate, a past project or a CV to start.</p></div>') +
      state.evidence.map(function (e) { return '<section class="card"><h2>' + esc(e.title) + '</h2><p class="muted">' + e.category + '. ' + usedText(e.id) + '</p><p>' + esc(e.text) + '</p><button class="btn btn-small" data-action="remove-evidence" data-id="' + esc(e.id) + '">' + icon('trash') + 'Remove</button></section>'; }).join('') + '</div></div></div>';
  }

  function teamPage() {
    var p = state.profile;
    return '<div class="page"><h1>Organisation</h1><div class="cols"><section class="card"><h2>Profile</h2><p class="muted">Used in the cover letter and summary.</p><label class="field">Name<input data-change="profile" data-key="name" value="' + esc(p.name) + '"></label><label class="field">Contact for bids<input data-change="profile" data-key="contact" value="' + esc(p.contact) + '"></label><label class="field">Summary<textarea rows="4" data-change="profile" data-key="summary">' + esc(p.summary) + '</textarea></label></section>' +
      '<section class="card"><h2>People</h2>' + (state.team.length ? '<ul class="people">' + state.team.map(function (m) { return '<li><span><strong>' + esc(m.name) + '</strong>, ' + esc(m.role) + '<br><span class="muted">' + esc(m.covers.join(', ') || 'Covers any area') + '</span></span><button class="btn btn-small" data-action="remove-member" data-id="' + esc(m.id) + '" aria-label="Remove ' + esc(m.name) + '">Remove</button></li>'; }).join('') + '</ul>' : '<p>No people yet.</p>') + '</section>' +
      '<section class="card"><h2>Add a person</h2><form data-submit="member"><label class="field">Name<input name="name" required maxlength="100"></label><label class="field">Role<input name="role" required maxlength="100"></label><fieldset><legend>Areas covered</legend>' + E.CATEGORY_NAMES.map(function (c) { return '<label class="tick"><input type="checkbox" name="covers" value="' + c + '">' + c + '</label>'; }).join('') + '</fieldset><button class="btn btn-main">Add person</button></form></section>' +
      '<section class="card"><h2>Share or back up</h2><p>The workspace lives in this browser. Export it to back it up or to send it to a colleague. Importing replaces what is here.</p><div class="row"><button class="btn" data-action="export-workspace">' + icon('down') + 'Export workspace</button><label class="btn file">Import workspace<input type="file" accept=".json" data-change="import"></label></div><button class="btn btn-danger" data-action="clear">' + icon('trash') + 'Clear everything</button></section></div></div>';
  }

  /* ---------- Rendering ---------- */

  function render() {
    var r = route(), html;
    if (r[0] === '' || r[0] === undefined) html = landing();
    else if (r[0] === 'bids') html = bidsPage();
    else if (r[0] === 'new') html = newPage();
    else if (r[0] === 'evidence') html = evidencePage();
    else if (r[0] === 'team') html = teamPage();
    else if (currentBid()) html = bidPage(currentBid(), r[2]);
    else html = '<div class="page"><h1>Page not found</h1><p>This bid may have been deleted.</p><a class="btn btn-main" href="#/bids">Go to bids</a></div>';
    topbar();
    $('#main').innerHTML = html;
    document.title = (currentBid() ? currentBid().facts.title : { bids: 'Bids', new: 'New bid', evidence: 'Evidence', team: 'Organisation' }[r[0]] || 'RFP, grant and tender responses') + ' | BidReady';
  }

  function commit(message) { save(); render(); if (message) toast(message); }

  function refreshScore(bid) {
    var r = E.readiness(bid, today());
    $('#score').textContent = r.score;
    $('#score-label').textContent = r.label;
  }

  /* Re-draws the editor and marks without losing the reader's place in the document. */
  function keepScroll(fn) {
    var doc = $('.split .doc'), top = doc ? doc.scrollTop : 0;
    fn();
    doc = $('.split .doc');
    if (doc) doc.scrollTop = top;
  }

  function selectReq(id) {
    ui.req = id;
    keepScroll(render);
    var on = $('.split .hl.on'), doc = $('.split .doc');
    if (on && doc) {
      var a = on.getBoundingClientRect(), b = doc.getBoundingClientRect();
      if (a.top < b.top || a.bottom > b.bottom) doc.scrollTop += a.top - b.top - 80;
    }
  }

  function fileName(bid, end) { return (bid.facts.title || 'bid').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) + end; }

  var actions = {
    'open-sample': function () {
      if (state.bids.length && !confirm('Replace the current workspace with the sample?')) return;
      state = Store.sample(S, today());
      save();
      toast('Sample workspace opened. All names in it are invented.');
      location.hash = '#/bids';
    },
    'hero-pick': function (id) { ui.hero = id; render(); var on = $('.hero .hl.on'); if (on) on.focus({ preventScroll: true }); },
    'fill-sample': function (id) { ui.draftText = E.fillDates(E.findById(S.documents, id).text, today()); render(); },
    'create-bid': function () {
      if (E.wordCount(ui.draftText) < 10) { toast('Paste the document text first.'); return; }
      if (ui.draftText.length > Store.MAX_SOURCE) { toast('The text is longer than ' + Store.MAX_SOURCE + ' characters. Leave out long annexes and try again.'); return; }
      var bid = E.createBid(Store.nextId('B', state.bids), ui.draftText, today(), state.evidence);
      log(bid, 'Added the document');
      state.bids.push(bid);
      ui.draftText = ''; ui.req = '';
      save();
      toast('Found ' + plural(bid.requirements.length, 'requirement') + '.');
      location.hash = '#/bid/' + bid.id + '/overview';
    },
    'draft-all': function (_, bid) {
      var n = E.draftAll(bid, state.evidence);
      if (n) log(bid, 'Wrote ' + plural(n, 'draft'));
      commit(n ? 'Wrote ' + plural(n, 'draft') + '. Review each one before approval.' : 'Every requirement already has a response.');
    },
    'assign-all': function (_, bid) {
      if (!state.team.length) { toast('Add people on the Organisation page first.'); return; }
      var n = E.assignAll(bid, state.team, today());
      if (n) log(bid, 'Assigned ' + plural(n, 'requirement'));
      commit(n ? 'Assigned ' + plural(n, 'requirement') + '.' : 'Every requirement already has an owner.');
    },
    decide: function (id, bid) { bid.decision = id; log(bid, id === 'go' ? 'Decided to bid' : 'Decided not to bid'); commit('Decision recorded.'); },
    'delete-bid': function (_, bid) {
      if (!confirm('Delete this bid and all its responses? This cannot be undone.')) return;
      state.bids.splice(state.bids.indexOf(bid), 1);
      save(); toast('Bid deleted.'); location.hash = '#/bids';
    },
    pick: function (id) { selectReq(id); },
    step: function (id, bid) { selectReq(bid.requirements[bid.requirements.indexOf(E.findById(bid.requirements, ui.req)) + Number(id)].id); },
    'open-req': function (id, bid) { ui.req = id; location.hash = '#/bid/' + bid.id + '/requirements'; },
    'draft-one': function (_, bid) {
      var req = E.findById(bid.requirements, ui.req), item = bid.items[req.id];
      if (item.response && !confirm('Replace the current response with a new draft?')) return;
      item.response = E.draftResponse(req, E.findById(state.evidence, item.evidenceId));
      item.status = 'draft';
      log(bid, 'Drafted ' + req.id);
      save(); keepScroll(render); toast('Draft written for ' + req.id + '.');
    },
    approve: function (_, bid) { setStatus(bid, 'approved'); },
    filter: function (id) { ui.filter = id; render(); },
    'export-csv': function (_, bid) { Files.download(fileName(bid, '-matrix.csv'), '\ufeff' + E.matrixCsv(bid, state.team, state.evidence), 'text/csv'); toast('Matrix downloaded.'); },
    'export-doc': function (_, bid) {
      Files.download(fileName(bid, '-proposal.doc'), '\ufeff<html><head><meta charset="utf-8"><title>' + esc(bid.facts.title) + '</title><style>body{font:12pt "Times New Roman",serif}h1{font-size:22pt}h2{font-size:15pt}.req-ref{color:#444;font-size:10.5pt}</style></head><body><h1>' + esc(bid.facts.title) + '</h1>' + proposalBody(bid) + '</body></html>', 'application/msword');
      toast('Proposal downloaded.');
    },
    print: function () { window.print(); },
    advance: function (_, bid) {
      if (!E.stageGate(bid, today()).ok) return;
      bid.stage++;
      if (bid.stage === 4) bid.submittedOn = today();
      log(bid, bid.stage === 4 ? 'Marked the bid as submitted' : 'Moved the bid to ' + E.STAGES[bid.stage]);
      commit(bid.stage === 4 ? 'Marked as submitted.' : 'Moved to ' + E.STAGES[bid.stage] + '.');
    },
    back: function (_, bid) { bid.stage--; log(bid, 'Moved the bid back to ' + E.STAGES[bid.stage]); commit('Moved back to ' + E.STAGES[bid.stage] + '.'); },
    'remove-evidence': function (id) {
      if (!confirm('Remove this evidence? Requirements that use it will show a gap.')) return;
      state.evidence = state.evidence.filter(function (e) { return e.id !== id; });
      state.bids.forEach(function (b) { Object.keys(b.items).forEach(function (k) { if (b.items[k].evidenceId === id) b.items[k].evidenceId = ''; }); });
      commit('Evidence removed.');
    },
    'remove-member': function (id) {
      if (!confirm('Remove this person? Their work will have no owner.')) return;
      state.team = state.team.filter(function (m) { return m.id !== id; });
      state.bids.forEach(function (b) { Object.keys(b.items).forEach(function (k) { if (b.items[k].owner === id) b.items[k].owner = ''; }); });
      if (state.me === id) state.me = state.team.length ? state.team[0].id : '';
      commit('Person removed.');
    },
    'export-workspace': function () { Files.download('bidready-workspace.json', JSON.stringify(state, null, 2), 'application/json'); toast('Workspace exported.'); },
    clear: function () {
      if (!confirm('Delete every bid, person and piece of evidence in this browser? This cannot be undone.')) return;
      state = Store.empty(); commit('Workspace cleared.');
    }
  };

  function setStatus(bid, status) {
    var req = E.findById(bid.requirements, ui.req), item = bid.items[req.id];
    if (status === 'approved' && E.checkResponse(req, item).blocked) {
      toast('Fix the blocking problem before approving ' + req.id + '.');
    } else if (item.status !== status) {
      item.status = status;
      log(bid, 'Set ' + req.id + ' to ' + STATUS_NAMES[status].toLowerCase());
      toast(req.id + ' is now ' + STATUS_NAMES[status].toLowerCase() + '.');
    }
    save(); keepScroll(render);
  }

  var inputs = {
    source: function (el) { ui.draftText = el.value; $('#source-count').textContent = plural(E.wordCount(el.value), 'word'); },
    find: function (el) { ui.find = el.value; var at = el.selectionStart; render(); var f = $('#find'); f.focus(); f.setSelectionRange(at, at); },
    response: function (el, bid) {
      var req = E.findById(bid.requirements, ui.req), item = bid.items[req.id];
      item.response = el.value;
      /* An edited response has to be approved again. */
      if (item.status === 'approved' || item.status === 'open') { item.status = 'draft'; $('#item-status').value = 'draft'; }
      save(); $('#checks').innerHTML = checks(req, item); refreshScore(bid);
    }
  };

  var changes = {
    me: function (el) { state.me = el.value; commit('Working as ' + me() + '.'); },
    file: async function (el) {
      try { ui.draftText = await Files.readDocument(el.files[0]); render(); toast('File read. Check the text, then find the requirements.'); }
      catch (err) { toast(err.message); }
      el.value = '';
    },
    import: async function (el) {
      try {
        var next = Store.clean(JSON.parse(await el.files[0].text()));
        if (state.bids.length && !confirm('Replace the current workspace with this file?')) { el.value = ''; return; }
        state = next; commit('Workspace imported.');
      } catch (err) { toast(err instanceof SyntaxError ? 'This file is not valid JSON.' : err.message); }
      el.value = '';
    },
    fact: function (el, bid) {
      var key = el.dataset.key;
      bid.facts[key] = el.value.trim() || (key === 'deadline' ? null : '');
      if (key === 'deadline') { bid.facts.deadlineLine = null; bid.warnings = bid.warnings.filter(function (w) { return !/deadline/i.test(w); }); }
      log(bid, 'Changed the ' + key); commit('Saved.');
    },
    item: function (el, bid) {
      if (el.dataset.key === 'status') { setStatus(bid, el.value); return; }
      bid.items[ui.req][el.dataset.key] = el.value;
      save(); keepScroll(render);
    },
    receipt: function (el, bid) { bid.receipt = el.value.trim(); commit('Receipt saved.'); },
    check: function (el, bid) { E.findById(bid.checklist, el.dataset.id).done = el.checked; commit(); },
    profile: function (el) { state.profile[el.dataset.key] = el.value.trim(); save(); toast('Profile saved.'); }
  };

  var forms = {
    comment: function (data, bid) { bid.items[ui.req].comments.push({ by: me(), on: today(), text: data.get('text').trim() }); log(bid, 'Commented on ' + ui.req); save(); keepScroll(render); },
    evidence: function (data) {
      state.evidence.push({ id: Store.nextId('E', state.evidence), title: data.get('title').trim(), category: data.get('category'), tags: data.get('tags').trim(), text: data.get('text').trim() });
      commit('Evidence added.');
    },
    member: function (data) {
      var m = { id: Store.nextId('T', state.team), name: data.get('name').trim(), role: data.get('role').trim(), covers: data.getAll('covers') };
      state.team.push(m);
      if (!state.me) state.me = m.id;
      commit('Person added.');
    }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (el) actions[el.dataset.action](el.dataset.id, currentBid());
    else if (e.target.closest('.skip')) { e.preventDefault(); $('#main').focus(); }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset.input; if (k) inputs[k](e.target, currentBid()); });
  document.addEventListener('change', function (e) { var k = e.target.dataset.change; if (k) changes[k](e.target, currentBid()); });
  document.addEventListener('submit', function (e) {
    var k = e.target.dataset.submit;
    if (!k) return;
    e.preventDefault();
    forms[k](new FormData(e.target), currentBid());
  });
  window.addEventListener('hashchange', function () {
    render();
    window.scrollTo(0, 0);
    $('#main').focus({ preventScroll: true });
  });
  /* Another tab may have changed the same workspace. */
  window.addEventListener('storage', function (e) { if (e.key === 'bidready.v1') { state = Store.load(); render(); } });

  render();
})();
~~~~
===== END FILE: js/app.js =====

===== BEGIN FILE: tests/engine.test.js =====
~~~~
const test = require('node:test');
const assert = require('node:assert');
const zlib = require('node:zlib');
const E = require('../js/engine.js');
const S = require('../js/samples.js');
const Store = require('../js/store.js');
const Files = require('../js/files.js');

const TODAY = '2027-01-04';
const LIB = S.workspace.evidence;
const bid = (i) => E.createBid('B-1', E.fillDates(S.documents[i].text, TODAY), TODAY, LIB);
const reqs = (text) => E.analyze(text).requirements;

test('reads the facts of each sample', () => {
  const [rfp, grant, tender] = [0, 1, 2].map((i) => bid(i).facts);
  assert.deepEqual([rfp.type, rfp.deadline, E.formatMoney(rfp.budget), rfp.pageLimit], ['RFP', '2027-02-18', 'USD 480,000', 40]);
  assert.deepEqual([grant.type, grant.deadline, E.formatMoney(grant.budget), grant.duration], ['Grant', '2027-02-05', 'EUR 250,000', '24 months']);
  assert.deepEqual([tender.type, tender.deadline, E.formatMoney(tender.budget), tender.reference], ['Tender', '2027-02-01', 'KES 96,000,000', 'TRBA/W/118-B']);
});

test('finds the expected number of requirements', () => {
  assert.deepEqual([0, 1, 2].map((i) => bid(i).requirements.length), [22, 17, 16]);
});

test('every requirement points to a line that holds its text', () => {
  for (const i of [0, 1, 2]) {
    const b = bid(i), lines = E.toLines(b.source);
    for (const r of b.requirements) assert.ok(lines[r.line - 1].text.includes(r.text.slice(0, 20)), r.id);
  }
});

test('separates mandatory, recommended, optional and buyer duties', () => {
  assert.equal(reqs('Bidders must sign the form.')[0].priority, 'Mandatory');
  assert.equal(reqs('Bidders should visit the site.')[0].priority, 'Recommended');
  assert.equal(reqs('Bidders may offer extra options.')[0].priority, 'Optional');
  assert.equal(reqs('Bidders are not required to attend the meeting.')[0].priority, 'Optional');
  const a = E.analyze('The City shall reply within ten days. The City must be named in the policy.');
  assert.equal(a.buyerNotes.length, 1);
  assert.equal(a.requirements.length, 1);
});

test('joins wrapped lines and keeps list items with their lead', () => {
  const wrapped = reqs('The contractor must deliver the equipment to\nall four sites.');
  assert.equal(wrapped[0].text, 'The contractor must deliver the equipment to all four sites.');
  assert.equal(wrapped[0].endLine, 2);
  const listed = reqs('Bids must include:\n- a price list\n- two references');
  assert.equal(listed.length, 2);
  assert.equal(listed[1].lead, 'Bids must include:');
});

test('reads dates and money in several formats', () => {
  for (const t of ['2027-03-09', '9 March 2027', '9th of March 2027', 'March 9, 2027']) assert.equal(E.findDates(t)[0].iso, '2027-03-09', t);
  assert.equal(E.findDates('09/03/2027')[0].ambiguous, true);
  assert.equal(E.findDates('25/03/2027')[0].ambiguous, false);
  assert.equal(E.findDates('31 February 2027').length, 0);
  assert.equal(E.findMoney('\u20ac1.5 million')[0].amount, 1500000);
  assert.equal(E.findMoney('BDT 20 lakh')[0].amount, 2000000);
});

test('never states an unproven claim as fact', () => {
  const r = reqs('Bidders must hold a diving licence.')[0];
  const draft = E.draftResponse(r, null);
  assert.match(draft, /^\[Confirm: /);
  assert.equal(E.checkResponse(r, { response: draft, evidenceId: '' }).blocked, true);
});

test('turns requirements into commitments', () => {
  assert.equal(E.toCommitment(reqs('Applicants must submit their accounts.')[0]), 'We will submit our accounts.');
  assert.equal(E.toCommitment(reqs('Proposals must not exceed 10 pages.')[0]), 'Our proposal will not exceed 10 pages.');
});

test('a full run reaches submission only through the gates', () => {
  const b = bid(0), team = S.workspace.team;
  assert.equal(E.stageGate(b, TODAY).ok, false);
  b.decision = 'go';
  assert.equal(E.stageGate(b, TODAY).ok, true);
  b.stage = 1;
  assert.equal(E.stageGate(b, TODAY).ok, false);
  E.draftAll(b, LIB);
  E.assignAll(b, team, TODAY);
  assert.equal(E.stageGate(b, TODAY).ok, true);
  b.stage = 2;
  assert.equal(E.stageGate(b, TODAY).ok, false);
  for (const r of b.requirements) {
    const i = b.items[r.id];
    i.response = i.response.replace(/[[\]]/g, '');
    i.evidenceId = i.evidenceId || 'E-1';
    i.status = 'approved';
  }
  assert.equal(E.stageGate(b, TODAY).ok, true);
  b.stage = 3;
  b.checklist.forEach((c) => { c.done = true; });
  assert.equal(E.stageGate(b, TODAY).ok, false);
  b.receipt = 'LM-5521';
  assert.equal(E.stageGate(b, TODAY).ok, true);
  assert.ok(E.readiness(b, TODAY).score >= 90);
});

test('assigned work is due before a date stated in the requirement', () => {
  const b = bid(0);
  E.assignAll(b, S.workspace.team, TODAY);
  assert.equal(b.items['R-002'].due, '2027-01-18');
  assert.ok(b.requirements.every((r) => b.items[r.id].owner));
});

test('handles a cover page without labels, clause numbers and possessives', () => {
  const a = E.analyze('Department of Works\nRequest for Proposal (RFP) No. DW-2027-0015\nFleet Tracking Services\n\nSECTION A - GENERAL\nA.2 Offerors shall submit two copies.\nA.3 The contractor\'s staff must wear badges on site.');
  assert.deepEqual([a.facts.issuer, a.facts.title, a.facts.reference], ['Department of Works', 'Fleet Tracking Services', 'DW-2027-0015']);
  assert.equal(a.requirements[0].text, 'Offerors shall submit two copies.');
  assert.equal(E.toCommitment(a.requirements[0]), 'We will submit two copies.');
  assert.equal(E.toCommitment(a.requirements[1]), 'Our staff will wear badges on site.');
});

test('one open mandatory item holds the score at 89', () => {
  const b = bid(0);
  for (const r of b.requirements) Object.assign(b.items[r.id], { response: 'We will comply: ' + r.text, evidenceId: 'E-1', owner: 'T-1', status: 'approved' });
  b.checklist.forEach((c) => { c.done = true; });
  b.items['R-001'].status = 'review';
  assert.equal(E.readiness(b, TODAY).score, 89);
});

test('spreadsheet export neutralises formulas', () => {
  const b = bid(0);
  b.items['R-001'].response = '=HYPERLINK("x")';
  assert.match(E.matrixCsv(b, [], []), /"'=HYPERLINK\(""x""\)"/);
});

test('a workspace survives export and import, and bad files are refused', () => {
  const s = Store.sample(S, TODAY);
  assert.deepEqual(Store.clean(JSON.parse(JSON.stringify(s))), s);
  assert.throws(() => Store.clean({ hello: 1 }), /not a BidReady workspace/);
});

test('empty text gives a warning, not an error', () => {
  const a = E.analyze('');
  assert.equal(a.requirements.length, 0);
  assert.ok(a.warnings.length > 0);
  assert.equal(E.bidAdvice(E.createBid('B-9', '', TODAY, []), TODAY).result, 'Not enough information');
});

test('reads the text of a Word file', async () => {
  const xml = '<w:document><w:body><w:p><w:r><w:t>Bidders must sign &amp; date.</w:t></w:r></w:p><w:p ><w:pPr><w:numPr></w:numPr></w:pPr><w:r><w:t>Item</w:t></w:r></w:p></w:body></w:document>';
  const name = Buffer.from('word/document.xml'), data = zlib.deflateRawSync(Buffer.from(xml));
  const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(8, 8); local.writeUInt16LE(name.length, 26);
  const central = Buffer.alloc(46); central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(8, 10); central.writeUInt32LE(data.length, 20); central.writeUInt16LE(name.length, 28);
  const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(1, 10); end.writeUInt32LE(30 + name.length + data.length, 16);
  const zip = Buffer.concat([local, name, data, central, name, end]);
  const text = await Files.docxToText(zip.buffer.slice(zip.byteOffset, zip.byteOffset + zip.length));
  assert.equal(text, 'Bidders must sign & date.\n- Item');
});

test('reads the text of a PDF file and refuses one without text', async () => {
  const make = (body) => {
    const packed = zlib.deflateSync(Buffer.from(body));
    return Buffer.concat([Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>\nendobj\n5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n4 0 obj\n<< /Length ' + packed.length + ' /Filter /FlateDecode >>\nstream\n'), packed, Buffer.from('\nendstream\nendobj\ntrailer << /Root 1 0 R >>\n%%EOF')]);
  };
  const read = (b) => Files.pdfToText(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  const text = await read(make('BT /F1 12 Tf 72 700 Td (Bidders must sign \\(and date\\) the form.) Tj 0 -14 Td [(Bidders must) -300 (submit two copies of the offer.)] TJ ET'));
  assert.equal(text, 'Bidders must sign (and date) the form.\nBidders must submit two copies of the offer.');
  await assert.rejects(read(make('q 100 0 0 100 0 0 cm /Im1 Do Q')), /No readable text/);
});
~~~~
===== END FILE: tests/engine.test.js =====

## PART 9. EXPECTED RESULTS

These results were produced by the source above, with today set to 4 January 2027 and the sample organisation loaded. A correct copy gives exactly the same results. Use them to find a copying mistake when a checksum differs and you cannot see why.

### 9.1 Sample RFP: Online Building Permit Portal

- Issuer: City of Larkmoor (sample)
- Reference: RFP-2041-LM
- Type: RFP
- Deadline: 18 February 2027, found on line 13
- Questions due: 18 January 2027
- Budget: USD 480,000
- Duration: 18 months
- Page limit: 40
- Criteria: Technical approach 40, Experience and references 25, Price 20, Security and accessibility 15
- Warnings: none
- Buyer notes: line 8, line 45
- Suggestion: Go. 5 of 6 mandatory claims have matching evidence. 45 days left, about 11 needed for 20 mandatory requirements.
- Readiness after all drafts are written and all work is assigned: 46 (Mandatory requirements 19.4, Other requirements 4, Evidence linked to claims 12.5, Work assigned 10, Submission checklist 0)

**R-001**, line 13, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 26 January 2027. Draft: Our proposal will be submitted through the City procurement portal no later than 18 February 2027 at 17:00 local time.

**R-002**, line 14, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 18 January 2027. Draft: Questions will be sent in writing by 18 January 2027.

**R-003**, line 15, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 26 January 2027. Draft: Our proposal will not exceed 40 pages, excluding annexes.

**R-004**, line 16, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 26 January 2027. Draft: We have noted this condition: late proposals will be rejected.

**R-005**, line 17, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 26 January 2027. Draft: Our proposal will remain valid for 120 days.

**R-006**, line 20, Mandatory, Eligibility, evidence: Registration and tax certificate, owner Amina Rahman, due 26 January 2027. Draft: We are registered legal entities with a valid tax certificate. Our certificate of registration and current tax clearance certificate are attached.

**R-007**, line 21, Mandatory, Experience, evidence: Public sector software record, owner Lena Fischer, due 26 January 2027. Draft: We have at least five years of experience in public sector software projects. We have delivered public sector software since 2015, including permit, licensing and payment services.

**R-008**, line 22, Mandatory, Experience, evidence: Client reference letters, owner Lena Fischer, due 26 January 2027. Draft: We will provide three references for similar projects completed in the last six years. Signed letters from three public clients describe the scope, value and completion date of each project.

**R-009**, line 23, Mandatory, Staffing, evidence: Project manager CV, owner Lena Fischer, due 26 January 2027. Draft: The project manager will hold a recognised project management certification. The proposed project manager is PMP certified and has led six public projects. The full CV is attached.

**R-010**, line 28, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 26 January 2027. Draft: The system will allow residents to apply, pay and track a permit online.

**R-011**, line 29, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 26 January 2027. Draft: The system will integrate with the existing land records system through an API.

**R-012**, line 30, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 26 January 2027. Draft: The system will send status updates by email and SMS.

**R-013**, line 31, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 26 January 2027. Draft: The system will keep an uptime of 99.5 percent each month.

**R-014**, line 32, Mandatory, Sustainability and inclusion, no evidence needed, owner Lena Fischer, due 26 January 2027. Draft: The portal will meet WCAG 2.1 AA accessibility standards.

**R-015**, line 33, Recommended, Technical, no evidence needed, owner Tomas Reyes, due 4 February 2027. Draft: The solution will support at least two languages.

**R-016**, line 34, Optional, Technical, no evidence needed, owner Tomas Reyes, due 4 February 2027. Draft: We will offer a mobile app as an option.

**R-017**, line 37, Mandatory, Security and privacy, no evidence needed, owner Tomas Reyes, due 26 January 2027. Draft: All personal data will be encrypted in transit and at rest.

**R-018**, line 38, Mandatory, Security and privacy, evidence: ISO 27001 certificate, owner Tomas Reyes, due 26 January 2027. Draft: We hold ISO 27001 certification or an equivalent. Our ISO 27001 certificate covers software development, hosting and support, and is audited every year.

**R-019**, line 39, Mandatory, Security and privacy, no evidence needed, owner Tomas Reyes, due 26 January 2027. Draft: We will report any data breach to the City within 24 hours.

**R-020**, line 42, Mandatory, Financial, no evidence needed, owner Grace Okafor, due 26 January 2027. Draft: Our financial proposal will be stated in USD and include all taxes.

**R-021**, line 43, Mandatory, Legal, evidence missing, owner Grace Okafor, due 26 January 2027. Draft: [Confirm: We will carry professional liability insurance of at least USD 1,000,000.] [Add evidence: a document, certificate or past project that proves this.]

**R-022**, line 44, Mandatory, Reporting, no evidence needed, owner Amina Rahman, due 26 January 2027. Draft: We will submit a monthly progress report.

### 9.2 Sample Grant: Climate Ready Rural Clinics

- Issuer: Harbourlight Foundation (sample)
- Reference: HF-CRC-07
- Type: Grant
- Deadline: 5 February 2027, found on line 24
- Questions due: 14 January 2027
- Budget: EUR 250,000
- Duration: 24 months
- Page limit: 15
- Criteria: Impact on communities 35, Quality of the project design 30, Capacity of the applicant 20, Value for money 15
- Warnings: none
- Buyer notes: line 37
- Suggestion: Go. 5 of 5 mandatory claims have matching evidence. 32 days left, about 9 needed for 14 mandatory requirements.
- Readiness after all drafts are written and all work is assigned: 49 (Mandatory requirements 20, Other requirements 4, Evidence linked to claims 15, Work assigned 10, Submission checklist 0)

**R-001**, line 12, Mandatory, Eligibility, evidence: Registration and tax certificate, owner Amina Rahman, due 20 January 2027. Draft: We are registered nonprofit organisations or public health bodies. Our certificate of registration and current tax clearance certificate are attached.

**R-002**, line 13, Mandatory, Sustainability and inclusion, evidence: Solar installation record, owner Lena Fischer, due 20 January 2027. Draft: We have at least three years of experience in community health or climate projects. We completed solar power projects at 22 rural clinics and 35 water points between 2019 and 2025.

**R-003**, line 14, Mandatory, Financial, evidence: Audited accounts, owner Grace Okafor, due 20 January 2027. Draft: We will provide audited financial statements for the last two years. Independently audited accounts for the last three financial years are attached.

**R-004**, line 15, Recommended, Sustainability and inclusion, no evidence needed, owner Lena Fischer, due 26 January 2027. Draft: We have read this requirement and will comply with it: partnerships with local women-led groups are encouraged.

**R-005**, line 19, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 20 January 2027. Draft: Our submission includes the following item: a project narrative of no more than 15 pages.

**R-006**, line 20, Mandatory, Financial, no evidence needed, owner Grace Okafor, due 20 January 2027. Draft: Our submission includes the following item: a detailed budget in EUR.

**R-007**, line 21, Mandatory, Staffing, evidence: Project manager CV, owner Lena Fischer, due 20 January 2027. Draft: Our submission includes the following item: CVs of key staff. The proposed project manager is PMP certified and has led six public projects. The full CV is attached.

**R-008**, line 22, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 20 January 2027. Draft: Our submission includes the following item: a letter of support from the local health authority.

**R-009**, line 23, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 20 January 2027. Draft: Our proposal will be written in English, French or Spanish.

**R-010**, line 25, Recommended, Submission, no evidence needed, owner Amina Rahman, due 14 January 2027. Draft: Clarification questions will be sent before 14 January 2027.

**R-011**, line 28, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 20 January 2027. Draft: The project will reach at least five clinics.

**R-012**, line 29, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 20 January 2027. Draft: The project will include a plan to maintain solar equipment after the grant ends.

**R-013**, line 30, Mandatory, Sustainability and inclusion, evidence: Safeguarding policy, owner Lena Fischer, due 20 January 2027. Draft: We have a safeguarding policy that covers children and vulnerable adults. Our safeguarding policy covers children and vulnerable adults, and all field staff are trained in it every year.

**R-014**, line 31, Recommended, Sustainability and inclusion, no evidence needed, owner Lena Fischer, due 26 January 2027. Draft: We will show how women and people with disabilities will take part in decisions.

**R-015**, line 32, Mandatory, Financial, no evidence needed, owner Grace Okafor, due 20 January 2027. Draft: Indirect costs will not exceed 10 percent of the budget.

**R-016**, line 35, Mandatory, Reporting, no evidence needed, owner Amina Rahman, due 20 January 2027. Draft: We will send a progress report every six months.

**R-017**, line 36, Mandatory, Reporting, no evidence needed, owner Amina Rahman, due 20 January 2027. Draft: We will track the agreed indicators from a measured baseline.

### 9.3 Sample Tender: Solar Water Pumps

- Issuer: Tamsa River Basin Agency (sample)
- Reference: TRBA/W/118-B
- Type: Tender
- Deadline: 1 February 2027, found on line 29
- Questions due: Not found
- Budget: KES 96,000,000
- Duration: 10 months
- Page limit: Not found
- Criteria: Technical compliance 60, Price 30, Local training plan 10
- Warnings: none
- Buyer notes: none
- Suggestion: Go with conditions. 2 of 4 mandatory claims have matching evidence. 28 days left, about 9 needed for 15 mandatory requirements.
- Readiness after all drafts are written and all work is assigned: 40 (Mandatory requirements 18.4, Other requirements 4, Evidence linked to claims 7.5, Work assigned 10, Submission checklist 0)

**R-001**, line 8, Mandatory, Experience, no evidence needed, owner Lena Fischer, due 18 January 2027. Draft: The works will be completed within 10 months of the contract date.

**R-002**, line 12, Mandatory, Eligibility, evidence missing, owner Amina Rahman, due 18 January 2027. Draft: [Confirm: We hold a valid contractor licence for water works.] [Add evidence: a document, certificate or past project that proves this.]

**R-003**, line 13, Mandatory, Financial, evidence: Audited accounts, owner Grace Okafor, due 18 January 2027. Draft: We have an average annual turnover of at least KES 60,000,000 over the last three years. Independently audited accounts for the last three financial years are attached.

**R-004**, line 14, Mandatory, Experience, evidence: Solar installation record, owner Lena Fischer, due 18 January 2027. Draft: We will demonstrate experience with at least two similar solar installation contracts. We completed solar power projects at 22 rural clinics and 35 water points between 2019 and 2025.

**R-005**, line 15, Mandatory, Eligibility, evidence missing, owner Amina Rahman, due 18 January 2027. Draft: [Confirm: We are not debarred by any development bank.] [Add evidence: a document, certificate or past project that proves this.]

**R-006**, line 18, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 18 January 2027. Draft: Each pump will deliver at least 20 cubic metres of water a day.

**R-007**, line 19, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 18 January 2027. Draft: Solar panels will carry a 10 year performance warranty.

**R-008**, line 20, Mandatory, Staffing, no evidence needed, owner Lena Fischer, due 18 January 2027. Draft: We will train two local technicians at each site.

**R-009**, line 21, Mandatory, Technical, no evidence needed, owner Tomas Reyes, due 18 January 2027. Draft: We will keep spare parts in the country for five years.

**R-010**, line 22, Recommended, Technical, no evidence needed, owner Tomas Reyes, due 23 January 2027. Draft: We have read this requirement and will comply with it: remote monitoring of pump performance is preferred.

**R-011**, line 25, Mandatory, Sustainability and inclusion, no evidence needed, owner Lena Fischer, due 18 January 2027. Draft: We will prepare an environmental management plan before work starts.

**R-012**, line 26, Mandatory, Sustainability and inclusion, no evidence needed, owner Lena Fischer, due 18 January 2027. Draft: All packaging and old batteries will be recycled or disposed of safely.

**R-013**, line 29, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 18 January 2027. Draft: Our proposal will be received by 1 February 2027 at 10:00 East Africa Time.

**R-014**, line 30, Mandatory, Financial, no evidence needed, owner Grace Okafor, due 18 January 2027. Draft: A bid security of KES 1,900,000 will accompany the tender.

**R-015**, line 31, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 18 January 2027. Draft: Our proposal will be signed by an authorised representative.

**R-016**, line 32, Mandatory, Submission, no evidence needed, owner Amina Rahman, due 18 January 2027. Draft: We have noted this condition: electronic tenders will not be accepted.

### 9.4 Sample workspace

- B-1, Online Building Permit Portal: stage Review, readiness 77, Nearly ready. Next actions: 1 response still has bracketed notes; 1 claim has no evidence; 6 mandatory requirements are not approved; 7 checklist steps are open.
- B-2, Climate Ready Rural Clinics: stage Drafting, readiness 49, In progress. Next actions: 14 mandatory requirements are not approved; 5 checklist steps are open.
- B-3, Supply and Installation of Solar Water Pumps: stage Intake, readiness 8, Early stage. Next actions: 16 requirements have no response; 2 claims have no evidence; 16 requirements have no owner; 15 mandatory requirements are not approved; 6 checklist steps are open.

## PART 10. VERIFICATION

When you can run commands, do all of these steps.

1. Checksums. On Linux and macOS run `sha256sum` or `shasum -a 256` on each file. On Windows run `Get-FileHash`. With Node on any system, run this in the project folder:

```
node -e "const f=require('fs'),c=require('crypto');for(const p of process.argv.slice(1))console.log(c.createHash('sha256').update(f.readFileSync(p)).digest('hex'),p)" .gitattributes .gitignore vercel.json README.md favicon.svg index.html css/style.css js/engine.js js/samples.js js/files.js js/store.js js/app.js tests/engine.test.js
```

2. Compare each value with Part 7. If one differs, first check the line endings (they have to be LF) and the last line break. Then compare the file with Part 8.
3. Run `node --check js/app.js`. It prints nothing when the file is valid.
4. Run `node --test tests/engine.test.js`. The result has to be 17 passed and 0 failed.

The usual causes of a difference are: quotes changed to curly quotes, a backslash lost in a regular expression, an escape such as `\u2022` replaced by the real character, a shortened list of words, or a missing last line break.

## PART 11. ACCEPTANCE WALK

Open the page and go through these steps. Each one has to behave as described.

1. The landing page shows the headline with a yellow highlight and the marked sample document. Click line 21. The note shows Mandatory, Experience, line 21, and a draft that starts with "We have at least five years of experience".
2. Press "Open the sample workspace". The Bids page shows three bids in the order Solar Water Pumps (28 days), Climate Ready Rural Clinics (32 days) and Online Building Permit Portal (45 days).
3. Open Online Building Permit Portal. The budget is USD 480,000, the page limit is 40 pages, and there are 22 requirements, of which 20 are mandatory.
4. Open the Requirements tab and select line 43, about insurance. The response is in square brackets, there is a comment from Grace Okafor, and Approve is refused with a message.
5. Open an approved requirement and change one word in its response. The status goes back to Draft and the score changes.
6. Open the Compliance matrix tab. Press Needs work. Approved rows disappear. Search for "uptime". One row is left when the filter is All.
7. Open the Proposal tab. The proposal starts with a cover letter. Download it for Word and open the file.
8. Open the Submission tab. The bid is in Review and the button to move on is disabled, with the reason below it.
9. Open New bid, press Sample tender, then Find the requirements. A new bid opens with 16 requirements.
10. In that bid press Write missing drafts, Assign open work and Bid. Then move it to Drafting and Review on the Submission tab. It stops there until every mandatory requirement is approved.
11. Approve the requirements, finish the checklist, enter a receipt and mark the bid as submitted. The score is 90 or more and the page shows the date and the receipt.
12. Reload the page. Everything is still there.
13. On the Organisation page export the workspace, clear everything, and import the file again. All bids return.
14. Make the window 390 pixels wide. No page scrolls sideways, and the document and the editor are stacked.
15. Look at the browser console. There are no errors.

## PART 12. FUNCTION REFERENCE

Use this list to check that nothing was lost while copying. Every name below has to exist in your copy, in the file named by the heading.

### 12.1 js/engine.js

| Function | Input | Result |
|---|---|---|
| pad | A number | Two digits, so 7 becomes 07 |
| toISO | Year, month, day | A date as text, or null when the date does not exist |
| addDays | A date and a number of days | The new date. Calculated in UTC, so summer time cannot move it |
| daysBetween | Two dates | Whole days from the first to the second. Negative when the second is earlier |
| formatDate | A date or nothing | "9 February 2027", or "Not found" |
| fillDates | Sample text and today | The text with real dates in place of the marks |
| monthNumber | A month name, short or long | 1 to 12 |
| findDates | Any text | A list of dates with the original wording, the position and the ambiguous flag |
| wordCount | Any text | The number of words separated by spaces |
| toLines | The document | Numbered lines without outer spaces |
| isHeading | One line | True when the line is a heading |
| splitSentences | One block of text | A list of sentences |
| toBlocks | Numbered lines | Headings, text blocks and list items, with first and last line |
| priorityOf | One sentence | Mandatory, Recommended, Optional or null |
| categoryOf | A sentence and its heading | One of the ten categories |
| stem | One word | The word without common endings |
| keyTerms | A text and an optional limit | Important words with their stems, without repeats |
| needsEvidence | A requirement and its category | True when a buyer will want proof |
| findMoney | A text | A list of amounts with currency. Words such as million, lakh and crore are included in the amount |
| formatMoney | An amount or nothing | "USD 480,000", or "Not found" |
| extractFacts | Blocks and the full text | The facts described in 4.6 |
| analyze | The document | Facts, requirements, buyer notes, warnings and counts |
| matchEvidence | A requirement and the library | Suitable evidence, best first |
| lowerFirst, upperFirst | A text | The text with a changed first letter. lowerFirst leaves words in capitals alone, so CVs stays CVs |
| toCommitment | A requirement | A sentence that promises to do it |
| draftResponse | A requirement and its evidence | The first draft of the response |
| checkResponse | A requirement and its item | Problems, the blocked flag and the quality |
| emptyItem | Nothing | A new item with the status open |
| buildChecklist | The requirements | Submission rules from the document and three standard steps |
| createBid | Id, document, today and library | A complete new bid at Intake, with matching evidence already linked |
| draftAll | A bid and the library | Writes only the missing drafts and returns how many |
| findById | A list and an id | The entry, or null |
| assignAll | A bid, the team and today | Assigns only open work and returns how many |
| readiness | A bid and today | Score, reason for a limit, parts, days left, label and next actions |
| bidAdvice | A bid and today | The suggestion and its reasons |
| stageGate | A bid and today | Whether the bid can move on, the next stage and what is missing |
| buildProposal | A bid, the profile and the library | The title and sections of the proposal |
| csvCell | A value | A quoted cell that is safe to open in a spreadsheet |
| matrixCsv | A bid, the team and the library | The full compliance matrix as text |

### 12.2 js/files.js

| Function | What it does |
|---|---|
| decodeEntities | Turns codes such as `&amp;` back into characters |
| documentXmlToText | Turns the inner document of a Word file into lines. Each paragraph becomes one line, and list paragraphs start with a hyphen so that the engine sees them as list items |
| inflate | Unpacks compressed data with the browser's own `DecompressionStream` |
| docxToText | Finds the inner document in the Word file and reads it. A Word file is a zip archive, so the function reads the list at the end of the archive, finds `word/document.xml` and unpacks only that part |
| inflateSafe, latin, multiply, hexToText, readString | Small helpers for PDF files: unpacking, bytes to text, positions and strings |
| parseCMap | Reads the table that turns the codes of a PDF font into characters |
| pdfToText | Reads the objects, pages, fonts and drawing commands of a PDF and rebuilds the lines from the position of each piece of text |
| readDocument | Checks size and type, then reads the file or explains what to do instead |
| download | Saves text as a file on the person's computer |

### 12.3 js/store.js

| Function | What it does |
|---|---|
| empty | Returns a new workspace |
| text, list, oneOf, date | Small checks used by `clean`. Each returns the value when it is valid and a safe replacement when it is not |
| clean | Rebuilds a loaded or imported workspace from known fields only, or refuses the file |
| load | Reads the workspace from the browser. Broken data gives an empty workspace, not a broken page |
| save | Writes the workspace and returns false when the browser refuses |
| nextId | Returns the next free id, such as B-4 or E-9 |
| sample | Builds the sample workspace |

### 12.4 js/app.js

The file has one state object, one small object for interface choices that are not saved (the selected requirement, the filter, the search text, the mark on the landing page and the text on the New bid page), and these groups of functions.

- Helpers: `esc` escapes text, `today` returns the local date, `plural` chooses the right word, `icon`, `options`, `tag`, `statusMark`, `teamOptions`, `daysText` and `meter` return small pieces of the interface. `route` and `currentBid` read the address, `log` adds a line to the activity list, `toast` shows a short message, `fileName` makes a safe name for downloads, and `setStatus` changes a status and refuses to approve a blocked response.
- Views: `documentView`, `topbar`, `landing`, `bidSummary`, `bidsPage`, `newPage`, `bidPage`, `overviewTab`, `requirementsTab`, `editor`, `checks`, `matrixTab`, `proposalBody`, `proposalTab`, `teamTab`, `submissionTab`, `usedText`, `evidencePage` and `teamPage` return HTML.
- Drawing: `render` draws the current address, `commit` saves and draws, `refreshScore` updates only the score, `keepScroll` keeps the place in the document, and `selectReq` selects a requirement and brings it into view.
- Actions: four tables hold what the person can do. `actions` answers clicks, `inputs` answers typing, `changes` answers menus, dates, check boxes and files, and `forms` answers sent forms. One listener for each kind of event finds the right entry through the data attributes `data-action`, `data-input`, `data-change` and `data-submit`.

## PART 13. DECISIONS AND REASONS

These notes help when the person later asks why something is the way it is, or asks for a change.

- **Why rules and not a language model?** The person needs the same result every time, without an account, a key or a cost. Rules can also be explained: each result points to a line and a word. A model could be added later as an extra, behind the same `draftResponse` function, but it is not part of this build.
- **Why no framework?** The interface is small enough for plain functions that return HTML. Without packages there is nothing to install, nothing to update and nothing that can change between two builds.
- **Why one storage entry?** One object is easy to export, to import and to check. A bid of normal length takes a small part of the space a browser offers.
- **Why are the requirements read again on import?** The source text is the truth. Reading it again means that the requirements always belong to the document.
- **Why square brackets?** Bid writers already use them for open points. They are easy to see, they survive copying to Word, and the engine can find them with certainty.
- **Why does editing remove the approval?** An approval is for a certain text. When the text changes, somebody has to look at it again.
- **Why is the score limited to 89?** An average can hide a missing mandatory item. The limit makes sure that a bid never looks ready when it could be rejected.
- **Why is the buyer's side listed separately?** Rights of the buyer, such as asking for a demonstration, matter for planning, but nobody has to answer them in the proposal.
- **Why a small PDF reader of our own?** The usual libraries are larger than the whole project and would break the rule of no dependencies. This reader handles the common case, which is a PDF with real text made by an office program or a browser. The text is always shown first, so a person can correct it.
- **Why line numbers everywhere?** They let a person check any result against the source at once. Trust comes from checking, not from the score.

If the person asks for a change after the build, make the smallest change that does it, run the tests again, and add a test when a rule in the engine changes.

## PART 14. PUBLISHING

Do this only when the person asks for it.

1. Create an empty public repository named `bidready` on GitHub. Do not add a README there.
2. In the project folder run `git init -b main`, add the files in small steps with short messages, set the remote address and push the `main` branch.
3. In Vercel choose Add New, Project, and import the repository. Keep the preset on Other, the root directory on `./`, and leave the build command, the output directory and the environment variables empty. Press Deploy.
4. Open the short address under Domains in a private window. It has to open without a login. If it asks for one, turn off Deployment Protection in the project settings.
5. Each later push to `main` updates the same address.

Any other static host works too, because the project is only files.

## PART 15. FINAL REMINDER

Build all 13 files from Part 8, exactly as they are written. Do not redesign, shorten or extend them. Verify them with the manifest and the tests. Then report the result honestly. The task is complete when every checksum matches, every test passes and the acceptance walk behaves as described. If you work in a chat without a file system, the task is complete when every file has been given in full.
