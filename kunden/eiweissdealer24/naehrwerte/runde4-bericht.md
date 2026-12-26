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

- **Weider Protein 80, Mega Mass, Premium EAA, Hydration:** siehe Abschnitt „Runde 4b – Weider über TableMaster“ weiter unten. Weider Whey Coffee und Yippie Bar führt der Weider-Shop nicht.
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

- Vom Sitzungsnetz abgelehnt (HTTP 403 vom Proxy, keine Bot-Prüfung): `tablemaster-v2.activory.com` (Weider-Tabellen; später von Tim freigegeben, siehe Runde 4b), `vastsports.eu`, `www.bestbody.de`, `www.best-body-shop.de`, `www.biotechusa.de`, `shop.biotechusa.com`, `www.nutrend.eu`, `www.dm.de`, `www.rossmann.de`, `www.mueller.de`, `www.amazon.de`, `world.openfoodfacts.org`, `images.openfoodfacts.org`, `es.weider.de`, Suchmaschinen (Google, Bing, DuckDuckGo).
- Mit Bot-Schutz bzw. 403 (nicht umgangen, wie in Runde 3): `www.decathlon.de`, `www.kaufland.de`, `www.galaxus.ch`, `gymbeam.com`.
- Neu erreichbar (kein Prüfschritt): `www.optimumnutrition.com`, `www.weider.de`, `nanosupps.com`, `scitecnutrition.com`, `www.body-attack.de`.

## Quellen

- https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu (Varianten 52105832038667, 52105832268043, 52105832694027, 52105832628491), https://www.optimumnutrition.com/de-de/products/serious-mass-gainer-kreatin-paket
- https://nanosupps.com/products/whey-protein-1000g-vanilla-milkshake, …/whey-protein-1000g-strawberry-milkshake, …/protein-chips-cheese-40g, …/protein-chips-paprika-40g, …/protein-chips-bbq-40g, …/protein-chips-sour-cream-and-onion-40g, …/protein-pancake-mix-vanilla
- Weider-Etikettenbilder (cdn.shopify.com, Shop weider.de): `Weider_60_Cookies_CreamBack_OnlineShopKopie.webp`, `Weider_60_SaltedPeanut-CaramelBack_OnlineShopKopie.webp`, `IsoWhey100CFMCookies_CreamBack01.webp`, `IsoWhey100CFMCookies_CreamBack02.webp`, `Produktvorlage_RicePudding_back2.png`, `Weider_PremiumAminoFreshOrangeBack_OnlineShopKopie.webp`, `PremiumCollagen_Back.webp`
- https://scitecnutrition.com/vitamin-e/scitec-nutrition-vitamin-e-100-g-c-p4808, https://scitecnutrition.com/egg-proteins/scitec-nutrition-egg-pro-0-9-kg-p6763
- https://www.body-attack.de/body-attack-carb-control-proteinriegel-stracciatella-100-g, Etikett-PDF https://www.body-attack.de/media/3f/03/de/1777590232/5953_5.pdf

## Unsicher / Platzhalter

- Herstellershops zeigen die **aktuelle** Rezeptur. Eine ältere Dose im Laden kann abweichen (bei ON Cookies & Cream gab es laut Runde 2 schon zwei Rezepturen). Im Feld `hinweis` steht dazu nur „Stand 12/2026“; die Einzelheiten stehen hier im Bericht.
- ON-Packungsgrößen im Herstellershop (896 g / 2,27 kg) entsprechen nicht genau den Shop-Varianten 780 g / 2000 g. Die Werte pro 100 g sind je Sorte gleich, die Größe der Dose im Laden ist aber nicht belegt.
- Nano Supps: Der Herstellershop ist ungarisch/englisch. Der Hersteller ist derselbe, aber ob die deutsche Ware dieselbe Charge bzw. Rezeptur ist, ist nicht geprüft.
- Weider Isolate C&C: abgelesen vom Etikett der 2-kg-Dose. Für 908 g gibt es kein Rückseitenbild.

