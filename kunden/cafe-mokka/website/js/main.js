/* =====================================================================
   Café Mokka – Demo-Website · Skript
   Ohne Bibliotheken, ohne externe Requests.
   ===================================================================== */
(() => {
'use strict';
const H = document.documentElement;
H.classList.remove('no-js'); H.classList.add('js');

/* ---------- Bewegung: System-Einstellung + eigener Schalter ---------- */
const mq = matchMedia('(prefers-reduced-motion: reduce)');
let gespeichert = null;
try { gespeichert = localStorage.getItem('mokka-ruhig'); } catch (e) { /* Speicher gesperrt: egal */ }
let ruhig = gespeichert === null ? mq.matches : gespeichert === '1';
H.classList.toggle('ruhig', ruhig);

/* ---------- Lokal per Doppelklick (file://): Ordner-Links auf index.html ---------- */
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href]').forEach(a => {
    const h = a.getAttribute('href');
    if (/^(https?:|mailto:|tel:|#)/.test(h)) return;
    const [pfad, hash] = h.split('#');
    if (pfad === '' ) return;
    if (pfad.endsWith('/')) a.setAttribute('href', pfad + 'index.html' + (hash !== undefined ? '#' + hash : ''));
  });
}

/* ---------- Öffnungszeiten & Live-Status (Europe/Berlin) ---------- */
// [PRÜFEN] Zeiten laut bestehender Website. Minuten ab 0:00 Uhr. 0 = Sonntag.
const ZEITEN = { 2: [690, 1050], 3: [690, 1050], 4: [690, 1050], 5: [690, 1050], 6: [750, 1050] };
// [FEHLT] Tage, an denen sicher GESCHLOSSEN ist (Betriebsferien, Feiertage), als 'JJJJ-MM-TT', z. B. '2026-12-24'
const AUSNAHMEN = [];
// [FEHLT] Feiertage, an denen die Inhaberin sicher GEÖFFNET hat (normale Zeiten), z. B. '2027-05-01'
const OFFEN_TROTZ_FEIERTAG = [];
// Solange die Inhaberin ihre Tage nicht genannt hat: an gesetzlichen Feiertagen in MV
// (und Heiligabend/Silvester) KEINEN sicheren Status zeigen, sondern ans Telefon verweisen.
function ostersonntag(j) {
  const a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mon = Math.floor((h + l - 7 * m + 114) / 31), tag = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(j, mon - 1, tag));
}
const feiertagCache = {};
function feiertageMV(j) {
  if (feiertagCache[j]) return feiertagCache[j];
  const o = ostersonntag(j), plus = n => { const d = new Date(o); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const t = {};
  [[j + '-01-01', 'Neujahr'], [j + '-03-08', 'Frauentag'], [plus(-2), 'Karfreitag'], [plus(1), 'Ostermontag'], [j + '-05-01', 'Tag der Arbeit'],
   [plus(39), 'Christi Himmelfahrt'], [plus(50), 'Pfingstmontag'], [j + '-10-03', 'Tag der Deutschen Einheit'], [j + '-10-31', 'Reformationstag'],
   [j + '-12-25', '1. Weihnachtstag'], [j + '-12-26', '2. Weihnachtstag']].forEach(([d, n]) => t[d] = { kurz: 'Feiertag', lang: 'Feiertag (' + n + ')' });
  t[j + '-12-24'] = { kurz: 'Heiligabend', lang: 'Heiligabend' };
  t[j + '-12-31'] = { kurz: 'Silvester', lang: 'Silvester' };
  return (feiertagCache[j] = t);
}
// liefert {kurz, lang}, wenn der Tag unsicher ist (Feiertag, sonst geöffnet, nicht bestätigt)
function unsicher(d) {
  const k = iso(d);
  if (AUSNAHMEN.includes(k) || OFFEN_TROTZ_FEIERTAG.includes(k) || !ZEITEN[d.getUTCDay()]) return null;
  return feiertageMV(d.getUTCFullYear())[k] || null;
}
const KURZ = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const LANG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

function jetztBerlin() {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const g = t => (p.find(x => x.type === t) || {}).value;
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
  const d = new Date(Date.UTC(+g('year'), +g('month') - 1, +g('day')));
  return { wd, min: (+g('hour') % 24) * 60 + +g('minute'), d };
}
const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function offenAm(d) { return AUSNAHMEN.includes(iso(d)) ? null : ZEITEN[d.getUTCDay()] || null; }
const iso = d => d.toISOString().slice(0, 10);

function status() {
  const { wd, min, d } = jetztBerlin();
  const z = offenAm(d);
  if (AUSNAHMEN.includes(iso(d)) && ZEITEN[wd]) return { offen: false, kurz: 'Heute geschlossen', lang: 'Heute haben wir geschlossen.' };
  const fh = unsicher(d);
  if (fh) return { offen: false, unsicher: true, kurz: fh.kurz + ' – bitte kurz anrufen', lang: 'Heute ist ' + fh.lang + '. Ob wir geöffnet haben, erfahren Sie am Telefon: 0178 4080619.' };
  if (z && min >= z[0] && min < z[1]) return { offen: true, kurz: 'Geöffnet · bis ' + hhmm(z[1]), lang: 'Jetzt geöffnet, noch bis ' + hhmm(z[1]) + ' Uhr. Kommen Sie vorbei.' };
  if (z && min < z[0]) return { offen: false, kurz: 'Heute ab ' + hhmm(z[0]), lang: 'Heute öffnen wir um ' + hhmm(z[0]) + ' Uhr.' };
  for (let i = 1; i <= 21; i++) {
    const n = new Date(d); n.setUTCDate(n.getUTCDate() + i);
    const zz = offenAm(n);
    const fn = unsicher(n);
    if (fn) {
      const t = n.getUTCDay();
      return { offen: false, unsicher: true, kurz: 'Geschlossen · ' + (i === 1 ? 'morgen' : KURZ[t]) + ' ' + fn.kurz + ', bitte anrufen', lang: 'Gerade geschlossen. ' + (i === 1 ? 'Morgen' : 'Am ' + LANG[t]) + ' ist ' + fn.lang + ' – ob wir dann geöffnet haben, erfahren Sie am Telefon: 0178 4080619.' };
    }
    if (zz) {
      const t = n.getUTCDay();
      return { offen: false, kurz: 'Geschlossen · ' + (i === 1 ? 'morgen' : KURZ[t]) + ' ab ' + hhmm(zz[0]), lang: 'Gerade geschlossen. Wieder da: ' + (i === 1 ? 'morgen' : LANG[t]) + ' ab ' + hhmm(zz[0]) + ' Uhr.' };
    }
  }
  return { offen: false, kurz: 'Öffnungszeiten', lang: 'Öffnungszeiten' };
}
function zeigeStatus() {
  const s = status();
  // nur schreiben, wenn sich etwas ändert (sonst sagt der Screenreader die Live-Region jede Minute neu an)
  document.querySelectorAll('[data-status]').forEach(e => {
    e.classList.toggle('offen', s.offen); e.classList.toggle('unsicher', !!s.unsicher);
    const t = e.querySelector('span'); if (t && t.textContent !== s.kurz) t.textContent = s.kurz;
  });
  document.querySelectorAll('[data-live]').forEach(e => { if (e.textContent !== s.lang) e.textContent = s.lang; e.classList.toggle('offen', s.offen); });
}
zeigeStatus(); setInterval(zeigeStatus, 60000);

// heutigen Tag in der Tabelle einkringeln
(() => {
  const { wd } = jetztBerlin();
  document.querySelectorAll('[data-zeiten] tr[data-tag="' + wd + '"]').forEach(tr => {
    tr.classList.add('heute');
    const th = tr.querySelector('th');
    th.insertAdjacentHTML('beforeend', '<svg class="kreis" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M8,24 C2,10 40,2 72,5 C98,8 100,26 86,33 C66,41 18,39 7,29 C2,24 8,15 22,11"/></svg>');
    th.insertAdjacentHTML('beforeend', '<span class="sr"> (heute)</span>');
  });
})();
// Kalenderwoche (ISO 8601)
(() => {
  const t = new Date(jetztBerlin().d);
  const tag = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - tag + 3);
  const f = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  const kw = 1 + Math.round(((t - f) / 864e5 - 3 + ((f.getUTCDay() + 6) % 7)) / 7);
  document.querySelectorAll('[data-kw]').forEach(e => e.textContent = 'KW ' + kw);
})();

