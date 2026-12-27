// Nur ein Format: node poster.js ordner flach
// Rendert Standbilder (bilder/*.webp) und Vorschaubilder (*.jpg) aus der 3D-Szene. Danach ffmpeg/PIL: siehe poster.sh
const { chromium } = require('playwright'); const out = process.argv[2];
(async () => {
  const s = await require('./server')(8791), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [n, u] of [['start', '/'], ['feiern', '/feiern/']]) for (const [k, w, h, d] of [['flach', 844, 390, 2], ['quer', 1440, 900, 1], ['hoch', 390, 844, 2], ['og', 1200, 630, 1]].filter(x => !process.argv[3] || x[0] === process.argv[3])) {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: d }), p = await c.newPage(); await p.addInitScript(() => { window.__hoch = true; });
    p.on('console', m => m.type() === 'error' && console.log(n, k, m.text())); p.on('pageerror', e => console.log('FEHLER', e.message));
    await p.goto('http://localhost:8791' + u); await p.waitForSelector('html.gl', { timeout: 25000 }); await p.waitForTimeout(n === 'feiern' ? 9000 : 2500);
    if (k === 'og') await p.addStyleTag({ content: '.held-text>*{display:none!important}' + (n === 'start' ? '.held-text{height:120px;padding:0!important}' : '') }), await p.evaluate(() => { dispatchEvent(new Event('resize')); }), await p.setViewportSize({ width: 1199, height: 630 }), await p.waitForTimeout(2500), await p.setViewportSize({ width: 1200, height: 630 }), await p.waitForTimeout(2500);
    await p.addStyleTag({ content: '.held,.kopf,.leiste,.planer,.zwischen{visibility:hidden!important}.held *{visibility:hidden!important}#feld{transition:none!important}' });
    await p.screenshot({ path: `${out}/${n}-${k}.png` }); await c.close();
  }
  await b.close(); s.close();
})();
