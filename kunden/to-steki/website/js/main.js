/* To Steki – Demo-Website · Effekte „Imbiss-Mechanik“
   Rolltor · Neon · LED-Laufband · Stecktafel · Abhol-Bon · Leuchtkästen · LED-Abholnummer · OFFEN-Schild
   Nur transform/opacity, Start beim Reinscrollen, prefers-reduced-motion + Pause-Knopf (WCAG 2.2.2). */
(() => {
'use strict';
const doc = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAUS = matchMedia('(hover: hover) and (pointer: fine)').matches;
const GS = !!(window.gsap && window.ScrollTrigger);

/* =========================================================
   Öffnungszeiten & Live-Status (Europe/Berlin)
   Zeiten laut bisheriger Website – vom Kunden bestätigen lassen!
   ========================================================= */
const ZEITEN = {0:[12*60,22*60],1:[11*60,22*60],2:[11*60,22*60],3:[11*60,22*60],4:[11*60,22*60],5:[11*60,22*60],6:[11*60,22*60]};
const KURZ = ['So','Mo','Di','Mi','Do','Fr','Sa'];
const LANG = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const hm = m => `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;

// Feiertage: Zeiten unbekannt → nicht „Geöffnet“ anzeigen, sondern „Feiertag – Zeiten prüfen“ [PRÜFEN beim Inhaber]
const FEIERTAGE = ['12-24','12-25','12-26','12-31','01-01'];
function jetztBerlin(){
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',weekday:'short',hour:'2-digit',minute:'2-digit',month:'2-digit',day:'2-digit',hourCycle:'h23'})
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), m: (+p.hour % 24) * 60 + (+p.minute), md: `${p.month}-${p.day}` };
}
const uhr = m => (m % 60 ? hm(m) : String(Math.floor(m / 60))) + ' Uhr';
function status(){
  const {d, m, md} = jetztBerlin();
  if (FEIERTAGE.includes(md)){
    return { offen:false, feiertag:true, d, text: 'Feiertag – Zeiten', bon: 'Feiertag – Zeiten bitte telefonisch erfragen.' };
  }
  const [a, b] = ZEITEN[d];
  if (m >= a && m < b){
    const rest = b - m, h = Math.floor(rest / 60), mi = rest % 60;
    return { offen:true, gleichZu: rest <= 30, d,
      text: rest >= 60 ? `Jetzt geöffnet · noch ${h} Std.${mi ? ` ${mi} Min.` : ''}` : `Jetzt geöffnet · noch ${rest} Min.` };
  }
  // nächste Öffnung suchen
  let nd = d, heute = m < a;
  if (!heute) nd = (d + 1) % 7;
  const ab = hm(ZEITEN[nd][0]);
  return { offen:false, d, heute, nd, ab,
    text: `Gerade zu · ${heute ? 'heute' : KURZ[nd]} ab ${ab}`,
    bon: `Gerade zu – ${heute ? 'heute' : LANG[nd]} ab ${uhr(ZEITEN[nd][0])} nehmen wir Ihre Bestellung gern an.` };
}
let S = status();
const PH = '<span class="ph" title="Feiertagszeiten vom Inhaber bestätigen lassen">prüfen</span>';
function statusZeigen(){
  S = status();
  const b = document.body.classList;
  b.toggle('is-open', S.offen && !S.gleichZu);
  b.toggle('is-closing', S.offen && S.gleichZu);
  b.toggle('is-closed', !S.offen && !S.feiertag);
  b.toggle('is-holiday', !!S.feiertag);
  const pille = S.feiertag ? 'Feiertag' : S.offen ? (S.gleichZu ? 'Gleich zu' : 'Geöffnet') : 'Gerade zu';
  $('#live-pill .live-text').textContent = pille;
  $('#live-pill').setAttribute('aria-label', `${pille} – zu den Öffnungszeiten`);
  const wort = S.feiertag ? 'FEIERTAG' : S.offen ? 'OFFEN' : 'ZU';
  $('#offen-wort').textContent = wort; $('#offen-glut').textContent = wort;
  if (S.feiertag) $('#offen-info').innerHTML = S.text + ' ' + PH; else $('#offen-info').textContent = S.text;
  $$('#zeiten tr').forEach(tr => tr.classList.toggle('heute', +tr.dataset.d === S.d));
}
statusZeigen();
setInterval(statusZeigen, 30000);
$('#tor-zettel').innerHTML = S.feiertag ? 'Feiertag –<br>Zeiten prüfen' : S.offen ? 'Moment –<br>wir schließen auf!' : S.text.replace(' · ', '<br>');

/* =========================================================
   Pause-Knopf: hält Daueranimationen an (Neon-Brummen, Laufband)
   ========================================================= */
const pauseBtn = $('#pause');
const ruhig = () => doc.classList.contains('ruhe');
function pauseSetzen(an){
  doc.classList.toggle('ruhe', an);
  pauseBtn.setAttribute('aria-pressed', an ? 'true' : 'false');
  const t = an ? 'Animationen fortsetzen' : 'Animationen anhalten';
  pauseBtn.setAttribute('aria-label', t); pauseBtn.title = t;
  try { localStorage.setItem('steki-ruhe', an ? '1' : '0'); } catch(e){}
}
pauseSetzen(ruhig());
pauseBtn.addEventListener('click', () => pauseSetzen(!ruhig()));

/* =========================================================
   Neon: Buchstaben einzeln zünden
   ========================================================= */
const neon = $('#neon');
neon.innerHTML = [...neon.textContent].map(c => c === ' ' ? '<span class="z">&nbsp;</span>' : `<span class="z">${c}</span>`).join('');
const zs = $$('.z', neon);
zs.forEach(z => { z.style.animationDelay = (0.12 + Math.random() * 0.75).toFixed(2) + 's'; });
zs[5]?.classList.add('kaputt');               // das „E“ brummt ab und zu
function zuenden(){
  neon.classList.add('an');
  setTimeout(() => $('#neon-gr').classList.add('an'), 650);
  setTimeout(() => $('#hero').classList.add('leuchtet'), 300);
}

/* =========================================================
   Stecktafel: aus der echten HTML-Liste Steckbuchstaben bauen
   ========================================================= */
const tafel = $('#tafel');
const spans = s => [...s.toUpperCase()].map(c => c === ' ' ? '<span class="sp"></span>' : `<span class="l">${c}</span>`).join('');
$$('.zeile.kopf, .zeile.trenn', tafel).forEach(p => {
  const t = p.dataset.tafel || p.textContent.trim();
  p.innerHTML = `<span class="sr">${p.innerHTML}</span><span class="steck" aria-hidden="true">${spans(t)}</span>`;
});
$$('.gericht', tafel).forEach((li, i) => {
  const name = li.dataset.tafel || $('.g-name', li).textContent.trim();
  const steck = document.createElement('span');
  steck.className = 'steck'; steck.setAttribute('aria-hidden', 'true');
  steck.innerHTML = `<span class="t-name">${spans(name)}</span><span class="t-preis">${spans(li.dataset.preis)}</span>`;
  li.insertBefore(steck, $('.lasche', li));
  $('.lasche', li).style.setProperty('--i', i);
});
tafel.classList.add('gebaut');
const L = $$('.l', tafel);
const ROT = L.map(() => (Math.random() - .5) * 3.2);   // leicht schief gesteckt – von Hand eben
const DY  = L.map(() => (Math.random() - .5) * 1.6);
L.forEach((l, i) => l.style.setProperty('--r', ROT[i].toFixed(2) + 'deg'));

/* =========================================================
   Abhol-Bon (Dialog) – je Gericht „Anrufen & abholen“
   ========================================================= */
const bon = $('#bon');
if (bon && typeof bon.showModal === 'function'){
  $$('.gericht .lasche', tafel).forEach(a => {
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', e => {
      e.preventDefault();
      const li = a.closest('.gericht');
      const name = $('.g-name', li).textContent.trim();
      $('#bon-gericht').textContent = name;
      $('#bon-sagen').textContent = name;
      $('#bon-preis').textContent = li.dataset.preis;
      $('#bon-quelle').textContent = li.dataset.quelle || 'Uber Eats';
      const zu = $('#bon-zu'); const s = status();
      zu.hidden = s.offen; if (!s.offen) zu.innerHTML = s.bon + (s.feiertag ? ' ' + PH : '');
      bon.showModal();
      $('.bon-papier', bon).scrollTop = 0;
    });
  });
  $('#bon-zu-knopf').addEventListener('click', () => bon.close());
  bon.addEventListener('click', e => { if (e.target === bon) bon.close(); });
}

/* Querformat: Daumenleiste weicht der Speisekarte aus (CSS greift nur bei niedriger Höhe) */
new IntersectionObserver(es => doc.classList.toggle('karte-sichtbar', es[0].isIntersecting), {rootMargin: '-10% 0px -10% 0px'}).observe($('#karte'));

/* =========================================================
   Einblenden beim Reinscrollen
   ========================================================= */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add('da'); io.unobserve(e.target); }
}), {threshold: .15});
$$('.rein').forEach(el => io.observe(el));

/* =========================================================
   Ruhige Variante (prefers-reduced-motion) oder GSAP fehlt
   ========================================================= */
if (RM || !GS){
  neon.classList.add('an'); $('#neon-gr').classList.add('an'); $('#hero').classList.add('leuchtet');
  $$('.kasten').forEach(k => k.classList.add('an'));
  $$('#led .d')[2].textContent = '1';
  $('#offen-schild').classList.add('an');
  if (!GS) $('#tor-hub').style.display = 'none';
  return;
}

gsap.registerPlugin(ScrollTrigger);
L.forEach((l, i) => { l.style.removeProperty('--r'); gsap.set(l, {rotation: ROT[i], y: DY[i]}); });

/* ---------- 1 Rolltor: hoch, hakt, rastet ein – dann zündet die Leuchtreklame ---------- */
const tor = $('#tor');
const auf = S.offen ? (innerHeight < 520 ? -93 : -80) : -42;   // zu: Rolltor bleibt halb unten (Querformat: weiter hoch, sonst verdeckt es das Schild)
const tl = gsap.timeline({delay: .3});
tl.to(tor, {yPercent: auf * .34, duration: .34, ease: 'power2.out'})
  .to(tor, {yPercent: auf * .30, duration: .1, ease: 'power1.in'})          // klemmt kurz
  .to(tor, {y: 3, duration: .05, yoyo: true, repeat: 1, ease: 'none'})        // ruckelt
  .to(tor, {yPercent: auf, duration: .95, ease: 'back.out(1.25)'})
  .add(zuenden, S.offen ? '-=.65' : '-=.25');
// Scroll: Rolltor fährt ganz hoch, Schild kommt näher
gsap.to('#tor-hub', {yPercent: -110, ease: 'none', scrollTrigger: {trigger: '#hero', start: 'top top', end: 'bottom 35%', scrub: .4}});
gsap.to('#schild', {scale: 1.1, ease: 'none', scrollTrigger: {trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true}});

/* ---------- 2 LED-Laufband: Tempo und Richtung folgen dem Scrollen ---------- */
(() => {
  const band = $('#band'); let x = 0, dir = 1, v = 0, sichtbar = false;
  const breite = () => band.firstElementChild.offsetWidth;
  new IntersectionObserver(es => { sichtbar = es[0].isIntersecting; }).observe(band.parentElement);
  ScrollTrigger.create({onUpdate: s => { dir = s.direction; v = Math.min(Math.abs(s.getVelocity()) / 320, 7); }});
  gsap.ticker.add(() => {
    if (!sichtbar || ruhig()) return;
    x -= (1 + v) * dir; v *= .92;
    const W = breite(); if (x <= -W) x += W; if (x > 0) x -= W;
    band.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
  });
})();

/* ---------- 3 Riesensatz Wort für Wort ---------- */
gsap.from('.gross .w', {yPercent: 110, rotation: 6, opacity: 0, stagger: .12, duration: .8, ease: 'back.out(1.6)',
  scrollTrigger: {trigger: '.gross', start: 'top 82%'}});

/* ---------- 4 SIGNATURE: Buchstaben fliegen aus der Kiste an die Tafel ---------- */
const kiste = $('.kiste', tafel);
let ziele = [];
const WILD = L.map(() => (Math.random() - .5) * 170);
function zieleMessen(){
  gsap.set(L, {x: 0, y: i => DY[i]});
  const kb = kiste.getBoundingClientRect();
  ziele = L.map(l => {
    const lb = l.getBoundingClientRect();
    const zx = kb.left + 10 + Math.random() * Math.max(kb.width - 34, 10);
    const zy = kb.top + 12 + Math.random() * Math.max(kb.height - 40, 10);
    return {x: zx - lb.left, y: zy - lb.top};
  });
}
tafel.classList.add('steckt');
const mm = gsap.matchMedia();
mm.add({pin: '(min-width: 1180px) and (min-height: 760px)', frei: '(max-width: 1179px), (max-height: 759px)'}, ctx => {
  const pin = ctx.conditions.pin;
  zieleMessen();
  const st = pin
    ? {trigger: '#tafel-pin', start: 'top top', end: '+=150%', pin: true, scrub: .6}
    : {trigger: '#tafel', start: 'top 92%', end: 'top 22%', scrub: .5};
  st.invalidateOnRefresh = true;
  st.onRefreshInit = zieleMessen;
  const t = gsap.timeline({scrollTrigger: st, onUpdate(){ tafel.classList.toggle('fertig', this.progress() > .985); }});
  t.fromTo(L, {x: i => ziele[i].x, y: i => ziele[i].y, rotation: i => WILD[i], scale: .9},
              {x: 0, y: i => DY[i], rotation: i => ROT[i], scale: 1, duration: 1, ease: 'back.out(1.4)',
               stagger: {each: pin ? .016 : .011, from: 'start'}})
   .from('#zettel', {scale: 0, rotation: -30, duration: .25, ease: 'back.out(2)'}, '>-0.1');
  return () => { tafel.classList.remove('fertig'); };
});

/* ---------- 5 Leuchtkästen klacken nacheinander an ---------- */
ScrollTrigger.create({trigger: '#kaesten', start: 'top 78%', once: true, onEnter: () => {
  $$('.kasten').forEach((k, i) => {
    setTimeout(() => {
      k.classList.add('an');                                   // klack …
      setTimeout(() => k.classList.add('halb'), 90);           // … Röhre zuckt …
      setTimeout(() => k.classList.remove('halb'), 200);       // … und brennt
    }, 160 + i * 280);
  });
}});

/* ---------- 6 LED-Abholnummer: 000 → 001, blinkt langsam (keine harten Blitze) ---------- */
ScrollTrigger.create({trigger: '#led', start: 'top 82%', once: true, onEnter: () => {
  const d = $$('#led .d')[2];
  gsap.timeline({delay: .3})
    .to(d, {yPercent: -100, opacity: 0, duration: .22, ease: 'power2.in'})
    .add(() => { d.textContent = '1'; })
    .fromTo(d, {yPercent: 100, opacity: 0}, {yPercent: 0, opacity: 1, duration: .45, ease: 'back.out(2)'})
    .to('#led', {opacity: .35, repeat: 5, yoyo: true, duration: .3, ease: 'steps(1)'}, '+=.15');
}});

/* ---------- 7 OFFEN-/ZU-Schild zündet beim Reinscrollen ---------- */
ScrollTrigger.create({trigger: '#offen-schild', start: 'top 78%', once: true, onEnter: () => {
  const g = $('#offen-glut'); $('#offen-schild').classList.add('an');
  gsap.fromTo(g, {opacity: .2}, {opacity: 1, duration: 1, ease: 'steps(5)'});
}});

/* ---------- 8 Footer-Wortmarke läuft durch und zündet ---------- */
gsap.fromTo('#riesen', {xPercent: 5}, {xPercent: 0, ease: 'none', scrollTrigger: {trigger: '.fuss', start: 'top bottom', end: 'bottom bottom', scrub: true}});
ScrollTrigger.create({trigger: '.fuss', start: 'top 70%', once: true, onEnter: () => $('#riesen').classList.add('an')});

/* ---------- Neon-Cursor (nur Maus) ---------- */
if (MAUS){
  const c = $('#cursor');
  const xs = gsap.quickTo(c, 'x', {duration: .22, ease: 'power3'}), ys = gsap.quickTo(c, 'y', {duration: .22, ease: 'power3'});
  addEventListener('mousemove', e => { xs(e.clientX); ys(e.clientY); c.classList.add('da'); }, {passive: true});
  document.addEventListener('mouseleave', () => c.classList.remove('da'));
  document.addEventListener('mouseover', e => c.classList.toggle('ring', !!e.target.closest('a, button, .gericht')));
}

addEventListener('load', () => ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
