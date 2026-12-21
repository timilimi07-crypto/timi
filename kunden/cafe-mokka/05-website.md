# 05 – Website: Café Mokka (Demo, Variante HANDGEMACHT)
Stand: 2026-12-21 · von: Webentwickler

## Ergebnis

### Wie starten
- **Lokal:** `website/index.html` doppelklicken. Läuft ohne Server und ohne Internet (Schriften lokal). Unterseiten-Links werden bei `file://` automatisch auf `…/index.html` umgebogen. Einzige Ausnahme: die 404-Seite nutzt absolute Pfade (siehe Abweichungen) und sieht nur auf Netlify richtig aus.
- **Netlify Drop:** den Ordner `website/` auf app.netlify.com/drop ziehen. `_headers`, `robots.txt`, `sitemap.xml` und `404.html` greifen automatisch. **Vorher `website/screenshots/` herausnehmen** (24 MB, gehört nicht auf den Server).
- **Texte ändern:** Die Seiten werden von `material/website-generator/bauen.py` erzeugt (Bausteine in `teile.py`). Ändern, dann `python3 material/website-generator/bauen.py`. Direktes Bearbeiten der HTML-Dateien geht auch, wird aber beim nächsten Generator-Lauf überschrieben.
- **Wochenkarte pflegen:** in `index.html` zwischen `HIER PFLEGEN` und `ENDE PFLEGEN` (bzw. in `bauen.py`, Funktion `startseite`). Die KW rechnet die Seite selbst aus.
- **Öffnungszeiten/Feiertage:** oben in `js/main.js` (`ZEITEN`, `AUSNAHMEN`).

### Aufbau
```
website/
  index.html            Start: Hero · Vom Feld · Wochenkarte · Café · Wohnzimmer · Events & Catering + Anfragezettel · Besuch · Fuß
  catering/index.html   Hero · Was auf den Tisch kommt · So läuft's · Gut zu wissen · Catering-Zettel (Catering vorausgewählt) · Weiter
  events/index.html     Hero · Der Raum · Anlässe/Essen/Kosten · Event-Zettel (Café vorausgewählt) · Weiter
  impressum/index.html  Gerüst laut 04-texte.md
  datenschutz/index.html Gerüst laut 04-texte.md
  404.html              „Hier ist der Teller leer.“ mit leerer Schüssel
  css/style.css  js/main.js  fonts/ (woff2 + 3× OFL-Lizenz)  bilder/og-cafe-mokka-rostock.jpg
  favicon.svg  favicon-32.png  apple-touch-icon.png  _headers  robots.txt  sitemap.xml
  screenshots/          Prüf-Screenshots (nicht hochladen)
```
Keine Bibliotheken, kein Build, keine externen Requests (geprüft). Gesamtgröße ohne Screenshots ca. 750 KB, davon 420 KB Schriften.

### Umgesetzte Effekte
1. **Signatur „Ein Strich vom Feld bis zum Teller“** (aus dem Prototyp übernommen und robuster gemacht): eine durchgehende Tintenlinie verbindet alle Zeichnungen (Zweig → Möhre → Schüssel → Tasse → Sonne → Wimpel → Korb → Ortsmarke → Herz), der Scroll führt die Füllfeder, Aquarell blüht auf, wenn eine Zeichnung fertig ist. Läuft auch auf `/catering/` (Unterstrich „aufgetischt.“ → Korb → Schüssel → Ortsmarke → Herz), `/events/` (Wimpel → Sonne → Ortsmarke → Herz) und der 404 (leere Schüssel → Herz).
   - Neu gegenüber Prototyp: Messung erst nach `load` + Schriften + zwei Frames, **Größen-Guard** (kein Bau bei Breite/Höhe < 200 px oder Zeichnungen ohne Größe, dann neuer Versuch über ResizeObserver), Linie liegt in einer eigenen `overflow:hidden`-Ebene (kann die Seite weder verlängern noch verbreitern), Neuvermessung nur bei echter Breiten-/Höhenänderung (Handy-Adressleiste löst nichts aus), **rAF-Schleife stoppt, sobald die Tinte angekommen ist** (keine Dauer-CPU), Feder bleibt im Bild.
