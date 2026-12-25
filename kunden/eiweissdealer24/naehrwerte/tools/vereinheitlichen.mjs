// Einheitliche Nährwerttabelle (25.12.2026)
// Aufruf: node vereinheitlichen.mjs <dump.json> <ausgabe-ordner>
// dump.json = Storefront-Export (Gold-Vorlage collection.nwdump): [{h,id,vendor,title,options,body,v:[{id,t,o,nw}]}]
// Ergebnis: plan.json (variantId -> neuer Wert), aenderungen.json, bericht.json, offen-*.json
import fs from 'fs';
const [,, dumpFile, out] = process.argv;
const dump = JSON.parse(fs.readFileSync(dumpFile, 'utf8'));
fs.mkdirSync(out, { recursive: true });
const HEUTE = '2026-12-25';

// ---------- Hilfen ----------
const clean = s => String(s ?? '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/[\u200b\u200c\u200d\ufeff]/g, '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const num = s => parseFloat(String(s).replace(/\s/g, '').replace(',', '.'));
function fmt(x, unit) {
  if (x === 0) return '0';
  const energy = /^(kJ|kcal)$/.test(unit);
  let dec = energy ? 0 : x >= 10 ? 0 : x >= 0.5 ? 1 : 2;
  let r = x.toFixed(dec);
  if (!energy && dec === 2 && +r === 0) return null; // zu klein
  return r.replace('.', ',');
}
// Werte: Dezimalpunkt -> Komma, Tausenderpunkt entfernen, Energie "X kJ / Y kcal"
function normVal(s) {
  let v = clean(s);
  if (v === '') return v;
  v = v.replace(/(\d)\.(\d{3})(?!\d)/g, (m, a, b) => a + b);      // 3.792 mg -> 3792 mg
  v = v.replace(/(\d) (\d{3})(?=\s*(kJ|kcal|mg|g|µg)\b)/g, '$1$2'); // 1 562 kJ -> 1562 kJ
  v = v.replace(/(\d)\.(\d)/g, '$1,$2');                           // 5.0 g -> 5,0 g
  v = v.replace(/(\d)(kJ|kcal|mg|µg|mcg|g|ml)\b/g, '$1 $2');      // 5g -> 5 g
  v = v.replace(/^([\d,]+) ?kJ ?\(([\d,]+) ?kcal\)$/, '$1 kJ / $2 kcal').replace(/^([\d,]+) ?kJ ([\d,]+) ?kcal$/, '$1 kJ / $2 kcal');
  v = v.replace(/\s*kJ\s*\/\s*/g, ' kJ / ').replace(/^<\s*/, '< ').replace(/^>\s*/, '> ');
  v = v.replace(/\bmcg\b/g, 'µg');
  return v;
}
const CORE = ['Energie', 'Fett', 'davon gesättigte Fettsäuren', 'davon einfach ungesättigte Fettsäuren', 'davon mehrfach ungesättigte Fettsäuren', 'Kohlenhydrate', 'davon Zucker', 'davon mehrwertige Alkohole', 'davon Stärke', 'Ballaststoffe', 'Eiweiß', 'Salz'];
const PFLICHT = ['Energie', 'Fett', 'davon gesättigte Fettsäuren', 'Kohlenhydrate', 'davon Zucker', 'Ballaststoffe', 'Eiweiß', 'Salz'];
function normName(n, ctx) {
  let s = clean(n).replace(/^[-–•]\s*/, '');
  let l = s.toLowerCase().replace(/[:*]+$/, '').trim();
  const l2 = l.replace(/\s+\d$/, '').replace(/\*+$/, '').trim();
  if (l2 !== l && /^(davon |)(zucker|fett|salz|eiweiß|kohlenhydrate|ballaststoffe|gesättigte fettsäuren|energie|brennwert)$/.test(l2)) l = l2;
  if (/^(energie|brennwert|energiewert)( \((kj|kcal)[^)]*\))?$/.test(l)) return 'Energie';
  if (/^(fett|fette|fett gesamt)$/.test(l)) return 'Fett';
  if (/^(davon )?gesättigte( fettsäuren)?$/.test(l)) return 'davon gesättigte Fettsäuren';
  if (/^(davon )?einfach ungesättigte( fettsäuren)?$/.test(l)) return 'davon einfach ungesättigte Fettsäuren';
  if (/^(davon )?mehrfach ungesättigte( fettsäuren)?$/.test(l)) return 'davon mehrfach ungesättigte Fettsäuren';
  if (/^(kohlenhydrate?)$/.test(l)) return 'Kohlenhydrate';
  if (/^davon zucker$/.test(l) || (l === 'zucker' && ctx.hasKh)) return 'davon Zucker';
  if (/^(davon )?mehrwertige alkohole( \(polyole\))?$/.test(l) || l === 'davon polyole') return 'davon mehrwertige Alkohole';
  if (/^(davon )?stärke$/.test(l)) return 'davon Stärke';
  if (/^(ballaststoffe|ballststoffe)$/.test(l)) return 'Ballaststoffe';
  if (/^(eiweiß|eiweiss|protein|proteine)$/.test(l)) return 'Eiweiß';
  if (/^salz$/.test(l)) return 'Salz';
  return s.replace(/[:]+$/, '');
}
// Skalieren aller "Zahl Einheit"-Paare
function scale(s, f) {
  if (s == null || s === '' || s === '–') return null;
  if (!/\d/.test(s)) return null;
  let bad = false;
  const r = s.replace(/(\d+(?:,\d+)?)\s*(kJ|kcal|mg|µg|g|ml|IE|KBE|Mrd\.? KBE)\b/g, (m, a, u) => {
    let x = num(a) * f;
    if (f !== 1 && u === 'mg' && x >= 1000) { x /= 1000; u = 'g'; }
    else if (f !== 1 && u === 'µg' && x >= 1000) { x /= 1000; u = 'mg'; }
    const t = fmt(x, u);
    if (t === null) { bad = true; return m; }
    return t + ' ' + u;
  });
  if (bad) return null;
  // Zahlen ohne Einheit (außer %) -> nicht rechnen
  const rest = r.replace(/(\d+(?:,\d+)?)\s*(kJ|kcal|mg|µg|g|ml|IE|KBE|%)/g, '');
  if (/\d/.test(rest.replace(/\([^)]*\)/g, ''))) return null;
  return r;
}
// Portionsgröße aus Text: {menge:Zahl, einheit, label}
function portionAus(t) {
  if (!t) return null;
  t = clean(t);
  let m = t.match(/(\d+)\s*[x×]\s*(\d+(?:,\d+)?)\s*(g|ml)(?:\s*=\s*(\d+(?:,\d+)?)\s*(g|ml))?/);
  if (m) { const x = m[4] ? num(m[4]) : num(m[1]) * num(m[2]); return { menge: x, einheit: m[3], label: m[4] ? m[4] + ' ' + m[5] : `${m[1]} × ${m[2]} ${m[3]}` }; }
  m = t.match(/(\d+(?:,\d+)?)\s*(g|ml)\b/);
  if (m) return { menge: num(m[1]), einheit: m[2], label: m[1] + ' ' + m[2] };
  return null;
}
const MILCH = /milch/i;

