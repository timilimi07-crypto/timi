# 03 – Design „Spielerisch“: Die Tafel wächst
Stand: 2026-12-21 · von: Webdesigner (Variante spielerisch) · Design-Wettbewerb, einer von 3

## Ergebnis

### Drei Ideen
1. **Sicher – „Buffet-Baukasten“:** ein klassischer Catering-Konfigurator mit Anlass, Gästezahl und Gerichten als Kacheln. Daraus entsteht eine Anfrage. Nützlich, aber ohne Bild bleibt es ein Formular.
2. **Mutig – „Die Tafel wächst“:** Der Hero zeigt einen Holztisch von oben, mit einem einzigen Mokka (Milchschaum als Blatt). Beim Scrollen fährt die Kamera zurück, Gedeck um Gedeck ploppt auf, in der Mitte landen die Schüsseln, bis eine ganze Festtafel dasteht. Der Zähler springt von „1 Gedeck“ auf „12 Gedecke“. Die Geschichte heißt: vom Kaffee für Sie über den Mittagstisch bis zur Tafel für Ihr Fest.
3. **Verrückt – „Rühr mal um“:** Die ganze Seite ist eine riesige Tasse. Mit dem Finger rührt man den Schaum, und aus dem Strudel tauchen Abschnitte auf. Das ist witzig, auf dem Handy aber schwer zu bedienen (es kollidiert mit dem Scrollen) und erzählt nichts über Catering.

### Gewählt: Idee 2 als Signature, Idee 1 als zweiter Höhepunkt, Idee 3 als Detail
**Begründung:** Café Mokka braucht laut Recherche keine Gäste für den Mittag, die Bude ist voll. Es braucht **Events und Catering, die ohne Telefon in der Mittagszeit hereinkommen**. Der Hero inszeniert genau diesen Sprung, vom einzelnen Mokka zur Festtafel. Der Planer nimmt das Bild auf: Hier deckt der Besucher **seine eigene** Tafel. Das Spiel *ist* also das Verkaufsargument. Am Ende steht ein ausgefüllter Anfragezettel statt eines Anrufs. Das Umrühren aus Idee 3 lebt als kleines Detail in der Hero-Tasse weiter.
Nicht wiederholt: Pastow hatte Frühstücks-Physik, Wellenlinien und Kamerafahrt. Hier gibt es keine Physik-Engine und keinen Fall-Effekt, sondern eine scroll-gekoppelte Kamera in der Draufsicht und einen Konfigurator mit Flug-Animation. Andere Prototypen im Repo (Diyar, To Steki) nutzen andere Schriften; Bricolage Grotesque und Kalam kommen bisher nicht vor.

### Identität – VORSCHLAG (Logo, Farben und Fotos des Cafés sind unbekannt)
Bitte nicht als „ihr Branding“ verkaufen. Sobald Tim die alte Seite gesehen hat, werden die Farben angepasst.

| Token | Wert | Herkunft / Einsatz |
|---|---|---|
| `--crema` | `#F4EBDD` | Milchschaum, Grundfläche |
| `--hafer` | `#FBF6EE` | Karten, helle Buttons |
| `--schaum` | `#E6C79C` | Hover, Riesen-Wortmarke im Fuß |
| `--mokka` | `#2A1812` | Text, Konturen, dunkler Planer-Abschnitt |
| `--bohne` | `#5A3422` | Stühle, Nebentext |
| `--holz` / `--holz2` | `#B9875A` / `#A9774B` | Tischplatte |
| `--salbei` | `#5F7A45` (hell `#C9D6B0`) | „pflanzlich“: Tischläufer, Haken, Erfolgsmeldung |
| `--tomate` | `#E2553A` | Hauptaktion, handschriftliche Betonung |
| `--sonne` | `#F3B634` | Terrasse, Zähler, Besuch-Abschnitt |

- **Schriften (lokal unter `material/prototyp-spielerisch/fonts/`, kein Google-Server):**
  - *Bricolage Grotesque* (variabel: Gewicht 200–800, Breite 75–100 %) für alles, Überschriften in 800 mit enger Laufweite.
  - *Kalam* 400/700 als Handschrift, für das letzte Wort jeder Überschrift, für Notizen und den Anfragezettel. Wirkt wie die Kreide- oder Bonschrift im Café.
- **Wortmarke:** „Café Mokka“ in Bricolage 800, schmal (80 %), mit dem Zusatz „Bistro · Events · Catering“. Das ist ein Platzhalter.
- **Motiv:** alles in der **Draufsicht**, wie ein Foto von oben auf den Tisch. Teller, Schüsseln und Tassen sind eigene flache SVG-Illustrationen, keine fremden Fotos. Harte versetzte Schatten (`0 5–6px 0 Mokka`) wirken wie ausgeschnittene Pappe.

