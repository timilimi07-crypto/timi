# 20 – Flüssig-Check zum Launch (Handy, Tablet, Desktop)

Stand: 02.01.2027 · Speed & Barrierefreiheit · gemessen in GOLD (`?preview_theme_id=213761950026`), ROT nur committet. **Nichts veröffentlicht.** Keine Produktdaten, Bilder oder Metafelder geändert.

## Ergebnis

### Kurzfassung
- **Shop-Übersicht `/pages/shop`: versteckter Layout-Sprung gefunden und behoben.** Die CSS-Regeln der Shop-Übersicht standen am Ende des Abschnitts, rund 140 KB HTML hinter den Karten. Auf langsamem Netz malte der Browser Titel und Karten zuerst ungestylt, dann sprang die ganze Seite (CLS bis **0,72**, in 5 von 6 Testladungen). Dadurch wurde auch das LCP später gemessen, das erklärt die 3,7–4 s aus 19. Jetzt stehen die Styles vor dem Markup: **CLS 0 in 6 von 6 Ladungen.**
- **Shop-Übersicht schneller sichtbar:** Das erste Kartenbild (das LCP-Element auf Handy/Tablet) wird jetzt schon im Seitenkopf mit hoher Priorität angefordert, ohne Doppel-Download (geprüft). Handy-LCP im Mittel etwa **2,6–2,9 s → 1,7–2,4 s**.
- **Handy-Menü schneller:** Eine Horizon-Regel (`.header:has(#Details-menu-drawer-container[open]) { contain: style }`) ließ den Browser bei jedem Öffnen und Schließen rund 1.200 Elemente neu berechnen. Regel entfernt. Menü öffnen (Seite ohne 3D-Hero): **136 → 88–96 ms**, Untermenü „Shop“: **200 → 144–160 ms**. Optisch unverändert (Screenshot `fluessig-menue-offen-390.png`).
- **Startseite mit Hero:** Scrollen bis ganz unten ohne Ruckler (ohne Drosselung 0 Frames über 50 ms, mit 4× CPU 5 lange Frames bei rund 590 Frames; laut 13 stammen die langen Aufgaben beim Scrollen vor allem aus dem übrigen Seiten-JS, die Software-Grafik des Containers verschärft es). 3D bleibt `live`, Wischen und Scrollen laufen, siehe Video.
- **Nicht gelöst: Produktseite auf dem Handy bei Slow 4G, LCP ~4,0 s.** Das Produktfoto wird schon früh angefordert (seit 14), muss sich die Leitung aber mit rund 1 MB anderen Dateien teilen, größtenteils Shopify-Plattform (Bezahlknöpfe 96 KB, Shop-Login, Web-Pixel, Perf-Kit). Tablet und Desktop liegen bei ~1 s. Siehe offene Punkte.

### Messaufbau
- Playwright-Chromium, ohne Cache, in der GOLD-Vorschau (Vorschauleiste kostet ca. 540 KB extra, live fällt sie weg).
- **Handy** 390×844, DPR 3, Slow 4G (150 ms, 1,6 Mbit/s), **CPU 4× gedrosselt**. **Tablet** 768×1024, DPR 2, Touch, Fast 4G, CPU 2× (Klick-Messungen: CPU 4×). **Desktop** 1440×900, Fast 4G, CPU 1×.
- Scroll-Test: nach dem Laden zweimal schnell bis ganz unten und zurück (Mausrad-Fling), dann langsam durch. „Lange Frames“ = Frames über 50 ms beim Scrollen.
- INP: Event-Timing-Dauer der Interaktion (Median aus 3–5 Wiederholungen).
- **Wichtig: WebGL läuft im Container in Software (SwiftShader), die CPU-Drosselung gilt auch dafür.** Auf der Startseite sind alle Werte darum der schlechteste Fall; eine echte Handy-GPU nimmt diese Last ab. Einzelläufe schwanken um ±0,5 s LCP und ±300 ms TBT.
- LCP ohne Cookie-Banner (das erscheint auf Slow 4G erst nach 6 s und wäre sonst das größte Element).

### Vorher / nachher – Laden und Scrollen
Vorher = GOLD vor den Änderungen (1 Lauf, bei der Shop-Übersicht zusätzlich 3 Kontrollläufe). Nachher = 2 Läufe nach den Commits.

**Handy (390, Slow 4G, CPU 4×)**

