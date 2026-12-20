# 06 – Speed & Barrierefreiheit: Hotel-Pension Pastow (Demo-Website)
Stand: 2026-12-20 · von: Speed & Barrierefreiheit
Grundlage: 00-briefing, status, 05-website, Code in `website/` (index.html, css/style.css, js/main.js, Rechtsseiten)
Auftrag: nur prüfen, **keinen Code ändern**. Alle Fixes unten sind eine Aufgabenliste für den Webentwickler.

## Ergebnis

### Kurzfazit
Die Seite ist schon sehr schlank und sauber gebaut: 232 KB gesamt, 15 Anfragen, keine Drittanbieter, CLS 0, Lighthouse Performance 98 (Handy) / 100 (Desktop), axe-core findet **0 Verstöße**. Die echten Baustellen sind keine Ladezeit-Probleme, sondern:
1. Der **Hero-Canvas läuft am Handy dauerhaft** und lastet ein schwaches Gerät fast voll aus (Akku, Ruckeln).
2. **Barrierefreiheit:** Der Live-Status liest Screenreadern jede Minute etwas vor, es gibt keinen Pause-Knopf für die Dauer-Animation (WCAG 2.2.2, Stufe A), und der Text im Abschnitt „Das Haus“ hat vor dem Scrollen nur 1,3 : 1 Kontrast.
Alles ist mit kleinen Änderungen lösbar, ohne den Signature-Effekt zu opfern.

### Messwerte vorher (lokal, HTTP-Server, Chromium 1243)
**Lighthouse 13.9.1**

| Wert | Handy (simuliert 4G, 4× CPU-Drossel) | Desktop |
|---|---|---|
| Performance | **98** | **100** |
| Barrierefreiheit | 97 (nur Kontrast „Das Haus“) | 97 |
| Best Practices / SEO | 100 / 100 | 100 / 100 |
| FCP | 1,1 s | 0,3 s |
| **LCP** | **2,4 s** (Grenze „gut“: 2,5 s) | 0,6 s |
| TBT | 60 ms | 0 ms |
| **CLS** | **0,000** | 0,000 |
| Speed Index | 1,1 s | 0,3 s |
| Max. möglicher Input-Delay | 240 ms (ein Long Task beim Start) | – |
| Hauptthread-Arbeit | **2,6 s** (fast alles „Other“ = Canvas/Compositing des Hero) | 0,5 s |

- LCP-Element: der erste Hero-Satz „Die Stadt ist laut.“ (`.phrase .l > span`). Davon 270 ms „Render Delay“, weil `.js .phrase{visibility:hidden}` ihn bis zum ersten JS-Frame versteckt.
- 4 Long Tasks beim Start (240 / 86 / 63 / 58 ms).

**Gewicht (übertragen, unkomprimiert lokal)**

| Teil | Größe | Anteil |
|---|---|---|
| Schriften (8 von 9 Dateien geladen, woff2) | ca. **171 KB** | 74 % |
| style.css | 33 KB | 14 % |
| index.html | 25 KB | 11 % |
| main.js | 19 KB | 8 % |
| Bilder | 0 (nur Favicon 0,3 KB, Platzhalter per CSS) | – |
| **Gesamt** | **232 KB, 15 Anfragen, 0 extern** | |

Geladen werden Cormorant 300, 300 kursiv, 400, 400 kursiv, 500 und Manrope 400/500/600. Cormorant 500 kursiv ist deklariert, wird aber nicht geladen (kostet nichts). `font-display: swap` ist überall gesetzt.

**Hero-Canvas (Playwright, Frame-Zeiten über 120 Frames)**

| Situation | Ø Frame | 95 %-Wert | Frames > 20 ms | Hauptthread-Last in 3 s |
|---|---|---|---|---|
| Desktop, Hero still | 16,7 ms | 16,8 ms | 0 | 0,84 s (28 %) |
| Desktop, Hero beim Scrollen | 16,7 ms | 16,8 ms | 0 | – |
| **Handy 390 px, 4× CPU-Drossel, Hero still** | **19,6 ms** | **33,4 ms** | **21 von 120** | **2,63 s (88 %)** |
| Handy, Hero beim Scrollen | 16,7 ms | 16,8 ms | 0 | – |
| Handy, unterhalb des Heros | – | – | – | 0,24 s (Loop stoppt korrekt) |
| Handy, reduzierte Bewegung | – | – | – | 0,00 s (Loop stoppt korrekt) |