### Abschnitte und Effekte
| # | Abschnitt | Inhalt (nur belegte Fakten) | Effekt |
|---|---|---|---|
| 0 | Kopfzeile (fixiert, Pille) | Wortmarke, Wochenkarte · Catering & Events · Das Café · Besuch, **Live-Status** („Geschlossen · öffnet morgen 11:30 Uhr“), Button „Tafel planen“ | Status-Punkt pulsiert, wenn geöffnet. Unter 1100 px fällt der Status weg, unter 900 px die Navigation |
| 1 | **Hero „Die Tafel wächst“** (Sticky, 320vh, Handy 230vh) | h1 als echtes HTML: „Café Mokka – pflanzliches Mittagscafé, Events & Catering im Beginenhof, Rostock-Südstadt“. Drei Sätze: „Ein Mokka. Für *Sie.*“ → „Mittagstisch, jede Woche *neu.*“ → „Und eine Tafel für Ihr *Fest.*“ Am Ende Satz + Buttons „Tafel planen“ und „Wochenkarte“ | **Signature.** Die Kamera (eine `transform`-Matrix auf der Tischwelt, logarithmisch interpoliert) startet groß auf der Tasse und zoomt auf die ganze Tafel. Stühle gleiten herein, 11 Teller ploppen nach Abstand zur Tasse auf (Back-Easing mit Drehung), dann fallen 6 Schüsseln in den Läufer. Der Zähler zählt die Gedecke mit. Das Wort „Tafel“ wird mit dem Scroll **breiter** (variable Breitenachse 75 → 100 %). **Umrühren:** Mit der Maus kreist man auf der Tasse, mit dem Finger tippt man darauf. Der Schaum dreht sich mit Schwung, ein Strudel erscheint, und nach drei Umdrehungen kommt der Toast „Sie rühren gern. Wir kochen gern.“ Auf dem Handy steht die Tafel **senkrecht** (5 statt 6 Plätze pro Seite), weil das Hochformat dazu passt. |
| 2 | **Wochenkarte** (hell) | Lead: wöchentlich ein warmes Gericht, Sandwiches/Salate/Wraps, alles pflanzlich, Gemüse von einer Bäuerin aus der Umgebung. Tage Di–Sa als Teller, der heutige ist markiert. Je Tag ein Kartenblatt: Warm / Dazu / Süß / Tasse mit `[FEHLT]`-Feldern für Gericht und Preis. Daneben eine Notiz („pflegt Café Mokka später selbst“) und Pillen für Kaffee & Mokka, Kuchen, Crêpes, Waffeln, Terrasse | Die Teller kippen beim Hover, der gewählte dreht sich einmal um 360° und wird gelb. Das Kartenblatt klappt von oben herunter (rotateX). `role=tablist` |
| 3 | **Tafel-Planer** (dunkel, Mokka) | 5 Schritte: Anlass (6 Chips) · Wo (im Café / bei Ihnen) · Gäste (−/+, Regler 4–120) · Buffet (9 Gerichte, nur belegte) · Datum, Uhrzeit, Name, Kontakt, Wünsche, Einverständnis Datenschutz. Daneben eine **Live-Vorschau** von oben und der **Anfragezettel** | **Zweiter Höhepunkt.** Der Ort wechselt den Boden (Dielen „Café Mokka · Beginenhof“ / Wiese „Bei Ihnen · Catering“). Der Anlass setzt ein wackelndes Fähnchen und färbt die Tischdecken. Die Gästezahl baut Tische zu je 10 Plätzen; die Teller ploppen gestaffelt, über 60 Gäste erscheint „+ X weitere Gäste“, und die Zahl wird mit der Menge breiter. Ein angetipptes Gericht **fliegt im Bogen** von der Kachel auf den Buffettisch und landet gestaucht; nochmal tippen lässt es wegspringen. Der handschriftliche Zettel schreibt jede Änderung mit (die neue Zeile blinkt kurz tomatenrot). „Zettel abgeben“: fehlt etwas, wackelt der Zettel und sagt, was fehlt. Sonst reißt er ab, faltet sich und fliegt weg. Danach erscheint der Hinweis zum Demo-Modus und ein Button, der die Anfrage testweise per `mailto:` öffnet. **Es werden keine Daten an Dritte gesendet.** |
| 4 | **Das Café – Wohnzimmer für die Südstadt** | Genießen, austauschen, arbeiten, feiern; kleine Veranstaltungen auf Anfrage `[PRÜFEN: Kurse/Kulturabende]`. Kacheln: 70 m² Gastraum · 50 m² Sonnenterrasse · Di–Sa · 100 % pflanzlich. Großes Zitat „Seit der Eröffnung rennen mir die Leute die Bude ein.“ (Julia Wunderlich im Nordkurier, mit Link) | Die Sonne auf der Terrassen-Kachel dreht sich mit dem Scroll. Das Zitat **rennt herein**: Die Wörter kommen nacheinander von rechts, schräg und federnd, als würden die Leute die Bude einrennen. |
| 5 | **Besuch** (Sonnengelb) | Live-Status groß, Öffnungszeiten-Tabelle (heute markiert), Adresse, Buttons Anruf `tel:+491784080619` `[PRÜFEN]`, Mail, **Route** (Google-Maps-Link), Instagram `[FEHLT]`. Gezeichnete Lageskizze (ausdrücklich keine echte Karte, kein Google-Embed) | Gestaffeltes Einblenden |
| 6 | Fuß | Riesen-Wortmarke „Mokka“, Adresse, Impressum/Datenschutz `[FEHLT: Texte übernehmen]`, Hinweis „Prototyp / Design-Vorschlag“ | Die Wortmarke wird beim Hover breit (Breitenachse 75 → 100 %) |
| – | Handy-Leiste unten (fixiert) | Anrufen · Route · Karte · **Tafel planen** | – |

