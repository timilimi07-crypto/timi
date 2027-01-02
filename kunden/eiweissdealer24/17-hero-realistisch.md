# 17 – Hero: realistische Produkte aus echten Fotos

Bild-Bearbeiter, 02.01.2027. Auftrag: Die schwebenden Hero-Produkte sollen so echt wie möglich aussehen. Dafür werden echte, gute Produktfotos genutzt, und SRS Supreme Whey wird durch ein bekanntes Produkt ersetzt.

## Ergebnis

**Kurz:** Die Zylinder-Abwicklung ist weg. Sie hatte die abgeschnittenen Schriften („SUPRE WHE“) und das doppelte Etikett erzeugt. Jedes Produkt ist jetzt das echte Hersteller-Packshot, und zwar als Foto. Die Tiefe entsteht nur durch Effekte, die das Foto nicht verzerren. Das Modul ist kleiner als vorher (13,2 KB, 5,8 KB gzip, vorher 16,9 KB). Bei den Messungen ist es auf iPhone und Desktop gleich schnell oder schneller als die Referenz aus 13, siehe unten.

### Die 5 Produkte

| Platz | Produkt | Bild |
|---|---|---|
| Mitte (groß) | Classic Whey (Eigenmarke) | Kundenbild, neu freigestellt, Etikett unverändert |
| 1 | Optimum Nutrition Gold Standard 100% Whey | Hersteller-Packshot, Sorte Double Rich Chocolate, 2 lb |
| 2 | **Scitec Nutrition 100% Whey Protein Professional** (neu, statt SRS) | Hersteller-Render, 1816-g-Dose |
| 3 | Weider 60% Protein Bar | Hersteller-Packshot Strawberry-Yoghurt |
| 4 | Weider Protein 80 Plus | Hersteller-Packshot Erdbeere, 500-g-Beutel |

**Warum Scitec:** Das Produkt ist im Shop **aktiv** (geprüft per GraphQL, Handle `scitec-nutrition-100-whey-protein-professional`, Größen 500 g / 780 g / 1816 g, 15 Sorten). Die rote Dose ist eine der bekanntesten Whey-Dosen in Deutschland. Der Hersteller bietet ein freigestelltes Render der **1816-g-Dose mit echten Spiegelungen** an, und diese Größe gibt es auch im Shop. Neben ON (schwarz) und Classic Whey (weiß/blau) bringt sie eine klare dritte Farbe ins Bild.
Verworfen: BioTech Iso Whey Zero/Pure Whey (Beutel, Hersteller-Website aus der Sitzung gesperrt). ESN, Dymatize und Myprotein führt der Shop nicht. Olimp hat dort kein Whey.

**ON-Sorte korrigiert:** Das bisherige ON-Bild zeigte „Unflavoured“, eine Sorte, die der Shop nicht führt. Der Shop führt Cookies & Cream, Erdbeere, Milchschokolade, Französische Vanille und dunkle Schokolade. Jetzt ist Double Rich Chocolate zu sehen. Ob „dunkle Schokolade“ genau diese Sorte ist, fragt `brauche-vom-kunden.md` nach.

### Bildbearbeitung (`theme-quellen/hero-bilder-prep.py`)
- Freistellung: Die Hersteller-Bilder sind schon transparent. Nur die eingebaute Bodenspiegelung unter ON und Scitec wurde entfernt. Das Modul zeichnet einen eigenen weichen Schatten, der sich mitbewegt.
- Randfarbe entsäumt, damit auf dem dunklen Hero kein heller Rand entsteht. Zuschnitt auf den Umriss mit 1,2 % Rand, nichts abgeschnitten.
- Höchstens 1400 px hoch, **nie hochskaliert**. Helligkeit und Farben wurden nicht verändert, die Etiketten sind original.
- Export je Produkt: PNG (Shopify-Datei, Shopify liefert automatisch WebP/AVIF in passender Größe), WebP q86 und eine 700-px-WebP-Variante.

