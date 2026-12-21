# 05 – Website: Diyar Grill House (Demo)
Stand: 2026-12-21 · von: Webentwickler

## Ergebnis

### Wie starten
- **Doppelklick:** `website/index.html` öffnen. Läuft ohne Server und ohne Build (unter `file://` geprüft, keine Konsolenfehler).
- **Netlify Drop:** den Ordner `website/` hochziehen. **Vorher `website/screenshots/` herausnehmen**, denn die PNGs sind rund 42 MB groß und gehören nicht online. Ohne Screenshots ist die Seite etwa 0,7 MB groß.
- **Nach dem Deploy:** `DOMAIN` durch die Netlify- bzw. echte Adresse ersetzen, sonst fehlt die Vorschau in WhatsApp und Facebook (`og:url`, `og:image`, `canonical`, JSON-LD 3×, `sitemap.xml`). Das geht mit einem Befehl:
  `grep -rl "DOMAIN" website --include=*.html --include=*.xml --include=*.txt | xargs sed -i 's#https://DOMAIN/#https://ADRESSE/#g'`
- **Test-Parameter:** `?zeit=09:30` bzw. `?zeit=23:30` (Live-Status), `?tag=6` (Wochentag 0 = Mo … 6 = So).

### Aufbau
```
website/
  index.html          One-Page (Plakatwand, Speisekarte, Öffnungszeiten, Kritiken, Kontakt, Footer)
  impressum.html      Gerüst § 5 DDG, Lücken gelb markiert
  datenschutz.html    Gerüst; Schriften/Cookies/Einbettungen technisch geprüft
  css/style.css       alle Styles (Tokens aus 03-design.md)
  js/vorab.js         setzt im <head> die Zustandsklassen (kein Flackern), lädt die Schrift vor (nur http)
  js/main.js          Live-Status, Riesen-Typo, Reveals, Pause, Mobil-Menü, Plakat-Abriss, Band, Cursor, Sticker
  fonts/              Archivo, Space Mono, Permanent Marker (woff2, OFL, lokal)
  favicon.svg, favicon-32.png, apple-touch-icon.png   Spieß-I der Wortmarke
  og-bild.jpg         1200×630, Plakat 1 (263 KB)
  robots.txt          Demo: Disallow: /
  sitemap.xml         mit DOMAIN-Platzhalter
  _headers            Netlify: noindex, CSP (nur 'self'), nosniff, Frame-Schutz, Font-Caching
  screenshots/        Prüf-Screenshots (nicht deployen)
```

### Pflicht-Änderungen gegenüber dem Prototyp (alle umgesetzt)
1. Seitan-Döner: Etikett **FLEISCHLOS** statt VEGAN. „vegan“ steht nirgends auf der Seite.
2. Title mit 57 Zeichen, Meta mit 153 Zeichen, OG und JSON-LD `Restaurant` ohne `aggregateRating`, alles wörtlich aus 04-seo.md. `alternateName: Diyar Bistro`, „früher Diyar Bistro“ steht sichtbar im Footer.
3. Status-Texte laut 04-texte.md: „Jetzt offen · bis 23 Uhr“ / „Noch zu · ab 11 Uhr am Grill“ / „Feierabend · morgen ab 11“, dazu der Stempel „Jetzt offen – noch X Std. Y Min. · bis 23 Uhr*“ / „Gleich geht's los“ / „Feierabend“. Berechnet in Europe/Berlin, jede Minute neu.
4. Buttons mit Verben: „Jetzt anrufen“ (`tel:+493814582854`), „Route planen“ (Google-Maps-Suchlink zur Adresse), „Liefern lassen (Uber Eats)“ (Link aus der Recherche).
5. Navigation im Klartext: Speisekarte / Öffnungszeiten / Kontakt. Die Konzert-Metapher bleibt in den großen Abschnittstiteln.
6. `impressum.html` und `datenschutz.html` als eigene Seiten. Der Inhaber Bahri Oktan steht dort, weil er belegt ist (Creditreform, Nordkurier, meinestadt), mit dem Zusatz `[PRÜFEN]`. Alles Fehlende ist als `[FEHLT]` markiert.
7. Die Speisekarte ist echter HTML-Text (`<ol>`): 9 Gerichte mit Uber-Eats-Preisen und Quelle, Döner im Laden 7 € laut Nordkurier. Unbestätigte Angaben (Zeiten, Telefon, 7 Tage, Abholung, Sitzplätze, Gerichtsbeschreibungen) sind gelb als `[PRÜFEN]` markiert.
8. `noindex` per Meta und per `X-Robots-Tag`, `robots.txt` mit `Disallow: /`.