| Seite | LCP vorher → nachher (ms) | TBT vorher → nachher (ms) | CLS vorher → nachher | Lange Frames vorher → nachher |
|---|---|---|---|---|
| Startseite inkl. Hero, bis ganz unten | 1856 → 1736 / 1688 | 1466 → 1385 / 1293 | 0 → 0 | 6 → 5 / 5 |
| Shop-Übersicht `/pages/shop` | 2856 (Kontrolle 2256–3192) → 2396 / 1712 (5er-Serie Median 2380) | 596 → 1153 / 666 | **bis 0,72 → 0** | 2 → 9 / 3 |
| Kollektion `/collections/all` | 1776 → 1728 / 1564 | 758 → 941 / 1205 | 0 → 0 | 5 → 8 / 7 |
| Produkt Weider Protein 80 | 4004 → 4132 / 4000 | 1077 → 838 / 1075 | 0 → 0 | 2 → 4 / 4 |
| Suche „whey“ | 1920 → 3188 / 1884 | 894 → 1333 / 1009 | 0 → 0,004 / 0 | 3 → 6 / 5 |

Einordnung: An Kollektion, Produkt und Suche wurde nichts geändert; die Unterschiede dort sind Streuung (z. B. Suche 3188 ms = ein Ausreißer, Wiederholung 1884 ms). TBT und lange Frames auf dem Handy schwanken stark und lassen sich keiner Änderung zuordnen. Eindeutig zuzuordnen sind: CLS der Shop-Übersicht und deren LCP.

**Tablet (768, Fast 4G, CPU 2×)**

| Seite | LCP vorher → nachher | TBT vorher → nachher | CLS | Lange Frames |
|---|---|---|---|---|
| Startseite inkl. Hero | 888 → 988 / 840 | 360 → 508 / 444 | 0 | 5 → 3 / 3 |
| Shop-Übersicht | 928 → 872 / 1064 | 96 → 153 / 196 | 0 | 1 → 0 / 1 |
| Kollektion | 956 → 1112 / 1008 | 237 → 257 / 278 | 0 | 0 → 1 / 2 |
| Produkt | 1164 → 1132 / 976 | 167 → 199 / 327 | 0 | 1 → 0 / 1 |
| Suche | 1320 → 1128 / 956 | 166 → 304 / 307 | 0 | 0 → 0 / 1 |

**Desktop (1440, Fast 4G, CPU 1×)**

| Seite | LCP vorher → nachher | TBT vorher → nachher | CLS vorher → nachher | Lange Frames |
|---|---|---|---|---|
| Startseite inkl. Hero | 880 → 816 / 780 | 204 → 123 / 80 | 0,004 → 0,002 | 3 → 1 / 0 |
| Shop-Übersicht | 716 → 808 / 728 | 7 → 3 / 3 | 0,002 → 0,001 | 1 → 0 / 0 |
| Kollektion | 804 → 1068 / 976 | 36 → 20 / 30 | 0,001 | 1 → 2 / 2 |
| Produkt | 1164 → 1048 / 980 | 4 → 10 / 3 | 0,039 → 0,005 | 0 |
| Suche | 1028 → 948 / 1000 | 0 → 14 / 25 | 0,001 | 4 → 2 / 2 |

Tablet und Desktop waren schon vorher im grünen Bereich (LCP ≤ 1,3 s, CLS ≈ 0) und bleiben es.

### Vorher / nachher – Klicks (INP, Median, Handy CPU 4×)

| Aktion | vorher | nachher | Tablet nachher (CPU 4×) | Desktop nachher |
|---|---|---|---|---|
| Sortenwechsel (Produktseite) | 120 ms | 88 ms | 120 ms | 24 ms |
| Nährwert-Akkordeon auf/zu | 120 ms | 64 ms | 104 ms | 32 ms |
| In den Warenkorb + Drawer | 184 ms | 136 ms | 152 ms | 32 ms |
| Menü öffnen – Shop-Übersicht (ohne 3D) | 136 ms | **88–96 ms** | – | – |
| Untermenü „Shop“ – Shop-Übersicht | 200 ms | **144–160 ms** | – | – |
| Menü öffnen – Startseite (3D läuft) | 272 ms | 232–280 ms | 248 ms | – |
| Suche öffnen – Startseite | 216 ms | 264 ms | 392 ms | 128 ms |
| Suche öffnen – Shop-Übersicht | 112 ms | 176 ms | – | – |
| In der Suche tippen | 56 ms | 64 ms | 144 ms | 80 ms |
| Mega-Menü Desktop (Hover „Shop“) | – | – | – | längster Frame 50 ms |

