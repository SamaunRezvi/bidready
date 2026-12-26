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
