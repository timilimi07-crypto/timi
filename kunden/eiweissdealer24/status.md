# Status – Eiweissdealer24 (Nährwerte je Geschmack)

| Schritt | Wer | Stand |
|---|---|---|
| 1. Raster + umschaltbare Nährwerttabelle (Theme) | shopify-spezialist | fertig (Rot live, Gold committet), siehe 05-shop.md |
| 2. Herstellerseiten + Produktinventar | recherche | läuft |
| 3. Netz-Freigabe Herstellerseiten | Tim | offen |
| 4. Nährwerte je Geschmack sammeln | recherche | offen |
| 5. Werte eintragen | shopify-spezialist | fertig: 359 Varianten, 0 Fehler (siehe 05-shop.md „Datenpflege 23.12.“). Offen: Iso Whey Drink ohne Akkordeon (leere Beschreibung); NRV-Spalte nur in Gold, Rot wartet auf Connector-Neuverbindung |
| 6. Test | tester | offen |

## Stand 24.12.2026
- Runde 2 (Händlerwerte): 51 Sorten in Shopify eingetragen (Weider 8, Best Body 18 inkl. Gruppe A, Rest 25). Gesamt 410 von 671 Sorten mit Werten.
- Hinweis: Best Body Gruppe A (11) steht nur in Shopify, nicht in haendler-bestbody.json (Arbeitsdatei ging bei Container-Neustart verloren; Werte siehe haendler-bestbody-fehlt.md Abschnitt A).
- Theme Rot (live) + Gold: Quellenzeile „Angaben laut Händler, nicht vom Hersteller bestätigt" bei quelle_typ=haendler, % NRV-Spalte, Tabelle auf dem Handy seitlich wischbar statt abgeschnitten.
- Offen: 261 Sorten in 75 Produkten → fotoliste-mario.pdf (Skripte: naehrwerte/tools/).

## Stand 24.12.2026 (Tims Tabelle)
- Tims ausgefüllte Tabelle importiert (naehrwerte/tools/import-tim.py → tabelle-tim.json, Bericht tabelle-tim-bericht.md).
- 62 Sorten in Shopify geschrieben (52 grün, 10 orange mit sortengenauen Werten), 0 Fehler, Stichprobe im Live-Shop ok. Gesamt jetzt 472 von 671 Sorten mit Geschmack.
- Nicht übernommen: 170 orange (Referenzwerte anderer Sorte, gleiche Werte für mehrere Sorten oder lückenhafte Wirkstofflisten), 3 grün mit unplausiblen kcal (Weider Premium EAA Zero), 1 zu wenige Werte (Scitec BCAA Xpress neutral), 25 gelb (offen).
- Lückenhafte Tabellen tragen den Hinweis „Unvollständig – fehlende Angaben siehe Verpackung".

## Stand 25.12.2026 (Speed/Bugs)
- Speed-Fixes in Rot (veröffentlicht) und Gold (committet): 3D-Hero lädt verzögert, kleinere Bilder mobil, Inter-Preloads raus, Produktempfehlungen früher → Startseite Handy Slow 4G: LCP 5,1 s → 1,9 s, 2,8 MB → 1,9 MB; Layout-Sprung Produktseiten 0,84–0,89 → 0. Klicktest ohne Fehler. Details: 07-speed-bugs.md
