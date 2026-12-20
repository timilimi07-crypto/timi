/* =====================================================================
   Hotel-Pension Pastow · Demo-Website · main.js (Vanilla, ohne Bibliothek)
   ===================================================================== */

/* ---------- Einstellungen (hier anpassen, keine weiteren Stellen nötig) ---------- */
const CONFIG = {
  // [FEHLT: E-Mail-Adresse] – sobald bekannt eintragen, z. B. 'info@…'.
  // Leer = Demo-Modus: Formular prüft, zeigt Danke-Meldung, sendet aber nichts.
  // Gesetzt = Anfrage wird im Mailprogramm des Gastes vorbereitet (mailto), keine Daten an Dritte.
  anfrageMail: '',

  // [PRÜFEN: Betriebsferien] – nur Suchausschnitt (23.12.2026–10.01.2027). Standardmäßig AUS.
  betriebsferien: { aktiv: false, von: '2026-12-23', bis: '2027-01-10' },

  // Check-in-Zeiten laut Hausregeln (Booking): 14–18 Uhr, Europe/Berlin
  checkin: { von: 14 * 60, bis: 18 * 60 }
};

(() => {
  const root = document.documentElement;
  const RM_MQ = matchMedia('(prefers-reduced-motion: reduce)');
  const LOW_MQ = matchMedia('(max-height: 500px)');      // Handy quer, starker Zoom: ruhiges Endbild im Fluss
  // RM = ruhiges Endbild ohne Weg dorthin (reduzierte Bewegung, „Bewegung anhalten“ oder sehr niedriges Fenster)
  let RM = RM_MQ.matches || LOW_MQ.matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const MOBILE = innerWidth < 821;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const map = (v, a, b) => clamp((v - a) / (b - a));
  const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ================================================================
     SIGNATURE: Die Linie wird still
     Lärm (zitternde Linien + Wörter) → ein einziger Horizont, „Still.“, Sonne.
     ================================================================ */
  const hero = $('#hero'), cv = $('#wave'), ctx = cv.getContext('2d');
  const noiseEls = $$('#noise span');
  const pa = $('.ph-a'), pb = $('.ph-b'), pc = $('.ph-c');
  const sun = $('#sun'), halo = $('#halo'), km = $('#km'), cta = $('#heroCta'), hint = $('#hint');
  const N = MOBILE ? 13 : 23;            // Anzahl Linien (Handy weniger)
  const STEP = MOBILE ? 7 : 5;           // Abtastung in px
  const DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1.25 : 2);
  const seeds = [...Array(N)].map(() => ({
    f1: .004 + Math.random() * .01, f2: .018 + Math.random() * .03,
    s1: .6 + Math.random() * 1.4, s2: 1 + Math.random() * 2.5,
    ph: Math.random() * 6.28, amp: .55 + Math.random() * .45
  }));
  let W = 0, H = 0, target = RM ? 1 : 0, prog = RM ? 1 : 0, t = 0, visible = true, idleCalm = 0, idleEase = 0;
  let running = false, last = performance.now(), lastKm = '', hzF = .64, fc = 0, lastInput = performance.now();
  const nOp = noiseEls.map(() => -1);

  function size() {
    hzF = (parseFloat(getComputedStyle(root).getPropertyValue('--hz')) || 64) / 100;   // Horizont-Höhe kommt aus dem CSS
    const w = cv.clientWidth, h = cv.clientHeight;
    // Handy: Adressleiste ändert die Höhe minimal → nur bei echten Änderungen neu aufbauen
    if (Math.abs(w - W) < 1 && Math.abs(h - H) < 80) return;
    W = w; H = h; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  size();
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { size(); heroFrame(); kick(); }, 120); });

  const hzY = () => H * hzF;
  function draw() {
    const e = easeInOut(map(prog, 0, .86));          // 0 = Lärm, 1 = Stille
    const calm = Math.max(e, idleEase * .35);
    ctx.clearRect(0, 0, W, H);
    const hy = hzY(), startC = H * .43, gap = MOBILE ? 15 : 17;
    const maxA = (MOBILE ? 34 : 58) * Math.pow(1 - calm, 1.4);
    const mid = (N - 1) / 2, midI = Math.round(mid);
    const tick = Math.floor(t * 14) * 3.1;
    for (let i = 0; i < N; i++) {
      const s = seeds[i], d = i - mid, isMid = i === midI;
      const baseY = (startC + d * gap) * (1 - e) + hy * e;
      let a = isMid ? 1 : (.42 * (1 - e)) * (1 - Math.abs(d) / (mid + 1) * .5);
      if (!isMid && e > .92) a *= (1 - e) / .08;
      if (a < .01) continue;
      ctx.beginPath();
      for (let x = -STEP; x <= W + STEP; x += STEP) {
        const env = .3 + .7 * Math.abs(Math.sin(x * .0035 + t * .35 + i * .7));
        const jitter = (Math.sin(x * 12.9898 + i * 78.233 + tick) * 43758.5453) % 1;
        const y = baseY + maxA * s.amp * env * (Math.sin(x * s.f1 + t * s.s1 + s.ph) * .55 + Math.sin(x * s.f2 - t * s.s2) * .3 + jitter * .28);
        x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(29,35,32,${a.toFixed(3)})`;
      ctx.lineWidth = isMid ? (1 + .4 * e) : 1;
      ctx.stroke();
    }
  }

  // Satz-Maske: rein zwischen p0..p1, raus zwischen p2..p3 (Zeilen leicht versetzt)
  function phrase(el, p0, p1, p2, p3, p) {
    const inn = easeOut(map(p, p0, p1)), out = easeOut(map(p, p2, p3));
    const y = (1 - inn) * 105 - out * 105;
    const vis = !(inn <= .001 || out >= .999);
    if (el._vis !== vis) { el.style.visibility = vis ? 'visible' : 'hidden'; el._vis = vis; }
    if (!vis) return;
    $$('.l>span', el).forEach((s, k) => {
      const lag = k * 7;
      s.style.transform = `translate3d(0,${clamp(y + (inn < 1 ? lag * (1 - inn) : 0), -105, 105)}%,0)`;
    });
  }

  function heroFrame() {
    const r = hero.getBoundingClientRect();
    target = RM ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight));
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; fc++;
    prog += (target - prog) * (RM ? 1 : Math.min(1, dt * 5));
    idleEase += (idleCalm - idleEase) * Math.min(1, dt * 1.2);     // Restwellen glätten sich weich
    const e = map(prog, 0, .86);
    const resting = Math.abs(target - prog) < .001;
    t += dt * (.15 + 1.15 * (1 - easeInOut(e)));                   // die Zeit selbst wird langsamer
    // Handy im Ruhezustand: nur jedes zweite Bild zeichnen (30 fps) – spart Akku, sieht gleich aus
    if (!(MOBILE && resting && fc % 2)) draw();
    if (!RM) {
      const j = (1 - e) * 2.2, jitterNow = fc % 3 === 0 && j > .05;   // Lärmwörter nur jedes 3. Bild neu würfeln
      noiseEls.forEach((n, i) => {
        const fadeAt = .03 + i * .045, o = +(1 - map(prog, fadeAt, fadeAt + .12)).toFixed(3);
        if (o !== nOp[i]) { n.style.opacity = o; nOp[i] = o; }
        if (o > 0 && jitterNow) n.style.transform = `translate3d(${((Math.random() - .5) * j).toFixed(2)}px,${((Math.random() - .5) * j).toFixed(2)}px,0)`;
      });
      phrase(pa, -1, 0, .14, .3, prog);
      phrase(pb, .28, .42, .54, .66, prog);
      phrase(pc, .66, .9, 2, 3, prog);
      hint.style.opacity = (1 - map(prog, 0, .08)).toFixed(2);
    } else phrase(pc, -1, 0, 2, 3, 1);
    const sp = easeOut(map(prog, .78, 1));
    sun.style.transform = `translate3d(0,${(105 - 65 * sp).toFixed(2)}%,0)`;
    halo.style.opacity = (sp * .9).toFixed(3);
    // Zähler erreicht 6,0 genau dann, wenn „Sechs Kilometer Luftlinie weiter …“ steht
    const k = (6 * easeInOut(map(prog, .03, .44))).toFixed(1).replace('.', ',');
    if (k !== lastKm) { km.textContent = k; lastKm = k; }
    cta.classList.toggle('on', prog > .88 || RM);
    // Läuft nur, solange der Hero sichtbar ist und sich noch etwas bewegt.
    // Ruht der Hero 8 s ohne Eingabe, bleibt das letzte Bild stehen (Akku).
    const settled = resting && (RM || now - lastInput > 8000);
    if (visible && !settled) requestAnimationFrame(frame); else running = false;
  }
  function kick() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  addEventListener('scroll', heroFrame, { passive: true }); heroFrame();
  ['scroll', 'touchstart', 'wheel', 'keydown', 'mousemove'].forEach(ev => addEventListener(ev, () => { lastInput = performance.now(); kick(); }, { passive: true }));

  /* ---------- Bewegung anhalten (WCAG 2.2.2) und niedrige Fenster ---------- */
  const calmBtn = $('#calm'), calmLbl = $('#calmLbl');
  // Sichtbarer Text: am Handy kurz, damit er nicht über den Lärmwörtern liegt. Der Name für Screenreader bleibt „Bewegung anhalten“ (+ aria-pressed).
  function calmLabel() {
    const on = root.classList.contains('calm'), small = innerWidth < 821;
    calmLbl.textContent = small ? (on ? 'Weiter' : 'Pause') : (on ? 'Bewegung fortsetzen' : 'Bewegung anhalten');
  }
  calmLabel(); addEventListener('resize', calmLabel);
  function applyStill(jumpTop) {
    const was = RM;
    RM = RM_MQ.matches || LOW_MQ.matches || root.classList.contains('calm');
    if (RM) { target = prog = 1; }
    else if (was) { heroFrame(); prog = target; }
    W = 0; size(); kick();
    if (jumpTop && scrollY < hero.offsetHeight + innerHeight) scrollTo(0, 0);
  }
  calmBtn.addEventListener('click', () => {
    const on = !root.classList.contains('calm');
    root.classList.toggle('calm', on);
    calmBtn.setAttribute('aria-pressed', on);
    calmLabel();
    $('#hush').classList.remove('on');
    applyStill(true);
  });
  LOW_MQ.addEventListener('change', () => applyStill(false));
  RM_MQ.addEventListener('change', () => applyStill(false));
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(hero);
  kick();

  /* ================================================================
     Masken-Reveals, Bildvorhänge, Skala, Footer-Horizont
     Hinweis: Elemente mit clip-path:inset(100%) meldet der IntersectionObserver
     nie als sichtbar – deshalb wird bei Bildflächen der Elternrahmen beobachtet.
     ================================================================ */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('in');
    $$(':scope > .ph', el).forEach(p => p.classList.add('in'));
    io.unobserve(el);
  }), { rootMargin: '0px 0px -12% 0px', threshold: .01 });
  $$('.rv, .scale, #giant').forEach(el => io.observe(el));
  $$('.ph').forEach(ph => io.observe(ph.parentElement));

  /* ================================================================
     01 Das Haus: Wörter werden mit dem Scroll nacheinander dunkel
     ================================================================ */
  const words = $('#words');
  (function split(node) {
    [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) f.append(w);
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); }
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) split(c);
    });
  })(words);
  const ws = $$('.w', words);
  const praise = $$('#praise li');

  /* ================================================================
     Scroll: Wörter, Gästelob-Liste, Navigation
     ================================================================ */
  const nav = $('#nav');
  let lastY = scrollY, ticking = false, lastN = -1;
  function onScroll() {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    const r = words.getBoundingClientRect();
    const p = RM ? 1 : clamp((vh * .85 - r.top) / (r.height * .6 + vh * .25));
    const n = Math.round(p * ws.length);
    if (n !== lastN) { ws.forEach((w, i) => w.classList.toggle('on', i < n)); lastN = n; }
    let best = null, bd = 1e9;
    praise.forEach(li => { const b = li.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - vh * .5); if (d < bd) { bd = d; best = li; } });
    praise.forEach(li => li.classList.toggle('on', li === best && bd < vh * .35));
    const past = y > hero.offsetHeight - vh * 1.02;
    nav.classList.toggle('is-solid', past);
    // Navigation weicht beim Runterscrollen aus und kommt beim Hochscrollen zurück
    if (!RM) nav.classList.toggle('is-hidden', past && y > lastY + 4 && y > hero.offsetHeight);
    if (y < lastY - 4 || !past) nav.classList.remove('is-hidden');
    lastY = y;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Aktiver Abschnitt in der Navigation
  const navLinks = $$('.nav a[href^="#"]:not(.btn)');
  const navIO = new IntersectionObserver(es => es.forEach(en => {
    const a = navLinks.find(l => l.getAttribute('href') === '#' + en.target.id);
    if (a) a.classList.toggle('is-here', en.isIntersecting);
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['zimmer', 'fruehstueck', 'lage'].forEach(id => navIO.observe(document.getElementById(id)));

  /* ================================================================
     Check-in-Live-Status (Europe/Berlin)
     ================================================================ */
  function berlinNow() {
    const parts = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = k => parts.find(p => p.type === k).value;
    return { iso: `${g('year')}-${g('month')}-${g('day')}`, min: +g('hour') * 60 + +g('minute') };
  }
  const fmtDur = x => { const h = Math.floor(x / 60), m = x % 60; return [h ? h + ' Std.' : '', m ? m + ' Min.' : ''].filter(Boolean).join(' '); };
  const isoPlus = (iso, d) => { const dt = new Date(iso + 'T12:00:00Z'); dt.setUTCDate(dt.getUTCDate() + d); return dt.toISOString().slice(0, 10); };
  const deDate = iso => iso.split('-').reverse().join('.');
  const st = $('#status'), stTxt = $('#stTxt'), stSub = $('#stSub');
  function status() {
    const now = berlinNow(), m = now.min, bf = CONFIG.betriebsferien, c = CONFIG.checkin;
    let a, b, open = false;
    if (bf.aktiv && now.iso >= bf.von && now.iso <= bf.bis) {
      a = 'Wir machen gerade Betriebsferien';
      b = `Ab ${deDate(isoPlus(bf.bis, 1))} sind wir wieder für Sie da. Anfragen beantworten wir danach.`;
    } else if (m < c.von) { a = 'Check-in heute ab 14 Uhr'; b = 'in ' + fmtDur(c.von - m) + ' · bis 18 Uhr'; }
    else if (m < c.bis) { open = true; a = 'Check-in läuft gerade'; b = 'noch ' + fmtDur(c.bis - m) + ' · bitte Ankunftszeit vorher mitteilen'; }
    else { a = 'Check-in wieder morgen ab 14 Uhr'; b = 'Check-in täglich 14–18 Uhr · Check-out bis 11 Uhr'; }
    if (stTxt.textContent !== a) stTxt.textContent = a;
    if (stSub.textContent !== b) stSub.textContent = b;
    st.classList.toggle('closed', !open);
  }
  status(); setInterval(status, 30000);

  /* ================================================================
     Anfrageformular: prüfen, Danke-Meldung, optional mailto (keine Dritten)
     ================================================================ */
  const form = $('#ask'), thanks = $('#thanks'), sum = $('#sum');
  const F = id => document.getElementById(id);
  const today = berlinNow().iso;
  F('an').min = today; F('ab').min = isoPlus(today, 1);
  F('an').addEventListener('change', () => { if (F('an').value) F('ab').min = isoPlus(F('an').value, 1); });

  // „Familienzimmer anfragen“ wählt das Zimmer im Formular vor
  $$('[data-room]').forEach(a => a.addEventListener('click', () => {
    F('zi').value = a.dataset.room;
    if (+F('pe').value < 3 && a.dataset.room === 'Familienzimmer') F('pe').value = '3';
  }));

  const MSG = {
    an: 'Bitte wählen Sie Ihren Anreisetag.',
    ab: 'Bitte wählen Sie Ihren Abreisetag.',
    past: 'Der Anreisetag liegt in der Vergangenheit. Bitte wählen Sie ein späteres Datum.',
    order: 'Die Abreise muss mindestens einen Tag nach der Anreise liegen.',
    dz: 'Ein Doppelzimmer ist für höchstens 2 Personen. Für 3 oder 4 Personen passt das Familienzimmer.',
    name: 'Bitte geben Sie Ihren Namen an.',
    kontakt: 'Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an, damit wir antworten können.',
    kontaktBad: 'Das sieht noch nicht nach einer E-Mail-Adresse oder Telefonnummer aus. Bitte prüfen Sie die Angabe.'
  };
  function setErr(inputId, errId, msg) {
    const input = F(inputId), box = input.closest('.f, .check'), err = F(errId);
    err.textContent = msg || '';
    box.classList.toggle('bad', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validate() {
    const an = F('an').value, ab = F('ab').value, k = F('kontakt').value.trim();
    const res = [];
    res.push(setErr('an', 'err-an', !an ? MSG.an : (an < berlinNow().iso ? MSG.past : '')));
    res.push(setErr('ab', 'err-ab', !ab ? MSG.ab : (an && ab <= an ? MSG.order : '')));
    const dzBad = F('zi').value === 'Doppelzimmer' && +F('pe').value > 2;
    res.push(setErr('zi', 'err-zi', dzBad ? MSG.dz : ''));
    F('pe').setAttribute('aria-invalid', dzBad ? 'true' : 'false'); F('pe').closest('.f').classList.toggle('bad', dzBad);
    res.push(setErr('name', 'err-name', F('name').value.trim() ? '' : MSG.name));
    const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(k), telOk = /^\+?[\d\s/()-]{6,}$/.test(k) && k.replace(/\D/g, '').length >= 6;
    res.push(setErr('kontakt', 'err-kontakt', !k ? MSG.kontakt : (mailOk || telOk ? '' : MSG.kontaktBad)));
    return res;
  }
  // Nach dem ersten Absenden: Fehler live nachführen
  let tried = false;
  form.addEventListener('input', () => { if (tried) { const bad = validate().filter(ok => !ok).length; sum.classList.toggle('on', bad > 1); } });
  form.addEventListener('change', () => { if (tried) { const bad = validate().filter(ok => !ok).length; sum.classList.toggle('on', bad > 1); } });

  form.addEventListener('submit', e => {
    e.preventDefault(); tried = true;
    const res = validate(), bad = res.filter(ok => !ok).length;
    sum.classList.toggle('on', bad > 1);
    if (bad) {
      const first = $('[aria-invalid="true"]', form);
      first && first.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    if (CONFIG.anfrageMail) {
      const body = [
        `Anreise: ${deDate(d.an)}`, `Abreise: ${deDate(d.ab)}`, `Zimmer: ${d.zi}`, `Gäste: ${d.pe}`,
        `Frühstück: ${d.fr}`, `Name: ${d.name}`, `Kontakt: ${d.kontakt}`, d.nachricht ? `Nachricht: ${d.nachricht}` : ''
      ].filter(Boolean).join('\n');
      location.href = `mailto:${CONFIG.anfrageMail}?subject=${encodeURIComponent('Zimmeranfrage ' + deDate(d.an) + '–' + deDate(d.ab))}&body=${encodeURIComponent(body)}`;
      $('#demoNote').textContent = 'Ihr E-Mail-Programm wurde mit der fertigen Anfrage geöffnet. Bitte dort noch auf „Senden“ tippen.';
    }
    form.hidden = true; thanks.hidden = false;
    requestAnimationFrame(() => thanks.focus());
  });
  // „Weitere Anfrage stellen“: Formular leeren und wieder zeigen
  $('#again').addEventListener('click', () => {
    form.reset(); tried = false; sum.classList.remove('on');
    $$('.bad', form).forEach(b => b.classList.remove('bad'));
    $$('[aria-invalid]', form).forEach(i => i.setAttribute('aria-invalid', 'false'));
    thanks.hidden = true; form.hidden = false; F('an').focus();
  });

  /* ================================================================
     Handy-Menü
     ================================================================ */
  const menuBtn = $('#menuBtn'), menuLbl = $('#menuLbl'), panel = $('#mpanel');
  // Solange das Menü offen ist: Rest der Seite inert (Fokus bleibt im Menü), Seite scrollt nicht, Daumenleiste aus
  const outside = () => [$('main'), $('footer'), $('#mbar'), $('.skip'), $('.mark', nav), ...$$('.nav li:not(.only-m)')].filter(Boolean);
  function menu(open, focusBack) {
    panel.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    root.classList.toggle('menu-on', open);
    outside().forEach(el => { el.inert = open; });
    menuBtn.setAttribute('aria-expanded', open);
    menuLbl.textContent = open ? 'Schließen' : 'Menü';
    if (open) $('a', panel).focus(); else if (focusBack) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => menu(!panel.classList.contains('open')));
  $$('a', panel).forEach(a => a.addEventListener('click', () => menu(false)));
  // Tipp auf eine leere Fläche des Menüs schließt es
  panel.addEventListener('click', e => { if (!e.target.closest('a, button')) menu(false, true); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('open')) menu(false, true); });
  addEventListener('resize', () => { if (innerWidth > 820 && panel.classList.contains('open')) menu(false); });

  /* ================================================================
     Ruhiger Cursor (nur Maus): träger Ring, über Links ein Rapsschimmer
     ================================================================ */
  if (FINE && !RM) {
    root.classList.add('has-cur');
    const c = $('#cur'), lage = $('#lage');
    let x = 0, y = 0, cx = 0, cy = 0, moving = false, first = true;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; if (first) { cx = x; cy = y; first = false; } root.classList.add('cur-on'); if (!moving) { moving = true; requestAnimationFrame(f); } }, { passive: true });
    document.addEventListener('mouseleave', () => root.classList.remove('cur-on'));
    document.addEventListener('mouseover', e => c.classList.toggle('big', !!e.target.closest('a,button,input,select,textarea,label')));
    function f() {
      cx += (x - cx) * .09; cy += (y - cy) * .09;
      c.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      const r = lage.getBoundingClientRect(); c.classList.toggle('on-dark', cy > r.top && cy < r.bottom);
      if (Math.abs(x - cx) + Math.abs(y - cy) > .3) requestAnimationFrame(f); else moving = false;
    }
  }

  /* ================================================================
     Das zweite Hinsehen: Wer 6 Sekunden still hält, wird belohnt
     ================================================================ */
  const hush = $('#hush'); let idleT, shown = false;
  function wake() {
    clearTimeout(idleT); hush.classList.remove('on'); idleCalm = 0;
    idleT = setTimeout(() => {
      if (!RM && !nav.classList.contains('menu-open') && (!shown || Math.random() < .5)) { hush.classList.add('on'); shown = true; }
      idleCalm = 1; kick();
    }, 6000);
  }
  ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, wake, { passive: true }));
  wake();
})();