2. **Wochenkarte schreibt sich** zeilenweise (clip-path, Tag → Gericht → Preis versetzt), KW automatisch, Kaffeering, Klebeband.
3. **Kringel:** „Genießen · Austauschen · Arbeiten · Feiern“ werden nacheinander eingekringelt; heutiger Tag in der Öffnungszeiten-Tabelle eingekringelt (+ „(heute)“ für Screenreader).
4. **Anfragezettel** mit gekritzelten Häkchen, **Anlass-Chips, die beim Wählen rot eingekringelt werden**, **Gäste-Regler** (handgezeichneter Knopf, Füllspur in Rote Bete, Anzeige in Handschrift, Zahl auch direkt eintippbar), „Danke!“-**Stempel**, der aufschlägt.
5. Buttons „kochen“ bei Hover (Boiling Line), Karteikarten kippen, Links mit gekritzeltem Unterstrich, Pfeil im „Mehr zu …“-Link federt.
6. **Handy:** Kopf blendet sich beim Runterscrollen aus und beim Hochscrollen ein; Daumenleiste (Anrufen · Route · Anfragen) weicht, sobald der Zettel im Bild ist; Mobil-Menü als Notizbuch-Blatt mit gestaffelt einfahrenden Punkten.
7. **Live-Status** Europe/Berlin im Kopf, im Menü und im Besuch-Abschnitt (Texte wörtlich aus 04-texte.md inkl. „Kommen Sie vorbei.“, Ausnahmeliste für Feiertage vorbereitet).

### Barrierefreiheit & Technik
- `prefers-reduced-motion` **und** eigener Schalter „Bewegung reduzieren“ im Fuß (merkt sich die Wahl): keine Linie, keine Feder, Zeichnungen stehen fertig mit Aquarell da, Kringel/Wochenkarte sofort sichtbar. Keine Dauerbewegung: der grüne Status-Punkt pulsiert nur zweimal, sonst bewegt sich nichts ohne Scrollen.
- Mobil-Menü: `aria-expanded`/`aria-controls`, Dialog mit `aria-modal`, Fokus springt auf „Menü schließen“, Fokus-Falle mit Tab/Shift-Tab, Escape schließt, Fokus kehrt zum Menü-Knopf zurück, Rest der Seite `inert`, Scroll gesperrt (geprüft).
- Formular: echte `<label>`/`<legend>`, „Pflicht“ sichtbar, Hilfetexte und Fehlermeldungen per `aria-describedby`, `aria-invalid`, Sammelmeldung mit `role="alert"`, Fokus springt auf das erste fehlerhafte Feld, Live-Prüfung nach dem ersten Versuch, Danke-Bereich bekommt den Fokus. Fehlertexte wörtlich aus 04-texte.md.
- Kontrast AA: Salbei als Schriftfarbe auf `#4F6B3E` abgedunkelt (5,2:1), alle anderen Text-Farben ≥ 5,5:1. Tap-Ziele ≥ 44 px (Ausnahme: Inline-Link „Datenschutzerklärung“ im Einwilligungssatz, nach WCAG 2.5.8 zulässig). Skip-Link, `:focus-visible` überall, Zeichnungen `aria-hidden`.
- SEO laut 04-seo.md: Titles/Metas wörtlich, H1 mit Kicker, `#wochenkarte`, KW in der H3, Café-Kacheln als H3, `<address>`, JSON-LD (Start: CafeOrCoffeeShop/Restaurant ohne aggregateRating; Catering: Service), OG-Tags + OG-Bild (1200×630, 64 KB), sitemap.xml, robots.txt **ohne Disallow**, noindex per Meta **und** `_headers` (X-Robots-Tag). Kein canonical in der Demo.
- `_headers` zusätzlich mit Sicherheits-Headern (CSP nur eigene Domain, nosniff, Referrer-Policy, Permissions-Policy) und Langzeit-Cache für Schriften.
- Formular im Demo-Modus: sendet nichts. Netlify-Forms-Markup steht als Kommentar direkt über jedem Formular (inkl. Honeypot). Nach „Zettel abgeben“: Stempel + Knopf „Als E-Mail öffnen“ (mailto an kontakt.cafemokka@mail.de, Betreff `Anfrage über die Website: [Anlass], [Datum], [Zahl] Gäste`, Anlass/Gäste/Lieferort im Text).

