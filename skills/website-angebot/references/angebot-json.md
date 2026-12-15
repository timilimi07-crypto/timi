# Aufbau der angebot.json

`scripts/make-angebot.js` liest diese Datei. Alle Felder außer `empfaenger`, `pakete` und `betreff` sind optional. Texte dürfen `\n` für Zeilenumbrüche enthalten.

```json
{
  "absender": {
    "name": "Tim",
    "firma": "Tim Webdesign",
    "untertitel": "Webdesign für lokale Unternehmen",
    "adresse": ["Musterstraße 1", "18059 Rostock"],
    "telefon": "0170 0000000",
    "email": "timmartens07@outlook.de",
    "web": ""
  },
  "empfaenger": {
    "firma": "Restaurant Xanthi",
    "ansprechpartner": "z. Hd. Herrn Papadopoulos",
    "adresse": ["Dorfstraße 5", "18198 Kritzmow"]
  },
  "angebotsnummer": "2026-012",
  "datum": "15.12.2026",
  "gueltigBis": "14.01.2027",
  "design": "analyse/analyse.json",
  "designAnpassung": { "zweitfarbe": "#a8552f" },
  "kleinunternehmer": true,

  "betreff": "Angebot: Ihre neue Website",
  "anrede": "Moin Herr Papadopoulos,",
  "einleitung": [
    "vielen Dank für Ihre Zeit! Wie besprochen habe ich Ihnen schon eine Vorschau gebaut.",
    "Hier ist mein Angebot dafür, mit drei Paketen zur Auswahl."
  ],
  "demoUrl": "https://beispiel.netlify.app",
  "vorschauBild": "analyse/desktop.png",

  "nutzenTitel": "Was Ihnen die neue Website bringt",
  "nutzen": [
    "Gäste reservieren direkt auf dem Handy, ohne anzurufen.",
    "Speisekarte immer aktuell, ohne PDF-Download."
  ],

  "pakete": [
    { "name": "Start", "preis": 790, "beschreibung": "Solide Seite ohne Extras.", "leistungen": ["…"] },
    { "name": "Komplett", "preis": 1290, "empfohlen": true, "beschreibung": "Die Vorschau-Seite, fertig und online.", "leistungen": ["…"] },
    { "name": "Premium", "preis": 1890, "beschreibung": "Komplett plus Extras.", "leistungen": ["…"] }
  ],

  "optionen": [
    { "name": "Monatliche Betreuung", "preis": "79 € / Monat", "beschreibung": "Änderungen, Updates, Backups." }
  ],

  "ablauf": [
    { "schritt": "Auftrag & Material", "dauer": "Woche 1", "text": "Sie schicken Logo, Fotos, Texte." },
    { "schritt": "Fertigstellung", "dauer": "Woche 2–3" },
    { "schritt": "Ihre Korrekturen", "dauer": "2 Runden inklusive" },
    { "schritt": "Veröffentlichung", "dauer": "Woche 4" }
  ],

  "konditionen": [
    "50 % Anzahlung bei Auftrag, 50 % bei Veröffentlichung.",
    "Zwei Korrekturrunden inklusive, weitere nach Aufwand (40 €/Std.)."
  ],

  "schluss": "Bei Fragen rufen Sie mich gern an.",
  "gruss": "Viele Grüße\nTim"
}
```

Hinweise:
- `preis` als Zahl wird als „1.290 €" formatiert. Als Text (z. B. „ab 49 € / Monat") bleibt er, wie er ist.
- Bei `kleinunternehmer: true` (Standard) hängt das Skript den § 19-UStG-Hinweis an die Konditionen und schreibt „Endpreis" unter die Preise.
- `vorschauBild`: Pfad zu einem Screenshot (relativ zur JSON-Datei oder absolut). Er erscheint unten auf Seite 1 und wird ins PDF eingebettet.
- `design`: Pfad zur `analyse.json` (nimmt deren `design`-Teil) oder direkt ein Objekt mit diesen Feldern:
  - `akzentfarbe`: Markenfarbe für Überschriften und Preise. Ist sie zu hell für Text auf Weiß, nimmt das Skript automatisch `dunkel`.
  - `zweitfarbe`: zweite Markenfarbe für Empfehlungs-Badge, Rahmen und Ablauf-Nummern.
  - `dunkel`: dunkle Markenfarbe, Hintergrund des Kopfbands.
  - `bandfarbe`: nur wenn das Kopfband eine andere Farbe haben soll.
  - `schriftUeberschrift`, `schriftText`: CSS-Schriftfamilien (z. B. `"Cormorant Garamond", serif`).
  - `fontFaceCss`: @font-face-Regeln mit absoluten URLs. Das Skript lädt die Dateien und bettet sie ins PDF ein.
  - `googleFonts`: Links zu Google-Fonts-Stylesheets (Fallback).
  - `logo`: `{"typ":"bild","src":"<url|datei>","hellerHintergrund":false}` oder `{"typ":"svg","svg":"<svg…>"}` oder `{"typ":"text","text":"XANTHI","unterzeile":"Der Mecklenburger Grieche","schrift":"…"}`.
- `designAnpassung`: einzelne Werte aus `design` überschreiben, ohne die Analyse anzufassen.
- `akzentfarbe` (oben in der JSON): alter Weg ohne `design`, geht weiterhin.
Ein vollständiges Beispiel (Restaurant Xanthi) liegt in `beispiel-xanthi.json`.
