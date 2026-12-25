# 11 – Handy-Speed: Start, Opening-Animation, schnelles Scrollen

Stand: 25.12.2026 · Speed/Barrierefreiheit
Anlass: Tim hat auf dem iPhone in Safari gesehen, dass die Opening-Animation ruckelt, die Seite beim schnellen Runterscrollen immer langsamer wird und der Start zu lange dauert. Einmal waren im Hero nur Produkte zu sehen, ohne Schriftzug, Text und Buttons.

## Ergebnis

### Kurzfassung
- **Handy, Tablet, iOS/Safari, Datensparmodus, langsames Netz und schwache Geräte laden kein Three.js/WebGL mehr**, auch nicht später beim Scrollen oder Tippen. Dort zeigt der Hero ein ruhiges Standbild der Produkte. Matter.js (Marken-Pillen) läuft auf Touch-Geräten auch nicht mehr; die Pillen stehen statisch.
- **Schriftzug, Text und Buttons stehen ab dem ersten Bild.** Sie warten nicht mehr auf Schriften oder Produktbilder. Damit kann der Fall „nur Produkte, kein Text“ nicht mehr auftreten: Die Produkte kommen immer nach dem Text, nie davor. Die Notbremse des Chefs (ed24-failsafe, 2,5 s) bleibt drin.
- **Kein festgehaltenes Scroll-Theater mehr auf dem Handy.** Showcase-Kapitel stehen untereinander und blenden je einmal ein. Coaching hat kein Zoomen und kein Festhalten mehr. Auf dem Desktop bleiben beide wie bisher, messen aber beim Scrollen kein Layout mehr.
- **Gemessen (iPhone-13-Emulation, Slow 4G, CPU 4×):**
  - LCP 3,84 s → 1,81 s
  - Scroll-Long-Tasks 1,9 s → 0,19 s
  - schlimmster Ruckler beim Fling-Scroll 417 ms → 117 ms
- Auf dem Desktop bleibt das 3D erhalten (nur mit Maus und FPS-Prüfung; startet erst im Leerlauf nach dem Laden).

### Messwerte vorher / nachher (GOLD, Mittel aus je 2 Läufen)

Gemessen mit Chromium, iPhone-13-Emulation (390×844, DPR 3, Touch, iPhone-UA), Netz per CDP gedrosselt:
- Slow 4G: 150 ms RTT, 1,6 Mbit/s
- Fast 4G: 40 ms, 9 Mbit/s

Der Fling-Test besteht aus vier schnellen Wischern über die ganze Seite.

Legende der Spalten:
- **Hero komplett** = alle Produkte eingeblendet.
- **Anfragen/KB/JS-KB** = alle Anfragen bis zum Ende des Ladens (Shopify-Telemetrie herausgerechnet).
- **Scroll p95/max** = Frame-Zeiten beim Fling-Test in ms.
- **Scroll-LT** = Long Tasks während des Scrollens (Anzahl / Summe in ms).
- **Scroll-Anfragen** = Anfragen, die das Scrollen auslöst (Anzahl / KB / davon JS-KB).

| Lauf | FCP | LCP | Hero komplett | TBT | CLS | Anfragen / KB / JS-KB | Scroll p95 / max | Frames > 50 ms | Scroll-LT | Scroll-Anfragen | 3D |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Slow 4G, CPU 6×, vorher | 2512 | 4186 | 4688 | 800 | 0,000 | 182 / 2255 / 1142 | 117 / 700 | 24 | 24 / 3636 | 31 / 1008 / 12 | ja |
| Slow 4G, CPU 6×, **nachher** | **2038** | **2692** | 4806 | 2490 | 0,018 | 188 / 2324 / 962 | **50 / 292** | 16 | **12 / 1070** | 38 / 1154 / **0** | nein |
| Slow 4G, CPU 4×, vorher | 1986 | 3840 | 4887 | 868 | 0,000 | 182 / 2488 / 1142 | 50 / 417 | 14 | 16 / 1937 | 33 / 1034 / 25 | ja |
| Slow 4G, CPU 4×, **nachher** | **1606** | **1810** | **3834** | 834 | 0,000 | 194 / 2344 / 963 | **33 / 117** | **4** | **2 / 190** | 37 / 1116 / **0** | nein |
| Fast 4G, CPU 6×, vorher | 1966 | 3824 | 3554 | 3552 | 0 | 158 / 2116 / 1080 | 192 / 625 | 30 | 31 / 4206 | 56 / 1130 / 74 | ja |
| Fast 4G, CPU 6×, **nachher** | **1216** | **1688** | 3650 | **2325** | 0 | 202 / 2422 / 964 | **58 / 267** | 18 | **16 / 1400** | 61 / 1235 / **0** | nein |
| Fast 4G, CPU 4×, vorher | 1336 | 2554 | 2582 | 2080 | 0 | 172 / 2445 / 1111 | 83 / 475 | 17 | 17 / 2084 | 70 / 1826 / 56 | ja |
| Fast 4G, CPU 4×, **nachher** | **982** | **1318** | 2632 | **1084** | 0 | 225 / 2508 / 964 | **42 / 108** | 8 | **3 / 210** | 68 / 1255 / **0** | nein |