/* ---------- Sichtbarkeit: Wochenkarte schreibt sich, Kringel ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el.matches('[data-karte]')) [...el.querySelectorAll('li')].forEach((li, i) => setTimeout(() => li.classList.add('geschrieben'), ruhig ? 0 : i * 650));
    else el.classList.add('an');
    io.unobserve(el);
  }), { threshold: .3 });
  document.querySelectorAll('[data-karte],[data-verben],[data-zeiten]').forEach(e => io.observe(e));
} else {
  document.querySelectorAll('[data-karte] li').forEach(li => li.classList.add('geschrieben'));
  document.querySelectorAll('[data-verben],[data-zeiten]').forEach(e => e.classList.add('an'));
}

/* ---------- Kopf blendet sich beim Runterscrollen aus (Handy), Daumenleiste weicht dem Zettel ---------- */
const kopf = document.querySelector('.top');
const daumen = document.querySelector('.daumen');
const schmal = matchMedia('(max-width: 960px)');
let letzteY = scrollY, kopfTick = false;
addEventListener('scroll', () => {
  if (kopfTick) return; kopfTick = true;
  requestAnimationFrame(() => {
    const y = scrollY, runter = y > letzteY + 4, hoch = y < letzteY - 4;
    if (kopf && schmal.matches && !document.body.classList.contains('menue-auf')) {
      if (runter && y > 160) kopf.classList.add('versteckt');
      else if (hoch || y < 160) kopf.classList.remove('versteckt');
    } else if (kopf) kopf.classList.remove('versteckt');
    if (runter || hoch) letzteY = y;
    kopfTick = false;
  });
}, { passive: true });
// Fokus im Kopf (Tastatur): wieder einblenden
kopf && kopf.addEventListener('focusin', () => kopf.classList.remove('versteckt'));
const zettelEl = document.querySelector('.zettel');
if (daumen && zettelEl && 'IntersectionObserver' in window) {
  new IntersectionObserver(es => es.forEach(e => daumen.classList.toggle('weg', e.isIntersecting)), { rootMargin: '0px 0px -30% 0px' }).observe(zettelEl);
}