Bedeutung: Solange ein Besucher oben auf dem Hero steht (also genau beim ersten Eindruck), arbeitet ein Mittelklasse-Handy fast ununterbrochen. Die Skriptzeit selbst ist klein (0,16 s), die Last entsteht beim Zeichnen des vollflächigen Canvas und beim Neuberechnen der 12 zitternden Lärmwörter in jedem Frame.

**Barrierefreiheit (axe-core 4.14.1, WCAG 2.0–2.2 A/AA + Best Practice)**
- Startseite Desktop und Handy (nach komplettem Durchscrollen): **0 Verstöße**. Nur „unvollständig“ bei Kontrast im Hero, weil der Canvas dahinter liegt; von Hand nachgemessen: alles ausreichend (siehe Tabelle).
- Formular im Fehlerzustand: 0 Verstöße, Fokus springt auf das erste fehlerhafte Feld.
- Impressum, Datenschutz: 0 Verstöße.
- Tastatur: Reihenfolge logisch (Skip-Link → Marke → Navigation → Hero-Buttons → Inhalte → Formular → Footer), Fokus überall sichtbar, die Navigation kommt beim Fokus zurück, kein Element landet unter der Navigation.
- Umbruch 320 px, 640 px (= 200 % Zoom) und Textabstände nach WCAG 1.4.12: keine horizontale Scrollleiste, kein abgeschnittener Text.

Kontraste nachgemessen (Auswahl):

| Element | Kontrast | Bewertung |
|---|---|---|
| Kleintext `--feldstein-t` auf Kalk (Kicker, Footer, h1-Zusatz, Status) | 5,65 : 1 | AA |
| Formular-Labels auf Papier | 6,16 : 1 | AA |
| Fehlertext #8E2A1B | 7,92 : 1 | AA |
| „FEHLT/PRÜFEN“-Etikett hell / dunkel | 7,11 / 9,52 : 1 | AA |
| Lage (dunkel): Kicker / Kleintext / Ortsnamen | 6,28 / 7,38 / 7,38 : 1 | AA |
| **„Das Haus“-Wörter vor dem Scrollen (Deckkraft .14)** | **1,31 : 1** | **nicht AA** |
| Platzhalter im Formular #8f897e auf Papier | 3,27 : 1 | knapp, s. Fix 10 |
| Fokusrahmen Raps auf dem hellen „Anfragen“-Feld der Handy-Leiste | 1,81 : 1 | unter 3 : 1, s. Fix 7 |

### Priorisierte Fixes (Aufgabenliste Webentwickler)

#### Hoch – vor dem Pitch beim Inhaber
**1. Live-Status nicht jede Minute vorlesen lassen** (WCAG 4.1.3, Nervfaktor für Screenreader)
- `index.html`, `<div class="status fade closed" id="status" aria-live="polite">`: `aria-live="polite"` entfernen.
- Grund: `status()` in `js/main.js` (Abschnitt „Check-in-Live-Status“, `setInterval(status, 30000)`) ändert `#stSub` jede Minute („in 2 Std. 13 Min.“). Ein Live-Bereich liest das jedes Mal vor, egal wo der Nutzer gerade ist. Der Status ist eine Zusatzinfo, keine Meldung.

**2. Pause für die Dauer-Animation** (WCAG 2.2.2 Pausieren, Stufe A)
- Hero-Linien und Lärmwörter bewegen sich am Seitenanfang ohne Ende (die 6-s-Beruhigung senkt die Amplitude nur auf 65 %). Dazu laufen `.status .pulse::after` und `.hint i` endlos.
- `index.html`: in die Navigation (oder als kleiner Textknopf unten links im Hero, neben „Scrollen – und leiser werden“) einen Knopf `<button type="button" id="calm" aria-pressed="false">Bewegung anhalten</button>` einfügen.
- `js/main.js`: Klick setzt `root.classList.toggle('calm')`, speichert in `localStorage`, setzt `RM`-Verhalten (z. B. `const RM = matchMedia(...).matches || root.classList.contains('calm')` → als `let` und bei Klick neu auswerten, `target = 1`, `kick()`).
- `css/style.css`: alle Regeln aus `@media (prefers-reduced-motion:reduce)` zusätzlich für `.calm` gelten lassen (Selektoren doppeln: `.calm .noise, …`).
- Nebeneffekt: Wer pausiert, spart auch Akku (siehe Fix 3).

