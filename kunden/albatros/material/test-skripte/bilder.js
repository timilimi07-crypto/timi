// Screenshots nach website/screenshots/. Aufruf: node bilder.js 1440 [seite ...]
const { chromium } = require('playwright'); const w = +process.argv[2] || 1440, nur = process.argv.slice(3), h = w < 760 ? 844 : 900, Z = __dirname + '/../../website/screenshots/';
(async () => {
  const s = await require('./server')(8700 + (w % 97)), P = 8700 + (w % 97), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [n, u] of [['start', '/'], ['speisekarte', '/speisekarte/'], ['feiern', '/feiern/'], ['kontakt', '/kontakt/'], ['impressum', '/impressum/'], ['datenschutz', '/datenschutz/'], ['404', '/gibtsnicht/x']]) {
    if (nur.length && !nur.includes(n)) continue;
    const p = await b.newPage({ viewport: { width: w, height: h }, locale: 'de-DE' }); p.on('pageerror', e => console.log(n, e.message));
    await p.addInitScript(() => { window.__hoch = true; }); await p.goto(`http://localhost:${P}${u}`);
    const d3 = n === 'start' || n === 'feiern'; if (d3) { await p.waitForSelector('html.gl'); await p.waitForTimeout(n === 'feiern' ? 7000 : 1500); await p.screenshot({ path: `${Z}${w}-${n}-1-kopf.jpg`, type: 'jpeg', quality: 80 });
      await p.evaluate(() => scrollTo(0, document.querySelector('#planer').offsetTop + document.querySelector('#planer').offsetHeight - innerHeight)); await p.waitForTimeout(6000);
      if (n === 'feiern') { await p.evaluate(() => { document.querySelector('[name=anlassP][value=Hochzeit]').click(); }); await p.waitForTimeout(1200); }
      await p.screenshot({ path: `${Z}${w}-${n}-2-planer.jpg`, type: 'jpeg', quality: 80 }); }
    const H = await p.evaluate(() => document.body.scrollHeight); let y = d3 ? await p.evaluate(() => document.querySelector('#buehne').offsetHeight - 200) : 0;
    for (; y < H; y += h * .5) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(150); }
    await p.addStyleTag({ content: '.leiste{display:none!important}' });
    if (d3) await p.addStyleTag({ content: '#buehne{display:none!important}.kopf{display:none!important}' });
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500); await p.screenshot({ path: `${Z}${w}-${n}${d3 ? '-3-rest' : ''}.jpg`, type: 'jpeg', quality: 76, fullPage: true }); await p.close();
  }
  await b.close(); s.close();
})();