### Selbst geprüft (Playwright, lokaler Server + file://)
- Viewports 1440×900, 390×844, 375×664, 320×568, 844×390, dazu reduced motion (390 + 1440), jeweils alle 6 Seiten, an bis zu 15 Scrollpositionen.
- **Keine Konsolenfehler, keine JS-Fehler, keine externen Requests, kein horizontales Scrollen** (scrollWidth = Viewport auf allen Seiten/Größen). Einzige „Fehler“-Meldung: der gewollte HTTP-404-Status der 404-Seite.
- Alle 18 internen Links und Anker liefern 200 bzw. existieren. file://-Doppelklick inkl. Navigation zu Unterseiten funktioniert.
- Menü (Fokus, Tab-Falle, Escape), Formular (leer → 7 Fehlermeldungen, Fokus auf Anlass; falscher Kontakt → Meldung; korrekt → Stempel + mailto mit allen Angaben), Bewegungs-Schalter an/aus.
- Screenshots: `website/screenshots/` (desktop-start-01…09, handy-start-01…09, desktop/handy-catering, -events, -impressum, -datenschutz, -404, klein320-*, klein375-*, quer844-*, ruhig-handy-*, ruhig-desktop-*).

## Quellen
- `03-design.md` (+ Chef-Entscheidung), Prototyp `material/prototyp-handgemacht/index.html`, `04-texte.md` (alle Texte, 16 Änderungen), `04-seo.md`, `01-recherche.md`.
- Schriften: Fraunces, Nanum Pen Script, Bricolage Grotesque (SIL OFL 1.1, Lizenzen in `website/fonts/`), aus dem Prototyp übernommen.

### Die 16 Prototyp-Änderungen aus 04-texte.md
- [x] 1 Title/Meta (55/141) + Head-Tags/JSON-LD/noindex
- [x] 2 Kicker in der H1, Hero-Satz „Seit Mai 2026 …“
- [x] 2a `#woche` → `#wochenkarte`, Menü mit /catering/ und /events/, H3 „Wochenkarte KW xx“, Kacheln als H3, `<address>`
- [x] 3 „Wochenkarte ansehen“
- [x] 4 Feld-Text ersetzt, Handschrift-Satz als Vorschlag markiert
- [x] 5 „je nach Woche“, neuer Pflege-Hinweis (vor Livegang löschen, im HTML kommentiert)
- [x] 6 Café-Text ersetzt
- [x] 7 Satz unter den Verben, Zitat-Quelle mit [PRÜFEN]
- [x] 8 Events-Karte neu, „Lesung oder Kurs“/„gern auch mit Terrasse“ gestrichen, Gedankenstrich in H2, Link /events/
- [x] 9 Catering-Karte neu, Link /catering/
- [x] 10 Anfragezettel umgebaut (Ort → Anlass-Chips → Gäste-Regler + Zahl → Datum → Lieferort → Wünsche → Name → Kontakt → Einwilligung mit Link), Danke-Satz, mailto-Betreff, drei Varianten, Netlify vorbereitet
- [x] 11 „Jetzt anrufen“, neues Kleingedrucktes, Instagram-Zeile ausgeblendet (Kommentar im HTML)
- [x] 12 „Kommen Sie vorbei.“, Ausnahme-Status vorbereitet (`AUSNAHMEN` in main.js)
- [x] 13 Footer-Links auf /impressum/ und /datenschutz/
- [x] 14 Neue Seiten /catering/, /events/, /impressum/, /datenschutz/, /404.html
- [x] 15 Zeichnungen, Feder, Aquarell `aria-hidden`
- [x] 16 „vegan“ kommt sichtbar nirgends vor (auch nicht in Meta/JSON-LD)

## Unsicher / Platzhalter
- Alle `[FEHLT]`/`[PRÜFEN]` aus 04-texte.md stehen sichtbar auf der Seite (rosa Etiketten). Texte mit `[FREIGABE INHABERIN]` sind **gelb markiert** (Textmarker-Optik); die drei Überschriften-Vorschläge („Pflanzlich gekocht.“, „Pflanzlich aufgetischt.“, „Ihr Fest im Mokka.“) tragen das Etikett „Überschrift = Textvorschlag“. Ein dunkles Band oben erklärt beides. Vor Livegang: Band, Etiketten, Markierungen, Demo-Hinweise, Pflege-Hinweis und mailto-Knopf entfernen.
- Gäste-Regler: technische Spanne 1–150 (`GAESTE_MIN/MAX` in main.js, `[PRÜFEN]`), wird nirgends als Kapazität angezeigt; Zahlenfeld ohne Obergrenze. Seit Fix-Runde 1 startet alles leer und der Regler ist unten feiner als oben (siehe dort).
- Farben/Schriften bleiben Vorschlag, solange Logo/Hausfarben fehlen.
- OG-Bild ist eine Gestaltung (Wortmarke + Zweig + „Pflanzlich gekocht · Events · Catering“), kein Foto; enthält den Textvorschlag „Pflanzlich gekocht“.
- Impressum/Datenschutz sind Gerüste, keine Rechtsberatung.