Alle Zeiten in ms.

So lesen sich die Werte:
- **Der Start ist deutlich schneller.** Vorher war das LCP-Element (das Wort „EIWEISS“) per Intro-Blende unsichtbar und zählte erst nach dem Einblenden. Jetzt steht es sofort.
- **Das Scrollen ist deutlich ruhiger.** Beim Scrollen wird kein JavaScript mehr nachgeladen (vorher Matter.js 25 KB, Three.js-Start beim ersten Scroll). Es gibt keine Layout-Abfragen mehr im Scroll-Handler und keine festgehaltenen Bühnen. Die verbleibenden Scroll-Anfragen sind Lazy-Bilder (richtig dimensioniert) und Shopify-eigene Skripte.
- **„Hero komplett“ und TBT sind kaum besser.** Gründe:
  - Die große Dose (Classic Whey) kommt aus dem Showcase-Abschnitt weiter unten im HTML und wird deshalb spät angefragt.
  - TBT besteht fast nur aus Shopify/Horizon-Skripten (Header, Warenkorb, Vorschau-Leiste, Analytics), nicht aus ED24-Code. Bei CPU 6× streuen die Werte stark (TBT 1,9–3,1 s zwischen zwei identischen Läufen).
- **CLS bleibt unter 0,02.** Ein Zwischenstand hatte 0,10, weil die Produktebene verrutschte. Das ist behoben: Die Ebene ist bis zur fertigen Platzberechnung unsichtbar und wird per transform verschoben statt per top/left.

### Zielwerte

| Ziel | Erreicht? |
|---|---|
| Handy Slow 4G: LCP < 2,0 s | Bei CPU 4× ja (1,8 s). Bei CPU 6× nein (2,7 s). |
| Handy Slow 4G: Hero komplett < 2,5 s | Nein. Text und Buttons stehen nach 1,6–2,8 s, die Produkte folgen bei etwa 3,8–4,8 s. |
| Fast 4G/WLAN: Hero < 1,0 s | FCP knapp (0,98–1,2 s). LCP 1,3–1,7 s. |

Warum die Ziele nicht ganz erreicht werden, liegt fast vollständig außerhalb des Themes:
- Die Serverantwort (TTFB) der Vorschau liegt bei etwa 1,0 s (Slow 4G).
- Shopify bindet ein render-blockierendes `styles.css` ein.
- Vor dem Hero stehen etwa 320 KB HTML, davon etwa 173 KB Horizon-Header mit Mega-Menü (218 Links).
- Im Live-Shop ohne Vorschau-Leiste dürfte es etwas schneller sein. Das ist nicht gemessen.

### Filmstreifen
`screenshots/handy-speed-nachher.png` zeigt die ersten 3 s, Slow 4G, CPU 4×, in 250-ms-Schritten. Oben ist vorher, unten nachher:
- **Vorher:** bis 3 s nur ein leerer dunkler Hero.
- **Nachher:** ab 2,0 s Schriftzug, Text und beide Buttons. Die Produkte blenden danach gemeinsam ein.

### Änderungen (nur ED24-Dateien; kein Horizon/ABI, kein WEAX, keine Nährwert-Snippets)

