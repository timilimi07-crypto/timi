# Bericht G1 – Weider Germany, Runde 2 (Händler als Quelle)
Stand: 23.12.2026 · von: recherche

## Ergebnis
- **45 fehlende Weider-Sorten** geprüft. **8 eingetragen** (`haendler-weider.json`), **37 offen** (`haendler-weider-fehlt.md`: 14 mit widersprüchlichen oder unplausiblen Werten, 23 ohne Tabelle bei erreichbaren Händlern).
- **Herstellerquelle nicht nutzbar:** `at.weider.de` und `be.weider.de` antworten wie `www.weider.de` mit HTTP 403 und Cloudflare-Prüfung (`cf-mitigated: challenge`). Nicht umgangen.
- **Erreichbare Händler:** Shop Apotheke (.com, .at = eine Quelle), DocMorris/medpex (eine Quelle), VitalAbo. **Blockiert (403):** Decathlon, Kaufland, Galaxus, GymBeam, REWE. Aponeo führt kein Weider.
- Nur Werte pro 100 g übernommen (Ausnahme Cookie: Portion 90 g steht beim Händler). Keine Portionswerte von Shop Apotheke, weil die dort oft mit Milch oder falsch berechnet sind.

| Handle | Geschmack (Shop) | Sorte beim Händler | Quellen | Hinweis im JSON |
|---|---|---|---|---|
| weider-isolate-whey-100-cfm | Vanille | Vanilla Cream | Shop Apotheke | eine Quelle |
| weider-isolate-whey-100-cfm | Erdbeere | Erdbeereis | Shop Apotheke | eine Quelle |
| weider-isolate-whey-100-cfm | Schokolade | Chocolate Fondant | Shop Apotheke | eine Quelle |
| weider-60-protein-bar | Kokos | Kokos | DocMorris | eine Quelle |
| weider-60-protein-bar | Erdbeere-Joghurt | Strawberry-Yoghurt | DocMorris | eine Quelle |
| weider-protein-cookie | American Cookie Dough | American Cookie Dough | VitalAbo | eine Quelle |
| weider-premium-amino-powder | Orange | Fresh Orange | DocMorris | eine Quelle |
| weider-rice-pudding | neutral | geschmacksneutral | Shop Apotheke + DocMorris | übereinstimmend |

Zuordnung der Sorten: Bei Isolate Whey und Amino Powder führt der Händler genau so viele Sorten wie der Shop, die Zuordnung ist eindeutig. Mit einer Plausibilitätsrechnung (kJ aus Eiweiß, KH und Fett) habe ich alle 8 Einträge geprüft, alle passen auf etwa ±1,5 %.

## Quellen
Alle URLs stehen je Eintrag unter `quelle` bzw. in der fehlt-Datei. Abgerufen am 23.12.2026 per curl (normales HTML, keine Bilder nötig).

## Unsicher / Platzhalter
- **7 von 8 Einträgen haben nur eine Quelle** und tragen den Hinweis „nicht vom Hersteller bestätigt“. Die zweiten Händler (Decathlon, Kaufland, Galaxus) waren gesperrt.
- **Shop Apotheke ist bei Weider unzuverlässig:** Für dieselbe Sorte stehen dort oft mehrere verschiedene Tabellen (alte und neue Rezeptur), bei Protein 80 teils kopierte Tabellen anderer Sorten. Deshalb habe ich **keine einzige Protein-80-Sorte** eingetragen.
- **60 % Protein Bar:** DocMorris zeigt durchgehend andere Werte als Shop Apotheke und VitalAbo (z. B. C&C Fett 11 g statt 9,8 g). Vermutlich eine neue Rezeptur. Kokos und Erdbeere-Joghurt gibt es nur bei DocMorris, daher eingetragen. Falls Marios Riegel die alte Rezeptur haben, stimmen diese beiden nicht. **Bitte am Etikett gegenprüfen.**

## Für Kollegen
- **Shopify-Spezialist:** `haendler-weider.json` hat das bekannte Format. Bei den 8 Einträgen fehlt `portion`, außer beim Cookie.
- **Chef:** Mehr Weider-Sorten gibt es nur, wenn Tim die Weider-Seiten selbst im Browser öffnet oder Mario die Etiketten fotografiert. Ich habe dazu einen Punkt in `brauche-vom-kunden.md` ergänzt. Fotos werden vor allem gebraucht für: Protein 80 (12 Sorten), Yippie (6), Mega Mass (3), Whey Wafer (3).
