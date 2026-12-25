# 05 – Shop: Geschmacks-Raster und Nährwerte je Geschmack
Stand: 23.12.2026 · von: shopify-spezialist

## Ergebnis

### 1. Metafeld-Definition (angelegt)
- `custom.naehrwerte`, Typ **json**, Besitzer **ProductVariant**, Name „Nährwerte (Geschmack)“, Storefront: lesbar (PUBLIC_READ).
- ID: `gid://shopify/MetafieldDefinition/1910099247434`
- Aktuell ist bei **keiner** Variante ein Wert gesetzt. Die Testwerte wurden wieder gelöscht und das ist geprüft.

### 2. Theme „Rot“ (live, veröffentlicht) und „Gold“ (nur committet)
Geänderte bzw. neue Dateien (in beiden Themes gleich):
- `snippets/ed24-naehrwerte.liquid` (neu): Für jede Variante mit gefülltem Metafeld wird schon beim Laden der Seite eine Tabelle erzeugt. Alle Tabellen sind vorhanden, sichtbar ist nur die der gewählten Variante. Beim Klick auf einen Geschmack hört das Theme-Event `variant:update` mit und schaltet sofort um, ohne die Seite neu zu laden. Zusätzlich gibt es die Zeile „Geschmack: X“, die Quellenzeile „Angaben laut Hersteller (Stand …) · Herstellerseite“ und einen optionalen Hinweis.
  - Spaltenkopf kommt immer aus `bezug`: „100 g“ wird zu „pro 100 g“. Steht dort „Portion“ oder beginnt der Text nicht mit einer Zahl (z. B. „1 Portion (5,8 g)“), erscheint der Text unverändert.
  - Die Spalte „pro Portion (…)“ erscheint nur, wenn `portion` gesetzt ist oder mindestens eine Zeile einen Portionswert hat. Fehlt einer Zeile der Wert, bleibt die Zelle leer.
  - Zeilen mit `"einzug": true` werden eingerückt und grau dargestellt (z. B. „davon Zucker“).
  - Hat eine Variante selbst keinen Wert, wird automatisch eine andere Variante **mit demselben Geschmack** genommen (z. B. 1816 g Vanille nutzt die Werte von 500 g Vanille). Es reicht also, pro Geschmack **eine** Größe zu befüllen.
  - Hat der gewählte Geschmack gar keinen Wert, bleibt die bisherige Tabelle aus der Produktbeschreibung sichtbar. Hat er einen, wird die alte Tabelle ausgeblendet, damit nichts doppelt erscheint. Die Beschreibung in der Datenbank ist **unverändert**.