**3. Hero-Canvas am Handy entlasten** (Akku, Ruckeln; 88 % Hauptthread-Last bei 4× Drossel)
In `js/main.js`, Abschnitt „SIGNATURE“:
- a) **Ruhe-Stopp:** Wenn der Hero ruht (`Math.abs(target - prog) < .001`) und 8 s nichts passiert, Loop beenden (`running = false`, letztes Bild bleibt stehen). Bei `scroll`/`touchstart` wieder `kick()`. Bedingung heute in `frame()`: `const settled = RM && …` → `const settled = (RM || idleLong) && …`.
- b) **Handy auf 30 fps im Ruhezustand:** in `frame()` bei `MOBILE && Math.abs(target - prog) < .001` nur jeden zweiten Frame `draw()` aufrufen.
- c) **Lärmwörter nicht in jedem Frame neu würfeln:** der `noiseEls.forEach(…)`-Block setzt pro Frame zwölf `transform` mit `Math.random()`. Nur jeden 3. Frame setzen und ganz überspringen, wenn `j < .05` oder `o === 0`. Opacity nur schreiben, wenn sich der Wert ändert (wie bei `lastKm`).
- d) `const DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2)` → am Handy `1.25` reicht für 1-px-Linien sichtbar gleich gut und spart ca. 30 % Pixel.
- Ziel nach dem Fix: Handy-Hero still < 30 % Hauptthread-Last, keine Frames > 20 ms. Messung wie oben wiederholen.

**4. Kontrast „Das Haus“ vor dem Scrollen** (WCAG 1.4.3)
- `css/style.css`, Zeile 192: `.words .w{opacity:.14;…}` → `opacity:.5` (= 3,05 : 1, reicht für die Schriftgröße ab 34 px als „großer Text“). Der Effekt „Wörter werden dunkel“ bleibt sichtbar, nur weniger extrem. Wer mehr Spannung will: `.55` (3,5 : 1).
- Zusätzlich robust machen: in `onScroll()` (`js/main.js`) ist der Text erst ganz dunkel, wenn er weit nach oben gescrollt ist; bei großer Schrift/Zoom bleibt das Ende evtl. grau. Formel `p = clamp((vh*.85 - r.top) / (r.height + vh*.35))` → Nenner auf `(r.height * .6 + vh * .25)` verkürzen, damit der Absatz spätestens in der Bildmitte komplett dunkel ist.

#### Mittel – vor Livegang
**5. Per Tab angesprungene Inhalte sofort sichtbar machen**
- Beim Tabben landet der Fokus mehrfach auf Elementen, die noch Deckkraft 0 haben („Frühstück dazubuchen“, „Familienzimmer anfragen“, „Route planen“, Telefon, „Anrufen“). Sie blenden zwar nach 1,2 s ein, aber nur, wenn sie oberhalb der unteren 12 % des Fensters liegen (`rootMargin: '0px 0px -12% 0px'`). Landet der Fokus ganz unten, bleibt das Element unsichtbar.
- `css/style.css` nach Zeile 167 ergänzen:
  `.js .fade:focus-within, .js .rv:focus-within .fade, .js .rv:focus-within .m>span{opacity:1;transform:none;transition-duration:.2s}`

**6. Fokus nicht unter der Handy-Leiste verstecken** (WCAG 2.4.11, neu in 2.2)
- `css/style.css`, Block `@media (max-width:820px)`: `html{scroll-padding-top:76px}` → `html{scroll-padding-top:76px;scroll-padding-bottom:90px}`. Sonst kann ein fokussiertes Feld hinter der festen `.mbar` (68 px) liegen.

**7. Fokusrahmen auf „Anfragen“ in der Handy-Leiste**
- `css/style.css` (Handy-Block): `.mbar a:focus-visible{outline-color:var(--raps);outline-offset:-3px}` – auf dem hellen `.go`-Feld hat Raps nur 1,81 : 1. Ergänzen: `.mbar a.go:focus-visible{outline-color:var(--tinte)}`.

**8. Starker Zoom / niedrige Fenster (400 % Zoom = 320 × 256 px)**
- Bei 320 × 256 belegen Navigation (72 px) und Handy-Leiste (68 px) über die Hälfte der Höhe, und im Hero überlagern sich h1, Lärmwörter und Kilometerzähler.
- `css/style.css` neu: `@media (max-height:500px){ .nav{position:absolute} .mbar{position:static;margin:0 10px 10px} .noise{display:none} .hero{height:100vh} }` und in `js/main.js` bei `innerHeight < 500` den Hero wie bei reduzierter Bewegung direkt im Endbild zeigen (`target = prog = 1`).

