# Bericht F – Nährwerte je Geschmack: SRS, Warrior Crunch, All Stars
Stand: 23.12.2026 · von: recherche

## Ergebnis

**43 Geschmäcker in 15 Produkten. Davon sind 29 eingetragen (67 %), 14 fehlen.**

| Marke | Datei | Produkte | Geschmäcker | eingetragen | fehlt | Grund für Lücken |
|---|---|---|---|---|---|---|
| SRS Muscle + SRS Nutrition | `srs.json` | 12 | 23 | **22** | 1 | Muscle Blaster gibt es beim Hersteller nicht mehr |
| Warrior Crunch | `warrior.json` | 1 | 16 | **3** | 13 | Hersteller führt nur noch 7 Sorten, 4 davon passen nur ungefähr |
| All Stars | `allstars.json` | 2 | 4 | **4** | 0 | – |

Alle drei JSON-Dateien habe ich mit `node JSON.parse` geprüft. Ein Skript hat außerdem jeden Geschmacksnamen mit `01-inventar-geschmack.md` abgeglichen: Alle 29 stimmen exakt mit dem Shop überein. Die `*-fehlt.md` sind aktualisiert.

**Zugriff:** srs-nutrition.de lieferte die Seiten direkt (curl/node). teamwarrior.com und all-stars.de zeigen bei curl die Cloudflare-Seite „Verifying your connection“. Ein normaler Playwright-Aufruf (Chromium headless, ohne Zusatz-Flags) lud beide Seiten aber direkt. Eine Prüfung musste dabei nicht gelöst oder umgangen werden.

### SRS: Weg zu den Werten
srs-nutrition.de (Shopware) zeigt die Nährwerttabelle als Text. Sie gehört jeweils zur gewählten Variante, die Überschrift lautet „Angaben für Geschmacksrichtung …“. Ich habe für jede Sorte über die Variantenumschaltung des Shops die Varianten-URL ermittelt und die Tabelle dort ausgelesen. `quelle` ist diese Varianten-URL. `www.srs-nutrition.de` ist derselbe Shop.
**Die Dosengröße spielt keine Rolle.** Geprüft habe ich das bei Supreme Whey Vanilla (450 g, 900 g, 1.900 g, 3.150 g), Vegan Protein Chocolate Nut, Aqua Clear Whey Apple, Whey Isolat Neutral und Mega Blast Peach Ice Tea. Die Tabellen waren jeweils identisch.

### Namenszuordnung Shop ↔ Hersteller

| Handle | Shop-Geschmack | Herstellersorte (Varianten-URL) |
|---|---|---|
| srs-supreme-whey | Cookies & Cream / Vanille / Schokolade / Banane | Cookies & Cream (/302) / Vanilla (/355) / Chocolate (/357) / Banana (/325) |
| srs-supreme-whey | Kirsche-Joghurt / Double Chocolate / Erdbeere Joghurt | Cherry Yogurt (/356) / Double Chocolate (/360) / Strawberry Yogurt (/320) |
| srs-supreme-whey | Kaffee (ohne Koffein) | Coffee Decaf, Tabellenkopf „Coffee Decaf (ohne Coffein)“ (/366) |
| srs-eaa-complete | Wassermelone / Exotic | Watermelon (/1000) / Exotic (/1001) |
| srs-muslce-aqua-clear-whey | Apfel / Kirsche | Apple (/1300) / Cherry (/1303) |
| srs-pregator | Fresh Orange Drift / Green Apple Shock | gleiche Namen (/111, /110) |
| srs-vegan-protein | Vanille-Karamell / Schoko-Nuss | Vanilla Caramel (/902) / Chocolate Nut (/900) |
| srs-muscle-mega-blast | Pfirsich-Eistee | Mega Blast „Peach Ice Tea“ (/114) |
| srs-whey-isolat | neutral | Whey Isolat „Neutral“ (/330) |
| srs-whey-isolat-fruit-punch | Fruit Punch | Whey Isolat „Fruit Punch“ (/331) |
| srs-cell-blast | Orange | Cell Blast, nur eine Variante, ohne Sortennamen (/103) |
| srs-geistesblitz | Multivitamin | Geistesblitz, nur eine Variante, ohne Sortennamen (/840) |
| srs-pfannkuchen-proteinangereichert | neutral | Pfannkuchen – proteinangereichert, nur eine Variante (/880) |
| warrior-crunch-protein-bar | Salziges Karamell / Chocolate Chip Cookie Dough / Erdnussbutter Cup | Salted Caramel / Choc Chip Cookie Dough / Peanut Butter Cup |
| all-stars-hy-pro-protein-shake | Vanille / Schokolade / Cinnamon Oatmeal (mit Haferstückchen) | Etikett-PDF HY-PRO 400 g Vanilla / Schoko / CinnamonOatmeal |
| all-stars-protein-coffee | Kaffee | Etikett-PDF Protein Coffee 600 g |

