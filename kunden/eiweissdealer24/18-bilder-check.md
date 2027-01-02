# 18 – Bilder-Check vor dem Launch (Bild-Bearbeiter, 02.01.2027)

## Ergebnis

**Stand: Die neuen Bilder sind fertig, aber noch NICHT im Shop.** Das Hochladen zu Shopify (`stagedUploadsCreate`) wurde in dieser Sitzung von der Freigabe-Prüfung abgelehnt. Ich habe das nicht auf anderem Weg umgangen. Alle Ersatzbilder liegen in `bilder/bildcheck-neu/`. Die Zuordnung zu den Shopify-Medien steht in `zuordnung.json` und in der Tabelle unten.

### Vorgehen
1. Alle 474 Produkte (alle aktiv) und ihre 670 Bilder über die Storefront-JSON geladen: Medien-ID, Position, Alt-Text, Größe und Sorten-Zuordnung. Dazu 77 Kategorien und die Bilder im GOLD-Theme (nur gelesen).
2. Automatische Prüfung jedes Bildes mit einem Python-Skript:
   - Hintergrund gegen ein Modell des Hausstils (dunkler Verlauf) geprüft, um Löcher und durchscheinenden Hintergrund zu finden
   - weiße Reste und Kanten am Freisteller
   - Produkt am Rand abgeschnitten
   - Schärfe und JPEG-Blockbildung
   - Schachbrett-Muster (falsch exportierte Transparenz)
   - Doppelte Bilder (Bild-Hash)
   - Leere Alt-Texte
3. Sichtprüfung aller 670 Bilder auf Kontaktbögen. Die hellen Produkte habe ich zusätzlich vergrößert angesehen. Auffällige Stellen habe ich im Zoom geprüft.
4. Behoben:
   - Neu freigestellt aus offiziellen Herstellerbildern, wo es sie gab (VAST, Yava Labs).
   - Sonst das vorhandene Bild sauber neu freigestellt, auf den Hausstil-Hintergrund gesetzt oder repariert.
   - Etiketten habe ich nicht verändert.

### Zahlen
| | Anzahl |
|---|---|
| Produktbilder geprüft | 670 (alle 1200×1200 px, RGB, keine Transparenz im Bild selbst) |
| Kategorie-Bilder | 0 (keine Kategorie hat ein eigenes Bild) |
| Theme-Bilder geprüft | 11 (Logo, Logo gold, Skyline, Favicon, Classic-Dosen Creatin/EAA/Glutamin u. a.) – alle in Ordnung. Die Hero-Bilder (ed24-float-*, ed24-classic-whey) habe ich wie vereinbart nicht angefasst. |
| in Ordnung | 634 |
| ersetzt durch Herstellerbild (vorbereitet) | 9 |
| repariert / neu freigestellt (vorbereitet) | 15 |
| zusätzlich: neue Sortenbilder (vorbereitet) | 4 (VAST Rice Pudding) |
| offen, Foto oder Entscheidung nötig | 12 Bilder, dazu fehlende Sortenbilder (siehe unten) |
| leere Alt-Texte | 0 |
| Schachbrett / Wasserzeichen | 0 / 0 gefunden |
| echte Löcher (schwarz durchscheinend) | 0 gefunden. Der Fehler war fast immer ein **weißer Kasten-Rest** oder eine **gerade abgeschnittene Unterkante** unter der Dose. |

Vorher/Nachher auf Schachbrett-Hintergrund:
- `screenshots/bildcheck-vorher-nachher-1.png`
- `screenshots/bildcheck-vorher-nachher-2.png`
- Offene Fälle: `screenshots/bildcheck-vorher-nachher-3-offen.png`

### Geänderte Bilder (vorbereitet, Datei in `bilder/bildcheck-neu/`)

Nach dem Hochladen wird jedes Bild per `fileUpdate` (originalSource) auf **dieselbe Medien-ID** gesetzt. So bleiben Reihenfolge, Hauptbild, Sorten-Zuordnung und Alt-Text erhalten.

