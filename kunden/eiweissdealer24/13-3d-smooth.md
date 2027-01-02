# 13 – 3D-Produkte im Hero, flüssig auf allen Geräten

Stand: 02.01.2027 · Creative Developer

## Ergebnis

### Kurz
- Die Produkte im Hero drehen, schweben und reagieren wieder in 3D, und zwar **auf Handy, Tablet und Desktop gleich**. Bisher bekamen Touch-Geräte nur Standbilder. Darum sah Tim auf dem Tablet eine andere Variante.
- **three.js ist komplett von der Startseite raus.** Es war mit rund 55 KB Code im Hero-Abschnitt die größte Ruckelquelle. Ersetzt wird es durch ein eigenes WebGL2-Modul: `assets/ed24-hero3d.js`, 11 KB, 5,0 KB gzip.
- **GOLD** (213761950026) ist fertig und committet, nicht veröffentlicht. Commits:
  - `ae5f8e09`: Umbau
  - `d8c5ee68`: Texturen korrekt, früherer Start, Fix für die Vorschauleiste
- **ROT** (213546697034, Live-Theme) ist gleich umgebaut, Commit `8a7157b6`.
  - **Achtung:** Weil ROT das Live-Theme ist, meldet Shopify die Dateien als `awaitingPublish`. Sie sind gespeichert, aber im Shop und in der ROT-Vorschau ist noch das alte three.js zu sehen.
  - Live geht es erst mit `theme_publish`. Das entscheidet Tim, ich habe es nicht ausgelöst.

### So läuft es ab
1. **Sofort da:** Schriftzug, Skyline, Text und Buttons. Die Produkte kommen als normale `<img>` (Poster) mit dem bekannten Auftritt und der CSS-Schwebe-Animation. Der Failsafe `ed24-failsafe` bleibt: Der Text ist nach spätestens 2,5 s sichtbar, auch ohne JS.
2. **3D wird nachgeladen**, wenn das HTML fertig ist und alle Poster stehen. Dann folgen 800 ms Pause und ein Leerlauf-Slot (`requestIdleCallback`). Das Skript liegt nicht im kritischen Pfad, LCP und Text warten nicht darauf.
3. **Aufwärmen unsichtbar:** Shader kompilieren, nicht blockierend mit `KHR_parallel_shader_compile`. Danach wird pro Bild eine Textur hochgeladen, mit einer Pause nach jedem Bild (`scheduler.yield` bzw. `setTimeout`).
4. **Übergabe ohne Sprung:** Der Wechsel passiert nur, wenn seit 120 ms nicht gescrollt wurde und der Hero sichtbar ist. Dann wird die Ruhelage gezeichnet, und im selben Frame werden die Poster ausgeblendet.
   - Die Ruhelage ist pixelgleich zum Foto, inklusive der aktuellen Phase der Schwebe-Animation.
   - Pixelvergleich Standbild ↔ erster 3D-Frame: mittlere Abweichung 1,6/255 (iPhone), 1,7/255 (iPad), 0,6/255 (Desktop). Abweichungen gibt es nur an Kanten und in der Schärfe.
   - Danach blendet die Bewegung in etwa 1 s weich ein.
5. **Bewegung:**
   - leichtes Eigen-Drehen und Schweben
   - Scroll-Schwung: Die Produkte drehen sich mit, wenn man scrollt
   - Parallaxe
   - Wischen über den Hero dreht die Produkte (Touch)
   - leichtes Neigen zur Maus (nur Desktop)
   - Die Drehung ist auf ±57° begrenzt, damit die Rückseite nie sichtbar wird.

### Technik (für Nachbauer)
- **Zeichnen:** Ein Canvas und eine gemeinsame Drehkörper-Geometrie, berechnet aus der Foto-Silhouette (32 Reihen × 16 Segmente). Alle Produkte gehen als 1 Draw-Call (Instancing) raus. Die Bilder liegen in einem Textur-Array.
- **Licht:** Es wirkt nur als Abweichung von der Ruhelage. Darum stimmt die Ruhelage exakt mit dem Foto überein.
- **Auflösung:** höchstens DPR 1,5. Texturen sind 512 px groß, auf Desktop 1024 px bei großen Bildern.
- **Nur rendern, wenn nötig:**
  - IntersectionObserver auf den Hero: Außerhalb des Bildes wird 0-mal pro Frame gerechnet.
  - Bei verstecktem Tab wird pausiert (`visibilitychange`).
- **Scroll und Eingabe:**
  - Der Scroll-Handler merkt sich nur `scrollY`.
  - Alle Listener sind passiv. Pro Frame werden keine Layout-Werte gelesen.
  - Resize ist entprellt (180 ms).