## Abweichungen vom Design / von den Texten (mit Grund)
1. **Mobil-Menü neu** (Design: Menüpunkte auf dem Handy nur ausgeblendet). Grund: Auftrag + Unterseiten müssen auf dem Handy erreichbar sein. Menü im Notizbuch-Look.
2. **Kopf blendet auf dem Handy beim Runterscrollen aus**, Status steht dort neben dem Menü-Knopf (unter 360 px nur im Menü/Besuch, sonst drei Zeilen hoch). Grund: auf 320×568 und 844×390 frisst ein fester Kopf zu viel Höhe.
3. **Daumenleiste verschwindet, solange der Zettel im Bild ist.** Grund: sie verdeckte sonst den „Zettel abgeben“-Knopf.
4. **Status-Punkt pulsiert nur 2×** (Prototyp: endlos). Grund: keine Dauerbewegung ohne Pause-Möglichkeit.
5. **Startseiten-Zettel ohne Vorauswahl** bei „Wo soll es stattfinden?“ (Prototyp: Event vorausgewählt). Grund: Pflichtfeld laut Texten, auf der Startseite ist offen, was der Gast will; Unterseiten wählen vor.
6. **404-Button 2 → `/#wochenkarte`** statt `/#woche` (04-texte.md). Grund: Anker heißt laut Änderung 2a jetzt `#wochenkarte`.
7. **404 mit absoluten Pfaden** (`/css/…`). Grund: Netlify liefert 404.html unter jeder falschen URL aus, relative Pfade würden dort brechen. Folge: per Doppelklick sieht die 404 ungestylt aus.
8. **og:image relativ, kein og:url/canonical** in der Demo. Grund: SEO will in der Demo kein canonical auf cafe-mokka-hro.de; Demo-Domain unbekannt. Kommentar im `<head>` sagt, was beim Livegang rein muss.
9. **robots.txt ohne Sitemap-Zeile** (auskommentiert), `sitemap.xml` mit den echten Livegang-URLs, ohne `lastmod` (SEO: lieber keins als ein falsches).
10. **Impressum/Datenschutz ohne Tintenlinie** (nur Kopf/Fuß). Grund: Rechtstexte ruhig halten.
11. **Footer um NAP-Block** (Adresse, Kontakt, Zeiten) erweitert. Grund: 04-seo.md „Footer auf jeder Seite“.
12. **Catering-Bausteine**: „Buffet“/„Grillgemüse“ unmarkiert (belegt), die übrigen gelb als Vorschlag. Grund: 04-texte.md trennt belegt/unbelegt.
13. **Anlass-Chips**: Hinweis „Auswahl der Anlässe ist ein Vorschlag“ (gelb) unter den Chips. Grund: [FREIGABE INHABERIN] laut Texten.

## Für Kollegen
- **Tester:** Bitte zusätzlich auf echtem iPhone/Android prüfen (Datumsfeld, Regler-Daumen, Adressleiste). Testhilfe: `?sofort` lässt die Linie ohne Nachlauf springen.
- **Chef/Vertrieb:** Für den Pitch das Entwurfs-Band oben drin lassen; es erklärt gelb/rosa in einem Satz. Ohne Band wirken die Markierungen wie Fehler.
- **Netlify-Drop (Tim):** Ordner `website/screenshots/` vorher herausnehmen (sonst öffentlich). Nach dem Drop einmal `/_headers` aufrufen – muss 404 liefern.
- **Livegang (Tim):** noindex-Meta + `_headers`-Zeile raus, canonical/og:url/og:image absolut, Netlify-Forms-Kommentar aktivieren und Empfänger klären, Demo-Texte entfernen, `Sitemap:` in robots.txt aktivieren, Datenschutz um Netlify-Forms-Angaben ergänzen.
- **SEO:** Startseite H2 „Feiern Sie bei uns – oder wir kommen zu Ihnen.“ mit Gedankenstrich (Texter-Fassung). Catering-Meta in der Texter-Fassung ohne „Kuchen“.

