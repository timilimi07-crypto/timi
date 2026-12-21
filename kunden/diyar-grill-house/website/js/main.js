/* =====================================================================
   Diyar Grill House – Demo · Skripte
   Live-Status · Riesen-Typo · Kleben-Reveals · Pause · Mobil-Menü
   SIGNATURE „Plakat-Abriss“ · Absperrband · Cursor · Stickerwand
   Nur transform/opacity werden animiert. Keine externen Requests.
   ===================================================================== */
(() => {
'use strict';
const html = document.documentElement, body = document.body;
const Q = (s, r = document) => r.querySelector(s), QA = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mqRM = matchMedia('(prefers-reduced-motion: reduce)');
const istStart = !!Q('meta[name="seite"][content="start"]');
let RM = mqRM.matches;

/* ---------- Live-Status (Europe/Berlin) · 11–23 Uhr laut Nordkurier [PRÜFEN] ---------- */
const AUF = 11, ZU = 23;

/* Feiertage Mecklenburg-Vorpommern (gesetzlich) + Sonderfälle 24.12./31.12.
   Solange der Inhaber seine Feiertags-Zeiten nicht genannt hat, zeigt die Seite an diesen Tagen
   KEIN sicheres „Offen“, sondern „Feiertag – Zeiten bitte kurz anrufen“.
   AUSNAHMEN: hier bestätigte Tage eintragen, z. B. '2026-12-24': [11, 16] (offen 11–16 Uhr) oder '2026-12-25': 'zu'. */
const AUSNAHMEN = {
  // '2026-12-24': [11, 16],   [FEHLT: Feiertags-Zeiten vom Inhaber]
  // '2026-12-25': 'zu',
};
const iso = d => d.toISOString().slice(0, 10);
function ostern(j) {                                             // Gauß/Anonymous-Algorithmus
  const a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mon = Math.floor((h + l - 7 * m + 114) / 31), tag = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(j, mon - 1, tag));
}
const feiertagCache = {};
function feiertage(j) {
  if (feiertagCache[j]) return feiertagCache[j];
  const o = ostern(j), plus = n => iso(new Date(o.getTime() + n * 864e5)), t = (m, d) => `${j}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return (feiertagCache[j] = {
    [t(1, 1)]: 'Neujahr', [t(3, 8)]: 'Frauentag', [plus(-2)]: 'Karfreitag', [plus(1)]: 'Ostermontag', [t(5, 1)]: 'Tag der Arbeit',
    [plus(39)]: 'Christi Himmelfahrt', [plus(50)]: 'Pfingstmontag', [t(10, 3)]: 'Tag der Deutschen Einheit',
    [t(10, 31)]: 'Reformationstag', [t(12, 24)]: 'Heiligabend', [t(12, 25)]: '1. Weihnachtstag', [t(12, 26)]: '2. Weihnachtstag', [t(12, 31)]: 'Silvester',
  });
}
/* Was gilt an einem Datum? {art:'normal'} | {art:'zeiten', auf, zu} | {art:'zu'} | {art:'unklar', name} */
function regel(datum) {
  const x = AUSNAHMEN[datum];
  if (Array.isArray(x)) return { art: 'zeiten', auf: x[0], zu: x[1] };
  if (x === 'zu') return { art: 'zu' };
  const name = feiertage(+datum.slice(0, 4))[datum];
  return name ? { art: 'unklar', name } : { art: 'normal', auf: AUF, zu: ZU };
}

function jetzt() {
  const q = new URLSearchParams(location.search);
  const f = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = t => (f.find(x => x.type === t) || {}).value || '';
  let datum = `${g('year')}-${g('month')}-${g('day')}`;
  let h = (+g('hour')) % 24, m = +g('minute');
  const z = q.get('zeit'), dq = q.get('datum');                 // Test: ?zeit=14:20&datum=2026-12-24
  if (z && /^\d{1,2}:\d{2}$/.test(z)) [h, m] = z.split(':').map(Number);
  if (dq && /^\d{4}-\d{2}-\d{2}$/.test(dq)) datum = dq;
  const tagDatum = new Date(datum + 'T12:00:00Z');
  let wd = (tagDatum.getUTCDay() + 6) % 7;                         // 0 = Mo
  const t = q.get('tag'); if (t && /^[0-6]$/.test(t)) wd = +t;
  return { wd, min: h * 60 + m, datum, morgen: iso(new Date(tagDatum.getTime() + 864e5)) };
}
function status() {
  const { wd, min, datum, morgen } = jetzt();
  const heute = regel(datum), mr = regel(morgen);
  const auf = heute.auf ?? AUF, zu = heute.zu ?? ZU;
  const unklar = heute.art === 'unklar';
  const offen = (heute.art === 'normal' || heute.art === 'zeiten') && min >= auf * 60 && min < zu * 60;
  html.classList.toggle('ist-offen', offen); html.classList.toggle('ist-zu', !offen && !unklar); html.classList.toggle('ist-unklar', unklar);
  const morgenText = mr.art === 'unklar' ? `morgen ${mr.name} – Zeiten bitte kurz anrufen*`
    : mr.art === 'zu' ? 'morgen geschlossen' : `morgen ab ${mr.auf} Uhr wieder am Grill*`;
  let kurz, gross;
  if (unklar) {
    kurz = "Feiertag · bitte anrufen";
    gross = `Feiertag<small>${heute.name} – Zeiten bitte kurz anrufen*</small>`;
  } else if (heute.art === 'zu') {
    kurz = 'Heute geschlossen';
    gross = `Heute zu<small>${morgenText}</small>`;
  } else if (offen) {
    const r = zu * 60 - min;
    kurz = `Jetzt offen · bis ${zu} Uhr`;
    const std = Math.floor(r / 60), rest = (std ? `${std} Std. ` : '') + `${r % 60} Min.`;
    gross = `Jetzt offen<small>noch ${rest} · bis ${zu} Uhr*</small>`;
  } else if (min < auf * 60) {
    kurz = `Noch zu · ab ${auf} Uhr am Grill`;
    /* nachts nicht „Gleich geht's los“ – erst ab 8 Uhr */
    gross = (min < 8 * 60 ? 'Noch zu' : "Gleich geht's los") + `<small>heute ab ${auf} Uhr am Grill*</small>`;
  } else {
    kurz = mr.art === 'normal' || mr.art === 'zeiten' ? `Feierabend · morgen ab ${mr.auf}` : 'Feierabend';
    gross = `Feierabend<small>${morgenText}</small>`;
  }
  QA('[data-status-kurz],[data-status-text]').forEach(e => { e.textContent = kurz; });
  QA('[data-status-gross]').forEach(e => { e.innerHTML = gross; });
  QA('[data-tage] li').forEach((li, i) => {
    li.classList.toggle('heute', i === wd);
    if (i === wd) li.setAttribute('aria-current', 'date'); else li.removeAttribute('aria-current');
  });
}
status();
setInterval(status, 60000);

/* ---------- Pause-Knopf: hält alle Dauerbewegung an (Band, Glut, Funken, Eselsohr) ---------- */
const pauseBtn = Q('[data-pause]');
let angehalten = RM;
function setPause(an) {
  angehalten = an;
  html.classList.toggle('still', an);
  if (pauseBtn) {
    pauseBtn.setAttribute('aria-pressed', String(an));
    const t = Q('[data-pause-text]', pauseBtn); if (t) t.textContent = an ? 'Bewegung fortsetzen' : 'Bewegung anhalten';
    pauseBtn.title = an ? 'Bewegung fortsetzen' : 'Bewegung anhalten';
  }
  if (!an) bandStart();
}
if (pauseBtn) {
  pauseBtn.title = 'Bewegung anhalten';
  pauseBtn.addEventListener('click', () => setPause(!angehalten));
}

/* ---------- Mobil-Menü mit Fokus-Falle ---------- */
const menuBtn = Q('[data-menu]'), nav = Q('#hauptnav');
function menuOffen() { return html.classList.contains('menu-offen'); }
function menu(auf, fokusZurueck = true) {
  if (!menuBtn) return;
  html.classList.toggle('menu-offen', auf);
  menuBtn.setAttribute('aria-expanded', String(auf));
  Q('.sr', menuBtn).textContent = auf ? 'Menü schließen' : 'Menü';
  if (auf) { const erst = Q('a', nav); if (erst) erst.focus(); }
  else if (fokusZurueck) menuBtn.focus();
}
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => menu(!menuOffen()));
  nav.addEventListener('click', e => { if (e.target.closest('a') && menuOffen()) menu(false, false); });
  document.addEventListener('keydown', e => {
    if (!menuOffen()) return;
    if (e.key === 'Escape') { e.preventDefault(); menu(false); return; }
    if (e.key !== 'Tab') return;
    /* Fokus-Falle: jedes Tab selbst steuern, Reihenfolge = Menüpunkte, dann Schließen-Knopf, dann wieder von vorn */
    const f = [...QA('a,button', nav), menuBtn].filter(el => el.getClientRects().length);
    if (!f.length) return;
    e.preventDefault();
    const i = f.indexOf(document.activeElement);
    f[i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  });
  document.addEventListener('pointerdown', e => {
    if (menuOffen() && !e.target.closest('.hauptnav,[data-menu]')) menu(false, false);
  });
  matchMedia('(min-width:900px)').addEventListener('change', e => { if (e.matches && menuOffen()) menu(false, false); });
}

/* ---------- Riesen-Typo auf Breite setzen (misst erst nach Layout, Größen-Guard) ---------- */
function fit() {
  QA('[data-fit]').forEach(el => {
    const box = el.closest('.sheet'); if (!box) return;
    const cs = getComputedStyle(box);
    const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = box.clientHeight || innerHeight;
    if (w < 40 || h < 40) return;                                  // noch nicht gelayoutet
    el.parentElement.style.setProperty('--fit', '100px');
    const iw = Q('.wm', el).getBoundingClientRect().width;
    if (iw < 10) return;
    const maxH = h * (innerWidth < 900 ? .3 : .36) / .8;
    el.parentElement.style.setProperty('--fit', Math.min(100 * w / iw * .98, maxH).toFixed(1) + 'px');
  });
  QA('[data-fitf]').forEach(el => {
    const w = el.parentElement.clientWidth - 2; if (w < 40) return;
    el.style.fontSize = '100px';
    const iw = el.getBoundingClientRect().width; if (iw < 10) return;
    el.style.fontSize = (100 * w / iw).toFixed(1) + 'px';
  });
}

/* ---------- Kleben-Reveals ---------- */
if (!RM && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('drin'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  QA('.paste').forEach(e => io.observe(e));
} else QA('.paste').forEach(e => e.classList.add('drin'));

if (!istStart) { fit(); return; }

/* =================================================================
   SIGNATURE „PLAKAT-ABRISS“
   Jedes Plakat 1–4 wird entlang einer gezackten Risslinie (statisches clip-path) zerlegt:
   .rip (Original mit echtem HTML) fliegt weg – nur transform –, .keep (Klon, aria-hidden + inert)
   bleibt als Fetzen an der Wand, .fiber = weiße Papierfaser, .shade = harter Versatzschatten.
   ================================================================= */
const wand = Q('.wand'), stage = Q('.stage'), zaehler = Q('[data-zaehler]');
const posters = QA('.poster');
const TEARS = [
  // Plakat 1: Streifen bleibt rechts, Rest nach links weg
  { a: [93, 0], b: [89.5, 100], keep: [[100, 100], [100, 0]], rip: [[0, 100], [0, 0]], fib: [-.9, 0], origin: '92% 0%', fly: [-112, 22, -26] },
  // Plakat 2: Ecke unten links bleibt, Rest nach oben weg
  { a: [0, 91], b: [19, 100], keep: [[0, 100]], rip: [[100, 100], [100, 0], [0, 0]], fib: [.7, -.9], origin: '0% 100%', fly: [22, -118, 13] },
  // Plakat 3: Streifen oben bleibt, Rest fällt nach unten
  { a: [0, 11], b: [100, 14], keep: [[100, 0], [0, 0]], rip: [[100, 100], [0, 100]], fib: [0, 1], origin: '50% 0%', fly: [-6, 118, -9] },
  // Plakat 4: Streifen links bleibt, Rest nach rechts weg
  { a: [6, 0], b: [4.5, 100], keep: [[0, 100], [0, 0]], rip: [[100, 100], [100, 0]], fib: [.9, 0], origin: '0% 40%', fly: [116, 8, 21] },
];
let seed = 29;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function jag(a, b, step, amp) {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), n = Math.max(8, Math.round(len / step));
  const nx = -dy / len, ny = dx / len, pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n; let o = (i === 0 || i === n) ? 0 : (rnd() - .5) * 2 * amp;
    if (i && i < n && rnd() < .12) o *= 2.6;                        // gelegentlich tiefere Kerbe
    pts.push([a[0] + dx * t + nx * o, a[1] + dy * t + ny * o]);
  }
  return pts;
}
const poly = pts => `polygon(${pts.map(p => `${p[0].toFixed(2)}% ${p[1].toFixed(2)}%`).join(',')})`;

let tears = [], letzte = -1;

function abbauen() {
  tears.forEach(T => {
    QA('.keep,.fiber,.shade', T.po).forEach(e => e.remove());
    const s = T.sheet;
    s.classList.remove('rip'); s.inert = false;
    s.style.clipPath = s.style.transform = s.style.transformOrigin = s.style.visibility = '';
  });
  tears = []; letzte = -1;
}

function aufbauen() {
  seed = 29;
  const mobil = innerWidth < 900;
  posters.forEach((po, i) => {
    const c = TEARS[i]; if (!c) return;
    const sheet = Q('.sheet', po);
    const line = jag(c.a, c.b, mobil ? 4 : 2.6, mobil ? 1.1 : .8);
    const keep = sheet.cloneNode(true);
    keep.removeAttribute('id'); QA('[id]', keep).forEach(e => e.removeAttribute('id'));
    QA('h1,h2,blockquote', keep).forEach(h => { const d = document.createElement('div'); d.className = (h.className + ' ' + h.tagName.toLowerCase()).trim(); d.innerHTML = h.innerHTML; h.replaceWith(d); });
    QA('[data-status-gross],[data-status-kurz],[data-fit]', keep).forEach(e => { e.removeAttribute('data-status-gross'); e.removeAttribute('data-status-kurz'); });
    QA('[data-fit]', keep).forEach(e => e.removeAttribute('data-fit'));
    QA('.eselsohr,.reisshinweis', keep).forEach(e => e.remove());
    keep.setAttribute('aria-hidden', 'true'); keep.inert = true; keep.classList.add('keep');
    const fiber = document.createElement('div'); fiber.className = 'fiber';
    const shade = document.createElement('div'); shade.className = 'shade';
    const fibLine = line.map(([x, y]) => [x + c.fib[0] * (1 + rnd() * .9), y + c.fib[1] * (1 + rnd() * .9)]);
    keep.style.clipPath = poly(line.concat(c.keep));
    fiber.style.clipPath = poly(fibLine.concat(c.keep));
    sheet.style.clipPath = shade.style.clipPath = poly(line.concat(c.rip));
    sheet.classList.add('rip');
    sheet.style.transformOrigin = shade.style.transformOrigin = c.origin;
    po.prepend(shade); po.prepend(keep); po.prepend(fiber);
    tears.push({ po, sheet, shade, c, done: false });
  });
  abriss(true);
}

/* Passt der Inhalt jedes Plakats in den Bildschirm? Sonst stufenweise verdichten, notfalls ruhige Wand. */
function ueberlaeuft() {
  const kopf = parseFloat(getComputedStyle(html).getPropertyValue('--kopf')) || 56;
  const leiste = parseFloat(getComputedStyle(html).getPropertyValue('--leiste')) || 0;
  return posters.some(po => {
    const s = Q('.sheet', po), r = s.getBoundingClientRect();
    if (r.height < 50) return false;
    let oben = Infinity, unten = -Infinity;
    [...s.children].forEach(ch => {
      const p = getComputedStyle(ch).position;
      if (p === 'absolute' || p === 'fixed' || ch.classList.contains('keep')) return;
      const b = ch.getBoundingClientRect(); if (!b.height) return;
      oben = Math.min(oben, b.top); unten = Math.max(unten, b.bottom);
    });
    return oben < r.top + kopf - 2 || unten > r.bottom - leiste + 2;
  });
}

let modus = '';
function moduswahl() {
  const willPin = !RM && innerHeight >= 500;
  abbauen();
  html.classList.remove('eng1', 'eng2');
  html.classList.toggle('pin', willPin);
  fit();
  if (willPin) {
    if (ueberlaeuft()) { html.classList.add('eng1'); fit(); }
    if (ueberlaeuft()) { html.classList.add('eng2'); fit(); }
    if (ueberlaeuft()) { html.classList.remove('pin', 'eng1', 'eng2'); fit(); }
  }
  modus = html.classList.contains('pin') ? 'pin' : 'flach';
  if (modus === 'pin') aufbauen();
  if (p2io) p2io.observe(wand);
}

const easeIn = t => t * t * (1.6 - .6 * t);
function abriss(force) {
  if (modus !== 'pin' || !tears.length) return;
  const r = wand.getBoundingClientRect(), total = r.height - innerHeight;
  if (total <= 0) return;
  const p = clamp(-r.top / total, 0, 1);
  if (!force && Math.abs(p - letzte) < .0004) return; letzte = p;
  const pp = clamp(p / .9, 0, 1) * tears.length;                    // letzte 10 % = Plakat 5 steht
  let aktiv = 1;
  tears.forEach((T, i) => {
    const t = clamp(pp - i, 0, 1);
    // Phasen: 0–.12 Ruhe · .12–.30 Anriss (hebt sich, zittert) · .30–1 Wegreißen (erst zäh, dann ratsch)
    const an = clamp((t - .12) / .18, 0, 1), weg = easeIn(clamp((t - .3) / .7, 0, 1));
    const zit = an > 0 && an < 1 ? Math.sin(t * 180) * .6 * an : 0;
    const [fx, fy, fr] = T.c.fly;
    const x = fx * weg + fx * .012 * an, y = fy * weg + fy * .012 * an, rot = fr * weg + Math.sign(fr) * 1.6 * an + zit, sc = 1 + .05 * an + .03 * weg;
    T.sheet.style.transform = t ? `translate(${x}%, ${y}%) rotate(${rot}deg) scale(${sc})` : '';
    const off = 1.4 * an + 2.5 * weg;
    T.shade.style.transform = `translate(${x + off}%, ${y + off * 1.3}%) rotate(${rot}deg) scale(${sc})`;
    T.shade.style.opacity = (an * .9 * (1 - weg * .4)).toFixed(3);
    const fertig = t >= 1;
    if (fertig !== T.done) { T.done = fertig; T.sheet.style.visibility = T.shade.style.visibility = fertig ? 'hidden' : ''; T.sheet.inert = fertig; }
    if (t > .5) aktiv = i + 2;
  });
  if (zaehler) zaehler.textContent = Math.min(aktiv, posters.length);
}

/* Tastatur: Fokus auf einem verdeckten Plakat → so weit scrollen, dass es oben liegt */
wand.addEventListener('focusin', e => {
  if (stage) stage.scrollTop = 0;
  if (modus !== 'pin') return;
  const po = e.target.closest('.poster'); if (!po) return;
  const i = posters.indexOf(po); if (i < 1) return;
  const r = wand.getBoundingClientRect(), total = r.height - innerHeight;
  const pp = clamp(clamp(-r.top / total, 0, 1) / .9, 0, 1) * tears.length;
  if (pp >= i && pp < i + .1) return;
  const ziel = scrollY + r.top + total * (i * .9 / tears.length) + 2;
  requestAnimationFrame(() => { window.scrollTo({ top: ziel, behavior: 'instant' }); if (stage) stage.scrollTop = 0; });
});

/* Grill-Glut nur animieren, solange die Plakatwand sichtbar ist */
const p2 = Q('.p2');
const p2io = p2 && 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => p2.classList.toggle('ruhig', !e.isIntersecting)) : null;

/* ---------- Absperrband: läuft mit der Scrollrichtung, nur wenn sichtbar ---------- */
const band = Q('[data-lauf]');
let bx = 0, lastY = scrollY, richtung = -1, bandSichtbar = false, bandLaeuft = false;
if (band) band.innerHTML += band.innerHTML;
function bandStart() {
  if (!band || RM || angehalten || !bandSichtbar || bandLaeuft) return;
  bandLaeuft = true; requestAnimationFrame(bandLoop);
}
function bandLoop() {
  if (RM || angehalten || !bandSichtbar) { bandLaeuft = false; return; }
  bx += richtung * .6;
  const w = band.scrollWidth / 2;
  if (w > 0) { if (bx < -w) bx += w; if (bx > 0) bx -= w; }
  band.style.transform = `translate3d(${bx.toFixed(2)}px,0,0)`;
  requestAnimationFrame(bandLoop);
}
if (band && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => { bandSichtbar = e.isIntersecting; bandStart(); }).observe(band.parentElement);

let tick = false;
addEventListener('scroll', () => {
  const d = scrollY - lastY; lastY = scrollY; if (d) richtung = d > 0 ? -1 : 1;
  if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; abriss(); }); }
}, { passive: true });

/* ---------- Größe: neu messen erst, wenn sich wirklich etwas ändert (Adressleiste ignorieren) ---------- */
let altW = innerWidth, altH = innerHeight, rz = 0;
const neuMessen = () => {
  const dw = Math.abs(innerWidth - altW), dh = Math.abs(innerHeight - altH);
  if (dw < 2 && dh < 130 && (innerHeight >= 500) === (altH >= 500)) { fit(); abriss(true); return; }
  altW = innerWidth; altH = innerHeight; moduswahl();
};
if ('ResizeObserver' in window) new ResizeObserver(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(neuMessen); }).observe(html);
else addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(neuMessen); });
mqRM.addEventListener('change', e => { RM = e.matches; html.classList.toggle('rm', RM); setPause(RM); moduswahl(); });

/* Start: erst nach dem Laden der Schriften messen, sonst stimmen die Breiten nicht */
let gestartet = false;
const start = () => { if (gestartet) return; gestartet = true; moduswahl(); setPause(angehalten); };
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(start));
setTimeout(() => { if (!gestartet) start(); }, 1500);
fit();

/* ---------- Cursor (nur Maus): Glutpunkt mit Etikett ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !RM) {
  const cur = Q('.cursor'), lab = Q('.label', cur);
  let cx = 0, cy = 0, tx = 0, ty = 0, laeuft = false;
  const loop = () => {
    cx += (tx - cx) * .25; cy += (ty - cy) * .25;
    cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    if (Math.abs(tx - cx) + Math.abs(ty - cy) > .3) requestAnimationFrame(loop); else laeuft = false;
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX; ty = e.clientY;
    if (!cur.classList.contains('an')) { cx = tx; cy = ty; cur.classList.add('an'); }
    const t = e.target; let txt = '';
    if (t.closest('a,button')) txt = 'Los';
    else if (t.closest('#backstage')) txt = 'Kleben';
    else if (t.closest('.stage')) txt = modus === 'pin' ? 'Scroll = abreißen' : '';
    else if (t.closest('.liste li')) txt = 'Lecker';
    cur.classList.toggle('mit', !!txt); if (txt) lab.textContent = txt;
    if (!laeuft) { laeuft = true; requestAnimationFrame(loop); }
  }, { passive: true });
} else { const c = Q('.cursor'); if (c) c.remove(); }

/* ---------- Stickerwand: Antippen klebt einen Sticker (max. 40) ---------- */
(function sticker() {
  const fl = Q('[data-sticker]'), sec = Q('#backstage'); if (!fl || !sec) return;
  const S = [
    ['KTV', 'rund', 'var(--glut)', 'var(--tinte)'], ['Holzkohle', 'eckig', 'var(--tinte)', 'var(--glut)'],
    ['Hausgemacht', 'stern', 'var(--gelb)', 'var(--tinte)'], ['Seitan-Döner', 'eckig', 'var(--riso)', 'var(--kreide)'],
    ['Barnstorfer Weg 29', 'eckig', 'var(--kreide)', 'var(--tinte)'], ['Diyar', 'rund', 'var(--tinte)', 'var(--kreide)'],
    ['Ayran', 'stern', 'var(--glut)', 'var(--tinte)'], ['Grill House', 'rund', 'var(--gelb)', 'var(--riso)'],
  ];
  let k = 0;
  function kleben(x, y, idx, anim) {
    const [txt, form, bg, fg] = S[idx % S.length];
    const w = sec.clientWidth;
    const el = document.createElement('div'), r = (Math.random() * 30 - 15).toFixed(1);
    el.className = `sticker ${form}` + (anim ? ' slap' : '');
    el.style.cssText = `left:${clamp(x, 40, w - 40)}px;top:${y}px;background:${bg};color:${fg};rotate:${r}deg;--s:${form === 'stern' ? 120 : 96}px;font-size:${form === 'eckig' ? 24 : 20}px`;
    el.textContent = txt; fl.appendChild(el);
    if (fl.children.length > 40) fl.firstElementChild.remove();
  }
  const W = sec.clientWidth, H = sec.clientHeight;
  if (W > 0 && H > 0) (innerWidth < 900 ? [[.86, .62], [.12, .76], [.84, .965], [.3, .985]] : [[.86, .2], [.94, .6], [.76, .9], [.1, .93], [.45, .96]])
    .forEach(([fx, fy], i) => kleben(fx * W, fy * H, i + 2, false));
  sec.addEventListener('click', e => {
    if (e.target.closest('a,.karte,button')) return;
    const b = sec.getBoundingClientRect();
    kleben(e.clientX - b.left, e.clientY - b.top, k++, !RM);
  });
})();
})();
