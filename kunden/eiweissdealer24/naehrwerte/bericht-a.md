# Bericht A – Nährwerte je Geschmack: Scitec, Weider, Olimp, Optimum Nutrition
Stand: 23.12.2026 · von: recherche

## Ergebnis

| Marke | Geschmäcker im Shop | eingetragen | fehlt | Datei |
|---|---|---|---|---|
| Scitec Nutrition | 68 (16 Produkte) | **65** | 3 | `scitec.json`, `scitec-fehlt.md` |
| Weider Germany | 45 (13 Produkte) | **0** | 45 (Seite gesperrt) | `weider.json` (leer `{}`), `weider-fehlt.md` |
| Olimp Sport Nutrition | 12 (2 Produkte) | **11** | 1 (Mango ausgelistet) | `olimp.json`, `olimp-fehlt.md` |
| Optimum Nutrition | 10 (3 Produkte) | **0** | 10 (Seite gesperrt) | `optimum.json` (leer `{}`), `optimum-fehlt.md` |
| **Summe** | **135** | **76** | **59** | |

Alle vier JSON-Dateien wurden mit `JSON.parse` geprüft und sind gültig.

### Scitec: Abdeckung je Produkt und Namenszuordnung Shop → Hersteller

Quelle: scitecnutrition.com. Die Seite ist nur auf Englisch verfügbar. Ich habe die Werte unverändert übernommen (deutsche Kommas wie beim Hersteller) und nur die Zeilennamen ins Deutsche übersetzt. Abgerufen habe ich die Daten über die Produkt-API der Seite (`/Product/api/getProductData?id=<ID>`), aus der auch die Produktseite ihre Tabelle lädt. Als `quelle` steht die Produktseite.

| Handle | x / y | Hersteller-Produkt (ID) | Zuordnung Shop = Hersteller |
|---|---|---|---|
| `scitec-nutrition-100-whey-isolate` | 8/8 | 100% Whey Isolate 0,7 kg (2278) | Cookies & Cream = cookies&cream, Vanille = vanilla, Erdbeere = strawberry, Schokolade = chocolate, Schokolade Haselnuss = choccolate-hazelnut, Erdbeere-weiße Schokolade = strawberry-white chocolate, Banane = banana, Pistazie = pistachio |
| `scitec-nutrition-100-whey-protein-professional` | 15/15 | 100% Whey Protein Professional 0,78 kg (17602) | Vanille = vanilla, Erdbeere = strawberry, Schokolade = chocolate, Erdnussbutter = peanut butter, Schokolade-Kokos = chocolate-coconut, Kokos = coconut, Vanille-Waldfrucht = vanilla-forest fruit, Zitrone Käsekuchen = lemon cheesecake, Schokolade Haselnuss = choccolate-hazelnut, Erdbeere-weiße Schokolade = strawberry-white chocolate, Banane = banana, Schokolade Cookies & Cream = chocolate-cookies&cream, Kiwi Banane = kiwi-banana, Pistazie-weiße Schokolade = pistachio-white chocolate, Eiskaffee = ice coffee |
| `scitec-nutrition-ami-no-xpress` | 2/2 | Ami-NO Xpress 440 g (12914) | Pfirsich-Eistee = peach-ice tea, Orange-Mango = orange-mango |
| `scitec-nutrition-amino-charge` | 3/4 | Amino Charge 570 g (13841) | Blue Raspberry = blue-raspberry, Apfel = apple, Aprikose = apricot. **Pfirsich fehlt** |
| `scitec-nutrition-arthroxon-plus` | 2/2 | Arthroxon Plus 320 g Pulver (15860) | Wassermelone Hibiskus = watermelon-hibiscus, Zitrone Orange = lemon-orange |
| `scitec-nutrition-bcaa-glutamin-xpress` | 7/7 | BCAA + Glutamine Xpress 600 g (13026) | Apfel = apple, Wassermelone = watermelon, Limette = lime, Mojito = mojito, fruchtiger Kaugummi = bubble gum, Long Island Eistee = Long Island Iced Tea, Zitrus Mix = citrus mix |
| `scitec-nutrition-bcaa-xpress` | 7/8 | BCAA Xpress 280 g (12472) | Melone = melon, Birne = pear, Apfel = apple, Mango = mango, Cola-Limette = cola-lime, Pink Lemonade (Zitrone) = pink lemon, Blutorange = blood orange. **neutral fehlt** |
| `scitec-nutrition-eaa-xpress` | 4/5 | EAA Xpress 400 g (16046) | Pfirsich-Eistee = peach-ice tea, Pink Lemonade (Zitrone) = pink lemon, Wassermelone-Erdbeere = Strawberry Watermelon, Kiwi-Limette = kiwi-lime. **Tropical fehlt** |
| `scitec-nutrition-hot-blood-hardcore` | 2/2 | Hot Blood Hardcore 375 g (15456) | rote Früchte = red fruits, Guarana = guarana |
| `scitec-nutrition-iso-clear-protein` | 3/3 | **Iso Whey Clear** 1,025 kg (15532) | Blaubeere = blueberries, Mango-Pfirsich = peach-mango, Grüner Tee-Kiwi = green tea kiwi |
| `scitec-nutrition-jumbo` | 3/3 | Jumbo! 1,32 kg (5941) | Vanille = vanilla, Erdbeere = strawberry, Schokolade = chocolate |
| `scitec-nutrition-oat-n-whey` | 2/2 | Oat N Whey 1,38 kg (6516) | Vanille = vanilla, Schokolade = chocolate |
| `scitec-nutrition-whey-infusion` | 4/4 | Whey Infusion 2 kg (17513) | Erdbeere = strawberry, Banane = banana, Vanilla Ice Cream = Vanilla Ice-Cream, Chocolate Ice Cream = chocolate ice cream |
| `scitec-hot-blood-infinity` | 1/1 | Hot Blood Infinity 350 g (17324) | Pfirsich Mango = peach-mango |
| `scitec-nutrition-egg-pro` | 1/1 | Egg Pro 0,9 kg (6763) | Schokolade = chocolate |
| `scitec-nutrition-vita-greens-fruits` | 1/1 | **Greens & Fruits** 600 g (13073) | Birne-Zitronengras = pear-lemon grass |