// ---------- Hinweise bereinigen ----------
const DROP = [/^angaben laut händler/i, /händler/i, /herstellername/i, /^herstellerprodukt/i, /etikett/i, /pdf/i, /herstellerseite/i, /bezeichnungen übersetzt/i, /englisch/i, /britisch/i, /französisch/i, /sorte beim hersteller/i, /^name bei/i, /^nrv\s*=|nrv =|nrv –|^\*nrv/i, /^%-angaben/i, /salz berechnet/i, /^zeilen ohne portionswert/i, /^ab „/i, /vor veröffentlichung/i, /vertriebsquelle/i, /länderauswahl/i, /ean /i, /schreibweise/i, /restposten/i, /ausverkauft/i, /^achtung/i, /webtabelle/i, /^der hersteller gibt zusätzlich/i, /^die zeile/i, /„pro100“/i, /^werte (von|vom|aus)/i, /^kein etikett/i, /nicht übernommen/i, /zeigt für alle/i, /dieselbe tabelle/i, /^das verlinkte/i, /beim händler/i, /rechnerisch/i, /werte für das unzubereitete/i, /^hersteller (gibt|nennt)/i, /^der hersteller (gibt|nennt)/i, /^nährwerttabelle des herstellers/i, /^etikett nennt/i, /^\*\* =/, /^herstellerangaben/i, /^dosis:/i, /barebells|freigegeben/i, /der hersteller schreibt/i, /^1 sprühstoß entspricht/i, /^die werte stehen/i, /sinob/i, /olimpsport|identisch mit der herstellertabelle/i, /^nur pro 100 g/i, /^an dieser stelle/i, /beim hersteller nicht angegeben/i, /^tabelle nur/i, /im verhältnis/i, /^nur wirkstoffe/i, /^keine (nährwerte|angaben) zu energie/i, /^produkt bei/i, /^eiweißgehalt/i, /cherry“|magnesiumformen/i, /webwerte/i, /^phyllanthus/i, /natrium (nur|weniger)/i, /eiweißgehalt berechnet/i, /^die max\. tagesportion/i, /^tagesportion =/i, /^die tagesportion/i, /^bcaas ca/i, /^l-leucin, l-isoleucin/i, /^arginin hcl/i, /werden statt/i, /^das angerichtete getränk/i, /^aminosäuren sind/i, /^der vitamingehalt/i, /^wird die empfohlene|^bei einhaltung|^in der empfohlenen/i, /^1 keks|^1 packung/i];
const KEEP_HINT = [/unvollständig/i, /koffein/i, /laktosefrei/i, /maltit|abführend/i, /konzentrat gut schütteln/i, /werte pro 100 ml konzentrat/i, /^zubereitung/i, /verdünnungsverhältnis/i, /verzehrempfehlung/i, /zuckerfrei|zuckerarm/i];
function hinweisTeile(h) {
  if (!h) return [];
  // in Sätze / ·-Teile zerlegen (Punkte in Zahlen und Abkürzungen schonen)
  const parts = [];
  h = clean(h).replace(/Herstellerprodukt:[^“]*“[^“]*“[^.]*\./g, '').replace(/z\. B\./g, 'z§ B§').replace(/i\. Tr\./g, 'i§ Tr§');
  for (const seg of h.split(/\s+·\s+/)) {
    for (const seg2 of seg.split(/;\s+/)) seg2.replace(/\.\s+nrv\b/g, '. NRV').replace(/(ca|max|z\. B|i\. Tr|bzw|usw|inkl|ggf)\./g, '$1§').split(/(?<=[.!])\s+(?=[A-ZÄÖÜ„*%\d])/).forEach(x => parts.push(x.replace(/§/g, '.').trim()));
  }
  return parts.filter(Boolean);
}
function bereinigeHinweis(h) {
  const keep = [], drop = [];
  for (let p of hinweisTeile(h)) {
    if (/^(portion(sgröße)?( laut hersteller)?\s*[:=]|1 portion|eine (einzel|tages)?portion|die (max\. )?tagesportion|tagesportion =)/i.test(p)) {
      if (/wasser|milch|flüssigkeit|getränk|×|\d\s*x\s*\d|2 einzelportionen|tagesportion|riegel|cookie|keks|flasche|messlöffel|sprühstoß|cup|kapsel|tablette/i.test(p)) {
        p = p.replace(/^portion(sgröße)?( laut hersteller)?\s*[:=]\s*/i, '1 Portion = ');
        keep.push(p);
      } else drop.push(p);
      continue;
    }
    const k = KEEP_HINT.some(r => r.test(p)) && !/händler|etikett|hersteller(seite|name)/i.test(p);
    if (k || !DROP.some(r => r.test(p))) keep.push(p); else drop.push(p);
  }
  return { keep, drop };
}

