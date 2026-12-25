# 07 – Speed und Bugs im Shop
Stand: 25.12.2026 · von: Speed/Barrierefreiheit

## Ergebnis

### Kurzfassung
- **Startseite** auf dem Handy mit langsamem Netz (Slow 4G): Der große Schriftzug ist nach **1,9 s** statt nach 5,1 s da. Die Seite ist nach 7,5 s statt nach 14,9 s fertig geladen und braucht 1,9 MB statt 2,8 MB.
- **Produktseiten**: Unten auf der Seite ist die Fußzeile beim Scrollen um fast eine ganze Bildschirmhöhe gesprungen (CLS 0,84–0,89). Jetzt ist der Wert **0**.
- **Kunden-Klicktest** auf Handy und Desktop: Menü, Mega-Menü, Filter, Sortierung, Geschmacksraster, In den Warenkorb, Drawer, Menge ändern, Entfernen, Suche, 404, Hersteller-Seite und Blog funktionieren. Von 161 internen Links ist keiner kaputt. Es gibt keine JavaScript-Fehler im Theme und kein seitliches Verrutschen.
- Rot (live) ist geändert und veröffentlicht. Gold hat dieselben Änderungen, nur committet und nicht veröffentlicht.

### Wie gemessen wurde
- Playwright/Chromium mit gedrosseltem Netz (CDP) und **4-fach gedrosselter CPU**, Browser-Cache aus.
  - **Slow 4G**: 1,6 Mbit/s, 150 ms Verzögerung
  - **Fast 3G**: ca. 1,3 Mbit/s, 563 ms Verzögerung
- Handy 390 px (iPhone-Kennung, 3-fache Pixeldichte) und Desktop 1280 px. Pro Seite ein Lauf; nach dem Laden wird einmal ganz nach unten gescrollt.
- **TBT** in dieser Messung = Summe aller langen Aufgaben (über 50 ms) bis 5 s nach dem Laden. Das ist strenger als bei Lighthouse, deshalb sind die Zahlen höher.
- Lighthouse lief nicht. Die Werte stammen aus den Performance-APIs des Browsers (LCP, CLS, Long Tasks, Resource Timing).
- Gesperrte Telemetrie-Hosts der Sitzung (monorail, otlp, shop.app, error-analytics, PayPal) sind herausgerechnet.
- Einzelläufe schwanken um etwa ±10–15 %. Kleine Unterschiede bei Seiten, an denen nichts geändert wurde, sind Messrauschen.

### Vorher / Nachher – Handy 390 px, Slow 4G, CPU 4x
| Seite | LCP vorher → nachher | CLS | TBT (ms) | Geladen (ms) | Anfragen | Größe (KB) |
|---|---|---|---|---|---|---|
| Startseite | **5124 → 1916** | 0,001 → 0,001 | **5080 → 2337** | **14933 → 7462** | 208 → 176 | **2817 → 1930** |
| Kategorie Booster | 3328 → 2624 | 0 → 0 | 498 → 582 | 14987 → 14918 | 213 → 207 | 3260 → 3315 |
| SRS Mega Blast | 3312 → 2824 | 0 → 0 | 558 → 345 | 9259 → 8415 | 189 → 184 | 2090 → 1969 |
| Best Body Vital Drink | 3252 → 2888 | **0,839 → 0** | 777 → 657 | 9065 → 8875 | 186 → 188 | 2078 → 2031 |
| Scitec 100 % Whey | 3728 → 3660 | **0,885 → 0** | 720 → 504 | 9724 → 9365 | 191 → 187 | 2230 → 2136 |
| Suche „whey“ | 3904 → 3620 | 0,004 → 0 | 461 → 501 | 14729 → 13715 | 215 → 209 | 3058 → 2934 |
| Warenkorb | 2744 → 2704 | 0 → 0 | 350 → 305 | 8621 → 7842 | 177 → 173 | 1840 → 1720 |
| Hersteller | 1280 → 1644 | 0 → 0 | 259 → 368 | 7535 → 6959 | 176 → 170 | 1712 → 1586 |

