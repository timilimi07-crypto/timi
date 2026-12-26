# 03 – Design-Wettbewerb: Richtung „Echtes 3D, schlank“

Stand: 26.12.2026 · von: Webdesigner (Wettbewerb, Richtung 3D schlank) · Shopify-Theme wurde **nicht** geändert.

## Ergebnis

### Kurzfassung
Ja, es gibt eine Methode: Die Produkte drehen sich als echte 3D-Körper. Dafür braucht es **kein three.js**, sondern ein eigenes WebGL2-Modul mit **4,8 KB (gzip)**. three.js bringt allein 167 KB mit.

Die Szene ist so klein gebaut, dass pro Bild nur **ein einziger Zeichenbefehl** anfällt. Fast die ganze Bewegung rechnet die Grafikkarte, der Prozessor setzt nur ein paar Zahlen.

Gemessen in iPhone-13-Emulation mit 4- und 6-fach gebremster CPU:
- Leerlauf und schnelles Scrollen: **16,7 ms pro Bild (60 fps)**, p95 16,8 ms
- **0 lange Aufgaben** während Bewegung und Scrollen
- Die Übergabe vom Standbild zu 3D ist **visuell gleich** (Pixelvergleich unten)

Prototyp: `prototypen/wettbewerb-3d-schlank/index.html` mit `hero3d.js`. Lokal starten mit `python3 -m http.server` im Ordner, dann im Browser öffnen. Die Bilder kommen direkt vom Shop-CDN.

### Drei Ideen
1. **Sicher – „Schwebende Dosen“:** Die vorhandenen Hero-Produkte werden zu 3D-Körpern. Sie schwingen langsam um die eigene Achse, und das Licht wandert über das Etikett. Auf dem Desktop folgen sie der Maus.
2. **Mutig – „Drehteller“ (gewählt):** Wie 1, dazu kann man mitmachen:
   - Ein Wisch über den Hero dreht die Dosen an. Sie schwingen nach wie auf einem Drehteller.
   - Beim Scrollen bekommen sie einen Drehimpuls (je Spalte gegenläufig), heben sich mit Parallaxe ab und geben den Blick auf die Kapitel frei.
   - Auf Android neigen sie sich zusätzlich mit dem Handy (Gyro).
3. **Verrückt – „Shaker-Explosion“:** Beim ersten Scroll fliegt der Deckel der Classic-Whey-Dose ab, und Pulver-Partikel wirbeln zum nächsten Abschnitt.
   - Verworfen: Partikel und eine zweite Szene sprengen das Budget.
   - Genau das hat auf dem iPhone schon einmal geruckelt.

**Warum Idee 2:**
- Tim will Bewegung, die man spürt, und es darf nicht ruckeln. Der Drehteller gibt dem Hero etwas zum Anfassen, das ein Fitness-Shop verträgt (laut, verspielt).
- Er kostet technisch fast nichts mehr als Idee 1.
- Er passt zum Laden: Im echten Geschäft nimmt man die Dose aus dem Regal und dreht sie, um das Etikett zu lesen.

### Wie es technisch funktioniert (und warum es nicht ruckelt)
- **Aus einem Foto ein 3D-Körper:**
  - Beim Start liest das Modul aus jedem Freisteller den Umriss Zeile für Zeile aus (32 Zeilen, unter 1 ms).
  - Daraus entsteht ein Drehkörper mit genau dieser Silhouette: Dose rund, Riegel flach, Karton eckig, gesteuert über `data-p` und `data-d`.
  - Das Foto wird von vorn auf den Körper projiziert. In der Ruhepose sieht die 3D-Dose deshalb genau aus wie das Foto.
  - Gedreht wandert das Etikett perspektivisch richtig über die Rundung.
- **Licht als Abweichung:** Licht und Glanz werden nur als *Unterschied zur Ruhepose* berechnet. In Ruhe ist der Faktor exakt 1, also keine Farbverschiebung beim Tausch. Das war früher ein Problem („graue Dosen“, `08-3d-fix.md`).
- **Ein Zeichenbefehl für alles:** Eine gemeinsame Geometrie (1 Buffer), Instancing (`drawArraysInstanced`) und ein Textur-Array (alle Produkte in einer Textur).
- **Bewegung ohne Buffer-Upload:** Pro Bild ändern sich nur Uniforms (Drehung und Versatz je Produkt, 24 Zahlen). Die Physik (Feder, Impuls, Delta-Time) braucht für 3 bis 5 Produkte Mikrosekunden.
- **Kein Scroll-Mitziehen:**
  - Das Canvas sitzt *im* Hero (`position:absolute`), nicht fixiert über der Seite. Der Browser scrollt es selbst mit, deshalb kann nichts hinterherhinken.
  - Das war beim alten Aufbau die Ursache für „leckt rum“: eine fixierte Bühne, die per JavaScript nachgeführt wird.
  - Der Scroll-Listener merkt sich nur `scrollY`. Es gibt keine Layout-Abfrage im Scroll und im Render-Loop.
