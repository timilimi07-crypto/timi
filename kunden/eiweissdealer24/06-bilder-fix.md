# 06 – Bilder-Fix: kaputt freigestellte Produktbilder

Stand: 25.12.2026 · Bearbeitung: Bild-Bearbeiter

## Ergebnis

**Geprüft:** alle 474 Produkte mit insgesamt 670 Bildern. Alle wurden heruntergeladen, auf Kontaktbögen durchgesehen und dort, wo es ein Originalfoto gibt, direkt neben das Original gelegt (Shop-Bild | Original aus dem alten Shop).
- Keine 404-Fehler, keine Bilder unter 500 px (alle 1200 × 1200 px), keine Platzhalter, keine falschen Produkte.
- **23 Bilder mit Freistell-Fehlern gefunden.** Typisch: weiße oder silberne Dosen auf weißem Hintergrund, bei denen das Freistell-Tool Teile der Dose als Hintergrund entfernt hat (schwarze Löcher, abgeschnittene Deckel, halbe Dose).
- **21 davon im Shop ersetzt**, 2 bewusst so gelassen (siehe unten).

**So wurde ersetzt:** Das Originalfoto aus dem alten Shop (eiweissdealer24.de, 600 px, weißer Hintergrund) wurde neu freigestellt: Umriss aus Hintergrund-Erkennung, zeilenweise geglättet, bei runden Dosen gespiegelt, damit keine Kante fehlt. Danach im Hausstil des Shops neu aufgebaut: 1200 × 1200 px, gleicher schwarzer Verlaufshintergrund (aus den vorhandenen Shop-Bildern nachgemessen), Produkt auf 80 % Höhe mittig, gleicher heller Lichtschein. Atlas (Foto mit Riegeln und Zutaten, nicht sauber freistellbar) steht stattdessen als Originalfoto auf einer weißen Karte mit runden Ecken, genau wie die Nährwert-Karten im Shop.
Ersetzt wurde jeweils nur die Bilddatei desselben Mediums (Shopify `fileUpdate`). Damit bleiben Position, Titelbild, Alt-Text und die Zuordnung zu Varianten (Vast, Nutrend, Yava) gleich. Es wurde kein Medium gelöscht und sonst nichts am Produkt geändert. Die vorherigen Dateien sind gesichert (siehe Quellen).

| Produkt | Bild | Problem | Ersatz / Quelle |
|---|---|---|---|
| GN Valhalla Fenrir White Pump | 1 (Titelbild) | weiße Dose: großer schwarzer Streifen, Schrift „VALHALLA“ angeschnitten | neu freigestellt aus Originalfoto alter Shop |
| BioTech USA Saw Palmetto | 1 | schwarze Flecken auf dem Deckel | neu freigestellt, Original alter Shop |
| Doctor's Best High Absorption Magnesium Powder | 1 | schwarzer Fleck bei „High Absorption“ | neu freigestellt, Original alter Shop |
| HBN Bacillus Subtilis Biotic Gut Care Drink | 1 | schwarzer Fleck rechts auf dem Etikett | neu freigestellt, Original alter Shop |
| Sinob Magnesium Citrat | 1 | Deckel oben links fehlt | neu freigestellt, Original alter Shop |
| Vast AWhey Coffee | 1, 2, 3 (Original Coffee, Caramel Macchiato, Vanilla Latte) | rechte Dosenhälfte fehlt | neu freigestellt, Originale alter Shop (je Sorte) |
| Vast AWhey Isolate | 1 | rechte Dosenhälfte fehlt | neu freigestellt, Original alter Shop |
| Vast Rice Pudding | 1, 2, 3 (Vanille, neutral, Kokos) | rechte Dosenhälfte fehlt | neu freigestellt, Originale alter Shop (je Sorte) |
| Yava Labs Pure Iso Whey | 1 (1 kg), 2 (2 kg) | Seiten bzw. rechter Rand abgeschnitten | neu freigestellt, Originale alter Shop |
| Nutrend Whey Core | 1 (900 g) | silberner Beutel fast ganz weg, nur Schrift übrig | neu freigestellt, Original alter Shop |
| GN Arginin HCL | 1 | schwarzer Deckel fehlt, Dose oben abgeschnitten | neu freigestellt, Original alter Shop |
| GN Kidney Support Complex | 1 | Deckel fehlt | neu freigestellt, Original alter Shop |
| GN Base Powder | 1 | Deckel teilweise weg | neu freigestellt, Original alter Shop |
| GN Collagen Peptides Types 1, 2 and 3 | 1 | Deckel fehlt | neu freigestellt, Original alter Shop |
| Scitec Hot Blood Infinity | 1 | rechter Teil der Dose (Athleten-Grafik) abgeschnitten | neu freigestellt, Original alter Shop |
| Atlas Handmade Protein Bar | 1 | Löcher in den weißen Riegel-Verpackungen | Originalfoto alter Shop auf weißer Karte (wie Nährwert-Karten) |

