# Best Body – Runde 2 (Händler): nicht eingetragen
Stand: 23.12.2026 · von: recherche (Gruppe G2)

**38 von 45 Sorten** bleiben offen. Eingetragen sind 7 Sorten in `haendler-bestbody.json`.

Erreichbar waren: Shop Apotheke (SA), DocMorris (DM, = medpex), VitalAbo (VA, nur per curl; Playwright bekommt „Error 425 Security Filtering“).
Blockiert (HTTP 403 bzw. Captcha/Akamai, nicht umgangen): www.decathlon.de, www.kaufland.de, www.galaxus.ch, gymbeam.com, www.rewe.de. Aponeo führt kein Best Body.

Abkürzungen: E = Energie, F = Fett, ges. = gesättigte Fettsäuren, KH = Kohlenhydrate, Z = Zucker, mA = mehrwertige Alkohole, EW = Eiweiß. Alle Werte pro 100 ml Konzentrat (Vital Drink) bzw. pro 100 g.

**Wichtig zu VitalAbo:** VitalAbo rechnet die kJ selbst aus den kcal aus (kcal × 4,1868, gerundet). Das stimmt bei allen 39 geprüften VitalAbo-Werten pro 100 ml bzw. 100 g, z. B. 43 kcal → 180 kJ, 93 kcal → 389 kJ, 364 kcal → 1524 kJ. Deshalb weicht VitalAbo bei den kJ fast immer um 2–22 kJ von Shop Apotheke und DocMorris ab, auch wenn alle anderen Werte gleich sind. Laut Regel „abweichende Werte → nicht eintragen“ habe ich diese Sorten **nicht** eingetragen. Sie stehen unter A und sind bereit, falls der Chef sie freigibt.

**Wichtig zu DocMorris:** Auf etwa 22 Vital-Drink-Seiten zeigt DocMorris eine von zwei immer gleichen Standardtabellen (222 kJ / 52 kcal, KH 1,4 g, Salz 0,95 g bzw. 213 kJ / 49 kcal mit Vitamin A, C, E = Tabelle der Sorte A-C-E). Zur Sorte passende Tabellen haben bei DocMorris die Überschrift „Nährwerttabelle – <Sorte>“. Nur diese habe ich verwendet.

## A) Werte gleich, nur kJ bei VitalAbo umgerechnet → entscheidungsreif (11)