**`sections/ed24-hero.liquid`**
- Gerätewahl ganz oben (`window.ED24_LITE`, Klassen `ed24-lite ed24-still`). Lite gilt bei einer dieser Bedingungen:
  - Touch oder kein `hover:hover and pointer:fine`
  - Breite < 1024 px
  - iOS oder Safari
  - Datensparmodus oder 2g/3g
  - deviceMemory ≤ 4
- Ed24Stage (Three.js): Bei Lite gibt es sofort das Standbild. Auf dem Desktop gilt:
  - kein Start mehr durch Scrollen oder Tippen
  - Idle-Timeout 2 s, Notstart erst nach 12 s
- Intro neu:
  - Schriftzug, Skyline, Text und Buttons werden nicht mehr ausgeblendet.
  - Die Produkte blenden gemeinsam ein, sobald ihre Bilder decodiert sind. Auf die Schrift wird dabei höchstens 1,5 s gewartet.
  - Die große Dose wird nicht abgewartet, sie blendet nach.
  - Sicherheitsnetz: alles spätestens nach 9 s sichtbar.
- Die Platzberechnung (fit, „Produkte nie über Text/Buttons“) bleibt unverändert. Sie läuft aber erst nach dem ersten Bild statt mitten im Parsen. Nach dem Einblenden wird nicht mehr neu verschoben.
- Produktebene: `visibility:hidden` bis zur fertigen Platzberechnung (`is-laid`), dann Versatz per `transform`. Damit ist der CLS weg.
- Standbilder:
  - `srcset` 160/240/360/480w mit `sizes` (Handy 64 px Anzeigebreite)
  - die große Dose bei Lite in 300w (Handy) bzw. 400w (Tablet)
  - kein drop-shadow mehr auf dem Handy
- Schwebe-Animation und Scroll-Ring pausieren, sobald der Hero aus dem Bild ist (IntersectionObserver).
- Auf dem Handy kein `backdrop-filter` am Umriss-Button.
- Ersatzschriften mit angepassten Maßen (siehe Schriften) in den Font-Stacks.

**`snippets/ed24-fonts.liquid`**
- `<link rel="expect" … blocking="render">` entfernt. Es hat den ersten Bildaufbau aufgehalten und wird von Safari ohnehin nicht unterstützt.
- Auf der Startseite werden nur noch Righteous 400 und Barlow 500 vorgeladen. Barlow 400/600 werden nur auf den anderen Seiten vorgeladen.
- Neue Ersatzschriften „ED24 Righteous Ersatz“ und „ED24 Barlow Ersatz“ (lokales Arial/Helvetica):
  - Maße im Browser gemessen: size-adjust 93,6 % / 96,3 %, ascent/descent-override
  - Text steht sofort und springt beim Schriftwechsel kaum.

**`sections/ed24-showcase.liquid`**
- Handy/Tablet: Die Kapitel stehen als Liste untereinander, ohne Sticky-Bühne und Fortschrittsbalken. Jedes Kapitel blendet einmal per IntersectionObserver ein.
- Desktop: Die Lage wird nur bei resize/load/ResizeObserver gemessen. Im Scroll wird nur `scrollY` gelesen.
- Kapitelbilder mit `srcset` 300–800w und `sizes`.

**`sections/ed24-coaching.liquid`**
- Handy/Tablet: Panel ohne Sticky und ohne scroll-gekoppelten Zoom; einmaliges Einblenden.
- Desktop: gecachte Geometrie wie im Showcase.

**Weitere Abschnitte**
- `sections/ed24-marken.liquid`: auf Touch/Lite kein Matter.js (statische Pillen).
- `sections/ed24-topbar.liquid`: Die Seitenhöhe für den Fortschrittsbalken wird gecacht (statt `scrollHeight` bei jedem Scroll-Frame).
- `sections/ed24-laden.liquid`, `sections/ed24-ziele.liquid`: `decoding="async"` an den Lazy-Bildern.

**Commits** (nichts veröffentlicht):
- GOLD (`213761950026`): a72e96f3 → fff8a438 → 76fc177b (Stand: 76fc177b)
- ROT (`213546697034`, live): 226bb221. Gleiche Änderungen, Farben und Logo-Datei unverändert. Der Commit steht als „awaitingPublish“ und wird erst live, wenn der Chef nach Tims Freigabe veröffentlicht.

