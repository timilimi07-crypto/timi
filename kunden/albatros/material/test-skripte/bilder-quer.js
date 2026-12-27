// Screenshots Querformat, Tablet und fertige Anfrage nach website/screenshots/. node bilder-quer.js quer|rest
const { start } = require('./tester/basis'), Z = __dirname + '/../../website/screenshots/';
(async () => {
  const x = await start(), J = { type: 'jpeg', quality: 80 };
  const neu = async (w, h, u, o = {}) => { const p = await x.seite(w, h, { hasTouch: w < 1000, isMobile: w < 1000, ...o }); await p.addInitScript(() => { window.__hoch = true; }); await p.goto(x.U + u); return p; };
  const plan = p => p.evaluate(() => { const r = document.querySelector('.tafel').getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); });
  if (process.argv[2] === 'quer') await Promise.all([[844, 390], [667, 375], [568, 320]].map(async ([w, h]) => {
    for (const [n, u] of [['start', '/'], ['feiern', '/feiern/']]) { if (w === 568 && n === 'feiern') continue; const p = await neu(w, h, u); await p.waitForSelector('html.gl', { timeout: 25000 }); await p.waitForTimeout(n === 'start' ? 1500 : 11000); await p.screenshot({ path: `${Z}quer-${w}-${n}-1-kopf.jpg`, ...J }); if (w === 844) { await plan(p); await p.waitForTimeout(9000); await p.screenshot({ path: `${Z}quer-${w}-${n}-2-planer.jpg`, ...J }); } await p.context().close(); }
  }));
  else await Promise.all([async () => { const p = await neu(768, 1024, '/'); await p.waitForSelector('html.gl'); await p.waitForTimeout(1500); await p.screenshot({ path: Z + '768-start-1-kopf.jpg', ...J }); await plan(p); await p.waitForTimeout(8000); await p.screenshot({ path: Z + '768-start-2-planer.jpg', ...J }); },
    async () => { for (const [w, h] of [[390, 844], [375, 667]]) { const p = await neu(w, h, '/kontakt/?art=tisch#anfrage', { zeit: '2027-01-07T12:00:00Z' }); if (w === 390) { await p.waitForTimeout(500); await p.screenshot({ path: Z + '390-kontakt-tisch.jpg', ...J }); } await p.fill('#datum', '2027-01-08'); await p.fill('#zeit', '14:00'); await p.fill('#personen', '4'); await p.selectOption('#ort', 'Terrasse'); await p.fill('#wer', 'Erika Beispiel'); await p.fill('#kontakt', 'erika@example.com'); await p.locator('#senden').tap(); await p.waitForTimeout(1500); await p.screenshot({ path: `${Z}${w}-kontakt-fertig.jpg`, ...J }); } }].map(f => f()));
  await x.ende();
})().catch(e => { console.log(e.message); process.exit(1); });