- **Rendern nur wenn nötig:** Ist der Hero aus dem Bild (IntersectionObserver) oder der Tab im Hintergrund, steht die Schleife komplett. Nach dem Hero kostet die Seite beim Scrollen also gar nichts mehr.
- **Laden erst nach dem ersten Bild:** Text, Buttons und Standbilder stehen sofort als normales HTML. Das 3D-Modul wird erst nach `load` im Leerlauf geladen (`requestIdleCallback`, auf Safari ersatzweise `setTimeout`).
  - Die Textur kommt aus dem schon decodierten `<img>`: **0 Byte zusätzlicher Download**.
  - Der Aufbau ist in kleine Häppchen zerlegt (`scheduler.yield`), die Shader werden im Hintergrund übersetzt (`KHR_parallel_shader_compile`).
- **Übergabe:**
  - Zuerst wird unsichtbar aufgewärmt (Shader, Textur, eine Probezeichnung).
  - Gewartet wird, bis 120 ms nicht gescrollt wurde.
  - Dann zeigt das Canvas die Ruhepose, und im *selben* Bild werden die `<img>` ausgeblendet.
  - Erst danach setzt die Bewegung weich ein (1,6 s), es gibt keinen Sprung.
- **Selbstschutz auf schwachen Geräten:**
  - Das Modul misst den Median der echten Bildzeiten (40 Bilder).
  - Über 24 ms senkt es die Pixeldichte in Stufen: 1,5 → 1,25 → 1 → 0,75. Über 40 ms springt es gleich auf 0,75.
  - Ist es auf 0,75 immer noch über 40 ms, fahren die Dosen weich in die Ruhepose zurück und das Standbild übernimmt unsichtbar.
  - Ein Merker in `sessionStorage` sorgt dafür, dass das 3D in dieser Sitzung nicht erneut startet.
  - Getestet mit simulierter Last (`?stress=30`, `?stress=60`, `?stress=45&fix`): Die Stufen greifen, der Rückfall kommt ohne Sprung.

### Budget (Soll / Ist)
| Punkt | Vorgabe | Prototyp |
|---|---|---|
| Canvas | 1, kein Shader-Hintergrund | 1. Der Hintergrund ist ein CSS-Verlauf. |
| Pixeldichte | Handy max. 1,5, adaptiv runter | 1,5 (Handy) / 2 (Desktop), adaptiv bis 0,75, dann Standbild |
| Meshes / Draw-Calls | ≤ 6 Meshes, gemeinsame Geometrie | 3 (Handy) bzw. 5 (Desktop) Instanzen, 1 Geometrie (2.232 Dreiecke), **1 Draw-Call** |
| Texturen | ≤ 512 px, WebP/KTX2, Mipmaps | 1 Textur-Array mit 512er-Ebenen, WebP vom CDN (`?width=512&height=512`), Mipmaps, LOD-Bias −0,6 |
| Licht | unlit oder billig | eigener Mini-Shader (Lambert und Glanz als Differenz), keine Schatten, kein Postprocessing |
| JS | minimal | `hero3d.js`: 16,2 KB roh, 4,8 KB minifiziert und gzip. Dazu 1,4 KB Inline-Loader. Kein three.js (167 KB gzip). |
| Laden | nach erstem Paint / Idle | nach `load` und im Leerlauf, aufgeteilt in Häppchen |
| Standbild bis Übergabe | pixelgleich | siehe Pixelvergleich |
| Scroll | kein Layout-Read | nur `scrollY` im passiven Listener |
| Bewegung | Delta-Time | ja, gedeckelt auf 50 ms (kein Sprung nach Hängern) |

