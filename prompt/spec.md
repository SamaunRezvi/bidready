# MASTER PROMPT: BUILD BIDREADY EXACTLY

**Role.** Act as a senior front-end engineer who reproduces an approved system from its complete specification and source.

**Objective.** Build the web application BidReady so that every file is identical to the source in Part 8. The design, features, wording and behaviour have to be the same in every build. The task is faithful reproduction, not redesign.

**Inputs.** This document is complete. It holds the working rules, the specification, the source of every file, the checksums, the expected results and the acceptance checks. Nothing has to be invented and no other input is needed.

**Deliverables.** {{COUNT}} files that match the manifest in Part 7, a passing test run, and a short, honest report of the verification.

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

Do not answer with a summary, a plan, a partial version or a sample of the code. Do not write phrases such as "rest of the code stays the same". Every file has to be complete.

### 1.2 If you can create files and run commands

This is the case in a terminal session, in a code editor extension and in any environment with a file system.

1. Work in the current folder if it is empty. If it is not empty, create a folder named `bidready` and work inside it. Never overwrite files that belong to another project.
2. If this message is also available to you as a file on disk (for example `MASTER_PROMPT.md`), do not retype the sources. Save the extraction script from section 1.5 as `extract.cjs` outside the project folder and run it as shown there. It writes every file byte for byte and checks each checksum.
3. If this message exists only in the conversation, create each file from Part 8 with your file writing tool, in the order they appear.
4. Run the verification in Part 10. Compare the checksums with the manifest in Part 7. If a checksum differs, compare that file with Part 8, correct it and check again. Repeat until every file matches.
5. Run the tests: `node --test tests/engine.test.js`. All of them have to pass.
6. Start any static server in the folder and open the page. Follow the acceptance walk in Part 11.
7. Report what you built, the test result and the checksum result. If something failed, say so plainly and show the output.

Do not install packages. The project has no dependencies and no build step. Do not create a `package.json`.

Do not commit, push or deploy unless the person asks for it. If they do, use small commits with short messages and follow Part 14.

### 1.3 If you can only answer in a chat

1. Output every file from Part 8 in full, in the order given, each in its own code block or its own downloadable file, with the path as its title.
2. If one answer cannot hold all the files, stop at the end of a file, never in the middle of one, and say which file comes next. Continue with the next file when asked.
3. After the last file, give these three steps to the person: put the files in a folder with the same paths, open `index.html`, and follow Part 14 to publish.
4. If you can show a running preview from one single HTML file, you may also offer a preview in which the stylesheet and the scripts are placed inside `index.html` in the same order. That preview is an extra. The separate files stay the real result.

### 1.4 Rules for text and code

These rules explain choices that you will see in the source. Keep them if the person later asks for changes.

- Use a comma, a colon, a full stop, brackets or a plain hyphen. Do not use long dashes.
- Do not use emojis or decorative characters. Icons are inline SVG paths.
- Use straight quotes in code.
- Comments are short and explain why, not what.
- Interface text is plain, specific and in sentence case. A button says what happens when it is pressed.
- No placeholder text, no invented statistics and no claims about features that do not exist.
- Do not add notes about who or what wrote the code.

### 1.5 Extraction script

Use this only when this message is available as a file. Run it from the empty project folder like this: `node /path/to/extract.cjs /path/to/MASTER_PROMPT.md`.

```js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const source = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const pattern = /^===== BEGIN FILE: (.+?) =====\n~~~~\n([^]*?)\n~~~~\n===== END FILE: \1 =====$/gm;
let match, count = 0, bad = 0;
while ((match = pattern.exec(source))) {
  const file = match[1], text = match[2] + '\n';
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
| Ingests RFPs, grants and tenders | New bid page: paste text, choose a .docx, .txt or .md file, or load one of three samples |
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
- PDF files are not read directly. The person copies the text and pastes it.
- The workspace is stored in one browser. There are no accounts, no server and no live sync. Colleagues share the exported workspace file.
- It does not send the bid. The person submits on the buyer's portal and records the receipt.
- Evidence suggestions match on words. A person has to check that the evidence proves the point.

## PART 3. ARCHITECTURE

### 3.1 Overview

BidReady is a static site. There is one HTML file, one stylesheet and five scripts. The scripts are plain browser JavaScript, loaded in order with ordinary script tags. There is no framework, no bundler, no package manager and no network request after the page has loaded. This was chosen on purpose: with no dependencies there are no versions that can drift, so the system built from this message next year is the same system that was built today.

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
| js/files.js | Reading uploaded files, including Word files, and saving downloads |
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

The page has a file button, three sample buttons, a large text area with a live word count, and the button "Find the requirements". Fewer than 10 words gives a message and does not create a bid. A PDF gives a message that explains how to copy the text. Files above 5 MB and texts above 400,000 characters are refused. The text is always shown before it is used, so that the person can check it.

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

{{MANIFEST}}

## PART 8. COMPLETE SOURCE

Each file stands between a BEGIN line and an END line. The two lines with four tildes only mark the edges and are not part of the file. Everything between them is the file, exactly.

{{FILES}}

## PART 9. EXPECTED RESULTS

These results were produced by the source above, with today set to 4 January 2027 and the sample organisation loaded. A correct copy gives exactly the same results. Use them to find a copying mistake when a checksum differs and you cannot see why.

{{GOLDEN}}

## PART 10. VERIFICATION

When you can run commands, do all of these steps.

1. Checksums. On Linux and macOS run `sha256sum` or `shasum -a 256` on each file. On Windows run `Get-FileHash`. With Node on any system, run this in the project folder:

```
node -e "const f=require('fs'),c=require('crypto');for(const p of process.argv.slice(1))console.log(c.createHash('sha256').update(f.readFileSync(p)).digest('hex'),p)" {{PATHS}}
```

2. Compare each value with Part 7. If one differs, first check the line endings (they have to be LF) and the last line break. Then compare the file with Part 8.
3. Run `node --check js/app.js`. It prints nothing when the file is valid.
4. Run `node --test tests/engine.test.js`. The result has to be {{TESTS}} passed and 0 failed.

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
- **Why no PDF reader?** A good one needs a large library. Copying the text takes a few seconds and keeps the project free of dependencies.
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

Build all {{COUNT}} files from Part 8, exactly as they are written. Do not redesign, shorten or extend them. Verify them with the manifest and the tests. Then report the result honestly. The task is complete when every checksum matches, every test passes and the acceptance walk behaves as described. If you work in a chat without a file system, the task is complete when every file has been given in full.
