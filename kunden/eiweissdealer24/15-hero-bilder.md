# 15 – Hero-Bilder: schärfere Produktbilder für die schwebenden 3D-Objekte

Stand: 02.01.2027 · Bearbeitung: Bild-Bearbeiter

## Ergebnis

4 von 5 Hero-Bildern im Shop ersetzt. Die Dateinamen und File-IDs sind gleich geblieben (Shopify `fileUpdate` mit `originalSource` aus einem Staged Upload). Alle Theme-Verweise funktionieren also weiter, die CDN-URL bekommt nur einen neuen `?v=`-Parameter (`?v=1798848902`).

| Datei (Shopify Files) | Vorher | Nachher | Quelle (offizielles Herstellerbild) | Was gemacht |
|---|---|---|---|---|
| `ed24-float-on-gold-standard.png` | 826 × 1400, hochgerechnet, weich, Streifen verwaschen | **812 × 1400**, gestochen scharf | Optimum Nutrition: https://www.optimumnutrition.com/cdn/shop/files/EU_ON_GSW_2LB_Unflavoured_6076173_ECOM_aligned.png (2000 × 2000 PNG mit Transparenz, Dose ca. 1010 × 1675 px). Produktseite: https://www.optimumnutrition.com/de-de/products/gold-standard-100-whey-protein-powder-eu | eingebauten Schatten unter der Dose entfernt (würde beim Drehen mitlaufen), zugeschnitten, auf 1400 px **verkleinert** |
| `ed24-float-srs-supreme-whey.png` | 848 × 1400, weißer Saum am Deckel | **830 × 1400**, kein Saum | SRS Nutrition: https://srs-nutrition.de/media/42/7b/5f/1740391031/SRS_1920x1920_SupremeWhey-Chocolate-900g.jpg (1920 × 1920, weißer Hintergrund). Produktseite: https://srs-nutrition.de/Supreme-Whey/304M | neu freigestellt (Umriss geglättet, weiße Randfarbe herausgerechnet), auf 1400 px verkleinert |
| `ed24-float-weider-protein-80.png` | 1034 × 1400, alte Verpackung, Ränder ausgefranst, Beutel rechts abgerissen | **987 × 1400**, saubere Beutelform | Weider: https://cdn.shopify.com/s/files/1/0873/9812/1757/files/Weider_P80_Strawberry_500g_Front_Online_Shop_Kopie.webp (1250 × 1250 mit Transparenz, Beutel 519 × 736 px). Produktseite: https://www.weider.de/products/protein-80-plus (Sorte Erdbeere, 500 g) | zugeschnitten, auf 1400 px hochgerechnet (Faktor 1,9), leicht nachgeschärft |
| `ed24-float-weider-60-bar.png` | 1400 × 513, Schrift „Strawberry-Yoghurt“ unleserlich/verzerrt | **1400 × 507**, Schrift lesbar | Weider: https://www.weider.de/cdn/shop/files/Weider_60_StrawberryYoghurtFront_OnlineShopKopie.webp (1250 × 1250 mit Transparenz, Riegel 925 × 335 px). Produktseite: https://www.weider.de/products/60-protein-bar | zugeschnitten, auf 1400 px hochgerechnet (Faktor 1,5), leicht nachgeschärft |
| `ed24-classic-whey.png` | 567 × 995 | **unverändert** | – | kein besseres Original vorhanden (siehe unten) |

