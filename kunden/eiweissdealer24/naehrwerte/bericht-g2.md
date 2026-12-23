# Bericht G2 – Best Body, Runde 2 (Händler als Quelle)
Stand: 23.12.2026 · von: recherche

## Ergebnis
- **45 fehlende Best-Body-Sorten** geprüft. **7 eingetragen** (`haendler-bestbody.json`), **38 offen** (`haendler-bestbody-fehlt.md`).
  - A) 11 Sorten: alle Werte gleich, nur VitalAbo hat andere kJ (selbst umgerechnet, siehe unten). **Entscheidungsreif.**
  - B) 12 Sorten: echte Abweichungen zwischen Quellen oder Rezepturen.
  - C) 6 Sorten: nur bei VitalAbo.
  - D) 9 Sorten: keine Tabelle gefunden.
- **Erreichbar:** Shop Apotheke, DocMorris (= medpex, eine Quelle), VitalAbo (nur per curl). **Blockiert (403/Captcha, nicht umgangen):** Decathlon, Kaufland, Galaxus, GymBeam, REWE. VitalAbo zeigt bei Playwright „Error 425 Security Filtering“, deshalb nur curl. Aponeo führt kein Best Body.

| Handle | Geschmack (Shop) | Sorte beim Händler | Quellen | Hinweis im JSON |
|---|---|---|---|---|
| best-body-vital-drink-zerop | Eistee-Zitrone | Vital Drink Zerop Eistee Zitrone 1000 ml | Shop Apotheke | eine Quelle |
| best-body-vital-drink-zerop | Birne Melisse | Vital Drink Birne-Melisse (ZEROP) | DocMorris | eine Quelle |
| best-body-vital-drink-zerop | A-C-E | Vital Drink Zerop mit Vitamin A, C, E (PZN 17161517 = DocMorris „ACE“) | Shop Apotheke | eine Quelle |
| best-body-gourmet-premium-pro-protein | Pistazie | Pistachio | Shop Apotheke + DocMorris (500 g, 1000 g, Mix-Beutel gleich) | übereinstimmend |
| best-body-protein-block | Vanille | Vanilla (Mix Box) | DocMorris | eine Quelle |
| best-body-protein-block | Kokos | Coconut (Mix Box) | DocMorris | eine Quelle |
| best-body-protein-block | Macadamia Nuss | Macadamia Nut (Mix Box) | DocMorris | eine Quelle |

Format wie bei G1: Energie als „kJ / kcal“, `nrv` = % NRV je Portion. Vital Drink: `bezug` „100 ml Konzentrat“, `portion` „5 ml Konzentrat mit 400 ml Wasser“. Gourmet: Portion „25 g mit 300 ml fettarmer Milch (1,5 %)“, wie beim Händler. Protein Block: Portion „1 Riegel (90 g)“. Pistazie und die drei Protein-Block-Sorten habe ich aus den Makros nachgerechnet. Die Energie passt auf höchstens 2 %. Beim Vital Drink geht das nicht, weil die Energie vor allem aus der Citronensäure kommt. Dort habe ich nur geprüft, ob kJ und kcal zusammenpassen.

## Quellen
Je Eintrag unter `quelle`, alle anderen URLs in der fehlt-Datei. Abgerufen am 23.12.2026 per curl (HTML-Text, keine Bilder). Die Sorte wurde über Seitentitel, Tabellenüberschrift „Nährwerttabelle – <Sorte>“ (DocMorris), Zutaten und PZN zugeordnet. Shop Apotheke und DocMorris nutzen dieselbe PZN. Über `shop-apotheke.com/fitness/<PZN>/x.htm` lassen sich DocMorris-Artikel direkt bei Shop Apotheke finden.