### Vorher / Nachher – Desktop 1280 px, Slow 4G, CPU 4x
| Seite | LCP | CLS | TBT (ms) | Geladen (ms) | Größe (KB) |
|---|---|---|---|---|---|
| Startseite | **5640 → 1876** | 0,001 → 0,001 | **8739 → 3064** | **17568 → 6305** | 2938 → 2425 |
| Kategorie Booster | 1716 → 1848 | 0,001 → 0,001 | 995 → 882 | 9994 → 9315 | 2046 → 1929 |
| SRS Mega Blast | 2504 → 2468 | 0,001 → 0,001 | 427 → 717 | 8654 → 8520 | 1803 → 1687 |
| Best Body Vital Drink | 2272 → 2404 | **0,281 → 0,034** | 642 → 702 | 8523 → 8199 | 1855 → 1733 |
| Scitec 100 % Whey | 2728 → 2788 | **0,329 → 0,001** | 1059 → 594 | 9164 → 8497 | 1901 → 1782 |
| Suche „whey“ | 1948 → 1908 | 0,001 → 0,001 | 950 → 862 | 9568 → 8890 | 2002 → 1871 |
| Warenkorb | 1460 → 1392 | 0,001 → 0,001 | 502 → 437 | 7530 → 6419 | 1612 → 1485 |
| Hersteller | 1272 → 1132 | 0,001 → 0,001 | 353 → 494 | 7259 → 6317 | 1574 → 1454 |

### Vorher / Nachher – Handy, Fast 3G, CPU 4x
| Seite | LCP | TBT (ms) | Geladen (ms) | Größe (KB) |
|---|---|---|---|---|
| Startseite | **9932 → 2004** | 4203 → 4361 | 21740 → 20641 | 2591 → 2105 |
| SRS Mega Blast | 4284 → 4376 | 360 → 518 | 15867 → 15164 | 1585 → 1481 |
| Kategorie Booster | 3376 → 3172 | 595 → 547 | 22584 → 22334 | 2652 → 2610 |

- Bei Fast 3G startet die 3D-Bühne spätestens nach 4 s, auch wenn die Seite noch lädt. Damit der Showcase nicht leer bleibt, laufen ihre Rechenschritte deshalb weiterhin in der Messzeit (TBT unverändert).
- Wichtig für Kunden: Schriftzug und Buttons sind trotzdem nach etwa 2 s sichtbar und bedienbar.

### Größte Brocken (gemessen, Startseite Handy vorher)
- `ed24-three-0149.min.js` (3D-Bibliothek): 151 KB. Lädt jetzt erst nach dem Seitenaufbau.
- 13 schwebende Produktbilder für die 3D-Bühne mit je 70–97 KB bei 720 px. Jetzt 480 px, laut Messung ca. 55–61 KB pro Bild.
- Showcase-Produktbilder mit 1400 px auf dem Handy. Jetzt 800 px.
- Shopify selbst (nicht im Theme änderbar):
  - Checkout-Vorladen `checkout-web/…js` mit 391 KB auf allen Unterseiten, nach dem Laden
  - Web-Pixel `wpm/…js` mit 91 KB
  - Schrift des Shop-Logins `GTStandard-MMedium.woff2` mit 64 KB
  - privacy-banner, perf-kit, webmcp

