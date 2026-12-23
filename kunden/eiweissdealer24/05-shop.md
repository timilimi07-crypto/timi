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
