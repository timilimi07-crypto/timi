/* ==========================================================================
   Kfz-Meisterbetrieb Röllig – Interaktionen
   Vanilla JS, keine Abhängigkeiten außer Lenis (Smooth Scroll, lokal).
   ========================================================================== */
(function () {
  'use strict';

  var SITE = {
    phone: '+493814006215',
    phoneDisplay: '0381 / 4006215',
    email: 'gerald.roellig@t-online.de',
    // Öffnungszeiten: 0 = Sonntag … 6 = Samstag, [öffnet, schließt] in Minuten
    hours: { 1: [420, 1080], 2: [420, 1080], 3: [420, 1080], 4: [420, 1080], 5: [420, 1080] },
    mapEmbed: 'https://www.google.com/maps?q=Satower+Stra%C3%9Fe+11,+18198+Kritzmow&z=15&output=embed',
  };

  /* ------------------------------------------------------------------------
     Leistungen (Karten-Details, Modal, Konfigurator-Chips)
     ------------------------------------------------------------------------ */
  var SERVICES = {
    'inspektion': {
      title: 'Inspektion & Wartung', short: 'Inspektion & Ölwechsel', icon: 'i-wrench',
      lead: 'Regelmäßige Inspektionen erhalten Verkehrssicherheit und Wert Ihres Fahrzeugs – nach Herstellervorgaben, mit vollem Garantieerhalt.',
      bullets: ['Kleine & große Inspektion nach Wartungsplan des Herstellers', 'Herstellergarantie bleibt erhalten – auch ohne Vertragswerkstatt', 'Ölwechsel inkl. Ölfilter, Bremsflüssigkeit, Getriebeöl nach Bedarf', 'Verschleißteile nur nach Angebot und Absprache'],
      text: ['Die Inspektion ist eine intensive Überprüfung des Betriebszustandes Ihres Fahrzeugs. Je nach Wartungsplan prüfen wir Motor- und Abgassystem, Getriebe und Antrieb inklusive Lenkgetriebe und Vorderachse, Karosserie, Elektrik, Bremsen, Reifen und Räder.', 'Der regelmäßige Austausch von Motoröl und Ölfilter erhöht die Lebensdauer und Laufleistung Ihres Motors.'],
    },
    'hu-au': {
      title: 'HU / AU', short: 'HU / AU (TÜV)', icon: 'i-clipboard',
      lead: 'Hauptuntersuchung und Abgasuntersuchung direkt bei uns im Haus – Montag bis Freitag nach Vereinbarung.',
      bullets: ['TÜV-Abnahme (HU/AU) direkt in unserer Werkstatt', 'Vorab-Check, damit Ihr Auto die Plakette sicher bekommt', 'Eventuelle Mängel beheben wir sofort vor Ort', 'Kostenlose HU-Erinnerung per E-Mail'],
      text: ['Sie bringen Ihr Auto – wir kümmern uns um den Rest. Kein Extra-Weg zur Prüfstelle, keine doppelten Termine.'],
    },
    'reifen': {
      title: 'Reifen- & Räderservice', short: 'Reifenwechsel', icon: 'i-tire',
      lead: 'Von „O bis O“: Reifenwechsel, Auswuchten und fachgerechte Einlagerung – für Sicherheit und Fahrkomfort.',
      bullets: ['Rad- und Reifenwechsel inkl. Auswuchten', 'Prüfung von Reifendruck, Profiltiefe und Seitenwänden', 'Fachgerechte Einlagerung Ihrer Sommer- oder Winterreifen', 'Neureifen aller gängigen Marken auf Anfrage'],
      text: ['Eine Unwucht kann zu vermindertem Kontakt zur Straße führen. Deshalb prüfen wir beim Auswuchten die Rolleigenschaften des kompletten Rades und gleichen eine Unwucht mit Auswuchtgewichten an der Felge aus – damit der Reifen wieder rund läuft.', 'Falsch gelagerte Reifen verlieren schnell an Qualität. Bei uns lagern sie fachgerecht und platzsparend.'],
    },
    'bremsen': {
      title: 'Bremsen, Fahrwerk & Auspuff', short: 'Bremsen / Fahrwerk', icon: 'i-gauge',
      lead: 'Sicherheit, auf die Sie sich verlassen können – von der Bremse über die Achsgeometrie bis zur Abgasanlage.',
      bullets: ['Bremsbeläge, Bremsscheiben & Bremsflüssigkeit', 'Achsvermessung mit moderner Messtechnik', 'Stoßdämpfer, Federn, Spurstangen & Lager', 'Auspuff, Katalysator & Abgasanlage'],
      text: ['Schlaglöcher und Bordsteinkanten verstellen mit der Zeit die Achsgeometrie: Das Auto zieht nach links oder rechts, Reifen nutzen sich ungleichmäßig ab und der Verbrauch steigt.', 'Wir vermessen die Radgeometrie, vergleichen sie mit den Vorgaben Ihres Herstellers und justieren fein nach – für längere Reifenlebensdauer und weniger Kraftstoffverbrauch.'],
    },
    'diagnose': {
      title: 'Fahrzeugdiagnose & Elektronik', short: 'Diagnose / Elektronik', icon: 'i-pulse',
      lead: 'Kontrollleuchte an? Mit modernster Diagnosetechnik finden wir die Ursache – genau und zeitsparend.',
      bullets: ['Fehlerspeicher auslesen und fachkundig analysieren', 'Diagnose von Motor-, Komfort- und Sicherheitselektronik', 'Kostenvoranschlag vor jeder Reparatur', 'Sie entscheiden, was gemacht wird'],
      text: ['Durch die Vielzahl elektronischer Komponenten sind für die Fehlersuche unterschiedliche Diagnosestrategien nötig. Anhand der ausgelesenen Daten erstellen wir einen Kostenvoranschlag und besprechen gemeinsam mit Ihnen, welche Arbeiten erforderlich sind.'],
    },
    'unfall-klima': {
      title: 'Unfallinstandsetzung & Klimaservice', short: 'Unfall / Karosserie / Klima', icon: 'i-snow',
      lead: 'Karosserie, Lack und Klimaanlage aus einer Hand – mit minimalem Zeit- und Kostenaufwand.',
      bullets: ['Ausführliche Schadensanalyse vor Beginn', 'Dellen, Kratzer & Parkschäden – oft ohne Neulackierung', 'Originalteile & fachkundiges Lackiererteam', 'Klimaservice: Kältemittel, Desinfektion, Lecksuche'],
      text: ['Wir instand setzen Schäden mit minimalem Aufwand und vermeiden unnötiges Auswechseln von Karosserieteilen. Ist ein Austausch unumgänglich, verwenden wir Originalteile Ihres Herstellers.', 'Klimaanlagen verlieren jährlich Kältemittel – alle 2 bis 3 Jahre sollte es erneuert werden. Undichtigkeiten machen wir mit Kontrastmittel sichtbar und beheben sie umgehend.'],
    },
  };
  var EXTRA_CHIPS = { 'sonstiges': { short: 'Sonstiges / Reparatur', icon: 'i-dots' } };

  /* ------------------------------------------------------------------------
     Hilfsfunktionen
     ------------------------------------------------------------------------ */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg = function (id, cls) { return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ------------------------------------------------------------------------
     Smooth Scroll (Lenis)
     ------------------------------------------------------------------------ */
  var lenis = null;
  if (!reduceMotion && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  function scrollToEl(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -84, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToEl(target);
  });

  /* ------------------------------------------------------------------------
     Text-Splitting (Zeichen in maskierten Wörtern)
     ------------------------------------------------------------------------ */
  function splitChars(el, wrapWords) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    var text = el.textContent.trim().replace(/\s+/g, ' ');
    if (!el.getAttribute('aria-label') && !el.closest('[aria-label]')) el.setAttribute('aria-label', text);
    var i = 0;
    var html = text.split(' ').map(function (word) {
      var chars = Array.from(word).map(function (ch) { return '<span class="c" style="--i:' + (i++) + '">' + esc(ch) + '</span>'; }).join('');
      return wrapWords ? '<span class="w">' + chars + '</span>' : chars;
    }).join(wrapWords ? ' ' : '<span class="c" style="--i:' + (i++) + '"> </span>');
    el.innerHTML = '<span aria-hidden="true">' + html + '</span>';
  }
  $$('[data-split], [data-split-now]').forEach(function (el) { splitChars(el, true); });
  $$('[data-roll]').forEach(function (el) { splitChars(el, false); });

  // Wort-Highlight
  $$('[data-scrub]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = '<span aria-hidden="true">' + words.map(function (w) { return '<span class="sw">' + esc(w) + '</span>'; }).join(' ') + '</span>';
  });

  /* ------------------------------------------------------------------------
     Intro / Preloader
     ------------------------------------------------------------------------ */
  var introDone = false;
  var heroQueue = [];
  var preloader = $('#preloader');
  function finishIntro() {
    if (introDone) return;
    introDone = true;
    heroQueue.forEach(function (el) { el.classList.add('is-in'); });
    heroQueue = [];
  }
  if (!preloader || document.documentElement.classList.contains('no-intro') || reduceMotion) {
    if (preloader) preloader.remove();
    finishIntro();
  } else {
    if (lenis) lenis.stop();
    requestAnimationFrame(function () { $$('.split', preloader).forEach(function (s) { s.classList.add('is-in'); }); });
    setTimeout(function () {
      preloader.classList.add('done');
      try { sessionStorage.setItem('roellig-intro', '1'); } catch (e) {}
      setTimeout(finishIntro, 250);
      setTimeout(function () { preloader.remove(); if (lenis) lenis.start(); }, 1100);
    }, 1350);
  }

  /* ------------------------------------------------------------------------
     Scroll-Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  var revealEls = $$('[data-reveal], [data-img-reveal], .split').filter(function (el) { return !el.closest('#preloader'); });
  if ('IntersectionObserver' in window && !reduceMotion) {
    // Ein per clip-path vollständig verdecktes Element meldet der Browser nie als sichtbar –
    // deshalb wird bei Bild-Reveals der Eltern-Container beobachtet.
    var targets = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        (targets.get(entry.target) || []).forEach(function (el) {
          if (!introDone && el.closest('#top')) heroQueue.push(el);
          else el.classList.add('is-in');
        });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) {
      var t = el.hasAttribute('data-img-reveal') ? el.parentElement : el;
      if (!targets.has(t)) targets.set(t, []);
      targets.get(t).push(el);
      io.observe(t);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------------------------------
     Scroll-gesteuerte Effekte: Parallax, Wort-Highlight, Header, Call-Bar
     ------------------------------------------------------------------------ */
  var parallaxEls = $$('[data-parallax]');
  var scrubEls = $$('[data-scrub]');
  var header = $('#header');
  var callbar = $('#callbar');
  var hero = $('#top');
  var lastY = window.scrollY;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var vh = window.innerHeight;

    if (!reduceMotion) {
      parallaxEls.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var f = parseFloat(el.dataset.parallax) || 0.08;
        var offset = (r.top + r.height / 2 - vh / 2) * -f;
        el.style.translate = '0 ' + offset.toFixed(1) + 'px';
      });
    }

    scrubEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var start = vh * 0.85, end = vh * 0.35;
      var p = (start - r.top) / (start - end + r.height * 0.6);
      p = Math.max(0, Math.min(1, p));
      var words = el.querySelectorAll('.sw');
      var n = Math.round(p * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
    });

    // Header beim Runterscrollen ausblenden, beim Hochscrollen zeigen
    if (!document.body.classList.contains('menu-open')) {
      var hide = y > 500 && y > lastY + 4;
      var show = y < lastY - 4 || y < 500;
      if (hide) header.style.transform = 'translateY(-130%)';
      else if (show) header.style.transform = '';
    }
    if (callbar && hero) callbar.classList.toggle('show', y > hero.offsetHeight * 0.7);
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ------------------------------------------------------------------------
     Laufband – reagiert auf Scroll-Geschwindigkeit und -Richtung
     ------------------------------------------------------------------------ */
  var ticker = $('.js-ticker');
  if (ticker) {
    var group = ticker.firstElementChild;
    for (var k = 0; k < 3; k++) ticker.appendChild(group.cloneNode(true));
    var x = 0, dir = 1, prevY = window.scrollY;
    var loop = function () {
      var y = window.scrollY, v = y - prevY; prevY = y;
      if (v > 0) dir = 1; else if (v < 0) dir = -1;
      var speed = reduceMotion ? 0 : 0.6 + Math.min(Math.abs(v) * 0.35, 14);
      var w = group.offsetWidth;
      x -= speed * dir;
      if (x <= -w) x += w;
      if (x > 0) x -= w;
      ticker.style.transform = 'translate3d(' + x + 'px,0,0)';
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
     Mobile-Menü
     ------------------------------------------------------------------------ */
  var burger = $('#burger');
  var menu = $('#mobile-menu');
  function closeMenu() {
    if (!menu || !menu.classList.contains('open')) return;
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menü öffnen');
    if (lenis) lenis.start();
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      if (menu.classList.contains('open')) return closeMenu();
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Menü schließen');
      header.style.transform = '';
      if (lenis) lenis.stop();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) closeMenu(); });
  }

  /* ------------------------------------------------------------------------
     Öffnungszeiten & Live-Status (Zeitzone Europe/Berlin, Feiertage MV)
     ------------------------------------------------------------------------ */
  var DAY_NAMES = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  function berlinNow() {
    var parts = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var y = +parts.year, m = +parts.month, d = +parts.day;
    return { y: y, m: m, d: d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay(), min: (+parts.hour) * 60 + (+parts.minute) };
  }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(y, month - 1, day);
  }
  function isHoliday(y, m, d) {
    var fixed = ['1-1', '3-8', '5-1', '10-3', '10-31', '12-25', '12-26']; // inkl. Frauentag & Reformationstag (MV)
    if (fixed.indexOf(m + '-' + d) > -1) return true;
    var e = easter(y), t = Date.UTC(y, m - 1, d), day = 86400000;
    return [-2, 1, 39, 50].some(function (o) { return t === e + o * day; });
  }
  function fmt(min) { return String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); }
  function openOn(y, m, d, dow) { return !isHoliday(y, m, d) && SITE.hours[dow] ? SITE.hours[dow] : null; }

  function computeStatus() {
    var n = berlinNow();
    var today = openOn(n.y, n.m, n.d, n.dow);
    if (today && n.min >= today[0] && n.min < today[1]) {
      var soon = today[1] - n.min <= 60;
      return { state: soon ? 'soon' : 'open', text: (soon ? 'Schließt bald · bis ' : 'Jetzt geöffnet · bis ') + fmt(today[1]) + ' Uhr', short: soon ? 'Schließt bald' : 'Heute geöffnet' };
    }
    if (today && n.min < today[0]) return { state: 'later', text: 'Heute geöffnet · ab ' + fmt(today[0]) + ' Uhr', short: 'Heute ab ' + fmt(today[0]) };
    // nächsten Öffnungstag suchen
    for (var i = 1; i <= 10; i++) {
      var dt = new Date(Date.UTC(n.y, n.m - 1, n.d + i));
      var o = openOn(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), dt.getUTCDay());
      if (o) {
        var when = i === 1 ? 'morgen' : DAY_NAMES[dt.getUTCDay()];
        var pre = isHoliday(n.y, n.m, n.d) ? 'Heute Feiertag' : 'Geschlossen';
        return { state: 'closed', text: pre + ' · öffnet ' + when + ' ' + fmt(o[0]) + ' Uhr', short: 'Geschlossen' };
      }
    }
    return { state: 'closed', text: 'Geschlossen', short: 'Geschlossen' };
  }
  var STATE_DOT = { open: 'text-emerald-400', later: 'text-emerald-400', soon: 'text-amber-400', closed: 'text-red-400' };
  var STATE_BADGE = { open: 'bg-emerald-400/10 text-emerald-300', later: 'bg-emerald-400/10 text-emerald-300', soon: 'bg-amber-400/10 text-amber-300', closed: 'bg-red-400/10 text-red-300' };

  function renderStatus() {
    var s = computeStatus();
    $$('.js-status-text').forEach(function (el) { el.textContent = s.text; });
    $$('.js-status-short').forEach(function (el) { el.textContent = s.short; });
    $$('.js-status-dot').forEach(function (el) { el.classList.remove('text-emerald-400', 'text-amber-400', 'text-red-400'); el.classList.add(STATE_DOT[s.state]); });
    $$('.js-status-badge').forEach(function (el) {
      el.className = 'js-status-badge inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ' + STATE_BADGE[s.state];
    });
    var hoursEl = $('.js-hours');
    if (hoursEl) {
      var n = berlinNow();
      var order = [1, 2, 3, 4, 5, 6, 0];
      hoursEl.innerHTML = order.map(function (dow) {
        var h = SITE.hours[dow];
        var isToday = dow === n.dow;
        return '<div class="flex items-center justify-between gap-4 py-3 ' + (isToday ? 'text-white' : 'text-white/60') + '">' +
          '<dt class="flex items-center gap-2 ' + (isToday ? 'font-semibold' : '') + '">' + DAY_NAMES[dow] + (isToday ? ' <span class="rounded-full bg-brand-500 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white">Heute</span>' : '') + '</dt>' +
          '<dd class="tabular-nums ' + (isToday ? 'font-semibold' : '') + '">' + (h ? fmt(h[0]) + ' – ' + fmt(h[1]) + ' Uhr' : 'geschlossen') + '</dd></div>';
      }).join('');
    }
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  /* ------------------------------------------------------------------------
     Leistungskarten: Spotlight + Modal
     ------------------------------------------------------------------------ */
  $$('.svc-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    card.addEventListener('click', function () { openModal(card.dataset.service, card); });
  });

  var modal = $('#modal');
  var modalService = null;
  var lastFocus = null;
  function openModal(key, opener) {
    var s = SERVICES[key];
    if (!s || !modal) return;
    modalService = key;
    lastFocus = opener || document.activeElement;
    $('.js-m-icon', modal).innerHTML = svg(s.icon, '!h-7 !w-7');
    $('.js-m-title', modal).textContent = s.title;
    $('.js-m-lead', modal).textContent = s.lead;
    $('.js-m-list', modal).innerHTML = s.bullets.map(function (b) {
      return '<li class="flex gap-3 text-ink-800"><span class="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-brand-500/10 text-brand-600">' + svg('i-check', '!h-4 !w-4') + '</span><span>' + esc(b) + '</span></li>';
    }).join('');
    $('.js-m-text', modal).innerHTML = s.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop();
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { $('[data-close].absolute, .modal-panel [data-close]', modal).focus(); }, 50);
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  if (modal) {
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') { // einfacher Fokus-Trap
        var f = $$('button, a[href], input', modal).filter(function (n) { return n.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    $('.js-m-cta', modal).addEventListener('click', function () {
      var key = modalService;
      closeModal();
      preselectService(key);
    });
  }

  /* ------------------------------------------------------------------------
     Termin-Konfigurator
     ------------------------------------------------------------------------ */
  var form = $('#termin-form');
  var chipGrid = $('#chip-grid');
  var step = 1;
  var STEP_LABELS = ['Anliegen', 'Fahrzeug & Termin', 'Kontakt'];

  if (chipGrid) {
    var all = Object.assign({}, SERVICES, EXTRA_CHIPS);
    chipGrid.innerHTML = Object.keys(all).map(function (key) {
      var s = all[key];
      return '<label class="relative block">' +
        '<input class="chip-input" type="checkbox" name="anliegen" value="' + key + '" data-label="' + esc(s.short) + '">' +
        '<span class="chip flex cursor-pointer items-center gap-3 rounded-2xl border border-ink-300/60 bg-white p-3.5 pr-4">' +
        '<span class="grid h-10 w-10 flex-none place-items-center rounded-xl bg-paper text-ink-700">' + svg(s.icon) + '</span>' +
        '<span class="flex-1 text-[0.95rem] font-medium leading-tight text-ink-900">' + esc(s.short) + '</span>' +
        '<span class="chip-check grid h-6 w-6 flex-none place-items-center rounded-full border border-ink-300 transition">' + svg('i-check', '!h-3.5 !w-3.5') + '</span>' +
        '</span></label>';
    }).join('');
  }

  function selectedServices() {
    return $$('input[name="anliegen"]:checked', form).map(function (i) { return i.dataset.label; });
  }

  function goTo(n, back) {
    step = n;
    $$('.step', form).forEach(function (fs) {
      var active = +fs.dataset.step === n;
      fs.classList.toggle('active', active);
      fs.classList.toggle('back', !!back && active);
    });
    $('.js-progress').style.width = (n / 3 * 100) + '%';
    $('.js-step-label').textContent = 'Schritt ' + n + ' von 3 · ' + STEP_LABELS[n - 1];
    $('.js-step-pct').textContent = Math.round(n / 3 * 100) + ' %';
    $('.js-prev').classList.toggle('invisible', n === 1);
    $('.js-next').classList.toggle('hidden', n === 3);
    $('.js-submit').classList.toggle('hidden', n !== 3);
  }

  function validate(n) {
    if (n === 1) {
      var ok = selectedServices().length > 0;
      $('.js-error-1').classList.toggle('hidden', ok);
      if (!ok) { chipGrid.classList.remove('shake'); void chipGrid.offsetWidth; chipGrid.classList.add('shake'); }
      return ok;
    }
    if (n === 3) {
      var err = $('.js-error-3');
      var name = form.elements.name.value.trim();
      var tel = form.elements.telefon.value.trim();
      var mail = form.elements.email.value.trim();
      var msg = '';
      if (!name) msg = 'Bitte geben Sie Ihren Namen an.';
      else if (!tel && !mail) msg = 'Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse an.';
      else if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) msg = 'Bitte prüfen Sie die E-Mail-Adresse.';
      else if (!form.elements.datenschutz.checked) msg = 'Bitte stimmen Sie der Datenverarbeitung zu.';
      err.textContent = msg;
      err.classList.toggle('hidden', !msg);
      return !msg;
    }
    return true;
  }

  function preselectService(key) {
    if (!form) return;
    var input = $('input[name="anliegen"][value="' + key + '"]', form);
    if (input) input.checked = true;
    $('.js-error-1').classList.add('hidden');
    showForm();
    goTo(1);
    scrollToEl($('#termin'));
    setTimeout(function () {
      var chip = input && input.nextElementSibling;
      if (chip) { chip.classList.remove('shake'); void chip.offsetWidth; chip.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 600, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    }, 1100);
  }

  function showForm() {
    form.classList.remove('hidden');
    $('.js-progress-wrap').classList.remove('hidden');
    $('#termin-success').classList.add('hidden');
  }

  function encode(fd) { return new URLSearchParams(Array.from(fd.entries())).toString(); }

  if (form) {
    var dateInput = $('#f-datum');
    if (dateInput) { var n0 = berlinNow(); dateInput.min = n0.y + '-' + String(n0.m).padStart(2, '0') + '-' + String(n0.d).padStart(2, '0'); }

    $('.js-next', form).addEventListener('click', function () { if (validate(step)) goTo(step + 1); });
    $('.js-prev', form).addEventListener('click', function () { goTo(Math.max(1, step - 1), true); });
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && step < 3) { e.preventDefault(); if (validate(step)) goTo(step + 1); }
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (step < 3) { if (validate(step)) goTo(step + 1); return; }
      if (!validate(3)) return;
      var services = selectedServices();
      form.elements.leistungen.value = services.join(', ');
      var btnLabel = $('.js-submit-label', form);
      btnLabel.textContent = 'Wird gesendet …';
      var fd = new FormData(form);
      var sent = false;
      try {
        var res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encode(fd) });
        sent = res.ok;
      } catch (err) { sent = false; }
      btnLabel.textContent = 'Anfrage absenden';

      // Zusammenfassung
      var datum = fd.get('wunschtermin') ? new Date(fd.get('wunschtermin') + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }) : '–';
      var rows = [
        ['Anliegen', services.join(', ')],
        ['Fahrzeug', fd.get('fahrzeug') || '–'],
        ['Wunschtermin', datum + (fd.get('zeitfenster') && fd.get('zeitfenster') !== 'egal' ? ', ' + fd.get('zeitfenster') : '')],
        ['Kontakt', [fd.get('telefon'), fd.get('email')].filter(Boolean).join(' · ')],
      ];
      $('.js-summary').innerHTML = rows.map(function (r) {
        return '<div class="flex justify-between gap-4 py-2.5"><dt class="text-ink-400">' + r[0] + '</dt><dd class="text-right font-medium text-ink-900">' + esc(r[1]) + '</dd></div>';
      }).join('');
      var first = String(fd.get('name') || '').trim().split(' ')[0];
      $('.js-success-name').textContent = first ? ', ' + first : '';

      var fallback = $('.js-mail-fallback');
      fallback.classList.toggle('hidden', sent);
      if (!sent) {
        var body = 'Terminanfrage über die Website\n\n' + rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') +
          '\nKennzeichen: ' + (fd.get('kennzeichen') || '–') + '\nName: ' + fd.get('name') + '\n\nNachricht:\n' + (fd.get('nachricht') || '–');
        $('.js-mail-link').href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Terminanfrage: ' + services.join(', ')) + '&body=' + encodeURIComponent(body);
      }
      form.classList.add('hidden');
      $('.js-progress-wrap').classList.add('hidden');
      $('#termin-success').classList.remove('hidden');
      scrollToEl($('#termin'));
    });

    $('.js-restart').addEventListener('click', function () { form.reset(); showForm(); goTo(1); });
    goTo(1);
  }

  /* ------------------------------------------------------------------------
     HU-Erinnerung
     ------------------------------------------------------------------------ */
  var huForm = $('#hu-form');
  if (huForm) {
    huForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      var msg = $('.js-hu-msg', huForm);
      if (!huForm.checkValidity()) {
        msg.textContent = 'Bitte alle Felder ausfüllen und der Datenverarbeitung zustimmen.';
        msg.className = 'js-hu-msg text-sm font-medium text-white sm:col-span-2';
        return;
      }
      var label = $('.js-hu-label', huForm);
      label.textContent = 'Wird gespeichert …';
      var ok = false;
      try {
        var res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encode(new FormData(huForm)) });
        ok = res.ok;
      } catch (err) { ok = false; }
      label.textContent = 'Erinnerung aktivieren';
      msg.className = 'js-hu-msg text-sm font-semibold text-white sm:col-span-2';
      if (ok) { msg.textContent = '✓ Erledigt! Wir erinnern Sie rechtzeitig an Ihre HU.'; huForm.reset(); }
      else msg.innerHTML = 'Speichern gerade nicht möglich – bitte kurz per <a class="underline" href="mailto:' + SITE.email + '?subject=HU-Erinnerung">E-Mail</a> melden.';
    });
  }

  /* ------------------------------------------------------------------------
     Google-Bewertungen (Marquee)
     ------------------------------------------------------------------------ */
  function reviewCard(r) {
    var initials = r.author.split(/\s+/).map(function (p) { return p[0]; }).join('').slice(0, 2).toUpperCase();
    var avatar = r.photo
      ? '<img src="' + esc(r.photo) + '" alt="" class="h-11 w-11 rounded-full object-cover" loading="lazy" referrerpolicy="no-referrer">'
      : '<span class="grid h-11 w-11 place-items-center rounded-full bg-ink-900 font-display text-sm font-bold text-white">' + esc(initials) + '</span>';
    var stars = '';
    for (var i = 0; i < 5; i++) stars += '<svg class="h-4 w-4 fill-current" aria-hidden="true"><use href="#i-star"/></svg>';
    return '<article class="review-card flex w-[300px] flex-none flex-col rounded-[22px] border border-ink-300/40 bg-white p-6 sm:w-[380px]">' +
      '<header class="flex items-center gap-3">' + avatar +
      '<div class="min-w-0 flex-1"><p class="flex items-center gap-1.5 truncate font-semibold text-ink-900">' + esc(r.author) +
      '<svg class="h-4 w-4 flex-none fill-brand-500" aria-label="Verifizierte Google-Bewertung"><use href="#i-verified"/></svg></p>' +
      '<p class="text-xs text-ink-400">' + esc(r.time) + '</p></div>' +
      '<svg class="h-6 w-6 flex-none" aria-label="Google"><use href="#g-logo"/></svg></header>' +
      '<div class="mt-4 flex text-star" aria-label="5 von 5 Sternen">' + stars + '</div>' +
      '<p class="mt-3 text-[0.95rem] leading-relaxed text-ink-600">„' + esc(r.text) + '“</p>' +
      '</article>';
  }

  if (window.ReviewsService) {
    window.ReviewsService.load().then(function (data) {
      var list = data.reviews;
      if (!list.length) return;
      var half = Math.ceil(list.length / 2);
      var rows = list.length >= 6 ? [list.slice(0, half), list.slice(half)] : [list, list.slice().reverse()];
      [$('.js-track-1'), $('.js-track-2')].forEach(function (track, idx) {
        if (!track) return;
        var html = rows[idx].map(reviewCard).join('');
        while ((html.match(/<article/g) || []).length < 6) html += html; // genug Breite für nahtlose Schleife
        track.innerHTML = html + '<div class="contents" aria-hidden="true">' + html + '</div>';
      });
      var ratingText = Number(data.rating).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      $$('.js-rating').forEach(function (el) { el.textContent = ratingText; });
      $$('.js-google-link').forEach(function (a) { a.href = data.url; });
      var note = $('.js-review-note');
      if (note && data.demo && window.ReviewsService.config.showDemoNotice) {
        note.textContent = 'Vorschau: Beispieltexte – werden nach Anbindung der Google-Places-API automatisch durch echte 5-Sterne-Bewertungen ersetzt.';
        note.classList.remove('hidden');
      }
    });
  }
  // Pausieren per Touch
  $$('.reviews-marquee').forEach(function (m) {
    var t;
    m.addEventListener('touchstart', function () { clearTimeout(t); m.classList.add('paused'); }, { passive: true });
    m.addEventListener('touchend', function () { t = setTimeout(function () { m.classList.remove('paused'); }, 2500); });
  });

  /* ------------------------------------------------------------------------
     Karte (2-Klick)
     ------------------------------------------------------------------------ */
  var mapBtn = $('.js-load-map');
  if (mapBtn) {
    mapBtn.addEventListener('click', function () {
      var box = $('#map-box');
      box.innerHTML = '<iframe title="Karte: Satower Straße 11, 18198 Kritzmow" src="' + SITE.mapEmbed + '" class="absolute inset-0 h-full w-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
    });
  }

  /* Jahr im Footer */
  $$('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
