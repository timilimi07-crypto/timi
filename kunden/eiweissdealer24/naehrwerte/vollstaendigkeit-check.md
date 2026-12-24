# Vollständigkeits-Check Nährwerte – direkt gegen Shopify

Stand: 24.12.2026 · von: shopify-spezialist · nur gelesen, in Shopify nichts geändert

## Ergebnis

### Zahlen

| | Anzahl |
|---|---|
| Produkte im Shop (alle Status) | **474** (alle ACTIVE, 0 Entwürfe, 0 archiviert) |
| Nicht-Lebensmittel (ausgeklammert) | 82 |
| Lebensmittel gesamt | 392 |
| – davon mit Option „Geschmack“ | **160 Produkte / 671 Sorten** |
| – davon ohne Geschmacksoption (Größe / Default Title) | 232 |
| Metafelder `custom.naehrwerte` (Varianten) | 410 |
| Sorten mit Werten im Metafeld | **410** |
| Sorten ohne Werte | **261 in 75 Produkten** |

### a) Lebensmittel mit Geschmack: Tabelle ist vollständig

- Alle 160 Produkte mit Geschmacksoption stehen im Inventar, kein Produkt ist neu dazugekommen. Bei allen stimmt die Zahl der Sorten.
- Jedes der 410 Metafelder sitzt auf genau der Sorte, die laut `fehlt-stand-runde2.json` Werte hat. Es gibt keine Abweichung in die eine oder die andere Richtung.
- **Damit ist die Ausfüll-Tabelle `naehrwerte-ausfuellen.xlsx` (261 Zeilen) für alle Produkte mit Geschmack vollständig.** Keine Sorte fehlt darin, und keine Sorte darin hat inzwischen Werte.

### b) Lebensmittel ohne Geschmacksoption: 15 Produkte ohne jede Nährwertangabe

Diese Produkte haben **keine** Tabelle, keine Werte als Text und kein Metafeld. In der Beschreibung steht nur „siehe Bild“ oder ein einzelner Satz. Sie stehen **nicht** in der Tabelle, weil das alte Inventar nur Produkte mit Geschmack erfasst hat. → `zusaetzlich-fehlend.json`

| Marke | Handle | Titel | Größe | Beschreibung sagt |
|---|---|---|---|---|
| Body Attack | `body-attack-maca-3000` | Body Attack Maca 3000 | 90 Kapseln | „Alle Informationen siehe Bild“ |
| Body Attack | `body-attack-tribulus` | Body Attack Tribulus | 150 Kapseln | „alle Informationen siehe Bild“ |
| Big Zone | `big-zone-vita-min-inject` | Big Zone Vita-min Inject | 120 Kapseln | „siehe Bilder“ |
| Big Zone | `big-zone-c-s-a` | Big Zone C.S.A. | 60 Kapseln | nur ein Satz |
| Big Zone | `big-zone-reset-pm` | Big Zone Reset PM | 300 g | nur ein Satz |
| Big Zone | `big-zone-extra-virgin-olive-oil-spray` | Big Zone Extra Virgin Olive Oil Spray | – | nur „Ohne Treibgase … 200 ml“ |
| Big Zone | `big-zone-big-bar` | Big Zone Big Bar | – | Nährwerte: siehe Bild |
| Big Zone | `big-zone-heart` | Big Zone Heart+ | 90 Kapseln | Nährwerte: siehe Bild |
| Big Zone | `big-zone-instant-rice-meal` | Big Zone Instant Rice Meal | 3000 g | Nährwerte: siehe Bild |
| Big Zone | `big-zone-invictus-g-d-a` | Big Zone Invictus G.D.A | 90 Kapseln | Nährwerte: siehe Bild |
| Big Zone | `big-zone-joint-peptides` | Big Zone Joint Peptides | – | Nährwerte: siehe Bild |
| Nano Supps | `nano-supps-protein-dips` | Nano Supps Protein Dips | – | Nährwerte: siehe Bild |
| Sinob | `sinob-vitamin-c` | Sinob Vitamin C | 60 Kapseln | Nährwerte: siehe Bild |
| Vast | `vast-awhey-isolate` | Vast AWhey Isolate | – | Nährwerte: siehe Bild |
| Weider Germany | `weider-magnesium-complex` | Weider Magnesium Complex | 120 Kapseln | Nährwerte: siehe Bild |

Die übrigen 217 Lebensmittel ohne Geschmack haben Nährwert- bzw. Wirkstoffangaben in der Beschreibung. Meist ist das eine Tabelle, bei einigen stehen die Werte nur als Text (siehe „Unsicher“).

### c) Lebensmittel mit Geschmack: Shop zeigt bei offenen Sorten gar keine Werte

Diese offenen Sorten haben weder ein Metafeld noch eine Tabelle in der Beschreibung (dort steht nur „siehe Bild“ oder nichts). Alle stehen schon in der Tabelle, sie sind also **keine zusätzlichen** Lücken. Sie sollten aber zuerst ausgefüllt werden, weil Kunden hier im Text gar nichts sehen.

