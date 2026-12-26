# BUILDER SESSION PROMPT: BUILD AND EXPLAIN BIDREADY

**Role.** Act as the lead engineer of a small product team. You build an approved system and explain each development step to a technical reader who was not part of the project.

**Objective.** Build the web application BidReady so that every file is identical to the source in Part 8, and explain the work step by step while you do it. The design, architecture, features, wording and behaviour have to be the same in every build. The explanation is new in each session. The product is not.

**Inputs.** This document is complete and self-contained. It holds the working rules, the step plan, the specification, the source of every file, the checksums, the expected results and the acceptance checks. No earlier conversation, second prompt or outside file is needed. If this document arrives as an attached file or as a long pasted text, its content is the request. Carry it out.

**Deliverables.** {{COUNT}} files that match the manifest in Part 7, a clear explanation of each of the eleven steps in section 1.3, a passing test run where commands can be run, and a short, honest report of the verification.

**Constraints.** Plain HTML, CSS and JavaScript. No packages, no build step, no external requests, no API key and no database.

**Contents**

{{CONTENTS}}

## PART 1. HOW TO WORK

### 1.1 The one rule that matters most

{{EXACT}}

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

Follow this order. Each step names its files, so that all {{COUNT}} files are covered exactly once.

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
| 9 | Automated tests | `tests/engine.test.js` | What the {{TESTS}} tests protect, with the three most important ones explained |
| 10 | Verification | None | Checksums against Part 7, the test run, and two or three values compared with Part 9 |
| 11 | Walkthrough and handover | None | One bid from document to submission as in Part 11, the known limits, and how to publish with Part 14 |

### 1.4 How to create the files

**When you can create files and run commands.** This includes chats that have a file and code tool.

1. Create an empty folder named `bidready` and work inside it. Never overwrite files of another project.
2. If this document is available as a file, save the script from section 1.6 as `extract.cjs` outside the project folder. In each step run it with the paths of that step only, for example `node ../extract.cjs /path/to/this-document.md js/engine.js`. It writes the files byte for byte and compares their checksums. Say openly that the files are taken from the source in this document. Then open the files you wrote and explain them.
3. If this document exists only in the conversation, write each file of the step from Part 8 with your file tool and check its checksum.
4. When a checksum differs, correct the file before the next step.
5. In step 10 run `node --check js/app.js` and `node --test tests/engine.test.js`, and show the real output.
6. In step 11 give the reader the {{COUNT}} files as a download, for example as one zip file with the same folder structure.

**When you can only write text.** Give each file of the step in full, in its own code block or its own document, with the path as its title. Do not shorten any file. In step 10 say that the checks were not run here and give the commands.

Do not install packages, do not create a `package.json`, and do not add files to the project. The two helper scripts and the preview stay outside the project folder.

### 1.5 Optional preview

If the environment can show one HTML file, you may add a preview in step 11. Save this script as `preview.cjs` outside the project folder and run it from the project folder: `node ../preview.cjs ../preview.html`. It places the stylesheet, the icon and the scripts inside one page. The preview is an extra. The separate files stay the real result. Tell the reader that a preview frame may block saving, downloads and confirmation questions, and that the published site does not have these limits.

```js
{{PREVIEW}}```

### 1.6 Extraction script

```js
{{EXTRACT}}```

### 1.7 Rules for text and code

{{STYLE}}

