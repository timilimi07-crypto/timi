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
  // RM = stehendes Bild ohne Bewegung (reduzierte Bewegung oder „Bewegung anhalten“)
  let RM = RM_MQ.matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const MOBILE = innerWidth < 821;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const map = (v, a, b) => clamp((v - a) / (b - a));
  const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ================================================================
     SIGNATURE: Gegensatz in einem Bild
     Eine Horizontlinie: links zittert sie (Stadt), nach rechts wird sie glatt
     und trägt die Sonne (Pastow). Scrollen oder Hovern beruhigt das linke Stück.
     ================================================================ */
  const hero = $('#hero'), hzEl = $('#hz'), cv = $('#wave'), ctx = cv.getContext('2d');
  const STEP = MOBILE ? 4 : 3;           // Abtastung in px
  const DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1.25 : 2);
  // Stadt = eine Hauptlinie plus zwei blasse Nebenstränge, die rechts in ihr aufgehen
  const strands = [
    { a: 1, off: 0, f1: .021, f2: .067, s1: 1.7, s2: 2.9, ph: 0 },
    { a: .26, off: -1, f1: .017, f2: .054, s1: 1.3, s2: 3.4, ph: 2.1 },
    { a: .18, off: 1, f1: .025, f2: .071, s1: 2.1, s2: 2.4, ph: 4.2 }
  ];
  let W = 0, H = 0, ly = 0, cityEnd = .5, t = 0, visible = true, running = false, fc = 0;
  let last = performance.now(), lastInput = performance.now(), born = performance.now();
  let calm = 0, calmT = 0, hover = 0, drawn = RM ? 1 : 0;

  function size() {
    const w = cv.clientWidth, h = cv.clientHeight;
    if (w < 2 || h < 2) return;          // noch nicht layoutet
    if (Math.abs(w - W) < 1 && Math.abs(h - H) < 1) return;
    W = w; H = h; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ly = H * (parseFloat(getComputedStyle(hzEl).getPropertyValue('--ly')) || 64) / 100;   // Linienhöhe kommt aus dem CSS
    cityEnd = MOBILE ? .56 : .42;        // bis hierhin klingt die Unruhe aus
    draw();
  }
  const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!W) return;
    const maxA = (MOBILE ? 15 : 22) * (1 - .86 * calm);       // ganz still wird die Stadt nie
    const tick = Math.floor(t * 9) * 1.7;                      // feines Zittern in kleinen Sprüngen
    const xEnd = W * drawn;
    strands.forEach((s, k) => {
      const alpha = s.a * (k ? (1 - .7 * calm) : 1);
      if (alpha < .01) return;
      ctx.beginPath();
      for (let x = 0; x <= xEnd + STEP; x += STEP) {
        const xx = Math.min(x, xEnd), u = xx / W;
        const env = 1 - smooth(.03, cityEnd, u);               // links voll, rechts null
        const jit = ((Math.sin(xx * 12.9898 + k * 78.233 + tick) * 43758.5453) % 1);
        const wav = Math.sin(xx * s.f1 + t * s.s1 + s.ph) * .55 + Math.sin(xx * s.f2 - t * s.s2) * .3 + jit * .3;
        const y = ly + s.off * 7 * env + maxA * env * wav;
        x ? ctx.lineTo(xx, y) : ctx.moveTo(xx, y);
      }
      ctx.strokeStyle = `rgba(29,35,32,${alpha.toFixed(3)})`;
      ctx.lineWidth = k ? 1 : 1.25;
      ctx.stroke();
    });
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; fc++;
    if (drawn < 1) {                                            // Linie zieht sich einmal von links nach rechts
      drawn = RM ? 1 : easeOut(clamp((now - born - 150) / 1700));
      if (drawn > .62) hzEl.classList.add('on');                // Sonne geht auf, sobald die Linie bei ihr ist
    }
    calmT = Math.max(clamp(scrollY / (innerHeight * .45)), hover);
    calm += (calmT - calm) * Math.min(1, dt * 2.2);
    t += dt * (1 - .75 * calm);                                 // auch die Zeit wird langsamer
    if (!(MOBILE && fc % 2)) draw();                            // Handy: 30 fps genügen
    const settled = drawn >= 1 && Math.abs(calmT - calm) < .002 && now - lastInput > 8000;
    if (visible && !RM && !settled) requestAnimationFrame(frame); else running = false;
  }
  function kick() { if (!running && !RM) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  size();
  // Größe des Canvas kann sich nach dem Laden ändern (Schriften, eingebettete Vorschau, Leisten) – sonst wird die Zeichnung verzerrt
  if ('ResizeObserver' in window) new ResizeObserver(() => { size(); kick(); }).observe(cv);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { size(); kick(); });
  if (RM) { hzEl.classList.add('on'); draw(); }
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { size(); kick(); }, 120); });
  ['scroll', 'touchstart', 'wheel', 'keydown', 'mousemove'].forEach(ev => addEventListener(ev, () => { lastInput = performance.now(); kick(); }, { passive: true }));
  if (FINE) {
    hzEl.addEventListener('pointerenter', () => { hover = 1; kick(); });
    hzEl.addEventListener('pointerleave', () => { hover = 0; kick(); });
  }

  /* ---------- Bewegung anhalten (WCAG 2.2.2) ---------- */
  const calmBtn = $('#calm'), calmLbl = $('#calmLbl');
  // Sichtbarer Text am Handy kurz. Der Name für Screenreader bleibt „Bewegung anhalten“ (+ aria-pressed).
  function calmLabel() {
    const on = root.classList.contains('calm'), small = innerWidth < 821;
    calmLbl.textContent = small ? (on ? 'Weiter' : 'Pause') : (on ? 'Bewegung fortsetzen' : 'Bewegung anhalten');
  }
  calmLabel(); addEventListener('resize', calmLabel);
  function applyStill() {
    RM = RM_MQ.matches || root.classList.contains('calm');
    if (RM) { drawn = 1; hzEl.classList.add('on'); draw(); }   // stehendes Bild: Gegensatz bleibt lesbar
    else { lastInput = performance.now(); kick(); }
  }
  calmBtn.addEventListener('click', () => {
    const on = !root.classList.contains('calm');
    root.classList.toggle('calm', on);
    calmBtn.setAttribute('aria-pressed', on);
    calmLabel();
    applyStill();
  });
  RM_MQ.addEventListener('change', applyStill);
  // Läuft nur, solange der Hero sichtbar ist; ruht er 8 s ohne Eingabe, bleibt das letzte Bild stehen (Akku).
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(hzEl);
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
    const past = y > 24;                       // Navigation bekommt ihren Grund, sobald sich etwas unter ihr bewegt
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

})();