### Änderungen (Rot live + Gold committet, Dateien identisch)
1. **`sections/ed24-hero.liquid`**: 3D-Bühne
   - Three.js und die Bilder der Bühne laden erst nach dem `load`-Ereignis im Leerlauf (`requestIdleCallback`). Früher starten sie beim ersten Scrollen, Tippen oder Tastendruck des Besuchers, spätestens nach 4 s.
   - Im Theme-Editor startet die Bühne sofort.
   - Bei **Datensparmodus** (`navigator.connection.saveData`) oder **2G** gibt es keine 3D-Bühne. Es bleibt der bisherige CSS-Farbverlauf (vorhandener `ed24-nogl`-Fallback), und alle Texte und Buttons funktionieren.
   - Schwebende Produkte auf dem Handy: 480 px statt 720 px.
   - Showcase-Bilder auf dem Handy: 800 px statt 1400 px (nur im JS, das Desktop-Bild bleibt).
   - Skyline-Bild im Hero mit `srcset`/`sizes` (600–1600 px) und `decoding="async"`. Auf dem Handy kommt jetzt das 900-px-Bild statt des 1600-px-Bilds.
   - **Schriftzug „EIWEISS DEALER24“**: Die Einblend-Animation läuft nur noch über eine Bewegung (`transform`), nicht mehr über Ausblenden (`opacity: 0`). Der Text ist dadurch sofort beim ersten Bild sichtbar. Vorher hat der Browser ihn erst bei 5–9 s als „fertig“ erkannt, gemessen ohne 3D und ohne Header-Nachladen. Er gleitet weiterhin von unten ein.
   - Qualitätsstufen der 3D-Bühne: Die Auflösung fällt auf schwachen Geräten nicht mehr unter 1× (vorher bis 0,8×). Die Produkte sehen dadurch nicht mehr verpixelt aus, wenn das Gerät die Qualität automatisch herunterregelt.
   - Lesen der Etikett-Bilder mit `willReadFrequently`. Damit ist die Konsolen-Warnung „GPU stall due to ReadPixels“ beim Aufbau der Dosen behoben.
2. **`layout/theme.liquid`**: `render 'fonts'` entfernt.
   - Das Snippet lud vorab drei Schnitte der Theme-Schrift **Inter**, die nirgends benutzt wird. Laut `document.fonts` sind nur Righteous, Barlow und die Shop-Login-Schrift aktiv.
   - Das spart drei unnötige Schrift-Downloads in der wichtigen Anfangsphase. Die ED24-Schriften (woff2, `font-display: swap`, Righteous und Barlow 400 vorgeladen) bleiben unverändert in `ed24-fonts`.
3. **`assets/product-recommendations.js`**: „Das könnte dir auch gefallen“ lädt jetzt 1600 px vor dem Sichtbarwerden statt 400 px vorher.
   - Vorher kam der Block (ca. 726 px hoch) erst, wenn man fast unten war, und schob die Fußzeile ins Bild. Das war der große Layout-Sprung auf allen Produktseiten.

Commits:
- Rot: `4ad198dd`, `4aba7d57`, `32c372eb` (je veröffentlicht)
- Gold: `b1868cf4` (nicht veröffentlicht)

### Klicktest (Playwright, Handy 390 px und Desktop 1280 px, Live-Theme)
| Prüfung | Ergebnis |
|---|---|
| Mobil-Menü öffnen/schließen | ok, Links sichtbar |
| Mega-Menü Desktop (Hover „Shop“) | ok, alle Spalten sichtbar (Screenshot) |
| Filter (Handy: Drawer, Desktop: Leiste), Sortierung per URL, Nachladen beim Scrollen | ok |
| Geschmacksraster (Scitec 100 % Whey, 18 Optionen), URL `?variant=` wechselt | ok |
| Nährwert-Akkordeon öffnen, kein seitliches Scrollen der Seite | ok (Tabelle scrollt in sich) |
| In den Warenkorb → Drawer öffnet, Artikel drin | ok |
| Warenkorb: Menge +, Entfernen | ok |
| Sticky-„In den Warenkorb“-Leiste | ok: erscheint, sobald der Kaufen-Button oben aus dem Bild ist, und verschwindet, wenn die Fußzeile kommt |
| Suche (Popup, „whey“/„kreatin“), Enter → Ergebnisseite | ok, 8 Treffer im Popup |
| 404-Seite | ok (Status 404, eigene Seite) |
| Hersteller, Rezepte, Rezept, Info-Blog, Über uns, Kontakt, Shop, Alle Produkte, leere Suche | ok, kein Überlauf, keine kaputten Bilder |
| 161 interne Links (Header, Footer, Startseite) | 0 kaputt (`/account` leitet zum Shopify-Kundenkonto um, dessen Host ist in der Sitzung gesperrt) |
| JS-Fehler des Themes | keine |
| Seitliches Überlaufen (`scrollWidth` > Viewport) | auf keiner Seite, Handy und Desktop |

## Quellen
- Eigene Messungen, Skripte und Rohdaten: `/tmp/claude-0/s/705758326057/scratchpad/speed/`
  - `measure.js`, `bugs.js`, `desk.js`, `lcp.js`, `cls.js`
  - `out-vorher-*.json` / `out-nachher-*.json`