**9. LCP sicher unter 2,5 s halten**
- Heute 2,4 s im Handy-Labor, davon 270 ms nur, weil der erste Satz auf JS wartet.
- `css/style.css`, Zeile 113/116: `.js .phrase{visibility:hidden}` und `.js .phrase .l>span{transform:translate3d(0,105%,0)}` für `.ph-a` ausnehmen: `.js .ph-a{visibility:visible}` und `.js .ph-a .l>span{transform:none}` (der erste Satz steht bei Scroll 0 ohnehin voll da, `phrase(pa, -1, 0, …)`).
- Für die Netlify-Fassung (nicht für Doppelklick) zusätzlich die Hero-Schrift vorladen: `<link rel="preload" href="fonts/cormorant-garamond-latin-300-normal.woff2" as="font" type="font/woff2" crossorigin>`. Der Webentwickler hat den Preload wegen `file://` entfernt – das ist richtig für die Demo, für den Livegang wieder einbauen.

**10. Kleinigkeiten Formular und Semantik**
- `css/style.css` Zeile 297: Platzhalterfarbe `#8f897e` → `#6f695f` (ca. 5 : 1). Platzhalter sind nur Hinweise, aber ältere Gäste lesen sie oft als Feldinhalt.
- `js/main.js`, Submit-Handler: `if (bad > 1) sum.focus(…)` direkt gefolgt von `first.focus()` – der Fokus auf die Sammelmeldung ist überflüssig (sie ist schon `role="alert"`). Die Zeile `sum.focus` streichen.
- `index.html`, Abschnitt 02: `<span class="tl" aria-disabled="true">` – `aria-disabled` an einem Element ohne Rolle wird ignoriert. Entfernen; bis der Booking-Link da ist, reicht normaler Text.
- `index.html`, Hero: Die Sätze „Die Stadt ist laut.“ / „Sechs Kilometer Luftlinie weiter …“ sind für Screenreader je nach Scrollstand mal da, mal weg (`visibility`). Besser: beide Sätze `aria-hidden="true"` und einmal fest im Hero ein `<p class="sr">Die Stadt ist laut. Sechs Kilometer Luftlinie weiter: Stille.</p>`.

#### Niedrig – Feinschliff Livegang
**11. Schriften verschlanken** (Schriften = 74 % des Gewichts)
- Cormorant 500 wird nur für die Wortmarke `.mark-word` (Zeile 88) geladen: auf 400 stellen → −23 KB, eine Anfrage weniger. `@font-face` für 500 normal und 500 kursiv (Zeile 12/13) löschen, Dateien aus `fonts/` entfernen.
- Manrope 500 und 600 sind optisch nah beieinander: 500-Stellen auf 600 oder 400 legen → −14 KB. Nur machen, wenn der Designer zustimmt.
- Ergebnis: ca. 134 statt 171 KB Schrift, 6 statt 8 Schriftdateien.

**12. Netlify: Cache & Kompression**
- Neue Datei `website/_headers`:
  ```
  /fonts/*
    Cache-Control: public, max-age=31536000, immutable
  /css/*
    Cache-Control: public, max-age=604800
  /js/*
    Cache-Control: public, max-age=604800
  ```
  Kompression (Brotli) macht Netlify selbst. Lighthouse meldet lokal 166 KB „Cache“-Ersparnis und 16 KB fehlende Kompression – beides nur ein Effekt des lokalen Testservers.
- Minifizieren von CSS/JS spart nur ca. 10 KB → optional, nicht für die Demo.

**13. Wenn die echten Fotos kommen** (dann wird es erst richtig wichtig)
- Format WebP (oder AVIF mit WebP-Fallback), Breite max. 1600 px Desktop / 800 px Handy per `srcset`/`sizes`, Ziel < 200 KB pro Bild.
- Immer `width` und `height` setzen (CLS bleibt 0), `loading="lazy"` und `decoding="async"` für alle Fotos – die Hero-Fläche hat kein Foto, daher braucht kein Bild `fetchpriority="high"`.
- Alt-Texte nach 04-seo Abschnitt 8; dann `aria-hidden="true"` am jeweiligen `figure.ph` entfernen, sonst sind die Bilder für Screenreader unsichtbar.

