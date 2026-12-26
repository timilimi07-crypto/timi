# 03 – Design-Wettbewerb, Richtung „Fake-3D ohne WebGL": der Drehteller

Stand: 26.12.2026 · Designer (Subagent) · nur Prototyp, Shopify-Theme nicht angefasst

## Ergebnis

### Kurzfassung
Die Dosen im Hero sind wieder echte, sich drehende 3D-Körper, aber ohne Three.js und ohne WebGL. Jede Dose ist ein Zylinder aus 22 schmalen CSS-Streifen. Das echte Freisteller-Foto liegt als Etikett darauf, und das Licht steht fest im Raum, während sich das Etikett darunter dreht. Bewegt wird nur `transform`, und das erledigt der Compositor des Browsers, ohne JavaScript pro Bild.

Gemessen in der iPhone-13-Emulation:
- keine Long Tasks im Leerlauf und beim schnellen Scrollen;
- Frame-Zeiten p95 16,8 ms;
- 0 KB externes JavaScript, 9,6 KB Inline-Skript;
- der 3D-Hero ist mit dem ersten großen Bild da (LCP 0,4 s bei Fast 4G, 2,1 s bei Slow 4G).

- **Prototyp:** `prototypen/wettbewerb-fake-3d/index.html` (eine Datei plus `fonts/`). Zum Ansehen einen lokalen Server im Ordner starten, z. B. `python3 -m http.server`. Per `file://` blockt Chrome die Schriften.
- **Screenshots** (Handy 390×844, DPR 2):
  - `screenshots/wettbewerb-fake-3d-01-start.png`, `-02-eaa.png`, `-03-scroll.png`, `-04-nachtbuehne.png`
  - `-05-ruhig.png` (Bewegung reduziert), `-06-desktop.png` (1440×900)
- **Bildstreifen der Bewegung:**
  - `-bewegung-schwenk.png` (Leerlauf, 3,2 s)
  - `-bewegung-drehung.png` (Produktwechsel)
  - `-bewegung-scroll.png` (scrollY 0–550)
  - `-bewegung-kapitel.png` (Dose dreht sich beim Reinscrollen ins Bild)
- **Vorschlag zu „weiß":** `screenshots/wettbewerb-fake-3d-vorschlag-weiss.png` (links live, rechts der Vorschlag)

### Drei Ideen
1. **Sicher – „Glanz-Karten“:** Die heutigen Standbilder bleiben. Sie bekommen eine leichte Neigung per Touch oder Gyro (rotateX/Y ±8°), einen wandernden Lichtstreifen und Tiefen-Parallax beim Scrollen. Das ist sehr billig, sieht aber nach „bewegtem Foto“ aus und nicht nach Dose.
2. **Mutig – „Drehteller“ (gewählt):** Die Classic-Dosen sind echte CSS-Zylinder auf einem Drehteller. Sie schweben und schwenken ruhig. Alle 3,8 s (oder per Wischen) dreht sich der Zylinder um 180° und zeigt hinten die nächste Classic-Sorte. Lichtschein, Kapitelname und Punkte wechseln mit. Beim Scrollen kippt die Bühne nach hinten weg.
3. **Verrückt – „Dosen-Montage“:** Beim ersten Laden fliegen die 22 Streifen einzeln aus dem Bild zusammen, die Dose „baut sich auf“, dann dreht sich der Deckel zu. Technisch dieselbe Basis wie Idee 2. Verworfen, weil Tim gerade erst ein unruhiges Opening beklagt hat (`10-opening-fix.md`). Ein Aufbau-Effekt am Start wäre genau das Falsche. Für eine spätere Aktionsseite (z. B. „neue Sorte“) ist sie gut.

**Warum Idee 2:**
- Sie beantwortet Tims Frage direkt: Die Dosen „laufen wirklich“ und drehen sich echt, perspektivisch, mit wanderndem Licht. Und das bei Kosten nahe an einem Standbild.
- Gezeigt wird die Eigenmarke, also genau das, was der Laden anderen voraushat. Die Drehung erzählt nebenbei die vier Ziele Muskelaufbau, Kraft, Training und Regeneration.