- Sortenwechsel, Akkordeon und Warenkorb habe ich nicht geändert. Sie lagen vorher und nachher unter 200 ms, die Unterschiede sind Streuung.
- Das **Menü** war laut 14 mit 256 ms die langsamste Aktion. Der Theme-Anteil ist jetzt behoben (A/B mit derselben Seite: 136 → 88 ms). Der Rest kommt vor allem von zwei Dingen:
  - Shopifys eigenem Mess-Skript `shopify-perf-kit` mit 40–180 ms je Klick. Das bindet Shopify selbst ein, das Theme kann es nicht abschalten.
  - Auf der Startseite zusätzlich vom 3D-Hero. Mit `?no3d` braucht das Menü auf der Startseite 136 statt 280 ms. Im Container liegt das an der Software-Grafik. Auf einem echten Handy mit GPU fällt der Anteil deutlich kleiner aus, nachmessen konnte ich das nicht.
- **Suche öffnen** hat sich nicht verschlechtert: An der Suche wurde nichts geändert, die Streuung liegt bei ±100 ms. Die Kosten stecken in Horizons `dialog.js` (Animation beim Öffnen).

### Umgesetzt

| # | Datei | Was | GOLD | ROT (nur committet) |
|---|---|---|---|---|
| 1 | `sections/header.liquid` | Regel `.header:has(#Details-menu-drawer-container[open]) { contain: style }` entfernt, Kommentar an ihrer Stelle. Das Umschalten löste jedes Mal eine Neuberechnung von ~1.200 Elementen aus (nachgewiesen per Trace: 1.283 → 116 Elemente). | `923d303e` | `5ad1d532` |
| 2 | `sections/ed24-shop.liquid` | Erstes Kartenbild der ersten Kategorie mit `fetchpriority="high"`. | `923d303e` | `5ad1d532` |
| 3 | `snippets/ed24-fonts.liquid` | Auf der Shop-Übersicht (`page.shop`) wird das erste Kartenbild im Kopf vorgeladen. srcset und sizes sind identisch zur Karte, es gibt keinen Doppel-Download (geprüft: eine Anfrage). Die wartenden Fonts-Änderungen in ROT bleiben erhalten. | `923d303e` | `5ad1d532` |
| 4 | `sections/ed24-shop.liquid` | `<style>`-Block vor das Markup verschoben (vorher am Ende des Abschnitts). Das behebt den Layout-Sprung. | `da1f603b` | `5ad1d532` |

Volle IDs: GOLD `923d303e4d0575c11ad44db6b9100f12144481eb`, `da1f603bcec779920c3595dacb5726bf067b5151`. ROT `5ad1d532307a3b28dd5a1fabf53332445efd124f`.

In ROT sind die wartenden Commits der Kollegen (Hero realistisch, Marken statisch, Typo) unverändert dabei. Geprüft in den Dateien: Typo-Skala, neue Hero-Bilder und das Modul sind vorhanden. Shopify meldet jetzt 11 Dateien `awaitingPublish`. Die ROT-Shop-Übersicht habe ich per `theme_screenshot` (390) geprüft: Sie rendert korrekt.

### Gemessen und verworfen (nicht ausgeliefert)
- **Schrift-Preloads Barlow 500/600 auf der Produktseite weglassen:** kein messbarer Gewinn (3 Läufe gegen 3 Kontrollläufe, beide ~3,7–3,8 s). Nicht umgesetzt.
- **3D-Hero pausieren, solange Menü oder Suche offen sind** (Änderung an `ed24-hero3d.js`): Menü 280 → 232 ms, Suche 264 → 312 ms, also kein klarer Gewinn. Vermutlich kostet im Container das Zusammensetzen der Canvas-Ebene und nicht das Zeichnen. Nicht umgesetzt, Modul unverändert (md5 `66f524b6…`).

## Screenshots / Video (`screenshots/`)
- `fluessig-hero-390.webm`: Handy 390, GOLD. Zu sehen sind Laden, Übergabe Standbild → 3D, zweimal Wischen, Scrollen bis ganz unten und zurück. Aufgenommen ohne CPU-Drosselung, weil die Videoaufnahme selbst Last erzeugt. Dabei 431 Frames, p95 17 ms, 0 Frames über 50 ms.
- `fluessig-hero-390.png`, `fluessig-hero-390-nach-wischen.png`: 3D läuft live (Zustand `live`, DPR 1,5).
- `fluessig-start-390-ende.png`: Seitenende der Startseite nach dem Durchscrollen.
- `fluessig-shop-390.png`: Shop-Übersicht nach dem Fix.
- `fluessig-menue-offen-390.png`: Handy-Menü nach dem Fix, optisch unverändert.

