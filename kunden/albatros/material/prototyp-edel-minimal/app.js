(function () {
  'use strict';
  var d = document, H = d.documentElement, B = d.body, $ = function (s) { return d.querySelector(s); }, $$ = function (s) { return [].slice.call(d.querySelectorAll(s)); };
  H.classList.add('js');
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var seg = function (p, a, b) { return cl((p - a) / (b - a)); }, io = function (t) { return t * t * t * (t * (t * 6 - 15) + 10); }, mix = function (a, b, t) { return a + (b - a) * t; };

  // Menü
  var m = $('.menue'); m.onclick = function () { var o = B.classList.toggle('offen'); m.setAttribute('aria-expanded', o); m.textContent = o ? 'Schließen' : 'Menü'; };
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && B.classList.contains('offen')) { m.click(); m.focus(); } });

  // Masken-Überschriften
  var ob = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); ob.unobserve(e.target); } }); }, { threshold: .25 });
  $$('[data-auf]').forEach(function (e) { ob.observe(e); });

  // SIGNATURE
  var hero = $('.hero'), cv = $('#tuch'), nap = null, handy = matchMedia('(max-width:760px)');
  try { nap = cv && new window.Napkin(cv, { dpr: handy.matches ? 1.6 : 1.75, shadow: handy.matches ? 768 : 1280, cols: handy.matches ? 48 : 80 }); } catch (e) { cv.style.display = 'none'; }
  if (hero && (ruhig || !nap)) { B.classList.add('ruhig'); }
  var texte = $$('.falten li'), rolle = $('.zahl i'), wort = $('.zahl em'), namen = ['Par', 'Birdie', 'Eagle', 'Albatros'], schritt = -1, buch = $$('.hero h1 span'), blende = $('.blende');
  function setze(n) { if (n === schritt) return; schritt = n; texte.forEach(function (t, i) { t.classList.toggle('an', i === n); t.classList.toggle('vorbei', i < n); }); if (rolle) { rolle.style.transform = 'translateY(' + (-n) + 'em)'; wort.textContent = namen[n]; } }
  function bild(p, t) {
    var w = nap.w, h = nap.h, hd = handy.matches, f1 = io(seg(p, .05, .23)), f2 = io(seg(p, .29, .46)), f3 = io(seg(p, .52, .70)), g = io(seg(p, .56, .80)), z = seg(p, .84, .985), zz = z * z;
    var a = hd ? w * .455 : Math.min(w * .235, h * .365), b = hd ? w * .335 : Math.min(w * .30, h * .62), s = Math.sin(t * .0009);
    nap.draw({
      f1: f1, f2: f2, f3: f3, elev: mix(1.02, .92, g), size: mix(a, b, io(seg(p, .50, .64))),
      cx: w * .5, cy: hd ? h * mix(.45, .47, g) : h * mix(.64, .60, g) - f1 * (1 - g) * h * .05,
      flap: t * .0024, amp: g * .3 + z * .4,
      x: g * (hd ? .0 : .02), y: mix(0, .06, g) + (1 - g) * f1 * .22 - zz * 1.95, z: f2 * .10 + g * (.75 + .07 * s) + zz * 2.2,
      yaw: mix(0, hd ? .62 : .30, g) - z * .3, pitch: g * .26 + z * .1, roll: g * (-.10 + .06 * Math.sin(t * .0006)), flat: seg(p, .90, .97), scale: 1 + zz * .5
    });
    buch.forEach(function (e, i) { var k = seg(p, .56 + i * .012, .72 + i * .012); e.style.transform = 'translateY(' + (-Math.sin(k * Math.PI) * 7) + '%) rotate(' + (Math.sin(k * Math.PI) * (i - 3.5) * .7) + 'deg)'; });
    if (blende) blende.style.opacity = seg(p, .965, .985);
  }
  var sicht = true, cur = 0, neu = true;
  if (cv) new IntersectionObserver(function (e) { sicht = e[0].isIntersecting; if (sicht) neu = true; }).observe(cv);
  function gross() { if (!nap) return; if (cv.clientWidth !== nap.w || Math.abs(cv.clientHeight - nap.h) > 1) { nap.resize(); neu = true; } }
  addEventListener('resize', gross);
  function lauf(t) {
    if (sicht && nap) {
      if (hero && !ruhig) {
        var r = hero.getBoundingClientRect(), z = cl(-r.top / (r.height - innerHeight)); if (neu) cur = z; cur += (z - cur) * .16; if (Math.abs(z - cur) < .0002) cur = z;
        if (neu || cur !== z || cur > .5 || cur !== lauf.p) bild(cur, t); lauf.p = cur;
        setze(cur < .14 ? 0 : cur < .37 ? 1 : cur < .60 ? 2 : 3);
      } else if (hero) { if (neu) bild(.80, 900); setze(3); }
      else { if (neu || !ruhig) nap.draw(unter(t)); }
      neu = false;
    }
    requestAnimationFrame(lauf);
  }
  // Unterseiten: dieselbe Serviette, je Seite ein Faltschritt
  function unter(t) { var n = +cv.dataset.falte, hd = handy.matches, w = nap.w, h = nap.h, e = ruhig ? 1 : io(seg(t, 250, 1500)); if (e === 1 && n < 3 && unter.f) { return unter.f; }
    var q = { f1: n > 0 ? (n === 1 ? e * .84 : 1) : 0, f2: n > 1 ? (n === 2 ? e : 1) : 0, f3: n > 2 ? e : 0, elev: 1, size: hd ? w * .30 : Math.min(w * .19, h * .42), cx: w * (hd ? .68 : .80), cy: h * (hd ? .30 : .42), yaw: .3, z: n > 2 ? .7 * e : .08, pitch: n > 2 ? .25 * e : 0, roll: n > 2 ? .12 : 0, flap: t * .0024, amp: n > 2 ? .3 : 0 };
    if (e === 1) unter.f = q; return q; }
  if (hero && !nap) setze(3);
  if (nap) requestAnimationFrame(lauf);

  // Kopf + Daumenleiste
  var alt = 0, falze = $$('.falz').map(function (e) { return { e: e, k: e.querySelector('.ecke') }; }), tick = false;
  function rollen() { tick = false; var y = scrollY, ab = hero ? hero.offsetHeight - innerHeight * .95 : 10;
    B.classList.toggle('unten', y > innerHeight * .5 && (!hero || y > ab)); var k = $('.kopf'); k.classList.toggle('fest', y > ab); k.classList.toggle('zu', y > ab && y > alt + 2); if (Math.abs(y - alt) > 2) alt = y;
    if (!ruhig) falze.forEach(function (f) { var r = f.e.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; var mn = Math.min(innerWidth, innerHeight), s = mn * .92 * (1 - io(seg(-r.top, -innerHeight * .85, -innerHeight * .12))); f.e.style.setProperty('--s', s + 'px'); f.k.style.transform = 'scale(' + s / mn + ')'; });
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(rollen); } }, { passive: true }); addEventListener('resize', rollen); rollen();

  // Feier-Satz
  var fa = $('#anlass'), fm = $('#monat'), fg = $('#gaeste'), feld = $('.gaeste');
  if (fa) {
    var html = ''; for (var i = 0; i < 100; i++) html += '<svg viewBox="0 0 40 26"><use href="#voegelchen"/></svg>'; feld.innerHTML = html; var vv = [].slice.call(feld.children), vor = 0;
    var zeig = function () {
      var n = +fg.value; $('#o-anlass').textContent = fa.value; $('#o-monat').textContent = fm.value; $('#o-gaeste').textContent = n; fg.setAttribute('aria-valuetext', n + ' Leute');
      vv.forEach(function (v, i) { v.style.setProperty('--d', Math.min(Math.abs(i - vor) * 9, 500)); v.classList.toggle('leer', i >= n); }); vor = n;
      var k = 'Feier anfragen: ' + fa.value + ', ' + n + ' Leute', t = 'Moin Janett, Maria und Fabi,\n\nwir sind ' + n + ' Leute und feiern ' + fa.value + ' ' + fm.value + '.\n\nWunschdatum:\nDrinnen oder Terrasse:\nTelefon für Rückfragen:\n\nViele Grüße';
      $('#senden').href = 'mailto:albatros@golf-warnemuende.de?subject=' + encodeURIComponent(k) + '&body=' + encodeURIComponent(t);
    };
    [fa, fm, fg].forEach(function (e) { e.addEventListener('input', zeig); }); zeig();
  }

  // Live-Status, Europe/Berlin: Mi–So 12–20, warme Küche bis 19:30
  var st = $('.status');
  function status() {
    var q = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (p) { q[p.type] = p.value; });
    var w = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(q.weekday), z = +q.hour * 60 + +q.minute, off = function (x) { return x !== 1 && x !== 2; }, t;
    if (off(w) && z >= 720 && z < 1170) t = 'Jetzt offen. Warme Küche bis 19:30 Uhr.';
    else if (off(w) && z >= 1170 && z < 1200) t = 'Noch offen bis 20 Uhr, die Küche ist schon zu.';
    else if (off(w) && z < 720) t = 'Heute ab 12 Uhr für Euch da.';
    else { var n = (w + 1) % 7; t = off(n) ? 'Gerade zu. Morgen ab 12 Uhr wieder.' : 'Gerade zu. Mittwoch ab 12 Uhr wieder.'; }
    st.textContent = t; var u = $('.von u'); if (u) { u.style.left = seg(z, 720, 1200) * 100 + '%'; u.style.display = off(w) && z >= 720 && z <= 1200 ? '' : 'none'; }
  }
  if (st) { status(); setInterval(status, 30000); }
})();
