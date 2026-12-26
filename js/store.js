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
