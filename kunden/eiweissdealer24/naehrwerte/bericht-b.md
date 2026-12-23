# Bericht B – Nährwerte je Geschmack: BioTech USA, Nutrend, Best Body
Stand: 23.12.2026 · von: recherche

## Ergebnis

| Marke | Datei | Eingetragen | Fehlt |
|---|---|---|---|
| BioTech USA | `biotech.json` | **55 von 62** | 7 → `biotech-fehlt.md` |
| Nutrend | `nutrend.json` | **33 von 36** | 3 → `nutrend-fehlt.md` |
| Best Body | `bestbody.json` (leer `{}`) | **0 von 45** | 45 → `bestbody-fehlt.md` (Händlershop, nur mit Login) |
| **Summe** | | **88 von 143** | 55 |

Alle drei JSON-Dateien laufen fehlerfrei durch `JSON.parse` (node). Jeder Geschmacksname ist automatisch gegen `01-inventar-geschmack.md` geprüft und passt exakt.

### Abdeckung je Produkt

| Handle | Abdeckung | Tabelle beim Hersteller |
|---|---|---|
| `biotech-hyper-mass` | 4/4 | eine Tabelle für alle Sorten |
| `biotech-iso-whey-clear` | 6/6 | je Sorte |
| `biotech-l-carnitine-100-000-liquid` | 1/2 (Orange fehlt) | nur Wirkstoffe je 10 ml, für alle Sorten gleich |
| `biotech-usa-100-pure-whey-protein` | 7/8 (Black Biscuit fehlt) | je Sorte, „neutral“ siehe Auffälligkeiten |
| `biotech-usa-arthro-forte` | 2/2 | eine Tabelle für alle Sorten |
| `biotech-usa-bcaa-glutamine-zero` | 2/2 | eine Tabelle für alle Sorten |
| `biotech-usa-bcaa-zero` | 6/6 | nur Wirkstoffe je 9 g, für alle Sorten gleich |
| `biotech-usa-beef-protein` | 3/3 | eine Tabelle für alle Sorten |
| `biotech-usa-iso-whey-zero` | 11/11 | je Sorte (+ Laktose-Zeile) |
| `biotech-usa-iso-whey-zero-clear` | 0/2 | Produkt im deutschen Shop nicht mehr vorhanden |
| `biotech-usa-supernova` | 3/6 | nur Wirkstoffe je 3,1 g, für alle Sorten gleich |
| `biotech-usa-vegan-protein` | 4/4 | eine Tabelle für alle Sorten |
| `biotech-whey-shake` | 3/3 | je Sorte |
| `biotech-hot-chocolate`, `biotech-usa-citrulline-malate`, `biotech-usa-l-arginine` | je 1/1 | – |
| `nutrend-100-whey-protein` | 7/8 (Erdbeere fehlt) | je Sorte bzw. Sortengruppe, mit Aminosäuren |
| `nutrend-bcaa-2-1-1-powder` | 4/4 | je Sorte |
| `nutrend-delicious-vegan-protein` | 3/3 | je Sorte bzw. Sortengruppe |
| `nutrend-high-protein-chips` | 0/2 | Produkt auf nutrend.de nicht mehr vorhanden |
| `nutrend-magneslife` | 2/2 | eine Tabelle (Vitamine/Mineralstoffe), siehe Auffälligkeiten |
| `nutrend-n1-pre-workout` | 6/6 | eine Wirkstofftabelle für alle Sorten |
| `nutrend-n1-shot` | 2/2 | eine Wirkstofftabelle für alle Sorten |
| `nutrend-pump` | 4/4 | je Sorte (nur Taurin unterscheidet sich) |
| `nutrend-whey-core` | 5/5 | je Sorte bzw. Sortengruppe, mit Aminosäuren |
| alle 5 Best-Body-Produkte | 0/45 | nicht einsehbar (Login) |

### Namenszuordnung Shop ↔ Hersteller

Nur die Fälle, in denen der Name nicht gleich ist. Alle anderen heißen beim Hersteller genauso.