### Was bereits gut ist (nicht anfassen)
- Keine externen Anfragen, keine Cookies, keine Bibliotheken, Skript mit `defer`, Schriften lokal mit `font-display: swap`.
- Canvas-Loop stoppt außerhalb des Heros und bei reduzierter Bewegung vollständig (gemessen: 0 ms).
- Reduzierte Bewegung und „ohne JavaScript“ zeigen das ruhige Endbild, alle Inhalte sichtbar.
- Genau eine h1, logische h2/h3-Folge, Landmarks (`header`, zwei benannte `nav`, `main`, `footer`), Abschnitte mit `aria-labelledby`, Skip-Link mit Ziel `#haus`.
- Formular: alle Felder mit `<label>`, Fehler am Feld per `aria-describedby` + `aria-invalid`, Danke-Meldung bekommt Fokus, optionale Felder sind gekennzeichnet.
- Klickflächen: Buttons 44–48 px hoch, Textlinks ≥ 37 px (WCAG 2.5.8 verlangt 24 px).
- Externe Links mit Hinweis „öffnet in neuem Tab“ für Screenreader.
- Der eigene Cursor ersetzt den System-Cursor nicht (kein `cursor:none`).

## Quellen
- Lighthouse 13.9.1 (Handy- und Desktop-Preset) gegen `http-server` auf `website/`, Chromium unter `/opt/pw-browsers/chromium-1243`.
- Playwright 1.63: Frame-Zeiten per `requestAnimationFrame`, Hauptthread-Last per CDP `Performance.getMetrics`, 4× CPU-Drossel für das Handy, Tastatur-Durchlauf mit 45 Tabs, Umbruch bei 320 × 640, 640 × 450, 320 × 256, Textabstand-Test nach WCAG 1.4.12, reduzierte Bewegung.
- axe-core 4.14.1 (Tags wcag2a/aa, wcag21a/aa, wcag22aa, best-practice) auf Startseite (Desktop + Handy), Formular-Fehlerzustand, Impressum, Datenschutz.
- Kontraste zusätzlich von Hand nach WCAG-Formel berechnet (halbtransparente Hintergründe gemischt).
- Code: `website/index.html`, `website/css/style.css`, `website/js/main.js`; 05-website.md.
- Messdaten und Skripte liegen nur im Arbeitsordner dieser Sitzung (nicht im Repo).

## Unsicher / Platzhalter
- Alle Werte sind Labor-Messungen auf einem Cloud-Rechner mit Software-Rendering. Ein echtes Handy rendert den Canvas per GPU und dürfte besser abschneiden; die Richtung (Dauerlast am Hero) bleibt. Bitte nach Fix 3 auf einem echten Mittelklasse-Android und iPhone gegenprüfen.
- Keine Messung mit echten Fotos möglich – es gibt noch keine. Nach dem Einbau neu messen (LCP kann sich dann ändern).
- Kein Test mit echtem Screenreader (NVDA/VoiceOver) möglich; die Aussagen zu Live-Bereich und Hero-Sätzen stammen aus Code-Analyse und axe.
- Kein Live-Domain-Test (Netlify-Header, Brotli) – die Domain fehlt noch.

## Für Kollegen
- **Webentwickler:** Fixes 1–4 bitte vor dem Pitch, 5–10 vor Livegang. Bei Fix 2 und 3 bleibt der Signature-Effekt unverändert, er hört nur auf, im Stillstand Strom zu verbrauchen. Nach dem Umbau gern melden, dann messe ich „nachher“.
- **Designer:** Fix 4 ändert die Ausgangsdeckkraft der „Das Haus“-Wörter von 14 % auf 50 % und Fix 11 schlägt vor, Cormorant 500 und Manrope 500 zu streichen – bitte kurz absegnen.
- **Tester:** Zusätzlich zum iPhone-Check aus 05-website bitte einmal mit VoiceOver über den Hero und den Check-in-Status gehen (nach Fix 1 darf dort nichts mehr von selbst vorgelesen werden) und einmal mit Bildschirmlupe/400 % Zoom (Fix 8).
- **Angebot/Vertrieb:** Für den Inhaber verständlich: „Die Seite lädt am Handy in rund 1 Sekunde sichtbar, wiegt weniger als ein einziges Handyfoto (232 KB), kommt ohne Google-Dienste und Cookies aus und erfüllt die gängigen Prüfungen zur Barrierefreiheit.“ Erst **nach** Fix 1–4 von „barrierearm nach WCAG 2.2 AA“ sprechen.
- Neue Punkte für `brauche-vom-kunden.md`: keine.
