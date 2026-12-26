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

  async function readDocument(file) {
    if (file.size > MAX_BYTES) throw new Error('The file is larger than 5 MB. Paste the text instead.');
    if (/\.docx$/i.test(file.name)) return docxToText(await file.arrayBuffer());
    if (/\.(txt|md|text)$/i.test(file.name)) return file.text();
    if (/\.pdf$/i.test(file.name)) throw new Error('PDF files cannot be read here. Open the PDF, select all, copy, and paste the text.');
    throw new Error('Use a .docx, .txt or .md file, or paste the text.');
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

  var api = { readDocument: readDocument, docxToText: docxToText, download: download };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Files = api;
})(typeof self !== 'undefined' ? self : this);