/* ---------- Mobil-Menü mit Fokus-Falle ---------- */
const menue = document.getElementById('menue');
const auf = document.querySelector('.menue-knopf');
if (menue && auf) {
  const zu = menue.querySelector('.zu-knopf');
  const hinter = [...document.querySelectorAll('body > :not(#menue):not(script):not(svg)')];
  const fokussierbar = () => [...menue.querySelectorAll('a[href],button:not([disabled])')].filter(x => x.offsetParent !== null);
  function oeffnen() {
    menue.hidden = false;
    requestAnimationFrame(() => menue.classList.add('offen'));
    auf.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menue-auf');
    document.body.style.overflow = 'hidden';
    hinter.forEach(el => el.inert = true);
    setTimeout(() => zu.focus(), 30);
  }
  function schliessen(fokusZurueck = true) {
    menue.classList.remove('offen');
    auf.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menue-auf');
    document.body.style.overflow = '';
    hinter.forEach(el => el.inert = false);
    setTimeout(() => { if (!menue.classList.contains('offen')) menue.hidden = true; }, ruhig ? 0 : 460);
    if (fokusZurueck) auf.focus();
  }
  auf.addEventListener('click', oeffnen);
  zu.addEventListener('click', () => schliessen());
  menue.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); schliessen(); return; }
    if (e.key !== 'Tab') return;
    const f = fokussierbar(); if (!f.length) return;
    const erst = f[0], letzt = f[f.length - 1];
    if (e.shiftKey && document.activeElement === erst) { e.preventDefault(); letzt.focus(); }
    else if (!e.shiftKey && document.activeElement === letzt) { e.preventDefault(); erst.focus(); }
  });
  menue.querySelectorAll('a').forEach(a => a.addEventListener('click', () => schliessen(false)));
  schmal.addEventListener('change', e => { if (!e.matches && menue.classList.contains('offen')) schliessen(false); });
}