### Auffälligkeiten Scitec
1. **Meist eine Tabelle für alle Sorten.** Scitec hat technisch eine Grundtabelle je Produkt und nur für einzelne Sorten eine eigene Tabelle. Für die Shop-Sorten gibt es nirgends abweichende Werte, deshalb haben bei 15 von 16 Produkten alle Sorten dieselbe Tabelle. Bei Jumbo gibt es je Sorte einen eigenen Eintrag, der aber mit der Grundtabelle identisch ist. Eigene Werte haben nur die Whey-Professional-Sorten „Choco Donut“ und „Black Forest Cake“, die der Shop nicht führt. Für Manus Umschalt-Wunsch bedeutet das: Bei Scitec ändert sich die Tabelle beim Sortenwechsel nicht (Ausnahme: Koffein bei Eiskaffee).
2. **Whey Professional Eiskaffee:** Die Zeile Koffein (80 mg / 267 mg) steht laut Hersteller-Fußnote nur bei Eiskaffee. Ich habe sie nur dort eingetragen.
3. **Dosengröße:** Bei Whey Isolate (0,7 / 1,816 kg / 25 g), Whey Professional (0,4 / 0,78 / 1 / 1,816 / 4 kg), Jumbo (1,32 / 3,52 / 6,6 kg), Whey Infusion, BCAA Xpress, BCAA+Glutamine Xpress und Hot Blood Hardcore sind die Hauptwerte in allen Größen gleich. Abweichungen gibt es keine. Nur die **unflavored**-Variante von Whey Professional (eigenes Produkt p17626) hat andere Werte, der Shop hat sie aber nicht als Sorte.
4. **Nur Portionswerte, keine Energietabelle:** Bei Ami-NO Xpress (22 g), Amino Charge (19 g), BCAA+Glutamine Xpress (12 g), BCAA Xpress (7 g), EAA Xpress (10 g), Hot Blood Hardcore (25 g), Hot Blood Infinity (2× 12,5 g) und Greens & Fruits (20 g) nennt der Hersteller nur die Wirkstoffe je Portion. Dort steht `"bezug": "1 Portion (… g)"`, **die Werte stehen im Feld `pro100`, obwohl sie für die Portion gelten**, und `portion` fehlt. Dazu gibt es einen `hinweis`.
5. **Egg Pro:** In der Herstellertabelle fehlt die Zeile „Fett“ (nur „davon gesättigte“ mit 0 g). So übernommen und mit `hinweis` versehen.
6. **Iso Whey Clear:** Zucker pro 100 g ist leer (pro Portion „<0,5 g“). `pro100` ist deshalb `""` und hat einen `hinweis`.
7. **Hot Blood Hardcore:** Der Hersteller nennt „Ginger rhizome extract **50 g**“ je 25-g-Portion. Das ist vermutlich ein Tippfehler (mg). Ich habe es unverändert übernommen. Vor dem Eintragen prüfen oder weglassen.
8. **Aminosäureprofil:** Bei Whey Isolate, Whey Professional, Iso Clear und Whey Infusion steht das Profil nur pro 100 g, die Zeilen haben deshalb keinen Portionswert. L-Leucin, L-Glutamin und L-Arginin erscheinen dadurch zweimal: einmal als Zusatz (mit Portion) und einmal im Profil (nur 100 g). Das ist so beim Hersteller.
9. **Namensunterschiede bei Produkten:** Shop „Iso Clear Protein“ = Hersteller „Iso Whey Clear“. Shop „Vita Greens & Fruits“ = Hersteller „Greens & Fruits“.
10. Matrix-Überschriften mit Mengenangabe (z. B. „7-CARB MATRIX“, „Improved Amino Acid Matrix“) habe ich als normale Zeilen in Originalschreibweise übernommen. Reine Überschriften ohne Wert, Fußnoten und unbenannte Summenzeilen habe ich weggelassen.

