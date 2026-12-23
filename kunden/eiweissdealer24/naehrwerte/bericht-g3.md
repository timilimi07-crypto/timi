# Bericht G3 – Händlerwerte für die übrigen Marken
Stand: 23.12.2026 · von: recherche (Runde 2, Gruppe 3)

## Ergebnis
Auftrag: 179 offene Sorten aus `fehlt-stand-23-12.json` (alle Marken außer Weider, Best Body, Eiweissdealer24/Classic).

- **27 Sorten eingetragen** in `naehrwerte/haendler-rest.json` (13 Produkte, Format wie bisher).
  - zwei übereinstimmende Händler: **7** (ON Creatine neutral, BioTech Iso Whey Zero Clear 2, Davina Johannisbeere + Joghurt Erdbeere, Sinob Flasty Schoko Minze, Nano Supps Whey Popcorn)
  - nur ein Händler („nicht vom Hersteller bestätigt“): **20** (Lenny & Larry's 6, Nano Supps Whey 4, Vast Rice Pudding 4, Vast Preworkout 2 [nur Wirkstoffe je Portion], Warrior weiße Schokolade Crisp, Olimp BCAA Mango, GN Base Powder Orange und GN Magnesium Orange [je Portion])
- **152 Sorten offen** → `naehrwerte/haendler-rest-fehlt.md` (je Sorte Grund, bei Widersprüchen beide Werte).
- **Nicht eingetragen wegen Widerspruch:** ON Gold Standard (Cookies & Cream, Erdbeere, Milchschokolade, Französische Vanille), ON Serious Mass (alle 4), BioTech Pure Whey Black Biscuit, BioTech Supernova, Vast V8 Total Energy (8), Davina Vanille, Lenny & Larry's Chocolate Chip (in sich unstimmig).

### Sortenzuordnung (Shop → Händler)
| Handle | Shop | Händler |
|---|---|---|
| lenny-larry-s-the-complete-cookie | Apple Pie / Oatmeal Raisin | Apfelkuchen / Hafer-Rosine |
| nano-supps-whey-protein | Popcorn · glazed Cinnamonroll | Caramel Popcorn · Glazed Cinnamon Roll |
| vast-rice-pudding | Vanille · Schokolade · neutral · Kokos | Double Vanilla · Triple Chocolate · Geschmacksneutral (natural) · Coconut Cream |
| vast-preworkout | Erdbeerlimonade · Orange-Mango | Strawberry Lemonade · Orange Mango |
| warrior-crunch-protein-bar | weiße Schokolade Crisp | White Choc Crisp (Morrisons, UK) |
| sinob-flasty | Schoko Minze | Schoko-Minze (Vegan) |
| biotech-usa-iso-whey-zero-clear | Pfirsich-Eistee · Tropische Früchte | Pfirsich-Eistee · Tropische Früchte (1-kg-Dose) |

## Quellen
Nur Hosts der Freigabe-Liste. Genutzt: www.shop-apotheke.com, www.shop-apotheke.at, www.docmorris.de, www.medpex.de, www.aponeo.de, shop.zweirad-stadler.de, groceries.morrisons.com, www.vitalabo.com (nur ausverkauft). URLs je Sorte im Feld `quelle` bzw. in der fehlt-Datei. Shop Apotheke .com/.at gelten als **eine** Quelle; medpex/DocMorris ebenfalls als eine.
Gesperrt (HTTP 403 / Bot-Prüfung, nicht umgangen): Kaufland, Decathlon, Galaxus, Gymbeam, Tesco, REWE; DocMorris-Suche (Cloudflare) – Sortenseiten per WebSearch gefunden. Amazon ist im Netz der Sitzung nicht freigegeben.
JSON mit node geprüft: gültig, alle 27 Einträge = Handle + Geschmack aus der fehlt-Liste, Pflichtfelder vorhanden.

## Unsicher / Platzhalter
- Shop Apotheke zeigt bei Nano Supps Whey und Vast Rice Pudding für alle Sorten (fast) dieselbe Tabelle – vermutlich Sammeltabelle des Verkäufers. Im Hinweis vermerkt.
- BioTech Iso Whey Zero Clear: Werte gelten für die 1-kg-Dose; 500-g-Dose laut Shop Apotheke minimal anders (352 statt 351 kcal, 2,8 statt 2,7 g KH). Welche Größe im Laden steht, ist offen.
- ON Creatine: nur „100 g Kreatin-Monohydrat pro 100 g“; Portionsgröße bei den Händlern unterschiedlich (5 g / 3,4 g), daher ohne Portion.
- Sinob Schoko Minze: Portionsspalte der Händler rechnerisch falsch → nur pro 100 g übernommen.
- Vast Preworkout Erdbeerlimonade: 100-g-Spalte des Händlers unsinnig (z. B. 160 g Citrullin/100 g) → nur Portion übernommen.

## Für Kollegen
- Shopify-Spezialist: `haendler-rest.json` kann wie die anderen Dateien eingespielt werden. Bezug „1 Portion (x g)“ bei Vast Preworkout und GN (Wirkstoffe in `pro100`, Feld `nrv` bei GN).
- Olimp BCAA Mango: Tabelle ist identisch mit der Herstellertabelle der anderen Sorten in `olimp.json` (dort kopiert, Quelle DocMorris-Mango-Seite).
