# Bericht D – Nährwerte je Geschmack: Nano Supps, Big Zone, Vast, SRS, GN
Stand: 23.12.2026 · von: recherche

## Ergebnis

| Marke | Produkte / Geschmäcker im Shop | eingetragen | Datei | Stand |
|---|---|---|---|---|
| Big Zone | 11 / 28 | **28 / 28** | `naehrwerte/bigzone.json` | fertig (Hinweise unten) |
| Nano Supps | 11 / 35 | 0 | `nanosupps.json` (leer) + `nanosupps-fehlt.md` | Bot-Prüfung auf nanosupps.com, nanosupps.de stillgelegt |
| Vast | 6 / 25 | 0 | `vast.json` (leer) + `vast-fehlt.md` | Bot-Prüfung auf vastsports.at |
| SRS Muscle + SRS Nutrition | 12 / 23 | 0 | `srs.json` (leer) + `srs-fehlt.md` | srs-muscle.de leitet auf srs-nutrition.de um (nicht freigegeben) |
| GN Genetic Nutrition (**Quelle: Vertrieb gigasnutrition.com**) | 9 / 18* | 0 | `gn.json` (leer) + `gn-fehlt.md` | Bot-Prüfung auf gigasnutrition.com |

\* 17 unter Vendor GN + `gn-magnesium-complex-5-in-1-1392` (Kirsche, im Shop unter Vendor „Gods Rage“). Gesamt: **28 von 129 Geschmäckern** eingetragen.

Alle fünf JSON-Dateien sind mit `node JSON.parse` geprüft.

### Big Zone: Weg zu den Werten
Big Zone (Shopware) zeigt die Tabellen **nicht als Text**, sondern als Galeriebild je Sorte (`…-inhalt.webp` bzw. `…tab.webp`). Ich habe pro Produkt alle Sorten über die Varianten-Umschaltung des Shops abgefragt, die Tabellenbilder geladen und Ziffer für Ziffer abgelesen (bei kleiner Schrift in Originalauflösung ausgeschnitten). `quelle` = Varianten-URL der jeweiligen Sorte auf www.big-zone.de. Die Nährwerte hängen von der Sorte ab, nicht von der Größe (Protein Juice 1 kg und 500 g: identische Tabellen geprüft bei Eistee-Zitrone, Kirschlolli, Mango-Maracuja).

### Namenszuordnung Shop ↔ Hersteller (Big Zone)

| Handle | Shop-Geschmack | Sorte bei big-zone.de |
|---|---|---|
| big-zone-battle-whey | Vanille | Vanille Geschmack |
| | Milchschokolade | Milchschokolade |
| | Schokolade Brownie | Schoko Brownie |
| | Milch Kakao | Milch Kakao |
| | Erdbeer-Milch | Erdbeer-Milch (nicht verfügbar; nicht „Erdbeer Milch (Dose)“) |
| | Bananen Milch | Bananen-Milch Geschmack |
| big-zone-bulletproof-eaa-s | Waldmeister / Eistee-Zitrone / Apfelringe | Waldmeister / Eistee Zitrone / Apfelringe Geschmack |
| big-zone-heat-up | Eistee-Zitrone / Kaktus-Feige | Eistee Zitrone / Kaktus Feige (nicht verfügbar) |
| big-zone-protein-juice | Himbeere, Mango-Maracuja, Eistee-Zitrone, Multivitamin, Orangensaft, Apfelringe, Kirschlolli | „Clear Whey Protein Juice 1kg“, gleiche Namen (Apfelringe = „Apfelringe Geschmack“); 5 davon dort „nicht verfügbar“ |
| big-zone-vitafuse | neutral / Mango-Maracuja / **Kirsche** / Heidelbeere | Neutral / Mango Maracuja / **Kirschlolli** / Heidelbeere |
| big-zone-arginin-hcl | neutral | L-Arginin HCL 500g, „Neutral“ |
| big-zone-citrullin-malat | neutral | L-Citrullin Malat 500g |
| big-zone-coconut-cooking-spray | Kokos | Coconut Cooking Spray |
| big-zone-flohsamenschalenpulver | neutral | Flohsamenschalenpulver |
| big-zone-intra | Mango-Maracuja | Intra 1040g, Mango Maracuja |
| big-zone-shelter | **rote Früchte** | **Shelter 2.0, „Red Berrys“** (nicht verfügbar) |

