# 08 – 3D-Produkte im Hero: sauberer Ladeablauf

Stand: 25.12.2026 · Bearbeitet von: Creative Developer (Subagent) · Themes: ROT (live, 213546697034) und GOLD (213761950026)

## Ergebnis

Die 3D-Produkte auf der Startseite laden jetzt in drei ruhigen Schritten statt durcheinander:

1. **Sofort ein Standbild:** Die vier Produkte stehen nach etwa 2 s als normale Bilder in ihrer Endposition (Handy, schnelles Netz). Bei Slow 4G erscheinen sie nach 4 bis 9 s; vorher kamen sie erst nach 10 bis 17 s.
2. **Unsichtbare Vorbereitung:** Die 3D-Szene lädt die Texturen, decodiert sie, lädt sie auf die Grafikkarte, übersetzt die Shader (`renderer.compile`) und zeichnet drei unsichtbare Probebilder. Dabei ist nichts davon zu sehen.
3. **Weicher Übergang (550 ms):** Die 3D-Ebene blendet Bild für Bild über das Standbild ein, in derselben Größe, Lage, Farbe und ohne Licht. Erst wenn sie voll deckt, verschwindet das Standbild. Danach kommen Licht und Bewegung über 1,8 s dazu.

Geräte, die nicht flüssig rendern, behalten das Standbild mit einer leichten CSS-Schwebebewegung. Das gilt für den Rest der Sitzung. Bei „Bewegung reduzieren“ steht die Szene still.

**Commits (nichts veröffentlicht):**

- **ROT:** `c664da07` (Umbau), `78a45e71` (Feinschliff)
  - Nur committet, nicht veröffentlicht. Die Vorschau zeigt beim Live-Theme den committeten Stand nicht. Getestet wurde deshalb auf GOLD, dort ist der Code identisch (außer den Farben).
- **GOLD:** `b8e49089` (Umbau), `5cf23f03`, `b48f4001`, `67389e8f`, `204e5027`, `58c62dbd` (Feinschliff)
  - Nicht veröffentlicht.
- **Geänderte Dateien:** `sections/ed24-hero.liquid`, `sections/ed24-showcase.liquid`
  - Horizon/ABI, WEAX und die Nährwert-Snippets sind unberührt.
  - Zwischen den Themes unterscheiden sich nur die bekannten Farbzeilen (per diff geprüft).

### Ursachen (mit Beleg aus der Vorher-Messung, ROT live)

| # | Ursache | Beleg |
|---|---|---|
| 1 | Keine Vorab-Darstellung. Bis three.js und alle Bilder da waren, war der Hero ohne Produkte. | Handy schnell: Szene bereit 3,7 s, Produkte erst 5,2 s. Handy Slow 4G: erste Dose 10,6 s, große Dose 17,2 s (schon beim Scrollen) |
| 2 | Die WebGL-Ebene war sofort sichtbar, bevor die Texturen da waren. | Video: 1,5 s nur Hintergrund-Shader ohne Produkte |
| 3 | Harter Farbsprung, weil der CSS-Verlauf des Hero nicht zum Shader-Startbild passte. | Video zwischen 3,6 und 3,8 s |
| 4 | Einblenden über die Material-Deckkraft: Man sah durch die Dosen hindurch (Geisterdosen). Dazu ein Skalen-Pop von 0,72 auf 1 und einzelnes, gestaffeltes Aufploppen. | Einzelbilder 3,8 bis 5,2 s |
| 5 | Lange Blockaden durch synchrones Decodieren, 2048 einzelne `drawImage` auf einer GPU-Leinwand und Zurücklesen von der Grafikkarte. | 6 bzw. 31 Long Tasks, Spitzen 400 bis 800 ms. Konsole: „GPU stall due to ReadPixels“ |
| 6 | Shader wurden erst beim ersten sichtbaren Bild übersetzt. | Ruckler direkt nach dem Erscheinen (Intro p95 417 ms) |
| 7 | Die Qualität wurde jede Sekunde neu geregelt, dadurch sichtbare Schärfesprünge. | QL springt im Lauf auf 3 |
| 8 | Doppel-Download durch `?ed24gl=1`. Alle Texturen konkurrierten gleichzeitig mit den wichtigen um die Bandbreite. | Netzwerkprotokoll |
| 9 | Die Mausglättung hing von der Bildrate ab, die Drehung von der globalen Uhr: Nach einem Hänger sprangen die Produkte. | Code |

Gefunden und behoben bei der Nachkontrolle:

- **Doppelte Produkte:** Wenn während des Übergangs gescrollt wurde, waren Standbild und 3D gleichzeitig zu sehen.
- **Graue Dosen im Übergang:** Durch Licht und Glanz wirkten die 3D-Dosen grauer als das Foto.
- **Standbild zu früh weg:** Hing der Browser, verschwand das Standbild nach Zeitplan, obwohl die 3D-Ebene noch halb durchsichtig war.
- **FPS-Messung konnte nie anschlagen:** Sie nutzte gedeckelte Bildzeiten (maximal 50 ms).

### Änderungen

