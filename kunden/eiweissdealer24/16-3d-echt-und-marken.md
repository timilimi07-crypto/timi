# 16 – Echte 3D-Produkte im Hero und stehende Marken

Auftrag: Tims Wunsch „so wie es ganz am Anfang war“: die Produkte im Hero wieder räumlich in 3D. Dazu sollen die fallenden Marken-Pillen (Matter.js) weg und durch eine stehende, kompakte Markenfläche ersetzt werden.

## Ergebnis

### Hero: echte 3D-Produkte (ohne three.js)
- `assets/ed24-hero3d.js` ist neu geschrieben (Version „echt“, ca. 16,9 KB, ca. 7,5 KB gzip). Es ist weiter das eigene WebGL2-Modul, three.js kommt nicht zurück. Quelle: `theme-quellen/ed24-hero3d.src.js`.
- **Dosen** (Classic Whey, ON, SRS): echte Zylinder mit umlaufendem Etikett, sichtbarem Deckel und Boden, Licht, Glanzstreifen und einer Randkante in der Shopfarbe. Sie drehen sich langsam und sind leicht nach vorn gekippt. Die Maus (Desktop) neigt und dreht sie mit, Wischen (Handy) und Scrollen geben ihnen Schwung.
- **Tüte** (Protein 80) und **Riegel** (60 % Bar): gewölbte Kissen mit Vorder- und Rückseite, die leicht hin- und herschwingen.
- **Etikett:** In Shopify gibt es keine alten Etikett-Texturen (Files-Abfrage: nichts gefunden). Deshalb wird das Etikett im Shader aus dem vorhandenen Freisteller-Foto abgewickelt, genau wie im ursprünglichen three.js-Hero. Dabei wird nichts erfunden und kein fremdes Logo hinzugefügt. Form, Deckelhöhe, Deckelfarbe und Radius misst das Modul selbst aus dem Foto. Passt ein Foto nicht zu einer Dosenform, wird das Produkt automatisch als Kissen gezeigt.
- **Alle Schutzmechanismen sind geblieben:**
  - Das Standbild erscheint sofort.
  - Der Aufwärmschritt läuft unsichtbar, die Übergabe an 3D passiert nahtlos (Ruhelage gleich Foto, dann Einblenden in 0,35 s).
  - Es wird nur gerendert, solange der Hero sichtbar ist.
  - Die Auflösung passt sich an (1,5 bis 0,75).
  - Auf langsamen Geräten fällt das Modul sauber aufs Standbild zurück (`ed24-3d-off` in der Sitzung).
  - reduced-motion, `?no3d`, die Klassen `ed24-nogl/ed24-lite/ed24-still`, `ed24-failsafe` und `fit()` bleiben erhalten.
- **Kleine Handys:** `fit()` in `sections/ed24-hero.liquid` darf auf dem Handy die Produkte jetzt etwas kleiner machen (bis ca. 20 %) und weiter verschieben (Mindesthöhe 66 auf 42 px, vertikal ±30 statt ±15 px, Abstand 8 auf 6 px). Ergebnis: Auf **390×664** sind alle 5 Produkte sichtbar, ohne Text zu überdecken. Vorher fehlten Classic Whey und Protein 80. Geprüft auch auf 360×640, 375×667, 390×844, 414×896 und 768×1024, überall alle 5 und keine Überbreite.