// ---------- Zeilen normalisieren ----------
const VTOK = /([<>]?\s*[\d,.]+\s*(?:kJ \/ [\d,.]+ kcal|g|mg|µg|kcal|kJ|ml))/g;
function splitGeklebt(zeilen) {
  const out = [];
  for (const z of zeilen) {
    const m = clean(z.name).match(/^(?!davon)(.+?)\s*(?:[-–>]\s*|\s)(davon .+)$/i);
    const a = clean(z.pro100).match(VTOK), b = z.portion != null ? clean(z.portion).match(VTOK) : null;
    if (m && (a || b) && (!a || a.length === 2) && (!b || b.length === 2)) {
      out.push({ name: m[1], pro100: a ? a[0].trim() : '', ...(b ? { portion: b[0].trim() } : {}) });
      out.push({ name: m[2].replace(/^Davon/, 'davon'), pro100: a ? a[1].trim() : '', ...(b ? { portion: b[1].trim() } : {}) });
    } else out.push(z);
  }
  return out;
}
function normZeilen(zeilen) {
  zeilen = splitGeklebt(zeilen);
  const hasKh = zeilen.some(z => /^kohlenhydrat/i.test(clean(z.name)));
  const rows = zeilen.map(z => {
    const name = normName(z.name, { hasKh });
    const r = { name, pro100: normVal(z.pro100) };
    if (z.portion != null && clean(z.portion) !== '') r.portion = normVal(z.portion);
    if (z.nrv != null && clean(z.nrv) !== '') r.nrv = normVal(z.nrv).replace(/\s*%$/, ' %');
    // eingerückt: "davon …" ergibt sich aus dem Namen; einzug nur für andere Unterzeilen speichern
    const sub = z.einzug === true || /^[-–]\s/.test(clean(z.name));
    if (sub && !/^davon /i.test(name)) r.einzug = true;
    return r;
  });
  // Kernzeilen in fester Reihenfolge, eingerückte Zusatzzeilen bleiben an ihrer Kernzeile
  const groups = []; let cur = null;
  for (const r of rows) {
    if (CORE.includes(r.name)) { cur = { core: r.name, rows: [r] }; groups.push(cur); }
    else if (cur && (r.einzug || /^davon /i.test(r.name)) && cur.core) cur.rows.push(r);
    else { cur = { core: null, rows: [r] }; groups.push(cur); if (!r.einzug) cur = cur; }
  }
  const coreG = CORE.map(c => groups.find(g => g.core === c)).filter(Boolean);
  const dup = CORE.filter(c => groups.filter(g => g.core === c).length > 1);
  const extra = groups.filter(g => !g.core);
  return { zeilen: [...coreG, ...extra].flatMap(g => g.rows), dup };
}

