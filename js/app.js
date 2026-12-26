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