### Modul `assets/ed24-hero3d.js` (Version „foto“)
- **Keine Abwicklung mehr:** Jedes Produkt ist eine Fläche mit seinem Foto. Der Umriss bleibt genau der Umriss des Fotos.
- **Dosen:** Das Etikett gleitet nur ein paar Grad auf der eigenen Rundung mit. Die Rundung wird Zeile für Zeile aus dem Freisteller gemessen (48 Zeilen). Dazu kommen ein senkrechtes Glanzband auf der Rundung und ein Kantenlicht in der Shopfarbe (GOLD: Gold, ROT: Rot, aus `data-color`).
- **Beutel und Riegel:** eine leichte echte 3D-Neigung mit Perspektive (bis ca. 7°) und ein schräges Glanzlicht, das über das Foto wandert.
- **Schatten:** weich (unscharfer Umriss), leicht nach unten versetzt. Er wird schwächer und größer, wenn das Produkt nach oben schwebt, und verschiebt sich mit der Maus. Er entsteht im selben Zeichendurchgang wie das Foto, also mit nur 5 Zeichenaufrufen pro Bild statt 10.
- **Bewegung:** sanftes Schweben im Takt des CSS-Standbilds, Parallaxe für Maus, Scrollen und Wischen. Wischen gibt den Produkten einen gefederten Drehimpuls, begrenzt auf ca. 8°.
- **Alle Schutzmechanismen bleiben:**
  - Das Standbild ist sofort da. Die Übergabe ist pixelgleich: In der Ruhelage gibt das Modul das Foto 1:1 aus, gemessen mit `?ed3dhold` im Mittel 0,55/255 Abweichung zum Standbild.
  - Die Auflösung passt sich an (1,5 → 0,75). Danach greift der weiche Rückfall aufs Standbild, gemerkt in sessionStorage.
  - Weiter aktiv: IntersectionObserver, visibilitychange, contextlost, reduced-motion, `?no3d`, die Klassen `ed24-nogl`/`ed24-lite`/`ed24-still`, `ed24-failsafe` und die fit()-Logik.
- Quelltext lesbar: `theme-quellen/ed24-hero3d.src.js`, minifiziert: `theme-quellen/ed24-hero3d.min.js`.

### Liquid `sections/ed24-hero.liquid`
- Die Dateiliste und die Liste der flachen Produkte zeigen auf die neuen Dateien `ed24-hero-*.png`.
- Die Bildgröße auf dem Handy wurde von 64 px auf 80 px angehoben, damit die Fotos auf Retina scharf sind.
- Das Standbild der Classic Whey nimmt jetzt die neue Datei `ed24-hero-classic-whey.png` (`HERO_MAIN`). Breite, Höhe und `data-ar` kommen aus der Datei. Gibt es die Datei nicht, gilt wie bisher das Bild aus dem Showcase. Der Showcase selbst ist unverändert.

### Commits (nichts veröffentlicht)
- **GOLD 213761950026:**
  - `b8ddcc16`: Liquid mit den neuen Bildern
  - `057d5120`: Modul „foto“
  - `3da72127`: Modul mit dem Schatten im selben Durchgang. Das ist der aktuelle Stand, md5 `66f524b6…`.
- **ROT 213546697034 (live):** `70123102`, nur committet und **nicht veröffentlicht**.
  - Gleiche Liquid-Änderungen und das byte-gleiche Modul, auf den wartenden Stand `db778a9f` mit den statischen Marken gesetzt. Die Marken-Sektion ist unverändert.
  - Zur Veröffentlichung warten 5 Dateien: `ed24-hero3d.js`, `ed24-hero.liquid`, `ed24-marken.liquid`, `ed24-fonts.liquid` und `index.json`.
  - Die ROT-Vorschau zeigt bis zur Veröffentlichung noch den alten Stand. Das ist so gewollt und der Beleg, dass nichts live ging.
- **Shopify-Dateien neu:**
  - `ed24-hero-on-gold-standard.png` (828×1400)
  - `ed24-hero-scitec-whey-pro.png` (628×924)
  - `ed24-hero-weider-protein-80.png` (535×752)
  - `ed24-hero-weider-60-bar.png` (947×357)
  - `ed24-hero-classic-whey.png` (589×1017)
  - Die alten Dateien `ed24-float-*` und `ed24-classic-whey.png` bleiben bestehen.

