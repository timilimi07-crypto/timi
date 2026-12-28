#!/usr/bin/env node
// Prüft Websites darauf, wie dringend sie überarbeitet werden müssten.
// Aufruf: node website-check.js <urls.txt | url1 url2 ...> <ausgabe-ordner>
// urls.txt: eine URL pro Zeile, optional "URL;Firmenname"
// Ergebnis: <ausgabe-ordner>/check.json, check.csv und Screenshots (handy/desktop) je Seite.
// Score 0–100: je höher, desto dringender braucht die Firma eine neue Website.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
if (args.length < 2) { console.error('Aufruf: node website-check.js <urls.txt | url ...> <ausgabe-ordner>'); process.exit(1); }
const outDir = args.pop();
let entries = [];
for (const a of args) {
  if (fs.existsSync(a)) entries.push(...fs.readFileSync(a, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')));
  else entries.push(a);
}
entries = entries.map(l => { const [u, n] = l.split(';'); return { url: /^https?:/.test(u) ? u.trim() : 'http://' + u.trim(), name: (n || '').trim() }; });
fs.mkdirSync(path.join(outDir, 'screens'), { recursive: true });
const slug = u => u.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60);
const YEAR = new Date().getFullYear();

async function check(browser, e) {
  const r = { url: e.url, name: e.name, erreichbar: false, probleme: [], score: 0 };
  const add = (pkt, text) => { r.score += pkt; r.probleme.push(text); };
  // Handy-Ansicht: hier sehen die meisten Kunden einen lokalen Betrieb zuerst.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const page = await ctx.newPage();
  let bytes = 0, requests = 0; const consoleErrors = [];
  page.on('response', async res => { requests++; const l = res.headers()['content-length']; if (l) bytes += +l; });
  page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 120)); });
  const t0 = Date.now();
  let res;
  try {
    res = await page.goto(e.url, { waitUntil: 'load', timeout: 30000 });
  } catch (err) {
    try { res = await page.goto(e.url, { waitUntil: 'domcontentloaded', timeout: 30000 }); } catch (err2) {
      r.fehler = String(err2.message).split('\n')[0].slice(0, 150);
      await ctx.close(); return r;
    }
  }
  r.ladezeitSek = +((Date.now() - t0) / 1000).toFixed(1);
  r.erreichbar = !!res && res.status() < 400;
  r.status = res && res.status();
  r.endUrl = page.url();
  await page.waitForTimeout(2500);

  const d = await page.evaluate((YEAR) => {
    const html = document.documentElement.outerHTML;
    const txt = document.body ? document.body.innerText : '';
    const meta = n => (document.querySelector(`meta[name="${n}"]`) || {}).content || '';
    const years = [...txt.matchAll(/(?:©|\(c\)|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/gi)].map(m => +m[1]).filter(y => y > 1995 && y <= YEAR);
    const jq = (window.jQuery && window.jQuery.fn && window.jQuery.fn.jquery) || (html.match(/jquery[.-]?(\d\.\d+(\.\d+)?)(\.min)?\.js/i) || [])[1] || '';
    const small = [...document.querySelectorAll('p, li, td, a, span')].slice(0, 400).filter(el => el.innerText && el.innerText.trim().length > 20 && parseFloat(getComputedStyle(el).fontSize) < 12).length;
    return {
      title: document.title,
      viewport: !!document.querySelector('meta[name="viewport"]'),
      scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      metaDescription: meta('description'),
      generator: meta('generator'),
      copyrightJahr: years.length ? Math.max(...years) : null,
      jquery: jq,
      tabellenLayout: document.querySelectorAll('table table, table[width]').length > 2,
      flashOderFrames: !!document.querySelector('embed[type*="flash"], object[data*=".swf"], frameset, frame'),
      telLinks: document.querySelectorAll('a[href^="tel:"]').length,
      bilderOhneAlt: [...document.querySelectorAll('img')].filter(i => !i.alt).length,
      bilder: document.querySelectorAll('img').length,
      kleineSchrift: small,
      hatImpressum: /impressum/i.test(txt),
      hatDatenschutz: /datenschutz/i.test(txt),
      googleFontsExtern: /fonts\.googleapis\.com/.test(html),
      oeffnungszeiten: /öffnungszeit|geöffnet|mo\s*[-–.]\s*fr/i.test(txt),
      woerter: txt.split(/\s+/).length,
      baukasten: /wix\.com|jimdo|webnode|ionos|1und1|strato|homepage-baukasten|site123|weebly/i.test(html) ? (html.match(/wix\.com|jimdo|webnode|ionos|1und1|strato|homepage-baukasten|site123|weebly/i) || [''])[0] : '',
    };
  }, YEAR);
  Object.assign(r, d);
  r.https = r.endUrl.startsWith('https://');
  r.groesseMB = +(bytes / 1048576).toFixed(1);
  r.anfragen = requests;
  r.konsolenfehler = consoleErrors.length;
  r.handyUeberbreite = d.scrollWidth > d.innerWidth + 2;

  // Bewertung: Punkte für alles, was einem Kunden (und Google) negativ auffällt.
  if (!r.https) add(15, 'Kein HTTPS (Browser zeigt „Nicht sicher“)');
  if (!d.viewport) add(20, 'Nicht für Handys gebaut (kein Viewport)');
  else if (r.handyUeberbreite) add(12, `Seite auf dem Handy breiter als der Bildschirm (${d.scrollWidth}px)`);
  if (d.kleineSchrift > 10) add(6, 'Viel zu kleine Schrift auf dem Handy');
  if (d.copyrightJahr && d.copyrightJahr <= YEAR - 4) add(Math.min(15, (YEAR - d.copyrightJahr) * 2), `Copyright-Jahr ${d.copyrightJahr} – Seite wirkt seit Jahren ungepflegt`);
  if (d.jquery && /^1\./.test(d.jquery)) add(6, `Sehr alte Technik (jQuery ${d.jquery})`);
  if (d.tabellenLayout) add(8, 'Layout mit Tabellen (Technik von vor ~2010)');
  if (d.flashOderFrames) add(15, 'Flash oder Frames – funktioniert heute nicht mehr');
  if (r.ladezeitSek > 6) add(8, `Lädt langsam (${r.ladezeitSek} s)`); else if (r.ladezeitSek > 3.5) add(4, `Lädt eher langsam (${r.ladezeitSek} s)`);
  if (r.groesseMB > 8) add(5, `Sehr groß (${r.groesseMB} MB)`);
  if (d.telLinks === 0) add(5, 'Telefonnummer nicht antippbar');
  if (!d.metaDescription) add(3, 'Keine Beschreibung für Google');
  if (!d.title || d.title.length < 8) add(3, 'Kein vernünftiger Seitentitel');
  if (!d.hatImpressum) add(6, 'Kein Impressum gefunden (rechtliches Risiko)');
  if (!d.hatDatenschutz) add(4, 'Keine Datenschutzerklärung gefunden');
  if (d.googleFontsExtern) add(3, 'Google Fonts extern geladen (DSGVO-Abmahnrisiko)');
  if (d.baukasten) add(4, `Baukasten-Seite (${d.baukasten})`);
  if (d.woerter < 80) add(5, 'Kaum Inhalt');
  if (!d.oeffnungszeiten) add(2, 'Keine Öffnungszeiten erkennbar');
  if (r.konsolenfehler > 3) add(3, `${r.konsolenfehler} technische Fehler im Browser`);
  if (!r.erreichbar) add(30, `Seite nicht erreichbar (Status ${r.status})`);
  r.score = Math.min(100, r.score);
  r.urteil = r.score >= 50 ? 'dringend' : r.score >= 25 ? 'lohnt sich' : 'eher gut';

  const s = slug(e.url);
  r.screenHandy = `screens/${s}-handy.png`;
  await page.screenshot({ path: path.join(outDir, r.screenHandy) }).catch(() => {});
  await ctx.close();
  const dctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const dp = await dctx.newPage();
  try { await dp.goto(e.url, { waitUntil: 'domcontentloaded', timeout: 30000 }); await dp.waitForTimeout(2500); r.screenDesktop = `screens/${s}-desktop.png`; await dp.screenshot({ path: path.join(outDir, r.screenDesktop) }); } catch {}
  await dctx.close();
  return r;
}