**BioTech USA** (shop.biotechusa.de)
| Shop-Handle | Shop | Hersteller |
|---|---|---|
| biotech-iso-whey-clear | Pfirsich-Eistee / Kaktus-Feige | Pfirsich Eistee / Kaktusfeige |
| biotech-usa-100-pure-whey-protein | Banane / Bourbon Vanille / Rich Chocolate | „Banan“ (Überschrift beim Hersteller) / Bourbonvanille / Rich chocolate |
| biotech-usa-100-pure-whey-protein | neutral | eigenes Produkt „100% Pure Whey Natural … ohne Geschmack“ (900 g) |
| biotech-usa-bcaa-zero | Blaue Weinbeere / Zitrone-Eistee | blaue Traube / Zitronen-Eistee |
| biotech-usa-iso-whey-zero | Cookies & Cream / Zitrone Käsekuchen / dunkle Schokolade | Cookies&Cream / Zitrone-Käsekuchen (Variante „Lemon-Cheesecake“) / Dunkle Schokolade |
| biotech-usa-iso-whey-zero | Caffé Latte (mit echtem Kaffee) | eigenes Produkt „Iso Whey Zero Caffé latte – 908 g“ |
| biotech-usa-vegan-protein | Waldfrucht / Vanille Keks | Waldfrüchte / **Vanillekuchen** (einzige Vanille-Sorte; Tabelle ist ohnehin für alle Sorten gleich) |
| biotech-usa-citrulline-malate / -l-arginine | neutral | unaromatisiert |

**Nutrend** (www.nutrend.de, je Sorte eigene URL)
| Shop-Handle | Shop | Hersteller |
|---|---|---|
| nutrend-100-whey-protein | Schokolade-Kokos / Schokolade Haselnuss | Tabelle „Schokolade & Kokos, Schokolade & Haselnuss“ (gemeinsam) |
| nutrend-100-whey-protein | weiße Schokolade - Kokos | Tabelle „Weiße Schokolade & Kokos, Mango & Vanille“ |
| nutrend-100-whey-protein | Schokolade Brownie / Schokolade Kakao | Schoko-Brownies / Schokolade & Kakao |
| nutrend-100-whey-protein | Eiskaffee | Tabelle „Karamell-Latte, Eiskaffee, Ananas & Kokos“ |
| nutrend-100-whey-protein | Cookies & Cream | Tabelle „Cookies & Cream, Kiwi & Banane“ |
| nutrend-bcaa-2-1-1-powder | Johannisbeere / Ice Blue Raspberry / Fresh Orange / Mango Sorbet | Schwarze Johannisbeere / Blaue Himbeere / Orange / Mango |
| nutrend-delicious-vegan-protein | Pistazie Marzipan, Latte Macchiato | Tabelle „Pistazie und Marzipan, Latte Macchiato“ (gemeinsam) |
| nutrend-magneslife | Orange / Waldfrucht | **Magneslife Instant Drink Powder** 300 g: Orange / Früchte des Waldes |
| nutrend-n1-pre-workout | Blue Raspberry / Red Orange / Magic Citrus / Tropical Candy | Blaue Himbeere / Rot-Orange / Magische Zitrusfrüchte / Tropische Süßigkeiten |
| nutrend-n1-shot | Orange / Kirsche | Orange Fire / Cherry Crush |
| nutrend-pump | Tropische Früchte / Bubblegum (Kaugummi) / Berry Splash / Rainbow | tropische Mischung / Kaugummi / Beerenspritzer / Regenbogen |
| nutrend-whey-core | Cookies & Cream / neutral / Schokolade Kakao | Cookies (Tabelle „Vanille, Cookies“) / Geschmacksneutral („Ohne Geschmack“) / Schokolade & Kakao |

**Best Body:** Zuordnung der Sorten zu den (gesperrten) Herstellerseiten steht in `bestbody-fehlt.md`.

### Auffälligkeiten (bitte beachten)

