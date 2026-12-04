/* ==========================================================================
   JORDAN Haustechnik – main.js (Demo)
   Effekte nach dem Vorbild von casamomo.at: Ladebildschirm, sanftes Scrollen,
   Wort-Animationen, Parallax, fixierte Bühne, Laufzeilen, Karten-Neigung.
   Dazu: Formulare (Netlify Forms) mit Bestätigung auf der Seite.
   Alles funktioniert auch ohne JavaScript (dann ohne Animationen).
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const MOTION = root.classList.contains('motion');
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  if (gsap && ST) { gsap.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Sanftes Scrollen (Lenis) ---------- */
  let lenis = null;
  function initSmoothScroll() {
    if (!MOTION || !window.Lenis || !FINE) return;
    lenis = new window.Lenis({ lerp: 0.1, anchors: { offset: -100 }, autoRaf: !gsap });
    root.classList.add('lenis');
    if (gsap && ST) {
      lenis.on('scroll', ST.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------- Ladebildschirm (nur beim ersten Besuch pro Sitzung) ---------- */
  function initLoader() {
    const loader = $('.loader');
    if (!loader || !root.classList.contains('has-loader')) { if (loader) loader.remove(); return; }
    root.classList.add('is-intro');
    if (lenis) lenis.stop();
    const count = $('[data-loader-count]', loader);
    const t0 = performance.now();
    const MIN = 1400, MAX = 4500;
    let ready = document.readyState === 'complete', shown = 0, done = false;
    if (!ready) window.addEventListener('load', () => { ready = true; }, { once: true });
    const finish = () => {
      if (done) return; done = true;
      count.textContent = '100'; loader.style.setProperty('--p', 1);
      try { sessionStorage.setItem('jordan-intro', '1'); } catch (e) { /* privat */ }
      setTimeout(() => {
        loader.classList.add('is-leaving');
        setTimeout(() => { root.classList.remove('is-intro'); if (lenis) lenis.start(); if (ST) ST.refresh(); }, 300);
        setTimeout(() => { loader.remove(); root.classList.remove('has-loader'); }, 1100);
      }, 200);
    };
    const tick = (now) => {
      const el = now - t0;
      const target = ready && el > MIN ? 100 : Math.min(90, (el / MIN) * 90);
      shown += (target - shown) * 0.12;
      count.textContent = Math.round(shown);
      loader.style.setProperty('--p', (shown / 100).toFixed(3));
      if ((ready && el > MIN && shown > 99.4) || el > MAX) finish(); else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Überschriften in Wörter zerlegen (steigen aus einer Maske auf) ---------- */
  function splitTitles() {
    if (!MOTION) return;
    $$('.split').forEach((el) => {
      let wi = 0;
      const walk = (node) => {
        Array.from(node.childNodes).forEach((n) => {
          if (n.nodeType === 3) {
            const parts = n.textContent.split(/(\s+)/);
            const frag = document.createDocumentFragment();
            parts.forEach((p) => {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
              const o = document.createElement('span'); o.className = 'split-w';
              const i = document.createElement('span'); i.style.setProperty('--wi', wi++); i.textContent = p;
              o.appendChild(i); frag.appendChild(o);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
        });
      };
      el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
      walk(el);
      $$('.split-w', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
      el.classList.add('is-split');
    });
  }

  /* ---------- Zahlen hochzählen ---------- */
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    if (!MOTION || isNaN(target)) return;
    const plain = el.hasAttribute('data-plain');
    const fmt = (v) => v.toLocaleString('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: !plain });
    const start = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Einblenden beim Scrollen ---------- */
  function initReveal() {
    $$('[data-reveal-group]').forEach((g) => $$('[data-reveal]', g).forEach((el, i) => el.style.setProperty('--i', i)));
    if (!MOTION || !('IntersectionObserver' in window)) return;
    const targets = [
      ...$$('[data-reveal-group]'),
      ...$$('[data-reveal]').filter((el) => !el.closest('[data-reveal-group]')),
      ...$$('.split').filter((el) => !el.closest('[data-reveal-group]')),
      ...$$('[data-count]').filter((el) => !el.closest('[data-reveal-group]'))
    ];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('is-in');
        const counters = el.hasAttribute('data-count') ? [el] : $$('[data-count]', el);
        counters.forEach((c) => setTimeout(() => countUp(c), 250));
        const items = el.hasAttribute('data-reveal') ? [el] : $$('[data-reveal]', el);
        setTimeout(() => items.forEach((x) => x.classList.add('is-done')), 1100 + items.length * 110);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    let clips = [];
    targets.forEach((t) => { if (t.getAttribute('data-reveal') === 'clip') clips.push(t); else io.observe(t); });
    const checkClips = () => {
      if (!clips.length) return;
      const vh = window.innerHeight;
      clips = clips.filter((c) => {
        const r = c.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) { c.classList.add('is-in'); return false; }
        return true;
      });
      if (!clips.length) window.removeEventListener('scroll', checkClips);
    };
    window.addEventListener('scroll', checkClips, { passive: true });
    checkClips();
  }

  /* ---------- Scroll: Fortschritt, Header, Parallax, Hero, Laufzeilen ---------- */
  function initScroll() {
    const header = $('.site-header');
    const bar = $('.progress__bar');
    const actionBar = $('.action-bar');
    const toTop = $('.to-top');
    const hero = $('.hero');
    const heroContent = $('[data-hero-content]');
    const parallax = MOTION ? $$('[data-parallax]') : [];
    const rows = MOTION ? $$('[data-scroll-x]') : [];
    const footerWord = MOTION ? $('.footer__word') : null;
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY, vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? Math.min(y / max, 1) : 0;
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (toTop) { toTop.style.setProperty('--p', p.toFixed(3)); toTop.classList.toggle('is-visible', y > vh * 0.8); }
      if (header) header.classList.toggle('is-solid', y > 30);
      if (actionBar) actionBar.classList.toggle('is-visible', y > (hero ? hero.offsetHeight * 0.5 : 250));

      for (const el of parallax) {
        const host = el.closest('[data-parallax-host]') || el.parentElement;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const speed = parseFloat(el.dataset.parallax) || 0;
        const off = (r.top + r.height / 2 - vh / 2) * -1;
        el.style.setProperty('--py', `${(off * speed).toFixed(1)}px`);
        if (el.dataset.rot) el.style.setProperty('--rot', `${(off * parseFloat(el.dataset.rot) * 0.02).toFixed(2)}deg`);
      }
      if (!MOTION) return;
      if (hero && heroContent && y < hero.offsetHeight) {
        const k = y / hero.offsetHeight;
        heroContent.style.transform = `translate3d(0, ${(y * 0.3).toFixed(1)}px, 0)`;
        heroContent.style.opacity = Math.max(0, 1 - k * 1.3).toFixed(3);
        hero.style.setProperty('--py', `${(y * 0.15).toFixed(1)}px`);
      }
      for (const row of rows) {
        const r = row.parentElement.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) continue;
        row.style.setProperty('--sx', `${((vh - r.top) * parseFloat(row.dataset.scrollX)).toFixed(1)}px`);
      }
      if (footerWord) {
        const r = footerWord.getBoundingClientRect();
        if (r.top < vh) {
          const k = Math.max(0, Math.min(1, (vh - r.top) / (r.height + 120)));
          $$('span', footerWord).forEach((s, i) => s.style.setProperty('--fy', `${((1 - k) * (40 + i * 12)).toFixed(1)}%`));
        }
      }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    if (toTop) toTop.addEventListener('click', () => { if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- Hero: Bild folgt sanft der Maus ---------- */
  function initHero() {
    const hero = $('.hero');
    if (!hero) return;
    if (!MOTION || !FINE) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      hero.style.setProperty('--mx', cx.toFixed(3)); hero.style.setProperty('--my', cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : null;
    };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = -((e.clientX - r.left) / r.width - 0.5) * 2; ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  }

  /* ---------- Karten neigen sich zur Maus (mit Lichtreflex) ---------- */
  function initTilt() {
    if (!MOTION || !FINE) return;
    $$('[data-tilt]').forEach((card) => {
      let glare = null;
      card.addEventListener('pointerenter', () => { if (!glare) { glare = document.createElement('span'); glare.className = 'tilt-glare'; card.appendChild(glare); } });
      card.addEventListener('pointermove', (e) => {
        if (card.hasAttribute('data-reveal') && !card.classList.contains('is-done')) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.transition = 'transform .12s ease-out, box-shadow .35s';
        card.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - 0.5) * 8).toFixed(2)}deg) translateY(-6px)`;
        if (glare) glare.style.transform = `translate(${(px * r.width).toFixed(0)}px, ${(py * r.height).toFixed(0)}px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transition = ''; card.style.transform = ''; });
    });
  }

  /* ---------- Statement: Wörter leuchten beim Scrollen nacheinander auf ---------- */
  function initWordFill() {
    if (!MOTION || !gsap || !ST) return;
    $$('[data-wordfill]').forEach((p) => {
      const words = p.textContent.trim().split(/\s+/);
      p.setAttribute('aria-label', p.textContent.trim());
      p.innerHTML = words.map((w) => `<span class="fill-w" aria-hidden="true">${esc(w)}</span>`).join(' ');
      gsap.fromTo($$('.fill-w', p), { opacity: 0.15 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true }
      });
    });
  }

  /* ---------- Großes Foto zieht beim Scrollen auf volle Breite auf ---------- */
  function initBleed() {
    if (!MOTION || !gsap || !ST) return;
    $$('[data-bleed]').forEach((frame) => {
      const sec = frame.closest('.bleed') || frame;
      gsap.fromTo(frame, { scale: window.innerWidth < 760 ? 0.86 : 0.7, borderRadius: '28px' }, {
        scale: 1, borderRadius: '18px', ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top 90%', end: 'center 55%', scrub: true }
      });
      const media = $('.bleed__media', frame);
      if (media) gsap.fromTo(media, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- Philosophie-Bühne: fixiert, Slides wechseln beim Scrollen ---------- */
  function initStage() {
    const stage = $('[data-stage]');
    if (!MOTION || !stage || !gsap || !ST || window.innerWidth < 700) return;
    const wrap = $('.stage__slides', stage);
    const slides = $$('.stage__slide', stage);
    const dots = $$('.stage__dots span', stage);
    const n = slides.length;
    stage.classList.add('is-pinned');
    const parts = (s) => ({ title: $$('.stage__title > span', s), rest: $$('[data-st]', s), num: $('.stage__num', s), icon: $('.stage__icon', s) });
    for (let i = 1; i < n; i++) {
      const p = parts(slides[i]);
      gsap.set(slides[i], { clipPath: 'inset(100% 0 0 0)' });
      gsap.set(p.title, { yPercent: 110 });
      gsap.set(p.rest, { autoAlpha: 0, y: 30 });
      gsap.set(p.num, { yPercent: 40, autoAlpha: 0 });
      gsap.set(p.icon, { rotation: -120, scale: .6, autoAlpha: 0 });
    }
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    const HOLD = 0.4, STEP = 1.4;
    for (let i = 1; i < n; i++) {
      const t = HOLD + (i - 1) * STEP;
      const a = parts(slides[i - 1]), b = parts(slides[i]);
      tl.to(slides[i], { clipPath: 'inset(0% 0 0 0)', duration: 1 }, t)
        .to(a.title, { yPercent: -110, duration: .45, ease: 'power2.in' }, t)
        .to(a.rest, { autoAlpha: 0, y: -24, duration: .35, stagger: .03, ease: 'power1.in' }, t)
        .to(a.icon, { rotation: 120, scale: .6, autoAlpha: 0, duration: .5, ease: 'power2.in' }, t)
        .to(b.num, { yPercent: 0, autoAlpha: 1, duration: .8, ease: 'power3.out' }, t + .4)
        .to(b.icon, { rotation: 0, scale: 1, autoAlpha: 1, duration: .8, ease: 'power3.out' }, t + .45)
        .to(b.title, { yPercent: 0, duration: .55, ease: 'power3.out' }, t + .55)
        .to(b.rest, { autoAlpha: 1, y: 0, duration: .45, stagger: .05, ease: 'power2.out' }, t + .65)
        .call(() => {}, null, t + .5);
    }
    tl.to({}, { duration: HOLD });
    ST.create({
      trigger: wrap, start: 'top top', end: () => `+=${(n - 1) * window.innerHeight * 0.8}`,
      pin: true, scrub: 0.8, animation: tl, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (self) => {
        const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
        dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      }
    });
  }

  /* ---------- Mobiles Menü ---------- */
  function initNav() {
    const toggle = $('.nav__toggle'), menu = $('#mobile-menu');
    if (!toggle || !menu) return;
    const label = $('[data-toggle-label]', toggle);
    const setOpen = (open) => {
      const hd = $('.site-header');
      if (open && hd) menu.style.paddingTop = Math.round(hd.getBoundingClientRect().bottom + 24) + 'px';
      toggle.setAttribute('aria-expanded', open);
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (lenis) { if (open) lenis.stop(); else lenis.start(); }
      label.textContent = open ? 'Schließen' : 'Menü';
      $('svg', toggle).innerHTML = open ? '<path d="M6 6l12 12M18 6 6 18"/>' : '<path d="M4 7h16M4 12h16M4 17h16"/>';
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- Formulare: Senden ohne Seitenwechsel (Netlify Forms) ---------- */
  function initForms() {
    $$('form[data-ajax-form]').forEach((f) => {
      const status = $('.form__status', f);
      const btn = $('button[type="submit"]', f);
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = new FormData(f);
        const label = btn.innerHTML;
        btn.disabled = true; btn.textContent = 'Wird gesendet …';
        status.className = 'form__status'; status.textContent = '';
        try {
          const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() });
          if (!res.ok) throw new Error(String(res.status));
          f.reset();
          status.className = 'form__status is-ok';
          status.textContent = 'Vielen Dank! Ihre Nachricht ist angekommen – wir melden uns schnellstmöglich.';
        } catch (err) {
          // Rückfall: E-Mail-Programm mit allen Angaben öffnen
          const lines = [];
          data.forEach((v, k) => { if (!['form-name', 'firma-website', 'einverstanden'].includes(k) && v) lines.push(k + ': ' + v); });
          const subject = data.get('form-name') === 'bewerbung'
            ? 'Bewerbung – ' + (data.get('berufsbezeichnung') || 'Jordan Haustechnik')
            : 'Anfrage – ' + (data.get('betreff') || 'Website');
          status.className = 'form__status is-error';
          status.innerHTML = 'Das Formular konnte gerade nicht gesendet werden. Ihr E-Mail-Programm öffnet sich mit allen Angaben – oder rufen Sie uns an: <a href="tel:+4938203912040">038203 912040</a>.';
          window.location.href = 'mailto:info@jordan-ht.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
        } finally {
          btn.disabled = false; btn.innerHTML = label;
          status.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      });
    });
  }

  /* ---------- Direkt geöffnete Dateien (file://): Ordner-Links auf index.html zeigen ---------- */
  function fixLocalLinks() {
    if (location.protocol !== 'file:') return;
    $$('a[href]').forEach((a) => {
      const h = a.getAttribute('href');
      if (/^(https?:|mailto:|tel:|#)/.test(h)) return;
      const parts = h.split('#');
      const base = parts[0], hash = parts[1];
      if (base === '' || base.endsWith('/') || base === '.' || base === '..') {
        const dir = base === '' ? './' : (base.endsWith('/') ? base : base + '/');
        a.setAttribute('href', dir + 'index.html' + (hash ? '#' + hash : ''));
      }
    });
  }

  /* ---------- Start ---------- */
  fixLocalLinks();
  initSmoothScroll();
  initLoader();
  splitTitles();
  initNav();
  initHero();
  initScroll();
  initReveal();
  initTilt();
  initWordFill();
  initBleed();
  initStage();
  initForms();
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  if (ST && document.fonts) document.fonts.ready.then(() => ST.refresh());
  window.addEventListener('load', () => { if (ST) ST.refresh(); });
})();
