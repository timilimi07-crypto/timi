# 03 – Design-Wettbewerb: „Scroll-Kino“ (Startseite unterhalb des Heros)

Stand: 26.12.2026 · Designer (Subagent), Richtung „Scroll-Kino, das auf dem Handy flüssig bleibt“
Prototyp: `prototypen/wettbewerb-scroll-kino/index.html` (statisch, echte Inhalte und Bilder der Live-Startseite, Shopify-Theme nicht angefasst)

## Ergebnis

### Kurzfassung
- **Jeder Abschnitt der Startseite bekommt wieder Bewegung, auch auf dem iPhone.** Die Bewegung läuft fast komplett im Browser-Compositor: CSS `animation-timeline: view()/scroll()` plus `position: sticky`. Es gibt keinen JS-Scroll-Listener, kein JS-Pinning und keine Layout-Abfrage im Scroll.
- **Wow-Moment in der Mitte („Rostock → Bühne“):** Die Classic-Whey-Dose fährt beim Scrollen von unten rechts ins Bild und parkt über der roten Rostock-Skyline („Seit 2007 in Rostock.“). Dann geht das Licht aus, zwei Scheinwerfer schwenken ein, die Dose steht im Spot („Seit 2016 auf der Bühne.“). Gebaut nur mit Sticky und CSS.
- **Keine weißen/cremefarbenen Flächen mehr.** Showcase, Story und Bewertungen werden dunkel, die Marken bekommen eine knallrote Fläche. Die Produktbilder haben schon heute einen dunklen Grund (#151517), der exakt zur Kartenfarbe passt. Dort ist nichts zu tun.
- **Gemessen (Chromium, iPhone-13-Emulation, Fling über die ganze Seite):**
  - CPU 4×: p95 16,8 ms, also durchgehend 60 fps. Keine Long Tasks. Live heute: 33 ms, max. 67–117 ms.
  - CPU 6×: p95 33 ms, max. 67 ms. Live heute: 33–50 ms, max. 133–233 ms, bis 0,6 s Long Tasks.
  - JS des ganzen Entwurfs: **2,5 KB inline**, 0 KB extern, 0 KB beim Scrollen.

### Drei Ideen
1. **Sicher – „Sauberes Einblenden“:** Jeder Abschnitt blendet gestaffelt ein, dazu ein Marken-Laufband und wischbare Angebote. Ruhig und schnell, aber man vergisst es sofort.
2. **Mutig – „Farb-Kapitel“:** Jedes Classic-Produkt bekommt ein eigenes dunkles Kapitel mit Lichtschein in seiner Produktfarbe (Rot, Orange, Blau, Grün). Die Dose steigt beim Scrollen auf, dreht sich gerade und schwebt weiter, eine riesige Umriss-Nummer läuft gegen. Dazu überall scroll-gekoppelte Reveals, Laufbänder, Parallax in den Karten.
3. **Verrückt – „Die Dose fliegt durch die ganze Seite“:** Eine einzige Dose begleitet `position: fixed` den ganzen Scroll, landet im Coaching auf dem Plan, in den Angeboten im Regal und in der Laden-Karte vor der Tür.

**Gewählt: 2 als Grundlage, dazu von 3 der Wow-Moment als ein Kapitel (Story „Rostock → Bühne“).**
Begründung:
- Idee 3 über die ganze Seite würde auf dem Handy dauernd Inhalt verdecken. Eine feste Ebene über allem ist auch das, was auf dem iPhone am ehesten ruckelt.
- Als **ein** abgeschlossenes Sticky-Kapitel erzählt sie genau die Geschichte des Ladens: Laden in Rostock seit 2007 → selbst auf der Bühne seit 2016. Beides sind Fakten von der Live-Seite.
- Die Farb-Kapitel nutzen die Farben, die schon im Showcase stehen. Es wird nichts erfunden, und es passt zu einem Gym-/Supplement-Laden, der laut sein darf.

### Design-Tokens (alle aus der Live-Seite übernommen)
| Token | Wert | Herkunft |
|---|---|---|
| Rot (Marke) | `#e30613`, hell für Text auf Schwarz `#ff4a55` | Live-Theme Rot |
| Schwarz / Tief | `#0a0a0b` / `#0b0b0c` | Live (Ziele, Coaching) |
| Karte | `#151517` (= Hintergrund der Produktfotos 21,21,23), Rand `rgba(255,255,255,.1)` | Live-Produktbilder |
| Kapitelfarben | Whey `#e30613`, Creatin `#ff5a00`, EAA `#2b3bff` (Text `#7d88ff`), Glutamin `#0d9e63` (Text `#25c986`) | Live-Showcase. Die helleren Textwerte habe ich für die Lesbarkeit auf Schwarz ergänzt. |
| Akzent „Bühne“ | `#ffb800` | wie die Bewertungssterne. Vorschlag, alternativ Rot |
| Schriften | Righteous 400 (Überschriften, VERSALIEN), Barlow 400–700 (Text), Ersatzschriften „ED24 … Ersatz“ | lokal wie im Theme (`snippets/ed24-fonts.liquid`) |
| Radien | Karten 16–24 px, Buttons Pille 999 px, Mindesthöhe 48 px | Live |
| Kurve | `cubic-bezier(.2,.75,.2,1)` | neu, für alle Übergänge |

### Abschnitte: Effekt, Technik, Aufwand

„SDA“ steht im Folgenden für CSS Scroll-driven Animations (`animation-timeline`). Unterstützt in Chrome/Edge ab 115 und Safari ab 26. Wo der Browser das nicht kann (Firefox, iOS < 26), greift automatisch der **Fallback**: IntersectionObserver + CSS-Transition, einmaliges Einblenden.

| # | Abschnitt (Live-Section) | Effekt | Technik (nur transform/opacity) | Fallback / ruhig | Aufwand Shopify |
|---|---|---|---|---|---|
| 0 | Fortschrittsbalken oben (`ed24-topbar`) | roter Balken wächst mit dem Scroll | `animation-timeline: scroll(root)`, `scaleX`. Ersetzt das JS mit der gecachten Seitenhöhe. | ohne SDA ausgeblendet (oder altes JS lassen) | 0,5 h |
| 1 | **Showcase** (`ed24-showcase`) | **Farb-Kapitel:** dunkles Kapitel je Produkt, Lichtschein in der Produktfarbe glüht auf und verblasst. Die Dose steigt aus −14° und 72 % auf, steht gerade und schwebt weiter. Die Umriss-Nummer „01–04“ läuft gegen. Überschrift Zeile für Zeile aus der Maske. | `view()` je Element: Dose `translate/rotate/scale`, Schein `opacity/scale` auf einer vorgemalten Verlaufsebene, Nummer `translateX`. Zeilen: `.ln{overflow:clip}` + innerer Span `translateY` | alles steht. Dose und Text blenden einmal ein. | 3 h |
| 2 | **Story = WOW** (`ed24-story`) | **„Rostock → Bühne“** auf 300 svh Scrollweg (siehe Ablauf unten) | `.runway{height:300svh; view-timeline:--story}`, `.stage{position:sticky; top:0; height:100svh}`. Alle Ebenen hängen an `--story`, `animation-range: contain`. | Bühne ist nicht sticky. Rote Fläche, Dose, Skyline, beide Überschriften stehen untereinander (Screenshot 16). | 5 h |
| 2b | Story-Text + Zahlen | Absätze blenden ein, Zahlen zählen hoch (2007 zählt von 1988 hoch, 60+, 120 m², 10 %) | Reveal per SDA. Zähler: IntersectionObserver + 1 s `requestAnimationFrame`, nur `textContent`, nur wenn sichtbar | Zahlen stehen sofort | in 2 enthalten |
| 3 | Coaching (`ed24-coaching`) | Umriss-Laufband „COACHING ·“ oben. Überschrift in 3 Zeilen aus der Maske. Ein roter Strich unter „Wir schreiben dir einen.“ wird beim Scrollen **gezogen**, wie ein Stift, der den Plan schreibt. Karten 01–04 gestaffelt. | Laufband CSS-Animation `translateX(-50%)`, läuft nur, solange es im Bild ist (IO setzt `.run`). Strich: `view()` + `scaleX` | Strich und Karten einmalig, Laufband aus | 1 h |
| 4 | Ziele + Angebote (`ed24-ziele`) | Kacheln gestaffelt. Produktzahlen zählen hoch (49/5/32/151/28). Angebote als **Wisch-Leiste mit Einrasten**; die Karte in der Mitte ist groß, die Ränder sind kleiner und dunkler, gekoppelt an den Finger. | `scroll-snap-type:x mandatory`. Karten `animation-timeline: view(inline)` (`scale/opacity`) | normale Wisch-Leiste | 1,5 h |
| 5 | Eigenmarke (Horizon-Produktliste) | Karten paarweise gestaffelt. Das Produktbild gleitet **in** der Karte (Parallax ±5 %). | `view()` am `img` in `.bild{overflow:clip}` | statisch | 1,5 h (nur CSS, gescoped auf die Section-ID; Horizon-Datei nicht ändern) |
| 6 | **Marken** (`ed24-marken`) | **Rote Fläche statt Creme mit weißem Kasten.** Drei Laufbänder mit Marken-Pillen, abwechselnd in Gegenrichtung. Zusätzlich verschiebt der Scroll jedes Band um ±12 % (es fühlt sich an, als ob man sie anschiebt). „60+“ zählt hoch. | Band: CSS-Zeitanimation am Track, Scroll-Schub per `view()` am Wrapper. Zwei Transforms auf zwei Ebenen, daher kein Konflikt. | reduzierte Bewegung: Bänder stehen und sind seitlich wischbar | 2 h (Desktop darf die Matter.js-Pillen behalten) |
| 7 | Laden (`ed24-laden`) | Athleten-Wisch-Leiste wie 4. Team-Karte und „Komm vorbei“ blenden ein. Öffnungszeiten-Zeilen gestaffelt. Grüner **Live-Punkt pulsiert**, „heute“-Zeile markiert. | Puls: Pseudo-Element `scale/opacity`. Status in `Europe/Berlin` per `Intl.DateTimeFormat`. | Puls aus | 2 h |
| 8 | **Bewertungen** (`ed24-laufschrift`) | **Dunkel statt Creme + weiße Karten.** 5 Sterne ploppen nacheinander auf, Karten in der Wisch-Leiste (wie 4), großes rotes „„“ als Detail. Mail-Laufband bleibt, „Schreib uns / Ruf an“-Sticker. | wie 4, Sterne `view()` `scale/rotate` | statisch | 1,5 h |
| – | Allgemein | Reveal-Baukasten `.rv` / `.mask .ln`, Staffelung `--k` | ein CSS-Block + 2,5 KB JS (Staffelung, Zähler, Laufband-Pause, Live-Status) | – | 2 h |
| | **Summe** | | | | **ca. 20 h** inkl. Test |

### Ablauf des Wow-Moments (Story, 300 svh Scrollweg = 200 svh „contain“)
| Fortschritt | Bild |
|---|---|
| 0–12 % | Schwarz wird Rot. „Wo kommt dein Eiweiss her?“ und der Satz zum 120-m²-Laden stehen. Riesige Umriss-„2007“ läuft von rechts nach links. |
| 2–19 % | „Seit 2007 / in Rostock.“ Zeile für Zeile aus der Maske |
| 0–30 % | Die Dose fährt von unten rechts gedreht (38°, 50 %) ins Bild und dreht sich gerade |
| 0–22 % | Die weiße Rostock-Skyline steigt von unten auf |
| 30–44 % | Die Dose „parkt“ über der Skyline (Screenshot 05) |
| 46–60 % | Rot geht aus, Text und Skyline sinken weg |
| 52–78 % | Zwei Scheinwerfer schwenken von außen ein, Bodenlicht unter der Dose, Umriss-„2016“ läuft |
| 56–69 % | „Seit 2016 / auf der **Bühne.**“ aus der Maske |
| 78–100 % | Die Dose wächst auf 112 % im Spot, die Scheinwerfer wandern leicht weiter (Screenshot 06) |

### Bewegungssprache (für alles gleich)
- **Ein Grundsatz:** Bewegung hängt am Daumen (Scroll), nicht an der Uhr. Was nach oben gescrollt wird, läuft rückwärts. Ausnahmen mit Zeit: Laufbänder, Zähler, Live-Punkt.
- **Einblenden:** von 32 px unten, Deckkraft 0 → 1, über die erste Hälfte des Eintritts ins Bild. Geschwister jeweils um 7 % Scrollweg versetzt (`--k`).
- **Text:** große Überschriften immer zeilenweise aus der Maske (Zeilen um 12 % versetzt), nie Buchstaben einzeln.
- **Wisch-Leisten:** einrasten, Mitte groß, Ränder 88–90 %, Deckkraft 55–60 %.
- **Tippen:** Buttons `scale(.96)` beim Drücken. Hover und Cursor nur am Desktop (bleibt wie im Theme).
- **Details zum zweiten Hinsehen:** Umriss-Nummern hinter den Dosen, der „schreibende“ Strich, das rote „„“ hinter jeder Bewertung, Bodenlicht im Spot, das zählende 2007.

### Handy-Regeln (bindend für die Umsetzung)
- Nur `transform` und `opacity` animieren. Kein `filter`, `backdrop-filter`, `box-shadow`, `clip-path` animieren. Lichtscheine sind **vorgemalte** Verläufe, animiert wird nur ihre Deckkraft bzw. ihr scale.
- **Kein JS im Scroll:** kein `scroll`-Listener, kein `getBoundingClientRect`. JS darf nur IntersectionObserver (einmalig) und die Zähler nutzen.
- **Wichtig für SDA:** Eltern von scroll-gekoppelten Elementen nie mit `overflow:hidden`, sondern `overflow:hidden; overflow:clip`. `hidden` macht das Element zu einem eigenen Scroll-Container, dann bleibt die `view()`-Timeline stehen. Das ist im Prototyp nachgemessen: mit `hidden` standen Dose, Schein und Parallax fest bei 48–50 %.
- **Reveals per SDA statt IntersectionObserver, wo möglich:** Gemessen bei CPU 6×: p95 33,3 ms mit IO-Transitions (Variante D ohne IO-Reveals: 16,8 ms). Mit CSS-gekoppelten Reveals bei CPU 4× p95 16,8 ms. IO nur im Fallback.
- Sticky nur per CSS, nur **ein** Sticky-Kapitel (Story). Länge auf dem Handy 300 svh, am Desktop gleich.
- `will-change` wird nirgends gesetzt. Chrome und Safari heben animierte Elemente selbst auf eigene Ebenen.
- Laufbänder pausieren außerhalb des Bildes (`animation-play-state`).
- Bilder: `loading="lazy" decoding="async"`, `srcset` mit `sizes`, WebP.
  - Dosen 300/540 w (14–38 KB)
  - Angebote/Eigenmarke 500 w (9–50 KB)
  - Athleten 360 w
  - Team 300 w
- `prefers-reduced-motion`: Alles steht sichtbar. Laufbänder werden wischbare Reihen, der Live-Punkt pulsiert nicht, die Story ist eine ruhige rote Tafel (Screenshot 16). Gemessen p95 16,7 ms.
- Keine Überbreite: `scrollWidth` = 390 (Handy) und 1440 (Desktop) geprüft.

### Befund „weiße Hintergründe“ (Live-Startseite, Handy 390 px)
Bild: `screenshots/wettbewerb-scroll-kino-weiss-befund-vorher-nachher.png` (je links live, rechts Prototyp)

| Abschnitt | Live heute | Wirkung | Vorschlag (im Prototyp umgesetzt) |
|---|---|---|---|
| Showcase (4 Classic-Produkte) | Creme `#efece6`, ca. 2400 px lang, gleich nach dem roten Hero | wirkt nach dem roten Hero wie ein Bruch. Die weißen Dosen gehen im hellen Grund unter. | dunkle Farb-Kapitel mit Lichtschein in Produktfarbe. Die Dosen (Freisteller mit Alpha) leuchten heraus. |
| Story „Seit 2007 / Seit 2016“ | Creme, nur Text | längster „leerer“ Abschnitt, wirkt wie ein Word-Dokument | Wow-Bühne Rot → Schwarz mit Skyline und Spot |
| Marken | Creme + **weißer Kasten** `rgba(255,255,255,.65)` mit Pillen | auf dem Handy steht die Physik still, übrig bleibt ein weißer Kasten voller Pillen | volle rote Markenfläche, Pillen schwarz / weiß / Umriss in 3 Laufbändern |
| Bewertungen | Creme + **weiße Karten** mit Schatten | Standard-Look, passt nicht zum Rest | Karten `#151517` auf `#0b0b0c`, rotes Anführungszeichen, goldene Sterne |
| Bewertungen → Footer | roter Verlauf | ok | bleibt |
| Ziele, Angebote, Eigenmarke, Laden, Coaching | schon dunkel; Produktbilder mit dunklem Grund (21,21,23) | **kein weißer Kasten**, gut | nur Bewegung ergänzt. Wichtig: Kartenfarbe muss `#151517` bleiben, sonst sieht man den Bildrand. |
| Hero-Button „Jetzt shoppen“ | weiß | gewollter Kontrast | bleibt |

`mix-blend-mode: multiply` ist hier **nicht** nötig (und auf Dunkel ohnehin falsch). Die Shop-Bilder sind bereits auf dunklem Grund freigestellt. Kommen neue Produkte mit weißem Hintergrund dazu, sollten sie genauso aufbereitet werden (Freisteller oder Grund 21,21,23), nicht per Blend-Mode.

### Messwerte
Chromium (Playwright), iPhone-13-Emulation 390×844, DPR 3, Touch. Netz per CDP 40 ms / 9 Mbit/s. Nach dem Laden 3 s Ruhe, dann 4 schnelle Wischer (2× runter bis zum Ende, 1× ganz hoch, 1× ganz runter, 7000–9000 px/s, `Input.synthesizeScrollGesture`). Frame-Zeiten aus `requestAnimationFrame`, Long Tasks und Long Animation Frames per PerformanceObserver.

| Lauf | CPU | Frames | p50 | p95 | max | Frames > 50 ms | Long Tasks (Anz. / ms) | LoAF | JS beim Laden | JS beim Scrollen | Anfragen beim Scrollen |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Prototyp** Lauf 1 | 6× | 745 | 16,7 | 33,3 | 67 | 3 | 0 / 0 | 3 | 2,5 KB inline | 0 | 21 (Lazy-Bilder) |
| **Prototyp** Lauf 2 | 6× | 737 | 16,7 | 33,3 | 67 | 2 | 0 / 0 | 1 | 2,5 KB | 0 | 21 |
| **Prototyp** Lauf 1 | 4× | 784 | 16,7 | **16,8** | 34 | 0 | 0 / 0 | 0 | 2,5 KB | 0 | 21 |
| **Prototyp** Lauf 2 | 4× | 776 | 16,7 | **16,8** | 50 | 1 | 0 / 0 | 0 | 2,5 KB | 0 | 21 |
| Prototyp Fallback (ohne SDA, wie iOS < 26) | 6× | 686 | 16,7 | 16,8 | 33 | 0 | 0 / 0 | 0 | 2,5 KB | 0 | 21 |
| Prototyp Fallback | 4× | 693 | 16,7 | 16,8 | 34 | 0 | 0 / 0 | 0 | 2,5 KB | 0 | 21 |
| Prototyp „Bewegung reduzieren“ | 6× / 4× | 708 / 707 | 16,7 | 16,8 / 16,7 | 33 | 0 | 0 | 0 | 2,5 KB | 0 | 21 |
| Live ROT heute (Handy ohne Animationen) Lauf 1 | 6× | 642 | 16,7 | 33,4 | 133 | 12 | 4 / 366 | 8 | 571 KB | 0 | 98 |
| Live ROT heute Lauf 2 | 6× | 623 | 16,7 | 49,9 | 233 | 11 | 6 / 596 | 6 | 569 KB | 0 | 105 |
| Live ROT heute Lauf 1 | 4× | 677 | 16,7 | 33,3 | 117 | 9 | 3 / 251 | 7 | 572 KB | 0 | 111 |
| Live ROT heute Lauf 2 | 4× | 688 | 16,7 | 33,3 | 67 | 5 | 2 / 128 | 3 | 569 KB | 0 | 111 |

Alle Zeiten in ms.

So lesen sich die Werte:
- Der Prototyp mit **allen** Effekten scrollt ruhiger als die Live-Seite **ohne** Effekte. Der schlimmste Ruckler ist 34–67 ms statt 67–233 ms, und es gibt keine Long Tasks statt bis zu 0,6 s.
- Der Rest-Ruckler bei CPU 6× (p95 33 ms) kommt vom Dekodieren der Lazy-Bilder während des Wischens, nicht vom JS.
- Die Live-Werte kommen größtenteils von Shopify/Horizon (570 KB JS, 100+ Anfragen beim Scrollen, Vorschau-/Analytics-Skripte). Das bleibt auch nach der Umsetzung, die Effekte legen aber praktisch nichts drauf.

Zwischenschritte (CPU 6×, je 1 Lauf, zur Begründung der Technik):
- Mit IntersectionObserver-Reveals: p95 33,3 ms. Ohne Reveals: 16,8 ms. Mit SDA-Reveals bei CPU 4×: 16,8 ms (siehe oben).
- Ohne Zähler bzw. ohne Masken-Text: p95 unverändert 33,3 ms. Die Kosten lagen also bei den gleichzeitig startenden Transitions.

### Bilder (alle von der Live-Seite)
Liegen in `prototypen/wettbewerb-scroll-kino/img/`:
- Classic-Dosen (Whey, Creatin, EAA, Glutamin) als Freisteller: `ed24-classic-*.png` aus Shopify-Dateien, verkleinert auf 300/540 w WebP
- Skyline, Logo, Hero-Floats
- 8 Angebote, 7 Eigenmarke, 10 Athleten, Team Franzi/Mario

**Bildbedarf neu:** keiner für den Effekt. Optional ein Foto von Manu (Team-Karte zeigt nur „M“), eingetragen in `brauche-vom-kunden.md`.

### Pfade
- Prototyp: `/home/user/timi/kunden/eiweissdealer24/prototypen/wettbewerb-scroll-kino/index.html`
- Fallback-Ansicht (simuliert Browser ohne SDA, z. B. iOS < 26): `…/wettbewerb-scroll-kino/fallback-ansicht.html`
- Screenshots Handy 390×844 DPR 2: `screenshots/wettbewerb-scroll-kino-01…16-*.png`
- Bildstreifen Wow-Moment (8 Bilder über den Story-Scroll): `screenshots/wettbewerb-scroll-kino-bildstreifen-wow-story.png`
- Bildstreifen Hero → Showcase: `screenshots/wettbewerb-scroll-kino-bildstreifen-showcase.png`
- Desktop 1440: `screenshots/wettbewerb-scroll-kino-d1-showcase.png`, `-d2-story.png`, `-d3-marken.png`
- Weiß-Befund: `screenshots/wettbewerb-scroll-kino-weiss-befund-vorher-nachher.png`
- Lokal ansehen: im Ordner `python3 -m http.server` starten, dann `http://localhost:8000` öffnen (direkt als Datei geöffnet blockiert Chrome die Schriften).

## Quellen
- **Live-Startseite** https://1m2xbk-0k.myshopify.com (ROT, 26.12.2026):
  - Texte, Preise, Produktzahlen, Bewertungen (wörtlich), Öffnungszeiten, Farben (computed styles), Bilder
  - Passwort nur per Umgebungsvariable gesetzt, nicht in Dateien
- `10-opening-fix.md`, `11-handy-speed.md` (Ausgangslage Handy-Lite, Messmethode), `07-speed-bugs.md`, `05-shop.md`
- Skills `tims-effekte` (Nr. 2 Zeilen-Reveal, 10 Zähler, 13 Laufband, 9 Wisch-Galerie, 8 Sticky) und `tims-webseiten-stil`
- Messskripte: Scratchpad der Sitzung (`measure.js`, `final.js`), nicht im Repo

## Unsicher / Platzhalter
- **Kein echtes iPhone, kein WebKit.** Gemessen ist nur Chromium. Offen auf dem echten Gerät:
  - Safari 26 kann SDA. Ob Safari alle davon im Compositor rechnet, ist auf dem Gerät zu prüfen (Safari-Webinspektor, Timeline „Rendering Frames“).
  - iPhones mit iOS < 26 bekommen den Fallback (gemessen p95 16,8 ms in der Simulation): kein Sticky-Kino, aber Einblenden, Laufbänder, Zähler und Wisch-Leisten.
- **Messung per rAF** misst den Hauptthread. Compositor-Ruckler würden darin nicht voll auftauchen. Die Screenshots an Zwischenständen zeigen aber, dass die Animationen wirklich laufen (Fortschritt per `getAnimations()` geprüft).
- Prototyp lokal ausgeliefert, Live über Shopify. Die **Ladezeiten** sind deshalb nicht vergleichbar und nicht angegeben; die Scroll-Werte schon.
- **Live-Status:** kennt nur Mo–Fr 10–19, Sa 10–15, So zu. Feiertage `[FEHLT: Feiertags-/Sonderöffnungszeiten]` (heute, 26.12., zeigt er „geöffnet bis 15 Uhr“, was vermutlich falsch ist). Im Theme existiert der Status schon; dort bitte dieselbe Lücke prüfen.
- Produktzahlen (49/5/32/151/28), „16 Angebote“, „62 Marken“, „26 Athleten“ sind Stand Live-Seite und müssen im Theme dynamisch bleiben (`collection.products_count`). Der Zähler zählt dann auf den echten Wert.
- Gold `#ffb800` für „Bühne“ ist ein Vorschlag (abgeleitet von den Sternen). Für Theme Gold passt er ohnehin; im Theme Rot ginge auch Rot.
- Der Hero im Prototyp ist nur Kulisse (Standbild), nicht Teil dieses Entwurfs.
- Die Marken-Laufbänder zeigen die 24 Marken, die auch die Live-Startseite zeigt.

## Für Kollegen
- **Webentwickler/Shopify-Spezialist:**
  - Umsetzung nur in den ED24-Sections (`ed24-showcase`, `ed24-story`, `ed24-coaching`, `ed24-ziele`, `ed24-marken`, `ed24-laden`, `ed24-laufschrift`, `ed24-topbar`). Eigenmarke nur per gescoptem CSS mit Section-ID, Horizon-Dateien nicht ändern.
  - Alles SDA-Spezifische steht im Prototyp in **einem** Block: `@media (prefers-reduced-motion:no-preference){ @supports (animation-timeline:view()){ … } }`. Der Block kann 1:1 in ein Snippet `ed24-scroll-kino.css`.
  - Die bisherige Regel aus `11-handy-speed.md` („auf dem Handy nichts festhalten“) bleibt für **JS**-Pinning richtig. Das Story-Sticky ist reines CSS und nur aktiv, wenn `@supports (animation-timeline: view())` greift.
  - `html.ed24-lite` muss diese Effekte **nicht** abschalten, nur Three.js/Matter.js.
  - `overflow:hidden` → `overflow:hidden; overflow:clip` bei allen Eltern von SDA-Elementen. Das ist der häufigste Fehler (siehe Handy-Regeln).
  - Bestehende IO-Einblendungen im Showcase/Coaching durch die SDA-Reveals ersetzen, IO nur als Fallback.
  - Die Showcase-Kapitel sind auf dem Handy heute eine Liste mit IO-Einblendung. Hier einfach die CSS-Klassen und den SDA-Block ergänzen. Am Desktop kann das 3D-Showcase bleiben.
- **Tester:** bitte auf einem echten iPhone (iOS 26 und, falls vorhanden, iOS 17/18) den Prototyp und die Fallback-Ansicht schnell durchwischen. Das Story-Kapitel ist der kritische Teil.
- **Chef:** Die Wahl zwischen Gold und Rot für „Bühne“ liegt bei Tim.