- `snippets/ed24-product-info.liquid`: Das Akkordeon „Nährwerte“ nutzt das neue Snippet, sobald bei einer Variante des Produkts das Metafeld gefüllt ist. Ohne Metafeld bleibt alles wie vorher.
- `snippets/variant-main-picker.liquid`: Optionen namens Geschmack, Sorte, Aroma, Farbe, Design oder Flavour mit mehr als 3 Werten (oder jede Option mit mehr als 6 Werten) werden als **Raster** angezeigt:
  - 2 Spalten auf dem Handy, 3 Spalten ab 400 px Breite des Auswahlbereichs (Desktop-Spalte), 4 Spalten ab 640 px. Gesteuert wird das über die Breite des Auswahlbereichs (Container Query).
  - Kacheln sind mindestens 52 px hoch. Lange Namen brechen um, ohne automatische Silbentrennung.
  - Die aktive Kachel ist in der Theme-Farbe gefüllt (Rot: #e30613, Gold: Gold) und fett. In der Überschrift steht „Geschmack: Vanille“.
  - Nicht verfügbare Werte haben einen gestrichelten Rand, durchgestrichenen Text und den Zusatz „nicht verfügbar“.
  - Technisch bleiben es die Radio-Inputs mit Labels des Themes (Tastatur, aria-label „ausverkauft“). Der Fokus ist sichtbar umrandet.
  - Optionen mit 3 oder weniger Werten (z. B. Größe) bleiben unverändert als Pillen in einer Reihe.
- Das CSS für das Raster wird nur ausgegeben, wenn auf der Seite ein Raster vorkommt. CSS und JS für die Nährwerte werden nur ausgegeben, wenn ein Produkt Metafeld-Werte hat.

### 3. Test (Playwright, 390 px und 1440 px, Live-Theme und Gold-Vorschau)
Für den Test standen kurz fiktive Werte bei Scitec 100 % Whey, 500 g Vanille und 500 g Erdbeere. Sie sind danach wieder gelöscht worden.
- Vanille (Spalten: pro 100 g und Portion) → Klick auf Erdbeere (nur eine Spalte): Die Tabelle wechselt sofort, die URL wird auf `?variant=` aktualisiert.
- Schokolade Haselnuss (ohne Wert): Die alte Tabelle aus der Beschreibung erscheint wieder.
- 1816 g + Vanille: Die Vanille-Werte von 500 g werden genutzt.
- `bezug` „1 Portion (5,8 g)“ ohne `portion`: Spaltenkopf „1 Portion (5,8 g)“, nur eine Wertespalte. `bezug` „100 g“ mit einer Zeile ohne Portionswert: Die Zelle bleibt leer.
- Sinob Flasty (24 Geschmäcker): 2 bzw. 3 Spalten, Auswahl funktioniert, alte Tabelle bleibt.
- Produkt ohne Geschmack (Scitec Tryptophan): unverändert, kein Raster.
- Keine JS-Fehler der Seite und keine Überbreite (`scrollWidth` = Viewport). Die Konsolen-Meldungen kamen nur von gesperrten Telemetrie-Hosts der Sitzung.

### Screenshots
Ordner: `/tmp/claude-0/-home-user-timi/88a0120a-9d8e-5d0b-827a-86d3df59d3b0/scratchpad/naehrwerte/`
- Vorher: `vorher-scitec-390.png`, `vorher-scitec-1440.png`, `vorher-sinob-390.png`, `vorher-sinob-1440.png`
- Nachher Rot (mit Testwerten): `nachher-scitec-vanille-390.png`, `nachher-scitec-vanille-1440.png`, `nachher-scitec-erdbeere-*.png`, `nachher-scitec-ohnewert-*.png`, `nachher-sinob-*.png`, `nachher-ohne-geschmack-*.png`
- Gold (mit Testwerten): `gold-*.png`
- Endstand ohne Testwerte: `final-sinob-*.png`, `final-tryptophan-*.png`

## Quellen
- Theme-Code „Rot“ (gid://shopify/OnlineStoreTheme/213546697034), Horizon-Variantenwahl `assets/variant-picker.js`: Das Event `variant:update` liefert `resource.id` und `data.productId`.
- Datenmodell laut `00-briefing.md`.

## Unsicher / Platzhalter
- Ist das Metafeld gefüllt, wird das **ganze** bisherige Nährwert-Akkordeon aus der Beschreibung ausgeblendet, also auch Aminosäuren- oder Vitamintabellen, die dort zusätzlich stehen. Solche Zeilen deshalb mit in `zeilen` aufnehmen.
- Auf dem Desktop kann sich die Breite der rechten Spalte leicht ändern, wenn man bei geöffnetem Akkordeon zwischen einem Geschmack mit Metafeld und einem ohne wechselt. Grund ist, dass die alte Tabelle breiter ist. Sobald alle Geschmäcker eines Produkts befüllt sind, fällt das weg.
- Ist das Metafeld gefüllt, die Beschreibung aber ohne erkennbare Überschriften (z. B. ohne „Nährwerte:“), erscheint das Nährwert-Akkordeon zusätzlich unter dem Beschreibungstext. Eine Tabelle, die im Fließtext steht, könnte dann doppelt erscheinen. Das ist ein seltener Fall, bei Auffälligkeiten melden.
- Im Theme-Editor heißt die Datei weiterhin `variant-main-picker.liquid` (Kern-Snippet des Themes, erweitert). Bei einem Theme-Update von Horizon müsste die Änderung neu eingespielt werden.

## Für Kollegen

### Datenpflege: Metafeld befüllen
- Pro **Variante** (Größe/Geschmack) mit `metafieldsSet`. Es reicht **eine Variante pro Geschmack**: Andere Größen desselben Geschmacks übernehmen die Werte automatisch. Wenn sich die Werte je Größe unterscheiden, jede Größe einzeln befüllen.
- Werte als Text in deutscher Schreibweise (Komma), genau wie beim Hersteller. Nichts umrechnen.
- `bezug`: z. B. „100 g“, „100 ml“ oder „1 Portion (5,8 g)“. Bei „1 Portion…“ stehen die Werte in `pro100`, und `portion` lässt man weg.
- `portion` nur angeben, wenn der Hersteller eine Portionsspalte hat. Fehlt einer Zeile der Portionswert, das Feld weglassen.
- `einzug: true` für Unterzeilen wie „davon gesättigte Fettsäuren“ oder „davon Zucker“.
- `quelle` muss mit `https` beginnen, sonst wird kein Link angezeigt. `stand` im Format JJJJ-MM-TT.
- Varianten-IDs bekommt ihr mit `productByIdentifier(identifier:{handle:"…"}) { variants(first:100){ nodes { id title } } }`.

Beispiel-Mutation:
```graphql
mutation($m: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $m) { metafields { id } userErrors { field message } }
}
```
Variablen:
```json
{"m": [{
  "ownerId": "gid://shopify/ProductVariant/64574286430538",
  "namespace": "custom", "key": "naehrwerte", "type": "json",
  "value": "{\"bezug\":\"100 g\",\"portion\":\"30 g\",\"zeilen\":[{\"name\":\"Energie\",\"pro100\":\"… kJ / … kcal\",\"portion\":\"… kJ / … kcal\"},{\"name\":\"Fett\",\"pro100\":\"… g\",\"portion\":\"… g\"},{\"name\":\"davon gesättigte Fettsäuren\",\"pro100\":\"… g\",\"portion\":\"… g\",\"einzug\":true}],\"hinweis\":\"optional\",\"quelle\":\"https://…\",\"stand\":\"2026-12-23\"}"
}]}
```
(`…` sind Platzhalter, nur echte Herstellerwerte eintragen.) Bis zu 25 Metafelder pro Aufruf sind möglich.

Wert entfernen: `metafieldsDelete(metafields:[{ownerId:"…", namespace:"custom", key:"naehrwerte"}])`.

### Tester
- Produktseite öffnen, Akkordeon „Nährwerte“ aufklappen und Geschmäcker durchklicken: Die Tabelle muss ohne Neuladen wechseln, und die Zeile „Geschmack: …“ muss zum gewählten Geschmack passen.

## Datenpflege 23.12.

### Ergebnis
Alle Werte aus `naehrwerte/*.json` stehen im Varianten-Metafeld `custom.naehrwerte`. Beschreibungen, Preise und alle anderen Felder sind unverändert.

- **359 Varianten** befüllt. Das ist je Geschmack eine Variante, und zwar die kleinste Größe. Andere Größen übernehmen die Werte über das Theme.
- **0 fehlerhafte Einträge**: Struktur, `quelle` mit https, `zeilen` nicht leer, alle Werte als Text.
- **0 Nicht-Treffer**: Jeder Geschmack in den JSON-Dateien passt genau auf einen Shop-Geschmack.
- **0 userErrors**: geschrieben in Blöcken à max. 25 mit `metafieldsSet`.

| Marke | Produkte | Geschmäcker | Varianten |
|---|---|---|---|
| All Stars | 2 | 4 | 4 |
| Applied | 1 | 3 | 3 |
| Barebells | 1 | 3 | 3 |
| Bigzone | 11 | 28 | 28 |
| BioTech USA | 15 | 55 | 55 |
| Body Attack | 11 | 42 | 42 |
| Callowfit | 1 | 8 | 8 |
| Davina | 1 | 4 | 4 |
| Gods Rage | 3 | 6 | 6 |
| Grenade | 1 | 3 | 3 |
| Nutrend | 8 | 33 | 33 |
| Olimp | 2 | 11 | 11 |
| QNT | 2 | 9 | 9 |
| Scitec | 16 | 65 | 65 |
| Sinob | 9 | 57 | 57 |
| SRS | 11 | 22 | 22 |
| Warrior | 1 | 3 | 3 |
| Yava Labs | 1 | 3 | 3 |
| **Summe** | **97** | **359** | **359** |

**Sonderregeln:**
- **Scitec Hot Blood Hardcore** (Sorten rote Früchte und Guarana): Die Zeile „Ingwerextrakt 50 g je 25-g-Portion“ ist weggelassen. Das ist beim Hersteller offensichtlich ein Tippfehler. Mario soll den Wert vom Etikett liefern (steht in brauche-vom-kunden.md).
- **Body Attack Power Weight Gainer**: Nur die 1500-g-Variante ist befüllt (laut bericht-c weichen die Werte der 4750-g-Dose ab). Die 4750-g-Variante zeigt deshalb die alte Tabelle aus der Beschreibung, solange sie leer ist.
- **SRS**: Laut bericht-f gelten die Werte für alle Größen. **All Stars Hy-Pro**: Die Werte stammen vom Etikett des 400-g-Beutels, für 2000 g gibt es keine Tabelle (offene Frage an Mario).

### Gegenprobe
- **GraphQL-Zählung:** Alle 359 Varianten aus dem Plan haben das Metafeld (`nodes(ids:…)`, 2 × 180).
- **Stichproben, Wert für Wert gegen den Plan:** alle identisch.
  - Scitec 100% Whey Professional, 500 g Vanille: 32 Zeilen
  - Sinob Honest Whey, 820 g Erdbeere: 12 Zeilen
  - BioTech Iso Whey Zero, 908 g Cookies & Cream: 8 Zeilen
- **Storefront, alle Seiten abgerufen und jede Tabelle mit dem Plan verglichen:**
  - Rot (live): 357 identisch, 0 Abweichungen, 2 fehlen
  - Gold (Vorschau): 357 identisch, 0 Abweichungen, 2 fehlen; dort wird auch die NRV-Spalte mitgeprüft
- **Die 2 fehlenden** sind beide **Body Attack Iso Whey Drink** (Wildbeere, Tropical):
  - Das Metafeld ist korrekt gesetzt.
  - Ursache: Die Produktbeschreibung ist leer (`<p></p>`). Der Text-Block der Produktseite wird dann gar nicht ausgegeben, und mit ihm fällt auch das Nährwert-Akkordeon weg.
  - Lösung: entweder eine kurze Beschreibung vom Kunden eintragen (Tim entscheidet) oder im Theme das Akkordeon unabhängig von der Beschreibung ausgeben (offene Theme-Aufgabe).
- **Handy 390 px (Playwright)**, je 2 Geschmäcker angeklickt, Akkordeon offen, kein waagerechtes Scrollen, Schrift mindestens 12 px. Screenshots unter `/tmp/claude-0/-home-user-timi/88a0120a-9d8e-5d0b-827a-86d3df59d3b0/scratchpad/naehrwerte/`:
  - `live-sinob-flasty-cookies-cream.png`, `live-sinob-flasty-banana-joe.png`
  - `live-biotech-usa-iso-whey-zero-cookies-cream.png`, `live-biotech-usa-iso-whey-zero-vanille.png`
  - `live-body-attack-carb-control-blueberry-yoghurt.png`, `live-body-attack-carb-control-crispy-caramel.png`
  - `live-srs-muscle-mega-blast-pfirsich-eistee.png`: 65 Zeilen, gut lesbar

### Spalte „% NRV“ (Theme)
- Das Snippet `snippets/ed24-naehrwerte.liquid` zeigt jetzt das Feld `nrv` an:
  - Eine schmale Spalte „% NRV“ mit Erklärung (abbr) erscheint nur, wenn mindestens eine Zeile ein `nrv` hat.
  - Darunter steht die Fußnote „% NRV = Anteil an der Referenzmenge … (laut Hersteller)“.
- Weitere Änderungen: Werte brechen nicht mehr zwischen Zahl und Einheit um. Auf dem Handy werden NRV-Tabellen etwas kompakter (12 px, Kopfzeile 10 px), damit die Spalte in 328 px passt, ohne seitlich zu scrollen.
- **Gold:** eingespielt per `themeFilesUpsert` (md5 48ff5fb2…). Geprüft mit SRS Mega Blast (65 Zeilen), Supreme Whey, Cell Blast, Pregator und Geistesblitz. Screenshots `gold-nrv-*.png` im selben Ordner.
- **Rot (live): noch NICHT eingespielt.**
  - Die Theme-Werkzeuge des Shopify-Connectors melden „requires additional permissions – reconnect from connector settings“, und Schreiben per GraphQL auf das veröffentlichte Theme ist gesperrt.
  - **Tim muss den Shopify-Connector neu verbinden.** Danach die Gold-Datei 1:1 nach Rot kopieren und committen.
  - Bis dahin zeigt Rot die Nährwerte korrekt, nur ohne NRV-Spalte.
- **Veröffentlicht wurde nichts.** Ein Publish braucht Tims ausdrückliches Ja.

### Skript (wiederholbar)
Die Skripte liegen im Scratchpad: `/tmp/claude-0/-home-user-timi/88a0120a-9d8e-5d0b-827a-86d3df59d3b0/scratchpad/naehrwerte/`. Bei Bedarf ins Repo übernehmen.
- `node eintragen.mjs --schon ausgabe/geschrieben.json`: prüft alle JSON-Dateien und erzeugt den Plan sowie die Blöcke `ausgabe/neu-XX` mit nur neuen oder geänderten Werten. Ein zweiter Lauf ergibt aktuell **0 zu schreiben**.
- Jeden Block als Variablen an die `metafieldsSet`-Mutation geben und danach `node merke.mjs ausgabe/neu-XX` ausführen. Bulk-Mutationen sind im Shopify-MCP gesperrt.
- `SFPW=… node pruefen-storefront.mjs [--nur h1,h2] [--theme <id>]`: vergleicht jede Storefront-Tabelle mit dem Plan. Login-Cookie in `cj.txt`, das Passwort kommt nur aus der Umgebung.
  - Achtung: Ein Lauf mit `--theme` setzt das Vorschau-Cookie. Für Live danach neu einloggen.
- `SFPW=… node pw/live.js <präfix> <themeId|-> handle:anzahl …`: Screenshots bei 390 px.

## Einheitliche Nährwerttabelle 25.12.

Auftrag Tim: Jede Nährwerttabelle sieht gleich aus (Vorlage Screenshot Nano Supps „Ice Cream Sandwich“). Live in ROT (213546697034, veröffentlicht), identisch in GOLD (213761950026, nur commit).

**Form (fest):** „Geschmack: **Name**“ · Kopfzeile in Akzentfarbe NÄHRWERTE | PRO 100 G (bzw. ML) | PRO PORTION (Menge) · Pflichtzeilen in fester Reihenfolge Energie („X kJ / Y kcal“), Fett, davon gesättigte Fettsäuren, Kohlenhydrate, davon Zucker, Ballaststoffe, Eiweiß, Salz – fehlender Wert = „–“ · danach Zusatzzeilen (Vitamine, Wirkstoffe) · % NRV nur als Klammerzusatz „(73 %*)“ mit Fußnote, nie als 4. Spalte · darunter höchstens ein kundenrelevanter Hinweis und eine graue Quellenzeile. Mobil gleiche Form (13 px).

**Technik**
- `snippets/ed24-naehrwerte.liquid` (Tabelle, Auswahl der Variante, Hinweisfilter, CSS/JS) und neu `snippets/ed24-nw-wert.liquid` (eine Zelle: Komma, kJ/kcal-Format, Umrechnung, Rundung nach EU-Leitfaden: Energie ganzzahlig, ab 10 ganzzahlig, 1–10 eine Nachkommastelle, darunter zwei; mg ≥ 1000 → g). Kopien in `shop/snippets/`.
- Vereinheitlichung passiert in der **Anzeige**: Zeilennamen (Brennwert/Energiewert/Physiologischer Brennwert → Energie, Protein → Eiweiß, Salz° → Salz …), Reihenfolge, Zahlenformat, Rundung, fehlende Pflichtzeilen, Portionswerte aus pro 100 g × Portion (nicht bei „inkl. Milch“/fertigem Getränk), bei Boostern (nur Portionswerte) wird pro 100 g gerechnet. Interne Recherche-Notizen im `hinweis` werden ausgeblendet. Die Daten (`quelle`, `stand`, `quelle_typ`, Recherchenotizen) bleiben unverändert – so bleibt die Herkunft nachvollziehbar.
- Auswahl je Variante: eigene Werte → gleiche Sorte → Eintrag mit `"alle": true` → alte Beschreibungstabelle (Fallback).
- Neue Felder im Metafeld: `alle: true` (gilt für alle Varianten, aus der Beschreibung übernommen), `quelle_typ: "beschreibung"` → Quellenzeile „Angaben laut Produktbeschreibung (Stand 25.12.2026)“ ohne Link.

**Daten geschrieben (94 Varianten, 0 Fehler, per Dump geprüft):** 61 Tabellen aus Produktbeschreibungen ins Metafeld übertragen (Beschreibung selbst unverändert), 32 Einträge mit Portionsgröße aus dem Hinweis ergänzt, 1 Sonderfall (classic-mineral-liquid, Portion 720 ml). 8 ausgelesene Beschreibungstabellen wegen Fehlern nicht übernommen. Insgesamt 533 Varianten / 192 Produkte mit Metafeld.

**Backup:** `naehrwerte/backup-vor-vereinheitlichung-2026-12-25.json` (alle 472 alten Werte). Geschriebene Blöcke: `naehrwerte/tools/geschrieben-2026-12-25/`.
**Skripte:** `naehrwerte/tools/vereinheitlichen.mjs` (Bestandsaufnahme/Plan), `dump.js` (Storefront-Export, braucht temporär `templates/collection.nwdump.liquid` in GOLD – wurde wieder gelöscht), `sel.js` (Schreibblöcke), `shot.js` + `sheet.js` (Screenshots/Kontaktbogen). Passwort nur als Env `SFPW`.
**Prüfung:** Screenshots 390/1280 px `screenshots/nw-einheit-gold-*.png`, `nw-einheit-rot-*.png`, Kontaktbogen `screenshots/nw-einheit-kontaktbogen-390.png` / `-1280.png`. Kein horizontaler Überlauf, keine JS-Fehler.
**Offen:** siehe `brauche-vom-kunden.md`, Abschnitt „Nährwerte – einheitliche Tabelle: noch offen“ (25 Produkte ohne Portionsgröße, 24 Kapsel-/Tablettenprodukte, 86 unklare Beschreibungstabellen, 8 fehlerhafte, Milch-/Konzentratfälle, Mischprodukte).

## Nährwerte – Runde 3, Beschreibungstabellen, Einheitslook für alle (25.12.)

**Daten (Varianten-Metafeld `custom.naehrwerte`, metafieldsSet, keine Fehler):**
- Runde 3 (`naehrwerte/runde3.json`): 24 Sorten → 24 Varianten aus 18 Produkten geschrieben. Plausibilität geprüft (kJ ≈ kcal × 4,184 mit Rundungstoleranz, ges. FS ≤ Fett, Zucker ≤ KH, Summe ≤ 100 g): alle plausibel. Tribulus (15 kJ / 4 kcal) und Vitamin C (4 kJ / 1 kcal) sind nur Rundungsunterschiede bei sehr kleinen Werten.
- Beschreibungstabellen (86 unklare + 8 fehlerhafte = 94 einzeln geprüft): 24 Varianten aus 24 Produkten neu übernommen (Werte 1:1 aus der Tabelle, `quelle_typ: beschreibung`). 69 nicht übernommen – Gründe einzeln in `naehrwerte/tools/geschrieben-2026-12-25/b2-abgelehnt-final.json` (u. a. 5 Dienstleistungen ohne Nährwerte, 8 SRS-Tabellen im HTML zerrissen, 4 unplausibel, Männer/Frauen-Spalten, Tabellen einer Sorte ohne passende Variante).
- Backup vor dem Schreiben: `naehrwerte/backup-vor-runde3-und-beschreibung2-2026-12-25.json` (alle 48 Varianten hatten vorher kein Metafeld).
- Skripte: `naehrwerte/tools/runde3.js`, `beschreibung2.js`, `normtest.js` (prüft die Umformung alter Tabellen lokal), `sheet-final.js`.

**Darstellung (snippets/ed24-naehrwerte.liquid, ed24-nw-wert.liquid, ed24-product-info.liquid):**
- Die Nährwert-Box läuft jetzt immer über das Einheits-Snippet. Alte Beschreibungstabellen werden per JS in exakt dieselbe Form gebracht (Kopfzeile „Nährwerte | …“ in Akzentfarbe, gleiche Schrift, Zeilenhöhe, Einrückung bei „davon“, „–“ für leere Zellen, Quellenzeile „Angaben laut Produktbeschreibung“). Ohne JS greift eine CSS-Grundform.
- Hat eine andere Sorte Werte, die gewählte aber nicht: im gleichen Kasten „Für diese Sorte liegen die Nährwerte noch nicht vor – bitte Angaben auf der Verpackung beachten.“ – keine fremden Werte mehr.
- Keine Hochrechnung der Portionsspalte mehr, wenn die Portion ein fertiges Getränk/eine Zubereitung ist (Classic Mineral: nur 5 kcal und 0,14 g Salz pro 720 ml, Rest „–“).
- Booster-Umrechnung: Klammerzusatz (z. B. „davon Citrullin 2000 mg“) bleibt nur in der Spalte, aus der er stammt.
- GOLD: committed (e989421, b657807, 68c0945). ROT: committed (848d9c3, a8710c6), **Veröffentlichen wurde vom Auto-Modus blockiert – Tim muss das ROT-Theme noch veröffentlichen** (bis dahin zeigt live die vorherige Fassung; die neuen Daten werden dort schon angezeigt).
- Kontaktbogen: `screenshots/nw-einheit-final-390.png` (aus GOLD aufgenommen, weil ROT noch nicht veröffentlicht ist; Code ist identisch, nur Akzentfarbe Gold statt Rot).
