#!/usr/bin/env node
// Baut aus einer angebot.json ein sauberes A4-Angebot als HTML und PDF.
// Aufruf: node make-angebot.js <angebot.json> <ausgabe.pdf>
// Aufbau der JSON: siehe references/angebot-json.md

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [inFile, outPdf] = process.argv.slice(2);
if (!inFile || !outPdf) {
  console.error('Aufruf: node make-angebot.js <angebot.json> <ausgabe.pdf>');
  process.exit(1);
}
const d = JSON.parse(fs.readFileSync(inFile, 'utf8'));

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nl = s => esc(s).replace(/\n/g, '<br>');
const euro = v => typeof v === 'number'
  ? v.toLocaleString('de-DE', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'
  : esc(v);
const list = arr => (arr || []).map(x => `<li>${nl(x)}</li>`).join('');

const a = d.absender || {};
const e = d.empfaenger || {};
const accent = d.akzentfarbe || '#1f4e79';
const klein = d.kleinunternehmer !== false;

// Screenshot der Vorschau (Pfad relativ zur JSON-Datei oder absolut) wird als Bild eingebettet.
const vorschauSrc = d.vorschauBild
  ? 'data:image/png;base64,' + fs.readFileSync(path.resolve(path.dirname(inFile), d.vorschauBild)).toString('base64')
  : '';

const absenderZeile = [a.firma || a.name, ...(a.adresse || [])].filter(Boolean).join(' · ');

const pakete = (d.pakete || []).map(p => `
  <div class="paket${p.empfohlen ? ' empfohlen' : ''}">
    ${p.empfohlen ? '<div class="badge">Empfehlung</div>' : ''}
    <h3>${esc(p.name)}</h3>
    <div class="preis">${euro(p.preis)}</div>
    <div class="einmalig">einmalig${klein ? ', Endpreis' : ' zzgl. MwSt.'}</div>
    ${p.beschreibung ? `<p class="pb">${nl(p.beschreibung)}</p>` : ''}
    <ul>${list(p.leistungen)}</ul>
  </div>`).join('');

const optionen = (d.optionen || []).length ? `
  <h2>Optional dazu</h2>
  <table class="opt">${d.optionen.map(o => `
    <tr><td><strong>${esc(o.name)}</strong>${o.beschreibung ? `<br><span>${nl(o.beschreibung)}</span>` : ''}</td>
    <td class="r">${euro(o.preis)}</td></tr>`).join('')}
  </table>` : '';

const ablauf = (d.ablauf || []).length ? `
  <h2>So läuft es ab</h2>
  <ol class="ablauf">${d.ablauf.map(s => `<li><strong>${esc(s.schritt)}</strong>${s.dauer ? ` <span>· ${esc(s.dauer)}</span>` : ''}${s.text ? `<br>${nl(s.text)}` : ''}</li>`).join('')}</ol>` : '';

const konditionen = [...(d.konditionen || [])];
if (klein) konditionen.push('Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung). Alle Preise sind Endpreise.');

const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">
<title>${esc(d.betreff || 'Angebot')}</title>
<style>
  @page { size: A4; margin: 18mm 18mm 20mm 18mm; }
  * { box-sizing: border-box; }
  body { font-family: Inter, "Helvetica Neue", Arial, sans-serif; font-size: 10pt; line-height: 1.5; color: #1d232b; margin: 0; }
  .kopf { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid ${accent}; padding-bottom: 10px; }
  .logo { font-size: 17pt; font-weight: 700; letter-spacing: -0.02em; color: ${accent}; }
  .logo small { display: block; font-size: 8.5pt; font-weight: 400; color: #5b6570; letter-spacing: 0; }
  .kontakt { text-align: right; font-size: 8.5pt; color: #5b6570; }
  .adressblock { display: flex; justify-content: space-between; margin-top: 26px; }
  .an .klein { font-size: 7.5pt; color: #8a939c; text-decoration: underline; margin-bottom: 4px; }
  .meta { font-size: 9pt; }
  .meta td { padding: 1px 0 1px 14px; } .meta td:first-child { color: #5b6570; padding-left: 0; }
  h1 { font-size: 15pt; margin: 30px 0 12px; letter-spacing: -0.01em; }
  h2 { font-size: 11.5pt; color: ${accent}; margin: 13px 0 5px; break-after: avoid; }
  .seite2 { break-before: page; }
  .seite2 > h2:first-child { margin-top: 0; }
  .vorschau { break-inside: avoid; margin: 14px 0 4px; border: 1px solid #d6dbe1; border-radius: 8px; overflow: hidden; }
  .vorschau img { display: block; width: 100%; height: 78mm; object-fit: cover; object-position: top; }
  .vorschau-unter { font-size: 8pt; color: #8a939c; text-align: center; margin-bottom: 4px; }
  p { margin: 0 0 8px; }
  .demo { background: #f3f5f8; border-left: 3px solid ${accent}; padding: 8px 12px; margin: 12px 0; font-size: 9.5pt; }
  .demo a { color: ${accent}; font-weight: 600; text-decoration: none; word-break: break-all; }
  ul.nutzen { padding-left: 18px; margin: 0; } ul.nutzen li { margin-bottom: 3px; }
  .pakete { display: flex; gap: 10px; margin-top: 6px; break-inside: avoid; }
  .paket { flex: 1; border: 1px solid #d6dbe1; border-radius: 8px; padding: 12px 11px 8px; position: relative; }
  .paket.empfohlen { border: 2px solid ${accent}; background: color-mix(in srgb, ${accent} 5%, white); }
  .badge { position: absolute; top: -9px; left: 12px; background: ${accent}; color: #fff; font-size: 7.5pt; font-weight: 600; padding: 2px 8px; border-radius: 10px; }
  .paket h3 { margin: 0; font-size: 11pt; }
  .preis { font-size: 17pt; font-weight: 700; color: ${accent}; margin-top: 4px; }
  .einmalig { font-size: 7.5pt; color: #8a939c; margin-bottom: 6px; }
  .pb { font-size: 8.5pt; color: #3d4650; }
  .paket ul { padding-left: 13px; margin: 4px 0 0; font-size: 8.3pt; line-height: 1.4; } .paket li { margin-bottom: 1px; }
  table.opt { width: 100%; border-collapse: collapse; break-inside: avoid; }
  table.opt td { border-bottom: 1px solid #e3e7eb; padding: 4px 0; vertical-align: top; }
  table.opt td span { font-size: 8.5pt; color: #5b6570; }
  .r { text-align: right; white-space: nowrap; font-weight: 600; padding-left: 12px !important; }
  ol.ablauf { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 16px; counter-reset: s; font-size: 9pt; }
  ol.ablauf li { counter-increment: s; padding-left: 22px; position: relative; break-inside: avoid; }
  ol.ablauf li::before { content: counter(s); position: absolute; left: 0; top: 1px; width: 16px; height: 16px; border-radius: 50%; background: ${accent}; color: #fff; font-size: 8pt; font-weight: 600; text-align: center; line-height: 16px; }
  ol.ablauf span { color: #5b6570; }
  ul.kond { padding-left: 16px; margin: 0; font-size: 8.5pt; color: #3d4650; } ul.kond li { margin-bottom: 2px; }
  .schluss { margin-top: 10px; break-inside: avoid; }
  .annahme { margin-top: 22px; display: flex; gap: 30px; break-inside: avoid; font-size: 8.5pt; color: #5b6570; }
  .annahme div { flex: 1; border-top: 1px solid #9aa3ac; padding-top: 4px; }
  .annahme-titel { margin-top: 8px; font-size: 9pt; font-weight: 600; break-after: avoid; }
</style></head><body>
  <div class="kopf">
    <div class="logo">${esc(a.firma || a.name || 'Webdesign')}<small>${esc(a.untertitel || 'Webdesign für lokale Unternehmen')}</small></div>
    <div class="kontakt">${[a.name && a.firma ? a.name : '', ...(a.adresse || []), a.telefon, a.email, a.web].filter(Boolean).map(esc).join('<br>')}</div>
  </div>

  <div class="adressblock">
    <div class="an">
      ${absenderZeile ? `<div class="klein">${esc(absenderZeile)}</div>` : ''}
      <strong>${esc(e.firma)}</strong><br>
      ${e.ansprechpartner ? esc(e.ansprechpartner) + '<br>' : ''}
      ${(e.adresse || []).map(esc).join('<br>')}
    </div>
    <table class="meta">
      <tr><td>Angebot Nr.</td><td>${esc(d.angebotsnummer)}</td></tr>
      <tr><td>Datum</td><td>${esc(d.datum)}</td></tr>
      <tr><td>Gültig bis</td><td>${esc(d.gueltigBis)}</td></tr>
    </table>
  </div>

  <h1>${esc(d.betreff || 'Angebot')}</h1>
  ${d.anrede ? `<p>${esc(d.anrede)}</p>` : ''}
  ${(d.einleitung ? [].concat(d.einleitung) : []).map(t => `<p>${nl(t)}</p>`).join('')}
  ${d.demoUrl ? `<div class="demo">Ihre Vorschau-Website: <a href="${esc(d.demoUrl)}">${esc(d.demoUrl)}</a></div>` : ''}

  ${(d.nutzen || []).length ? `<h2>${esc(d.nutzenTitel || 'Was Ihnen die neue Website bringt')}</h2><ul class="nutzen">${list(d.nutzen)}</ul>` : ''}

  ${d.vorschauBild ? `<div class="vorschau"><img src="${esc(vorschauSrc)}"></div><div class="vorschau-unter">Ausschnitt aus Ihrer Vorschau-Website</div>` : ''}

  <div class="seite2">
  <h2>Pakete</h2>
  <div class="pakete">${pakete}</div>

  ${optionen}
  ${ablauf}

  <h2>Konditionen</h2>
  <ul class="kond">${list(konditionen)}</ul>

  <div class="schluss">
    ${d.schluss ? `<p>${nl(d.schluss)}</p>` : ''}
    <p>${nl(d.gruss || 'Viele Grüße\n' + (a.name || ''))}</p>
  </div>

  <div class="annahme-titel">Auftragsbestätigung</div>
  <div class="annahme">
    <div>Gewähltes Paket</div><div>Ort, Datum</div><div>Unterschrift ${esc(e.firma)}</div>
  </div>
  </div>
</body></html>`;

(async () => {
  const htmlFile = outPdf.replace(/\.pdf$/i, '') + '.html';
  fs.mkdirSync(path.dirname(path.resolve(outPdf)), { recursive: true });
  fs.writeFileSync(htmlFile, html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(htmlFile), { waitUntil: 'load' });
  await page.pdf({
    path: outPdf, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: `<div style="font-size:7pt;color:#8a939c;width:100%;text-align:center;font-family:Arial">${esc(a.firma || a.name || '')} · Angebot ${esc(d.angebotsnummer || '')} · Seite <span class="pageNumber"></span> von <span class="totalPages"></span></div>`,
  });
  await browser.close();
  console.log('PDF:', outPdf);
  console.log('HTML:', htmlFile);
})().catch(err => { console.error(err); process.exit(1); });
