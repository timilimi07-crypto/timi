# Bericht C – Nährwerte je Geschmack (Body Attack inkl. YamBam, Davina, Sinob, CALLOWFIT®)
Stand: 23.12.2026 · von: recherche

## Ergebnis

**131 Geschmäcker in 24 Produkten. Davon sind 111 eingetragen (85 %), 20 fehlen.**

| Marke | Datei | Produkte | Geschmäcker | eingetragen | davon Etikett/Spezifikation | davon Webtabelle | fehlt |
|---|---|---|---|---|---|---|---|
| Body Attack (inkl. YamBam) | `bodyattack.json` | 13 | 51 | 42 | 41 | 1 | 9 |
| Davina (Vertrieb Body Attack) | `davina.json` | 1 | 7 | 4 | 0 | 4 | 3 |
| Sinob | `sinob.json` | 9 | 59 | 57 | 44 | 13 | 2 |
| CALLOWFIT® | `callowfit.json` | 1 | 14 | 8 | 0 | 8 (Herstellerseite) | 6 |

Die offenen Sorten stehen in `bodyattack-fehlt.md`, `davina-fehlt.md`, `sinob-fehlt.md` und `callowfit-fehlt.md`. Alle vier JSON-Dateien habe ich mit `node JSON.parse` geprüft, alle sind gültig.

### Abdeckung je Produkt

| Shop-Handle | Geschmäcker | eingetragen | Quelle | Bezug / Portion |
|---|---|---|---|---|
| body-attack-carb-control | 7 | 7 | Etikett-PDF | 100 g (Riegel 100 g) |
| body-attack-clear-iso-whey | 8 | 8 | Etikett-PDF | 100 g / 30 g |
| body-attack-erdnussbutter | 2 | 2 | Etikett-PDF | 100 g |
| body-attack-iso-whey-drink | 2 | 2 | Etikett-PDF | 100 ml / 500 ml |
| body-attack-low-sugar-cookies | 5 | 4 | Etikett-PDF | 100 g / 1 Cookie (25 g bzw. 21,7 g) |
| body-attack-nitro-pump-3-0 | 2 | 2 | Etikett-PDF | nur Tagesportion 25 g (keine Makros) |
| body-attack-power-weight-gainer | 6 | 6 | Etikett-PDF | 100 g / 50 g in 500 ml Milch |
| body-attack-pre-attack-3-0 | 3 | 0 | – (nur 3.1 online, siehe unten) | – |
| body-attack-protein-nut-choc | 3 | 0 | – (Produkt nicht mehr online) | – |
| body-attack-sossen-versch | 7 | 6 | Etikett-PDF | 100 ml / 10 ml |
| body-attack-cyclic-dextrin | 1 | 1 | Etikett-PDF | 100 g / 25 g |
| yambam-crunch | 2 | 2 | Etikett-PDF | 100 g / 55 g |
| yambam-nuts | 3 | 2 | 1 Etikett-PDF, 1 Webtabelle | 100 g / 55 g |
| davina-oatsnack | 7 | 4 | Webtabelle Body Attack (Vertrieb) | nur 100 g |
| sinob-honest-whey | 22 | 21 | 13 Etikett-PDF, 8 Webtabelle | 100 g / 30 g |
| sinob-flasty | 24 | 23 | 21 Etikett-PDF, 2 Webtabelle | 100 g / 3 g |
| sinob-tasty-rice-reis-pudding | 4 | 4 | Etikett-PDF | nur 100 g |
| sinob-relevant-v3 | 2 | 2 | Etikett-PDF | 100 g / 15 g |
| sinob-eaa-professional | 3 | 3 | Webtabelle | 100 g / 30 g |
| sinob-cluster-creatin | 1 | 1 | Etikett-PDF | 100 g / 30 g |
| sinob-core-cyklodex-cluster-dextrin | 1 | 1 | Etikett-PDF | 100 g / 50 g |
| sinob-creatin-monohydrat-100 | 1 | 1 | Etikett-PDF | 100 g / 5 g |
| sinob-mobility | 1 | 1 | Produktspezifikation (PDF) | 100 g / 8 g |
| callowfit-0-sossen-und-dressing | 14 | 8 | Herstellerseite je Sorte | 100 ml / 15 ml |

