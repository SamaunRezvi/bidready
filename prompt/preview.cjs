const fs = require('fs');
const read = (f) => fs.readFileSync(f, 'utf8');
const icon = 'data:image/svg+xml;base64,' + Buffer.from(read('favicon.svg')).toString('base64');
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="(.+?)">/, (_, f) => '<style>\n' + read(f) + '</style>')
  .replace(/<script src="(.+?)"><\/script>/g, (_, f) => '<script>\n' + read(f) + '</script>')
  .split('favicon.svg').join(icon);
fs.writeFileSync(process.argv[2] || 'preview.html', html);
