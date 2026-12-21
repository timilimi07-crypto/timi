/* Läuft sofort im <head>: setzt Zustandsklassen, bevor gezeichnet wird (kein Flackern). */
(function (d) {
  var h = d.documentElement, rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  h.classList.remove('no-js'); h.classList.add('js');
  /* Schrift vorladen – nur über http(s), unter file:// würde der CORS-Check eine Konsolen-Meldung werfen */
  if (/^https?:$/.test(location.protocol) && d.querySelector('meta[name="seite"][content="start"]')) {
    var l = d.createElement('link'); l.rel = 'preload'; l.as = 'font'; l.type = 'font/woff2'; l.crossOrigin = 'anonymous';
    l.href = 'fonts/archivo-latin-standard-normal.woff2'; d.head.appendChild(l);
  }
  if (rm) h.classList.add('rm', 'still');
  /* Plakat-Abriss nur, wenn genug Höhe da ist (Querformat-Handys bekommen die ruhige Plakatwand) */
  else if (window.innerHeight >= 500 && d.querySelector('meta[name="seite"][content="start"]')) h.classList.add('pin');
})(document);