| Produkt (Bild-Nr.) | Medien-ID | Problem | Lösung | Quelle |
|---|---|---|---|---|
| Vast AWhey Isolate (1) | 73434509246794 | weiße Ecken unten, weich (600 px hochskaliert) | offizielles 2000-px-Bild neu freigestellt | https://vastsports.at/products/awhey |
| Vast AWhey Coffee (1) Original | 73434504397130 | weiße Ecken unten, weich | offizielles Bild | https://vastsports.at/products/awhey-protein-coffee |
| Vast AWhey Coffee (2) Caramel Macchiato | 73434504429898 | dto. | offizielles Bild | dto. |
| Vast AWhey Coffee (3) Vanilla Latte | 73434504462666 | dto. | offizielles Bild | dto. |
| Vast Rice Pudding (1) Double Vanilla | 73434430046538 | weiße Ecken unten, weich | offizielles Bild | https://vastsports.at/products/vast-rice-pudding |
| Vast Rice Pudding (2) Pure | 73434430079306 | dto. | offizielles Bild | dto. |
| Vast Rice Pudding (3) Coconut Cream | 73434430112074 | dto. | offizielles Bild | dto. |
| Yava Labs Pure Iso Whey (1) 1 kg Cookies | 73434508624202 | Kanten, weich | offizielles Bild mit Transparenz | https://yava-labs.com/product/pure-iso-whey-1kg/ |
| Yava Labs Pure Iso Whey (2) 2 kg Vanilla | 73434508656970 | Kanten, weich | offizielles Bild mit Transparenz | https://yava-labs.com/product/pure-iso-whey/ |
| Lenny & Larry's Complete Cookie (1) | 73434382172490 | braunes „y“-Schnörkel-Artefakt rechts unten | Artefakt mit Hintergrund übermalt | eigenes Bild |
| Lenny & Larry's Complete Cookie (2) | 73434382205258 | dto. | dto. | eigenes Bild |
| GN Vitamin K2-MK7 (1) | 73434469695818 | Kerbe an der linken Schulter der Dose | von der rechten Seite gespiegelt ergänzt | eigenes Bild |
| Scitec Hot Blood Infinity (1) | 73434520682826 | heller Boden-Kasten unter der Dose | neu freigestellt | eigenes Bild |
| HBN Bacillus Subtilis (1) | 73434514850122 | weißer Rest unter der Dose | neu freigestellt | eigenes Bild |
| GN Valhalla Fenrir (1) | 73434525434186 | gerade abgeschnittener Boden | neu freigestellt | eigenes Bild |
| Nutrend Whey Core (1) | 73434482639178 | weißer Streifen unten | neu freigestellt | eigenes Bild |
| GN Arginin HCL (1) | 73434519077194 | weißer Rest unten links | neu freigestellt | eigenes Bild |
| GN Kidney Support Complex (1) | 73434409763146 | weiße Reste unten | neu freigestellt | eigenes Bild |
| GN Base Powder (1) | 73434379026762 | weiße Reste unten | neu freigestellt | eigenes Bild |
| GN Collagen Peptides (1) | 73434468909386 | weiße Reste unten | neu freigestellt | eigenes Bild |
| BioTech USA Saw Palmetto (1) | 73434471530826 | weißer Kasten-Rest unter der Dose | neu freigestellt | eigenes Bild |
| Sinob Magnesium Citrat (1) | 73434480247114 | weißer Kasten-Rest unten | neu freigestellt, Boden geglättet | eigenes Bild |
| Weider Magnesium Complex (1) | 73434475430218 | Deckelecke abgeschnitten, Kanten | neu freigestellt (Deckelecke bleibt, war schon im Original) | eigenes Bild |
| Doctor's Best Magnesium Powder (1) | 73434449969482 | Kanten, weißer Saum | neu freigestellt | eigenes Bild |

**Zusätzlich (neue Medien, nicht Ersatz):** Für VAST Rice Pudding gibt es im Shop kein Bild für **Erdbeere, Schokolade, Apfelstrudel und Butterkeks Karamell**. Die offiziellen Bilder liegen fertig bereit (`vast-rice-pudding-NEU-*.jpg`). Sie würden per `productCreateMedia` angehängt und der jeweiligen Sorte zugeordnet. Quelle: https://vastsports.at/products/vast-rice-pudding

Die Hintergründe entsprechen dem Hausstil: dunkler Verlauf mit hellem Schein hinter dem Produkt. Alle Bilder sind 1200×1200 px groß und als JPG mit Qualität 92 gespeichert, zwischen 100 und 190 KB.