### Marken: stehend statt fallend
- `sections/ed24-marken.liquid` ist neu: eine ruhige Fläche mit Marken-Pillen in 4 wechselnden Stilen im Shop-Design. Das dezente Anheben beim Hover gibt es nur mit Maus (`hover:hover` und `pointer:fine`), dazu eine reduced-motion-Regel.
- Handy: ein kompaktes Feld mit etwa drei Reihen, das sich seitlich wischen lässt (Rand blendet weich aus).
- **Matter.js wird gar nicht mehr geladen.** Der Eintrag `matter` ist aus `window.ED24_LIBS` in `snippets/ed24-fonts.liquid` entfernt, es gibt kein `ed24-pit`-Element und kein Skript mehr in der Sektion. Die Datei `ed24-matter-0190.min.js` liegt noch ungenutzt in Shopify Files.
- Die Links (jede Marke führt zu `url_for_vendor`, dazu „Alle 62 Marken von A bis Z“ zu `/pages/hersteller`) und die Überschrift („60+ Marken. Ein Laden.“) bleiben. Der Text verliert nur den Teil „Schnapp dir eine Marke und wirf sie durch die Gegend.“, weil es nichts mehr zu werfen gibt. Der Hinweis „Ziehen & werfen“ ist weg, in der Sektion und in `templates/index.json`.
- **Höhe:** Handy 1142 px auf **570 px**, Desktop 1120 px auf **630 px**. Das ist ungefähr die Hälfte.
- Die Hersteller-Seite nutzt dieselben Klassen und sieht unverändert aus (geprüft bei 1440 px).

