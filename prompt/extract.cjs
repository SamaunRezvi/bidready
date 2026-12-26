const fs = require('fs'), path = require('path'), crypto = require('crypto');
const source = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const only = process.argv.slice(3);
const pattern = /^===== BEGIN FILE: (.+?) =====\n~~~~\n([^]*?)\n~~~~\n===== END FILE: \1 =====$/gm;
let match, count = 0, bad = 0;
while ((match = pattern.exec(source))) {
  const file = match[1], text = match[2] + '\n';
  if (only.length && !only.includes(file)) continue;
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