**Warum nicht KTX2/Basis:** Dafür bräuchte es einen Transcoder (etwa 200 KB WASM). Bei 3 bis 5 kleinen Texturen ist das teurer als der Gewinn. Das WebP ist ohnehin schon fürs Standbild geladen.

**Warum nicht OGL:** OGL ist deutlich kleiner als three.js. Für eine Szene mit einem Draw-Call ist aber auch OGL Ballast, und das eigene Modul hat mit 4,8 KB gzip weniger Code als jede Bibliothek.

### Messwerte
**Aufbau der Messung:**
- Playwright-Chromium mit Software-WebGL (SwiftShader)
- iPhone-13-Emulation: 390×844, DPR 3, Touch, iOS-UA
- CPU per CDP gedrosselt
- Netz: Fast 4G (40 ms / 9 Mbit) und Slow 4G (150 ms / 1,6 Mbit), Cache aus

**Ablauf:**
- **Leerlauf:** 5 s, nachdem das 3D läuft
- **Schnelles Scrollen:** 5 Wischer, 3× runter (bis 4.300 px) und 2× hoch zurück zum Hero, 4.000 bis 6.000 px/s

Frame-Zeiten in ms (rAF-Abstände).

| Lauf | Leerlauf p50 / p95 / max | Scroll p50 / p95 / max | Bilder > 34 ms | Long Tasks in Bewegung / Scroll | Produkte sichtbar (Standbild) | 3D übernimmt |
|---|---|---|---|---|---|---|
| CPU 4×, Fast 4G, **3D** | 16,7 / 16,8 / 16,8 | 16,7 / 16,8 / 33,3 | 0 | 0 / 0 | 0,34 s | 0,79 s |
| CPU 6×, Fast 4G, **3D** | 16,7 / 16,7 / 16,8 | 16,7 / 16,8 / 33,4 | 0 | 0 / 0 | 0,57 s | 1,07 s |
| CPU 4×, Slow 4G, **3D** | 16,7 / 16,8 / 16,8 | 16,7 / 16,7 / 16,8 | 0 | 0 / 0 | 1,30 s | 2,11 s |
| CPU 6×, Slow 4G, **3D** | 16,7 / 16,7 / 33,4 | 16,7 / 16,8 / 16,8 | 0 | 0 / 0 | 1,19 s | 2,17 s |
| CPU 4×, Fast 4G, nur Standbild (`?no3d`) | 16,7 / 16,8 / 16,8 | 16,7 / 16,7 / 16,8 | 0 | 0 / 0 | 0,34 s | – |
| CPU 6×, Fast 4G, nur Standbild | 16,7 / 16,7 / 16,8 | 16,7 / 16,7 / 16,8 | 0 | 0 / 0 | 0,32 s | – |

**Weitere Messwerte:**
- **Long Tasks gesamt (3D):**
  - eine beim Seitenstart (54 bis 82 ms, auch ohne 3D vorhanden)
  - eine beim ersten Auftritt des WebGL-Canvas (89 bis 99 ms, auch bei CPU 1× etwa 85 ms, also eher GPU-Prozess als Skript)
  - Die zweite liegt bewusst *vor* der Übergabe, während noch das Standbild steht. Sichtbar ist dabei nichts, nur ein Tipp genau in diesem Moment würde kurz warten.
- **Aufbau 3D (CPU 4×):**
  - Shader 19 bis 37 ms
  - Textur-Upload 13 bis 37 ms
  - Umriss lesen 11 bis 66 ms
  - Alles in getrennten Häppchen, keine davon ist eine Long Task.
- **Reine Zeichenzeit pro Bild (Software-Renderer, mit erzwungenem Zurücklesen gemessen):**
  - Handy 3 Produkte, DPR 1,5: p50 3,0 ms / p95 4,7 ms
  - DPR 3: 7,1 / 9,9 ms
  - Desktop 1440 px, 5 Produkte: 8,0 / 12,7 ms
  - Zum Vergleich der alte three.js-Hero laut `08-3d-fix.md`: Intro p50 33 ms
- **Erster Inhalt (FCP/LCP) im Prototyp:** 0,2 bis 0,36 s. Nicht mit dem Shop vergleichbar, weil der Prototyp ohne Horizon-Header und Shopify-Skripte läuft.
- **Bilddaten:** 228 KB für die ganze Prototyp-Seite (Hero plus 4 Kapitel), davon Hero-Produkte etwa 125 KB. Dieselben Dateien dienen als Standbild und als Textur.
- **Konsole:** keine Fehler. `scrollWidth` ist 390, also keine Querscrollleiste.