- **Selbstschutz (Watchdog):**
  - Er bildet den Median über 40 Frames.
  - Bei über 21 ms sinkt die Auflösung stufenweise: 1,5 → 1,25 → 1 → 0,75.
  - Geräte, die stabil auf 30 fps gedrosselt sind (z. B. iPhone-Stromsparmodus), werden erkannt und nicht bestraft.
  - Bei über 45 ms auf kleinster Stufe blendet die Bewegung weich aus. Die Poster übernehmen dann ohne Sprung, die CSS-Animation wird auf die passende Phase gesetzt.
  - Für den Rest der Sitzung bleibt es dann beim Standbild (`sessionStorage ed24-3d-off`).
  - Getestet mit künstlicher Last von 45 ms pro Frame: DPR 1,5 → 0,75 nach ca. 3 s, weicher Wechsel zum Standbild nach ca. 6 s, keine Fehler, nach dem Neuladen kein 3D mehr.
- **Standbild statt 3D bei:**
  - „Bewegung reduzieren“ (geprüft: es wird kein 3D geladen)
  - Datensparmodus, 2G
  - fehlendem WebGL2
  - WebGL-Kontextverlust (zurück zum Standbild)
  - `?no3d` in der Adresse (zum Testen)
- **iOS/Safari:** WebGL2 gibt es ab iOS 15. Ohne WebGL2 bleibt das Standbild. Ich habe keinen WebGL1-Zweig gebaut, weil er den Code verdoppelt und nur Geräte von vor 2021 betrifft. Texte fehlen in keinem Fall.
- **Produkte überdecken keine Texte:**
  - Die Positionen kommen 1:1 aus der bestehenden `fit()`-Logik (10-opening-fix).
  - Das Canvas liegt in der Produktebene, unter Schriftzug, Text und Buttons.
- **Die Klassen bleiben:**
  - `ed24-nogl`, `ed24-lite` und `ed24-still` bleiben erhalten.
  - `ed24-lite` regelt nur noch Layout-Vereinfachungen (Showcase als Liste, Coaching ohne Pin, kein Matter.js), nicht mehr das 3D.
  - Neu ist `ed24-3d` auf `<html>`, solange 3D läuft.

### Geänderte Dateien (GOLD und ROT gleich)
- **`sections/ed24-hero.liquid`** (von 1335 auf 431 Zeilen)
  - entfernt: der three.js-Block (`{% javascript %}`), `<ed24-stage>` samt Canvases und Float-Daten, die Stage-CSS und der Drop-Shadow-Filter auf flachen Produkten (wegen der pixelgleichen Übergabe)
  - neu: 3D-Lader, drei CSS-Zeilen
- **`assets/ed24-hero3d.js`** (neu)
- **Nicht angefasst:**
  - die GOLD-Testseiten (`templates/index.test-*.liquid`, `assets/ed24-test-hero3d.js`)
  - Horizon/ABI und `abi-seiute.liquid`
  - alle anderen Abschnitte

### Neue Hero-Bilder (Nachricht vom Chef)
Die Seitenverhältnisse passen automatisch. Die Poster-`<img>` bekommen `height` und `data-ar` aus Liquid (`im.aspect_ratio`), das 3D-Modul liest `naturalWidth/naturalHeight`. Geprüft im gerenderten GOLD-HTML (alle mit `?v=1798848902`):

| Bild | width × height (Attribut) | data-ar | echtes Bild | angezeigt |
|---|---|---|---|---|
| on-gold-standard | 480 × 828 | 0,58 | 0,582 | 0,580 |
| srs-supreme-whey | 480 × 810 | 0,593 | 0,593 | 0,589 |
| weider-protein-80 | 480 × 681 | 0,705 | 0,711 | 0,707 |
| weider-60-bar | 480 × 174 | 2,761 | 2,783 | 2,758 |
| ed24-classic-whey | ohne Attribut | 0,570 | 0,570 | 0,568 |

Die Classic Whey hat kein width/height-Attribut. Für CLS spielt das keine Rolle, weil die Produktebene absolut positioniert ist und unsichtbar bleibt, bis `layout()` gelaufen ist (gemessene CLS 0–0,02).

### Messwerte vorher / nachher (GOLD, Playwright Chromium)

**Achtung:** Im Container rendert WebGL in Software (SwiftShader, CPU). Eine echte Handy-GPU ist um ein Vielfaches schneller. Die 3D-Werte unten sind darum der schlechteste Fall. Der Watchdog hat im Container auf Handy und Tablet die Auflösung auf 0,75 gesenkt, am Desktop auf 1,0. LCP und TBT schwanken zwischen zwei Läufen um ±400 ms.

