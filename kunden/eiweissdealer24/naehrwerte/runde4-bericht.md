# Nährwerte Runde 4: Suche mit echtem Browser
Stand: 26.12.2026 · von: recherche · Grundlage: `naehrwerte-fehlliste.xlsx` (Blatt A 190 Sorten, D 46 Sorten, C 25 Produkte)

## Ergebnis

Ich habe Herstellerseiten mit Playwright-Chromium geöffnet (normaler Aufruf, ohne Stealth). Drei Herstellershops, die in Runde 1 bis 3 gesperrt waren, laden jetzt ohne Prüfseite: **optimumnutrition.com**, **weider.de** und **nanosupps.com**. Dazu kamen scitecnutrition.com und body-attack.de. Nichts wurde in Shopify geschrieben.

| Blatt | gefunden | Datei |
|---|---|---|
| A Sorten ohne Werte | **9 Sorten** (4 Produkte) | `runde4.json` |
| D Tabelle unvollständig | **2 Sorten** (2 Produkte) | `runde4.json` |
| C Portionsgröße fehlt | **7 Produkte** | `runde4-portionen.json` |
| B unklare Tabellen | 0 | – |

Alle 11 Tabellen habe ich geprüft: kJ passt zu kcal × 4,184, gesättigte Fettsäuren ≤ Fett, Zucker ≤ Kohlenhydrate, Summe unter 100 g. Herstellerquellen haben kein `quelle_typ`, wie bisher vereinbart (Standard = Hersteller).

### Gefunden je Produkt

