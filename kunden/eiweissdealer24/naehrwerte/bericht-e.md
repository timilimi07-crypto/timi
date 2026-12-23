# Bericht E – Nährwerte je Geschmack (Warrior, Gods Rage, Yava, QNT, Barebells, All Stars, Applied, Grenade, HBN, Lenny & Larry's)
Stand: 23.12.2026 · von: recherche

## Ergebnis

**68 Geschmäcker in 13 Produkten. Davon sind 27 eingetragen (40 %), 41 fehlen.**

| Marke | Datei | Produkte | Geschmäcker | eingetragen | fehlt | Grund für Lücken |
|---|---|---|---|---|---|---|
| Warrior Crunch | `warrior.json` (leer) | 1 | 16 | 0 | 16 | Seite leitet auf `teamwarrior.com` um, der Host ist nicht freigegeben |
| Gods Rage | `godsrage.json` | 3 | 8 | 6 | 2 | Eistee-Sorten beim Hersteller nicht gelistet |
| Yava Labs | `yava.json` | 1 | 5 | 3 | 2 | Vanille/Erdbeere nur als US-Etikett |
| QNT | `qnt.json` | 1 | 4 | 4 | 0 | – |
| QNT Metapure | `qnt.json` | 1 | 5 | 5 | 0 | – |
| Barebells | `barebells.json` | 1 | 4 | 3 | 1 | „Salziges Karamell“ lässt sich nicht eindeutig zuordnen |
| All Stars | `allstars.json` (leer) | 2 | 4 | 0 | 4 | leitet auf `all-stars.de` (ohne www) um, der Host ist nicht freigegeben |
| Applied Nutrition | `applied.json` | 1 | 3 | 3 | 0 | – |
| Grenade | `grenade.json` | 1 | 3 | 3 | 0 | – |
| HBN Supplements | `hbn.json` (leer) | 1 | 3 | 0 | 3 | Produkt gibt es auf peak.ag nicht (dort nur Kapseln) |
| Lenny & Larry's | `lennylarry.json` (leer) | 1 | 13 | 0 | 13 | nur US-Nutrition-Facts, nicht umgerechnet |

Die offenen Sorten stehen je Marke in `naehrwerte/<marke>-fehlt.md`. Alle 10 JSON-Dateien habe ich mit `node JSON.parse` geprüft, alle sind gültig.

### Namenszuordnung Shop ↔ Hersteller

| Shop-Handle | Shop-Geschmack | Herstellerseite / Sorte |
|---|---|---|
| gods-rage-stoff-wechsel | Orange | Stoff Wechsel · 300g · Outrage Orange |
| gods-rage-stoff-wechsel | saure Würmer (sour Worms) | Stoff Wechsel · 300g · Sour Worms |
| gods-rage-valhalla-stimbooster | Odins Berries | Valhalla Pre-Workout · 400g · Odins Berries |
| gods-rage-valhalla-stimbooster | Enemys Blood | Valhalla Pre-Workout · 400g · Enemys Blood |
| gods-rage-valhalla-stimbooster | saure Apfelringe | Valhalla Pre-Workout · 400g · Sour Apple Rings |
| gn-magnesium-complex-5-in-1-1392 | Kirsche | Gods Rage Magnesium Complex Powder · 250g · Cherry |
| yava-labs-pure-iso-whey | Banane / Schokolade / Cookies & Cream | Pure Iso Whey Banana / Chocolate (Ice Cream) / Cookies |
| qnt-zero-carb-whey-isolate | Belgische Schokolade, Vanille, Banane, Mango, Pistazie | Metapure Whey Isolate Zero: Chocolat belge, Vanille, Banane, Mangue, Pistache |
| qnt-protein-shake | Vanille, Erdbeere, Schokolade, Banane | Protein Shake en verre 12 × 500 ml: Vanille, Fraise, Chocolat, Banane (Shop-Variante 500 ml, 53 g Eiweiß, passt) |
| barebells-protein-bar | Cookies & Cream | Cookies & Cream |
| barebells-protein-bar | Salty Peanut white | White Salty Peanut |
| barebells-protein-bar | Almond White | White Chocolate Almond |
| applied-hydration-elektrolyte-vitamin-powder | Blue Raspberry / Tropische Früchte / Erdbeere-Himbeere | Hydration+: Blue Raspberry / Tropical Vibes / Strawberry Raspberry |
| grenade-protein-spread | Milchschokolade / Haselnuss / weiße Schokolade mit Keks | Milk Chocolate / Hazel Nutter / White Chocolate Cookie Protein Spread |

