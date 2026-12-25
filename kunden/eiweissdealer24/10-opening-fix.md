# 10 – Opening der Startseite: ein ruhiger Auftritt statt vieler kleiner Sprünge

Stand: 25.12.2026 · Bearbeitet von: Creative Developer (Subagent) · Themes: ROT (live, 213546697034) und GOLD (213761950026)

## Ergebnis

Die ersten Sekunden der Startseite sind jetzt **ein einziger Auftritt**. Skyline, Schriftzug, Einleitung, Buttons, Scroll-Ring und Produkte blenden gemeinsam in einer weichen Blende ein (0,55 s Deckkraft, 0,6 s leichtes Hochgleiten um 10 px). Vorher sind sie einzeln aufgeploppt. Danach passiert am Seitenanfang nichts Sprunghaftes mehr. Es gibt nur noch ein langsames Schweben und Drehen der Produkte, das über 4 s weich einsetzt.

**Commits (nichts veröffentlicht):**

- **ROT:** `10a6ee0c9c031f2b30b9e4e5cd0dad1e8041df97`
  - Nur committet, wartet auf Veröffentlichung durch den Chef nach Tims Freigabe.
- **GOLD:** `31e1627d17bc5c74915cd948df0e2cbc722b7c0d`
  - Nicht veröffentlicht.
- **Geänderte Dateien:** `sections/ed24-hero.liquid`, `snippets/ed24-fonts.liquid`
  - Horizon/ABI, WEAX und die Nährwert-Snippets sind unberührt.
  - Beide Themes haben denselben Code. Einziger Unterschied ist der Logo-Dateiname im Preload (ROT `eiweissdealer24-logo-original.png`, GOLD `eiweissdealer24-logo-gold.png`), passend zum jeweiligen Header.

### Was vorher unruhig war (Messung ROT live, Video und Einzelbilder alle 50–100 ms)

| # | Unruhe | Beleg (Handy 390×844, wenn nicht anders genannt) |
|---|---|---|
| 1 | Header ohne Logo, das Logo kam 0,2 s später | Schnell: Header bei 1,3 s, Logo bei 1,5 s. Slow 4G: bei 1,5 s nur Menü- und Such-Icon auf schwarzem Hero |
| 2 | Skyline und Schriftzug mit eigenen Animationen, zeitversetzt (1,1 s bzw. 0,9 s, versetzt um 80 ms) | Skyline-Deckkraft 0,24 bei 1,31 s, 1,0 erst bei 2,17 s |
| 3 | Produkte kamen spät und einzeln gestaffelt, halbtransparent | Schnell: 2,9–3,5 s. Slow 4G: erst ab ca. 6 s |
| 4 | Untere Produkte lagen über Einleitungstext und beiden Buttons; am Desktop lag eine Dose über der „24“ | Einzelbilder ab 3,0 s, `opening-vorher.png` |
| 5 | **„Aufwach-Sprung“** nach dem 3D-Wechsel: Dosen wuchsen um ca. 30 %, drehten sich, Licht ging an | Schnell bei ca. 7,4–9 s (Frame-Differenz durchgehend) |
| 6 | Desktop: Schriftzug zuerst in Ersatzschrift (FOUT), dann Wechsel auf Righteous | 0,5 s |
| 7 | Desktop Slow 4G: Layout-Verschiebung im Header (Logo-Spalte 60→56 px) und Textumbruch beim Schriftwechsel | CLS 0,026–0,028 |
| 8 | Cookie-Banner ploppte mitten in den Auftritt, ohne Animation, und deckte die untere Hälfte ab | Slow 4G bei 5,3 s (Banner erzwungen, siehe Unsicher) |

### Was jetzt anders ist

1. **Eine Blende für alles:** Das Inline-Skript im Hero wartet, bis Schrift (Righteous, Barlow 500), Skyline und alle Produkt-Standbilder geladen und decodiert sind. Dann schaltet es alles im selben Bild sichtbar.
   - Bei langsamem Netz kommt die Textgruppe nach 1,2 s, sobald Schrift und Skyline da sind, spätestens nach 3 s. Die Produkte folgen dann als zweite, gemeinsame Gruppe.
   - Sicherheitsnetz: Ohne JS oder bei einem Fehler wird nach 6 s alles sichtbar.
2. **Kein Teil-Aufbau:**
   - `<link rel="expect" href="#ed24-hero-end" blocking="render">` (nur Startseite) lässt den Browser mit dem ersten Bild warten, bis der Hero komplett im HTML steht.
   - Das Logo wird mit denselben Adressen wie im Header vorgeladen (`fetchpriority="high"`), dadurch kein Doppel-Download.
   - Barlow 500 und 600 werden vorgeladen, die Standbilder haben jetzt `fetchpriority="high"` statt `low`.
   - Ergebnis: Header mit Logo und Hero-Hintergrund stehen ab dem ersten Bild.