| Handle | Sorte (Shop) | Blatt | Quelle | Bemerkung |
|---|---|---|---|---|
| `optimum-nutrition-gold-standard-100-whey` | Cookies & Cream | A | [ON DE, Variante 896 g](https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu?variant=52105832038667) | Tabelle des Herstellers, auch für 2,27 kg gleich. Portion 32 g. |
| ″ | Milchschokolade | A | [ON DE](https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu?variant=52105832268043) | = „Extreme Milk Chocolate“. Portion 32 g. |
| ″ | Französische Vanille | A | [ON DE](https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu?variant=52105832694027) | = „French Vanilla Créme“. Portion 30 g. |
| `nano-supps-whey-protein` | Vanilla Milkshake, Strawberry Milkshake | A | [nanosupps.com Vanilla](https://nanosupps.com/products/whey-protein-1000g-vanilla-milkshake), [Strawberry](https://nanosupps.com/products/whey-protein-1000g-strawberry-milkshake) | Gleiche Packung (1000 g). Portion 35 g. |
| `nano-supps-protein-chips` | Käse, Paprika | A | [Cheese 40 g](https://nanosupps.com/products/protein-chips-cheese-40g), [Paprika 40 g](https://nanosupps.com/products/protein-chips-paprika-40g) | Portion 40 g = 1 Beutel. |
| ″ | Barbecue | D | [BBQ 40 g](https://nanosupps.com/products/protein-chips-bbq-40g) | Vollständige Tabelle. Ersetzt die Tabelle, in der ges. FS, KH und Zucker fehlten. |
| `weider-60-protein-bar` | Cookies & Cream, salzige Erdnuss-Karamell | A | Rückseiten-Etikett im Weider-Shop ([C&C](https://cdn.shopify.com/s/files/1/0873/9812/1757/files/Weider_60_Cookies_CreamBack_OnlineShopKopie.webp), [SPC](https://cdn.shopify.com/s/files/1/0873/9812/1757/files/Weider_60_SaltedPeanut-CaramelBack_OnlineShopKopie.webp)) | Selbst abgelesen, gut lesbar. Pro 100 g und pro 45 g, mit Polyolen und Zink. |
| `weider-isolate-whey-100-cfm` | Cookies & Cream | D | [Etikett 2-kg-Dose](https://cdn.shopify.com/s/files/1/0873/9812/1757/files/IsoWhey100CFMCookies_CreamBack01.webp) | Selbst abgelesen. Vollständige Tabelle (ersetzt die Lücken bei ges. FS, KH, Zucker und Salz). Für 908 g gibt es nur das Vorderseitenbild. Die Werte pro 100 g gelten bei gleicher Rezeptur auch dafür. |

### Blatt C – Portionsgrößen

| Handle | Portion | Quelle |
|---|---|---|
| `weider-60-protein-bar` | 45 g (1 Riegel) | Weider-Etikett, Spalte „pro 45 g“ |
| `weider-isolate-whey-100-cfm` | 30 g (1 Messlöffel) | Weider-Etikett: „Mix 30 g powder (1 measuring scoop)“ |
| `weider-rice-pudding` | 50 g | Weider-Etikett 1500 g: „Portionsgröße: 50 g Pulver mit 150 ml Wasser“, 30 Portionen |
| `weider-premium-amino-powder` | 40 g (2 Messlöffel) | Weider-Etikett: „40 g Pulver (2 Messlöffel) mit 500 ml Wasser“ |
| `optimum-nutrition-micronised-creatine-powder` | 3,4 g | ON DE, Paketbeschreibung: „Jede Portion enthält 3,4 g Kreatin-Monohydrat“ |
| `scitec-nutrition-vitamin-e` | 1 Kapsel (ca. 0,55 g) | scitecnutrition.com: „Daily amount: 1 softgel capsule“, 55 g / 100 Kapseln |
| `body-attack-carb-control` | 100 g (1 Riegel) | Riegel 100 g; das Etikett nennt nur „pro 100 g“ |

## Kandidaten – gefunden, aber NICHT eingetragen

- **ON Gold Standard „dunkle Schokolade“:** Vermutlich „Double Rich Chocolate“. Herstellerwerte pro 100 g: 1565 kJ / 374 kcal, Fett 4,6 g, ges. FS 1,7 g, KH 5,3 g, Zucker 3,2 g, Ballaststoffe 2,3 g, Eiweiß 76 g, Salz 0,38 g, Portion 31 g ([Quelle](https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu?variant=52105832628491)). Der Name passt nicht wörtlich, deshalb nicht eingetragen. Mario fragen.
- **Nano Supps Protein Chips „Sour Cream“:** Der Hersteller hat nur „Sour Cream and Onion“: 1701 kJ / 403 kcal, Fett 7,6 g, ges. 0,7 g, KH 60,1 g, Zucker 2,8 g, Ballaststoffe 6,0 g, Eiweiß 20,6 g, Salz 2,91 g ([Quelle](https://nanosupps.com/products/protein-chips-sour-cream-and-onion-40g)). Wahrscheinlich dieselbe Sorte, aber nicht bestätigt.
- **Nano Supps Protein Pancake Mix (Portion, Blatt C):** Der Hersteller gibt 50 g an ([Quelle](https://nanosupps.com/products/protein-pancake-mix-vanilla)). Die Zutatenliste im Shop nennt aber Schokoladenkringel und Kakao, die Vanille-Mischung des Herstellers nicht. Es ist also wohl eine andere Rezeptur. Nicht eingetragen.
- **Nano Supps Hype Pump (3 Sorten):** Der Herstellershop zeigt bei allen Sorten 0 kJ / 0 kcal und 0 g für alles, obwohl 7 g Citrullin und weitere Aminosäuren pro Portion drin sind. Das ist eine Platzhalter-Tabelle und unplausibel. Nicht eingetragen.
- **Nano Supps Eggwhite (3 Sorten):** Die Hersteller-Tabelle ist kaputt. Es steht nur die Energie da (Vanille 1526 kJ / 359 kcal, Schokolade 1417 / 333, Cinnamon Roll 1581 / 372), alle anderen Zeilen fehlen. Unvollständig, deshalb nicht eingetragen.

## Gesucht, aber nicht gefunden (mit Grund)

- **Weider Protein 80 (12 Sorten), Mega Mass 4000 (Erdbeere, Schokolade + Vanille 7 kg), Premium EAA (3), Premium Hydration (2):** Die Nährwerttabellen auf weider.de lädt die App „TableMaster“ vom Host `tablemaster-v2.activory.com`. Diesen Host lässt das Sitzungsnetz nicht zu. Die Rückseitenbilder gibt es nur in 1250 px. Bei Protein 80 und Mega Mass sind die Ziffern darauf verschwommen, bei EAA ist die Tabelle von der Dosenrundung abgeschnitten. Nicht sicher Ziffer für Ziffer lesbar, deshalb nicht eingetragen. Weider Whey Coffee und Yippie Bar führt der Weider-Shop nicht.
- **Weider Premium Collagen (D):** Das Hersteller-Etikett zeigt selbst nur Wirkstoffe (Kollagenpeptide 10 g, Glycin, Taurin, Vit. C, Mangan, Kupfer pro 12 g) und keinen Brennwert. Eine vollständige Tabelle gibt es also auch beim Hersteller nicht.
- **ON Gold Standard Erdbeere:** ON DE hat für „Delicious Strawberry“ ausdrücklich „No nutritional information available for this variant“.
- **ON Serious Mass (4 Sorten):** Im DE-Herstellershop gibt es keine eigene Produktseite. body-attack.de (Strawberry 5330 g) hat eine Tabelle ohne ges. FS und Salz, also unvollständig.
- **Scitec Egg Pro Schokolade (D, Fett fehlt):** Auch auf scitecnutrition.com fehlt die Fettzeile in der Tabelle. Amino Charge, BCAA Xpress und EAA Xpress findet die Herstellersuche nicht mehr.
- **Body Attack (Pre Attack 3.0, Protein Nut Choc, Soße Joghurt, YamBam Cookie'n Chocolate, Davina Vanille):** Auf body-attack.de gibt es nur noch Pre Attack 3.1. Nut Choc und Cookie'n Chocolate sind nicht mehr im Sortiment. YamBam Peanut Butter Caramel und Oatsnack haben dort eine Tabelle ohne gesättigte Fettsäuren, die D-Lücke bleibt also. Body Attack Erdnussbutter: Das Etikett-PDF nennt keine Portion.
- **Nano Supps BCAA Nano, Epic Juice, Protein Cream (330 g):** BCAA und Epic Juice führt nanosupps.com nicht. Protein Cream gibt es dort nur als 250 g, ohne Tabelle.
- **Doctor's Best, Now, Nutrex, GN K2, Sinob, Vast (Blatt C):** Die Shopbeschreibung nennt schon die Portion als Kapsel- bzw. Tropfenzahl (z. B. „1 Kapsel“, „6 Tabletten“, „3 Messlöffel“). Eine Grammangabe gibt es bei Kapseln nicht. Keine neue Quelle gesucht.
- **EAN-Suche:** In Shopify hat keine der offenen Varianten einen Barcode hinterlegt. Ein Abgleich über EAN war deshalb nicht möglich.
- **Nicht erneut probiert** (in Runde 1 bis 3 schon ohne Erfolg oder gesperrt): Shop Apotheke, DocMorris/medpex, VitalAbo, Altshop, gigasnutrition.com, godsrage.com, teamwarrior.com, srs-nutrition.de. Atlas, BADASS, Best Joy, Yava, Classic, Lenny & Larry's (nur US-Etiketten), Vast, GN: keine neue erreichbare Quelle.

## Gesperrte Hosts (Runde 4)

- Vom Sitzungsnetz abgelehnt (HTTP 403 vom Proxy, keine Bot-Prüfung): `tablemaster-v2.activory.com` (Weider-Tabellen), `vastsports.eu`, `www.bestbody.de`, `www.best-body-shop.de`, `www.biotechusa.de`, `shop.biotechusa.com`, `www.nutrend.eu`, `www.dm.de`, `www.rossmann.de`, `www.mueller.de`, `www.amazon.de`, `world.openfoodfacts.org`, `images.openfoodfacts.org`, `es.weider.de`, Suchmaschinen (Google, Bing, DuckDuckGo).
- Mit Bot-Schutz bzw. 403 (nicht umgangen, wie in Runde 3): `www.decathlon.de`, `www.kaufland.de`, `www.galaxus.ch`, `gymbeam.com`.
- Neu erreichbar (kein Prüfschritt): `www.optimumnutrition.com`, `www.weider.de`, `nanosupps.com`, `scitecnutrition.com`, `www.body-attack.de`.

## Quellen

- https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu (Varianten 52105832038667, 52105832268043, 52105832694027, 52105832628491), https://www.optimumnutrition.com/de-de/products/serious-mass-gainer-kreatin-paket
- https://nanosupps.com/products/whey-protein-1000g-vanilla-milkshake, …/whey-protein-1000g-strawberry-milkshake, …/protein-chips-cheese-40g, …/protein-chips-paprika-40g, …/protein-chips-bbq-40g, …/protein-chips-sour-cream-and-onion-40g, …/protein-pancake-mix-vanilla
- Weider-Etikettenbilder (cdn.shopify.com, Shop weider.de): `Weider_60_Cookies_CreamBack_OnlineShopKopie.webp`, `Weider_60_SaltedPeanut-CaramelBack_OnlineShopKopie.webp`, `IsoWhey100CFMCookies_CreamBack01.webp`, `IsoWhey100CFMCookies_CreamBack02.webp`, `Produktvorlage_RicePudding_back2.png`, `Weider_PremiumAminoFreshOrangeBack_OnlineShopKopie.webp`, `PremiumCollagen_Back.webp`
- https://scitecnutrition.com/vitamin-e/scitec-nutrition-vitamin-e-100-g-c-p4808, https://scitecnutrition.com/egg-proteins/scitec-nutrition-egg-pro-0-9-kg-p6763
- https://www.body-attack.de/body-attack-carb-control-proteinriegel-stracciatella-100-g, Etikett-PDF https://www.body-attack.de/media/3f/03/de/1777590232/5953_5.pdf

## Unsicher / Platzhalter

- Herstellershops zeigen die **aktuelle** Rezeptur. Eine ältere Dose im Laden kann abweichen (bei ON Cookies & Cream gab es laut Runde 2 schon zwei Rezepturen). Die Hinweise in `runde4.json` sagen das.
- ON-Packungsgrößen im Herstellershop (896 g / 2,27 kg) entsprechen nicht genau den Shop-Varianten 780 g / 2000 g. Die Werte pro 100 g sind je Sorte gleich, die Größe der Dose im Laden ist aber nicht belegt.
- Nano Supps: Der Herstellershop ist ungarisch/englisch. Der Hersteller ist derselbe, aber ob die deutsche Ware dieselbe Charge bzw. Rezeptur ist, ist nicht geprüft.
- Weider Isolate C&C: abgelesen vom Etikett der 2-kg-Dose. Für 908 g gibt es kein Rückseitenbild.

## Für Kollegen

- **Shopify-Spezialist:** `runde4.json` hat dasselbe Format wie `runde3.json`. Schlüssel = Sorte genau wie im Shop. Bei ON Gold Standard und Weider Isolate gilt der Eintrag für beide Größen der Sorte. Barbecue (Chips) und Isolate C&C **ersetzen** die vorhandene unvollständige Tabelle. `runde4-portionen.json` hat je Produkt `portion`, `quelle` und `hinweis`.
- **Chef/Tim:** Für Weider wäre es ein großer Hebel, wenn der Host `tablemaster-v2.activory.com` freigegeben würde. Dann kämen die Tabellen direkt vom Hersteller für Protein 80 (12 Sorten), Mega Mass, Premium EAA und Hydration. Bis dahin helfen nur Etikettenfotos von Mario (steht in `brauche-vom-kunden.md`).