| Lauf | | LCP ms | TBT ms | Scroll p95 / max ms | Frames > 50 ms beim Scrollen | Long Tasks beim Scrollen (Anzahl / Summe ms) | 3D |
|---|---|---|---|---|---|---|---|
| iPhone 13, Slow 4G, CPU 4× | vorher | 1828 | 575 | 33 / 83 | 9 | 7 / 462 | nein (Standbild) |
| | nachher | 1896–2400 | 815–975 | 50–67 / 117 | 13–14 | 9–12 / 828–972 | ja, live |
| iPhone 13, Slow 4G, CPU 6× | vorher | 2228 | 929 | 50 / 117 | 11 | 9 / 744 | nein |
| | nachher | 2348–2352 | 1662–1802 | 83 / 167–217 | 19–30 | 12–23 / 1276–1921 | ja, live |
| iPad 768, Fast 4G, CPU 4× | vorher | 936 | 793 | 33 / 100 | 11 | 8 / 529 | nein |
| | nachher | 1208–1876 | 1270–1762 | 83–100 / 167–267 | 23–28 | 13–20 / 1202–1730 | ja, live |
| Tablet 1024 touch, Fast 4G, CPU 4× | vorher | 1164 | 917 | 50 / 117 | 13 | 7 / 492 | nein |
| | nachher | 1612 | 1619 | 83 / 183 | 23 | 15 / 1477 | ja, live |
| Desktop 1440, Fast 4G | vorher (three.js) | 940 | **1328** | **83 / 133** | **43** | **36 / 2389** | three.js |
| | nachher | 1080 | **78** | **33 / 50** | **0** | **0 / 0** | ja, live |

Einordnung:
- **Desktop:** Hier ist der Gewinn eindeutig. TBT sinkt von 1328 auf 78 ms, es gibt keine Long Tasks mehr beim Scrollen, und im Leerlauf laufen 60 fps statt 30 fps. Das Seiten-JS sinkt von 1150 auf 990 KB.
- **Handy und Tablet:** Sie bekommen jetzt 3D, vorher nur ein Standbild. Dafür kosten sie im Software-Rendering etwas. Ein A/B-Test auf dem iPad, je zweimal, zeigt, woher die Kosten kommen:
  - **Long Tasks beim Scrollen kommen nicht vom 3D.** Mit `?no3d`: 19–21 Long Tasks, 1865–1974 ms. Mit 3D: 13–17, 1202–1656 ms. Die kommen von der restlichen Seite (Theme-JS, Bilder decodieren). Siehe „Für Kollegen“.
  - **Das 3D-Rechnen selbst ist billig.** 3D aktiv, aber Canvas ausgeblendet: Leerlauf p95 16,8 ms (60 fps).
  - **Teuer ist im Container nur das Zusammensetzen des Canvas in Software.** Mit sichtbarem Canvas: Leerlauf p50 33 ms. Auf einer echten GPU fällt das praktisch weg.
  - **Der TBT-Anstieg kommt vom 3D-Start.** Shader, Texturen und Silhouette laufen in SwiftShader auf der gedrosselten CPU. Das passiert erst nach LCP und nach dem Auftritt der Produkte (Übergabe im Container nach 6–12 s), also nicht beim ersten Eindruck.
- **Das LCP-Element ist der Schriftzug** (`SPAN.ed24-hero__word`). Das 3D-Skript startet nach LCP und kann ihn nicht verschieben. Die Streuung kommt vom Netz und der CPU-Drosselung im Container. Ein früherer Vorher-Lauf lag bei 1948 ms.
- **Keine horizontale Scrollleiste** (scrollWidth = Breite bei 390/768/1024/1440). **Keine JS-Fehler.** Chromium meldet nur „GPU stall due to ReadPixels“, und zwar nur während Screenshots: ein Messartefakt, das auch bei three.js auftrat.

### Screenshots / Video (GOLD)
Alle Dateien liegen unter `screenshots/`:
- `3d-smooth-390.png`, `3d-smooth-768.png`, `3d-smooth-1024.png`, `3d-smooth-1440.png`: 3D live, 5 Produkte
- `3d-smooth-390-nach-wischen.png`: nach einem Wisch, Produkte gedreht
- `3d-smooth-390.webm`: kurzes Video (Handy: Laden, Übergabe, Wischen, Scrollen)