## Für Kollegen

- **Shopify-Spezialist:** `runde4.json` hat dasselbe Format wie `runde3.json`. Schlüssel = Sorte genau wie im Shop. Bei ON Gold Standard und Weider Isolate gilt der Eintrag für beide Größen der Sorte. Barbecue (Chips) und Isolate C&C **ersetzen** die vorhandene unvollständige Tabelle. `runde4-portionen.json` hat je Produkt `portion`, `quelle` und `hinweis`.
- **Chef/Tim:** Erledigt: `tablemaster-v2.activory.com` ist freigegeben, die Weider-Tabellen stehen in `runde4b-weider.json` (Abschnitt Runde 4b).
- **Hinweis-Texte:** In `runde4.json` und `runde4-portionen.json` habe ich die `hinweis`-Felder am 26.12. auf kundentaugliche Kurztexte gekürzt (Hersteller, Stand, Portion). Interne Angaben (Packungsgröße der Quelle, Zuordnung der Sortennamen, ersetzte D-Zeilen) stehen nur noch in diesem Bericht.

## Runde 4b – Weider über TableMaster (26.12.2026)

Tim hat `tablemaster-v2.activory.com` freigegeben. Ich habe jede Weider-Variante einzeln mit `?variant=<id>` auf weider.de geöffnet (Playwright, normaler Aufruf) und die TableMaster-Tabelle ausgelesen. Die Tabelle wechselt je Variante. Ergebnis: **15 Sorten in 4 Produkten** in `naehrwerte/runde4b-weider.json`. Alle sind Herstellerangaben (kein `quelle_typ`). Alle 15 bestehen die Prüfung: kJ zu kcal × 4,184 höchstens 24 kJ Abweichung, ges. FS ≤ Fett, Zucker ≤ KH, Summe ≤ 92,4 g. Nichts wurde in Shopify geschrieben.

| Handle | Sorten (Shop-Name) | Blatt | Portion |
|---|---|---|---|
| `weider-protein-80` | Vanille, Schokolade, Erdbeere, Cookies & Cream, Stracciatella, Zitrone-Quark, Toffee Karamell, Waldfrucht-Joghurt, Himbeer-Sahne, Haselnuss-Nougat (10) | A | 30 g in 300 ml Wasser, mit Vitamin B6 und Calcium (% NRV) |
| `weider-isolate-whey-100-cfm` | Vanille (gilt für 908 g und 2 kg) | (Kontrolle) | 30 g |
| `weider-giant-mega-mass-4000` | Erdbeere | A | 150 g in 550 ml Wasser, mit Vitaminen, Mineralstoffen, Kreatin |
| `weider-premium-eaa-zero` | Pfirsich-Eistee, Pink Lemonade (Zitrone), Tropical (3) | A | 13 g in 500 ml Wasser, mit Aminosäurebilanz |

**Gegenprobe mit den Etiketten:** Bei Protein 80 zeigen mehrere Sorten im TableMaster genau dieselben Zahlen (z. B. Haselnuss, Citrus-Quark, Waldfrucht = Erdbeere). Deshalb habe ich jede Sorte mit dem Rückseitenbild im Weider-Shop verglichen. Die Bilder sind unscharf, die Zeilen lassen sich aber gegen die Tabelle prüfen. Eingetragen habe ich nur Sorten, bei denen Tabelle und Etikett übereinstimmen.

**Sortennamen-Zuordnung (Shop ↔ Weider):** Schokolade = Schoko, Zitrone-Quark = Citrus-Quark (Etikettbild heißt „Lemon_Curd“), Toffee Karamell = Toffee Caramel, Pfirsich-Eistee = Peach Ice Tea, Pink Lemonade (Zitrone) = Pink Lemonade. Bitte bei Zitrone-Quark kurz mit der Dose im Laden abgleichen.