**Bewusst nicht ersetzt (kleine Fehler, Neuaufbau war nicht besser):**
| Produkt | Problem | Warum gelassen |
|---|---|---|
| Weider Magnesium Complex (Bild 1) | Deckelecke leicht angeschnitten | Auch das Original hat einen weißen Deckel auf Weiß, die Neufassung hatte einen schlechteren Deckelumriss. |
| Springseil Performance (Bild 1) | weiße Alu-Griffgewichte fehlen | Das dünne, durchsichtige Seil lässt sich aus dem 600-px-Original nicht sauber freistellen (weiße Ränder). |

**Live-Check** (Storefront mit Passwort, Playwright, 390 px und 1280 px): Booster-Kategorie, Valhalla, Vast AWhey Coffee, GN Arginin HCL, Vast Rice Pudding, Atlas. Alle Bilder laden, keine kaputten Bilder (0 von allen `<img>` der Seiten), neue Bilder werden angezeigt.

## Quellen
- Originalfotos: alter Shop eiweissdealer24.de (`/media/image/…_600x600`), Zuordnung über den alten Katalog im Repo (Git-Historie `eiweissdealer24-redesign/catalog.js`).
- Hausstil der Shop-Bilder: `eiweissdealer24-shopify/README.md` (Abschnitt Bilder) und Messung an den vorhandenen Shop-Bildern.
- Vorher/Nachher: `screenshots/bilder-fix-vorher-nachher-1.png`, `screenshots/bilder-fix-vorher-nachher-2.png` (links jeweils vorher, rechts nachher). Live-Screenshot: `screenshots/bilder-fix-live-check.png`.
- Alte Bilddateien und neue Dateien liegen nur in der Arbeitsumgebung der Sitzung (Scratchpad `bilder/vorher/`, `bilder/neu/`), nicht im Repo.

## Unsicher / Platzhalter
- Die neuen Bilder stammen aus 600-px-Originalen und sind auf 1200 px hochgerechnet. Am Handy und in Karten sieht man das nicht, in der Zoom-Ansicht auf großen Bildschirmen sind sie etwas weicher als die übrigen Bilder.
- Bei weißen Dosen auf weißem Original (Vast, Yava, Valhalla) wurde der Umriss teils gespiegelt bzw. geglättet. Die Form stimmt mit dem Original überein, die unterste Kante wirkt bei Yava 2 kg etwas gerade.
- Atlas weicht als „Karte“ bewusst vom freigestellten Look ab. Ein echtes Freisteller-Foto der Riegel wäre schöner.
- Bilder ohne Original im alten Shop (Eigenmarke, Coaching u. a.) konnten nicht direkt verglichen werden. Sie wurden einzeln angesehen und zeigen keine Fehler.

## Für Kollegen
- Theme-Dateien wurden nicht angefasst, ebenso WEAX und Horizon/ABI.
- Ersetzt wurde über `fileUpdate` mit `originalSource`. Die Medien-IDs bleiben gleich, deshalb funktionieren Varianten-Bilder und Theme-Verweise weiter. Die CDN-URL bekommt nur einen neuen `?v=`-Parameter.
- Falls jemand weitere Bilder neu freistellt: Weiß-auf-Weiß-Dosen werden von KI-Freistellern regelmäßig zerschnitten. Danach immer im Vergleich mit dem Original prüfen.