### Was Tim auf dem echten iPhone/iPad testen sollte
Tim testet die GOLD-Vorschau (`?preview_theme_id=213761950026`), ROT erst nach der Entscheidung zum Veröffentlichen.
1. **Übergabe:** Beim Laden darauf achten, ob die Produkte beim Wechsel Standbild → 3D springen oder blitzen. Es sollte gar nichts zu sehen sein, nur dass sie danach anfangen, sich leicht zu drehen.
2. **Flüssig:** Langsam und schnell scrollen, auch zurück nach oben. Die Produkte drehen mit und sollen nicht ruckeln.
3. **Wischen:** Quer über den Hero wischen, die Produkte drehen sich. Senkrechtes Scrollen muss dabei normal funktionieren.
4. **Wärme und Akku:** 1 Minute auf dem Hero stehen lassen. Das Handy sollte nicht spürbar warm werden. Dann runterscrollen: Das 3D pausiert außerhalb des Bildes.
5. **Stromsparmodus** (iPhone, 30 fps): Das 3D soll weiterlaufen, nur etwas weniger weich.
6. **„Bewegung reduzieren“** (Einstellungen → Bedienungshilfen → Bewegung): Es soll nur das Standbild mit ruhigem Auftritt erscheinen.
7. **iPad hoch und quer drehen:** Die Produkte sollen richtig sitzen und keine Texte überdecken.
8. Wenn etwas komisch ist: mit `?no3d` an der Adresse vergleichen (Standbild) und den Unterschied beschreiben.

## Quellen
- `08-3d-fix.md`, `10-opening-fix.md` (fit()/Keepouts), `11-handy-speed.md`, `12-testseiten.md`, `03-design-3d-schlank.md`
- Prototyp `prototypen/wettbewerb-3d-schlank/` (hero3d.js, die Grundlage des Moduls)
- Messungen: eigene Playwright-Läufe gegen die GOLD-Vorschau. Die Skripte liegen im Arbeitsordner der Sitzung, nicht im Repo.

## Unsicher / Platzhalter
- **Echte Geräte nicht getestet.** Im Container gibt es nur Chromium mit Software-WebGL, kein WebKit und keine echte GPU. iOS Safari muss Tim prüfen (Liste oben).
- **ROT ist nicht live.** Die Dateien sind gespeichert (`awaitingPublish`), werden aber erst mit einer Veröffentlichung sichtbar. Bis dahin zeigt der Live-Shop noch three.js auf dem Desktop und Standbilder auf Touch-Geräten.
- **Kein WebGL1-Zweig:** Geräte ohne WebGL2 (vor iOS 15) sehen das Standbild.
- **Kein Gyro-Neigen und kein Hinweis „Wischen = drehen“.** Das wäre ein neuer Text bzw. braucht auf iOS eine Berechtigungsabfrage.
- Die Tests mit der Shopify-Vorschauleiste zeigten einen Chromium-Fehler: Die obersten ca. 64 px des Canvas blieben unsichtbar, sodass Dosendeckel abgeschnitten waren. Umgangen wird das, indem das Canvas 96 px über den Hero hinausragt. Dieser Teil liegt unter der Kopfzeile und wird abgeschnitten. Ohne Vorschauleiste trat der Fehler nie auf.

## Für Kollegen
- **Abweichung Desktop-Showcase:** Der three.js-Block im Hero trieb auch die 3D-Effekte von „ED24 Produkt-Showcase“ und „ED24 Story“ (WebGL-Hintergrund, `html.ed24-live`). Die fallen jetzt weg. Der Desktop zeigt den Showcase in Creme wie auf dem Handy, nur weiter sticky (das entscheidet `ED24_LITE`). Die `ed24-live`-Regeln im Showcase sind toter Code und können beim nächsten Aufräumen raus. `snippets/ed24-fonts.liquid` definiert noch `ED24_LIBS.three`, ungenutzt. Matter.js wird von `ed24-marken` weiter gebraucht.
- **Nächster Hebel für Handy-Flüssigkeit:** Die Long Tasks beim Scrollen kommen aus dem restlichen Seiten-JS (ca. 990 KB JS gesamt, überwiegend Theme und Shopify-Apps), nicht vom Hero. Das wäre ein eigener Auftrag: JS-Inventur, Apps ohne Nutzen raus, Sektionen unterhalb des Heros verzögert initialisieren.
- **Debug-Hilfen:**
  - `window.__ed3d` zeigt Zustand, DPR, Frames und Übergabezeit.
  - `?no3d` erzwingt das Standbild.
  - `?ed3dhold` hält 3D in der Ruhelage (für Pixelvergleiche).
  - Ein Fallback in einer Sitzung lässt sich mit `sessionStorage.removeItem('ed24-3d-off')` zurücksetzen.
