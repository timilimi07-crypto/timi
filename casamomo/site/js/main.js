/* ==========================================================================
   Casa Momo – main.js (Demo)
   Effekte: Ladebildschirm, sanftes Scrollen, Wort-Animationen, Parallax,
   Bühne (Philosophie), Galerie + Lightbox, Filter, Buchungsanfrage.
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
      try { sessionStorage.setItem('casamomo-intro', '1'); } catch (e) { /* privat */ }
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
    const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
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

  /* ---------- Hero: Bild folgt sanft der Maus + Video-Pause ---------- */
  function initHero() {
    const hero = $('.hero');
    if (!hero) return;
    const video = $('video', hero);
    const btn = $('[data-video-toggle]', hero);
    if (video && btn) {
      if (!MOTION) { video.removeAttribute('autoplay'); video.pause(); }
      const sync = () => { btn.setAttribute('aria-pressed', video.paused ? 'true' : 'false'); $('.visually-hidden', btn).textContent = video.paused ? 'Play video' : 'Pause video'; btn.dataset.state = video.paused ? 'paused' : 'playing'; };
      btn.addEventListener('click', () => { if (video.paused) video.play(); else video.pause(); });
      video.addEventListener('play', sync); video.addEventListener('pause', sync); sync();
    }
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
      toggle.setAttribute('aria-expanded', open);
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (lenis) { if (open) lenis.stop(); else lenis.start(); }
      label.textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
    window.matchMedia('(min-width: 921px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- Bewertungen: Pfeile ---------- */
  function initReviews() {
    $$('[data-slider]').forEach((wrap) => {
      const track = $('[data-slider-track]', wrap);
      const prev = $('[data-slider-prev]', wrap), next = $('[data-slider-next]', wrap);
      if (!track || !prev || !next) return;
      const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 20 : 300);
      const sync = () => { prev.disabled = track.scrollLeft < 5; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 5; };
      prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
      next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
      track.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();
      track.setAttribute('data-lenis-prevent-wheel', '');
    });
  }

  /* ---------- Galerie + Lightbox ---------- */
  function initGallery() {
    const g = $('[data-gallery]');
    if (!g) return;
    const slides = $$('.gallery__slide', g), thumbs = $$('.gallery__thumb', g);
    const counter = $('[data-gallery-counter]', g), cap = $('[data-gallery-caption]', g);
    let i = 0, timer = null;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k !== i); });
      thumbs.forEach((t, k) => t.setAttribute('aria-current', k === i));
      if (counter) counter.textContent = `${i + 1} / ${slides.length}`;
      if (cap) cap.textContent = slides[i].dataset.caption;
      const t = thumbs[i]; if (t) t.parentElement.scrollTo({ left: t.offsetLeft - t.parentElement.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
    };
    $('[data-gallery-prev]', g).addEventListener('click', () => show(i - 1));
    $('[data-gallery-next]', g).addEventListener('click', () => show(i + 1));
    thumbs.forEach((t, k) => t.addEventListener('click', () => show(k)));
    // Wischen auf dem Handy
    const main = $('.gallery__main', g);
    let sx = null;
    main.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    main.addEventListener('pointerup', (e) => {
      if (sx === null) return; const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); else if (e.target.tagName === 'IMG') openLb(i);
    });
    main.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'Enter') openLb(i); });
    show(0);

    // Lightbox
    const lb = $('.lightbox'); if (!lb) return;
    const lbImg = $('img', lb), lbCap = $('.lightbox__caption', lb);
    let li = 0, lastFocus = null;
    const lbShow = (n) => {
      li = (n + slides.length) % slides.length;
      const img = $('img', slides[li]);
      lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
      lbCap.textContent = `${slides[li].dataset.caption} · ${li + 1} / ${slides.length}`;
    };
    function openLb(n) { lastFocus = document.activeElement; lbShow(n); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; if (lenis) lenis.stop(); $('.lightbox__close', lb).focus(); }
    const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lenis) lenis.start(); show(li); if (lastFocus) lastFocus.focus(); };
    $('.lightbox__close', lb).addEventListener('click', closeLb);
    $('.lightbox__prev', lb).addEventListener('click', () => lbShow(li - 1));
    $('.lightbox__next', lb).addEventListener('click', () => lbShow(li + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') lbShow(li + 1); if (e.key === 'ArrowLeft') lbShow(li - 1);
    });
    $$('[data-open-lightbox]').forEach((b) => b.addEventListener('click', () => openLb(i)));
  }

  /* ---------- Apartments filtern ---------- */
  function initFilters() {
    const f = $('[data-filters]');
    if (!f) return;
    const cards = $$('[data-apt]');
    const result = $('[data-filter-result]'), empty = $('[data-filter-empty]');
    const state = { type: 'all', guests: 0, parking: false, pets: false };
    const apply = () => {
      let n = 0;
      cards.forEach((c) => {
        const ok = (state.type === 'all' || c.dataset.type === state.type) && (+c.dataset.guests >= state.guests) && (!state.parking || c.dataset.parking === '1') && (!state.pets || c.dataset.pets === '1');
        c.classList.toggle('is-hidden', !ok); if (ok) n++;
      });
      result.textContent = `${n} of ${cards.length} apartments`;
      empty.classList.toggle('is-visible', n === 0);
      if (ST) ST.refresh();
    };
    $$('[data-type]', f).forEach((b) => b.addEventListener('click', () => {
      state.type = b.dataset.type; $$('[data-type]', f).forEach((x) => x.setAttribute('aria-pressed', x === b));
      apply();
    }));
    $$('[data-toggle]', f).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.toggle; state[k] = !state[k]; b.setAttribute('aria-pressed', state[k]); apply();
    }));
    $('[data-guests]', f).addEventListener('change', (e) => { state.guests = +e.target.value; apply(); });
    $$('[data-reset]').forEach((b) => b.addEventListener('click', () => {
      state.type = 'all'; state.guests = 0; state.parking = false; state.pets = false;
      $$('[data-type]', f).forEach((x) => x.setAttribute('aria-pressed', x.dataset.type === 'all'));
      $$('[data-toggle]', f).forEach((x) => x.setAttribute('aria-pressed', 'false'));
      $('[data-guests]', f).value = '0'; apply();
    }));
    apply();
  }

  /* ---------- Buchen: Suche, Foto-Slider, Anfrage ---------- */
  function initBooking() {
    const form = $('[data-search]');
    const items = $$('[data-book-item]');
    // Foto-Slider in jeder Zeile
    items.forEach((it) => {
      const imgs = $$('.book-item__slider img', it); let k = 0;
      const cnt = $('[data-photo-count]', it);
      const show = (n) => { k = (n + imgs.length) % imgs.length; imgs.forEach((im, j) => im.classList.toggle('is-active', j === k)); if (cnt) cnt.textContent = `${k + 1} / ${imgs.length}`; if (imgs[k].loading === 'lazy') imgs[k].loading = 'eager'; };
      const p = $('[data-photo-prev]', it), n = $('[data-photo-next]', it);
      if (p) p.addEventListener('click', () => show(k - 1));
      if (n) n.addEventListener('click', () => show(k + 1));
    });

    const dialog = $('#request-dialog');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const nice = (s) => s ? new Date(s + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '–';
    const nights = (a, b) => (a && b) ? Math.round((new Date(b) - new Date(a)) / 86400000) : 0;

    if (form) {
      const arr = $('[name="arrival"]', form), dep = $('[name="departure"]', form), gst = $('[name="guests"]', form);
      const note = $('[data-search-note]');
      arr.min = iso(today);
      const syncMin = () => { if (arr.value) { const d = new Date(arr.value); d.setDate(d.getDate() + 1); dep.min = iso(d); if (dep.value && dep.value <= arr.value) dep.value = iso(d); } };
      arr.addEventListener('change', () => { syncMin(); if (!dep.value && dep.showPicker) { try { dep.showPicker(); } catch (e) {} } });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const g = +gst.value, nn = nights(arr.value, dep.value);
        let fit = 0;
        items.forEach((it) => {
          const ok = +it.dataset.guests >= g; if (ok) fit++;
          it.classList.toggle('is-dim', !ok);
          const okEl = $('.fit--ok', it), noEl = $('.fit--no', it);
          okEl.classList.toggle('is-visible', ok); noEl.classList.toggle('is-visible', !ok);
        });
        const when = nn > 0 ? `<strong>${nn} night${nn > 1 ? 's' : ''}</strong> (${nice(arr.value)} – ${nice(dep.value)}) · ` : '';
        note.innerHTML = `${when}<strong>${g} guest${g > 1 ? 's' : ''}</strong>: ${fit} of ${items.length} apartments fit your group.`;
        const first = items.find((it) => !it.classList.contains('is-dim'));
        if (first) { if (lenis) lenis.scrollTo(first, { offset: -110 }); else first.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    }

    if (dialog) {
      const df = $('form', dialog);
      const open = (name) => {
        $('[name="apartment"]', df).value = name;
        if (form) {
          $('[name="d_arrival"]', df).value = $('[name="arrival"]', form).value;
          $('[name="d_departure"]', df).value = $('[name="departure"]', form).value;
          $('[name="d_guests"]', df).value = $('[name="guests"]', form).value;
        }
        if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
        if (lenis) lenis.stop();
      };
      dialog.addEventListener('close', () => { if (lenis) lenis.start(); });
      $$('[data-request]').forEach((b) => b.addEventListener('click', () => open(b.dataset.request)));
      $$('[data-dialog-close]', dialog).forEach((b) => b.addEventListener('click', () => dialog.close()));
      df.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = (n) => ($(`[name="${n}"]`, df).value || '').trim();
        const nn = nights(v('d_arrival'), v('d_departure'));
        const body = [
          'Hello Moritz,', '', 'I would like to request a stay at Casa Momo:', '',
          `Apartment: ${v('apartment')}`,
          `Arrival: ${nice(v('d_arrival'))}`, `Departure: ${nice(v('d_departure'))}` + (nn > 0 ? ` (${nn} nights)` : ''),
          `Guests: ${v('d_guests')}`, '', `Name: ${v('name')}`, `Email: ${v('email')}`, `Phone: ${v('phone')}`, '',
          v('message'), '', 'Thank you!'
        ].join('\n');
        window.location.href = `mailto:office@casamomo.at?subject=${encodeURIComponent('Booking request – ' + v('apartment'))}&body=${encodeURIComponent(body)}`;
      });
      // Vorauswahl über ?apartment=boutique-n1
      const pre = new URLSearchParams(location.search).get('apartment');
      if (pre) {
        const it = items.find((x) => x.id === pre);
        if (it) setTimeout(() => { it.scrollIntoView({ block: 'center' }); it.style.boxShadow = '0 0 0 4px var(--terra)'; }, 600);
      }
    }
  }

  /* ---------- Kontaktformular → E-Mail ---------- */
  function initContactForm() {
    const f = $('[data-contact-form]');
    if (!f) return;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (n) => ($(`[name="${n}"]`, f).value || '').trim();
      const body = `${v('message')}\n\n${v('name')}\n${v('email')}${v('phone') ? '\n' + v('phone') : ''}`;
      window.location.href = `mailto:office@casamomo.at?subject=${encodeURIComponent(v('topic') || 'Question')}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ---------- Start ---------- */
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
  initReviews();
  initGallery();
  initFilters();
  initBooking();
  initContactForm();
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  if (ST && document.fonts) document.fonts.ready.then(() => ST.refresh());
  window.addEventListener('load', () => { if (ST) ST.refresh(); });
})();