### Commits
| Theme | Commit | Stand |
|---|---|---|
| GOLD 213761950026 | `1b95c936` (Hero und Marken), `15386304` (Marken-Handyansicht) | committet, **nicht veröffentlicht** |
| ROT 213546697034 (live) | `db778a9f` mit ROT-Farben (Rot #e30613, rote Pillen mit weißer Schrift) | committet, **wartet auf Veröffentlichung, das entscheidet Tim** |

- Vor dem Commit lag in ROT nichts Wartendes. Jetzt warten genau diese 5 Dateien: `assets/ed24-hero3d.js`, `sections/ed24-hero.liquid`, `sections/ed24-marken.liquid`, `snippets/ed24-fonts.liquid` und `templates/index.json`.
- Das ROT-Modul ist byte-gleich mit GOLD (md5 geprüft). Die Akzentfarbe kommt im Hero aus `data-color`, in ROT also rot.
- ROT ist nicht im Browser geprüft, weil die Vorschau des Live-Themes den veröffentlichten Stand zeigt. Die Änderungen sind auf Dateiebene geprüft (alle Ersetzungen genau 1×).

### Messungen (GOLD-Vorschau, Chromium mit SwiftShader, je 2 Läufe)
„Vorher“ ist dieselbe Seite mit dem alten Modul (`ed24-hero3d.js`, 11 KB, flache Fotos). Verglichen wird also nur das 3D-Modul, die neue Marken-Sektion ist in beiden Läufen enthalten.

| Gerät | LCP vorher → nachher | TBT vorher → nachher | Scroll-Frames p95 / über 50 ms | Ruhe-Frames p50 |
|---|---|---|---|---|
| iPhone 13, Slow 4G, CPU 4× | 2104/1800 → 1876/1632 ms | 839/696 → 958/860 ms | 33/9 → 33–50/9–12 | 16,7 → 16,7 ms (60 fps) |
| iPad 768, Fast 4G, CPU 4× | 1676/1428 → 1396/1428 ms | 1457/985 → 2854/2481 ms | 50/9–12 → 50–67/15–18 | 16,7 → 33,3 ms (30 fps) |
| Desktop 1440, Fast 4G | 876/844 → 820/916 ms | 61/125 → 212/194 ms | 33–50/1–5 → 50/5–6 | 16,7 → 33,3 ms (30 fps) |

- Das LCP ist weiter der Schriftzug und bleibt gleich oder wird etwas besser. Die Produkte stehen als Standbild genauso früh da wie vorher (iPhone ca. 3,4 bis 3,7 s bei Slow 4G). 3D übernimmt erst danach, wenn die Seite ruhig ist.
- **Ehrlich:** Die echte 3D-Szene kostet mehr Rechenzeit als die flachen Fotos. Im Container gibt es keine Grafikkarte: SwiftShader rechnet WebGL auf dem Prozessor, und diese Arbeit zählt hier in TBT und in die Frame-Zeiten. Auf iPad und Desktop fällt der Container deshalb auf 30 fps und DPR 0,75. Auf echten Geräten mit GPU ist die Shader-Arbeit (5 Zeichenaufrufe, ca. 3.600 Dreiecke) sehr klein. Ich erwarte dort keine Verschlechterung, konnte das aber **nicht auf echter Hardware messen**.
- Für schwache Geräte greift der Wächter: erst weniger Auflösung, dann Rückfall aufs Standbild. Das ist im Stresstest geprüft: Bei 45 ms künstlicher Last pro Frame sinkt die DPR nach ca. 4 s auf 0,75, nach ca. 8 s folgt der weiche Rückfall, nach dem Neuladen kommt kein 3D mehr, und es gibt keine Fehler.

### Geprüft
- Keine Überbreite (scrollWidth = Breite) bei 390, 768 und 1440.
- Keine Skriptfehler (`pageerror`). Die Konsole meldet nur blockierte Shopify-Analyse-Hosts (Netz der Cloud-Sitzung).
- Bei reduced-motion und `?no3d` kein Canvas, alle 5 Produkte als Standbild, Klassen `ed24-nogl ed24-lite ed24-still`.
- Es wird keine `matter`- oder `three`-Datei angefragt.

### Screenshots (`screenshots/`)
- `3d-echt-390.png` (390×664)
- `3d-echt-390-hoch.png` (390×844)
- `3d-echt-390-scroll.png`
- `3d-echt-768.png`
- `3d-echt-1440.png`
- `marken-statisch-390.png`
- `marken-statisch-1440.png`
- Video `3d-echt-390.webm` (390×664: Wischen, Scrollen, zurück)

## Quellen
- Ursprünglicher three.js-Hero als Vorbild für das Etikett-Abwickeln (makeTub), Licht und Rotation: `eiweissdealer24-shopify/sections/ed24-hero.liquid` (nur gelesen)
- Bisheriges Modul und Messungen: `13-3d-smooth.md`, Hinweise zu wartenden ROT-Commits: `14-shop-speed-audit.md`
- Shopify Files-Abfrage (keine Etikett-Texturen vorhanden)
- Theme-Dateien von GOLD und ROT

## Unsicher / Platzhalter
- Messwerte stammen aus Software-WebGL im Container, nicht von echten Geräten. Bitte einmal auf einem echten iPhone und iPad in der GOLD-Vorschau ansehen (`?preview_theme_id=213761950026`).
- Das Etikett ist aus dem Foto abgewickelt. Nach einer halben Drehung zeigt eine Dose deshalb das Vorderetikett ein zweites Mal, weil es kein Foto der Rückseite gibt. So war es auch im ursprünglichen Hero. Mit echten Etikett-Dateien (Druckvorlage der Dose) würde es noch echter aussehen, siehe unten.
- ROT ist nur auf Dateiebene geprüft, nicht im Browser (siehe oben).

## Für Kollegen
- **Tim / Chef:** ROT hat jetzt 5 wartende Dateien (Commit `db778a9f`). Wer ROT veröffentlicht, bringt den neuen Hero und die stehenden Marken gleichzeitig live.
- **Optional für mehr Echtheit:** Wenn der Inhaber die flachen Etikett-Druckdateien der Eigenmarken-Dosen hat (Classic Whey), kann das Modul sie statt des Fotos nutzen. Dann sieht auch die Rückseite echt aus. Das ist kein Muss.
- `ed24-matter-0190.min.js` liegt noch ungenutzt in Shopify Files und kann gelöscht werden. Ich habe sie nicht gelöscht, weil das Dateien außerhalb des Themes sind.
- Der alte Stand des Moduls liegt in der Git-Historie von `theme-quellen/ed24-hero3d.src.js` und in den Theme-Versionen vor `1b95c936` und `db778a9f`.