## Auffälligkeiten (bitte beachten)
1. **All Stars Hy-Pro: Die Webtabelle gilt nicht je Sorte.** Die Produktseite zeigt für alle 11 Sorten dieselbe Tabelle (1496 kJ, 72,8 g Eiweiß). Darunter steht, dass die Werte nur zur Orientierung dienen und verbindlich das Etikett der Variante ist. Ich habe deshalb die **Etiketten-PDFs je Sorte** genommen, die auf der Seite unter „Produkt-Etiketten“ liegen (Druckstand 04/23). Gelesen habe ich sie als Text und zusätzlich als gerendertes Bild Ziffer für Ziffer, beides stimmt überein. Das Vanilla-Etikett weicht deutlich von der Webtabelle ab (1552 kJ / 81 g Eiweiß statt 1496 kJ / 72,8 g).
2. **Hy-Pro Größe:** Die Etiketten gehören zum 400-g-Beutel, nur dort gibt es Cinnamon Oatmeal. Für die 2000-g-Dose hat All Stars keine Tabelle online. Siehe `allstars-fehlt.md`.
3. **All Stars, zweite Portionsspalte:** Hy-Pro nennt außerdem Werte „25 g in 300 ml Milch (0,3 % Fett)“, Protein Coffee „30 g in 300 ml Milch (1,5 % Fett)“. Weil das Datenmodell nur eine Portionsspalte hat, steht in `portion` die Zubereitung mit Wasser, die Milchwerte stehen im `hinweis`. Das Aminosäureprofil des Protein Coffee (nur pro Portion) habe ich nicht übernommen. Etikett und Webtabelle des Coffee sind identisch.
4. **Warrior:** Ich habe nur die EU/UK-Angaben übernommen (pro 100 g und pro 64-g-Riegel, Text auf der Herstellerseite), US-Werte keine. Aus „polyols“ wurde die Zeile „davon mehrwertige Alkohole“. Peanut Butter Cup hat beim Hersteller eine andere Rezeptur (30 % Schokolade, Gerstenmalz) und **keine Angabe zu Ballaststoffen**, so steht es auch im JSON.
5. **Warrior: 13 Sorten nicht eingetragen.** Vier davon hätten eine mögliche Entsprechung (Banane Toffee → Banoffee Pie, Toffee Brownie → Fudge Brownie, dunkle Schokolade Erdnussbutter → Dark Chocolate Peanut, weiße Schokolade Crisp → White Chocolate). Weil die Namen nicht eindeutig passen, habe ich sie bewusst nicht eingetragen. Neun Sorten führt der Hersteller gar nicht mehr. Wahrscheinlich ist die Shop-Liste ein älteres oder anderes Sortiment.
6. **SRS Portionsangaben:** Je Produkt habe ich die Spalte des Herstellers übernommen:
   - Supreme Whey: Tagesportion 2 × 50 g. Die Werte sind identisch mit denen pro 100 g, weil die Tagesportion 100 g sind.
   - Aqua Clear Whey: Tagesportion 2 × 30 g. Cell Blast: Tagesportion 2 × 17 g. Pregator: max. Tagesportion 28 g.
   - Einzelportion: Vegan 25 g, Whey Isolat 30 g, Mega Blast 67 g.
   - Portion: EAA 22 g, Geistesblitz 7 g, Pfannkuchen 50 g.

   Weitere Spalten (Tages-/Doppelportion) erwähnt der `hinweis`.