### Bewegungssprache
- **„Plopp“:** Alles, was auf einen Tisch kommt (Teller, Schüsseln, Plätze, Chips, Buttons), federt mit `cubic-bezier(.34,1.56,.64,1)` über das Ziel hinaus. Dinge, die landen, stauchen sich kurz (scale 1.3/.6 → .9/1.15 → 1).
- **Breite als Ausdruck:** Die variable Breitenachse von Bricolage reagiert auf Menge („Tafel“ im Hero, Gästezahl, Fuß-Wortmarke). Mehr Gäste ergeben breitere Schrift.
- **Handschrift = Mensch:** Jede Überschrift endet mit einem Kalam-Wort in Tomate, leicht gedreht. Der Zettel ist komplett handschriftlich.
- **Überschriften** steigen zeilenweise aus einer Maske, Texte und Karten blenden gestaffelt ein (IntersectionObserver, erst bei Sichtbarkeit).
- **Cursor (nur Maus):** eine Kaffeebohne, die sich in Bewegungsrichtung dreht und über Klickbarem größer wird. Haupt-Buttons sind leicht magnetisch.
- **Das zweite Hinsehen:** Der Milchschaum ist ein **Blatt** (pflanzlich), keine Herz-Latte-Art. Das erste Gedeck im Hero ist die Tasse, und auf der Tafel liegt sie noch immer an ihrem Platz. Nach drei Umdrehungen beim Umrühren kommt der Toast. Das Zitat „rennt“ wörtlich herein.

### Handy-Regeln (390 px)
- Hero: Die Tafel steht senkrecht, 5 Plätze pro Seite, 230vh statt 320vh. Die Tasse startet auf 1,7-fache Größe. Der Satz über den Buttons fällt am Ende weg (nur Buttons), der Zähler steht unten rechts.
- Umrühren auf dem Handy nur per **Antippen** (Schwung-Impuls), kein Ziehen. So bleibt das Scrollen auf der Tasse frei (`touch-action: pan-y`).
- Planer: Die Vorschau **klebt oben** (sticky unter der Kopfzeile, 16:10), darunter laufen die Schritte. Der Zettel und „Zettel abgeben“ kommen nach dem Formular. Gerichte zweispaltig, Felder einspaltig, alle Ziele mindestens 48 px hoch.
- Keine Überbreite: `scrollWidth` = 390 bzw. 1440 geprüft. Der Abschnitt mit dem Zitat und der Planer haben `overflow-x: clip`.
- Nur `transform`/`opacity` animiert. Die Hero-Schleife läuft nur, solange der Hero sichtbar ist. Keine Bibliotheken, keine Bilder: Die Seite besteht aus einer HTML-Datei plus etwa 230 KB Schriften.
- **`prefers-reduced-motion`:** Der Hero ist 100vh hoch und steht direkt im Endbild (ganze Tafel, „Und eine Tafel für Ihr Fest.“, Buttons sichtbar). Kein Sticky, kein Umrühren, keine Flüge, keine Reveals; Gerichte erscheinen sofort auf dem Buffet (Screenshot `handy-0-ruhig-hero.png`).

### Bildbedarf
- Der Prototyp braucht **keine Fotos**, alles ist illustriert. Für die echte Seite:
  - 1 Foto Gastraum und 1 Foto Terrasse (Abschnitt 4, als Kachel-Hintergrund oder neben dem Zitat),
  - 3–6 Fotos echter Gerichte von oben (dann können Teller-Illustrationen im Hero optional durch Fotos ersetzt werden, Draufsicht, ≤ 600 px, WebP),
  - optional ein Foto der Inhaberin (mit Einverständnis).
- Logo als SVG, falls vorhanden. Es ersetzt die Wortmarke.