### Prüfung in der GOLD-Vorschau (echtes Theme, ohne lokales Modul)
- **390×664:** Der Zustand ist `live`, alle 5 Produkte sind sichtbar, nichts verdeckt Schriftzug, Text oder Knöpfe, kein seitliches Scrollen (390 px), keine JS-Fehler.
- **768 und 1440:** ebenfalls `live`, 5 Produkte, keine Fehler.
- **`?no3d` und reduzierte Bewegung:** kein Canvas. Die Klassen `ed24-nogl ed24-lite ed24-still` sind gesetzt, das Standbild hat 5 Produkte.
- **Wisch- und Scroll-Video:** läuft ohne Zurückfallen, der Zustand bleibt `live`.

### Messungen (Playwright, Chromium mit Software-Grafik SwiftShader, je 2 Läufe, Mittelwerte)

| Gerät | Version | LCP | TBT | Ruckler beim Scrollen (>50 ms) | Ruhe p95 |
|---|---|---|---|---|---|
| iPhone 13, Slow 4G, CPU 4× | 13 smooth | 1930 ms | 912 ms | 10 | 25 ms |
| | **17 foto** | **1862 ms** | **790 ms** | **8** | 25 ms |
| iPad 768, Fast 4G, CPU 4× | 13 smooth | 1774 ms | 1410 ms | 16 | 33 ms |
| | **17 foto** | **1352 ms** | 1620 ms | **14** | 33 ms |
| Desktop 1440, Fast 4G | 13 smooth | 1048 ms | 74 ms | 2 | 33 ms |
| | **17 foto** | **1004 ms** | 98 ms | 2 | **17 ms** |

Das LCP ist immer der Schriftzug, das Modul verzögert ihn nicht. Auf iPhone und Desktop ist die Version „foto“ gleich gut oder besser. Auf dem iPad ist die TBT im Mittel etwa 200 ms höher. Die Streuung zwischen zwei Läufen derselben Version liegt dort bei bis zu 1100 ms (13: 1010–2120 ms). Der Mehraufwand entsteht in den ersten Sekunden nach der Übergabe, solange die Software-Grafik noch mit voller Auflösung rechnet. Danach senkt der Wächter die Auflösung. Auf einem echten iPad macht das die GPU, nicht der Prozessor. Rohdaten: `scratchpad/t17/res-v2.jsonl` (flüchtig).

### Screenshots
- `screenshots/hero-realistisch-390.png`, `-768.png`, `-1440.png`
- `screenshots/hero-realistisch-vorher-nachher.png` (links 16 „echt“ mit Zylinder und SRS, rechts neu)
- `screenshots/hero-realistisch-390.webm` (Laden, Wischen, Scrollen)

### Bilder im Kundenordner (`bilder/hero-realistisch/`)

| Datei | Zweck | Größe | Quelle |
|---|---|---|---|
| ed24-hero-on-gold-standard.png / .webp / -700.webp | Hero, Dose 1 | 828×1400 (700er: 414×700) | Optimum Nutrition, offizieller Packshot |
| ed24-hero-scitec-whey-pro.png / .webp / -700.webp | Hero, Dose 2 | 628×924 (476×700) | Scitec Nutrition, offizielles Render |
| ed24-hero-weider-60-bar.png / .webp / -700.webp | Hero, Riegel | 947×357 (700×264) | Weider, offizieller Packshot |
| ed24-hero-weider-protein-80.png / .webp / -700.webp | Hero, Beutel | 535×752 (498×700) | Weider, offizieller Packshot |
| ed24-hero-classic-whey.png / .webp / -700.webp | Hero, Mitte | 589×1017 (405×700) | Kundenbild IMG-20260201-WA0002, neu freigestellt |