/* ---------- Anfragezettel (DEMO: sendet nichts) ---------- */
// [PRÜFEN: Spanne mit der Inhaberin klären] Nur technische Grenzen des Reglers, wird nirgends als Kapazität angezeigt.
// Der Regler läuft in 100 Schritten und wird nach rechts gröber (unten 1er-, oben ~3er-Schritte).
const GAESTE_MIN = 1, GAESTE_MAX = 150, REGLER_STUFEN = 100;
const stufeZuGaesten = p => Math.round(GAESTE_MIN + (GAESTE_MAX - GAESTE_MIN) * Math.pow(p / REGLER_STUFEN, 2));
const gaesteZuStufe = n => Math.round(Math.sqrt(Math.max(0, Math.min(1, (n - GAESTE_MIN) / (GAESTE_MAX - GAESTE_MIN)))) * REGLER_STUFEN);
const form = document.querySelector('.anfrage-form');
if (form) {
  const $ = n => form.elements[n];
  const zettel = form.closest('.zettel');
  const regler = form.querySelector('.regler');
  const zahl = $('gaeste');
  const anzeige = form.querySelector('.gaeste-anzeige');
  const sammel = form.querySelector('.fehler-sammel');
  regler.min = 0; regler.max = REGLER_STUFEN; regler.step = 1; regler.value = 0;
  zahl.min = GAESTE_MIN; zahl.value = '';
  regler.classList.add('leer');            // Startzustand: noch nichts gewählt (blass, ohne Füllspur)
  const heute = iso(jetztBerlin().d); $('datum').min = heute;

  function fuellen() {
    regler.style.setProperty('--fuell', (+regler.value / REGLER_STUFEN * 100) + '%');
  }
  function zeigeZahl() {
    const n = parseInt(zahl.value, 10);
    anzeige.textContent = n > 0 ? n + (n === 1 ? ' Gast' : ' Gäste') : '– Gäste';
    regler.setAttribute('aria-valuetext', n > 0 ? anzeige.textContent : 'noch keine Angabe');
  }
  regler.addEventListener('input', () => { regler.classList.remove('leer'); zahl.value = stufeZuGaesten(+regler.value); fuellen(); zeigeZahl(); pruefeLive('gaeste'); });
  zahl.addEventListener('input', () => {
    const n = parseInt(zahl.value, 10);
    if (n > 0) { regler.classList.remove('leer'); regler.value = gaesteZuStufe(n); } else { regler.classList.add('leer'); regler.value = 0; }
    fuellen(); zeigeZahl();
  });
  fuellen(); zeigeZahl();

  function abhaengig() {
    const art = $('art').value || '';
    form.querySelector('.nur-catering').hidden = !art.startsWith('Catering');
    form.querySelector('.nur-sonstiges').hidden = $('anlass').value !== 'Sonstiges';
  }
  form.addEventListener('change', abhaengig); abhaengig();

  const REGELN = {
    art: () => !!$('art').value || 'Bitte wählen Sie, ob Sie im Café feiern oder Catering möchten.',
    anlass: () => !!$('anlass').value || 'Bitte wählen Sie einen Anlass.',
    gaeste: () => parseInt(zahl.value, 10) >= 1 || 'Bitte geben Sie ungefähr an, wie viele Gäste kommen.',
    datum: () => !$('datum').value ? 'Bitte wählen Sie einen Tag.' : ($('datum').value >= iso(jetztBerlin().d) || 'Bitte wählen Sie einen Tag ab heute.'),
    name: () => $('name').value.trim().length > 1 || 'Wie dürfen wir Sie ansprechen?',
    kontakt: () => { const v = $('kontakt').value.trim(); return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || (/^[+(\d][\d\s/()-]{5,}$/.test(v) && v.replace(/\D/g, '').length >= 6) ||'Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse an.'; },
    ds: () => $('ds').checked || 'Bitte setzen Sie noch das Häkchen beim Datenschutz.'
  };
  let versucht = false;
  function setzeFehler(name, meldung) {
    const box = form.querySelector('[data-fehler="' + name + '"]');
    const ziele = name === 'art' || name === 'anlass' ? [...form.querySelectorAll('[name="' + name + '"]')] : [name === 'gaeste' ? zahl : $(name)];
    if (box) { box.hidden = !meldung; box.querySelector('span').textContent = meldung || ''; }
    ziele.forEach(z => z && (meldung ? z.setAttribute('aria-invalid', 'true') : z.removeAttribute('aria-invalid')));
  }
  function pruefe(name) { const r = REGELN[name](); setzeFehler(name, r === true ? '' : r); return r === true; }
  function pruefeLive(name) { if (versucht) pruefe(name); }
  Object.keys(REGELN).forEach(n => {
    const els = n === 'gaeste' ? [zahl] : [...form.querySelectorAll('[name="' + n + '"]')];
    els.forEach(el => el.addEventListener(el.type === 'radio' || el.type === 'checkbox' ? 'change' : 'input', () => pruefeLive(n)));
  });

  const datumDe = v => v ? v.split('-').reverse().join('.') : '';
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    versucht = true;
    const falsch = Object.keys(REGELN).filter(n => !pruefe(n));
    if (falsch.length) {
      sammel.hidden = false;
      const n = falsch[0];
      const ziel = n === 'art' || n === 'anlass' ? form.querySelector('[name="' + n + '"]:checked') || form.querySelector('[name="' + n + '"]') : n === 'gaeste' ? zahl : $(n);
      ziel && ziel.focus({ preventScroll: false });
      return;
    }
    sammel.hidden = true;
    const d = new FormData(form);
    const anlass = d.get('anlass') === 'Sonstiges' && d.get('anlass_text') ? 'Sonstiges (' + d.get('anlass_text') + ')' : d.get('anlass');
    const zeilen = [
      'Anfrage über die Website',
      '',
      'Wo: ' + d.get('art'),
      'Anlass: ' + anlass,
      'Gäste: ca. ' + d.get('gaeste'),
      'Datum: ' + datumDe(d.get('datum')),
      d.get('art').startsWith('Catering') && d.get('ort') ? 'Lieferort: ' + d.get('ort') : '',
      'Wünsche: ' + (d.get('wuensche') || '–'),
      '',
      'Name: ' + d.get('name'),
      'Kontakt: ' + d.get('kontakt')
    ].filter((z, i, a) => z !== '' || (a[i - 1] !== '' && i > 0));
    const betreff = 'Anfrage über die Website: ' + anlass + ', ' + datumDe(d.get('datum')) + ', ' + d.get('gaeste') + ' Gäste';
    zettel.querySelector('.mailto').href = 'mailto:kontakt.cafemokka@mail.de?subject=' + encodeURIComponent(betreff) + '&body=' + encodeURIComponent(zeilen.join('\n'));
    zettel.classList.add('weg');
    const danke = zettel.querySelector('.danke');
    danke.classList.add('zeigen');
    danke.focus({ preventScroll: true });
    zettel.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
  });
  // Demo: noch einen Zettel ausfüllen (Angaben bleiben zum Korrigieren stehen)
  const nochmal = zettel.querySelector('.nochmal');
  nochmal && nochmal.addEventListener('click', () => {
    zettel.classList.remove('weg'); zettel.querySelector('.danke').classList.remove('zeigen');
    const erst = form.querySelector('input:not([type=hidden])'); erst && erst.focus();
  });
}