### Umgesetzte Effekte
- **Signature „Plakat-Abriss“** (1:1 aus dem Prototyp, gleiche Risslinien mit Seed 29 und gleiche Flugrichtungen): Die Plakatwand ist gepinnt, vier Plakate werden beim Scrollen abgerissen, Fetzen, Papierfaser und Versatzschatten bleiben hängen. Animiert wird nur `transform`/`opacity`, `clip-path` bleibt statisch. Neu dazugekommen:
  - **Automatisches Verdichten:** Das JS misst, ob ein Plakat über den Bildschirm hinausläuft, und verdichtet dann in zwei Stufen (`.eng1`/`.eng2`). Auf dem Handy entfallen dabei die drei Buttons auf Plakat 5, weil Anrufen, Route und Liefern ohnehin in der Aktionsleiste stehen. Passt es trotzdem nicht oder ist der Bildschirm niedriger als 500 px (Handy quer), steht die ruhige Plakatwand untereinander.
  - **Tastatur:** Bekommt ein verdecktes Plakat den Fokus (Nordkurier-Link, Buttons auf Plakat 5), springt die Wand so weit, dass dieses Plakat oben liegt. Abgerissene Plakate sind `inert`, die Fetzen `aria-hidden` + `inert`, und Klone haben keine Überschriften (es gibt also nur eine H1).
  - Plakat 5 beginnt unterhalb des hängenden Fetzens von Plakat 3.
  - Der Zähler „PLAKAT x/5“ steht auf dem Handy senkrecht am rechten Rand und verdeckt so keinen Text.
- **Kleben (Abschnittstitel):** Die Titel werden von oben nach unten aufgedeckt und federn nach. Statt einer `clip-path`-Animation skaliert eine Abdeckung weg, also nur `transform`.
- **Absperrband:** läuft mit der Scrollrichtung, aber nur, solange es sichtbar ist.
- **Glut und Funken** im Grill-SVG pausieren außerhalb des Bildes. Dazu kommen das Eselsohr und der Reißhinweis auf Plakat 1.
- **Siebdruck-Buttons:** Der Riso-Schatten springt bei Hover auf null.
- **Stickerwand** (Kontakt): Antippen klebt einen Sticker mit Slap-Federkurve, höchstens 40.
- **Cursor** nur mit der Maus: Glutpunkt mit Etikett (Scroll = abreißen / Lecker / Kleben / Los). Die Schleife läuft nur, solange sich die Maus bewegt.
- **Live-Status** als Pille im Kopf, als Stempel auf Plakat 5 und als Kicker bei den Öffnungszeiten. Der heutige Tag in der Tagesliste wird orange (`aria-current="date"`).