**Standbild:**

- Freisteller in 480 px, gleiche Formel für Lage und Größe wie die 3D-Szene, `--ed24-u` in svh.
- Alle Bilder werden gemeinsam nach `img.decode()` aufgedeckt, spätestens nach 2,5 s.
- Im Showcase gibt es pro Kapitel ein `<img>` als Ersatz, wenn kein 3D läuft.
- Die große Dose des Hero wird vom Showcase nachgereicht.

**Ladereihenfolge:**

- Zuerst nur die 5 sichtbaren Produkte, die übrigen 9 Texturen erst nach dem Übergang, im Leerlauf (`requestIdleCallback`) und nacheinander mit Pausen (`scheduler.yield`).
- Kein Cache-Bust mehr: Es ist dieselbe Datei wie beim Standbild, also kein zweiter Download.

**GPU:**

- Texturen gehen beim Laden auf die Grafikkarte (`initTexture`), mit Mipmaps, Anisotropie bis 8x und sRGB.
- Flache Bilder mit vormultiplizierter Transparenz und passender Überblendung, dadurch keine Säume.
- Canvas mit `willReadFrequently`.

**Übergang:**

- Bildgenau gesteuert, pro Bild höchstens 1/30 s Fortschritt. Hängt ein Bild, springt der Übergang nicht.
- Das Standbild verschwindet erst bei voller Deckung.
- Der Übergang startet nicht mitten im Scrollen. Scrollt jemand währenddessen, endet er zügig, und das Standbild geht sofort weg.

**Startpose und Bewegung:**

- **Startpose:** Die 3D-Dosen werden exakt auf Größe und Lage des Fotos gerechnet. Licht und Glanz sind ausgeschaltet, das Etikett leuchtet selbst. So sieht die Dose aus wie das Foto.
- **Bewegung:**
  - Startet erst nach dem FPS-Urteil, mit lokaler Uhr und Delta-Time.
  - Die Maus wirkt nur bei feinem Zeiger und wird zeitbasiert geglättet.
  - Nach einem Tab-Wechsel springt nichts.

**Leistung:**

- Pixelratio gedeckelt (Handy 1x).
- Gerendert wird nur, solange der Bereich im Bild ist.
- Keine Layout-Abfragen im Render-Loop.
- Resize nur bei echter Größenänderung (svh, Adressleiste löst nichts aus).

**FPS-Check:**

- Er misst die echten Bildzeiten in der ersten Sekunde nach dem Übergang.
- Ablauf:
  - Median über 28 ms: eine Qualitätsstufe herunter.
  - Über 50 ms: gleich auf die niedrigste Stufe.
  - Auf der niedrigsten Stufe immer noch über 50 ms: unsichtbarer Wechsel zurück zum Standbild (die Szene steht dann noch in der Fotopose), Merker in `sessionStorage`.
- Später wird die Qualität nur noch bei anhaltendem Ruckeln gesenkt (2,5 s), höchstens alle 3 s.

**Reduced Motion:** Keine Schwebe- und Eingangsbewegung, die 3D-Szene steht.

### Messwerte vorher / nachher

Gemessen mit Playwright, Chromium headless mit Software-WebGL (SwiftShader):

- **Handy:** 390×844, DPR 3
- **Desktop:** 1440×900
- **Slow 4G:** 1,6 Mbit/s, 150 ms Latenz, CPU 4x gedrosselt

„Produkte sichtbar“ bedeutet: das erste vollständige Produktbild im Hero, vorher als 3D, nachher als Standbild. Frame-Zeiten: Intro = erste Sekunden nach dem Erscheinen, Scroll = während des Durchscrollens von Hero, Showcase und Story.

| Lauf | Produkte sichtbar | 3D fertig | Intro p50 / p95 | Scroll p50 / p95 | Long Tasks (Anzahl / Summe) | Artefakte |
|---|---|---|---|---|---|---|
| Handy schnell **vorher** | 5,2 s | 5,2 s | 33 / 417 ms | 17 / 33 ms | 6 / 608 ms | ja: Farbsprung, Geisterdosen, Pop |
| Handy schnell **nachher** | **2,1–2,4 s** | 4,6 s | 33 / 50–83 ms | 17–33 / 33–50 ms | 9–11 / 0,9–1,0 s | nein |
| Handy Slow 4G **vorher** | 10,6 s (große Dose 17,2 s) | 18,3 s | p95 283 ms | 33 / 100 ms | 31 / 6,4 s | ja, dazu Schärfesprünge |
| Handy Slow 4G **nachher** | **4,1 s** (alle 8,8 s) | 15,8 s | 17 / 367 ms | 33 / 67 ms | 38 / 5,6 s | nein |
| Desktop schnell **vorher** | 7,5 s | 7,5 s | 233 / 767 ms | 83 / 100 ms | 20 / 2,1 s | ja |
| Desktop schnell **nachher** | **1,9 s** | Standbild* | – | **17 / 33 ms** | 10 / 1,1 s | nein |
| Desktop Slow 4G **vorher** | 12,1 s (letztes 21 s) | 21 s | – | 100 / 167 ms | 31 / 9,7 s | ja |
| Desktop Slow 4G **nachher** | **4,1 s** (alle 8,3 s) | Standbild* | 17 / 600 ms | **17 / 33 ms** | 29 / 5,6 s | nein |

