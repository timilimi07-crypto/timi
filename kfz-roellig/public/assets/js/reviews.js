/* ==========================================================================
   Google-Bewertungen – Datenquelle
   --------------------------------------------------------------------------
   Ablauf:
   1. Es wird versucht, echte Bewertungen über die Netlify Function
      /.netlify/functions/google-reviews zu laden (Google Places API, siehe
      netlify/functions/google-reviews.js). Die Function filtert serverseitig
      auf rating === 5 – hier wird zur Sicherheit nochmals gefiltert.
   2. Ist die Function nicht eingerichtet (kein API-Key) oder nicht erreichbar,
      werden die BEISPIEL-Bewertungen unten angezeigt.

   WICHTIG: Die Beispiel-Bewertungen sind Platzhaltertexte für die Vorschau.
   Vor dem Livegang müssen sie durch echte Google-Rezensionen ersetzt werden
   (API-Anbindung oder echte Zitate mit Einverständnis). Erfundene Bewertungen
   als echt auszugeben, ist in Deutschland wettbewerbswidrig (UWG).
   Solange DEMO aktiv ist, blendet die Seite einen kleinen Hinweis ein.
   ========================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    endpoint: '/.netlify/functions/google-reviews',
    // Fallback-Bewertung für das Badge (bitte mit dem echten Google-Wert abgleichen)
    fallbackRating: 4.9,
    // Link zum Google-Profil (am besten durch den echten "Rezension schreiben"-Link ersetzen)
    googleUrl: 'https://www.google.com/maps/search/?api=1&query=Kfz-Meisterbetrieb+R%C3%B6llig+Satower+Stra%C3%9Fe+11+Kritzmow',
    showDemoNotice: true,
  };

  // Datenformat entspricht dem, was die Netlify Function zurückgibt
  var DEMO_REVIEWS = [
    { author: 'Sandra K.', rating: 5, time: 'vor 2 Wochen', text: 'Faire Preise und eine ehrliche Beratung. Mir wurde genau erklärt, was gemacht werden muss und was noch Zeit hat. So stelle ich mir eine Werkstatt vor.' },
    { author: 'Thomas W.', rating: 5, time: 'vor 1 Monat', text: 'Inspektion und HU/AU an einem Tag erledigt, ohne dass ich zweimal kommen musste. Pünktlich fertig und genau zum abgesprochenen Preis.' },
    { author: 'Marion L.', rating: 5, time: 'vor 1 Monat', text: 'Kontrollleuchte ging an, kurz angerufen und konnte am nächsten Morgen vorbeikommen. Fehler schnell gefunden und behoben. Sehr freundliches Team!' },
    { author: 'Jens P.', rating: 5, time: 'vor 2 Monaten', text: 'Seit Jahren bringe ich meine Autos nach Kritzmow. Meisterqualität, persönlicher Kontakt und keine versteckten Kosten. Absolute Empfehlung aus Rostock.' },
    { author: 'Katrin S.', rating: 5, time: 'vor 2 Monaten', text: 'Reifenwechsel inklusive Einlagerung – unkompliziert, schnell und günstig. Man fühlt sich hier einfach gut aufgehoben.' },
    { author: 'Michael R.', rating: 5, time: 'vor 3 Monaten', text: 'Nach einem kleinen Parkschaden wurde alles super instand gesetzt, man sieht nichts mehr. Kostenvoranschlag vorab, Abrechnung exakt wie besprochen.' },
    { author: 'Anja B.', rating: 5, time: 'vor 3 Monaten', text: 'Klimaanlage hat nicht mehr gekühlt. Leck gefunden, repariert, Kältemittel aufgefüllt – jetzt wieder eiskalt. Danke für die schnelle Hilfe!' },
    { author: 'Frank D.', rating: 5, time: 'vor 4 Monaten', text: 'Ehrliche Werkstatt, die nicht unnötig Teile tauscht. Die Bremsen wurden geprüft und nur das gemacht, was wirklich nötig war. Top!' },
    { author: 'Christian M.', rating: 5, time: 'vor 5 Monaten', text: 'Typenoffen und trotzdem nach Herstellervorgaben gewartet – Garantie bleibt erhalten und der Preis ist deutlich fairer als beim Autohaus.' },
    { author: 'Petra H.', rating: 5, time: 'vor 6 Monaten', text: 'Sehr nettes Team, verständliche Erklärungen auch für Laien und eine gründliche Arbeit. Ich komme gerne wieder.' },
  ];

  function normalize(list) {
    return (list || [])
      .filter(function (r) { return Number(r.rating) === 5 && r.text && r.text.trim().length > 0; })
      .map(function (r) {
        return { author: r.author || 'Google-Nutzer', rating: 5, time: r.time || '', text: r.text.trim(), photo: r.photo || null, url: r.url || null };
      });
  }

  async function load() {
    try {
      var ctrl = new AbortController();
      var t = setTimeout(function () { ctrl.abort(); }, 4000);
      var res = await fetch(CONFIG.endpoint, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
      clearTimeout(t);
      if (res.ok) {
        var data = await res.json();
        var reviews = normalize(data.reviews);
        if (reviews.length >= 3) {
          return { demo: false, rating: data.rating || CONFIG.fallbackRating, total: data.total || null, url: data.url || CONFIG.googleUrl, reviews: reviews };
        }
      }
    } catch (e) { /* Function nicht verfügbar → Demo */ }
    return { demo: true, rating: CONFIG.fallbackRating, total: null, url: CONFIG.googleUrl, reviews: normalize(DEMO_REVIEWS) };
  }

  window.ReviewsService = { load: load, config: CONFIG };
})();