### Barrierefreiheit und Technik
- **Pause-Knopf** im Kopf (`aria-pressed`): hält Band, Glut, Funken und Eselsohr an. Bei `prefers-reduced-motion` gibt es keinen Pin, keine Reveals und keine Dauerbewegung, der Knopf ist dann ausgeblendet.
- **Mobil-Menü:** `aria-expanded`/`aria-controls`, Fokus springt auf den ersten Link, Fokus-Falle mit Tab und Shift+Tab, Esc schließt und gibt den Fokus an den Knopf zurück, Antippen außerhalb schließt ebenfalls.
- **Sprunglink** „Zur Speisekarte springen“, eine H1, H2 mit sichtbaren Unterzeilen laut SEO, `alt`/`aria-label` für SVG und Wortmarke, Deko `aria-hidden`.
- **Kontrast** (gerechnet): alle Textpaare ≥ 4,5:1, große Schrift ≥ 4:1. „live.“ und der Stempel sind deshalb dunkler (siehe Abweichungen).
- **Tap-Ziele** ≥ 44 px (Playwright-Messung). Die Aktionsleiste ist 52 px hoch.
- **Messungen** (Riesen-Typo, Plakat-Überlauf) laufen erst nach `document.fonts.ready`, mit `ResizeObserver` und Größen-Guard (nichts unter 40 px wird gemessen). Neu aufgebaut wird nur bei echter Größenänderung, nicht wenn die Adressleiste ein- und ausfährt.
- **Keine externen Requests** (geprüft): keine Schriften-CDN, kein Maps-Embed, keine Bibliotheken, keine Cookies, kein Speicher im Browser. Die CSP in `_headers` erlaubt nur `'self'` (kein Inline-Script, kein Inline-Style im HTML).

### Selbst geprüft (Playwright, Chromium)
| Ansicht | Modus | scrollWidth | Konsolenfehler | externe Requests |
|---|---|---|---|---|
| Desktop 1440×900 | Abriss | 1440 ✓ | keine | keine |
| Handy 390×844 | Abriss | 390 ✓ | keine | keine |
| Handy 375×664 | Abriss (verdichtet `eng1`) | 375 ✓ | keine | keine |
| Handy 320×568 | Abriss (verdichtet `eng1`) | 320 ✓ | keine | keine |
| Handy quer 844×390 | ruhige Wand (zu niedrig für Pin) | 844 ✓ | keine | keine |
| 390 + reduced motion | ruhige Wand | 390 ✓ | keine | keine |
| 1440 + reduced motion | ruhige Wand | 1440 ✓ | keine | keine |
| Impressum/Datenschutz 1440/390/320 | – | ✓ | keine | – |
| `file://` (Doppelklick) | Abriss | ✓ | keine | – |

Dazu geprüft: Das Menü öffnet mit Fokus auf „Speisekarte“, Esc schließt und gibt den Fokus an den Menü-Knopf zurück. Tab auf den Nordkurier-Link springt zu Plakat 4, Tab auf die Buttons zu Plakat 5. Title 57 Zeichen, Meta 153 Zeichen, JSON-LD parst.
Screenshots: `website/screenshots/` (`desktop-1440-*`, `handy-390-*`, `handy-375x664-*`, `handy-320x568-*`, `quer-844x390-*`, `ruhig-*-reduced-*`, `*-menu.png`, `*-impressum.png`, `*-datenschutz.png`, `desktop-1440-tastatur-fokus-plakat4.png`).

### Abweichungen vom Design (mit Grund)
- **„live.“ auf Plakat 5** ist in `--glut-dunkel` statt `--glut` gesetzt, der **Stempel** in `#A9340A` statt `--glut-dunkel`. Grund: Glut auf Papier hat nur 2,5:1 Kontrast, die kleine Stempelzeile braucht 4,5:1.
- **Abschnittstitel „kleben“** jetzt mit einer wegskalierenden Abdeckung statt einer `clip-path`-Animation, damit nur `transform`/`opacity` animiert werden. Optisch ist das derselbe Wisch von oben nach unten.
- **Querformat-Handys und sehr niedrige Bildschirme** (< 500 px Höhe) bekommen die ruhige Plakatwand statt des Pins, weil ein Plakat dort nicht in den Bildschirm passt.
- **Plakat 5 auf kleinen Handys:** Die drei Buttons entfallen auf dem Plakat (die Aktionsleiste unten hat dieselben drei). Der Hinweis zu den Zeiten bleibt sichtbar.
- **H1-Unterzeile:** Ich habe die Fassung des Prototyps behalten („Döner & Holzkohlegrill in der KTV – Barnstorfer Weg 29, Rostock.“), wie es 04-seo.md empfiehlt und 04-texte.md als Kurzform ausdrücklich erlaubt. „Seit fast 20 Jahren“ steht im Aufkleber.
- **Setlist-Unterzeile:** Sichtbar „Speisekarte · Döner, Lahmacun, Grill“ (SEO) statt des unsichtbaren `sr`-Zusatzes des Texters, weil SEO keinen versteckten Text will.
- **Datenschutz Punkt 5** ist neutral formuliert („wird diese Seite verlassen“) statt „verlässt du“. 04-texte.md verlangt selbst, die Rechtstexte ohne Anrede zu schreiben. Die Punkte 3 bis 5 sind als technisch geprüfter Stand der Demo ausgefüllt.
- **Aktionsleiste auf dem Handy:** „Jetzt anrufen / Route planen / Liefern lassen“ (Verben laut Auftrag) statt „Anrufen / Route / Liefern“.
- **Pause-Knopf, Mobil-Menü und Impressum/Datenschutz-Seiten** sind neu, weil der Prototyp sie nicht hatte.