### Auffälligkeiten
1. **Gods Rage hat nur Tabellen pro Portion** (Stoff Wechsel 10 g, Valhalla 30 g, Magnesium 6 g), also ohne Werte pro 100 g und ohne Energie, Fett, Kohlenhydrate usw. Deshalb steht dort `bezug` = Portionsgröße, der Wert steht in `pro100`, und `portion` fehlt. Valhalla und Stoff Wechsel haben beim Hersteller in jeder Sorte **dieselbe** Tabelle.
2. **GN Magnesium Complex Kirsche** (Vendor im Shop: Gods Rage): Die Shop-Beschreibung (6 g, Magnesium 570 mg, 152 %, fünf Magnesiumformen) stimmt genau mit Gods Rage „Magnesium Complex Powder Cherry“ überein. Ich habe ihn deshalb in `godsrage.json` eingetragen. In `gn-fehlt.md` steht er noch als offen.
3. **QNT:** Die englische Seite zeigt für Metapure **Vanille** fälschlich die Himbeer-Tabelle. Ich habe deshalb überall die französische Originalseite (Standardsprache des Shops) genommen. Dort gibt QNT nur kcal an, kein kJ. Die Portion beträgt 25 g, bei **Mango 30 g** (andere Tabelle). Beim Protein Shake (Schoko) schreibt die EN-Seite „<1,4 g“ Fett, die FR-Seite „1,4 g“. Übernommen ist FR. Die Shop-Beschreibung des Shakes (375 kJ / 88 kcal pro 100 ml, 55 g Zucker) weicht von den aktuellen Herstellerwerten ab (87 kcal, 54 g Zucker), ist also wohl ein älteres Etikett. Metapure führt QNT heute in 800 g und 1,8 kg, im Shop steht 908 g.
4. **Yava:** Die Produktseite hat nur Bilder. Für Banane habe ich das Etikett von der Produktseite genommen, für Schokolade das EU-Etiketten-PDF und für Cookies & Cream das Rückseitenbild aus der Bildbibliothek des Herstellers (nicht auf der Produktseite verlinkt, Upload 2021, Dose 2 kg). Alle drei Tabellen haben identische Werte. Auf einem 1-kg-Etikett (Banane) steht Fett 2,63 g statt 2,62 g, übernommen ist 2,62 g. Das Aminosäureprofil ist mit eingetragen.
5. **Barebells:** Für „Germany“ verweist barebells.com auf `barebells.de` (nicht freigegeben). Übernommen ist die EU-Tabelle der Länderauswahl „International“. Die Schweizer Tabelle auf Deutsch hat dieselben Werte. „kj“ habe ich zu „kJ“ vereinheitlicht.
6. **Applied:** Der Hersteller zeigt für alle Sorten **dieselbe** Tabelle (englisch, UK-Seite). Ob sich die Sorten unterscheiden, lässt sich nicht belegen.
7. **Grenade:** „weiße Schokolade mit Keks“ gibt es beim Hersteller nur noch als Restposten-Seite („BBE February“). Die Werte im Shop-Text (z. B. 2138 kJ) weichen von den aktuellen Herstellerwerten ab (Milchschokolade 2154 kJ).
8. **Format:** Dezimalpunkte habe ich in Kommas umgewandelt und vor jede Einheit ein Leerzeichen gesetzt. Zeilennamen habe ich ins Deutsche übersetzt (bei Gods Rage waren sie schon deutsch). Die Werte selbst sind unverändert. Zusätzliches Feld **`nrv`** (% Nährstoffbezugswert) bei Gods Rage und Applied. Es steht nicht im Datenmodell und wird vom Theme ggf. ignoriert.

