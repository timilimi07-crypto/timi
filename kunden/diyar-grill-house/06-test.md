# 06 – Test: Diyar Grill House (Demo-Website)
Stand: 2026-12-21 · von: Tester · Version: `website/` wie in 05-website.md (index.html 21:35)

## Ergebnis: **mit Fehlern** (1 kritisch, 2 wichtig, 9 Kleinigkeiten)

Kurz gesagt: Die Seite sieht auf allen Geräten gut aus. Es gibt keine Konsolenfehler, keinen horizontalen Überlauf und keine externen Requests, und die Texte halten sich an die Recherche. **Ein Fehler ist aber peinlich und muss vor dem Termin weg:** Im Abriss-Modus lassen sich die Links auf den Plakaten 4 und 5 mit Finger oder Maus nicht antippen. Das betrifft die drei großen Buttons „Jetzt anrufen / Route planen / Liefern lassen“ und den Nordkurier-Link. Ein leerer Rahmen von Plakat 1 liegt unsichtbar über allem.

---

## Fehlerliste

### Kritisch

**K1 – Buttons auf Plakat 5 und Nordkurier-Link auf Plakat 4 reagieren nicht auf Tippen oder Klicken**
- **Gerät:** alle Ansichten mit Abriss: Desktop 1440, Tablet 768, Handy 390. Auf 375×664 und 320×568 gilt es nur für den Nordkurier-Link, weil die Buttons dort wegen `eng1` ausgeblendet sind. Bei reduzierter Bewegung und im Querformat tritt der Fehler nicht auf.
- **Nachstellen:** Seite öffnen und bis Plakat 5 („Jeden Tag live.“) scrollen. Dann auf „Route planen ↗“ tippen: Es passiert nichts. Playwright meldet `<article class="poster p1"> intercepts pointer events`, ein echter Touch-Tap öffnet kein Fenster. Mit der Tastatur (Tab + Enter) funktioniert es dagegen.
- **Ursache:** `.pin .poster{position:absolute;inset:0}` mit `.pin .p1{z-index:5}`. Das abgerissene Blatt ist nur `visibility:hidden`, der `<article>`-Rahmen von Plakat 1 (und von 2 bis 4) fängt aber weiter alle Klicks über die ganze Fläche ab.
- **Auf dem Desktop besonders schlimm:** Dort gibt es keine Aktionsleiste unten, und Plakat 5 ist die Haupt-Handlungsfläche. Ein Inhaber, der am Laptop auf „Route planen“ klickt, hält die Seite für kaputt.
- **Screenshot:** `website/_test/kritisch-390-plakat5-buttons-nicht-tippbar.png`
- **Fix-Vorschlag (CSS):**
  ```css
  .pin .poster{pointer-events:none}
  .pin .poster > .sheet:not(.keep){pointer-events:auto}
  ```
  Danach prüfen: Klick auf „Route planen“ bei Plakat 5 öffnet Google Maps, und auf Plakat 1 bis 3 bleibt Text markierbar.

### Wichtig

**W1 – Mobil-Menü: Die Fokus-Falle lässt den Fokus in beide Richtungen heraus**
- **Gerät:** Handy 390 (gilt für alle Breiten < 900 px), mit Tastatur oder Screenreader-Wischgeste.
- **Nachstellen:** Menü öffnen, der Fokus liegt auf „Speisekarte“ (richtig).
  - Vorwärts: Tab bis „Datenschutz“ → „Menü schließen“ → **„Nordkurier ↗“** (Link auf der Seite hinter dem offenen Menü) → „Menü schließen“ → …
  - Rückwärts: Shift+Tab ab „Speisekarte“ → **Wortmarke „DIYAR“** → **„Datenschutz“** → … Das Menü bleibt dabei offen.
- **Ursache:** In `main.js` hat die Liste `f = [menuBtn, ...Links]` eine andere Reihenfolge als das DOM, denn die Nav steht vor dem Menü-Knopf. Vom Knopf (i = 0) geht Tab deshalb ungehindert weiter ins `<main>`. Shift+Tab vom ersten Link (i = 1) geht ins Logo.
- **Screenshot:** `website/_test/menu-390-fokus-leck.png`
- **Fix-Vorschlag:** Bei offenem Menü jedes Tab selbst steuern:
  `e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();`
  Wenn `i === -1` ist, auf `f[0]` springen.