## Quellen
- 03-design.md und `material/prototyp-street/index.html` (Look, Effekt, Tokens, Schriften)
- 04-texte.md (alle Texte wörtlich, Abweichungen oben)
- 04-seo.md (Title, Meta, H2-Unterzeilen, JSON-LD, OG, robots/sitemap)
- 01-recherche.md (Preise, Adresse, Telefon, Links, Inhaber)

## Unsicher / Platzhalter
- **DOMAIN** ist noch nicht ersetzt. Solange das so ist, fehlt beim Teilen die Link-Vorschau.
- Öffnungszeiten 11–23 Uhr (Nordkurier) sind die Grundlage für Live-Status, JSON-LD und Tagesliste: `[PRÜFEN]`. Werden sie nicht bestätigt, den JSON-LD-Block `openingHoursSpecification` vor dem Livegang löschen.
- Telefon 0381 4582854 `[PRÜFEN]`. Uber-Eats-Link `potentialAction` nur behalten, solange dort geliefert wird.
- Wortmarke, Farben und Grill-Illustration sind ein Vorschlag (auf der Seite gekennzeichnet). Es gibt keine Fotos, das Bildverzeichnis `bilder/` fehlt deshalb noch. Alt-Texte für die Fotos stehen in 04-texte.md.
- Bewertungen: nur die zwei Siegel mit Quelle und „Stand 12/2026“. Drei Platzhalter für wörtliche Google-Bewertungen. Nichts davon steht im JSON-LD.
- Impressum und Datenschutz sind Gerüste, keine Rechtsberatung.

## Für Kollegen
- **Chef/Vertrieb:** Für den Termin am Handy des Inhabers ist 390 px die Hauptansicht. Auf älteren kleinen iPhones (320×568) läuft der Abriss in verdichteter Form. Im Querformat steht die Plakatwand ruhig, das ist gewollt.
- **Tester:** Bitte zusätzlich in echtem Safari/iOS prüfen (`svh`, `inert`, `overflow: clip`). Ich habe nur Chromium testen können. Ohne `inert`-Support bleiben die Fetzen trotzdem `aria-hidden`.
- **SEO:** Alles aus 04-seo.md ist drin. `canonical` zeigt bis zum Ersetzen auf `https://DOMAIN/`, schadet aber nicht, weil die Demo auf `noindex` steht.
- **Livegang:** `noindex` (Meta in 3 Dateien) und `X-Robots-Tag` in `_headers` entfernen, `robots.txt` nach dem Kommentar darin ersetzen, `lastmod` in der Sitemap aktualisieren, „Demo-Entwurf“-Zeile und den Satz „Echte Stimmen von Google folgen …“ löschen.

## Fix-Runde 1 (nach 06-test.md, 2026-12-21)