| Handle | Geschmack (Shop) | Quelle(n) mit Etikett-kJ | VitalAbo | Rest |
|---|---|---|---|---|
| `best-body-vital-drink-zerop` | Grüntee Limette | SA [16761020](https://www.shop-apotheke.com/fitness/16761020/best-body-nutrition-vital-drink-zerop-gruentee-limette-1000-ml.htm) **und** DM [17614002](https://www.docmorris.de/vital-drink-zerop-gruentee-limette-/17614002): 391 kJ / 93 kcal | 389 kJ / 93 kcal | F < 0,5 g, ges. < 0,1 g, KH 0,9 g, Z 0,9 g, EW < 0,5 g, Salz 1,1 g, B1 6,6 mg, Niacin 96,0 mg, B6 8,4 mg – überall gleich |
| `best-body-vital-drink-zerop` | Granatapfel Cranberry | SA [16761014](https://www.shop-apotheke.com/fitness/16761014/best-body-nutrition-vital-drink-zerop-granatapfel-cranberry-1000-ml.htm) **und** DM [16761014](https://www.docmorris.de/bbn-vital-drink-granatapfel-cranberry/16761014): 220 kJ / 52 kcal | 218 kJ / 52 kcal | F < 0,5, ges. < 0,1, KH 0,8, Z 0,7, EW < 0,5, Salz 1,0 g – gleich |
| `best-body-vital-drink-zerop` | Erdbeere | SA [16760983](https://www.shop-apotheke.com/fitness/16760983/best-body-nutrition-vital-drink-zerop-erdbeere.htm): 183 kJ / 43 kcal | 180 kJ / 43 kcal | KH 3,6, Z 3,3, Salz 1,0 g – gleich |
| `best-body-vital-drink-zerop` | Kaktus-Feige | SA [12872337](https://www.shop-apotheke.com/fitness/12872337/best-body-nutrition-vital-drink-zerop-kaktusfeige-1000-ml.htm): 255 kJ / 60 kcal | 251 kJ / 60 kcal | KH 1,7, Z 1,7, Salz 1,0 g – gleich |
| `best-body-vital-drink-zerop` | Kiwi Stachelbeere | SA [16761043](https://www.shop-apotheke.com/fitness/16761043/best-body-nutrition-vital-drink-zerop-kiwi-stachelbeere-1000-ml.htm): 165 kJ / 38 kcal | 159 kJ / 38 kcal | KH 0,7, Z 0,7, Salz 1,0 g – gleich |
| `best-body-vital-drink-zerop` | Himbeere | DM [17614048](https://www.docmorris.de/vital-drink-zerop-himbeere/17614048) (500 ml): 187 kJ / 44 kcal | 184 kJ / 44 kcal | KH 1,4, Z 0,6, Salz 0,99 g – gleich |
| `best-body-vital-drink-zerop` | Brombeere | DM [16760931](https://www.docmorris.de/bbn-vital-drink-brombeere/16760931): 218 kJ / 51 kcal | 214 kJ / 51 kcal | KH 4,5, Z 4,3, Salz 1,0 g – gleich |
| `best-body-gourmet-premium-pro-protein` | Joghurt Zitrone | DM [16853578](https://www.docmorris.de/gourmet-premium-pro-protein-yoghurt-lemon/16853578) (500 g = 1000 g): 1554 kJ / 366 kcal | Mix-Pack: 1532 kJ / 366 kcal | F 2,4, ges. 1,1, KH 3,7, Z 2,0, EW 80, Salz 0,50 g – gleich |
| `best-body-gourmet-premium-pro-protein` | Pfirsich Aprikose Joghurt | DM [Mix-Beutel](https://www.docmorris.de/gourmet-premium-pro-protein-mix-beutel-10-x-25-g-portionsbeutel-verpackt-im-zipp/85MFLM11), Tabelle „Peach Apricot Yoghurt“: 1568 kJ / 369 kcal | 500 g und 1 kg: 1545 kJ / 369 kcal | F 2,4, ges. 1,4, KH 7,9, Z 3,7, EW 78, Salz 0,42 g – gleich |
| `best-body-protein-block` | Schokolade | SA [16902035](https://www.shop-apotheke.com/fitness/16902035/best-body-nutrition-vital-protein-block-chocolate.htm) **und** DM [Mix Box](https://www.docmorris.de/protein-block-mix-box-15-x-90-g-riegel/MH8MP73Z): 1527 kJ / 364 kcal | 1524 kJ / 364 kcal | F 9,8, ges. 5,6, KH 27, Z 1,7, mA 23, EW 51, Salz 0,68 g – gleich |
| `best-body-protein-block` | Zitrone-Joghurt | DM [11068596](https://www.docmorris.de/bbn-hardcore-proteinblock-riegel-joghurt/11068596) = DM Mix Box: 1529 kJ / 364 kcal | 1524 kJ / 364 kcal | F 9,8, ges. 5,3, KH 26, Z 2,7, mA 23, EW 51, Salz 0,67 g – gleich. **Aber:** zwei ältere SA-Seiten ([8130072](https://www.shop-apotheke.com/ernaehrung/8130072/best-body-nutrition-protein-block-riegel-lemon-yoghurt.htm), [8130065](https://www.shop-apotheke.com/ernaehrung/8130065/best-body-nutrition-bbn-hardcore-protein-block-yoghurt-lemon.htm)) zeigen je Riegel 360 bzw. 324 kcal, EW 48 g, Salz 0,2 bzw. 0,14 g (alte Rezeptur?) |

## B) Echte Abweichung zwischen Quellen → nicht eingetragen (12)

| Handle | Geschmack (Shop) | Was gefunden wurde |
|---|---|---|
| `best-body-vital-drink-zerop` | Ananas | SA [14038963](https://www.shop-apotheke.com/fitness/14038963/best-body-nutrition-vital-drink-zerop-1000-ml.htm) (Sorte nur über Zutaten „Ananassaft“ und PZN = DM „Ananas“ erkennbar): 207 kJ / 48 kcal, KH 4,1, Z 3,9, Salz 1,0 g. VA: **75 kJ / 18 kcal**, sonst gleich (VA vermutlich Tippfehler). |
| `best-body-vital-drink-zerop` | Cola | SA [16760948](https://www.shop-apotheke.com/fitness/16760948/best-body-nutrition-vital-drink-zerop-cola-1000-ml.htm): 281 kJ / 67 kcal, KH 1,1, Z 0,8, Salz 2,7 g. VA: 141,9 kJ / 33,9 kcal, F < 0,1, KH 1,1, Z 1,1, Salz 2,3 g. |
| `best-body-vital-drink-zerop` | Blutorange | SA [13974318](https://www.shop-apotheke.com/fitness/13974318/best-body-nutrition-vital-drink-zerop-blutorange-1000-ml.htm): 267 kJ / 63 kcal, KH 2,3, Z 1,4, Salz 1,1 g. VA: 247 kJ / 59 kcal, KH 1,4, Z 1,1, Salz 1 g. |
| `best-body-vital-drink-zerop` | Eistee-Pfirsich | DM [17614031](https://www.docmorris.de/vital-drink-zerop-eistee-pfirsich/17614031) (500 ml): 134 kJ / 31 kcal, KH 0,8, Z 0,7, Salz 1,1 g. VA: 155 kJ / 37 kcal, KH 1,6, Z 1,6, Salz 1 g. SA 16760960 nur Fremdhändler-Tabelle „pro 100 ml“ fertiges Getränk (8 kJ), unbrauchbar. |
| `best-body-vital-drink-zerop` | Bitter Lemon | DM [16760919](https://www.docmorris.de/bbn-vital-drink-bitter-lemon/16760919): 188 kJ / 44 kcal, KH 0,5, Z < 0,5, Salz 1,0 g. VA: 184 kJ / 44 kcal, **KH 0,4, Z 0,4** g. |
| `best-body-vital-drink-zerop` | Brazilian Sun | SA [16760925](https://www.shop-apotheke.com/fitness/16760925/best-body-nutrition-vital-drink-zerop-brazilian-sun-1000-ml.htm): 226 kJ / 53 kcal, F < 0,5, EW < 0,5, Salz 1,0 g. VA: 222 kJ / 53 kcal, **F < 0,1, EW < 0,1, Salz 1,04 g**. |
| `best-body-vital-drink-zerop` | Apfel Holunderblüte | VA: 214 kJ / 51 kcal, KH 0,6, Z 0,6, Salz 0,95 g. SA (alte Seite „Low Carb Vital Drink“, [8101939](https://www.shop-apotheke.com/fitness/8101939/best-body-nutrition-low-carb-vital-drink-apfel-holunderbluete.htm)): „128 kJ / 51 kcal“ (kJ und kcal passen nicht zusammen), Salz 0,954 g. DM nur Standardtabelle. |
| `best-body-gourmet-premium-pro-protein` | Milchschokolade | Vier Fassungen: DM 500/1000 g 1482 kJ / 350 kcal, F 3,8, KH 2,7, EW 74, Salz 0,75 g (VA-Mix-Pack gleich bis auf kJ). DM-Mix-Beutel 1566 kJ / 369 kcal, F 3,2, KH 4,2, EW 79, Salz 0,44 g (VA 500 g gleich, aber Salz „44 g“). SA ([16853609](https://www.shop-apotheke.com/fitness/16853609/best-body-nutritions-ourmet-milk-chocolate.htm)) 1547 kJ / 365 kcal, F 2,5, EW 80, Salz 0,9 g. |
| `best-body-gourmet-premium-pro-protein` | Stracciatella | DM 500/1000 g ([16853615](https://www.docmorris.de/gourmet-premium-pro-protein-stracciatella/16853615)): 1622 kJ / 388 kcal, F 3,1, ges. 1,7, KH 4,1, Z 3,7, EW 83, Salz 0,64 g (VA-Mix-Pack gleich bis auf kJ). DM-Mix-Beutel und VA 500 g/1 kg: 377 kcal, F 3,4, ges. 2,2, KH 5,1, Z 3,0, EW 81, Salz 0,48 g. Zwei Rezepturen. |
| `best-body-gourmet-premium-pro-protein` | Cookies | DM 500 g ([16853650](https://www.docmorris.de/gourmet-premium-pro-protein-cookies/16853650)): 1601 kJ / 383 kcal, KH 6,2, Salz 0,20 g. DM 1000 g ([16853822](https://www.docmorris.de/gourmet-premium-pro-protein-cookies/16853822)): 1615 kJ / 387 kcal, KH 4,2, Salz 0,18 g. Keine dritte Quelle. **Hängt evtl. von der Dosengröße ab.** |
| `best-body-gourmet-premium-pro-protein` | Banane mit Schokostückchen | DM 500/1000 g („Banana Chocolate Chip“, [16396112](https://www.docmorris.de/bbn-premium-pro-gourmet-banane-schokolad/16396112)): 1627 kJ / 389 kcal, Z 2,8 g. DM-Mix-Beutel: gleiche Werte, aber **Z 7,6 g**. VA-Mix-Pack: 1641 kJ / 392 kcal, F 4,5, ges. 2,1, KH 6,7, Z 3,5, Salz 0,18 g. |
| `best-body-gourmet-premium-pro-protein` | Brombeere Joghurt | DM 500 g ([16853644](https://www.docmorris.de/gourmet-premium-pro-protein-blackberry-yoghurt/16853644)): 1566 kJ / 369 kcal, F 2,8, KH 5,7, Z 2,0, Salz 0,50 g. DM-Mix-Beutel: 1575 kJ / 371 kcal, F 2,4, KH 6,9, Z 3,1, Salz 0,68 g. VA 500 g: 371 kcal, KH 5,9, Z 3,1, EW 81, Salz 0,48 g. |

## C) Nur bei VitalAbo → nicht eingetragen (6)
Einzige Quelle wäre VitalAbo. Dort sind die kJ nachweislich aus den kcal umgerechnet, also nicht vom Etikett. Werte zur Information (pro 100 ml Konzentrat bzw. 100 g):

| Handle | Geschmack (Shop) | Sorte bei VitalAbo | Werte |
|---|---|---|---|
| `best-body-vital-drink-zerop` | schwarze Johannisbeere | Black Currant (Hersteller-Nr. 1000905) | 167 kJ / 40 kcal, KH 2,1, Z 1,8, Salz 1,1 g (ohne Vitaminzeilen) |
| `best-body-vital-drink-zerop` | Wassermelone | Watermelon (1000908) | 301 kJ / 72 kcal, KH 1,9, Z 1,8, Salz 1 g |
| `best-body-vital-drink-zerop` | Pfirsich-Maracuja | Peach Passion Fruit (1000904) | 209 kJ / 50 kcal, F < 0,1, KH 0,6, Z 0,6, Salz 1,04 g |
| `best-body-vital-drink-zerop` | Multifrucht | Fruit Punch (1000903 = Herstellerseite „vital-drink-zerop-multifrucht…-1000903“) | 188 kJ / 45 kcal, KH 3,5, Z 3,4, Salz 1 g. DM „1:80 Multifrucht 500 ml“ zeigt eine Tabelle ohne Sortenüberschrift (363 kJ / 86 kcal), SA führt dieselbe PZN als „Brazilian Sun“ → unklar |
| `best-body-vital-drink-zerop` | Kirsch-Cola | Cherry Cola (1000916) | 234 kJ / 56 kcal, KH 5,1, Z 2,9, Salz 0,6 g |
| `best-body-clear-water-whey-isolate-hydrolysate` | Limette Minze | Lime & Mint, 450 g (1002016) | 1821 kJ / 435 kcal, F 0,3, ges. < 0,1, KH 1,9, Z 0,6, EW 78, Salz 0,11 g (Portion 30 g) |

## D) Keine Tabelle gefunden (9)

| Handle | Geschmack (Shop) | Was gesucht wurde |
|---|---|---|
| `best-body-vital-drink-zerop` | grüner Apfel | DM [TM1Y5X63](https://www.docmorris.de/best-body-vital-drink-gruener-apfel/TM1Y5X63) nur Standardtabelle (A-C-E-Werte); SA und VA führen die Sorte nicht |
| `best-body-vital-drink-zerop` | Waldfrucht | DM [19139976](https://www.docmorris.de/best-body-vital-drink-waldfrucht/19139976) ohne Tabelle; sonst nirgends |
| `best-body-vital-drink-zerop` | weißer Tee-Pfirsich | DM [16761095](https://www.docmorris.de/best-body-vital-drink-weiserteepfirsich/16761095) ohne Tabelle; sonst nirgends |
| `best-body-vital-drink-zerop` | Kräuterlimonade | DM [16761066](https://www.docmorris.de/best-body-vital-drink-kraeuterlimonade/16761066) nur Standardtabelle; sonst nirgends |
| `best-body-vital-drink-zerop` | Cola Orange | bei keinem erreichbaren Händler gelistet |
| `best-body-gourmet-premium-pro-protein` | Eiskaffee | bei keinem erreichbaren Händler gelistet (DM, SA, VA inkl. Mix-Packs) |
| `best-body-gourmet-premium-pro-protein` | Chocolatius | bei keinem erreichbaren Händler gelistet |
| `best-body-clear-water-whey-isolate-hydrolysate` | Eistee-Pfirsich | VA zeigt nur Lime & Mint; SA und DM führen das Produkt nicht |
| `best-body-collagen` | Orange | DM [„Collagen³ – Orange – 450 g Dose“](https://www.docmorris.de/collagen-orange-450-g-dose/20117922) ohne Tabelle; SA und VA nichts |