\* Im Container rendert Chromium WebGL in Software. Bei 1440 px schafft das etwa 10 Bilder/s. Der FPS-Check erkennt das korrekt und schaltet unsichtbar auf das Standbild zurück. Auf echten Rechnern mit Grafikkarte läuft dort die 3D-Szene.

- **Bildstreifen (Handy, Slow 4G, je 8 Bilder bei 2 bis 18 s):**
  - Vorher: `screenshots/3d-ladeablauf-vorher.png` (ROT live)
  - Nachher: `screenshots/3d-ladeablauf-nachher.png` (GOLD-Vorschau, gleicher Code wie ROT)
- **Konsole:** keine Fehler aus dem Theme. Es bleiben nur:
  - Meldungen der Shopify-Vorschauleiste (Icons, bugsnag), weil die Cloud-Umgebung shopifysvc/shop.app sperrt
  - von mir absichtlich blockierte Analytics-Aufrufe
- „Bewegung reduzieren“ geprüft: keine Fehler, keine horizontale Scrollleiste (scrollWidth 390).

## Quellen

- **Messskript:** `/tmp/claude-0/s/705758326057/scratchpad/3d/diag.js` (Playwright recordVideo, CDP-Drosselung, rAF-Bildzeiten, PerformanceObserver longtask, MutationObserver auf Klassen)
- **Rohdaten:** `/tmp/claude-0/s/705758326057/scratchpad/3d/out/*/res.json` und `video.webm`
  - Vorher: `v-*`
  - Nachher: `g-n5-desk-fast`, `g-n6-desk-slow`, `g-n7-mob-*`
  - Der Ordner ist temporär.
- **Grundlage:** `07-speed-bugs.md` (gestriger Umbau: Lazy-Load von three.js, Qualitätsstufen)

## Unsicher / Platzhalter

- **Keine echten Geräte getestet.** Alle Frame-Zeiten stammen aus Software-WebGL im Container und sind deutlich schlechter als auf echten Handys oder Laptops. Aussagekräftig sind die Reihenfolge, die Long Tasks und das Fehlen von Artefakten, nicht die absoluten FPS. Vor dem Veröffentlichen bitte einmal auf einem iPhone und einem Android-Handy anschauen.
- **ROT nicht in der Vorschau sichtbar:** Das Live-Theme zeigt committete, nicht veröffentlichte Änderungen in der Vorschau nicht. Getestet wurde GOLD. Die ROT-Datei wurde aus GOLD erzeugt, nur die Farben zurückgetauscht, und per md5 gegen meine lokale Fassung geprüft.
- **Nach dem Veröffentlichen von ROT kurz prüfen:**
  - Rote Skyline
  - Weißer Schriftzug und Button
  - Rotes Kantenlicht
  - Standbild und Übergang
- **Pose leicht anders:** Die 3D-Dose ist ein echter Zylinder in Perspektive, das Standbild ein Foto. In der Startpose decken sie sich in Größe und Lage. Am Rand kann man beim Übergang wenige Pixel Unterschied sehen (z. B. leicht sichtbare Deckeloberseite), aber kein Springen.
- **Sehr schwache Handys:** Sie laufen weiter mit 3D, solange der Median unter 50 ms liegt (mindestens 20 Bilder/s). Fällt ein Gerät erst später beim Scrollen ab, wird nur die Qualität gesenkt. Es gibt keinen Wechsel zum Standbild mitten im Scrollen, das wäre sichtbarer als ein paar Ruckler.
- **Noch Long Tasks vor dem Übergang:** Etikett abwickeln, three.js parsen, 150 bis 300 ms auf dem Handy. In dieser Zeit steht das Standbild schon, man sieht also nichts. Nur ein Tap genau in diesem Moment reagiert kurz verzögert.

## Für Kollegen

- **Chef:** Beim Veröffentlichen von ROT gehen auch schon vorher committete, noch nicht veröffentlichte Dateien anderer Kollegen mit live: `snippets/ed24-naehrwerte.liquid`, `snippets/ed24-nw-wert.liquid`, `snippets/ed24-product-info.liquid`. Die habe ich nicht angefasst. Bitte bewusst gemeinsam freigeben.
- **Alle, die an `ed24-hero` arbeiten:**
  - Das Standbild (`.ed24-poster`) und die 3D-Szene teilen sich die Tabelle `window.ED24_HL` (Positionen) und die Größenformel. Wer Positionen ändert, ändert sie nur dort.
  - Neue Produkt-Bilder brauchen eng beschnittene Freisteller-PNGs (wie bisher), sonst passt die Deckung nicht.
- **Testen:** Falls erneut gemessen werden soll, `SFPW=<Passwort> node diag.js <label> <themeId> <none|slow4g> <mobile|desktop> 1`. Das Passwort nur als Umgebungsvariable übergeben.