**W2 – Überschrift „Datenschutzerklärung“ bricht auf kleinen Handys mitten im Wort**
- **Gerät:** 320 px („DATENSCH / UTZ- / ERKLÄRUN / G“, 5 Zeilen) und 360 px (4 Zeilen; 360 ist eine sehr häufige Android-Breite). Ab 375 px ist alles in Ordnung.
- **Nachstellen:** `datenschutz.html` auf 360 px öffnen.
- **Ursache:** `.recht h1{font-size:clamp(64px,11vw,150px);overflow-wrap:anywhere}`. Bei 64 px passt „DATENSCHUTZ-“ nicht in die Zeile.
- **Screenshots:** `website/_test/datenschutz-320.png`, `website/_test/datenschutz-360-h1.png` (zum Vergleich ok: `datenschutz-414-h1.png`)
- **Fix-Vorschlag:** `.recht h1{font-size:clamp(40px,12.5vw,150px)}`. Alternativ `overflow-wrap:normal`, dann bricht die Überschrift nur am weichen Trennstrich.

### Kleinigkeiten

| # | Wo / Gerät | Was | Fix-Vorschlag |
|---|---|---|---|
| L1 | Plakat 1, 320×568 | Der gelbe Aufkleber „Seit fast 20 Jahren derselbe Chef“ verdeckt das „YAR“ der Wortmarke etwa zur Hälfte. Auf 390 ist alles in Ordnung. Screenshot: `_test/ruhe-320x568-plakat1.png` | Aufkleber bei `eng1` kleiner machen oder nach oben rechts über die Kicker-Zeile setzen |
| L2 | Plakat 1, 320×568 | Der Hinweis „Scroll = Plakat abreißen ↓“ bricht um, der Pfeil landet allein in der zweiten Zeile (`_test/ruhe-320x568-plakat1.png`) | `white-space:nowrap` und kleinere Schrift unter 360 px |
| L3 | Status zwischen 0 und 11 Uhr | Um 00:30 Uhr steht im Stempel „GLEICH GEHT'S LOS · heute ab 11 Uhr“. Um halb eins nachts wirkt das schief (`_test/zeit-390-0030.png`) | Vor 8 Uhr „Noch zu“ statt „Gleich geht's los“ anzeigen |
| L4 | Status 22:01–22:59 | „noch 0 Std. 1 Min.“ | Die Stunden weglassen, wenn sie 0 sind („noch 1 Min.“) |
| L5 | Plakat 5 ohne JS | Fallback-Text im Stempel ist „Heute geöffnet“. Das ist eine Behauptung ohne Uhrzeit-Prüfung, die Zeiten sind obendrein unbestätigt | Fallback neutral formulieren: „Täglich 11–23 Uhr*“ |
| L6 | Meta-Description (Google-Snippet) | Dort steht „Täglich offen.“, obwohl die Tage noch `[PRÜFEN]` sind | Bis zur Bestätigung streichen oder an die Bestätigung koppeln (siehe Unsicher) |
| L7 | Kontakt, Karte „Liefern lassen“ | „Lieferpreise liegen über den Ladenpreisen.“ ist nur für den Döner belegt (8 € gegen 7 € laut Nordkurier) | „Bei Uber Eats kostet der Döner 1 € mehr als im Laden (laut Nordkurier).“ |
| L8 | Barrierefreiheit (Lighthouse `label-content-name-mismatch`, WCAG 2.5.3) | Bei der Aktionsleiste und bei „Artikel lesen ↗“ beginnt das `aria-label` nicht mit dem sichtbaren Text (sichtbar „Jetzt anrufen & abholen“, Label „Jetzt anrufen und zum Abholen bestellen …“). Wer per Sprachsteuerung „Jetzt anrufen und abholen“ sagt, trifft womöglich nicht | `aria-label` mit dem sichtbaren Wortlaut beginnen lassen: „Jetzt anrufen & abholen: 0381 4582854“. Den Zusatz „(öffnet neues Fenster)“ hinten anhängen |
| L9 | axe, Handy | `.leiste` (Aktionsleiste) liegt außerhalb jeder Landmark (moderate) | `<nav class="leiste" aria-label="Schnellaktionen">` |

### Nur zur Kenntnis (kein Fehler, vor echtem Gerät prüfen)
- **Schnelles Scrollen auf dem Desktop:** Im Headless-Chromium (Software-Rendering, ohne GPU) dauern bei 1440×900 etwa 12 % der Frames länger als 50 ms. Auf 390 läuft es flüssig (p95 16,8 ms). Ohne `mix-blend-mode`-Körnung sinkt der Wert nur leicht, die Ursache ist also hauptsächlich das Software-Rendering. **Bitte einmal am echten Laptop schnell durchscrollen.** Ruckelt es dort, die Körnung (`.sheet::after`, `.abschnitt::before`) ohne `mix-blend-mode` als fertige halbtransparente PNG legen.
- **Mobile Lighthouse:** TBT 410 ms (gemessen mit 4-facher CPU-Drosselung). Ursache ist der Aufbau des Abrisses in `main.js` (Klonen und Messen, ca. 1 s Haupt-Thread). Für eine Demo ist das in Ordnung, Performance 90.
- **Ordner `website/_test/` (225 MB) nicht deployen**, genau wie `website/screenshots/`.