### Namenszuordnung Shop ↔ Hersteller

Nur Sorten, deren Name abweicht. Alle anderen heißen beim Hersteller genauso wie im Shop.

| Shop-Handle | Shop-Geschmack | Hersteller-Sorte |
|---|---|---|
| body-attack-carb-control | white Cookie | White Cookie-O |
| body-attack-clear-iso-whey | Brombeere / Kirsche / Eistee-Zitrone / Pfirsich-Eistee / Rote Beere | Blackberry / Cherry / Ice Tea Lemon / Ice Tea Peach / Redberries |
| body-attack-clear-iso-whey | Pineapple Mango (Ananas Mango) | Pineapple Mango |
| body-attack-erdnussbutter | Creamy / Crunchy (mit Erdnussstückchen) | Protein Peanut Butter (Creamy / Crunchy) |
| body-attack-iso-whey-drink | Wildbeere / Tropical | Clear Iso Whey Drink Wildberry / Tropical |
| body-attack-low-sugar-cookies | Erdnuss Schokolade / Haselnuss / Kokos | Peanut Chocolate / Hazelnut / Coconut |
| body-attack-nitro-pump-3-0 | Pfirsich Passionsfrucht | Peach Passionfruit |
| body-attack-power-weight-gainer | Banane / Schokolade / Vanille / Milchschokolade / Erdbeere / Cookies & Cream | Banana / Chocolate / Vanilla / Milk Chocolate / Strawberry / Cookies n Cream |
| body-attack-sossen-versch | Dessertsoße Schokolade / Dessertsoße Erdbeere | Dessert Sauce Chocolate / Strawberry |
| body-attack-sossen-versch | Balsamico / Spicy Chili | Balsamico Dressing / Spicy Chili Sauce |
| body-attack-cyclic-dextrin | neutral | Cyclic Dextrin Cluster |
| yambam-crunch | Schokolade Brownie | Chocolate Brownie Crunch |
| yambam-crunch | weiße Schokolade-Himbeere-Vanille | White Chocolate Raspberry Vanilla Crunch |
| yambam-nuts | Brownie white Chocolate | Brownie White Chocolate Nuts |
| yambam-nuts | Erdnussbutter Karamell | Peanut Butter Caramel Nuts |
| davina-oatsnack | Banane Schokolade / Schokolade | Banane Schoko / Schoko (Body-Attack-Shop) |
| sinob-honest-whey | Erdbeere | Erdbeer Shake (sicher genug: einzige Erdbeer-Sorte) |
| sinob-honest-whey | Orange-Maracuja / Milchreis-Zimt | Orange Maracuja / Milchreis Zimt |
| sinob-honest-whey | Vanille Eiskreme / Salziges Karamell | Vanilla Icecream / Salty Caramel |
| sinob-honest-whey | weiße Schokolade - Kokos / Banane Schokolade | Weiße Schokolade Kokos / Schokolade Banane |
| sinob-honest-whey | Buttermilch Zitrone | Buttermilch Lemon Drop (einzige Buttermilch-Sorte) |
| sinob-flasty | Cookies & Cream / Chunky Chocolate / Tinymilk Chocolate / Double Brownie / Eiskaffee / Creamy Apple Pie / VanillaKilla / Birthday Cake & Sprinkles / Spekulatius Chunks / Zimt & Cereal Chunks / Creamy Mango / Strawberry Dwarf / Cherry Xplosion | gleiche Namen mit Zusatz „vegan“ (Cookies 'n Cream vegan, …) |
| sinob-flasty | Hazelnut Spread (Haselnussaufstrich) | Hazelnutspread vegan |
| sinob-flasty | Cookie Chunks & Cream (mit Keksstückchen) | Cookie Chunks & Cream |
| sinob-flasty | Vanille Creme & Chunks | Vanille Creme & Chunk vegan |
| sinob-flasty | Schoko Erdbeere Joghurt | Schokolade Joghurt Erdbeere |
| sinob-flasty | Pistazie weiße Schokolade / Blaubeere-weiße Schokolade | Pistachio White Chocolate / Blueberry White Chocolate |
| sinob-tasty-rice-reis-pudding | Vanille Kirsche | Vanille-Kirsch |
| sinob-relevant-v3 | Kirsche / Zitrone-Eistee | Kirsch / Eistee Lemon |
| sinob-eaa-professional | Wildbeere / Kirsche-schwarze Johannisbeere | Wildberry / Kirsch-Cassis |
| sinob-creatin-monohydrat-100 | neutral | Core Creatin Monohydrat 300 g |
| sinob-mobility | Orange | Complete Mobility (Forte) – Gelenke & Sehnen |
| callowfit-0-sossen-und-dressing | Smoky BBQ Sauce / Honey Mustard Sauce (Honig Senf) / Sweet Chili Sauce / Curry Mango | Smoky BBQ / Honey Mustard Style / Sweety Chili / Curry Mango Style |
| callowfit-0-sossen-und-dressing | Tomatenketchup / Schoko Soße / Teryaki | Tomato Ketchup / Chocolate / Teriyaki |

### Auffälligkeiten

**Body Attack**
- **Barcodes im Shop sind leer.** Bei allen Varianten dieser Marken ist in Shopify kein Barcode hinterlegt (Admin-API, nur gelesen). Die Zuordnung lief deshalb über die Sortennamen.
- **Der Etiketten-Pfad `body-attack.de/bilder/etiketten/<EAN>.pdf` funktioniert nicht mehr (404).** Die Etiketten hängen jetzt je Variante als „Zum Etikett“ unter `www.body-attack.de/media/…/<Artikelnr>_<n>.pdf`.
- **Die Nährwerttabellen auf den Body-Attack-Produktseiten sind unzuverlässig.** Es gibt falsche Einheiten (z. B. Niacin 16 g, Folsäure 200 mg), eine falsche Sorte (Clear Iso Whey Blackberry 900 g zeigt die Werte von Pineapple Mango), und gesättigte Fettsäuren sowie Ballaststoffe fehlen. Deshalb habe ich überall das Etikett genommen. Nur bei YamBam Nuts „Erdnussbutter Karamell“ gibt es kein Etikett, dort steht die Webtabelle mit Warnhinweis.
- **Clear Iso Whey:** EAA ist auf zwei Etiketten-Generationen verschieden angegeben. Brombeere, Pfirsich-Eistee und Pineapple Mango haben ca. 18,5 g pro 100 g, die übrigen Sorten ca. 37–38 g. Die Etiketten der 300-g- und 900-g-Dosen sind gleich, wo ich es geprüft habe.
- **Power Weight Gainer:** Die Werte stammen von den Etiketten der 1500-g-Dosen. Die 4750-g-Dosen haben leicht andere Makros (1599 kJ / 376 kcal, Fett 0,8 g, Kohlenhydrate 73 g, Zucker 7,8 g pro 100 g). Cookies & Cream und Erdbeere haben ein älteres Etikett mit anderen Werten (1585 bzw. 1588 kJ, Eiweiß 21 g) plus Laktose und BCAA. Welche Dosengröße Mario führt, ist offen.
- **Nitro Pump 3.0:** Das Etikett hat keine Brennwert- und Makrotabelle, nur Wirkstoffe pro Tagesportion (25 g). In der JSON steht deshalb `"bezug": "Tagesportion (25 g)"`. Bei Pfirsich Passionsfrucht steht Vitamin B12 mit 5 µg, bei Cranberry mit 2,5 µg, beide als „100 % NRV“. Dieser Widerspruch steht so auf dem Etikett.
- **Pre Attack 3.0:** Online gibt es nur **Attack 3.1**, deshalb ist nichts eingetragen. Zur Info die 3.1-Werte pro Tagesportion (40 g in 400 ml Wasser), gleich für alle drei Sorten:
  - L-Citrullin 6000 mg, wasserfreies Kreatin 4000 mg, Beta-Alanin 3500 mg, Taurin 2500 mg, L-Glycin 1000 mg, Glycerol 805 mg, L-Tyrosin 1500 mg, L-Arginin 2000 mg
  - Kakaobohnen-Extrakt 500 mg (davon Theobromin 100 mg), ATP-Dinatrium 450 mg, Quercetin-Dihydrat 336 mg (davon Quercetin 300 mg), Pfeffer-Extrakt 4 mg (davon Piperin 3,8 mg), Koffein 200 mg
  - Vitamin C 100 mg, Niacin 54 mg, Folsäure 517 µg, Calcium 401 mg, Phosphor 808 mg, Magnesium 188 mg, Kalium 1029 mg, Zink 3,0 mg
  - Chrom: Cassis 13,6 µg, Green Apple und Orange Maracuja 12,0 µg

  Die 3.0-Beschreibung im Shop weicht nur bei Glycerol (1000 mg) und Chrom (12 µg) ab.
- **Erdnussbutter = „Protein Peanut Butter“** (100 % Erdnüsse). Creamy und Crunchy haben dieselben Werte. Die Tabelle in der bisherigen Shop-Beschreibung weicht ab (2498 kJ statt 2519 kJ); das Etikett ist neuer.
- **Hot BBQ:** Das Etikett ist mit „Barbecue“ beschriftet, die EAN 4250350528457 gehört aber zur Seite „Hot BBQ Sauce“. Die Werte sind identisch mit American BBQ.
- **Davina** ist eine **Vertriebsquelle**: Die Werte kommen aus der Webtabelle des Body-Attack-Shops. Sie enthalten nur Werte pro 100 g, ohne gesättigte Fettsäuren und Ballaststoffe. Jeder Eintrag hat einen entsprechenden Hinweis. Vor dem Veröffentlichen sollte Mario das freigeben.

**Sinob**
- `sinob.de` blockt einfache Abrufe (Bot-Prüfung, 403). Mit Browser (Playwright) ging es; die Etiketten-PDFs unter `sinob.de/cdn/shop/files/…` ließen sich direkt laden.
- **Etikett vor Webtabelle.** Die Webtabelle von Sinob hat nur kcal, kein kJ, und trägt den Hinweis „Diese Werte werden errechnet und manuell eingepflegt, hierbei können Rundungsfehler etc. auftreten“. Wo es ein Etikett gibt, habe ich das Etikett genommen. In 13 Fällen gibt es keins (8× Honest Whey, 3× EAA+, Flasty Spekulatius Chunks: PDF enthält nur den Barcode, Flasty Chunky Chocolate: zwei übereinanderliegende Wertesätze, nicht eindeutig). Dort steht die Webtabelle mit Hinweis, beim Eiweiß ohne den Klammerwert (Faktor 6,38).
- **Etikett und Webtabelle widersprechen sich bei mehreren Honest-Whey-Sorten** deutlich. Beispiele (pro 100 g, Etikett / Web):
  - Neutral: Fett 6,9 / 7,5 g, gesättigte Fettsäuren 3,9 / 5,4 g, Eiweiß 78 / 81,2 g
  - Milchreis-Zimt: Salz 0,84 / 0,37 g
  - Banane Schokolade: gesättigte Fettsäuren 2,2 / 5,4 g
  - Pistazie: Ballaststoffe < 0,5 / 1,0 g

  Die Etiketten sind teils von 2023 oder von anderen Packungsgrößen (1000 g: Erdbeere, Orange-Maracuja, Salziges Karamell, Spekulatius; Mini 150 g: Milchreis-Zimt, Triple Chocolate Shock). Steht so im jeweiligen `hinweis`. Wenn Mario eine aktuelle Packung hat, lohnt ein Abgleich.
- **Flasty:** Viele Sorten heißen bei Sinob jetzt „… vegan“. Das kann eine neue Rezeptur sein, die Etiketten-PDFs passen aber bis auf Kleinigkeiten zu den Werten der Webtabelle (z. B. Banana Joe Eiweiß 0,35 g laut Etikett, 0,01 g laut Web; sonst nur Rundung beim Fett).
- **Core CykloDex:** Etikett 390 kcal und 98 g Kohlenhydrate, Webtabelle 384 kcal und 96 g. Eingetragen ist das Etikett.
- **Creatin Monohydrat:** Das Etikett nennt 176 g Eiweiß pro 100 g und „davon Creatin 4,4 mg“ pro Portion. Bei 5 g Portion ist das offensichtlich ein Druckfehler für 4,4 g. Die Zeile „davon Creatin“ habe ich deshalb weggelassen.
- **Mobility:** Es gibt nur eine Produktspezifikation (alphacaps, Version 3, 22.08.2024), kein Etikett. Die Zutaten mit Orangensaftkonzentrat passen zur Sorte Orange. Portion 8 g (Tagesportion 3 × 8 g = 24 g). Die Webtabelle von Sinob nennt „pro Portion 24 g“, das ist die Tagesportion.
- **Tasty Rice:** Sinob gibt bei Stracciatella und Vanille-Kirsch denselben Barcode an (4260446284662), die Etiketten-PDFs sind aber verschieden. Relevant V3 (beide Sorten) und Honest Whey Vanilla Icecream sind bei Sinob ausverkauft, die Etiketten sind trotzdem online.

**CALLOWFIT®**
- Die Herstellerseite gibt es nur auf Englisch (die `/de`-Adresse zeigt dieselben englischen Inhalte). Ein einfacher Abruf liefert 406, mit Browser ging es. Werte pro 100 ml und pro Portion 15 ml. Dezimalpunkte habe ich in Kommas umgeschrieben.
- **Spicy Mayo:** Pro Portion steht „357 kj / 8,6 kcal“ – das ist offensichtlich falsch (pro 100 ml sind es 238 kJ). Die Portionsenergie habe ich weggelassen, alles andere übernommen.
- **Spicy Mayo, Teriyaki, Sweety Chili:** Die Zeile heißt dort „Where of unsaturated acids“ (0 g). An dieser Stelle der Pflichttabelle steht sonst „gesättigte Fettsäuren“; übernommen als „davon gesättigte Fettsäuren“ mit Hinweis.
- Für Vanille, Zimt, Cheddar-Cheese Style und Ketchup Sriracha Honig gibt es keine Herstellerseite. American Mayo Style und Garlic Style passen vermutlich zu „Mayo Style“ bzw. „Fancy Garlic“, aber nicht sicher. Deshalb stehen sie in `callowfit-fehlt.md`.

## Quellen
- Body Attack: Produktseiten `https://www.body-attack.de/<produkt>` mit Varianten-Umschalter und Etiketten-PDFs `https://www.body-attack.de/media/…/<Artikelnr>_<n>.pdf` (je Eintrag in `quelle`), abgerufen am 23.12.2026
- Davina: https://www.body-attack.de/davina-energy-oatsnack und Varianten-URLs
- Sinob: Etiketten-PDFs `https://sinob.de/cdn/shop/files/…` und Produktseiten `https://sinob.de/products/<handle>?variant=<id>` (je Eintrag in `quelle`)
- CALLOWFIT®: `https://www.callowfit.com/en/our-flavors/<sorte>` und die Übersicht https://www.callowfit.com/en/our-flavors
- Shopify Admin GraphQL (nur gelesen): Varianten-Barcodes, alle leer

## Unsicher / Platzhalter
- **Pre Attack 3.0 oder 3.1:** im Regal unbekannt, nichts eingetragen.
- **Davina:** nur Vertriebsquelle, Freigabe durch Mario offen.
- **Webtabellen:** 1 Eintrag Body Attack, 13 Einträge Sinob. Sie sind als solche markiert, die Werte könnten von der Packung abweichen.
- **Packungsgröße/Etikettenstand:** Gainer 1500 g vs. 4750 g, Sinob-Etiketten von 1000 g/Mini/2023.
- **Zuordnung prüfen:** Sinob Honest Whey Erdbeere = „Erdbeer Shake“, Buttermilch Zitrone = „Buttermilch Lemon Drop“ (jeweils die einzige passende Sorte).

## Für Kollegen
- **An den Web-/Shopify-Kollegen:** Bei Nitro Pump steht `"bezug": "Tagesportion (25 g)"` und die Werte stehen in `pro100`. Die Spaltenüberschrift sollte also aus `bezug` kommen, nicht fest „pro 100 g“ sein. Dasselbe gilt für `"bezug": "100 ml"` (Drink, Soßen, Callowfit).
- Energie steht bei Webtabellen (Davina ausgenommen) teils nur als „… kcal“ ohne kJ. Für ein LMIV-konformes Etikett fehlt dann der kJ-Wert.
- An den Shopify-Kollegen: In Shopify sind für diese Marken keine Barcodes gepflegt. Die EANs stehen auf den Etiketten (z. B. Body Attack, Sinob) und könnten nachgetragen werden – das entscheidet Tim.
