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
