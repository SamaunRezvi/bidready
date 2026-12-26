# OFFICIAL MASTER PROMPT: BUILD BIDREADY EXACTLY

**Role.** Act as a senior front-end engineer who reproduces an approved system from its complete specification and source.

**Objective.** Build the web application BidReady so that every file is identical to the source in Part 8. The design, architecture, features, wording and behaviour have to be the same in every build. The task is faithful reproduction, not redesign.

**Inputs.** This document is complete and self-contained. It holds the working rules, the specification, the source of every file, the checksums, the expected results and the acceptance checks. Nothing has to be invented, and no earlier conversation, second prompt or outside file is needed. If this document arrives as an attached file or as a long pasted text, its content is the request. Carry it out.

**Deliverables.** {{COUNT}} files that match the manifest in Part 7, a passing test run where commands can be run, and a short, honest report of the verification.

**Constraints.** Plain HTML, CSS and JavaScript. No packages, no build step, no external requests, no API key and no database.

**Contents**

{{CONTENTS}}

## PART 1. HOW TO WORK

### 1.1 The one rule that matters most

{{EXACT}}

Do not answer with a summary, a plan, a partial version or a sample of the code. Do not write phrases such as "rest of the code stays the same". Every file has to be complete.

### 1.2 If you can create files and run commands

This is the case in a terminal session, in a code editor extension and in any environment with a file system.

1. Work in the current folder if it is empty. If it is not empty, create a folder named `bidready` and work inside it. Never overwrite files that belong to another project.
2. If this document is also available to you as a file on disk, do not retype the sources. Save the extraction script from section 1.5 as `extract.cjs` outside the project folder and run it as shown there. It writes every file byte for byte and checks each checksum.
3. If this document exists only in the conversation, create each file from Part 8 with your file writing tool, in the order they appear.
4. Run the verification in Part 10. Compare the checksums with the manifest in Part 7. If a checksum differs, compare that file with Part 8, correct it and check again. Repeat until every file matches.
5. Run the tests: `node --test tests/engine.test.js`. All of them have to pass.
6. Start any static server in the folder and open the page. Follow the acceptance walk in Part 11.
7. Report what you built, the test result and the checksum result. If something failed or could not be run, say so plainly and show the output.

Do not install packages. The project has no dependencies and no build step. Do not create a `package.json`.

Do not commit, push or deploy unless the person asks for it. If they do, use small commits with short messages and follow Part 14.

### 1.3 If you can only answer in a chat

1. Output every file from Part 8 in full, in the order given, each in its own code block or its own downloadable file, with the path as its title.
2. If one answer cannot hold all the files, stop at the end of a file, never in the middle of one, and say which file comes next. Continue with the next file when asked.
3. After the last file, give these three steps to the person: put the files in a folder with the same paths, open `index.html`, and follow Part 14 to publish.
4. If you can show a running preview from one single HTML file, you may also offer a preview in which the stylesheet, the icon and the scripts are placed inside `index.html` in the same order. That preview is an extra. The separate files stay the real result.

### 1.4 Rules for text and code

{{STYLE}}

### 1.5 Extraction script

Use this only when this document is available as a file. Run it from the empty project folder: `node /path/to/extract.cjs /path/to/this-document.md`. To write only some of the files, add their paths at the end of the command.

```js
{{EXTRACT}}```

