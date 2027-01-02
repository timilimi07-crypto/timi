# Nährwerte Runde 6
Stand: 02.01.2027 · von: recherche · Grundlage: `naehrwerte-fehlliste.xlsx` (A 126 Sorten, D 29, C 10)

## Ergebnis

In `naehrwerte/runde6.json` stehen **14 Varianten-Einträge**. In Shopify wurde nichts geschrieben.

| Blatt | offen | geliefert | Einträge |
|---|---|---|---|
| A Sorten ohne Werte | 126 | **2** | BioTech Iso Whey Zero Clear 500 g: Pfirsich-Eistee, Tropische Früchte |
| D Tabelle unvollständig | 29 | **1** | Davina Oatsnack Schokolade (ges. Fettsäuren und Ballaststoffe ergänzt) |
| C Portionsgröße fehlt | 10 Produkte | **5 Produkte / 11 Varianten** | Carb Control (7 Sorten), Doctor's Best MSM, ON Creatine, Scitec Vitamin E, Weider Premium Amino Orange |

Alle 14 Einträge bestehen die Prüfung: kJ ≈ kcal × 4,184 (höchstens 1,8 % Abweichung), gesättigte Fettsäuren ≤ Fett, Zucker ≤ Kohlenhydrate, Summe ≤ 90,3 g. Die Hinweistexte sind für Kunden geschrieben und enthalten keine internen Notizen.

**Format:** Eine Liste von Objekten `{handle, variant_id, variante, value}`, wie im Auftrag beschrieben. `value` ist genauso aufgebaut wie ein Eintrag in `runde5.json`. Achtung: `runde5.json` selbst ist nach Handle und Sorte verschachtelt und keine Liste.

### Gefunden je Eintrag