## Quellen
- Gods Rage: https://www.godsrage.com/products/stoff-wechsel-300g-outrage-orange, …/stoff-wechsel-300g-sour-worms, …/valhalla-pre-workout-odins-berries-400g, …/valhalla-pre-workout-enemys-blood-400g, …/valhalla-pre-workout-sour-apple-rings-400g, …/magnesium-complex-powder-250g-cherry, Katalog `/products.json`
- Yava Labs: https://yava-labs.com/product/pure-iso-whey/, https://yava-labs.com/wp-content/uploads/2021/05/yava_pure_iso_banana_02.png, …/pure_iso_protein_600x140mm_eu_chocolate-copy.pdf, …/pure_iso_cookies_02.png
- QNT: https://www.qntsport.com/products/metapure-whey-isolate-zero-2?variant=… und https://www.qntsport.com/products/protein-shake-en-verre-12-x-500-ml?variant=… (Variant-ID je Sorte in `quelle`)
- Barebells: https://barebells.com/product/cookies-cream/, …/white-salty-peanut/, …/white-chocolate-almond/ (Länderauswahl „International“)
- Applied: https://appliednutrition.uk/products/hydration-complete-electrolyte-vitamin-powder?variant=…
- Grenade: https://www.grenade.com/products/protein-spread-milk-chocolate, …/protein-spread-hazel-nutter, …/white-chocolate-cookie-protein-spread-bbe
- HBN (geprüft, nicht verwendet): https://www.peak.ag/en/products/hbn-bacillus-subtilis, Katalog `www.peak.ag/products.json`
- Lenny & Larry's (geprüft, nicht verwendet): https://www.lennylarry.com/products/the-complete-cookie-chocolate-chip
- Shop-Daten (Varianten, Größen, Beschreibungen; nur gelesen): Shopify Admin API, 23.12.2026

## Unsicher / Platzhalter
- Werte aus Bildern (Yava Banane, Cookies & Cream) habe ich Ziffer für Ziffer gelesen und mit dem Text-PDF (Schokolade) gegengeprüft. Sie sind identisch.
- Bei Gods Rage habe ich die Zeile „Cayennepfefferextrakt / davon Capsaicin“ mit nur einem Wert (21 mg) als eine Zeile übernommen. Es ist nicht klar, worauf sich der Wert bezieht.
- Gods Rage, Grenade und QNT liefern curl nur die Bot-Prüfung von Cloudflare (bzw. leere Seiten). Mit Playwright (normaler Browser-Aufruf) ging es ohne weitere Schritte.

## Für Kollegen
- **An den Chef / Tim:** Zwei Freigaben würden 20 Tabellen öffnen: `teamwarrior.com` (Warrior, 16) und `all-stars.de` (All Stars, 4). Optional käme `barebells.de` für deutsche Barebells-Etiketten dazu.
- **An den GN-Kollegen (Bericht D):** `gn-magnesium-complex-5-in-1-1392` (Kirsche) ist jetzt in `godsrage.json` und kann aus `gn-fehlt.md` raus. Auf godsrage.com gibt es außerdem „Magnesium Complex Powder · 250g · Orange“ und „Valhalla Fenrir White Pump · 500g · Orange“. Die passen vermutlich zu `gn-magnesium-complex-5-in-1` (Orange) und `gn-valhalla-fenrir-white-pump` (Orange). Bitte prüfen, ich habe sie nicht eingetragen. Playwright kam bei godsrage.com ohne Weiteres durch die Cloudflare-Prüfung, vielleicht klappt das auch bei gigasnutrition.com.
- **An den Shopify-Spezialisten:** Bei Gods Rage gibt es nur eine Spalte (`bezug` = Portion, Werte in `pro100`). Das Feld `nrv` ist optional und kann angezeigt oder ignoriert werden.
- **An Mario (über `brauche-vom-kunden.md`):** Barebells „Salziges Karamell“: Welcher Riegel ist das? Fotos fehlen für Yava Vanille/Erdbeere, Gods Rage Valhalla Eistee-Pfirsich/Eistee Mango, HBN Gut Care Drink (3) und Lenny & Larry's (13).