### Technik

**Zylinder aus Streifen** (`strips()` im Prototyp):
- Das Foto ist die Vorderansicht einer runden Dose. Streifen i deckt den Winkel [t0, t1] ab (insgesamt −86° bis +86°). Im Foto liegt dieser Streifen bei `x = R + R·sin(t)`.
- Jeder Streifen ist ein `<i>` mit genau diesem Bildausschnitt als `background-image`. Der Ausschnitt ist per `background-size`/`-position` auf die Bogenlänge `R·Δt` gestreckt, also ent-perspektiviert.
- Platziert wird jeder Streifen mit `rotateY(tc) translateZ(R)`. Dazu kommen `backface-visibility:hidden` und 0,9 px Überlappung gegen Haarspalten.
- Vorne sieht man das Foto 1:1. Dreht sich die Dose, wandern Etikett und Schriftzug perspektivisch korrekt um die Rundung.
- **Randstreifen:** Über ±86° hinaus enthält das Foto nichts mehr. Dort wird 1–2 Streifen weit die äußerste Kante wiederholt (sie ist bei allen Dosen einfarbig), damit beim Schwenken keine Lücke am Rand entsteht.

**Licht:**
- Eine feste Ebene liegt über der Dose. Sie ist mit dem Freisteller maskiert (`mask-image`; das CDN sendet `Access-Control-Allow-Origin: *`) und trägt einen Verlauf mit dunklen Kanten und einem hellen Glanzstreifen bei 36 %.
- Sie dreht nicht mit. Dadurch läuft das Etikett unter dem Licht durch, und das Auge liest „echter Körper“.
- Die Ebene wird nie animiert, nur ihre `opacity` beim Produktwechsel.

**Produktwechsel ohne Nachladen:**
- Der Hauptzylinder hat zwei Hälften: vorne Produkt i, hinten (um 180° versetzt) Produkt i+1.
- Die Drehung ist eine CSS-Transition auf `rotateY(±180°·k)` und läuft auf dem Compositor.
- Danach wird die jetzt hintere Hälfte mit dem nächsten Produkt neu belegt, solange sie unsichtbar ist (`visibility:hidden`; kein `opacity`, das würde die 3D-Ebene flach drücken).
- Das nächste Bild wird vorher per `decode()` geladen. Gedreht wird erst, wenn es sicher da ist.

**Bewegungsschichten** (jede eine eigene Ebene, nichts kollidiert):
- `.float`: CSS-Keyframes, Schweben ±9 px, 5,2 s
- `.rot`: Transition beim Produktwechsel und beim Wischen
- `.sway`: CSS-Keyframes, Schwenk ±10° (Hauptdose) bzw. ±17° (Nebendosen)
- `.world`: Scroll-Kopplung per JS. Liest nur `scrollY`, schreibt nur `transform`, rAF-gedrosselt, nur solange der Hero sichtbar ist.

**Weitere Elemente:**
- **Nebendosen** (ON Gold Standard, SRS Supreme Whey): echte Zylinder mit 12 Streifen. Sie stehen per `translateZ(−160/−220 px)` hinten in der Szene und zeigen deshalb echte Tiefen-Parallax. Gebaut werden sie erst im Leerlauf (`requestIdleCallback`).
- **Riegel** (Weider 60 %): flache Karte, die kippt (rotateX/Y), mit einem Glanzstreifen, der per `translateX` darüberstreicht und auf die Riegelform maskiert ist.
- **Drehteller:** flache Ellipse (scaleY 0,26) mit einem gestrichelten Ring, der sich per `rotate` dreht. Das wirkt wie eine drehende Scheibe, ohne in die 3D-Szene zu schneiden.

**Interaktion:**
- Waagerecht wischen auf der Bühne dreht vor oder zurück. `touch-action: pan-y` lässt das senkrechte Scrollen unberührt.
- Die Punkte sind echte Buttons (30×30 px Trefferfläche) mit `aria-label`.
- Gyro ist absichtlich nicht drin: iOS verlangt dafür eine Erlaubnis-Abfrage, das stört.