| Handle | Variante | Blatt | Quelle | Bemerkung |
|---|---|---|---|---|
| `biotech-usa-iso-whey-zero-clear` | 500g / Pfirsich-Eistee | A | [Shop Apotheke, 500 g, Pirsich-Eistee](https://www.shop-apotheke.com/fitness/upmLHCATL/biotech-iso-whey-zero-clear-pirsich-eistee.htm) | Händler. Seite mit Sortenangabe „Pirsich-Eistee, 500 g“. 1496 kJ / 352 kcal, Eiweiß 84 g, Portion 25 g. |
| `biotech-usa-iso-whey-zero-clear` | 500g / Tropische Früchte | A | [Shop Apotheke, 500 g, Tropische Früchte](https://www.shop-apotheke.com/fitness/upmZZKAG2/biotech-iso-whey-zero-clear-tropische-fruechte.htm) | Händler, gleiche Werte. |
| `davina-oatsnack` | 65g / Schokolade | D | [DocMorris, Oat Snack Schoko 65 g](https://www.docmorris.de/oat-snack-riegel-schoko-65-g-riegel/H5WVTV39) | Tabelle „Nährwerttabelle – Schoko“. Energie, Fett, KH, Zucker, Eiweiß und Salz stimmen **genau** mit der bisherigen Body-Attack-Tabelle überein. Neu: ges. FS 8,0 g und Ballaststoffe 4,5 g. Portionsspalte laut Händler. |
| `body-attack-carb-control` | alle 7 Sorten | C | Bestehende Etikett-PDFs von Body Attack | Portion „100 g (1 Riegel)“. Der Riegel wiegt 100 g, deshalb ist die Portionsspalte = pro 100 g. Die Quelle für die Portion ist Runde 4 ([Produktseite](https://www.body-attack.de/body-attack-carb-control-proteinriegel-stracciatella-100-g)). |
| `doctor-s-best-msm-powder-mit-optimsm` | 250g | C | Portion laut [doctorsbest.com](https://www.doctorsbest.com/products/doctor-s-best-msm-powder-with-optimsm-8-8-oz-250-g-5) (Runde 5) | Aus „3 Messlöffel“ wird „3 g (3 Messlöffel)“. |
| `optimum-nutrition-micronised-creatine-powder` | 317g / neutral | C | Portion 3,4 g laut [ON DE](https://www.optimumnutrition.com/de-de/products/serious-mass-gainer-kreatin-paket) (Runde 4) | Der alte Hinweis („Portionsgröße unterscheidet sich zwischen den Händlern …“) ist ersetzt. |
| `scitec-nutrition-vitamin-e` | 100 Kapseln | C | Portion laut [scitecnutrition.com](https://scitecnutrition.com/vitamin-e/scitec-nutrition-vitamin-e-100-g-c-p4808) (Runde 4) | Portion „1 Kapsel“. |
| `weider-premium-amino-powder` | 800g / Orange | C | Portion laut Weider-Etikett (Runde 4) | Portion 40 g. Die Portionswerte habe ich aus den Werten pro 100 g × 0,4 gerechnet, weil der Hersteller die Portionsgröße nennt. |

## Nicht gefunden (mit versuchten Quellen)

**Netz in dieser Sitzung:** Erreichbar waren shop-apotheke.com/.at, docmorris.de, medpex.de, vitalabo.com, aponeo.de, body-attack.de, scitecnutrition.com, shop.biotechusa.de, eiweissdealer24.de (Altshop) sowie die Shopify-Shops weider.de, nanosupps.com, optimumnutrition.com, sinob.de, teamwarrior.com und godsrage.com.
- Die Shopify-Shops antworten auf curl mit HTTP 429 („rate limited“). Im normalen Headless-Chromium laden sie. Den Limit habe ich nicht umgangen. Ich habe nur einzelne Seiten im Browser geöffnet.
- Vom Sitzungsnetz gesperrt: vastsports.eu, best-body-shop.de, badassnutrition.eu, gigasnutrition.com, kulturistika.com, vitamins.lv, gymroom.de, asda.com, portal.scitecnutrition.com, lennylarry.com, openfoodfacts, Suchmaschinen (Google, Bing, DuckDuckGo), tablemaster-v2.activory.com (im Browser). Dort war in Runde 5 ein Teil der Quellen.

| Produkt / Sorten | Blatt | Diesmal versucht | Ergebnis |
|---|---|---|---|
| Nano Supps Eggwhite Vanille, Zimtschnecke | A | nanosupps.com, 750-g-Seiten (vanilia, cinnamon-roll) | Die Hersteller-Tabelle ist weiter kaputt: Nur die Energie ist da (1526 bzw. 1581 kJ), der Rest fehlt. |
| Nano Supps Hype Pump Erdbeere | A | nanosupps.com | Dort gibt es nur „Strawberry Kiwi“, und zwar mit der Platzhalter-Tabelle (alles 0 kJ / 0 g). Name passt nicht, Tabelle unplausibel. |
| Nano Supps Protein Cream weiße Schokolade | A | nanosupps.com, 250 g | Keine Tabelle. |
| Nano Supps BCAA Nano (8), Epic Juice Mango | A | nanosupps.com-Suche, WebSearch (Apotheken) | Nicht im Sortiment des Herstellers, bei keinem erreichbaren Händler. |
| Warrior Crunch (9 Sorten) | A | teamwarrior.com | Der Link zur Key-Lime-Pie-Seite führt jetzt auf die Hauptseite. Dort gibt es nur noch Salted Caramel, Choc Chip Cookie Dough, Dark Chocolate Peanut und Banoffee Pie. In den Apotheken nichts. |
| ON Gold Standard Erdbeere, dunkle Schokolade | A | optimumnutrition.com (de-de), Nährwertdaten aller 48 Varianten im Seitencode | „Delicious Strawberry“ hat in keiner Größe Daten. Eine Sorte „Dark Chocolate“ gibt es nicht, nur „Double Rich Chocolate“. |
| Sinob Honest Whey Schokolade | A | sinob.de | Weiter nur Schokolade Sahne, Schokolade Banane und weiße Schokolade Kokos. |
| Weider Yippie Bar (5), Whey Coffee | A | WebSearch Apotheken, weider.de-Suche | DocMorris und Shop Apotheke führen nur die „Yippie Fruits Bar“ (anderes Produkt). |
| Lenny & Larry's (5) | A | WebSearch Shop Apotheke | Double Chocolate, Donut und PB Choc Chip sind nicht gelistet. Birthday Cake und White Choc Macadamia sind ohne vollständige Tabelle (wie in Runde 2). |
| Body Attack Low Sugar Cookies Mandel, Nut Choc Milky Vanilla, Soße Joghurt, Pre Attack 3.0 | A | WebSearch body-attack.de-Etiketten, Apotheken | Kein Etikett und kein Händler gefunden. |
| Best Joy Cooking Spray (4) | A | WebSearch | Keine Seite der Marke gefunden. |
| Classic / Eiweissdealer24 (43) | A | Altshop eiweissdealer24.de | Die Classic-Whey-Seite hat eine einzige Tabelle ohne Sortenangabe (1690 kJ / 399 kcal, Eiweiß 76,6 g, Salz 1,1 g; die Zutaten nennen Vanilleschotenpulver). Sie gilt also nicht sicher für Cookies & Cream und Schokolade. Nicht eingetragen. |
| Vast, GN, Gods Rage, Atlas, Yava, SRS, Big Zone, BADASS, Best Body (Gourmet, Vital Drink, Collagen) | A/D | – | Die Herstellerquellen sind im Netz gesperrt. Neue erreichbare Händler habe ich nicht gefunden. |
| BioTech Supernova (3), L-Carnitine Orange | D | – | Der Hersteller nennt nur Wirkstoffe, keine Nährwerttabelle (wie in Runde 1). Eine vollständige Tabelle gibt es also nicht. |
| Weider Premium Collagen, Premium Hydration (2) | D | – | Auch beim Hersteller nur Wirkstoffe (Runde 4b). |
| Classic Mineral Liquid Himbeere | D | – | Keine Quelle. |
| GN Rice Pudding, Now Spirulina, Now Chlorella, Nutrex Vitadapt | C | Shopify-Metafelder gelesen | Diese Varianten haben **kein** Nährwert-Metafeld, obwohl `runde5-eingetragen.md` Portionen für GN, Now und Nutrex nennt. Die Vorgabe war „bestehendes Metafeld + Portion“, deshalb kein Eintrag. Bitte prüfen, ob das Einspielen in Runde 5 bei diesen Varianten gescheitert ist. |
| Body Attack Erdnussbutter | C | – | Das Hersteller-Etikett nennt keine Portion (Runde 4). |

## Widersprüche (gefunden, aber nicht eingetragen)

- **Weider Maximum Krea-Genic (D, Salz fehlt):** Das aktuelle Etikett auf weider.de ([Seitenansicht 200 Kapseln](https://www.weider.de/cdn/shop/files/Weider_KreaGenic200Side_OnlineShopKopie.webp)) zeigt **nur Wirkstoffe pro 4 Kapseln**: Krea-Genic 3612 mg, davon Kreatinmonohydrat 3397 mg, davon Kreatin 3000 mg. Energie, Makros und Salz fehlen dort ganz. Das Shop-Metafeld (aus der alten Beschreibung) nennt dagegen **5 Kapseln** pro Portion, 3412 mg Krea-Genic, 228 kJ / 53 kcal und 11,8 g Eiweiß pro 100 g. Das ist wohl eine ältere Rezeptur oder Dosierung. Die Salzzeile lässt sich nicht ergänzen. Das bestehende Metafeld sollte jemand mit der Dose im Laden abgleichen.
- **Weider Mega Mass 4000 Vanille (D) und Schokolade (A):** Wie in Runde 4b steht Salz bei 0 g pro 100 g, aber bei über 0 g pro Portion. Die Rückseite der Vanille-Dose auf weider.de zeigt keine Nährwerttabelle, und die TableMaster-Tabelle lädt im Browser nicht. Keine Änderung.
- **Best Body Vital Drink ZeroP Apfel Holunderblüte (A):** Drei Händler nennen drei verschiedene Tabellen. VitalAbo: 214 kJ / 51 kcal, KH 0,6 g. DocMorris: 222 kJ / 52 kcal, KH 1,4 g, Zucker 0,8 g. Shop Apotheke: 213 kJ / 49 kcal, KH 1,8 g. Außerdem ist unklar, ob es sich um ZeroP oder den 1:80-Vital-Drink handelt.
- **Best Body Clear Water Whey Limette Minze (D) und Eistee-Pfirsich (A):** VitalAbo nennt 1821 kJ / 435 kcal bei 78 g Eiweiß, 1,9 g KH und 0,3 g Fett. Aus den Makros ergeben sich aber nur rund 322 kcal. Auch die Portionsspalte passt nicht (102 kcal bei 30 g). Das bestehende Metafeld hat 1450 kJ zu 435 kcal. Unplausibel, nicht eingetragen.
- **Davina Oatsnack Vanille (A):** Shop Apotheke und APONEO nennen 1818 kJ / 434 kcal, Zweirad Stadler 1684 kJ / 401 kcal, DocMorris pro Riegel 1089 kJ / 259 kcal. Drei Fassungen, nicht eingetragen.

## Unsicher / Platzhalter

- **Iso Whey Zero Clear:** Die drei Sortenseiten der 500-g-Dose bei Shop Apotheke (Pirsich-Eistee, Tropische Früchte, Red Berry) zeigen dieselbe Tabelle. Bei der 1-kg-Dose hatten medpex und Shop Apotheke Österreich je Sorte eigene Seiten, auch dort waren die Werte für alle Sorten gleich (1493 kJ / 351 kcal, KH 2,7 g, Runde 2). Die gleichen Werte sind also plausibel. Sie kommen aber von einem Händler und nicht vom Hersteller. Die 500-g-Seite ist genau die Packung im Shop.
- **MSM und Vitamin E:** Das bestehende Metafeld hat `quelle: ""` und `quelle_typ: "beschreibung"`. Ich habe nur `portion`, `hinweis` und `stand` geändert. Die Quelle der Portion steht hier im Bericht.
- **Weider Amino Orange:** Die Tabelle stammt vom Händler DocMorris (Runde 2), die Portion vom Weider-Etikett. Die Portionswerte sind gerechnet (× 0,4) und auf ganze Zahlen (ab 10) bzw. eine Nachkommastelle gerundet.
- **ON Creatine 3,4 g:** Diese Angabe steht auf der ON-Seite des Pakets „Serious Mass + Kreatin“, nicht auf einer eigenen Creatine-Seite.

## Quellen

- https://www.shop-apotheke.com/fitness/upmLHCATL/biotech-iso-whey-zero-clear-pirsich-eistee.htm
- https://www.shop-apotheke.com/fitness/upmZZKAG2/biotech-iso-whey-zero-clear-tropische-fruechte.htm
- https://www.shop-apotheke.com/fitness/upmCCYKKY/biotech-iso-whey-zero-clear-red-berry.htm (Vergleich)
- https://www.docmorris.de/oat-snack-riegel-schoko-65-g-riegel/H5WVTV39
- https://www.weider.de/products/krea-genic-caps (Etikettbilder `Weider_KreaGenic200Back/Side_OnlineShopKopie.webp`)
- https://www.weider.de/products/mega-mass-4000 (Etikett `Weider___Mega_Mass_4000_Vanilla_Back___Online_Shop_Kopie.webp`)
- https://nanosupps.com/products/egg-white-protein-powder-750g-vanilia, …-cinnamon-roll, …-chocolate, …/hype-pump-420g-strawberry-kiwi, …/protein-cream-250g-white-chocolete
- https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu?variant=52105833152779
- https://sinob.de/products/honest-whey
- https://teamwarrior.com/products/warrior-crunch-protein-bars-12-x-64g-key-lime-pie (leitet auf die Hauptseite um)
- https://eiweissdealer24.de/nahrungsergaenzungen/eiweiss-protein/wheyprotein/1226/eiweissdealer-24-classic-whey-protein
- https://www.vitalabo.com/best-body-nutrition/clear-water-whey-isolate-hydrolysate (laut Suchtreffer)
- Portionsquellen aus Runde 4/5: siehe `runde4-portionen.json`, `runde5-portionen.json`

## Für Kollegen

- **Shopify-Spezialist:** Die 3 A/D-Einträge **ersetzen** das Metafeld. Bei Pfirsich-Eistee steht bisher eine Beschreibungstabelle mit denselben Zahlen, aber ohne Quelle. Die 11 C-Einträge sind das bestehende Metafeld plus `portion`, neuem `hinweis` und `stand`. Bei Carb Control und Amino Orange kommt außerdem die Portionsspalte dazu.
- **Chef/Tim:** Mit dem jetzigen Netz ist bei den Resten kaum noch etwas zu holen. Was helfen würde, in dieser Reihenfolge: (1) Etikettenfotos von Mario (steht in `brauche-vom-kunden.md`), (2) Freigabe für `vastsports.eu`, `best-body-shop.de` und `gigasnutrition.com`. Dort war in Runde 5 ein Teil der Quellen, zusammen rund 40 offene Sorten. Ob Gigas ohne Bot-Prüfung lädt, ist offen.
