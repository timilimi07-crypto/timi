# 03 – Design „Spielerisch“: Das fehlende Stück

## Ergebnis

### Drei Ideen
1. **Sicher: „Die gedeckte Tafel“.** Gerichte landen per Tippen auf einem Tischtuch und ergeben eine Festtafel. Passt zu Supra und zum WIRO-Zitat. Das hatten wir bei Mokka aber schon sehr ähnlich.
2. **Mutig: „Das fehlende Stück“ (gewählt).** Im Kogan-Logo ist das Viertel oben rechts ausgespart. Genau dieses Viertel reißt man im Hero aus dem Kchatschapuri Kogan, der Käse zieht Fäden, und auf dem Teller bleibt das echte Logo zurück. Das Stück gehört dem Gast und sitzt am Handy danach auf dem Knopf „Tisch reservieren“.
3. **Verrückt: „Die Teigwerkstatt“.** Die ganze Seite ist ein Klumpen Teig, den man knetet, faltet und füllt, bis ein Gericht entsteht. Witzig, aber die Speisekarte wäre erst nach Arbeit erreichbar.

**Warum Idee 2:** Sie steckt schon im Logo, gilt also nur für dieses Restaurant. Sie zeigt das Signaturgericht (Gorgonzola und Feigen sind belegt), erklärt georgisches Essen in einer Geste (abreißen, teilen) und führt zur Reservierung. Für das Haus mit Kronleuchtern und Samt bleibt sie festlich genug: große Flächen, ein Teller, keine Comicfiguren.

**Abgrenzung:** keine Wellen, Kamerafahrt, Lärmwörter, fallende Physik (Pastow), keine gezeichnete Linie und keine wachsende Tafel (Mokka), kein Plakat-Abriss (Diyar), kein Spieß zum Schneiden (To Steki). Neu sind der Käsezug und die Auflösung im Logo.

### Prototyp und Screenshots
- **Prototyp:** `material/prototyp-spielerisch/index.html`, läuft per Doppelklick. Dazu `speisekarte/`, `georgische-kueche/`, `kontakt/` als gebaute Skizzen, `impressum/` und `datenschutz/` als Platzhalter.
- **Screenshots:** `material/prototyp-spielerisch/screenshots/`, je `desktop-1440-…` und `handy-390-…`: `1-hero`, `2-kaesezug` (Mitte des Effekts), `3-gerissen`, `4-logo`, `5-wurf` bis `11-besuch`, `ganze-seite`, `unterseite-…`.
- **Quellen zum Weiterbauen:** `quelle/bau.py` erzeugt die HTML-Seiten (Texte dort ändern, nicht in den HTML-Dateien). `quelle/brote.py` rechnet alle Speisenbilder. Beides nicht mit ausliefern. Gesamtgröße ohne Screenshots unter 1 MB, keine Bibliothek, keine externen Requests.

### Design-Tokens
| Token | Wert | Einsatz |
|---|---|---|
| Logorot | `#FD0202` | nur im Logo, unverändert |
| Tuch | `#E00008` | Hero, Reservierung, Kopf. Etwas dunkler als das Logo, damit weißer Text rund 5:1 Kontrast hat |
| Tuch tief | `#BD0007` | rote Schrift auf Weiß, Leiste |
| Kirsch | `#5A0713` | Knöpfe, Wein-Abschnitt, Fuß |
| Nacht | `#36030B` | Fließtext und Überschriften |
| Indigo | `#1B2A6B` | nur Chinkali, nach den blauen georgischen Tischdecken |
| Butter | `#FFE08A` | aktive Auswahl, Fokus auf dunklen Flächen |
| Leinen / Weiß | `#F3F4F9` / `#FFFFFF` | Karte, Teller |

- **Schriften (lokal, OFL):** Caprasimo für Überschriften (weich und schwer wie Teig), Figtree für Text, Noto Serif Georgian 700 nur für georgische Wörter.
- **Größen:** h1 `clamp(3rem, 6.9vw, 8rem)`, h2 `clamp(2.6rem, 5.4vw, 5rem)`, Text 18 px. Alles linksbündig.
- **Form:** Sechseck für Teller, Logofeld und Tuchmuster. Knöpfe 14 px Radius, mindestens 46 px hoch.