7. **Zusatzfeld `nrv`** (% Nährstoffbezugswert pro Portion) bei Vitaminen und Mineralstoffen, wie in Bericht E. Bei Geistesblitz steht der NRV nur als Fußnote („jeweils mit 100 % NRV“ bzw. „20 % NRV“), ich habe ihn so übernommen. Die Spalten „RM“ (Referenzmenge) beim Pfannkuchen habe ich weggelassen.
8. **Format:** Zahlen habe ich so übernommen, wie der Hersteller sie schreibt, z. B. „1.624 kJ / 384 kcal“, „< 0,1 g“ oder „4.800 mg“. Fußnotenzeichen (°, ², *) habe ich aus den Zeilennamen entfernt, „Physiologischer Brennwert“ heißt jetzt „Energie“. Den Inhalt der Fußnoten (Natrium, Portionsgröße, Zubereitung) übernimmt der `hinweis`. Bei Warrior und All Stars habe ich Leerzeichen vor die Einheit gesetzt und bei Warrior Dezimalpunkte in Kommas umgewandelt.
9. **Vendor/Tippfehler im Shop** (unverändert, schon in Bericht A gemeldet): `srs-vegan-protein` hat Vendor „SRS Nutrition“, Titel „SRS **Muslce** Aqua Clear Whey“.

## Quellen
- SRS: Varianten-URLs auf https://srs-nutrition.de/ (siehe `quelle` je Sorte), z. B. https://srs-nutrition.de/Supreme-Whey/355. Produktliste: https://srs-nutrition.de/Produkte/Kategorien/Alle-Produkte/. Abgerufen am 23.12.2026.
- Warrior: https://teamwarrior.com/products/warrior-crunch-protein-bars-12s (Abschnitt „Ingredients“), Katalog https://teamwarrior.com/products.json, abgerufen am 23.12.2026.
- All Stars: Etiketten-PDFs https://all-stars.de/cdn/shop/files/HY-PRO_400g_Vanilla_DRUCK_04_23_Screen.pdf, …/HY-PRO_400g_Schoko_DRUCK_04_23_Screen.pdf, …/HY-PRO_400g_CinnamonOatmeal_DRUCK_04_23_Screen.pdf und …/PROTEIN_COFFEE_600g_08_26_Screen_1.pdf. Produktseiten https://all-stars.de/products/fitness-all-stars-protein und …/protein-kaffee-whey-kaffee. Abgerufen am 23.12.2026.

## Unsicher / Platzhalter
- Cell Blast „Orange“ und Geistesblitz „Multivitamin“: Der Hersteller nennt auf der Seite keinen Sortennamen. Es gibt dort aber nur eine Variante, die Zuordnung ist also eindeutig.
- Hy-Pro: Ich gehe davon aus, dass im Laden der 400-g-Beutel steht. Mario sollte das bestätigen.
- Keine Platzhalter in den JSON-Dateien.

## Für Kollegen
- **Shopify-Spezialist:** `srs.json`, `warrior.json` und `allstars.json` können eingetragen werden. Mega Blast hat 65 Zeilen (Vitamine, Mineralstoffe, Matrix), Supreme Whey 22. Bitte prüfen, ob das Theme lange Tabellen gut darstellt. Das optionale Feld `nrv` ist wie in Bericht E aufgebaut.
- **Chef/Tim:** Für Warrior helfen nur noch Fotos von Mario (13 Sorten, davon 4 vermutlich schnell geklärt). SRS Muscle Blaster ebenfalls per Foto. Ich habe beides an `brauche-vom-kunden.md` angehängt.