**Pixelvergleich Übergabe** (`screenshots/wettbewerb-3d-schlank-uebergabe-pixelvergleich.png`, oben Standbild, Mitte 3D-Ruhepose, unten Differenz ×4):
- Mittlere Abweichung **2,3 von 255** bei DPR 1,5 und **1,0 von 255** bei DPR 2. Nur 0,4 bis 1,5 % der Pixel weichen sichtbar ab (> 40).
- Die Abweichung steckt nur in Kanten und feiner Schrift, weil die Grafikkarte anders filtert als der Browser. Lage, Größe, Drehung und Farbe decken sich.
- Mit bloßem Auge ist kein Wechsel zu sehen. Bitgleich ist es nicht.

### Ehrliche Einordnung der Messung
- **Software-WebGL:** Im Container läuft WebGL in Software (SwiftShader). Das ist langsamer als jede iPhone-GPU.
- **Die CPU-Drosselung bremst nur den Hauptthread, nicht den GPU-Prozess.** Die Zeichenzeit (3 ms) ist deshalb separat gemessen. Selbst im Software-Renderer bleibt viel Luft bis 16,7 ms.
- **Kein echtes iPhone, kein WebKit getestet.** Offen bleiben:
  - Safari-eigene Kosten beim ersten Canvas-Auftritt
  - ob Safari den Tausch Canvas/`<img>` im selben Bild zeigt (in Chromium ja)
  - das echte Wischgefühl
- **Vor dem Einbau einmal auf Tims iPhone prüfen:** Die Prototyp-Seite lokal oder auf einer Vorschau öffnen. Mit `?stress=30` sieht man dort auch, wie die Selbstregelung greift.