// ---------- Eintrag normalisieren ----------
const report = { abweichungen: {}, portionFehlt: [], umgerechnetPortion: 0, umgerechnet100: 0, hinweisGeaendert: 0, probleme: [] };
function zaehle(k, h) { (report.abweichungen[k] = report.abweichungen[k] || new Set()).add(h); }
function normEintrag(nw0, handle, ctx = {}) {
  let nw = nw0;
  const alt = JSON.stringify(nw);
  const n = { bezug: clean(nw.bezug) || '100 g' };
  const { keep, drop } = bereinigeHinweis(nw.hinweis);
  if (drop.length) zaehle('interne Hinweise / Quellen-Dopplungen', handle);
  let hinweis = [...keep];
  const hinweisExtra = []; let nwFertig = false;
  // Abweichungen erfassen
  const names = nw.zeilen.map(z => clean(z.name));
  if (names.some((x, i) => normName(x, { hasKh: true }) !== x)) zaehle('andere Zeilennamen', handle);
  if (nw.zeilen.some(z => /\d\.\d/.test(z.pro100 + ' ' + (z.portion || '')))) zaehle('Punkt statt Komma / Tausenderpunkt', handle);
  if (nw.zeilen.some(z => z.nrv)) zaehle('NRV-Spalte', handle);
  if (!nw.zeilen.some(z => /^(energie|brennwert|energiewert)/i.test(clean(z.name)))) zaehle('keine Energiezeile', handle);
  if (nw.zeilen.some(z => /kJ\/|kJ \/\S|\/ ?\d+ ?kcal/.test(z.pro100) && !/ kJ \/ /.test(z.pro100))) zaehle('Energie-Schreibweise', handle);
  let roh = nw.zeilen;
  const fp = roh.find(z => /^pro (fertiger )?portion \(\d+(,\d+)? ?(ml|g)\)$/i.test(clean(z.name)));
  if (fp && !nw.portion && !roh.some(z => z.portion)) {
    const menge = clean(fp.name).match(/\((\d+(?:,\d+)? ?(?:ml|g))\)/)[1];
    const kcal = clean(fp.pro100).match(/([\d,]+) ?kcal/), salz = clean(fp.pro100).match(/([\d,]+) ?g Salz/i);
    roh = roh.filter(z => z !== fp).map(z => ({ ...z }));
    const e = roh.find(z => /^energie/i.test(clean(z.name))), sz = roh.find(z => /^salz$/i.test(clean(z.name)));
    if (kcal && e) e.portion = kcal[1] + ' kcal';
    if (salz && sz) sz.portion = salz[1] + ' g';
    nw = { ...nw, zeilen: roh, portion: menge };
    hinweisExtra.push('1 Portion = ' + menge + ' fertiges Getränk');
    nwFertig = true;
  }
  const infoRows = roh.filter(z => /^(portion|pro (fertiger )?portion.*|pro sprühstoß.*|1 portion.*)$/i.test(clean(z.name)));
  if (infoRows.length) {
    roh = roh.filter(z => !infoRows.includes(z));
    for (const z of infoRows) hinweisExtra.push(/^portion$/i.test(clean(z.name)) ? '1 Portion = ' + clean(z.pro100) : clean(z.name).replace(/^pro /i, 'Pro ') + ': ' + clean(z.pro100));
  }
  const { zeilen, dup } = normZeilen(roh);
  if (dup.length) report.probleme.push({ handle, problem: 'doppelte Kernzeile ' + dup.join(', ') });
  if (JSON.stringify(zeilen.map(z => z.name)) !== JSON.stringify(nw.zeilen.map(z => normName(z.name, { hasKh: true })))) zaehle('andere Reihenfolge', handle);
  if (PFLICHT.some(p => !zeilen.find(z => z.name === p))) zaehle('fehlende Pflichtzeilen (→ „–“)', handle);

  // Bezug / Portion
  let portionInfo = null;
  const bz = n.bezug.toLowerCase();
  const is100 = /^100 ?(g|ml)$/.test(bz);
  if (/^100 ?ml konzentrat/.test(bz)) {
    n.bezug = '100 ml';
    if (!hinweis.some(x => /konzentrat/i.test(x) && /100 ml/.test(x))) hinweis.unshift('Werte pro 100 ml Konzentrat');
  } else if (!is100) {
    // nur Portionswerte (Booster, Kapseln …) -> Portion bekannt?
    const p = portionAus(n.bezug);
    zaehle('nur Portionswerte (Booster/Wirkstoffe)', handle);
    if (zeilen.some(z => z.portion)) report.probleme.push({ handle, problem: 'Bezug ' + n.bezug + ' mit zweiter Spalte' });
    if (p) {
      const f = 100 / p.menge;
      n.bezug = '100 ' + p.einheit; n.portion = p.label;
      for (const z of zeilen) { z.portion = z.pro100; const s = scale(z.pro100, f); z.pro100 = s ?? '–'; if (s) report.umgerechnet100++; }
      portionInfo = { umgerechnet: '100' };
      if (/tages/i.test(nw.bezug) && !hinweis.some(x => /tages/i.test(x))) hinweis.unshift('Portion = Tagesportion (' + p.label + ')');
    } else {
      n.bezug = '100 g';
      const inner = clean(nw.bezug).match(/^1 Portion \((.+)\)$/);
      if (inner) n.portion = inner[1];
      for (const z of zeilen) { z.portion = z.pro100; z.pro100 = '–'; }
      report.portionFehlt.push({ handle, kapseln: /kapsel|tablette|softgel|beutel/i.test(nw.bezug), grund: 'nur Portionswerte ohne Grammangabe: ' + nw.bezug });
    }
  }
  if (!n.portion) {
    let ptext = clean(nw.portion);
    let p = portionAus(ptext);
    let quelleText = ptext;
    if (!p) {
      const h = clean(nw.hinweis);
      const m = h.match(/Portionsgröße:\s*(\d+(?:,\d+)?\s*(?:g|ml))/) || h.match(/Portion(?: laut Hersteller)?:\s*(\d+(?:,\d+)?\s*(?:g|ml))/) || h.match(/Portion\s*=\s*(?:1|halber) \w+ \((\d+(?:,\d+)?\s*(?:g|ml))\)/) || h.match(/(?:Eine|1) (?:Einzel)?[Pp]ortion entspricht (\d+(?:,\d+)?\s*g)/) || h.match(/Portion\s*=\s*(\d+(?:,\d+)?\s*(?:g|ml))/);
      if (m) { p = portionAus(m[1]); quelleText = clean(h.match(/Portion[^.·]*/)?.[0] || ''); }
    }
    if (p) {
      n.portion = p.label;
      const lang = ptext && ptext !== p.label ? ptext : null;
      if (lang && !hinweis.some(x => x.includes(lang) || /wasser|milch|zubereitung|riegel|cookie|keks|flasche|sprühstoß|tagesportion|einzelportion|1 portion =/i.test(x))) hinweis.unshift('1 Portion = ' + lang);
      const milch = nwFertig || MILCH.test(ptext) || MILCH.test(quelleText) || /inkl\. milch/i.test(nw.hinweis || '');
      const fehlt = zeilen.filter(z => !z.portion && z.pro100 && z.pro100 !== '–');
      if (fehlt.length && !milch && is100) {
        let k = 0;
        for (const z of fehlt) { const s = scale(z.pro100, p.menge / 100); if (s) { z.portion = s; k++; } }
        if (k) { report.umgerechnetPortion++; portionInfo = { umgerechnet: 'portion', zeilen: k }; }
      } else if (fehlt.length && milch) report.probleme.push({ handle, problem: 'Portionswerte inkl. Milch – fehlende Portionswerte nicht gerechnet' });
    } else if (ptext) {
      n.portion = ptext;
    } else if (!zeilen.some(z => z.portion)) {
      report.portionFehlt.push({ handle, grund: 'keine Portionsgröße angegeben' });
    }
  } else if (n.portion && is100 === false) { /* schon gesetzt */ }
  // Kurze Portionsangabe im Kopf: Rest in den Hinweis
  if (n.portion) {
    const p = portionAus(n.portion);
    if (p && n.portion !== p.label) { if (!hinweis.some(x => x.includes(n.portion) || /wasser|milch|zubereitung|riegel|cookie|keks|flasche|sprühstoß|tagesportion|einzelportion|1 portion =/i.test(x))) hinweis.unshift('1 Portion = ' + n.portion); n.portion = p.label; }
  }
  if (!zeilen.some(z => z.portion) && n.portion) zaehle('Portionsgröße ohne Portionswerte', handle);
  if (!nw.portion && !nw.zeilen.some(z => z.portion)) zaehle('fehlende Portionsspalte', handle);
  n.zeilen = zeilen;
  hinweis.unshift(...hinweisExtra);
  const kernWerte = zeilen.filter(z => PFLICHT.includes(z.name) && /\d/.test(z.pro100 + (z.portion || ''))).length;
  if (!kernWerte && !hinweis.some(x => /unvollständig|keine angaben/i.test(x))) hinweis.push('Keine Angaben zu Energie und Nährstoffen, nur Wirkstoffe');
  // Hinweise zusammenführen, Dopplungen raus
  hinweis = [...new Set(hinweis.map(x => x.replace(/[.\s]+$/, '').replace(/^./, c => c.toUpperCase())))].filter(Boolean);
  if (hinweis.length) n.hinweis = hinweis.join(' · ');
  if (clean(nw.hinweis) !== (n.hinweis || '')) report.hinweisGeaendert++;
  for (const k of ['quelle', 'stand', 'quelle_typ', 'alle']) if (nw[k] !== undefined) n[k] = nw[k];
  return { n, changed: JSON.stringify(n) !== alt, drop };
}