### Prototyp und Screenshots
- Prototyp: `/home/user/timi/kunden/cafe-mokka/material/prototyp-spielerisch/index.html` (eine Datei, Schriften in `fonts/`, Netlify-fähig).
- Screenshots in `/home/user/timi/kunden/cafe-mokka/material/prototyp-spielerisch/screenshots/`:
  - Hero in drei Scroll-Positionen: `desktop-1-hero-mokka.png`, `desktop-2-hero-mittag.png`, `desktop-3-hero-tafel.png` · `handy-1-hero-mokka.png`, `handy-2-hero-mittag.png`, `handy-3-hero-tafel.png`
  - Planer (Geburtstag, Catering, 34 Gäste, 4 Gerichte): `desktop-4-tafel-planer.png`, `desktop-5-anfrage-zettel.png`, `handy-4-tafel-planer.png`, `handy-5-anfrage-zettel.png`
  - Weitere: `*-6-woche.png`, `*-7-wohnzimmer.png`, `*-8-besuch.png`, ruhige Variante `handy-0-ruhig-hero.png`

## Quellen
- `00-briefing.md` inkl. Nachtrag (pflanzlich statt vegan, Upgrade-Pitch), `01-recherche.md` (Angebot, Zeiten, Kontakt, Fläche, Nordkurier-Zitat).
- Zitat: Nordkurier, „Neues Café für 15.000 Einwohner: ‚Seit der Eröffnung rennen mir die Leute die Bude ein‘“ (laut Recherche wörtlich belegt).
- Tims Skills `tims-effekte` und `tims-webseiten-stil`. Schriften über npm (@fontsource-variable/bricolage-grotesque 5.3.2, @fontsource/kalam 5.3.1, beide SIL OFL).

## Unsicher / Platzhalter
- **Farben und Schriften sind ein Vorschlag.** Die alte Seite cafe-mokka-hro.de war in dieser Sitzung gesperrt, die echten Farben sind unbekannt.
- Öffnungszeiten laut Website: Di–Fr 11:30–17:30, Sa 12:30–17:30 `[PRÜFEN]`. Ob es samstags Mittagstisch gibt, ist unklar; auf der Samstagskarte ist das als `[PRÜFEN]` markiert.
- Telefon 0178 4080619 `[PRÜFEN]`. Instagram `[FEHLT]`. Impressum/Datenschutz `[FEHLT]`.
- Wochenkarte: alle Gerichte und Preise `[FEHLT]`. Es gibt keinen Pauschalpreis im Planer; der Zettel sagt „persönliches Angebot“, ein Preisrahmen ist `[FEHLT]`.
- „Grillgemüse“ im Buffet stammt nur aus einem Suchauszug („veganes Buffet und Grillgemüse“) und muss von der Inhaberin bestätigt werden.
- Anlässe, Gästespanne (4–120) und Tische zu je 10 Plätzen sind **Annahmen für die Demo** und keine Kapazitätsangabe des Cafés. Die 12 Gedecke im Hero sind Illustration und keine Platzzahl.
- Die Kachel „100 % pflanzlich“ stützt sich auf „rein pflanzlich“ aus der Recherche.

## Für Kollegen
- **Webentwickler:** Den Prototyp direkt als Basis nehmen, er braucht keine Bibliotheken.
  - Hero-Logik steht in `baueWelt()` (Geometrie, dreht sich im Hochformat) und `heroRender()` (Kamera, Schwellen der Phasen in `data-von/-bis`).
  - Gerichte und Anlässe sind als Datenobjekte `GERICHTE`/`ANLAESSE` angelegt, leicht zu ergänzen.
  - Das Formular hat noch kein Ziel. Beim Bau Netlify Forms (bleibt bei Netlify, mit Datenschutzhinweis) oder Mail an kontakt.cafemokka@mail.de anbinden, keinen Fremd-Formulardienst ohne AV-Vertrag. Den Zettel-Text aus `mailText()` als Mail-Inhalt verwenden.
  - Die Wochenkarte sollte später aus einer JSON-Datei oder einem Netlify-CMS-Feld kommen (Argument „pflegt sie selbst“).
- **Texter:** Das Muster „letztes Wort handschriftlich“ bitte beibehalten. Im Text „pflanzlich“ statt „vegan“. Der Hero-Dreischritt (Mokka → Mittagstisch → Tafel) trägt das Konzept.
- **Vertrieb/Angebot:** Beim Pitch den Planer auf dem Handy vorführen: Gericht antippen, es fliegt auf das Buffet, dann „Zettel abgeben“. Das ist das Argument „Anfragen ohne Telefon in der Mittagszeit“ zum Anfassen.
- **Chef:** Ich habe `brauche-vom-kunden.md` um drei Punkte ergänzt (Buffet-Bausteine, Anlässe/Gästespanne, Ziel-Mailadresse).