**Begründung je Produkt**
- **ON Gold Standard:** größter Gewinn. Das alte Bild war ein hochgerechnetes kleines Foto mit Verwaschungen. Das neue ist das aktuelle offizielle EU-Packshot derselben Sorte und Größe (Unflavoured, 900 g, 30 Portionen) in der aktuellen Verpackung („100% Whey Protein“, roter 30-Servings-Kreis).
- **SRS Supreme Whey:** gleiches Motiv wie vorher (derselbe Hersteller-Packshot Chocolate 900 g), aber direkt aus dem 1920-px-Original. Sichtbarer Unterschied vor allem am Rand: Der alte Freisteller hatte weiße Reste am Deckel, die auf dem dunklen Hero-Hintergrund auffallen. Schärfe etwa gleich bis leicht besser.
- **Weider Protein 80 Plus:** alte Verpackung mit abgerissener Beutelkante ersetzt durch den aktuellen Hersteller-Packshot (weißer Beutel, Erdbeere 500 g). Gleiches Produkt, gleiche Sorte, gleiche Größe.
- **Weider 60% Bar:** gleiche Verpackung, aber sauber statt KI-hochgerechnet; die Sortenzeile ist jetzt lesbar.
- **Classic Whey (Eigenmarke):** Das einzige Bild ist das Kundenbild aus dem alten Shop (https://eiweissdealer24.de/media/image/39/95/0b/IMG-20260201-WA0002.jpg, 1023 × 1261, Dose mit Shaker und Kulisse). Die Dose ist darin nur ca. 560 px breit – genau so groß wie der jetzige Freisteller. Das Produktbild im neuen Shop (1200 × 1200) ist davon hochgerechnet. Ein neues Freistellen hätte nichts gewonnen, deshalb bleibt die Datei, wie sie ist.

Vorher/Nachher (dunkler Hintergrund wie im Shop): `screenshots/hero-bilder-vorher-nachher.png`, Ausschnitte 1:1: `screenshots/hero-bilder-details.png`.

**Prüfung:** Alle 4 Dateien stehen in Shopify auf READY mit den neuen Maßen. Die versionierte CDN-URL liefert die neuen Bilder. Die URL **ohne** `?v=` zeigt für kurze Zeit noch das alte Bild aus dem CDN-Cache.

## Quellen
- Herstellerbilder: URLs siehe Tabelle (abgerufen 02.01.2027). Die Bildliste von weider.de kam aus der öffentlichen Produkt-JSON (`/products/protein-80-plus.js`), weil die Shop-Seiten von weider.de und optimumnutrition.com direkte Abrufe aus der Cloud-Sitzung mit „429 Too Many Requests“ abgelehnt haben. Die Bilddateien selbst kamen direkt vom Hersteller-CDN.
- Alte Dateien (Sicherung): `bilder/hero-vorher/`. Neue Dateien: `bilder/ed24-float-*.png`.
- Skripte: nur im Scratchpad der Sitzung (Freistellen mit Pillow/NumPy/SciPy).

## Unsicher / Platzhalter
- **Verpackungsstand im Laden:** ON und Weider Protein 80 zeigen jetzt die aktuelle Verpackung des Herstellers. Steht bei Mario noch die alte Verpackung im Regal (ON mit „5.5g BCAAs“, Weider mit blauem Kopf), weicht der Hero leicht vom Regal ab. Produkt, Sorte und Größe stimmen.
- **Weider-Bilder sind hochgerechnet** (Faktor 1,9 bzw. 1,5), weil der Hersteller sie nur in 1250 px anbietet. Auf dem Handy und in Hero-Größe sieht man das nicht, bei 1:1-Vergrößerung sind sie etwas weicher als ON und SRS. Trotzdem klar besser als vorher (keine Verzerrungen, saubere Kanten).
- **Classic Whey:** Das Kundenbild sieht nach einer Visualisierung aus, nicht nach einem Foto. Auf dem Etikett steht „MOLKENJWEISS-KONZENTRAT“ (Tippfehler im Bild). Bitte mit Mario klären, ob die echte Dose so aussieht.

## Für Kollegen
- **Hero/3D-Kollege:** Dateinamen unverändert, nichts umstellen. Die Seitenverhältnisse haben sich leicht geändert (ON 0,58 statt 0,59; SRS 0,593 statt 0,606; Protein 80 0,705 statt 0,739; Riegel 2,76 statt 2,73). Falls Breite/Höhe im Code fest eingetragen sind, bitte anpassen, sonst wird minimal gestaucht. Die Sicht der ON-Dose hat jetzt keinen Bodenschatten mehr. Den Schatten bitte, falls gewünscht, in der 3D-Szene erzeugen.
- Für Texturen: Alle vier PNGs haben saubere Alpha-Kanten ohne weißen Saum (Randfarbe herausgerechnet), eignen sich also auch für die Vorder-Textur der 3D-Objekte. Wenn es auf dem Handy schneller laden soll: über die CDN-URL mit `&width=700` holen (Shopify liefert dann kleinere WebP).
- Classic Whey bleibt das schwächste Bild. Besser geht es nur mit einem echten Foto oder der Etiketten-Druckdatei (steht in `brauche-vom-kunden.md`).