3. **Produkte nie über Text oder Buttons:**
   - Eine kleine Platzberechnung (`fit()`) misst die echten Flächen von Schriftzug, Skyline, Einleitung (Textzeilen), Buttons, Ortszeile und Scroll-Ring.
   - Dann rückt sie jedes Produkt in die nächste freie Lage oder verkleinert es (bis 40 %).
   - Am Handy bleiben die Streifen neben dem Schriftzug und unter der Einleitung ganz frei.
   - Passt ein Produkt nicht, wird es weggelassen (Standbild und 3D gemeinsam).
   - Geprüft auf 360×800, 375×667, 390×844, 414×896, 768×1024, 1024×768, 1280×720 und 1440×900. Auf 360 und 375 px passen nur die drei oberen Produkte.
4. **Kein Aufwach-Sprung mehr (Entscheidung zum 3D):** Der Wechsel Standbild → 3D war in der Vorher-Messung schon kaum sichtbar. Unruhig war der zeitgesteuerte Sprung danach. Deshalb bleibt die 3D-Szene erhalten (sie wird für das Showcase gebraucht), aber:
   - Am Seitenanfang bleiben die 3D-Produkte exakt in der Standbild-Pose, ohne Licht- oder Größenwechsel. Licht, Größe und Drehung kommen nur noch beim Scrollen.
   - Schweben (verringert auf 0,012) und eine sehr langsame Drehung setzen über 4 s weich ein.
   - Die Überblendung dauert 900 ms statt 550 ms und betrifft nur die Produkt-Ebene.
   - Die bewegte 3D-Farbfläche übernimmt erst beim Scrollen. Am Seitenanfang bleibt der CSS-Verlauf, weil sich Shader und Verlauf in der unteren Hälfte sichtbar unterschieden.
   - Gemessen: Frame-Differenz im Wechselmoment 0,008, also unter der Sichtbarkeitsschwelle.
5. **Cookie-Banner:** Inhalt und Funktion sind unverändert. Das Banner erscheint erst nach dem Auftritt (`ed24-intro-done`) und gleitet in 0,5 s weich von unten ein. Bei „Bewegung reduzieren“ blendet es nur ein. Am Layout verschiebt sich nichts, das Banner liegt weiterhin fest unten.
6. **Bewegung reduzieren:** Ohne Hochgleiten, nur weiche Blende. Getestet: alles sichtbar, keine Fehler.

### Vorher / Nachher (Handy 390×844 mit DPR 3 und Touch, Desktop 1440×900, kalter Cache, Zustimmung erteilt)

„Zustandswechsel“ meint sichtbare Ereignisgruppen im Hero-Bereich während der ersten 10 s (Frame-Differenz > 0,4 % der Fläche, Lücken < 200 ms zusammengefasst, Scroll-Ring ausgenommen, nur bis zum Erscheinen des Banners). Das langsame Drehen ist nicht mitgezählt.

| Fall | Vorher (ROT live) | Nachher ROT (Code wie committet, lokal in die Live-Seite eingespielt) | Nachher GOLD-Vorschau (echter Shopify-Server) |
|---|---|---|---|
| **Handy schnell:** Hero vollständig | Produkte 3,4 s, ruhig erst nach dem Aufwach-Sprung ca. 9 s | **1,2 s** | **1,2–1,4 s** |
| **Handy schnell:** Zustandswechsel | 5 (Header/Logo, Skyline/Schrift, Produkte gestaffelt, 3D-Wechsel, Aufwach-Sprung) | **1** | **1** (danach Cookie-Banner, weich) |
| **Handy schnell:** CLS | 0 | 0 | 0 |
| **Handy Slow 4G:** Hero vollständig | Produkte ca. 6 s, 3D 10,8 s | Text 2,8 s, Produkte 3,3–3,7 s | Text 3,4 s, Produkte 4,3–4,8 s |
| **Handy Slow 4G:** Zustandswechsel | 3–5 (Teil-Header, Skyline-Fade, Produkte einzeln) | **2** (Textgruppe, Produktgruppe) | **2** (+ Banner danach) |
| **Handy Slow 4G:** CLS | 0,0005 | 0,0001 | 0,0001 |
| **Desktop schnell:** CLS / FOUT | 0,0012 / ja | 0,0002 / nein | 0 / nein |
| **Desktop Slow 4G:** CLS | **0,0276** | 0,0003 | 0,0001 |
| **Wiederbesuch (warm), Handy / Desktop:** CLS | 0 / 0,0015 | – | 0 / 0 |
| **360×800, 414×896, 375×667:** CLS | 0 / 0 / 0, Produkte über Text und Buttons | 0, frei | 0 / 0 / 0, frei |
| **Konsole** | nur gesperrte Shopify-Telemetrie | nur gesperrte Telemetrie | nur gesperrte Telemetrie und Vorschau-Leiste |