## Fix-Runde 1 (nach 06-test.md)

Alle Änderungen stehen in den Quellen (`material/website-generator/bauen.py`, `teile.py`, neu `schriften.py`) bzw. in den handgepflegten Dateien `website/js/main.js` und `website/css/style.css`; ein Neubau mit `python3 bauen.py` überschreibt sie nicht.

### Kritisch / wichtig
- [x] **K-1 Feiertage:** Gesetzliche Feiertage in MV werden berechnet (Neujahr, Frauentag 8.3., Karfreitag, Ostermontag, 1. Mai, Himmelfahrt, Pfingstmontag, 3.10., Reformationstag 31.10., 1./2. Weihnachtstag; Ostern per Formel), dazu Heiligabend und Silvester. An diesen Tagen zeigt der Status kein „geöffnet/geschlossen“, sondern „Feiertag – bitte kurz anrufen“ (bzw. „Heiligabend – …“) in Senfgelb, Ansage: „Heute ist Feiertag (1. Weihnachtstag). Ob wir geöffnet haben, erfahren Sie am Telefon: 0178 4080619.“ Am Vortag: „Geschlossen · morgen Feiertag, bitte anrufen“. Sobald die Inhaberin ihre Tage nennt: `AUSNAHMEN` (zu) bzw. `OFFEN_TROTZ_FEIERTAG` (auf) oben in `js/main.js` füllen.
- [x] **W-1 Datum in der Vergangenheit:** eigene Prüfung trotz `novalidate`, Meldung „Bitte wählen Sie einen Tag ab heute.“ (`min` bleibt zusätzlich gesetzt). Text von mir, **Texter bitte gegenlesen**.
- [x] **W-2 Gäste-Regler:** Start überall leer: Zahlenfeld leer, Anzeige „– Gäste“, Regler blass mit gestricheltem Daumen ganz links (`aria-valuetext` „noch keine Angabe“). Erst beim Anfassen von Regler oder Zahlenfeld wird alles gleich gesetzt.
- [x] **W-3 Datenschutz:** Abschnitt 2 hat einen Absatz zum lokalen Speicher (Eintrag „mokka-ruhig“ für „Bewegung reduzieren“, nur im Browser, wird nicht übertragen, löschbar über die Browser-Einstellungen). Text von mir, **Texter bitte gegenlesen**.
- [x] **W-4 Handy-Performance:** Schriften neu als Teilmengen (Latin + deutsche Zeichen, nur benötigte Achsen): 410 KB → 197 KB (`material/website-generator/schriften.py`, braucht `pip install fonttools brotli`). Preload als `Link`-Header in `_headers` (im HTML hätte er beim Doppelklick-Öffnen Konsolenfehler erzeugt). Größter Bremser war aber JavaScript: die Linie hat ihre Punkte per `getPointAtLength` gemessen (~1 s Hauptthread auf gedrosseltem Handy); jetzt rechnet `main.js` die Kurven selbst aus und merkt sie sich. **Lighthouse mobil Start: Performance 100 (3 Läufe, vorher 78–82), FCP/LCP 1,1–1,3 s, TBT 0–60 ms, CLS 0; Catering 100, Events 96. Barrierefreiheit und Best Practices 100.** SEO-Wert 63 nur wegen des gewollten noindex.

