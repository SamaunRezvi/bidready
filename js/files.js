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