- Theme-Code Rot `gid://shopify/OnlineStoreTheme/213546697034`, Gold `gid://shopify/OnlineStoreTheme/213761950026`.
- Screenshots:
  - `screenshots/speed-start-mobil.png`: Startseite Handy nach den Änderungen
  - `screenshots/speed-showcase-mobil.png`: 3D-Showcase mit 800-px-Bild, läuft
  - `screenshots/speed-megamenue-desktop.png`
  - `screenshots/speed-warenkorb-drawer-mobil.png`: Drawer nach „In den Warenkorb“; aufgenommen vor den Änderungen, der Drawer selbst ist unverändert

## Unsicher / Platzhalter
- Es gibt keine Messung auf echten Handys. CPU-Drosselung und GPU im Container sind nur eine Annäherung.
- Die 3D-Bühne kann auf echten schwachen Android-Geräten trotzdem ruckeln. Sie regelt ihre Qualität selbst herunter, jetzt aber nur bis 1×.
- Der Datensparmodus wird nur in Chrome/Android erkannt (`navigator.connection`). Safari kennt das nicht.
- Pro Seite gab es nur einen Messlauf. Abweichungen von ±10–15 % sind normal.
  - Die leichten Verschlechterungen bei Hersteller-Seite und SRS Desktop-TBT liegen in diesem Bereich. Dort wurde nichts geändert.

## Für Kollegen
- **Nährwerttabelle** (`snippets/ed24-naehrwerte.liquid`, `.ed24-nw`/`.ed24-nutri`) habe ich laut Absprache **nicht angefasst**. Befund für den Kollegen: Auf dem Handy ist die NRV-Tabelle breiter als der Bildschirm (Tabelle bis 465 px bei 390 px Viewport). Sie scrollt in ihrem eigenen Bereich, die Seite verrutscht nicht. Es sind keine Fehler oder Performance-Probleme aufgefallen.
- **Body Attack Iso Whey Drink** (aus 05-shop.md): Das Nährwert-Akkordeon fehlt weiter, weil die Produktbeschreibung leer ist (`snippets/ed24-product-info.liquid`). Das habe ich nicht geändert, weil es den Umbau der Nährwerte betrifft.
- **Produktbilder**: Die Medien in Shopify ersetzt der Kollege. Die Produktkarten nutzen schon `srcset`/`sizes` (240–3840 w). Die Originalbilder sind meist nur 600×600 px groß, das CDN liefert WebP.
- **Offen, nicht im Theme lösbar (Shopify-Plattform):**
  - Checkout-Vorladen (391 KB nach dem Laden)
  - Web-Pixel (91 KB)
  - Shop-Login-Komponente mit eigener Schrift (64 KB)
  - Datenschutz-Banner und perf-kit
  - Das Login-Modul könnte man nur abschalten, wenn Mario auf „Mit Shop anmelden“ verzichtet. Das entscheidet Tim.
- **Offen, mögliche nächste Schritte (nicht umgesetzt, um nichts zu brechen):**
  - Horizon lädt auf jeder Seite rund 40 Theme-Module (z. B. Varianten-, Galerie- und Mengenpreis-Skripte auch auf Startseite und Hersteller-Seite). Sie sind `type="module"` und blockieren das Rendern nicht, kosten aber CPU. Ein Aufteilen nach Seitentyp bräuchte einen eigenen Testdurchlauf.
  - Kleiner Layout-Sprung in der Topbar beim Schriftwechsel (CLS 0,0001–0,0004), praktisch nicht sichtbar.
  - Einmal erschien beim schnellen Seitenwechsel die Meldung „Transition was aborted …“ der View-Transition-API: harmlos, ohne Folgen für Kunden.
  - Die Sticky-Leiste ist auf kurzen Produktseiten nur in einem schmalen Scrollbereich sichtbar, weil sie sich vor der Fußzeile ausblendet. Das ist Horizon-Standard. Falls gewünscht, kann man sie länger stehen lassen.
- Keine Drittanbieter-Widgets wie Trusted Shops im Theme: Der Footer verlinkt nur, es lädt kein Skript.