**EAA:** Der Hersteller schreibt „Enthält kein Fett, gesättigte Fettsäuren und Zucker“. Deshalb stehen dort Fett, ges. FS und Zucker mit 0 g. Die Eiweißangabe (62 g) ist nach VO (EU) 1169/2011 gerechnet. Der wahre Eiweißgehalt (78,2 g) steht im `hinweis`.

### Gefunden, aber NICHT eingetragen (Widerspruch)

- **Protein 80 Banane:** Die Tabelle nennt Salz 0,28 g, das Etikett 0,34 g pro 100 g.
- **Protein 80 Brownie-Double Choc:** Die Tabelle zeigt die Erdbeer-Werte (1550 kJ, Fett 1,6 g). Das Etikett zeigt etwa 1529 kJ / 361 kcal und Fett 2,3 g. Die Tabelle ist hier offensichtlich falsch zugeordnet.
- **Mega Mass Vanille und Schokolade (A Schokolade, D Vanille 7 kg):** Salz steht mit „0 g“ pro 100 g, aber mit 0,27 g bzw. 0,21 g pro 150-g-Portion. Das passt nicht zusammen. Die übrigen Werte wären Vanille: 1550 kJ / 365 kcal, Fett 0,8, ges. FS 0,5, KH 69, Zucker 11,3, Eiweiß 20. Schokolade: 1534 / 362, 1,6 / 0,9 / 66 / 10,6, Eiweiß 19. Mit der Salzlücke wäre die Tabelle wieder unvollständig, deshalb nicht eingetragen.
- **Isolate Schoko und Erdbeere (2 kg / 908 g):** TableMaster und Etikett widersprechen sich.
  - Schoko: Tabelle 1547 kJ / 365 kcal, KH 2,1, Eiweiß 77. Etikett 1587 / 374, KH 3,1, Eiweiß 83.
  - Erdbeere: Tabelle 1551 / 365, Eiweiß 79. Etikett 1583 / 373, Eiweiß 85.
  - Isolate Vanille stimmt dagegen in beiden Quellen überein.
- **Isolate Cookies & Cream:** Die Tabelle hat dort kJ und kcal vertauscht (1504 kJ / 451 kcal). Die übrigen Werte stimmen mit dem Etikett überein. Der Eintrag aus `runde4.json` (nach Etikett) bleibt richtig.

### Weiterhin offen

- **Premium Hydration Orange und Wildbeere (D):** Auch die Hersteller-Tabelle hat nur Mineralstoffe und Wirkstoffe pro 7-g-Portion (Kalium 300 mg, Chlorid 240 mg, Calcium 80 mg, Magnesium 85 mg, Natrium 160 mg, Kokoswasserpulver 2000 mg, Taurin 500 mg, Glutapep 300 mg, AstraGin 25 mg) und keinen Brennwert. Eine vollständige Tabelle gibt es beim Hersteller nicht.
- **Premium Collagen (D):** Die TableMaster-Tabelle zeigt ebenfalls nur Wirkstoffe pro 12 g, wie das Etikett.
- **Premium Amino Orange (C):** Die Portion steht schon in `runde4-portionen.json` (40 g). TableMaster bestätigt das: „40 g Pulver in 500 ml Wasser“.
- **Whey Coffee, Yippie Bar (6 Sorten):** Diese Produkte führt weider.de nicht, deshalb gibt es auch keine TableMaster-Tabelle.

### Quellen Runde 4b
- https://www.weider.de/products/protein-80-plus?variant=… (Varianten-IDs stehen je Eintrag unter `quelle`), …/isolate-whey-100-cfm, …/mega-mass-4000, …/premium-eaa, …/premium-hydration, …/premium-amino, …/premium-collagen. Die Tabellen werden von `tablemaster-v2.activory.com` eingebettet.
- Gegenprobe: Rückseitenbilder `Weider_P80_<Sorte>_500g_Back_Online_Shop_Kopie.webp`, `IsoWhey100CFMVanillaCreamBack01.webp`, `IsoWhey100CFMChocoFondantBack01.webp`, `IsoWhey100StrawberryBack01.webp` (cdn.shopify.com, Shop weider.de).