(async () => {
  const browser = await chromium.launch();
  const results = [];
  for (const e of entries) {
    process.stderr.write(`Prüfe ${e.url} … `);
    const r = await check(browser, e).catch(err => ({ url: e.url, name: e.name, fehler: String(err.message).slice(0, 150), score: 0, probleme: [] }));
    process.stderr.write(`${r.score} (${r.urteil || r.fehler})\n`);
    results.push(r);
  }
  await browser.close();
  results.sort((a, b) => b.score - a.score);
  fs.writeFileSync(path.join(outDir, 'check.json'), JSON.stringify(results, null, 2));
  const csv = ['score;urteil;name;url;https;handy;copyright;ladezeit_s;probleme']
    .concat(results.map(r => [r.score, r.urteil || 'fehler', r.name, r.url, r.https, r.viewport && !r.handyUeberbreite, r.copyrightJahr || '', r.ladezeitSek || '', (r.probleme || []).join(' | ') || r.fehler || ''].map(v => String(v ?? '').replace(/;/g, ',')).join(';')));
  fs.writeFileSync(path.join(outDir, 'check.csv'), csv.join('\n'));
  console.log(results.map(r => `${String(r.score).padStart(3)}  ${r.urteil || 'FEHLER'}  ${r.name || ''} ${r.url}\n      ${(r.probleme || []).slice(0, 4).join(' · ') || r.fehler || ''}`).join('\n'));
})();