### Kontrollen (GOLD)

| Prüfung | Ergebnis |
|---|---|
| Handy 390 px | lite, kein Three.js, kein Matter.js, keine Querscrollleiste (scrollWidth 390), 5 Produkte, 0 Überlappungen mit Text/Buttons |
| Tablet 820 px | lite, keine Querscrollleiste. Der Prüfer meldet 1 Überlappung; im Screenshot steht der Riegel rechts neben „Angebote“, ohne Text oder Button zu verdecken. Vermutlich trifft er nur den vollbreiten Kasten der Button-Zeile. |
| Desktop 1440 px | 3D läuft (ed24-live), keine Fehler |
| Reduzierte Bewegung (prefers-reduced-motion) | geprüft, ruhig, keine Fehler |
| Konsole | keine Fehler aus dem Theme. Einzige Meldung: bugsnag der Shopify-Vorschauleiste, weil der Host in der Testumgebung gesperrt ist. |

## Quellen
- Eigene Messungen mit Playwright/Chromium (CDP-Drosselung, PerformanceObserver für LCP/Long Tasks/Layout-Shift, Screencast-Frames, `Input.synthesizeScrollGesture`). Vorschau: `?preview_theme_id=213761950026`.
- Bisherige Befunde: `07-speed-bugs.md`, `08-3d-fix.md`, `10-opening-fix.md`
- web.dev-Schwellen (LCP < 2,5 s gut, CLS < 0,1 gut, TBT < 200 ms gut)

## Unsicher / Platzhalter
- **Kein echtes iPhone, kein WebKit getestet.** Alle Werte stammen aus Chromium mit iPhone-Emulation. Auf einem echten iPhone noch zu prüfen:
  - Safari-Erkennung: Safari bekommt immer die Lite-Variante, auch auf dem Mac. Das ist gewollt.
  - Ob die Ersatzschrift-Maße (size-adjust/ascent-override) in iOS-Safari genauso wenig springen. Arial/Helvetica sind auf iOS vorhanden.
  - Das echte Touch-Fling-Gefühl. In der Emulation musste mit Maus-Gesten gescrollt werden, weil Touch-Gesten nicht scrollten.
  - Wie das Cookie-Banner auf einem deutschen Gerät wirkt.
- **ROT ist im Live-Zustand noch nicht gemessen.** Messbar wird das erst nach dem Veröffentlichen. Der Code ist identisch zu GOLD.
- Gemessen wurde in der Theme-Vorschau mit Passwortschutz und Vorschauleiste. Diese bringt etwa 500 KB zusätzliches JS. Der Live-Shop dürfte etwas besser sein.
- Werte bei CPU 6× schwanken zwischen zwei Läufen um bis zu ±600 ms (FCP) und ±1 s (TBT).

## Für Kollegen
- **Webentwickler/Chef:**
  - Die restliche Startzeit steckt in Shopify/Horizon: Header mit Mega-Menü (~173 KB HTML), Eigenmarken-Produktliste (~118 KB HTML), rund 40 Horizon-Modul-Skripte, checkout-web/wpm/perf-kit, render-blockierendes `styles.css`.
  - Größter Einzelhebel wäre ein schlankeres Mega-Menü (weniger Links im ersten HTML). Das ist Horizon-Gebiet und wurde hier bewusst nicht angefasst.
- **Hero komplett schneller:** Die große Dose kommt per Skript aus dem Showcase-Abschnitt und wird deshalb erst angefragt, wenn der Parser dort ankommt. Würde ihr Bild direkt im Hero-HTML stehen (z. B. als eigene Hero-Einstellung „Hauptprodukt“), wäre der Hero etwa 1 s früher komplett.
- **Effekte:** Wer neue Scroll-Effekte baut, bitte `html.ed24-lite` beachten:
  - auf dem Handy nichts festhalten (kein sticky-Pinning)
  - kein WebGL, kein Matter.js
  - im Scroll-Handler keine `getBoundingClientRect`-Abfragen
- Neues Material vom Kunden ist nicht nötig.