### Signature-Effekt „Käsezug“
- **Bühne:** `.hero` 190svh (Handy 160svh) mit Sticky-Bühne. Teller ist SVG, das Logo ein `<img>`, darüber ein Canvas für Brot, Fäden und Stück.
- **Bilder:** `brot-rest.webp` und `brot-stueck.webp` teilen dieselbe Risskante und liegen deckungsgleich, Radius 500 von 1200 Einheiten.
- **Fäden:** 30 Stück entlang der L-förmigen Kante, je 10 Punkte (Verlet). Je länger der Zug, desto dünner die Mitte. Jeder Faden hat eine eigene Reißlänge, danach schnurren beide Enden zurück. Zeichenreihenfolge: Schatten, Kontur, Fläche, Glanz.
- **Drei Wege zum selben Ergebnis:** ziehen, scrollen, oder Knopf „Stück abreißen“ (auch per Tastatur). Wer früh loslässt, dem springt das Stück zurück.
- **Danach:** Brot verschwindet, das echte Logo erscheint, Text „Ein Stück fehlt, wie in unserem Logo. Es gehört Ihnen.“, Knopf „Neues Brot“.
- **Keine Scroll-Falle:** Die Greiffläche hat `touch-action: pan-y`. Per simulierter Touch-Geste geprüft: senkrecht scrollt die Seite, waagerecht reißt das Stück.

### Abschnitte der Startseite
| # | Abschnitt | Inhalt | Spiel |
|---|---|---|---|
| 1 | Hero | „Georgien zum Zugreifen.“, Küche, Ort, zwei Knöpfe | Käsezug |
| 2 | Kchatschapuri | 8 Sorten, Name und Füllung immer lesbar | Antippen wirft das Brot, es landet als andere Sorte |
| 3 | Chinkali | Fassen, anbeißen und schlürfen, Knoten liegen lassen | Teigtasche schwingt am Knoten, Biss, Knoten zählt mit |
| 4 | Supra und Wein | Festmahl, Tamada, drei Weine | Glas zum anderen ziehen, Wein schwappt; Sorte ändert die Farbe |
| 5 | Auszug der Karte | 6 Gerichte ohne Preise, Link zur Karte | keins, bewusst ruhig |
| 6 | Reservieren | Personen, Tag, Uhrzeit, Name | Brot teilt sich in so viele Stücke wie Gäste |
| 7 | Besuch | Adresse, Route, Telefon, Zeiten, Live-Status | keins |

Die Abschnitte 2 bis 4 spielen beim ersten Erscheinen einmal von selbst an. So sieht man den Effekt auch, wenn man nur scrollt.

### Bewegungssprache
Alles folgt der Hand: ziehen, werfen, halten, anstoßen, teilen. Bewegungen laufen über Federn mit leichtem Überschwingen. Es gibt keine Einblendungen beim Scrollen und keinen eigenen Cursor. Canvas-Schleifen ruhen außerhalb des Bildes.