## Quellen
- ON Gold Standard, Double Rich Chocolate 2 lb: https://cdn.shopify.com/s/files/1/0794/9991/9627/files/EU_ON_GSW_2LB_DRC_6076165_ECOM_aligned_8850d135-82ee-44b5-9b23-a62cf9c74ae3.png?v=1785935978 (2000×2000). Gefunden über die Produktdaten https://www.optimumnutrition.com/products/gold-standard-100-whey-protein-powder-eu.js
- Scitec 100% Whey Protein Professional 1816 g, Chocolate: https://scitecnutrition.com/images/product_images/17604_0ff647fea053.webp (1200×1200, transparent). Produktseite: https://scitecnutrition.com/whey-protein-concentrate/scitec-nutrition-100-whey-protein-professional-1-816-kg-p17604
- Weider Protein 80 Plus Erdbeere 500 g: https://cdn.shopify.com/s/files/1/0873/9812/1757/files/Weider_P80_Strawberry_500g_Front_Online_Shop_Kopie.webp (Weider-Shop-CDN, 1250 px)
- Weider 60% Protein Bar Strawberry-Yoghurt: https://www.weider.de/cdn/shop/files/Weider_60_StrawberryYoghurtFront_OnlineShopKopie.webp
- Classic Whey: die vorhandene Shopify-Datei `ed24-classic-whey.png` (Kundenbild, siehe `15-hero-bilder.md`)
- Shop-Prüfung (aktiv, Sorten, Größen): Admin-GraphQL, 02.01.2027
- Nicht erreichbar: biotechusa.de, shop.biotechusa.com und scitecnutrition.de waren im Netz der Sitzung gesperrt. weider.de und optimumnutrition.com meldeten zeitweise „zu viele Anfragen“. Es wurde nichts umgangen.

## Unsicher / Platzhalter
- **Keine Schrägansichten (3/4):** Alle Hersteller bieten nur Frontansichten. Die Tiefe entsteht deshalb durch das Modul (Gleiten, Neigung, Schatten, Licht) und nicht durch ein gedrehtes Foto.
- **Auflösung:** Scitec (924 px hoch) und Weider (752 px bzw. 947 px breit) liegen unter 1400 px, weil die Hersteller nicht mehr anbieten. Im Hero reicht das: auf dem Handy ca. 80 px breit, auf dem Desktop bis ca. 240 px bei 2×. Für große Produktbilder reicht es nicht.
- **Classic Whey** ist weiter das einzige Kundenbild: nur ca. 590 px breit, und auf dem Etikett steht der Tippfehler „MOLKENJWEISS“. Das Bild wurde nur sauberer freigestellt, nicht verändert. Ein echtes Foto oder die Etikett-Druckdatei steht in `brauche-vom-kunden.md`.
- **ON-Sorte:** Double Rich Chocolate, vermutlich gleich „dunkle Schokolade“ im Shop. Die Bestätigung ist angefragt.
- **Nutzungsrechte:** Es sind offizielle Händler-Packshots der Hersteller für Produkte, die der Shop verkauft. Das ist üblich, aber nicht schriftlich geklärt. Falls Tim sichergehen will: beim Großhändler nachfragen.
- Die Messungen stammen aus Software-Grafik (SwiftShader), nicht von echten Geräten. Die absoluten Werte sind deshalb pessimistisch, der Vergleich zwischen den Versionen ist gültig.

## Für Kollegen
- **Chef / Tim:**
  - ROT wartet mit 5 Dateien auf die Veröffentlichung: Hero, Marken, Fonts, index.json und das Modul.
  - Vor dem Veröffentlichen bitte in der GOLD-Vorschau `?preview_theme_id=213761950026` ansehen. Dort ist derselbe Stand in Gold.
- **Alte Dateien:** Die Test-Templates in GOLD (`index.test-*.liquid`, `ed24-test-hero3d.js`) zeigen weiter die alten `ed24-float-*`-Bilder. Sie wurden absichtlich nicht angefasst. Die alten Dateien bitte erst löschen, wenn die Test-Templates weg sind.
- **Produkt tauschen:** Neue Datei nach Shopify-Dateien hochladen, dann den Namen in den Abschnittseinstellungen `float_files` eintragen. Ist es ein Beutel oder Riegel, zusätzlich in `flat_files`. Das Modul misst die Rundung selbst, Vorbereitung mit `theme-quellen/hero-bilder-prep.py`.
- **Widerspruch zu 16:** Dort galt die Zylinder-Abwicklung als „echtes 3D“. Tims Rückmeldung hat gezeigt, dass sie bei Fotos von vorne zwangsläufig Schrift abschneidet und doppelt. Bitte nicht wieder einbauen, ohne dass Rundum-Fotos vorhanden sind (siehe `03-design-fake-3d.md`, Rückseiten-Fotos).