1. **Eine Tabelle für alle Sorten:** Bei Hyper Mass, Beef Protein, Vegan Protein, Arthro Forte, BCAA + Glutamine Zero (BioTech) sowie N1, N1 Shot und Magneslife (Nutrend) gibt der Hersteller **nur eine** Tabelle an. Ich habe sie jeder Sorte zugeordnet. Die Werte sind also die Herstellerangaben fürs Produkt, nicht für die einzelne Sorte. Bei Proteinpulvern weicht die Packung je Sorte vielleicht leicht ab.
2. **Nur Wirkstoffe, keine Nährwerttabelle:** BCAA Zero (9 g), SuperNova (3,1 g) und L-Carnitine 100.000 (10 ml) haben beim Hersteller nur eine Wirkstofftabelle je Tagesdosis. Im JSON steht dann `bezug` = Tagesdosis (z. B. „9 g“), die Werte stehen im Feld `pro100`, es gibt kein `portion`. Ein `hinweis` erklärt das. **An den Shopify-Spezialisten:** Die Spaltenüberschrift muss aus `bezug` kommen, nicht fest „100 g“ lauten. Auch Nutrend N1, N1 Shot, Pump und Magneslife haben keine Pflichtzeilen (Energie, Fett …), sondern nur Wirk- bzw. Vitaminstoffe.
3. **Pflichtzeilen:** Bei allen Proteinen und Pulvern mit Nährwerttabelle sind Energie, Fett, gesättigte Fettsäuren, Kohlenhydrate, Zucker, Eiweiß und Salz da. **Ballaststoffe** fehlen bei BioTech oft, weil der Hersteller sie nicht angibt (nur Hyper Mass, Vegan Protein, Whey Shake haben sie).
4. **Zeilennamen wie beim Hersteller:** „Brennwert“ (BioTech), „Energie“/„Energiewert“ (Nutrend), „Fette“, „davon gesättigt“. Nicht vereinheitlicht. Einzige Korrektur: offensichtlicher Tippfehler „Sazl“ → „Salz“ (BioTech Whey Shake Vanille). „Kalcium“ (Arthro Forte) habe ich so gelassen.
5. **Hersteller-Fehler übernommen, nicht korrigiert:**
   - Iso Whey Zero **Caffé Latte**: gesättigte Fettsäuren 2 g/100 g, aber **1,2 g je 25 g** (das passt nicht zusammen, außerdem ist es mehr als Fett gesamt mit 0,5 g).
   - BCAA + Glutamine Zero: Salz 0,97 g/100 g, aber **<0,01 g je 12 g** (rechnerisch wären es etwa 0,12 g).
   - Iso Whey Clear Cherry Candy: Salz je Portion „<0 g“.
6. **Dezimalpunkt:** BioTech Hot Chocolate steht beim Hersteller mit Punkt („3.1 g“). Laut Datenmodell habe ich auf Komma umgestellt („3,1 g“). Sonst sind alle Werte unverändert übernommen. Die Tausenderpunkte und -leerzeichen bei Nutrend („1.633 kJ“, „1 593 kJ“) sind original.
7. **Nutrend N1:** Der Hersteller hat drei Spalten (100 g · 17 g · 8,5 g). Übernommen habe ich 100 g und 17 g (volle Portion), die halbe Portion 8,5 g nicht.
8. **Nutrend Magneslife:** Im Shop heißt das Produkt nur „Magneslife“. Nutrend hat zwei Produkte: Shots (25 ml: Kirsche, Orange, Natur) und **Instant Drink Powder** (300 g: Orange, Früchte des Waldes …). Waldfrucht gibt es nur als Pulver, deshalb habe ich das Pulver genommen. **Bitte am Produkt im Shop prüfen (Größe/Bild), ob es wirklich das Pulver ist.** Falls es die Shots sind, passt die Tabelle nicht (Shots: Magnesium 1000 mg und Vitamin B6 32 mg je 100 ml).
9. **BioTech 100 % Pure Whey „neutral“:** Die Werte stammen vom eigenen Produkt „100% Pure Whey Natural“ (Molkenproteinkonzentrat ohne Geschmack). BioTech führt keine neutrale Sorte im normalen 100 % Pure Whey. Bitte mit dem Produkt im Laden abgleichen.
10. **Aminosäuren:** Bei Nutrend stehen sie in derselben Tabelle (je 100 g und Portion), deshalb sind sie übernommen. Bei BioTech stehen sie in einer eigenen Tabelle, nur je Portion. Die habe ich nicht übernommen, weil sie nicht ins Zwei-Spalten-Modell passt. Die Laktose-Zeile bei Iso Whey Zero und die Arginin-Zeilen bei L-Arginine (je 100 g und Portion) sind dabei.
11. **Größen:** Bei BioTech habe ich 908 g ↔ 1816 g (Iso Whey Zero), 900 g ↔ 2000 g (Pure Whey), 1000 g ↔ 500 g (Whey Shake), 500 g ↔ 1816 g (Beef) und 2270 g ↔ 4000 g (Hyper Mass) verglichen. Die Werte sind identisch. Bei Nutrend hängt die Tabelle an der Sorte, nicht an der Größe.
12. **Nutrend-Seiten je Sorte prüfen:** Auf nutrend.de zeigt die Seite einer Sorte manchmal andere Tabellen als die Nachbarsorte (Whey Core „neutral“ hat eine eigene Tabelle, die auf den anderen Seiten fehlt). Deshalb habe ich für jede Sorte ihre eigene Seite abgerufen. Diese Seite steht jeweils als `quelle` im JSON.