### Unterseiten
Menülinks führen auf echte Seiten, nicht auf Scrollmarken. Nur „Tisch reservieren“ springt zum Formular der Startseite.
- **Gemeinsamer Rahmen:** Kopf, rotes Tuch mit großer Überschrift, ein Brot, das rechts angeschnitten ist, Fuß, Handy-Leiste. Kein zweiter Großeffekt.
- **/speisekarte/** (Megruli im Kopf): Gruppen im Wechsel Leinen und Weiß, Gericht, Zutaten, Kennzeichnung vegan. Später Preis rechts und Allergene. Idee: Filter „vegan“ und Merkliste „Auf unseren Tisch“ für die Anfrage.
- **/georgische-kueche/** (Adjaruli im Kopf): Wörterbuch mit georgischer Schrift. Später ausbauen zu Brot, Chinkali, Supra, Qvevri, je mit dem passenden Spiel der Startseite.
- **/kontakt/** (Imeruli im Kopf): Adresse, Route, Telefon, Zeiten, Live-Status. Später auch das Formular.

### Handy-Regeln
- Hero: Überschrift, Teller, Text und Knöpfe passen bei 390 × 844 und 360 × 640 auf einen Bildschirm.
- Brot und Chinkali bleiben oben stehen, während die Liste darunter scrollt. So sieht man beim Antippen, was passiert.
- Leiste unten: „Anrufen“ und „Tisch reservieren“ mit dem abgerissenen Stück. Sie verschwindet im Formular.
- Canvas im Hero höchstens 1,5-fache Auflösung.

### Ruhige Variante (`prefers-reduced-motion`)
Kein Sticky, kein automatisches Anspielen, kein Schwingen. Das Brot steht leicht geöffnet, die Knöpfe zeigen direkt das Ergebnis. Ohne JavaScript erscheinen ganzes Brot und alle Texte; das Formular braucht JavaScript, das Telefon nicht.

### Bildbedarf
Die Speisen sind selbst gerechnete Illustrationen, keine Fotos, und im Fuß so gekennzeichnet. Für die echte Seite: Kchatschapuri Kogan senkrecht von oben (dann Rest und Stück freistellen, der Effekt bleibt gleich), Chinkali von der Seite, dazu Gastraum und offene Küche für die Kontaktseite.

## Quellen
- `00-briefing.md`, `01-recherche.md` (Gerichte, Weine, Zeiten, Kulturfakten, Logo).
- Schriften über npm: `@fontsource/caprasimo`, `@fontsource-variable/figtree`, `@fontsource/noto-serif-georgian`.
- Skills `tims-webseiten-stil`, `tims-effekte`, `frontend-design`.
- Selbst geprüft: Screenshots, keine Überbreite bei 390, 768, 844 (quer) und 1440 px, keine Fehler in der Konsole, keine externen Requests, Bedienung per Enter-Taste.

## Unsicher / Platzhalter
- **Logo:** `img/logo-kogan.svg` ist aus dem PNG nachgezeichnet, weil das Original nur 370 px breit ist. Bei Originalgröße keine starken Abweichungen. Für die echte Seite Originalvektor anfordern.
- **Georgisch:** ხაჭაპური und ხინკალი stehen als gesichert in der Recherche. სუფრა, თამადა, ქვევრი sind dort Allgemeinwissen, გაუმარჯოს und ღვინო stammen von mir. Die Schrift stellt alle Wörter dar. Vor Livegang vom Restaurant lesen lassen.
- **Aussehen der Gerichte:** Füllungen, Schnittmuster und Feigen-Rosette sind gestaltet, nicht nach echten Tellern. Dass Kogans Megruli und Adjaruli der traditionellen Form entsprechen, ist nicht belegt; der Text sagt „traditionell“.
- **„Mit den Händen“** beschreibt Kchatschapuri und Chinkali, nicht alle Gerichte.
- [PRÜFEN] Öffnungszeiten, Telefon, Mail (alle nur Suchauszüge); Karte und Weine aktuell? Letzte wählbare Uhrzeit liegt 1,5 Stunden vor Schluss, das ist eine Annahme.
- [FEHLT] Preise, Allergene, Reservierungssystem, Impressum, Datenschutz.
- **Tempo:** Rechenzeit pro Bild rund 3 ms bei vierfach gebremster CPU. Die Testumgebung zeichnet ohne Grafikchip und kommt gebremst nur auf rund 7 Bilder pro Sekunde, ungebremst auf 47 bis 61. Auf einem echten Mittelklasse-Handy noch nicht getestet, das ist vor dem Pitch Pflicht.

## Für Kollegen
- **Chef:** Beim Zeigen dem Inhaber das Handy in die Hand geben und nur sagen: „Ziehen Sie mal.“ Das Logo am Ende ist der Moment.
- **Entwickler:** Größen des Tellers rechnet `mass()` in `spiel.js`, Ruhelage des Stücks steht in `ruhe`, Zähigkeit des Käses in `reiss` und `w0`. In der ausgelieferten Fassung Unterseiten als `/speisekarte/` statt `speisekarte/index.html` verlinken.
- **Texter:** Überschriften bleiben Aufforderungen zu einer Handlung. Das WIRO-Zitat ist nur sinngemäß verwendet, ohne Namen, weil der Wortlaut nicht bestätigt ist.
- **Tester:** Bitte iPhone Safari prüfen: Ziehen am Stück nahe am rechten Rand und die Sticky-Bereiche.