### Kleinigkeiten
- [x] 1 Telefonnummer mit Klammern: „(0381) 1234-56“ wird angenommen.
- [x] 2 mailto-Betreff nimmt den Anlass inkl. Freitext: „Anfrage über die Website: Sonstiges (Hoffest & Lesung), 12.03.2027, 35 Gäste“.
- [x] 3 Großbuchstaben in der Handschrift: die Großbuchstaben, die in Nanum Pen wie Kleinbuchstaben aussehen (C K O P S U V W X Z Ö Ü), werden per eigener `@font-face` mit `size-adjust: 128 %` größer gesetzt – „Kaffee & Kuchen“, „KW 52“, „Catering“ lesen sich jetzt groß. Dabei gefunden und behoben: Nanum Pen hat **keine Umlaute, kein ß, kein „ – · ê é**; die fielen bisher auf eine Systemschrift zurück. Die Teilmenge enthält jetzt selbst zusammengesetzte Zeichen (ä ö ü Ä Ö Ü ß é è ê · – „ ‚ ²).
- [x] 4 Linie/Feder auf 320 px: unter 360 px läuft die Linie 3 px vom Rand, Text-Container rechts 26 px Innenabstand; Feder berührt keinen Text mehr.
- [x] 5 Kopf-Verlauf deckt bis 90 % der Kopfhöhe.
- [x] 6 Logo-Link ohne `aria-label` (sichtbarer Text = Name).
- [x] 7 [FEHLT]-Etiketten dunkler (#8A2649, 5,9 : 1).
- [x] 8 Entwurfs-Band ist `role="region"` mit Namen „Hinweis zum Entwurf“.
- [x] 9 Catering CLS jetzt 0 (Schriften kommen früher).
- [x] 10 Status-Text und Live-Region werden nur noch bei Änderung neu geschrieben.
- [x] 11 Nach „Danke!“ Knopf „Noch einen Zettel ausfüllen“ (Angaben bleiben zum Korrigieren stehen).
- [x] 12 Regler: 100 Stufen, quadratisch verteilt – unten fein (1–20 Gäste über ~37 % der Spur), oben grob; das Zahlenfeld bleibt für genaue Werte.
- [x] 13 Querformat 844×390: Menü zweispaltig (Links links, Status + Knöpfe rechts), alles ohne Scrollen sichtbar. Screenshot `website/screenshots/quer844-03-menue.png`.
- [x] 14 Firmen-Zusatz im Text überall „Bistro | Events | Catering“ (Startseite, Fuß, Impressum, Impressum-Meta, JSON-LD `alternateName` „Café Mokka – Bistro | Events | Catering“). Das Logo bleibt gestaltet („Bistro · Events · Catering“ in Handschrift).
- [x] 15 `website/_test/` gelöscht, Testskripte liegen in `material/test-skripte/`. `website/screenshots/` bleibt als Liefernachweis, **muss vor dem Drop raus** (steht unter „Für Kollegen“).
- [x] Nebenbei: der Pfeil „↘“ auf der Startseite ist jetzt ein kleiner gezeichneter SVG-Pfeil (passt zur Linie, hängt nicht mehr an der Schrift).

### Nachtest (Skripte des Testers, Server `node material/test-skripte/server.js <pfad>/website 8731`)
- `t1-layout.js`: 6 Viewports × 6 Seiten – 0 Überlauf, 0 Konsolenfehler, 0 externe Requests, 0 CSP-Verstöße (einziger „Fehler“: der gewollte 404-Status der 404-Seite).
- `t2-func.js`: Menü/Fokus ok; Start „regler 0 · zahl leer · – Gäste“; leer abschicken → 7 Meldungen; vergangenes Datum → „Bitte wählen Sie einen Tag ab heute.“; alle Telefonformate ok; Betreff mit Freitext; keine Requests beim Abschicken. (Die Zeile „regler-tap mitte → leer“ ist ein Skript-Effekt: der Regler war beim Klick nicht im Bild; im Bild gescrollt setzt ein Tipp 38 bzw. 80 Gäste.)
- `t3-status.js`: 24.12. „Heiligabend – bitte kurz anrufen“, 25./26.12. und 1.1. „Feiertag – bitte kurz anrufen“; normale Tage unverändert; KW 53 am 2.1.2027 korrekt; Wechsel 17:29 → 17:30 ohne Neuladen.
- `t4-linie.js`: Linie zeichnet alle 9 Zeichnungen, 0 rAF im Ruhezustand, schnelles Scrollen Median 16,7 ms ohne Long Tasks; Bewegungs-Schalter wirkt und wird gemerkt.
- `t5-links.js`: alle internen Links 200, Anker vorhanden, Meta/JSON-LD gültig.
- `t6-a11y.js` (axe, 390 + 1440, alle Seiten): **keine Verstöße**. Braucht `axe-core` (`npm i axe-core`, dann `NODE_PATH` setzen).
- `t7.js`/`t8.js`: Wochenkarte auf 320/390 fertig geschrieben; Menü 844×390 komplett sichtbar.
- Doppelklick (file://): 0 Konsolenmeldungen auf Start, Catering, Datenschutz.
- Screenshots aktualisiert: `website/screenshots/handy-start-01/03/07/08`, `desktop-start-01/07/08`, `klein320-01/02`, `quer844-01`, neu `quer844-03-menue.png`.