## Unsicher / Platzhalter
- **VitalAbo rechnet kJ selbst aus:** kJ = kcal × 4,1868. Das gilt für alle 39 geprüften Werte. Deshalb weicht VitalAbo bei den kJ fast immer leicht ab. Nach der Regel habe ich das als Abweichung gewertet (wie G1). Bei 11 Sorten ist das der **einzige** Unterschied (Gruppe A, davon 3 mit zwei übereinstimmenden Quellen: Grüntee Limette, Granatapfel Cranberry, Protein Block Schokolade). **Vorschlag an den Chef:** Diese 11 freigeben und die kJ von Shop Apotheke bzw. DocMorris übernehmen. Dann sind es 18 statt 7 Sorten.
- **DocMorris-Standardtabellen:** Rund 22 Vital-Drink-Seiten zeigen dieselbe allgemeine Tabelle, nicht die der Sorte. Ich habe nur Tabellen mit Sortenüberschrift verwendet.
- **Rezepturwechsel:** Beim Vital Drink gibt es alte und neue Fassungen, z. B. Zitrone-Limette 1000 ml mit KH 1,9 g und die neue 500-ml-Flasche „mit Fruchtsaft“ mit KH 0,6 g. Beim Gourmet weichen 500 g, 1000 g und Mix-Beutel teils voneinander ab, z. B. Cookies. Die 6 Einträge mit nur einer Quelle könnten deshalb eine andere Fassung zeigen als Marios Ware.
- **Eistee-Zitrone:** In der Tabelle von Shop Apotheke fehlt Vitamin B6, obwohl B6 in den Zutaten steht. Übernommen habe ich nur, was in der Tabelle steht.
- **Protein Block Vanille, Kokos, Macadamia:** Diese Werte stehen nur im DocMorris-Artikel „Mix Box“. Einzelriegel dieser Sorten gibt es bei keinem erreichbaren Händler.

### Zusatzaufgabe: Classic Mineral Liquid und Vital Drink (Frage an Mario)
Ich habe **nichts eingetragen**. Der Vital Drink 1:80 ist dasselbe Produkt wie der „Vital Drink ZEROP“. Mischverhältnis 1:80, gleiche PZN bei beiden Händlern, gleiche Hersteller-Artikelnummern.

**18 der 22 Classic-Sorten** gibt es 1:1 auch als Vital Drink:

| Classic-Sorte | Vital-Drink-Sorte | Vital-Drink-Werte gefunden? |
|---|---|---|
| Birne Melisse | Birne-Melisse | ja, DocMorris (eine Quelle, eingetragen für Vital Drink) |
| Grüntee Limette | Grüntee-Limette | ja, SA + DM gleich (VA nur kJ anders) |
| Brombeere | Brombeere | ja, DM (VA nur kJ anders) |
| Himbeere | Himbeere | ja, DM (VA nur kJ anders) |
| Kaktus-Feige | Kaktusfeige | ja, SA (VA nur kJ anders) |
| Kiwi Stachelbeere | Kiwi-Stachelbeere | ja, SA (VA nur kJ anders) |
| Kirsche | Kirsche | ja, DM 168 kJ / 39 kcal (VA nur kJ anders) |
| Lemon Lime | Zitrone-Limette | widersprüchlich: SA = DM 1000 ml (KH 1,9 g), DM 500 ml neu (KH 0,6 g) |
| Cola | Cola | widersprüchlich (SA vs. VA) |
| Blutorange | Blutorange | widersprüchlich (SA vs. VA) |
| schwarze Johannisbeere | schwarze Johannisbeere | nur VA |
| Pfirsich-Maracuja | Pfirsich-Maracuja | nur VA |
| Multifrucht | Multifrucht | nur VA |
| Waldmeister | Waldmeister | nur VA (DM nur Standardtabelle) |
| Erdbeere-Rhabarber | Erdbeer-Rhabarber | nur VA |
| Mango-Grapefruit | Mango-Grapefruit | nur VA |
| weißer Tee-Pfirsich | Weißer Tee-Pfirsich | nein (DM ohne Tabelle) |
| Kirsch-Banane (mit Koffein) | Kirsche-Banane | SA: 198 kJ / 46 kcal. **Aber die Best-Body-Zutaten (SA) enthalten kein Koffein.** Das spricht gegen eine 1:1-Umetikettierung dieser Sorte. |

Ohne 1:1-Gegenstück: Apfel (Best Body hat nur „grüner Apfel“), Cola-Limette, Holunder (nur „Apfel Holunderblüte“), Papaya Traube.

**Frage an Mario:** „Ist das Classic Mineral Liquid ein umetikettierter Best Body Vital Drink Zerop? Wenn ja, warum steht bei Kirsch-Banane ‚mit Koffein‘?“ Am sichersten ist ein Foto des Classic-Etiketts. Belegt ist die Verwandtschaft nicht.

## Für Kollegen
- **Chef:** Bitte über Gruppe A entscheiden (11 Sorten, Werte stehen fertig in der fehlt-Datei). Die VitalAbo-Umrechnung betrifft wahrscheinlich auch G1 und G3, z. B. Weider 60 % Bar C&C: VitalAbo 1557 kJ = 372 kcal × 4,1868.
- **Shopify-Spezialist:** `haendler-bestbody.json` hat das bekannte Format. Die Vital-Drink-Einträge haben `nrv` (30 %) je Portion und einen Zubereitungshinweis im `hinweis`.
- **brauche-vom-kunden.md:** Punkt für Best Body und die Classic-Frage ergänzt.