## Quellen
- Eigene Messungen (Playwright-Chromium, CDP-Drosselung, Traces mit Invalidation-Tracking) in der GOLD-Vorschau. Die Skripte und Rohdaten liegen nur im Scratchpad (`t20/`), flüchtig und nicht im Repo.
- Theme-Dateien von GOLD und ROT über `theme_bash`.
- Vorwissen: `13-3d-smooth.md`, `14-shop-speed-audit.md`, `17-hero-realistisch.md`, `19-typografie.md`.

## Unsicher / Platzhalter
- **Keine echten Geräte, kein WebKit/iOS-Safari.** Touch wird mit Mausrad-Fling und CDP-Touch nachgestellt, WebGL läuft in Software. Der Layout-Sprung der Shop-Übersicht hängt am Netz und nicht am Gerät: Der Fix wirkt überall.
- **Vorher-Werte für Tablet und Desktop** sind nur ein Lauf. Diese Seiten waren schon vorher gut und wurden dort nicht gezielt verändert.
- **ROT ist nicht im Browser gemessen.** Die ROT-Vorschau zeigt nur den veröffentlichten Stand. Geprüft habe ich die Dateien und einen `theme_screenshot`. Der Code ist in beiden Themes gleich.
- Der Vorlade-Link der Shop-Übersicht nimmt die Kategorie `eigenmarke`, denn sie steht in `page.shop.json` an erster Stelle. Wird die Reihenfolge im Editor geändert, lädt der Link das falsche Bild vor. Die Seite geht dabei nicht kaputt, sie verliert nur den Vorteil. Der Handle steht als Kommentar in `snippets/ed24-fonts.liquid`.

## Für Kollegen
- **Chef / Tim, vor dem Veröffentlichen von ROT:** Ein Publish bringt jetzt 11 wartende Dateien live, also Hero, Marken, Fonts, Typo, Passwortseite, index.json und zusätzlich diese drei: `header.liquid`, `ed24-shop.liquid`, `ed24-fonts.liquid`. Vorher bitte die GOLD-Vorschau auf dem echten iPhone ansehen: Menü auf/zu, Shop-Übersicht langsam laden (z. B. im Mobilfunk).
- **Webentwickler / alle, die Abschnitte bauen:** `<style>` immer **vor** das Markup eines Abschnitts setzen, nicht ans Ende. Bei langen Abschnitten (Karten-Raster, Listen) malt der Browser sonst auf langsamem Netz erst ungestylt und springt dann. Die anderen `ed24-*`-Abschnitte habe ich darauf nicht einzeln geprüft, gemessen wurde CLS ≈ 0 auf Start, Kollektion, Produkt und Suche.
- **Horizon-Regeln mit `:has()` auf großen Containern** (Header, body) können teure Neuberechnungen auslösen. Bei neuen Regeln lieber eine Klasse setzen als `:has(...[open])`.
- **Offene Punkte (nicht im Theme lösbar bzw. eigener Auftrag):**
  1. Produktseite Handy Slow 4G ~4 s LCP: Hier konkurrieren die Bezahlknöpfe (`portable-wallets`, 96 KB, hohe Priorität), „Mit Shop anmelden“, Web-Pixel und Perf-Kit mit dem Foto. Ob „Mit Shop anmelden“ nötig ist, bleibt Tims Entscheidung (siehe 14, Empfehlung 1). Möglich wäre auch ein kleineres Produktfoto auf dem Handy (832 statt 1200 px, ca. −30 KB). Das ist Horizon-Gebiet, der Effekt wäre klein, und das Foto wäre auf 3×-Displays etwas weicher. Nicht umgesetzt.
  2. `shopify-perf-kit` kostet 40–180 ms je Klick auf dem gedrosselten Handy. Das kommt von Shopify.
  3. Die Suche öffnet in 130–260 ms (Horizon `dialog.js`). Ohne Umbau der Horizon-Dialoge lässt sich das nicht weiter senken.
  4. Der Shop lädt auf jeder Seite rund 40 einzelne Horizon-Modul-Skripte. Das ist ein eigener Auftrag (JS-Inventur), siehe 13 und 14.
- Vom Kunden wird nichts Neues gebraucht.