Horizontale Scrollleiste: keine (scrollWidth = Viewport bei allen Größen).

**Bilder:**

- `screenshots/opening-vorher.png`: Handy schnell und Slow 4G, 10 Bilder in 4 s plus Bild bei 9 s.
- `screenshots/opening-nachher.png`: ROT lokal und GOLD-Vorschau, je schnell und Slow 4G.
- `screenshots/opening-nachher-desktop.png`

## Quellen

- **Messwerkzeug:** Eigene Playwright-Messungen (Chromium), Einzelbilder per CDP-Screencast, Video, PerformanceObserver (layout-shift, LCP), MutationObserver.
- **Netzprofil Slow 4G:** 150 ms Latenz, 1,6 Mbit/s runter, 750 kbit/s hoch, CPU 4× gedrosselt.
- **Vorher:** ROT live, 15 Läufe (Handy/Desktop × schnell/Slow 4G × kalt mit Banner / kalt mit Zustimmung / warm, dazu 360, 414, 375×667).
- **Nachher:** dieselben 15 Läufe auf der GOLD-Vorschau, dazu ROT-Läufe mit dem neuen Code lokal in die Live-Seite eingespielt.
- **Messskripte und Rohdaten:** Scratchpad der Sitzung (nicht im Repo), wird bei Bedarf neu erzeugt.
- **Vorarbeit:** `08-3d-fix.md` (Standbild → unsichtbares Aufwärmen → Überblendung, FPS-Prüfung). Darauf baut diese Änderung auf, die Schritte bleiben gleich.

## Unsicher / Platzhalter

- **ROT nach dem Veröffentlichen nachmessen:** ROT ist nur committet. Die Vorschau des Live-Themes zeigt den committeten Stand nicht. Die ROT-Nachher-Werte stammen deshalb aus dem lokal eingespielten Code (gleiche Änderung an den kompilierten Dateien). Echt vom Server gemessen ist GOLD. Bitte nach dem Veröffentlichen einmal kurz nachmessen.
- **Cookie-Banner:** Das Shopify-Banner erscheint in dieser Cloud-Umgebung automatisch nicht, die Region wird als USA erkannt. Für die Tests wurde es erzwungen, in der GOLD-Vorschau zeigt Shopify es selbst. Ein echter Test aus Deutschland auf dem Handy steht noch aus.
- **Slow 4G:** Der Auftritt hat bewusst zwei Stufen: erst Text, dann Produkte als Gruppe. Kommt ein einzelnes Produktbild noch später, blendet es allein weich nach. Gemessen lagen bis zu 0,5 s zwischen erstem und letztem Produkt. Außerdem kann bei Slow 4G das Logo etwa 0,8 s nach den Header-Icons kommen; das liegt an der Ladezeit des Logos selbst.
- **Grafik:** Gemessen wurde mit Software-Grafik (SwiftShader). Am Desktop fällt die FPS-Prüfung dort teils auf das Standbild zurück. Ein Test auf echten Geräten (iPhone, Android-Mittelklasse) wird empfohlen.
- **Konsole:** Die verbleibenden Fehler (`ERR_TUNNEL_CONNECTION_FAILED`) sind Shopify-Telemetrie-Server, die in dieser Umgebung gesperrt sind (otlp-http-production, monorail-edge, shop.app). Sie kommen nicht vom Theme.

## Für Kollegen

- **Produktlage:** `window.ED24_HL` wird jetzt pro Bildschirm von `fit()` im Inline-Skript des Hero berechnet. Die Grundaufstellung steht in `BASE` (d/m). Wer Produkte im Hero verschieben will, ändert `BASE`. Feste Werte in `ED24_HL` zu schreiben bringt nichts, weil `fit()` sie überschreibt.
- **Neue Klassen auf `<html>`:**
  - `ed24-intro`: Startzustand unsichtbar.
  - `ed24-in`: Blende läuft.
  - `ed24-intro-done`: Auftritt fertig, ab hier darf das Cookie-Banner erscheinen.
  - Wer neue Elemente in den Hero setzt, nimmt sie in die Selektorliste der Auftritts-Blende auf (Stylesheet in `ed24-hero.liquid`, Abschnitt „Auftritt“). Liegt das Element im Weg der Produkte, gehört es auch in `keepouts()`.
- **3D:** `wk` ist im Hero fest 0, das Aufwachen ist entfernt. Bewegung am Seitenanfang kommt nur aus `fl` (4 s weich). Licht, Größe und Drehung kommen über das Scrollen (`hp`/`q`). Die Farbfläche (`wraps[0]`) folgt dem Scrollen (`bgO`).
- **Veröffentlichen von ROT:** Laut `08-3d-fix.md` warten auf ROT auch frühere, noch nicht veröffentlichte Commits anderer Kollegen. Sie gehen beim Veröffentlichen mit raus.