## Quellen
- VAST Sports, offizieller Shop: vastsports.at (Produktbilder von cdn.shopify.com)
- Yava Labs, offizielle Website: yava-labs.com (PNG mit Transparenz)
- Für alle anderen geänderten Bilder: das vorhandene Shop-Bild, neu freigestellt mit BiRefNet, lokal gerechnet
- Nicht erreichbar:
  - Die Hersteller-Websites von Sinob, Gods Rage, BioTech USA, Weider und Lenny & Larry's sind durch Bot-Schutz gesperrt (HTTP 429). Ich habe den Schutz nicht umgangen.
  - Die Bilder von shop-apotheke.com liegen auf einem gesperrten Server.
  - Gymbeam und Decathlon antworten mit HTTP 403.

## Unsicher / Platzhalter
- **Nicht hochgeladen.** Das Hochladen wurde in dieser Sitzung abgelehnt. Tim muss es freigeben, dann dauert der Rest etwa 10 Minuten. Bis dahin zeigt der Shop die alten Bilder.
- **Scitec Hot Blood Infinity:** Das Bild zeigt die Sorte **Kiwi-Erdbeere**, die Variante im Shop heißt aber „350g / Pfirsich Mango“. Ein offizielles Bild der Sorte Pfirsich-Mango habe ich nicht bekommen, weil Decathlon gesperrt ist. Bitte prüfen, welche Sorte im Laden steht.
- **Weider Magnesium Complex:** Die Deckelecke fehlt schon im Originalbild. Die Neufreistellung macht die Kanten sauber, die Ecke bleibt aber schräg.
- Die neu freigestellten GN-, Sinob-, HBN- und Saw-Palmetto-Bilder stammen weiter aus den alten 600-px-Vorlagen. Sie sind jetzt sauber, aber nicht schärfer. Schärfer werden sie erst mit Herstellerbildern, und die Hersteller-Websites sind hier gesperrt.
- **Alt-Texte:** Kein Alt-Text ist leer. Sie nennen aber nur den Produktnamen und nicht die Sorte. Das ist kein Fehler, für SEO aber verbesserbar.

### Offen – brauche Foto von Mario
| Produkt | Medien-ID | Problem |
|---|---|---|
| Body Attack Iso Whey Drink | 73444746658122 | nur Text-Kachel, kein Produktfoto |
| Handtuch | 73444746494282 | nur Text-Kachel, kein Produktfoto |
| Posingslip | 73444746461514 | nur Text-Kachel, kein Produktfoto |
| Chiba Wristguard Protect (2 Bilder) | 73434334691658, 73434334724426 | sehr unscharf und matschig |
| Sinob Sahneprotein | 73434518683978 | unscharf, hochskaliert |
| Classic Creatin, Classic EAA, Classic L-Glutamin | 73434432307530, 73434369327434, 73434368573770 | weiche Kundenfotos; für die Produktseite reichen sie, schärfer wäre besser |
| Athletencoaching Online | 73434476872010 | Athletenfoto in niedriger Auflösung |
| YamBam Nuts (2 Bilder) | 73434421100874, 73434421133642 | flache Etiketten-Druckdateien mit magentafarbenen Passermarken statt eines Fotos der Packung |
| Lenny & Larry's Complete Cookie | – | 10 Sorten haben kein eigenes Bild |

Kleinigkeiten, die ich bewusst gelassen habe:
- Sinob Cluster Creatin und Sinob EAA+: Das Produkt sitzt leicht aus der Mitte, mit einer leichten runden Vignette.
- Big Zone Heart+: Die rosa Splitter über der Nährwerttabelle gehören wohl zum Etikett-Design.

## Für Kollegen
- **Chef / Tim:** Zum Hochladen brauche ich die Freigabe für `stagedUploadsCreate` oder einen anderen Upload-Weg, z. B. `upload_file`. Danach gilt:
  - Je Zeile in `bilder/bildcheck-neu/zuordnung.json` ein `fileUpdate(files:[{id:"gid://shopify/MediaImage/<ID>", originalSource:<URL>}])`
  - Für die 4 neuen Rice-Pudding-Sorten `productCreateMedia` plus die Zuordnung zur Variante
  - Alte Medien werden nicht gelöscht, weil die ID gleich bleibt.
- **recherche / Nährwerte:** Die offiziellen VAST-Seiten (vastsports.at) sind erreichbar und haben auch Nährwert-Angaben für AWhey, AWhey Coffee und Rice Pudding.
- Die Skripte (Prüfung, Freistellung, Reparatur) liegen nur im Scratchpad der Sitzung. Bei Bedarf übertrage ich sie ins Repo.