### Abgearbeitet
- [x] **K1 – Plakat 4/5 nicht klickbar:** `.pin .poster{pointer-events:none}`, nur das echte Blatt (`.sheet:not(.keep)`) nimmt Klicks an. Beim Nachtest kam ein zweiter Fehler zutage: Der schräg gestellte „Geht hier essen!“-Block lag über dem Nordkurier-Link, deshalb hat `.p4 .wer` jetzt `z-index:2`. Nebenbei behoben: Die Klone der Fetzen haben ihre Überschriften-Styles verloren (`h1` → `div` ohne Klasse). Jetzt bekommen sie die Klasse `.h1`/`.blockquote`, und das CSS greift mit `:is(h1,.h1)`.
- [x] **W1 – Fokus-Falle im Mobil-Menü:** Jedes Tab wird selbst gesteuert und läuft im Kreis: Menüpunkte → „Menü schließen“ → wieder von vorn, in beide Richtungen.
- [x] **W2 – „Datenschutzerklärung“:** `.recht h1{font-size:clamp(40px,12.5vw,150px);overflow-wrap:normal}`. Die Überschrift bricht nur noch am weichen Trennstrich, auf 320, 360 und 375 px jeweils in 2 Zeilen.
- [x] **L1 – Aufkleber verdeckt die Wortmarke (320 px):** Unter 360 px ist der Aufkleber kleiner (84 px) und sitzt oben rechts, die Kicker-Zeile bricht vorher um (max. 66 %).
- [x] **L2 – Reißhinweis:** `white-space:nowrap`, unter 360 px 10,5 px groß.
- [x] **L3 – Status nachts:** Vor 8 Uhr steht im Stempel „Noch zu · heute ab 11 Uhr am Grill“, ab 8 Uhr „Gleich geht's los“.
- [x] **L4 – „noch 0 Std. 1 Min.“:** Steht die Stunde auf 0, fällt sie weg („noch 1 Min.“, „noch 59 Min.“).
- [x] **L5 – Fallback ohne JS:** Der Stempel zeigt „11–23 Uhr* · Zeiten bitte bestätigen“ statt „Heute geöffnet“.
- [x] **L6 – Meta-Description:** „Täglich offen.“ ist gestrichen (jetzt 138 Zeichen). Nach Bestätigung der Zeiten kann es wieder rein.
- [x] **L7 – Liefern lassen:** Neu „Bei Uber Eats kostet der Döner 1 € mehr als im Laden (laut Nordkurier).“ (Abweichung vom Wortlaut in 04-texte.md, auf Wunsch des Testers und des Chefs)
- [x] **L8 – aria-labels:** Jedes Label beginnt jetzt mit dem sichtbaren Text, etwa „Jetzt anrufen & abholen: 0381 4582854“, „Route planen – Barnstorfer W. 29 (Google Maps, öffnet neues Fenster)“, „Liefern lassen – Uber Eats (…)“, „Artikel lesen – Nordkurier (…)“, „Nordkurier – Artikel lesen (…)“.
- [x] **L9 – Aktionsleiste ohne Landmark:** Sie ist jetzt `<nav class="leiste" aria-label="Schnellaktionen">`.
- [x] Ordner `website/_test/` (225 MB) gelöscht.

### Nachtest (Playwright, Chromium; externe Ziele im Test abgefangen, nicht wirklich aufgerufen)
| Ansicht | Nordkurier-Link P4 (echter Klick/Tap) | Route/Liefern P5 (echter Klick/Tap) | Text P1 oben | scrollWidth | Konsole |
|---|---|---|---|---|---|
| Desktop 1440×900 | öffnet nordkurier.de ✓ | öffnet google.com / ubereats.com ✓ | ✓ | ✓ | 0 |
| Tablet 768×1024 | ✓ | ✓ | ✓ | – | 0 |
| Handy 390×844 | ✓ | ✓ | ✓ | ✓ | 0 |
| Handy 375×664 (`eng1`) | ✓ | Buttons ausgeblendet → Aktionsleiste | ✓ | ✓ | 0 |
| Handy 320×568 (`eng1`) | ✓ | Buttons ausgeblendet → Aktionsleiste | ✓ | ✓ | 0 |
| Quer 844×390, reduced 390/1440 | ruhige Wand | – | – | ✓ | 0 |

