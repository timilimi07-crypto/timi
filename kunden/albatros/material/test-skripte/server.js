// Kleiner Testserver: liefert website/ mit den Regeln aus _headers und echter 404-Seite. Aufruf: require('./server')(port)
const http = require('http'), fs = require('fs'), path = require('path');
const W = path.join(__dirname, '../../website');
const T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', txt: 'text/plain' };
module.exports = port => new Promise(ok => {
  const R = []; let c; fs.readFileSync(W + '/_headers', 'utf8').split('\n').forEach(z => { if (/^\//.test(z)) R.push(c = [z.trim(), []]); else if (z.trim() && !z.trim().startsWith('!')) { const i = z.indexOf(':'); c[1].push([z.slice(0, i).trim(), z.slice(i + 1).trim()]); } });
  const s = http.createServer((q, a) => {
    let p = decodeURIComponent(q.url.split('?')[0]), f = path.join(W, p), code = 200; if (p.endsWith('/')) f += 'index.html';
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { f = W + '/404.html'; code = 404; }
    R.forEach(([m, h]) => { if (m === '/*' || p.startsWith(m.replace('*', ''))) h.forEach(([k, v]) => a.setHeader(k, v)); });
    a.setHeader('Content-Type', T[f.split('.').pop()] || 'application/octet-stream'); a.writeHead(code); a.end(fs.readFileSync(f));
  }).listen(port, () => ok(s));
});