**Start ohne Sprung:**
- Zuerst steht ein normales `<img>` (preload, `fetchpriority=high`) in der Nullstellung der Dose.
- Ist das Bild decodiert, werden die Streifen sichtbar. Sie zeigen exakt dieselbe Pose, deshalb gibt es keinen Sprung.
- Erst danach setzt das Schweben ein. Die anderen drei Sorten lädt die Seite erst 1,2 s nach `load`.

**Pausieren:** Per IntersectionObserver und `visibilitychange` laufen Autoplay, Keyframes und Scroll-Kopplung nur, solange der Hero sichtbar ist. Die Kapitel-Dosen werden erst 600 px vor dem Sichtbarwerden gebaut.

**Nicht verwendet:** filter, box-shadow-, backdrop-filter- oder clip-path-Animationen, Layout-Abfragen im Scroll, Bibliotheken.

### Messwerte

Messaufbau:
- Playwright-Chromium, iPhone-13-Emulation (390×844, DPR 3, Touch, iPhone-UA)
- Netz per CDP gedrosselt: Fast 4G = 40 ms / 9 Mbit/s, Slow 4G = 150 ms / 1,6 Mbit/s
- Frame-Zeiten = rAF-Abstände über 5 s Leerlauf (darin eine automatische Drehung) und über 4 schnelle Scroll-Gesten mit 5000 px/s
- Dropped Frames aus dem Chrome-Trace (`DroppedFrame`, Leerlauf plus Scrollen, ca. 7 s)
- Vergleich: ROT live heute (Handy-Lite mit Standbildern), gleiche Messung

| Lauf | FCP | LCP / 3D sichtbar | Leerlauf p50 / p95 / max | Scroll p50 / p95 / max | Frames > 50 ms | Long Tasks (Leerlauf / Scroll) | Dropped Frames (Trace) | JS extern / inline | Übertragung |
|---|---|---|---|---|---|---|---|---|---|
| **Prototyp, Fast 4G, CPU 4×** | 268 | 452 / 444 | 16,7 / 16,8 / 16,8 | 16,7 / 16,8 / 33,3 | 0 | 0 / 0 | 10 | 0 / 9,6 KB | 358 KB |
| **Prototyp, Fast 4G, CPU 6×** | 288 | 376 / 364 | 16,7 / 16,8 / 33,4 | 16,7 / 16,8 / 49,9 | 0 | 0 / 0 | 14 | 0 / 9,6 KB | 358 KB |
| **Prototyp, Slow 4G, CPU 4×** | 400 | 2080 / 2080 | 16,7 / 16,7 / 16,8 | 16,7 / 16,7 / 33,4 | 0 | 0 / 0 | – | 0 / 9,6 KB | 358 KB |
| **Prototyp, Slow 4G, CPU 6×** | 436 | 2116 / 2110 | 16,7 / 16,7 / 16,8 | 16,7 / 16,8 / 33,4 | 0 | 0 / 0 | – | 0 / 9,6 KB | 358 KB |
| ROT live (Standbilder), Fast 4G, CPU 4× | 880 | 1148 / – | 16,7 / 16,7 / 16,8 | 16,7 / 16,8 / 83,3 | 2 | 0 / 2 (143 ms) | 63 | 66 KB* / 92 KB | 1567 KB |
| ROT live (Standbilder), Fast 4G, CPU 6× | 624 | 1248 / – | 16,7 / 16,7 / 16,8 | 16,7 / 33,4 / 150 | 8 | 0 / 2 (232 ms) | 67 | 66 KB* / 92 KB | 1320 KB |

Alle Zeiten in ms. *JS live gemessen ohne leeren Cache für die Login-Seite, deshalb nur Richtwert. `11-handy-speed.md` nennt ca. 960 KB JS insgesamt.