// ---------- Beschreibungstabellen ----------
function tabellen(html) {
  return (html.match(/<table[\s\S]*?<\/table>/gi) || []).map(t => (t.match(/<tr[\s\S]*?<\/tr>/gi) || []).map(tr => (tr.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi) || []).map(c => clean(c.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')))));
}
function parseBeschreibung(html, ctx) {
  const ts = tabellen(html);
  if (!ts.length) return { fehler: 'keine Tabelle' };
  if (ts.length > 1) return { fehler: ts.length + ' Tabellen' };
  let t = ts[0].filter(r => r.some(c => c));
  while (t.length && t[0].length === 1) t = t.slice(1); // Info-Zeilen über dem Kopf
  if (t.length < 2) return { fehler: 'zu wenige Zeilen' };
  let head = t[0];
  const maxLen = Math.max(...t.slice(1).map(r => r.length));
  if (head.length === maxLen - 1 && head.every(c => /100|portion|kapsel|tablette|nrv|%|riegel|messl|tages|pro /i.test(c))) head = ['', ...head];
  if (ctx.sorten.length > 1 && ctx.sorten.some(f => f && head[0].toLowerCase().includes(f.toLowerCase()))) return { fehler: 'Tabelle gilt nur für eine bestimmte Sorte' };
  const cols = { p100: -1, por: -1, nrv: -1 };
  let portionLabel = null, bezug = null;
  for (let i = 1; i < head.length; i++) {
    const h = head[i].toLowerCase();
    if (/nrv|%|rm\b|referenz/.test(h)) { if (cols.nrv >= 0) return { fehler: 'mehrere NRV-Spalten' }; cols.nrv = i; }
    else if (/100\s*(g|ml)/.test(h)) { if (cols.p100 >= 0) return { fehler: 'mehrere 100-g-Spalten' }; cols.p100 = i; bezug = /ml/.test(h) ? '100 ml' : '100 g'; }
    else if (/portion|kapsel|tablette|riegel|messl|tages|pro\s*\d|serving|stück|beutel|flasche|shot|dosis/.test(h)) { if (cols.por >= 0) return { fehler: 'mehrere Portionsspalten' }; cols.por = i; portionLabel = head[i]; }
    else if (h === '') continue;
    else return { fehler: 'unbekannte Spalte „' + head[i] + '“' };
  }
  if (cols.p100 < 0 && cols.por < 0) return { fehler: 'kein erkennbarer Spaltenkopf' };
  const zeilen = [];
  for (const r of t.slice(1)) {
    if (!r[0]) return { fehler: 'Zeile ohne Namen' };
    if (/^\*|^†/.test(r[0]) && !r.slice(1).some(c => /\d/.test(c))) continue;
    if (r.length > head.length) return { fehler: 'Zeile mit mehr Zellen als Kopf (zusammengeklebt?)' };
    if (r.slice(1).some(c => /pro portion|nrv|pro 100|referenz/i.test(c))) return { fehler: 'zweiter Tabellenkopf mitten in der Tabelle' };
    const z = { name: r[0], pro100: cols.p100 >= 0 ? (r[cols.p100] || '') : '' };
    if (cols.por >= 0 && r[cols.por]) z.portion = r[cols.por];
    if (cols.nrv >= 0 && r[cols.nrv] && /\d/.test(r[cols.nrv])) z.nrv = r[cols.nrv];
    if (/^[-–]\s/.test(r[0])) z.einzug = true;
    zeilen.push(z);
  }
  // Plausibilität: Kernzeilen mit falscher Einheit
  for (const z of zeilen) {
    const n = normName(z.name, { hasKh: true });
    for (const v of [z.pro100, z.portion]) {
      if (!v) continue;
      if (n === 'Energie' && !/kj|kcal/i.test(v)) return { fehler: 'Energie ohne kJ/kcal' };
      if (['Fett', 'davon gesättigte Fettsäuren', 'Kohlenhydrate', 'davon Zucker', 'Ballaststoffe', 'Eiweiß', 'Salz'].includes(n) && !/^\s*[<>~]?\s*[\d.,]+\s*g$/i.test(v.trim()) && !/^0$/.test(v.trim())) return { fehler: `unplausible Einheit „${n}: ${v}“` };
    }
  }
  // Portion aus Kopf
  let portion = null;
  if (portionLabel) {
    const p = portionAus(portionLabel);
    const k = portionLabel.match(/(\d+)\s*(kapseln?|tabletten?|riegel|messlöffel|beutel|stück|softgels?|presslinge?|sticks?)/i) || portionLabel.match(/\b(kapsel|tablette|beutel|riegel)\b/i);
    portion = p ? p.label : k ? (k[2] ? k[1] + ' ' + k[2] : '1 ' + k[1]) : null;
  }
  const nw = { bezug: bezug || '100 g', zeilen };
  if (portion) nw.portion = portion;
  // Plausibilität: Energie pro Portion passt zur Portionsgröße?
  const pa = portion && portionAus(portion);
  const en = zeilen.find(z => normName(z.name, { hasKh: true }) === 'Energie');
  if (pa && en && en.portion && cols.p100 >= 0) {
    const k1 = num((normVal(en.pro100).match(/([\d,]+) kcal/) || normVal(en.pro100).match(/([\d,]+) kJ/) || [])[1]);
    const k2 = num((normVal(en.portion).match(/([\d,]+) kcal/) || normVal(en.portion).match(/([\d,]+) kJ/) || [])[1]);
    if (k1 > 0 && k2 >= 0 && Math.abs(k2 / k1 - pa.menge / 100) > 0.1 * (pa.menge / 100) + 0.01) return { fehler: `Portionsgröße im Kopf (${portion}) passt nicht zu den Portionswerten` };
  }
  if (portionLabel && /milch|wasser|zubereit/i.test(portionLabel)) nw.hinweis = 'Werte pro ' + clean(portionLabel.replace(/^pro\s+/i, '').replace(/\*+$/, '').replace(/\s+\d$/, ''));
  if (cols.p100 < 0) { // nur Portionsspalte -> als Bezug behandeln (Umrechnung in normEintrag)
    nw.bezug = portion ? '1 Portion (' + portion + ')' : '1 Portion'; delete nw.portion;
    for (const z of zeilen) { z.pro100 = z.portion || ''; delete z.portion; }
  }
  return { nw };
}

// Wo steht die erste Tabelle? (gleiche Logik wie snippets/ed24-product-info.liquid)
function tabellenLage(body) {
  const chunks = body.split('<p>'); let cur = '';
  for (let i = 0; i < chunks.length; i++) {
    const ch = chunks[i];
    if (i > 0) {
      const inner = ch.split('</p>')[0], t = inner.replace(/<[^>]+>/g, '').trim(), ins = inner.trim();
      const head = t.length > 1 && t.length < 70 && (t.endsWith(':') || (ins.startsWith('<strong>') && ins.endsWith('</strong>')));
      if (head) { const l = t.toLowerCase(); let g = '';
        if (/einnahm|verzehr|anwendung|dosierung|zubereitung/.test(l)) g = 'ein'; else if (/hrwert|hwert|hrstoff|aminos|vitaminbilanz/.test(l)) g = 'nae'; else if (/zutat|inhaltsstoff/.test(l)) g = 'zut'; else if (/hinweis|allergi|sicherheit|warnung/.test(l)) g = 'hin';
        if (g) cur = g; }
    }
    if (/<table/i.test(ch)) return cur || 'intro';
  }
  return 'keine';
}
// ---------- Hauptlauf ----------
const plan = {}, aenderungen = [], backup = {}, offenTabellen = [], uebernommen = [];
const flavIdx = p => { const i = (p.options || []).findIndex(o => /geschmack|sorte|aroma|farbe|design|flavo/i.test(o)); return i >= 0 ? i : (p.options.length === 1 ? 0 : -1); };
let tabellenAngeglichen = 0;
for (const p of dump) {
  const fi = flavIdx(p);
  const fl = v => fi >= 0 ? v.o[fi] : '';
  const mit = p.v.filter(v => v.nw && v.nw.zeilen);
  for (const v of mit) {
    backup[v.id] = { handle: p.h, variante: v.t, wert: v.nw };
    const { n, changed } = normEintrag(v.nw, p.h);
    tabellenAngeglichen++;
    if (changed) { plan[v.id] = n; aenderungen.push({ handle: p.h, id: v.id, variante: v.t }); }
  }
  // Varianten ohne eigene/gleiche-Sorte-Werte?
  const fls = new Set(mit.filter(v => !v.nw.alle).map(fl));
  const ohne = p.v.filter(v => !(v.nw && v.nw.zeilen) && !(fi >= 0 && fls.has(fl(v))) && !(fi < 0 && mit.length));
  if (!ohne.length || mit.some(v => v.nw.alle)) continue;
  if (!/<table/i.test(p.body)) continue;
  const lage = tabellenLage(p.body);
  if (lage !== 'nae') { offenTabellen.push({ handle: p.h, titel: p.title, grund: 'Tabelle steht nicht im Abschnitt „Nährwerte“ (' + lage + ')', mitMetafeld: mit.length }); continue; }
  const r = parseBeschreibung(p.body, { sorten: fi >= 0 ? [...new Set(p.v.map(fl))] : [] });
  if (r.fehler) { offenTabellen.push({ handle: p.h, titel: p.title, grund: r.fehler, mitMetafeld: mit.length }); continue; }
  const nw = { ...r.nw, quelle: '', stand: HEUTE, quelle_typ: 'beschreibung', alle: true };
  const { n } = normEintrag(nw, p.h);
  n.quelle = ''; n.quelle_typ = 'beschreibung'; n.stand = HEUTE; n.alle = true;
  const traeger = ohne[0];
  plan[traeger.id] = n; uebernommen.push({ handle: p.h, id: traeger.id, variante: traeger.t, mitMetafeld: mit.length, zeilen: n.zeilen.length });
}
const ab = Object.fromEntries(Object.entries(report.abweichungen).map(([k, s]) => [k, s.size]));
fs.writeFileSync(out + '/plan.json', JSON.stringify(plan));
fs.writeFileSync(out + '/backup.json', JSON.stringify(backup, null, 1));
fs.writeFileSync(out + '/bericht.json', JSON.stringify({ tabellenMitMetafeld: tabellenAngeglichen, geaendert: aenderungen.length, ausBeschreibung: uebernommen.length, umgerechnetPortion: report.umgerechnetPortion, umgerechnet100Eintraege: report.umgerechnet100, hinweisGeaendert: report.hinweisGeaendert, abweichungen: ab, abweichungenProdukte: Object.fromEntries(Object.entries(report.abweichungen).map(([k, s]) => [k, [...s]])), probleme: report.probleme }, null, 1));
fs.writeFileSync(out + '/offen-portion.json', JSON.stringify(report.portionFehlt, null, 1));
fs.writeFileSync(out + '/offen-tabellen.json', JSON.stringify(offenTabellen, null, 1));
fs.writeFileSync(out + '/uebernommen.json', JSON.stringify(uebernommen, null, 1));
console.log({ tabellenAngeglichen, geaendert: aenderungen.length, ausBeschreibung: uebernommen.length, offenTabellen: offenTabellen.length, portionFehlt: report.portionFehlt.length, umgerechnetPortion: report.umgerechnetPortion, probleme: report.probleme.length, bytes: JSON.stringify(plan).length });
console.log(ab);
