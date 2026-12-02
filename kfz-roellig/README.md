# Website – Kfz-Meisterbetrieb Röllig (Kritzmow)

Statische, mobiloptimierte One-Page-Website mit Tailwind CSS (vorkompiliert) und Vanilla JS.

## Struktur

```
public/                  ← wird auf Netlify veröffentlicht
  index.html             ← Startseite
  impressum.html         ← Platzhalter (Daten der alten Seite, bitte prüfen)
  datenschutz.html       ← Platzhalter (muss ersetzt werden)
  danke.html             ← Fallback-Seite nach Formularversand ohne JS
  assets/css/styles.css  ← gebautes Tailwind-CSS
  assets/js/main.js      ← Interaktionen, Leistungstexte (SERVICES), Öffnungszeiten
  assets/js/reviews.js   ← Google-Bewertungen: Datenquelle + Beispieldaten
  assets/js/lenis.min.js ← Smooth Scroll (lokal, kein CDN)
  assets/img/            ← Fotos von der bisherigen Website
netlify/functions/google-reviews.js ← Places-API-Anbindung (nur 5 Sterne)
src/input.css            ← Tailwind-Quelle inkl. aller Effekte
```

## Lokal entwickeln

```bash
npm install
npm run build        # CSS neu bauen (nach Änderungen an Klassen)
npx serve public     # oder: python3 -m http.server -d public
```

## Netlify

- **Publish directory:** `public` (steht in `netlify.toml`)
- **Formulare:** „termin-anfrage“ und „hu-erinnerung“ laufen über Netlify Forms.
  Im Netlify-Dashboard unter *Forms* die Formularerkennung aktivieren und unter
  *Form notifications* eine E-Mail-Benachrichtigung an gerald.roellig@t-online.de anlegen.
- **Google-Bewertungen live schalten:** unter *Site configuration → Environment variables*
  `GOOGLE_PLACES_API_KEY` und `GOOGLE_PLACE_ID` setzen. Die Function liefert dann
  echte Bewertungen (gefiltert auf `rating === 5`), der Vorschau-Hinweis verschwindet automatisch.

## Vor dem Livegang

- [ ] Beispiel-Bewertungen durch echte ersetzen (API oder echte Zitate) – erfundene Bewertungen sind wettbewerbswidrig
- [ ] Google-Wert 4,9 im Badge prüfen (`reviews.js → fallbackRating`)
- [ ] Impressum vervollständigen, Datenschutzerklärung erstellen
- [ ] HU/AU-Angaben (Prüforganisation) bestätigen lassen
- [ ] Fotos in höherer Auflösung (min. 1600 px Breite) einsetzen
- [ ] Optional: Google Fonts lokal hosten (DSGVO)