- **Menü (390):** Tab vorwärts Öffnungszeiten › Kontakt › Jetzt anrufen › Impressum › Datenschutz › Menü schließen › Speisekarte › …, Shift+Tab läuft im Kreis rückwärts. Kein Fokus verlässt das Menü.
- **Status:** 00:30 und 07:59 „Noch zu“ · 08:00 und 10:59 „Gleich geht's los“ · 21:30 „noch 1 Std. 30 Min.“ · 22:01 „noch 59 Min.“ · 22:59 „noch 1 Min.“ · 23:30 „Feierabend“.
- **Weitere Prüfungen:** Datenschutz-H1 hat auf 320/360/375 px je 2 Zeilen, ohne Überbreite. Impressum und Datenschutz ohne Konsolenfehler. Der `file://`-Start ist fehlerfrei. Mit der Tastatur auf Plakat 4/5 springt die Wand weiterhin richtig.
- **Screenshots:** neu aufgenommen in `website/screenshots/` (inkl. `fix1-handy-320x568-plakat1.png`, `fix1-datenschutz-320/360/375.png`).
- **Weiterhin offen:** Safari/iOS ungeprüft. Den Hinweis zum schnellen Scrollen am echten Laptop bitte beim Termin-Check prüfen.

## Fix-Runde 2: Feiertage (2026-12-21)
- [x] **Öffnungslogik kennt jetzt die Feiertage in MV**, nach Jahr berechnet (`js/main.js`, `feiertage()`):
  - feste Tage: Neujahr, Frauentag 8.3., 1.5., 3.10., Reformationstag 31.10., 25./26.12.
  - von Ostern abhängig: Karfreitag, Ostermontag, Himmelfahrt, Pfingstmontag
  - Sonderfälle 24.12. und 31.12.
- **Anzeige an solchen Tagen:** kein „Offen“-Status. Pille „Feiertag · bitte anrufen“ (gelber Punkt), Stempel „Feiertag – {Name} – Zeiten bitte kurz anrufen*“. Am Abend davor steht statt „morgen ab 11“ der Text „morgen {Feiertag} – Zeiten bitte kurz anrufen*“.
- **Vorbereitete Ausnahmen-Liste** `AUSNAHMEN` oben im Status-Block, z. B. `'2026-12-24': [11, 16]` (offen 11–16 Uhr) oder `'2026-12-25': 'zu'`. Bestätigte Tage gehen der Feiertagsregel vor. `[FEHLT: Feiertags-Zeiten vom Inhaber]`
- **Neuer Test-Parameter:** `?datum=2026-12-24&zeit=14:20`.
- **Nachtest:**
  - 21.12. 14:20 „Jetzt offen · noch 8 Std. 40 Min.“ ✓
  - 23.12. 23:30 „Feierabend – morgen Heiligabend – Zeiten bitte kurz anrufen“ ✓
  - 24.12., 25.12., 31.12., 1.1. „Feiertag · bitte anrufen“ ✓
  - 27.12. (Sonntag, kein Feiertag) normal ✓
  - Karfreitag und Ostermontag 2027 (26./29.3.) sowie Frauentag 8.3. ✓
  - Wochentag in der Tagesliste stimmt jeweils.
  - Keine Konsolenfehler, scrollWidth unverändert ok (1440/390/320/reduced). Die Pille passt auf 320 px in den Kopf (33 px hoch).
- Screenshots: `screenshots/feiertag-390-2412-kopf.png`, `feiertag-320-2512-kopf.png`, `feiertag-1440-2512-kopf.png`.
- **Zip für Netlify Drop:** `kunden/diyar-grill-house/diyar-demo-netlify.zip` (571 KB, 23 Dateien, ohne `screenshots/` und `_test/`). `DOMAIN` ist darin noch nicht ersetzt.