### Olimp: Abdeckung je Produkt und Namenszuordnung (Nachtrag nach Freigabe von olimpsport.de)

Quelle ist olimpsport.de (WooCommerce, deutsch). Die Tabelle steht direkt als Text auf der Seite, ich habe sie wörtlich übernommen. `www.olimpsport.de` leitet auf olimpsport.com.pl weiter und wurde nicht gebraucht.

| Handle | x / y | Hersteller-Seite | Zuordnung Shop = Hersteller |
|---|---|---|---|
| `olimp-bcaa-xplode-powder` | 8/9 | `/produkte/bcaa-xplode-powder-500-g-4/` (7 Sorten), Fruit Punch von `/produkte/bcaa-xplode-powder-1000-g/` | Erdbeere = erdbeere, Ananas = ananas, Cola = cola, Orange = orange, Zitrone = zitrone, Pfirsich-Eistee = ice tee pfirsich, Mojito = mojito, Fruit Punch = fruit punch. **Mango fehlt** |
| `olimp-creatine-xplode-powder` | 3/3 | `/produkte/creatine-xplode-powder-500-g/` | Ananas = ananas, Orange = orange, Grapefruit = grapefruit |

### Auffälligkeiten Olimp
1. **Eine Tabelle für alle Sorten.** Alle fünf BCAA-Xplode-Seiten (500 g, 1000 g und Einzelseiten) haben dieselbe Tabelle, ebenso alle Sorten von Creatine Xplode.
2. **BCAA Xplode:** Werte pro 100 g und pro Portion (10 g). Der Hersteller nennt zusätzlich eine Spalte für 2 Portionen (20 g), die steht im `hinweis`. Vit. B6 hat den NRV-Prozentwert mit Sternchen, so wie beim Hersteller (Fußnote im `hinweis`). Eine Zeile „Ballaststoffe“ gibt es nicht. Auffällig ist Salz mit 6,0 g pro 100 g (0,60 g pro Portion), das steht so beim Hersteller.
3. **Creatine Xplode:** Nur Wirkstoffe je Portion (5,8 g), keine Energietabelle. Wie bei Scitec steht dort `"bezug": "1 Portion (5,8 g)"` und die Werte stehen im Feld `pro100`.

## Quellen
- Scitec-Produktseiten (je Eintrag im Feld `quelle`), z. B. https://scitecnutrition.com/whey-protein-concentrate/scitec-nutrition-100-whey-protein-professional-0-78-kg-p17602. Daten aus `https://scitecnutrition.com/Product/api/getProductData?id=<ID>`, Produktliste aus `https://scitecnutrition.com/media/sitemaps/sitemap_58_product.xml`, abgerufen am 23.12.2026.
- Olimp: https://olimpsport.de/produkte/bcaa-xplode-powder-500-g-4/, https://olimpsport.de/produkte/bcaa-xplode-powder-1000-g/, https://olimpsport.de/produkte/creatine-xplode-powder-500-g/ (abgerufen am 23.12.2026). olimpsport.com ist nur noch eine Länderauswahl.
- Weider: https://www.weider.de/ und Optimum Nutrition: https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu, beide HTTP 403 mit Cloudflare-Challenge.

## Unsicher / Platzhalter
- Die Übersetzung der Zeilennamen (Englisch → Deutsch) stammt von mir. Die Werte selbst sind unverändert. Der Hersteller hat keine deutsche Ansicht.
- Bei den Portions-Produkten passt der Schlüssel `pro100` nicht zum Inhalt (siehe Punkt 4).
- Für 59 Geschmäcker gibt es noch keine Werte: Weider 45, ON 10, ausgelistet 4 (Scitec 3, Olimp Mango). Alle stehen in `../brauche-vom-kunden.md`.

## Für Kollegen
- **Weider und Optimum Nutrition:** Auf Anweisung des Chefs habe ich keine Umgehung der Cloudflare-Prüfung versucht. Die 55 Sorten und die 4 ausgelisteten Sorten stehen in `brauche-vom-kunden.md` (Mario: Etikettenfotos der Rückseite).
- **An den Shopify-Spezialisten:** Die Scitec- und Olimp-Werte gelten für alle Größen einer Sorte. Achtung bei den Portions-Produkten (Scitec Punkt 4, Olimp Creatine): Die Theme-Spalte darf nicht fest „pro 100 g“ beschriften, sondern sollte `bezug` anzeigen. Bei Scitec Hot Blood Hardcore die Zeile mit dem Ingwerextrakt („50 g“) prüfen.