/* ================= SIGNATUR: Ein Strich vom Feld bis zum Teller =================
   Alle Illustrationen + Verbindungen werden zu EINER Linie zusammengesetzt.
   Der Scroll führt die Feder: was über ~62 % der Bildschirmhöhe liegt, ist gezeichnet.
   Gemessen wird erst nach Layout + Schriften, nur wenn alles eine echte Größe hat. */
const svg = document.getElementById('strich');
const pfad = document.getElementById('strich-pfad');
const feder = document.getElementById('feder');
const mitLinie = svg && pfad && feder && document.querySelector('[data-ill]') && !document.body.hasAttribute('data-ohne-linie');
let P = [], L = [], MY = [], total = 1, shown = 0, target = 0, gebaut = false, illEnds = [], laeuft = false, intro = true, t0 = 0, gestartet = false;
let letzteBreite = 0, letzteHoehe = 0;
const handy = () => innerWidth <= 960;

/* Punkte gleichmäßig entlang eines Pfads (nur M/L/C, absolut) – reine Rechnung statt
   getPointAtLength (das war auf dem Handy ~1 s Hauptthread). Ergebnis je Pfad gecacht,
   bei Größenänderung wird nur noch skaliert/verschoben. */
const PUNKT_CACHE = new WeakMap();
function pfadPunkte(path, n) {
  const key = n, c = PUNKT_CACHE.get(path);
  if (c && c.n === key) return c.pts;
  const tok = (path.getAttribute('d') || '').match(/[MLC]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [];
  const poly = []; let i = 0, cmd = '', x = 0, y = 0;
  const num = () => +tok[i++];
  while (i < tok.length) {
    if (/[MLC]/i.test(tok[i])) cmd = tok[i++].toUpperCase();
    if (cmd === 'M') { x = num(); y = num(); poly.push([x, y, true]); cmd = 'L'; }
    else if (cmd === 'L') { x = num(); y = num(); poly.push([x, y, false]); }
    else if (cmd === 'C') {
      const x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
      for (let k = 1; k <= 24; k++) {
        const t = k / 24, u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t;
        poly.push([a * x + b * x1 + d * x2 + e * x3, a * y + b * y1 + d * y2 + e * y3, false]);
      }
      x = x3; y = y3;
    } else break;
  }
  if (poly.length < 2) return null;
  // Länge wie getTotalLength: Sprünge (M) zählen nicht, werden aber als gerader Strich gezogen
  const cum = [0];
  for (let k = 1; k < poly.length; k++) cum.push(cum[k - 1] + (poly[k][2] ? 0 : Math.hypot(poly[k][0] - poly[k - 1][0], poly[k][1] - poly[k - 1][1])));
  const len = cum[cum.length - 1]; if (!len) return null;
  const pts = []; let j = 1;
  for (let k = 0; k <= n; k++) {
    const want = len * k / n;
    while (j < poly.length - 1 && cum[j] < want) j++;
    const seg = cum[j] - cum[j - 1], t = seg ? (want - cum[j - 1]) / seg : 1;
    pts.push([poly[j - 1][0] + (poly[j][0] - poly[j - 1][0]) * t, poly[j - 1][1] + (poly[j][1] - poly[j - 1][1]) * t]);
  }
  PUNKT_CACHE.set(path, { n: key, pts });
  return pts;
}
function abtasten(path, n) {
  const svgEl = path.ownerSVGElement, vb = svgEl.viewBox.baseVal, r = svgEl.getBoundingClientRect();
  if (!vb || !vb.width || r.width < 4 || r.height < 4) return null;
  const s = Math.min(r.width / vb.width, r.height / vb.height);
  const ox = r.left + scrollX + (r.width - vb.width * s) / 2 - vb.x * s, oy = r.top + scrollY + (r.height - vb.height * s) / 2 - vb.y * s;
  const roh = pfadPunkte(path, n);
  return roh ? roh.map(p => [ox + p[0] * s, oy + p[1] * s]) : null;
}
function catmull(pts, step) {
  const o = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(d / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  o.push(pts[pts.length - 1]); return o;
}
function bauen() {
  const W = H.clientWidth, Hh = document.body.scrollHeight;
  if (W < 200 || Hh < 200) return false;                      // Größen-Guard
  const mob = handy();
  const ills = [...document.querySelectorAll('[data-ill]')].filter(s => s.getBoundingClientRect().width > 4);
  if (!ills.length) return false;
  const ref = document.querySelector('main .wrap') || document.body;
  const wr = ref.getBoundingClientRect();
  const rand = W < 360 ? 3 : 8;
  const gutL = Math.max(rand, wr.left + (mob ? 6 : 18)), gutR = Math.min(W - rand, wr.right - (mob ? (W < 360 ? 3 : 6) : 18));
  const ankerEl = document.querySelector('[data-anker]');
  let pts;
  let prevEl;
  if (ankerEl && ankerEl.getBoundingClientRect().width > 4) {
    const a = ankerEl.getBoundingClientRect();
    const uy = a.bottom + scrollY + 2, ux0 = a.left + scrollX - 6, ux1 = a.right + scrollX + 4;
    pts = catmull([[ux0, uy + 3], [ux0 + (ux1 - ux0) * .35, uy - 2], [ux0 + (ux1 - ux0) * .7, uy + 4], [ux1, uy]], 6);
    prevEl = ankerEl;
  }
  illEnds = [];
  const sec = el => el.closest('section,footer');
  ills.forEach(svgEl => {
    const path = svgEl.querySelector('.ink');
    const sp = path && abtasten(path, mob ? 160 : 260);
    if (!sp) return;
    if (!pts) { pts = sp; prevEl = svgEl; illEnds.push({ len: 0, idx: pts.length - 1, box: svgEl.closest('.ill-box') }); return; }
    const E = pts[pts.length - 1], S = sp[0];
    const seite = x => x > W / 2 ? gutR : gutL;
    let via;
    const sameSec = sec(prevEl) === sec(svgEl);
    if (mob) via = [[gutR, E[1] + (sameSec ? 8 : 30)], [gutR, S[1] - 30]];
    else if (sameSec) { const g = seite(S[0]); via = [[(E[0] + g) / 2, E[1] + 14], [g, S[1] - 24]]; }
    else {
      const top = sec(svgEl).getBoundingClientRect().top + scrollY + 46, gE = seite(E[0]), gS = seite(S[0]);
      via = gE === gS ? [[gE, E[1] + 30], [gS, S[1] - 30]] : [[gE, E[1] + 30], [gE, top], [gS, top + 10], [gS, S[1] - 30]];
    }
    const verb = catmull([E, ...via, S], 10); verb.shift();
    pts = pts.concat(verb, sp.slice(1));
    illEnds.push({ len: 0, idx: pts.length - 1, box: svgEl.closest('.ill-box') });
    prevEl = svgEl;
  });
  if (!pts || pts.length < 2) return false;
  // Hand-Zittern quer zur Linie
  L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  P = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
    const w = Math.sin(L[i] / 41 + 1.3) * .9 + Math.sin(L[i] / 13.7 + .4) * .45;
    return [Math.min(W - 3, Math.max(3, p[0] - dy / m * w)), p[1] + dx / m * w];
  });
  MY = []; let m = -1e9; P.forEach(p => { m = Math.max(m, p[1]); MY.push(m); });
  total = L[L.length - 1] || 1; illEnds.forEach(e => e.len = L[e.idx]);
  svg.setAttribute('width', W); svg.setAttribute('height', Hh); svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
  pfad.setAttribute('d', 'M' + P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'));
  pfad.style.strokeDasharray = total + ' ' + (total + 10);
  letzteBreite = W; letzteHoehe = Hh;
  gebaut = true;
  shown = Math.min(shown, total);
  return true;
}
function zielY() {
  const max = H.scrollHeight - innerHeight, rest = max - scrollY, f = Math.max(0, Math.min(1, 1 - rest / innerHeight));
  return rest < 3 ? 1e9 : scrollY + innerHeight * (.62 + .5 * f);
}
function lenAtY(y) {
  if (y >= 1e9) return total;
  let lo = 0, hi = MY.length - 1; if (!MY.length || y < MY[0]) return 0;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (MY[mid] <= y) lo = mid; else hi = mid - 1; }
  return L[lo];
}
function punktBei(len) {
  let lo = 0, hi = L.length - 1;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (L[mid] < len) lo = mid + 1; else hi = mid; }
  const i = Math.max(1, lo), a = P[i - 1], b = P[i], t = (len - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
function zeichnen(len) {
  pfad.style.strokeDashoffset = total - len;
  illEnds.forEach(e => e.box && e.box.classList.toggle('inked', len >= e.len - 2));
  const p = punktBei(len), fb = handy() ? 28 : 34;
  feder.style.transform = `translate(${Math.min(p[0] - 4, H.clientWidth - fb - 2)}px,${p[1] - fb + 2}px)`;
  feder.style.opacity = (len > 2 && len < total - 2) ? 1 : 0;
}
function loop(now) {
  if (!gebaut || ruhig) { laeuft = false; return; }
  if (intro) { const k = Math.min(1, (now - t0) / 2400), e = 1 - Math.pow(1 - k, 3); target = lenAtY(zielY()); shown = target * e; if (k >= 1) intro = false; }
  else { target = lenAtY(zielY()); const d = target - shown; shown += Math.abs(d) < .5 ? d : d * .12 + Math.sign(d) * Math.min(Math.abs(d), 2); }
  zeichnen(shown);
  // Ruhe: Schleife stoppt, sobald die Tinte angekommen ist (kein Dauer-rAF)
  if (!intro && Math.abs(target - shown) < .5) { laeuft = false; return; }
  requestAnimationFrame(loop);
}
function wecken() { if (!laeuft && gebaut && !ruhig) { laeuft = true; requestAnimationFrame(loop); } }
function starten() {
  if (ruhig || gestartet) return;
  if (!bauen()) return;                       // noch kein Layout: ResizeObserver versucht es erneut
  gestartet = true; H.classList.add('js-line');
  intro = !location.search.includes('sofort'); t0 = performance.now();
  if (!intro) { shown = lenAtY(zielY()); }
  wecken();
}
function linieAus() {
  H.classList.remove('js-line'); gestartet = false; gebaut = false;
  feder.style.opacity = 0; pfad.removeAttribute('d');
  document.querySelectorAll('.ill-box').forEach(b => b.classList.remove('inked'));
}
if (mitLinie) {
  addEventListener('scroll', wecken, { passive: true });
  let rt;
  const neu = () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (ruhig) return;
      if (!gestartet) { starten(); return; }
      // nur neu vermessen, wenn sich Breite oder Seitenhöhe wirklich geändert haben (Handy-Adressleiste ignorieren)
      if (H.clientWidth !== letzteBreite || Math.abs(document.body.scrollHeight - letzteHoehe) > 2) { bauen(); zeichnen(shown); wecken(); }
    }, 160);
  };
  addEventListener('resize', neu);
  if ('ResizeObserver' in window) new ResizeObserver(neu).observe(document.body);
  const los = () => requestAnimationFrame(() => requestAnimationFrame(starten));
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
    if (document.readyState === 'complete') los(); else addEventListener('load', los, { once: true });
  });
  // Testhilfe für Screenshots: ?sofort springt ohne Nachlauf
  window.__sofort = () => { if (!gebaut) return; intro = false; target = lenAtY(zielY()); shown = target; zeichnen(shown); };
}

/* ---------- Schalter „Bewegung“ im Fuß ---------- */
document.querySelectorAll('.ruhe-knopf').forEach(k => {
  k.setAttribute('aria-pressed', String(ruhig));
  k.addEventListener('click', () => {
    ruhig = !ruhig;
    try { localStorage.setItem('mokka-ruhig', ruhig ? '1' : '0'); } catch (e) { /* egal */ }
    H.classList.toggle('ruhig', ruhig);
    document.querySelectorAll('.ruhe-knopf').forEach(x => x.setAttribute('aria-pressed', String(ruhig)));
    if (ruhig) {
      linieAus();
      document.querySelectorAll('[data-karte] li').forEach(li => li.classList.add('geschrieben'));
      document.querySelectorAll('[data-verben],[data-zeiten]').forEach(e => e.classList.add('an'));
    } else if (mitLinie) { intro = false; starten(); shown = lenAtY(zielY()); zeichnen(shown); }
  });
});
})();