---

## Was geprüft wurde und bestanden hat

**Ansichten** (Chromium/Playwright, je 25 Scroll-Positionen über die ganze Seite):

| Ansicht | Modus | scrollWidth = Breite | Text aus dem Bild | Konsole | Fehlende Dateien | Externe Requests |
|---|---|---|---|---|---|---|
| Desktop 1440×900 | Abriss | ✓ | keiner | 0 | 0 | 0 |
| Tablet 768×1024 | Abriss | ✓ | keiner | 0 | 0 | 0 |
| Handy 390×844 | Abriss | ✓ | keiner | 0 | 0 | 0 |
| Handy 375×664 | Abriss `eng1` | ✓ | keiner | 0 | 0 | 0 |
| Handy 320×568 | Abriss `eng1` | ✓ | keiner | 0 | 0 | 0 |
| Quer 844×390 | ruhige Wand | ✓ | keiner | 0 | 0 | 0 |
| reduced motion 390 / 1440 | ruhige Wand | ✓ | keiner | 0 | 0 | 0 |
| `file://` (Doppelklick) | Abriss | – | – | 0 | – | – |
| Impressum 390/1440, Datenschutz 320 | – | ✓ | – | 0 | – | – |

- **Plakat-Abriss:** Im Ruhezustand ist jedes der 5 Plakate auf 1440/768/390/375/320 vollständig sichtbar. Kein Text wird von Fetzen, Zähler, Kopf oder Leiste verdeckt (Hit-Test pro Textzeile, Screenshots `_test/ruhe-*-plakatN.png`). Zähler 1/5 bis 5/5 stimmt, der Abriss startet beim Scrollen. Wer schnell zur Mitte springt, sieht kurz zwei Plakate übereinander, danach ist alles sauber.
- **Kleben-Reveals:** Alle 4 Abschnittstitel decken sich auf, auch nach einem harten Sprung ans Seitenende und zurück.
- **Reduced motion:** 0 laufende Animationen, kein Pin, Pause-Knopf ausgeblendet, Band steht.
- **Pause-Knopf:** `aria-pressed` wechselt, das Label wechselt zu „Bewegung fortsetzen“. Band, Glut, Funken und Eselsohr stehen (0 laufende Animationen) und laufen nach erneutem Klick wieder.
- **Menü:** Öffnet mit Fokus auf „Speisekarte“. Esc schließt und gibt den Fokus an den Knopf zurück, Tippen außerhalb schließt ebenfalls. Ein Menüpunkt schließt das Menü, und der Abschnittstitel steht unter dem Kopf (H2 bei 136 px, Kopf endet bei 56 px). Einziger Fehler ist die Fokus-Falle (W1).
- **Tastatur Desktop:** 43 Tab-Stopps, alle mit sichtbarem Fokusrahmen (3 px) und im Bild. Beim Fokus auf Plakat 4/5 springt die Wand richtig.
- **Öffnungszeiten-Status** (Browser-Uhr gesetzt, Europe/Berlin): 10:59 → „Noch zu · ab 11 Uhr am Grill“; 11:00 → „Jetzt offen · bis 23 Uhr“; 22:59 → offen, eine Minute später automatisch „Feierabend · morgen ab 11“; 23:00 → Feierabend; Sommerzeit 22:30 → offen. Der heutige Tag wird richtig markiert (Mo/Di/Mi/So geprüft).
- **Links:** `tel:+493814582854` (9×) stimmt mit der Recherche überein (0381 4582854). Route ist der Google-Maps-Suchlink exakt laut Recherche (4×). Uber Eats und Facebook stimmen mit den Recherche-URLs überein, der Nordkurier-Link ist eine der beiden Artikel-URLs. Alle externen Links haben `target=_blank rel=noopener`. `impressum.html`, `datenschutz.html` und `index.html` liefern 200, alle Anker (#start, #setlist, #tourdaten, #backstage, #inhalt) existieren. Externe Seiten habe ich bewusst nicht abgerufen (Netzregel).
- **Sticker-Wand:** Antippen klebt Sticker (4 → 7).
- **Tap-Ziele:** Alle Links und Buttons sind mindestens 44 px hoch. Die Aktionsleiste hat 52 px.
- **Inhalt gegen 01-recherche.md:**
  - Adresse „Barnstorfer Weg 29, 18057 Rostock“ und Telefon überall identisch.
  - Firmenname durchgehend „Diyar Grill House“, „Diyar Bistro“ nur als „früher“ bzw. in der Facebook-URL.
  - Alle 9 Preise entsprechen exakt der Uber-Eats-Tabelle, mit Quelle „Lieferpreise bei Uber Eats, Stand 12/2026“. Der Ladenpreis von 7 € ist mit Nordkurier belegt.
  - Bewertungen 4,6/409 und 4,5/110+ stehen mit Quelle und Stand da, kein `aggregateRating`.
  - K.I.Z. erscheint nur als „Geht hier essen!“ laut Nordkurier, nirgends „bester Döner“ als Zitat.
  - Monchi wird nicht genannt (Freigabe offen).
  - „Seit fast 20 Jahren“ steht mit Quelle da, keine Jahreszahl. Nichts erfunden gefunden.
  - **„vegan“ steht nirgends sichtbar.** Der Wortteil kommt nur in „Li*vegan*g“ in Code-Kommentaren vor. Der Seitan-Döner ist mit „FLEISCHLOS“ ausgezeichnet.
- **Platzhalter:** Alle offenen Stellen sind als `[FEHLT…]` oder `[PRÜFEN…]` gelb markiert (index 22, Impressum 5, Datenschutz 5). Keine unmarkierten Lücken, kein Lorem, kein TODO. `DOMAIN` steht noch 7× in index.html, 4× in sitemap.xml und 1× in robots.txt (bekannt).
- **noindex:** Meta `noindex, nofollow` in allen 3 HTML-Dateien, `X-Robots-Tag` in `_headers`, robots.txt `Disallow: /`. Lighthouse-SEO 66 kommt allein daher (gewollt).
- **Rechtschreibung:** keine Fehler gefunden. Die Anrede ist gemischt (Kontakt- und Stickertexte mit „du“), das ist als Kundenfrage bereits in brauche-vom-kunden.md.

**Speed und Barrierefreiheit (Lighthouse 13, lokal über http-server):**

| | Performance | Barrierefreiheit | Best Practices | SEO | LCP | CLS | Gewicht |
|---|---|---|---|---|---|---|---|
| Mobil | 90 | 100 | 100 | 66 (noindex) | 1,2 s | 0,02 | 314 KB |
| Desktop | 100 | 100 | 100 | 66 (noindex) | 0,3 s | 0,02 | 314 KB |

axe-core (WCAG 2.2 AA + Best Practice) auf Start 390 (auch mit offenem Menü und mit reduced motion), Start 1440, Impressum und Datenschutz: einziger Befund ist L9 (moderate).

## Quellen
- 05-website.md, 04-texte.md, 01-recherche.md, 00-briefing.md, status.md, brauche-vom-kunden.md
- Playwright 1.63 (Chromium 1243), Lighthouse und axe-core (npm, lokal in der Scratchpad-Sitzung), lokaler `http-server` auf Port 8123
- Screenshots: `website/_test/` (Scroll-Serien `<ansicht>-sNN.png`, Ruhezustände `ruhe-*`, Einzelbefunde siehe oben)

## Unsicher / Platzhalter
- **Kein Safari/iOS-Test:** Der Download von Playwright-WebKit ist in dieser Sitzung gesperrt (Proxy 403 auf cdn.playwright.dev). `svh`, `inert` und `overflow:clip` in Safari sind deshalb ungeprüft. Weil der Inhaber vermutlich ein iPhone hat, bitte vor dem Termin einmal auf einem echten iPhone durchscrollen. Achten Sie auf flüssigen Abriss, die Buttons auf Plakat 5 (nach Fix K1) und darauf, dass die Adressleiste keinen Sprung auslöst.
- Die Ruckel-Messung auf dem Desktop ist ohne GPU nur bedingt aussagekräftig (siehe „Nur zur Kenntnis“).
- Ob die externen Ziele (Uber Eats, Facebook, Nordkurier) heute erreichbar sind, ist nicht geprüft. Laut Recherche stand bei Uber Eats einmal „Delivery unavailable“.

## Für Kollegen
- **Webentwickler:** Bitte zuerst K1 beheben (2 Zeilen CSS), dann W1 und W2. Nach dem Fix erneut testen lassen. Ich prüfe dann gezielt das Antippen auf Plakat 4/5 in allen Ansichten, die Menü-Tab-Reihe und die Datenschutz-H1 auf 320/360.
- **Chef/Vertrieb:** Bis K1 behoben ist, die Demo am Handy nicht über die Plakat-5-Buttons vorführen, sondern über die Aktionsleiste unten (die funktioniert). Am Laptop gibt es keinen Ausweg außer dem Fix.
- **Texter/SEO:** L6 und L7 sind kleine Textfragen. „Täglich offen“ in der Meta-Description erst nach Bestätigung der Zeiten stehen lassen.
