# JORDAN Haustechnik – Redesign (Demo für die Präsentation)

Neuaufbau von haustechnik-bargeshagen.de als schnelle, statische Website für Netlify.
Alle Texte, Bilder, Leistungen, Referenzen, Stellenanzeigen und Rechtstexte sind vom aktuellen
Webauftritt übernommen. Die Effekte orientieren sich an casamomo.at.
Die Adressen bleiben gleich (`/leistungen/heizung/`, `/jobs/`, `/installateur/` …), damit bei Google nichts verloren geht.

## Online stellen (Netlify)

**Am schnellsten:** Den Ordner `jordan-haustechnik/site` auf <https://app.netlify.com/drop> ziehen.

**Mit GitHub:** In Netlify „Add new site → Import from Git“, dieses Repo wählen, *Base directory* `jordan-haustechnik`.

**Formulare:** Kontakt- und Bewerbungsformular laufen über *Netlify Forms*. Dafür in Netlify unter
*Site configuration → Forms* die „Form detection“ einschalten und eine E-Mail-Benachrichtigung anlegen.
Ohne Netlify (z. B. lokal) öffnet sich stattdessen das E-Mail-Programm mit allen Angaben.

## Seiten (20)

| Seite | Pfad |
|---|---|
| Startseite | `/` |
| Über uns | `/ueber-uns/` |
| Leistungen + 6 Unterseiten | `/leistungen/` · `heizung` · `solaranlagen` · `waermepumpen` · `sanitaer` · `be-entlueftung` · `klimaanlagen` |
| Referenzen | `/referenzen/` |
| Jobs + 3 Stellenanzeigen | `/jobs/` · `/installateur/` · `/monteur/` · `/buero/` |
| Kontakt, Kundendienst | `/kontakt/` · `/kundendienst/` |
| Danke-Seite, Impressum, Datenschutz, 404 | `/danke/` · `/impressum/` · `/datenschutz/` |

## Effekte (nach Vorbild casamomo.at)

- Ladebildschirm „JORDAN.“ mit Zähler (nur beim ersten Besuch)
- Startbild: Buchstaben von „Heizung – Sanitär – Lüftung“ steigen auf, Bild folgt der Maus, langsamer Zoom
- Sanftes Scrollen, Fortschrittsbalken oben, Überschriften steigen Wort für Wort auf
- Text leuchtet beim Scrollen Wort für Wort auf („Nachhaltigkeit & Kosteneffizienz“)
- Schwebende Symbole/Objekte mit Parallax („Alles aus einer Hand“)
- Fixierte Bühne: Heizung → Sanitär → Lüftung wechseln beim Scrollen
- Großes Foto zieht beim Scrollen auf volle Breite auf
- Leistungskarten kippen zur Maus, mit Lichtreflex
- Zahlen zählen hoch (1994 · 250 · 125 …), Laufband mit Partnermarken, gegenläufige Ortsnamen
- Buchstaben-Rollen beim Überfahren von Menü und Buttons, Riesen-Schriftzug „JORDAN“ im Footer
- Handy: Menü als Vollbild-Kreis, feste Leiste „Anrufen / Anfrage“

„Bewegung reduzieren“ in den Systemeinstellungen wird respektiert; ohne JavaScript ist alles sichtbar.

## Verbesserungen gegenüber der alten Seite

- Schrift 18–20 px, hoher Kontrast, Buttons mind. 54 px hoch, Telefonnummer immer sichtbar
- Geschäftszeiten oben im Kopf und als übersichtliche Tabelle
- Jobs: Vorteile auf jeder Stellenanzeige, Bewerbung in 1 Minute mit großen Auswahlknöpfen,
  Stellenanzeigen für Google for Jobs ausgezeichnet (JobPosting)
- Leistungen mit Unter-Navigation, „Vorherige/Nächste Leistung“, Bildnachweise als Bildunterschrift
- Seite ca. 2 MB statt 3 MB+ allein auf der Startseite, Logo 650 KB → 36 KB

## Korrigierte Fehler aus dem Original

„Kosteneffizenz“ → Kosteneffizienz · „Seit vielen 1994“ → Seit 1994 · „Schön das Sie“ → Schön, dass du
(Job-Seiten einheitlich per du) · „Mehrfamileinhäuser“ → Mehrfamilienhäuser · „professionalität“ →
Professionalität · „Kenntnissnahme“ → Kenntnisnahme · „zählen zu umweltverträglichsten“ → zu den
umweltverträglichsten · „des Unternehmen Vaillant“ → des Unternehmens · „schafft für angenehmes Raumklima“
→ sorgt für ein angenehmes Raumklima · „Valox“ → Vallox

## Mit dem Kunden klären (widersprüchliche Angaben im Original)

| Angabe | Varianten auf der alten Seite | In der Demo verwendet |
|---|---|---|
| Adresse | Reuterstrasse 1b, 18211 Bargeshagen · Reutershagen 1B, 18211 Admannshagen-Bargeshagen | Reuterstrasse 1b, 18211 Bargeshagen |
| Telefon | 038203 912040 · 038203 626 10 · (03 82 03) 636 10 | 038203 912040 |
| Fax | 038203 912042 · 038203 635 76 | 038203 912042 |
| E-Mail | info@jordan-ht.de · info@jordan-haustechnik.biz | info@jordan-ht.de |

Impressum und Datenschutz sind **unverändert** übernommen (dort stehen noch die alten Nummern).

## Vor dem Livegang

1. Demo-Balken (`demo-bar` in `_build/build.py`), `noindex` im `<head>` und in `site/_headers` entfernen.
2. Datenschutzerklärung: Hosting „All-Inkl“ → Netlify; Abschnitte zu Google Analytics nur behalten, wenn genutzt; Netlify Forms ergänzen.
3. Kontaktdaten aus der Tabelle oben bestätigen lassen.

## Bearbeiten

Texte stehen in `_build/build.py`, Rechtstexte in `_build/impressum.html` und `_build/datenschutz.html`.
Danach neu erzeugen: `python3 jordan-haustechnik/_build/build.py`

Alle Links sind relativ: Die Seite funktioniert auf Netlify, auf jedem anderen Webserver und auch,
wenn man `site/index.html` direkt per Doppelklick öffnet.
Design: `site/css/style.css` · Effekte: `site/js/main.js`