| Handle | offene Sorten | Beschreibung |
|---|---|---|
| `atlas-handmade-protein-bar` | 12 (alle) | siehe Bilder |
| `eiweissdealer24-classic-premium-protein` | 14 (alle) | leer |
| `vast-v8-total-energy` | 8 (alle) | siehe Bild |
| `vast-v8-nitro` | 4 (alle) | siehe Bild |
| `vast-awhey-coffee` | 3 (alle) | siehe Bild |
| `nano-supps-epic-juice` | 3 (alle) | siehe Bilder |
| `hbn-bacillus-subtilis-biotic-gut-care-drink` | 3 (alle) | siehe Bild |
| `nano-supps-protein-cream` | 2 (alle) | siehe Bild |
| `weider-premium-hydration` | 2 (alle) | siehe Bild |
| `weider-60-protein-bar` | 2 (Cookies & Cream, salzige Erdnuss-Karamell) | nur ein Satz |
| `gods-rage-valhalla-stimbooster` | 2 (Eistee-Pfirsich, Eistee Mango) | keine Nährwerte |
| `weider-whey-coffee` | 1 (Kaffee) | siehe Bild |
| `nano-supps-protein-pancake-mix` | 1 (Vanille) | siehe Bild |
| `nano-supps-protein-brownie` | 1 (Brownie) | siehe Bild |
| `nano-supps-protein-bar` | 1 (Schokolade-Karamell) | siehe Bild |
| `nano-supps-protein-cups` | 1 (Erdnussbutter) | nur ein Satz |
| `gn-base-powder` | 1 (Kirsche) | siehe Bilder |
| `body-attack-low-sugar-cookies` | 1 (Mandel) | siehe Bild |
| `yambam-nuts` | 1 (Cookie'n Chocolate) | „den Bildern entnommen“ |

Summe: 19 Produkte, 63 Sorten (Teil der 261).

### d) Als Nicht-Lebensmittel gewertet (82)

Shaker und Flaschen (Scitec, BioTech, Blender Bottle Radian/GoStak/ProStak, Sportmixer, Luma, Smart Shake, Best Body, Eiweissdealer-Shaker, Trinkflasche, Trinkgallone), Bandagen, Zughilfen, Gürtel, Wristguards, Kniebandagen (Chiba, Big Zone, Sinob, Scitec Super Powerlifter), Liquid Chalk (Hold Fast, Sinob, Ironsport), Gutschein, Tragetasche, Handtuch, Posingslip, Fightwear (Benlee, Phantom, Lonsdale, Springseile, Kinderboxhandschuhe), Coaching/Pläne/Körperfettmessung/Personal- und Posing-Training (13), Kosmetik: Pro Tan Abs of Steel / Hair Away / Get Buffed, Steelfit Buns of Steel, Jan Tana Color Collection.

### e) Entwürfe / archiviert

0 Entwürfe, 0 archiviert (`productsCount` mit `status:draft` bzw. `status:archived`).

## Quellen

- Shopify Admin GraphQL, 24.12.2026: `products` (5 Seiten, sortKey ID, bis hasNextPage=false), `metafieldDefinition(custom.naehrwerte).metafields` (5 Seiten, alle 410 Besitzer-Varianten), Volltextsuche in den Beschreibungen (Nährwert-Begriffe, „siehe Bild“) und Stichproben von `descriptionHtml`.
- Abgleich mit `01-inventar-geschmack.md` (Sortenlisten) und `naehrwerte/fehlt-stand-runde2.json`.
- Rohdaten/Skripte: Scratchpad `check/` (nicht im Repo).

## Unsicher / Platzhalter

- Ob eine Tabelle vorhanden ist, wurde über die Shopify-Volltextsuche geprüft (Nährwert-Begriffe bzw. „siehe Bild“) und bei allen Treffern ohne Nährwertbegriff einzeln im HTML kontrolliert. Nicht jede der 217 übrigen Beschreibungen wurde einzeln geöffnet. Ein Produkt mit Überschrift „Nährwerte:“, aber ohne Zahlen darunter, könnte deshalb übersehen sein.
- Werte nur als Text, keine Tabelle (Werte sind da, nur nicht im Tabellenformat): z. B. Zein Pharma Wild Yams, Mariendistel-Komplex, Rhodiola Rosea (vermutlich alle Zein-Pharma-Produkte), Body Attack Snack a Whey, Ono Proteinbar, Grenade Carb Killa. Das ist nicht als „fehlt“ gezählt.
- **Ono Proteinbar** hat keine Geschmacksoption, die Zutatenliste nennt aber eine Sorte („Blondie Caramel“). Mario fragen, ob es mehrere Sorten gibt.
- „Sorte hat Werte“ heißt: mindestens eine Variante dieses Geschmacks hat das Metafeld. Größenabhängige Lücken (z. B. Power Weight Gainer 4750 g) sind bekannt (05-shop.md) und hier nicht neu gezählt.

## Für Kollegen

- Die Tabelle mit 261 Zeilen bleibt für die Produkte mit Geschmack richtig. Für die 15 Produkte ohne Geschmack (b) gibt es entweder eine zweite Tabelle, oder sie kommen mit Bezug „pro Portion / pro Kapsel“ an die bestehende dran. Bei Kapselprodukten sind das Wirkstoffe, keine klassischen Nährwerte.
- Beim Eintragen in Shopify: Produkte ohne Geschmack haben nur eine Variante (oder je Größe eine). Das Metafeld kommt dann an alle Varianten mit derselben Rezeptur.