So lesen sich die Werte:
- **Der Effekt kostet den Hauptprozessor praktisch nichts.** Es gibt keinen einzigen Long Task, auch bei 6-facher CPU-Bremse, und der rAF-Takt bleibt bei 16,7 ms. Die Drehungen laufen als CSS-Animation auf dem Compositor.
- **Der Hero ist sofort 3D.** „3D sichtbar“ fällt mit dem LCP zusammen, denn das Standbild *ist* die Nullstellung des Zylinders.
- **Der Prototyp ist nicht direkt mit dem Shop vergleichbar.** Ihm fehlen Shopify-Antwortzeit, Horizon-Header und Theme-Skripte. Die Live-Zeile zeigt nur, dass der Effekt im Shop nicht der Engpass wäre: Live ruckelt heute beim Scrollen mehr (max 150 ms, 67 Dropped Frames) als der Prototyp mit drehenden Dosen (max 50 ms, 14). Das liegt am Shopify-/Horizon-Unterbau, nicht an Animationen.
- **Preis des Effekts:**
  - 181 Compositor-Ebenen gegenüber 50 live (120 Streifen: Hauptdose 2×24, Nebendosen 2×16, zwei Kapitel-Dosen 2×20).
  - Im Software-Compositor der Testumgebung (headless, keine GPU) kostet das Zeichnen ca. 2,2 s auf 7 s, also ca. 5 ms pro Bild, gegenüber 0,75 s live. Auf einer echten GPU (iPhone) sind 120 kleine Bild-Rechtecke ein Bruchteil davon. Der Software-Wert ist also eher die schlechteste Annahme.
  - Grafikspeicher grob geschätzt: 120 Streifen × ca. 15×300 px × DPR 3 ≈ 20 MB.

## Abschnitte und Effekte (für den Webentwickler)

