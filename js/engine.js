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