## Quellen
- BioTech USA: `https://shop.biotechusa.de/products/<handle>` (Seiten mit Bot-Schutz, abgerufen per Playwright; Tabellen aus der Produktbeschreibung `/products/<handle>.js`). Verwendet: hyper-mass-2270-g-renewed, iso-whey-clear-400-g, l-carnitine-100-000-500-ml, 100-pure-whey-900-g, 100-pure-whey-natural-molkenprotein-konzentrat-getrankepulver-900-g, arthro-forte-getrankepulver-340-g-pulver, bcaa-glutamine-zero-480-g, bcaa-zero-360-g, beef-protein-500-g, iso-whey-zero-908-g, iso-whey-zero-908-g-caffe-latte, supernova-282-g, vegan-protein, whey-shake-1000-g, hot-chocolate-450-g, citrulline-malate-300-g-unaromatisiert, l-arginine-300-g. Die konkrete URL steht je Eintrag in `quelle`.
- Nutrend: `https://www.nutrend.de/produkt/<produkt>/<größe-sorte>` (statisches HTML, Abschnitt „Nährwertangaben“), Sortenliste aus `https://www.nutrend.de/public/media/sitemap/products_de.xml`.
- Best Body: `https://shop.best-body-nutrition.com/de-de/sitemap_0.xml` (nur URLs, Inhalte hinter Login).
- WebSearch (nur zum Finden, keine Werte übernommen): Iso Whey Zero Clear auf shop.biotechusa.com, High Protein Chips auf nutrend.eu, Best Body nur bei Händlern.

## Unsicher / Platzhalter
- Zuordnung Magneslife (Pulver statt Shots) und Pure Whey „neutral“ (Natural-Produkt) → siehe Punkte 8 und 9.
- „Vanille Keks“ ↔ „Vanillekuchen“ (BioTech Vegan) ist eine Namensannahme. Da die Tabelle für alle Sorten gleich ist, ist das Risiko klein.
- Werte gelten für die aktuelle Rezeptur auf der Herstellerseite (Stand 23.12.2026).

## Für Kollegen
- **Shopify-Spezialist:** Siehe Auffälligkeiten 2 (Spaltenkopf aus `bezug`, Einträge ohne `portion`) und 5 (fehlerhafte Herstellerwerte, so übernommen). Manche Einträge haben viele Zeilen (Nutrend mit 18 Aminosäuren). Das Theme sollte lange Tabellen verkraften.
- **Chef / Tim:** Best Body geht nur mit einem Händler-Login. Mario ist Händler und hat dort vielleicht einen Zugang. Sonst bleiben Etikettenfotos. Für Iso Whey Zero Clear (2 Sorten) wäre `shop.biotechusa.com` eine Herstellerquelle, und für Nutrend High Protein Chips (2) `www.nutrend.eu`. Beide Hosts sind **nicht freigegeben**, das ist Tims Entscheidung.