## Auffälligkeiten (bitte beachten)
1. **Vitafuse „Kirsche“**: Hersteller hat keine Sorte „Kirsche“, nur „Kirschlolli“. Zuordnung plausibel, aber vom Mario am Regal bestätigen lassen.
2. **Vitafuse Mango-Maracuja gibt es zweimal** beim Hersteller: „Mango Maracuja“ (aktuell, eingetragen) und „Mango Maracuja v1“ (ältere Rezeptur, andere Tabelle). Bei älterer Ware im Laden kann die Packung abweichen.
3. **Vitafuse neutral** hat deutlich andere Werte als die Fruchtsorten (L-Glutamin 42,1 g statt 20,0 g pro 100 g, Eiweiß 58,2 g). So steht es beim Hersteller.
4. **Vitafuse Heidelbeere**: Die Spalte „NRV pro 100 g“ auf dem Herstellerbild ist offensichtlich falsch (z. B. Mangan 2857 %). Übernommen habe ich nur die NRV-Werte pro 25 g Portion.
5. **Arginin / Citrullin: Fehler auf den 1000-g-Bildern** des Herstellers („1000 mg pro 100 g“ statt 100 g). Eingetragen sind die Werte der 500-g-Bilder (100 g pro 100 g). Diese beiden Produkte sowie **Shelter** haben beim Hersteller **keine klassische Nährwerttabelle** (keine Energie, kein Fett usw.), nur Wirkstoffe. So ist es auch im JSON (mit Hinweis).
6. **Rechen-Ungenauigkeiten in Herstellertabellen** (unverändert übernommen): Battle Whey Milch Kakao Kohlenhydrate 6,5 g / 100 g, aber 1,6 g / 30 g; Battle Whey Schoko Brownie 1621 kJ / 100 g, aber 492 kJ / 30 g. Heat Up Kaktus-Feige: Capsaicinoide pro Portion ohne Einheit („2,0“), so übernommen.
7. **Bulletproof EAA Apfelringe** (neues Etikett) nennt 56,8 g EAA / 100 g, Waldmeister und Eistee-Zitrone (altes Etikett) 51,2 g, bei gleichen Einzelwerten.
8. **Coconut Cooking Spray**: Hersteller gibt drei Spalten an (100 g, 100 ml, Sprühstoß). Im JSON: 100 g + Sprühstoß (0,25 ml); die 100-ml-Werte stehen im `hinweis`. Hersteller beschriftet die Ballaststoff-Zeile versehentlich mit „Carbohydrates“; im JSON „Ballaststoffe“.
9. **Nicht übernommen**: Aminosäurebilanzen pro 100 g **Protein** (Battle Whey, Protein Juice, Intra), weil sie nicht auf 100 g Produkt bzw. Portion bezogen sind. Bei den EAAs (Bezug 100 g Pulver / 18 g) sind die Aminosäuren übernommen.
10. Viele Sorten sind bei big-zone.de „nicht verfügbar“ (Erdbeer-Milch, Kaktus-Feige, 5 Protein-Juice-Sorten, Shelter), die Tabellen sind aber noch online.

## Quellen
- Big Zone: Varianten-URLs je Sorte auf https://www.big-zone.de/ (siehe `quelle` im JSON), Bilder unter https://www.big-zone.de/media/…, abgerufen 23.12.2026.
- Sperren/Umleitungen: Abrufe vom 23.12.2026 auf nanosupps.com, www.nanosupps.de, vastsports.at, gigasnutrition.com, www.srs-muscle.de.

## Unsicher / Platzhalter
- Zuordnungen „Kirsche“ → Kirschlolli und „rote Früchte“ → Red Berrys (Shelter 2.0) sind Schlussfolgerungen, siehe oben.
- Bei Big Zone keine Platzhalter. Bei den vier anderen Marken gibt es keine Werte, Listen in den `*-fehlt.md`.

## Für Kollegen
- **Shopify-Spezialist:** `bigzone.json` kann eingetragen werden. Achtung: Einige Zeilen enthalten „µg“ und „®“/„™“; die NRV-Angabe steht im Text der Portionsspalte, z. B. „206,4 mg (NRV 55 %)“.
- **Chef/Tim:** Für die Bot-Prüfung (Nano Supps, Vast, Gigas) bitte entscheiden: Seiten im eigenen Browser speichern oder Packungsfotos von Mario. Für SRS reicht die Freigabe von `srs-nutrition.de`.