| Abschnitt | Effekt | Handy-Regel |
|---|---|---|
| **Hero** (`ed24-hero`) | Drehteller: Classic Whey → Creatin → EAA → Glutamin, alle 3,8 s Drehung um 180°. Wischen dreht von Hand, dabei pausiert Autoplay 6 s. Lichtschein in der Kapitelfarbe blendet per opacity über. Nebendosen ON und SRS in der Tiefe, Riegel kippt mit Glanz vorn. Beim Scrollen wandert die Bühne nach hinten (translateZ −220 px, rotateX −12°, rotateY −22°). | Hauptdose 22 Streifen plus je 1 Randstreifen; Nebendosen 12 plus 2. Kein Sticky, kein Layout-Read. Texte und Buttons sind HTML unterhalb der Bühne, Produkte überdecken sie nie. |
| **Showcase** (`ed24-showcase`) | Vorschlag „Nachtbühne“: dunkler Grund (#0a0a0b) statt Cremeweiß. Jede Kapitel-Dose dreht sich beim Reinscrollen einmal ins Bild (−38° → 0°, 1,4 s), dazu blendet der Lichtschein in der Kapitelfarbe auf. Danach schwenkt sie ruhig. | Einmalig per IntersectionObserver, kein Pinning, bleibt bei der Liste aus `11-handy-speed.md`. Die Dose wird 600 px vorher gebaut. |
| Übrige Abschnitte | unverändert | – |

**Bewegungssprache:**
- Eine Achse (Y-Drehung) und ein Tempo: Schweben 5,2 s, Schwenk 7 s, Drehung 1,15 s mit `cubic-bezier(.65,0,.25,1)`. Texte wechseln mit 0,35 s Blende und 8 px Hub.
- Licht ist immer fest, nur Dinge drehen sich.
- Farbwechsel kommen nur über den Lichtschein (opacity), nie über den Hintergrund.

**Bewegung reduzieren** (`prefers-reduced-motion`):
- Kein Schweben, kein Schwenk, kein Autoplay, keine Scroll-Kopplung.
- Die Dose steht ruhig mit 16° gedreht, also weiter plastisch.
- Punkte und Wischen wechseln die Sorte ohne Drehung.
- Screenshot `-05-ruhig.png`.

**Desktop:** zweispaltig, Bühne rechts (Hauptdose bis 470 px hoch, Nebendosen ×1,9), Screenshot `-06-desktop.png`. Ob der Desktop zusätzlich Three.js behält, entscheidet der Chef. Nötig ist es nicht mehr.

**Design-Tokens (aus der Live-Seite, nicht erfunden):**
- Rot `#e30613`, Hero-Verlauf `#e30613 → #120405`, Dunkel `#0a0a0b`
- Kapitelfarben: Whey `#e30613`, Creatin `#ff5a00`, EAA `#2b3bff`, Glutamin `#0d9e63`
- Schriften: Righteous (Überschriften), Barlow 400/500/600, lokal eingebunden
- Texte, Preise und Kapitel-Etiketten wörtlich von der Live-Startseite: „Sportnahrung, Eigenmarke & Coaching aus Rostock – seit 2007…“, 34,90 €, 29,90 €, „Für den letzten Satz…“

### „Diese weißen Hintergründe“ – was auf der Live-Seite weiß wirkt
Geprüft: Handy-Screenshots der ganzen Startseite und die Freisteller auf dunklem Grund.
- **Freisteller:** sauber. Alle Hero- und Showcase-PNGs haben echten Alphakanal, keinen weißen Kasten und keinen hellen Saum. Hier ist nichts zu tun.
- **Showcase (ca. 2450 px Höhe) und „Seit 2007 in Rostock“ (ca. 1280 px):** beide `#efece6` (Cremeweiß). Dazu kommen die Marken-Wolke und das Laufschrift-Ende im selben Ton. Auf dem Handy ist das fast ein Drittel der Startseite.
- **Weiße Dosen auf hellem Grund:** Creatin und Glutamin sind weiße Dosen auf Cremeweiß. Sie verschwimmen und wirken „flach“. Das ist vermutlich das, was Tim stört.
- **Weiße Karten:** die Google-Bewertungskarten.

Vorschlag:
1. Den Showcase als dunkle „Nachtbühne“ mit farbigem Lichtschein je Kapitel umsetzen (im Prototyp gebaut). Auf Dunkel leuchten gerade die weißen Dosen.
2. „Seit 2007 in Rostock“ auf Dunkel oder Rot umstellen.
3. Die Marken-Wolke kann hell bleiben. Ein heller Abschnitt als Atempause ist gut, aber nur einer statt drei.

Bildvergleich: `screenshots/wettbewerb-fake-3d-vorschlag-weiss.png`.

### Bildbedarf
- Vorhanden und genutzt: `ed24-classic-whey/-creatin/-eaa/-glutamin.png`, `ed24-float-on-gold-standard.png`, `ed24-float-srs-supreme-whey.png`, `ed24-float-weider-60-bar.png`, Logo, Skyline (alle vom Shop-CDN).
- **Optional, für echte 360°-Drehung:** Fotos der *Rückseite* der vier Classic-Dosen, im selben Licht und Abstand wie die Vorderseite. Dann könnte sich jede Dose ganz um sich selbst drehen statt beim halben Dreh die Sorte zu wechseln. Eingetragen in `brauche-vom-kunden.md`.

### Aufwand (Umsetzung im Theme)
Etwa 1–1,5 Tage:
- Hero-Bühne in `ed24-hero.liquid` statt Ed24Stage/Standbild für Lite: ca. 4 h. Die Produktliste kommt aus den Hero-Einstellungen, die Hauptdose direkt im Hero-HTML (behebt nebenbei das späte Laden aus `11-handy-speed.md`).
- Kapitel-Dosen und dunkle Bühne in `ed24-showcase.liquid`: ca. 3 h.
- `fit()`-Platzberechnung anpassen bzw. weglassen, weil die Bühne jetzt eine eigene Zeile hat: ca. 1 h.
- Test auf einem echten iPhone mit Tim: ca. 1–2 h.

GOLD zuerst, ROT nach Freigabe.

## Quellen
- Live-Startseite ROT `https://1m2xbk-0k.myshopify.com/`: Bild-URLs, Farben (berechnete Styles), Texte, Preise, Abschnittshöhen; Login per Passwort aus der Umgebungsvariable.
- Bild-URLs im Format `…myshopify.com/cdn/shop/files/<datei>.png?width=…`. Das ist Shopifys CDN über die Shop-Domain. Eine `cdn.shopify.com/s/files/…`-Adresse stand nicht im HTML. Antwort: AVIF/WebP je nach Accept, `max-age` 1 Jahr, CORS `*`.
- Vorarbeit: `08-3d-fix.md`, `10-opening-fix.md`, `11-handy-speed.md`
- Schriftdateien kopiert aus `prototypen/wettbewerb-scroll-kino/fonts/`
- Messskripte (measure.js, trace.js, final.js): Scratchpad der Sitzung, nicht im Repo

## Unsicher / Platzhalter
- **Kein WebKit, kein echtes iPhone.** Chromium bremst per CPU-Drosselung nur den Hauptprozessor, nicht Compositor und GPU. Genau dort liegt die Last dieses Effekts. Auf Tims iPhone zu prüfen:
  1. Läuft die Drehung mit 60 fps (bzw. 120 auf ProMotion)?
  2. Gibt es Haarspalten zwischen den Streifen? Safari rundet 3D-Ebenen anders. Falls ja: Überlappung von 0,9 auf 1,5 px.
  3. Flackert `backface-visibility` (ist mit `-webkit-` gesetzt)?
  4. Speicher: Bei vielen offenen Tabs verwirft iOS Ebenen. Notfalls Streifen auf 16 senken, was optisch kaum auffällt.
- **Grenzen der Methode (ehrlich):**
  - Bei großen Winkeln sieht man, dass nur die Vorderseite fotografiert ist. Deshalb schwenkt die Dose nur ±10°, und die volle Drehung wechselt bei 90° auf die nächste Sorte.
  - Während der Drehung ist die Kontur kurz uneben, weil die Whey-Dose schlanker ist als die 500-g-Dosen. Im Bildstreifen `-bewegung-drehung.png` sieht man das bei 0,3 s. In Bewegung (ca. 0,2 s) ist es kaum wahrnehmbar.
  - Bei der Kapitel-Eindrehung zeigt sich in den ersten 0,3 s ein kleiner Zacken am Deckelrand. Das ist die wiederholte Fotokante. Er ist von der Einblendung zum Großteil verdeckt.
- Autoplay-Takt 3,8 s ist Geschmackssache. Wenn es Tim zu unruhig ist: 6 s oder nur auf Wischen.
- „Dropped Frames“ stammen aus einem Software-Compositor (headless). Die Werte zeigen eine Richtung, keine iPhone-Wahrheit.

## Für Kollegen
- **Chef:** Mit dieser Technik kann das 3D auch auf dem Handy zurück, ohne die Speed-Gewinne aus `11-handy-speed.md` zu verlieren. Es gibt kein WebGL, keine Bibliothek und keine Arbeit pro Bild im Hauptprozessor. Bitte Tim den Prototyp einmal auf seinem iPhone öffnen lassen, z. B. per lokalem Server im WLAN oder als Vercel-Vorschau, falls Tim das freigibt. Das ist die eine Prüfung, die ich nicht machen konnte.
- **Webentwickler:** Die Kernfunktion `strips()` lässt sich 1:1 übernehmen. Die Bildgröße muss für Poster, Streifen und Glanz-Maske identisch sein (gleiche URL), sonst lädt der Browser doppelt. Kein `opacity` auf Elemente mit `preserve-3d` setzen, das drückt die Szene flach. Für Ein- und Ausblenden `visibility` nehmen oder die Ebene darüber blenden (wie `.chap .st`).
- **An die anderen Wettbewerbs-Designer:** Die Nachtbühne (dunkler Showcase) passt auch zu den anderen Richtungen. Ich würde sie unabhängig vom Gewinner empfehlen.