### Abschnitte und Effekte (Startseite)
| Abschnitt | Effekt | Handy |
|---|---|---|
| Hero | **Drehteller-3D (Signature):** Standbild → 3D-Ruhepose → sanftes Schwingen ±20°, wanderndes Glanzlicht. Wischen gibt Drehimpuls mit Nachschwingen (weich begrenzt auf ±57°, damit die gespiegelte Rückseite nie zu sehen ist). Scrollen gibt Impuls und Parallaxe nach oben. Desktop: Maus neigt die Dosen. | 3 Produkte (wie live), DPR 1,5, Wisch-Hinweis „Wischen = drehen“ blendet einmal auf. Gyro nur auf Android, weil iOS eine Erlaubnis-Abfrage verlangt. |
| Kapitel (Showcase) | Vorschlag gegen die weißen Flächen: dunkle Kapitel (#0b0b0c bis #141416) mit einer Glut in der Produktfarbe hinter der Dose (Rot, Orange, Blau, Grün), Dose mit weichem Schlagschatten. Keine Bewegung im Prototyp. Für Bewegung reichen CSS-Einblendungen (siehe Für Kollegen). | gleich, untereinander |
| Story, Marken, Bewertungen | gleiche dunkle Fläche statt Creme oder Weiß (Vorschlag, nicht gebaut) | – |

### Die „weißen Hintergründe“ (Kandidaten auf der Live-Seite)
`screenshots/wettbewerb-3d-schlank-weiss-kandidaten-live.png` (ROT live, 390 px):

| Kandidat | Wo | Vorschlag |
|---|---|---|
| **A: Showcase-Kapitel** | 4 Bildschirme lang: weiße Eigenmarke-Dosen (Creatin, Glutamin fast reinweiß) auf Creme `#efece6` | **Wahrscheinlich das, was Tim meint.** Weiß auf Fast-Weiß wirkt blass, die Dosen gehen unter. Lösung: dunkle Kapitel mit farbiger Glut, im Prototyp gebaut (`screenshots/wettbewerb-3d-schlank-5-dunkle-kapitel.png`). |
| B: Story „Seit 2007 in Rostock“ | Creme-Abschnitt nach den Kapiteln | dunkel wie der Rest oder Rot als Akzent |
| C: „60+ Marken“ | helle Pillen-Karte auf Creme | dunkle Karte, Pillen bleiben rot und schwarz mit hellem Rand |
| D: Google-Bewertungen | weiße Karten | dunkle Karten (#141416) mit weißem Text, Sterne bleiben gelb |

Die Freisteller selbst sind sauber. Vor Dunkel geprüft: kein weißer Kasten, kein heller Saum, die Transparenz stimmt bei allen 9 Hero- und Kapitelbildern.

Die Seite hätte damit ein durchgehendes Bild: Rot oben, dann tiefschwarz mit Farbglut. Ob Tim Creme ganz weg haben will oder nur bei den Kapiteln, bitte bei ihm nachfragen.

### Design-Tokens (aus dem Shop übernommen, nichts erfunden)
- **Farben:**
  - Rot `#e30613`, Hero-Dunkel `#120405`, Tinte `#0b0b0c`, Text `#f5f5f4`, Grau `#9a9aa0`
  - Kapitel-Akzente `#e30613` / `#ff5a00` / `#2b3bff` / `#0d9e63` (aus den Showcase-Kapiteln der Live-Seite)
- **Schriften:** Righteous 400 (Wortmarke, Buttons, Kicker), Barlow 500/700, beide vom Shop-CDN
- **Bewegung:**
  - Aufwachen 1,6 s smoothstep
  - Schwingen: Periode etwa 10 s, ±0,34 rad
  - Feder: Steifigkeit 38, Dämpfung 3,2/s (unterdämpft)
  - Begrenzung: tanh auf 1,0 rad
  - Parallaxe 0,25 bis 0,5 × Scroll

### Reduced Motion
Bei `prefers-reduced-motion` wird kein 3D geladen. Es bleibt das ruhige Standbild, ohne Einblend-Übergang und ohne Hinweis (`screenshots/wettbewerb-3d-schlank-ruhig-reduced-motion.png`).

Dasselbe gilt bei Datensparmodus, 2G/3G und nach einem Rückfall in der Sitzung.

### Screenshots und Video (Handy 390×844, DPR 2)
- `screenshots/wettbewerb-3d-schlank-1-uebergabe.png`: Moment der Übergabe (3D in Ruhepose)
- `screenshots/wettbewerb-3d-schlank-2-schweben.png`: Schwingen nach etwa 4 s
- `screenshots/wettbewerb-3d-schlank-3-gewischt.png`: nach einem Wisch (Dosen gedreht, Licht wandert)
- `screenshots/wettbewerb-3d-schlank-4-scroll.png`: beim Scrollen (Parallaxe)
- `screenshots/wettbewerb-3d-schlank-5-dunkle-kapitel.png`: Vorschlag dunkle Kapitel
- `screenshots/wettbewerb-3d-schlank-desktop.png`: Desktop 1440 px, 5 Produkte, Maus rechts
- `screenshots/wettbewerb-3d-schlank-bildstreifen.png`: 12 Einzelbilder (Schwingen, Wisch, Scroll)
- `screenshots/wettbewerb-3d-schlank-video.mp4`: etwa 12 s Bewegung (Aufnahme aus dem Software-Renderer, Bildrate der Aufnahme niedriger als live)

### Aufwand für den Einbau in Shopify (ROT und GOLD)
Etwa **1 bis 1,5 Arbeitstage**:

1. **`hero3d.js` als `assets/ed24-hero3d.js`** (minifiziert, 4,8 KB gzip). Es ersetzt den Three.js-Teil von `Ed24Stage` im Hero. three.js wird auf der Startseite gar nicht mehr geladen.
2. **`sections/ed24-hero.liquid` anpassen:**
   - Die Standbild-`<img>` bekommen `crossorigin="anonymous"`, `data-3d` sowie `data-p`, `data-d` und `data-par` je Produkt (für die Float-Liste als Block-Einstellung oder Regel: Riegel `p=4 d=0.22`, Karton `p=4 d=0.4`, sonst Dose).
   - Die URL der Standbilder muss **identisch** mit der Textur-URL sein (`?width=512&height=512`). Das spart den zweiten Download und hält die Übergabe pixelgleich. Die bisherige `srcset`-Auswahl für den Hero fällt dafür weg (512er-WebP sind 22 bis 77 KB).
   - Das Canvas liegt `position:absolute` im Hero, ohne den zweiten Hintergrund-Canvas (`ed24-stage__bg` entfällt, der CSS-Verlauf bleibt).
3. **Die bestehende Lite-Weiche umbauen:** Statt „Handy/iOS = kein 3D“ gilt „WebGL2 da, keine reduzierte Bewegung, kein Datensparen, kein Rückfall-Merker = 3D“. Die bestehende `fit()`-Platzberechnung bleibt, das Modul liest die fertige Lage einmal aus.
4. **Das Showcase behält Standbilder.** Die Kapitel-Dosen bewegen sich mit CSS (siehe Für Kollegen). Bewusst keine zweite WebGL-Szene.
5. **Test:**
   - auf Tims iPhone und einem Android-Handy
   - Messlauf wie oben gegen die GOLD-Vorschau
   - danach ROT nach Tims Freigabe

## Quellen
- **Live-Startseite ROT** (https://1m2xbk-0k.myshopify.com, mit Passwort, 26.12.2026): Produktbilder `ed24-float-*.png`, `ed24-classic-*.png`, Logo, Skyline, Schriften und Texte übernommen. Die CDN-Bilder liefern `Access-Control-Allow-Origin: *` und WebP über den Accept-Header.
- **Vorarbeit:** `08-3d-fix.md` (Übergabe, Ursachen des alten Ruckelns), `10-opening-fix.md` (kein Aufwach-Sprung), `11-handy-speed.md` (Lite-Weiche, Messaufbau)
- **Paketgrößen:** three@0.170.0 `three.module.min.js` 691.648 B, gzip 171.384 B; ogl@1.0.11 (npm)
- **Messskripte (temporär):** `/tmp/claude-0/s/705758326057/scratchpad/w3d/` mit `meas.js` (Frame-Zeiten, Long Tasks), `probe.js` (Zeichenzeit), `tm.js` und `tm2.js` (Aufbau-Schritte), `stress.js` (Selbstregelung), `t1.js` und `diff.py` (Pixelvergleich), `shots.js` (Screenshots, Video), `res.jsonl` (Rohdaten)

## Unsicher / Platzhalter
- **Kein echtes iPhone und kein WebKit getestet.** Alle Werte stammen aus Chromium mit Software-WebGL. Die Bauart (1 Draw-Call, kein Buffer-Upload, kein Scroll-Mitziehen) ist auf iPhone-GPUs unkritisch. Bewiesen ist es erst nach einem Test auf Tims Gerät.
- **Grenze der Foto-Methode:** Es gibt nur ein Frontfoto. Deshalb ist die Drehung weich auf ±57° begrenzt. Bei voller Drehung sähe man die gespiegelte Vorderseite. Für volle 360° bräuchte es Fotos von hinten und von der Seite,, oder echte 3D-Modelle. Das ist nur nötig, falls Tim volle Drehungen will.
- **Karton und Riegel:** Weider Protein 80 (Karton) und der Riegel wirken in starker Drehung etwas „gezogen“, weil ihr Foto schon schräg aufgenommen ist. Bei kleinen Winkeln (Schwingen) fällt das nicht auf.
- **Long Task beim ersten Canvas-Auftritt:** etwa 90 ms in Chromium-Software. Auf dem iPhone ist der Wert unbekannt. Sie liegt vor der Übergabe, ist also unsichtbar.
- **„Weiße Hintergründe“:** Dass Tim die Creme-Abschnitte meint, ist meine Deutung (Kandidaten A bis D). Bitte kurz bestätigen lassen.

## Für Kollegen
- **Webentwickler:**
  - Wichtigste Regel: **Canvas im Hero, nicht fixiert über der Seite**, und keine zweite WebGL-Szene im Showcase. Eine fixierte, per JS nachgeführte Bühne hängt auf iOS immer einen Frame hinter dem nativen Scroll. Genau das sieht man als „Nachziehen“.
  - Wer mehr Bewegung im Showcase will: CSS `animation-timeline: view()` (Chrome, Safari 26) mit `@supports`-Weiche. Die Dose hebt sich und dreht 2D leicht beim Einscrollen, ohne JS. Ältere Safaris bekommen das einmalige IntersectionObserver-Einblenden, das schon da ist.
- **Chef:**
  - Der Prototyp nimmt nichts vom Live-Shop weg und schreibt nichts ins Theme.
  - Die Lite-Weiche aus `11-handy-speed.md` (Safari = immer Standbild) widerspricht diesem Vorschlag absichtlich. Mit dem schlanken Modul darf das iPhone wieder 3D bekommen. Der Selbstschutz fängt schwache Geräte ab.
- **Andere Wettbewerbs-Designer:** Die dunklen Kapitel und die Kandidatenliste A bis D gelten unabhängig von der 3D-Richtung und können von allen übernommen werden.
