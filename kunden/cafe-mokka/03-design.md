# 03 – Design-Variante HANDGEMACHT: Café Mokka
Stand: 2026-12-21 · von: Webdesigner (Design-Wettbewerb, Richtung „handgemacht/Illustration“)

## Ergebnis

### Die drei Ideen
| | Idee | Kurz |
|---|---|---|
| Sicher | **„Kreidetafel, die sich selbst schreibt“** | Der Hero ist eine Kreidetafel, auf der die Wochenkarte mit Kreidestaub von Hand erscheint. Schön, aber ein Standardeffekt, und er trägt nur einen Abschnitt. Am Handy wirkt dunkle Tafel schnell schwer. |
| **Mutig (gewählt)** | **„Ein Strich vom Feld bis zum Teller“** | Die ganze Seite ist ein Skizzenbuch, durch das **eine einzige Tintenlinie** läuft. Der Scroll führt eine Füllfeder: Die Linie beginnt als Unterstrich unter „gekocht.“, wächst zu einem Kräuterzweig, läuft am Rand weiter, wird zur Möhre der Bäuerin, zur dampfenden Schüssel der Wochenkarte, zur Kaffeetasse, zur Terrassensonne, zur Wimpelkette (Events), zum Picknickkorb (Catering), zur Ortsmarke und endet im Footer als Herz. Jede fertige Zeichnung wird von einem Aquarell-Klecks eingefärbt. |
| Verrückt | **„Die Papiertischdecke“** | Der Hero ist eine Papiertischdecke, auf der Gäste mit dem Finger kritzeln dürfen; die Kritzeleien bleiben (lokal) gespeichert und der Wochenkarten-Zettel liegt obendrauf. Lustig, aber ohne Inhalt, eher Spielerei als Verkauf, und eine leere Tischdecke beim ersten Besuch wirkt traurig. |

**Warum „Mutig“:** Das Café kocht pflanzlich, mit Gemüse von einer Bäuerin aus der Umgebung, alles selbst gemacht. Eine durchgehende, von Hand gezogene Linie erzählt genau das: *ein Weg, eine Hand, vom Feld bis auf den Teller*. Die Linie ist kein Deko-Effekt, sie **führt durch das Angebot** (Mittagstisch → Café → Terrasse → Events → Catering → Anfahrt) und verbindet die Abschnitte wie Seiten eines Notizbuchs. Sie braucht keine Fotos (wir haben keine) und bleibt stark, wenn später echte Bilder dazukommen. Für ein warmes Nachbarschaftscafé ist das verspielt genug, ohne albern zu sein. Keinen Hero-Effekt aus früheren Projekten wiederholt (Pastow: Wellenlinien/Kamerafahrt/Physik-Frühstück; Mokka-Konkurrenzvarianten: Editorial mit Latte-Art, spielerisch mit Buffet-Baukasten).

### Signature-Effekt – so funktioniert er (im Prototyp gebaut)
- Jede Illustration steht als eigenes, kleines SVG im HTML (`<svg data-ill>` mit einem Pfad `.ink`). Ohne JS sind das ganz normale Strichzeichnungen.
- Mit JS tastet das Skript alle Illustrationen ab (getPointAtLength), rechnet sie in Seitenkoordinaten um und verbindet sie mit weichen Catmull-Rom-Kurven über die **Ränder der Seite** (Desktop: linke/rechte Spur, Übergang oben im Abschnittsabstand; Handy: immer rechte Spur), damit die Linie nie quer durch Fließtext läuft. Karten und Zettel liegen *über* der Linie (die Linie läuft „unter dem Papier durch“).
- Leichtes Handzittern: Die fertigen Punkte werden quer zur Linie um ±1,3 px mit zwei Sinuswellen versetzt, so wirkt jede Gerade gezeichnet.
- Scroll-Kopplung: Gezeichnet ist alles, was oberhalb von 62 % der Bildschirmhöhe liegt (monoton über die y-Werte, damit Schleifen sauber gezeichnet werden). Kurz vor Seitenende wächst die Schwelle, ganz unten ist alles gezeichnet. Die Linie folgt mit Nachlauf (lerp 0,12), so „fließt“ die Tinte.
- Eine kleine **Füllfeder** sitzt immer an der Linienspitze (nur `transform`), am Ende verschwindet sie.
- **Aquarell**: Hinter jeder Zeichnung liegen 1–2 Farbkleckse (SVG-Filter feTurbulence + Displacement + Blur, `mix-blend-mode: multiply`). Sobald die Linie eine Zeichnung fertig hat, blühen sie auf (`opacity` + `scale`, 1,4–1,8 s).
- Beim Laden zeichnet sich der Hero in 2,4 s selbst (Unterstrich → Kräuterzweig).
- Neuberechnung bei Resize und Höhenänderung (ResizeObserver).

### Design-Tokens (VORSCHLAG – kein Branding des Cafés, Logo/Farben fehlen)
| Token | Hex | Einsatz |
|---|---|---|
| `--papier` | `#F6EFE2` | Notizbuchpapier, Hintergrund mit Punktraster (24 px) + feines Papierkorn |
| `--karton` | `#EFE4D0` | Karteikarten (Café-Kacheln) |
| `--weiss` | `#FFFCF6` | Zettel: Wochenkarte, Anfragezettel, Zitat |
| `--tinte` | `#33241B` | Mokka-Tinte: Text, Linie, Buttons |
| `--tinte-2` | `#6B5646` | Sekundärtext |
| `--bete` | `#A8365A` | Rote Bete: Akzent, „gekocht.“, Kringel, Links-Unterstriche |
| `--salbei` | `#7E9A6A` | Kräuter: Tage, Haken, „geöffnet“ |
| `--kuerbis` | `#E0843A` | Möhre/Kürbis: Aquarell |
| `--senf` | `#E9B949` | Sonne, Klebeband, Demo-Hinweis |

**Schriften (lokal, `material/prototyp-handgemacht/fonts/`, OFL):**
- **Fraunces** (variabel, Achsen SOFT/WONK/opsz) für Überschriften. Gerade = ruhig, kursiv mit WONK = verspielt, weiche Serifen passen zum Gezeichneten.
- **Nanum Pen Script** (Handschrift, latin-Subset) für Notizen, Wochenkarten-Einträge, Etiketten, Status.
- **Bricolage Grotesque** (variabel) für Fließtext, Formulare, Buttons.
- Größen: h1 `clamp(54px, 9vw, 138px)` (Handy bis 15,5vw), h2 `clamp(44px, 6.4vw, 96px)`, Footer-Wortmarke `clamp(90px, 22vw, 330px)`, Fließtext 17 px.
- Handgezeichnete Kanten über `border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px`.

### Abschnitte und Effekte (Startseite)
| # | Abschnitt | Inhalt (nur belegt) | Effekt (max. 2) |
|---|---|---|---|
| 0 | Kopf (sticky) | Wortmarke „Café Mokka“ + „Bistro · Events · Catering“ (Handschrift), Menü, **Live-Status** (Europe/Berlin), Anrufen | Links mit gekritzeltem Unterstrich bei Hover |
| 1 | Hero | Kicker „Beginenhof · Südstadt Rostock“, H1 „Pflanzlich *gekocht.*“, Satz zu Mittagstisch/Kuchen/Crêpes/Waffeln/Events/Catering, Buttons „Zur Wochenkarte“ + „Event oder Catering anfragen“ | **Linie startet** als Unterstrich unter „gekocht.“ → Kräuterzweig zeichnet sich beim Laden, Salbei-Aquarell |
| 2 | Vom Feld nebenan | Gemüse/Kräuter von einer Bäuerin aus der Umgebung, Mittagessen wechselt wöchentlich, Handschrift-Satz (Textvorschlag) | Linie → **Möhre**, Kürbis-Aquarell |
| 3 | Wochenkarte | Notizzettel mit Klebeband, **KW automatisch**, 3 Zeilen: warm (Gericht `[FEHLT]`), dazu (Sandwiches, Salate oder Wraps), süß (Kuchen, Crêpes & Waffeln); Preise `[FEHLT]`; „Tisch reservieren“-Telefonlink; Hinweis zur Pflege | Einträge **schreiben sich** zeilenweise (clip-path, 650 ms versetzt) · Linie → **dampfende Schüssel** |
| 4 | Café | Kaffee & Mokka, hausgemachter Kuchen, Crêpes, Waffeln als Karteikarten (Preise `[FEHLT]`), Polaroid-Platzhalter `[FEHLT: Foto]` | Linie → **Tasse**; Karten kippen bei Hover |
| 5 | Wohnzimmer fürs Viertel | „Genießen · Austauschen · Arbeiten · Feiern“ (von der Website), 70 m² Gastraum, 50 m² Sonnenterrasse, belegtes Nordkurier-Zitat | Wörter werden nacheinander **eingekringelt** · Linie → **Sonne** |
| 6 | Events & Catering | Zwei Spalten mit belegten Angaben (Events auf Anfrage; Catering mit individueller Auswahl, z. B. Buffet/Grillgemüse), offene Punkte `[FEHLT]/[PRÜFEN]` | Linie → **Wimpelkette**, dann **Picknickkorb** |
| 6b | **Anfragezettel** (Formular) | Event/Catering (gekritzelte Häkchen), Datum, Personen, Ort (nur bei Catering), Wünsche, Name, Telefon/Mail, Einwilligung | **Demo-Modus**: nichts wird gesendet; nach „Zettel abgeben“ erscheint ein „Danke!“-Stempel plus Button, der die Anfrage als vorausgefüllte Mail an kontakt.cafemokka@mail.de öffnet (keine Daten an Dritte) |
| 7 | Besuch | Live-Text („Gerade geschlossen. Wieder da: morgen ab 11:30 Uhr“), Öffnungszeiten-Tabelle, **heutiger Tag wird eingekringelt**, Adresse, Telefon, Mail, Instagram `[FEHLT]`, Route (Google-Maps-Link), Anrufen | Linie → **Ortsmarke** |
| 8 | Footer | „bis bald im Beginenhof“, Riesen-Wortmarke „Mok*ka*“, Impressum/Datenschutz `[Gerüst]`, Hinweis „Entwurf“ | Linie endet als **Herz** mit Schwung |
| – | Daumenleiste (Handy) | Anrufen · Route · **Anfragen** | fest unten, 52 px hoch |

### Bewegungssprache (alles aus einem Guss: „mit der Hand gemacht“)
- **Strich statt Fade:** Wo etwas erscheint, wird es gezeichnet (Linie, Kringel, Häkchen, Unterstriche) oder geschrieben (Wochenkarte). Kaum klassisches Einblenden.
- **Buttons „kochen“** bei Hover: der handgezeichnete Rand wechselt 8× pro Sekunde leicht seine Form (Boiling-Line wie im Zeichentrick), dazu −1,2° Neigung.
- **Papier-Physik:** Zettel und Karten liegen leicht schief (−0,6° bis 3°), Klebeband, Kaffeering auf der Wochenkarte, Lochrand am Anfragezettel.
- **Easing:** Zeichnen `cubic-bezier(.6,0,.3,1)`, Aufblühen `cubic-bezier(.2,.8,.2,1)`, Hover federnd `cubic-bezier(.3,1.5,.5,1)`.
- **Zweites Hinsehen:** KW-Nummer ist echt; der heutige Wochentag ist eingekringelt; „frische Kräuter ↘“ zeigt auf den Zweig; der Kaffeering; die Feder verschwindet erst, wenn das Herz fertig ist; die Wortmarke „Mok*ka*“ in Rote Bete.

### Handy-Regeln
- Illustrationen 230 px, rechtsbündig am Abschnittsende; die Linie läuft immer an der **rechten Kante** (10 px Spur), nie durch Text.
- 160 statt 260 Abtastpunkte pro Zeichnung, Linienstärke 2 px, Feder 28 px.
- Wochenkarte einspaltig, Tag über dem Eintrag. Formular einspaltig, Felder ≥ 48 px, Buttons ≥ 52 px.
- Daumenleiste unten (Anrufen, Route, Anfragen). Menüpunkte im Kopf ausgeblendet, Status bleibt.
- Geprüft: keine Überbreite (scrollWidth = 390 bzw. 1440), keine JS-Fehler.
- Nur `transform`/`opacity` für Feder und Aquarell; `stroke-dashoffset` nur auf **einem** Pfad. Aquarell-Filter ist statisch (wird nicht animiert).

### Ruhige Variante (`prefers-reduced-motion`)
Keine globale Linie, keine Feder: Alle Zeichnungen stehen fertig als einzelne Strichbilder mit Aquarell da, Kringel und Wochenkarte sind sofort sichtbar, kein Button-Kochen. Inhalt identisch. Screenshot: `screenshot-handy-ruhig.png`. Ohne JS: genauso, plus Formular als normales HTML.

### Pflege der Wochenkarte
Im HTML zwischen `HIER PFLEGEN` und `ENDE PFLEGEN` stehen nur drei `<li>`-Zeilen. Für die echte Seite empfehle ich: Netlify-Formular oder eine kleine JSON-Datei bzw. Google-Tabelle als Quelle, damit die Inhaberin montags am Handy nur Gericht + Preis einträgt. Die KW rechnet die Seite selbst aus.

### Bildbedarf
- Keine Pflicht-Fotos, die Seite lebt von Zeichnungen. Später schön: 1 Foto Kuchentresen (Polaroid-Platz im Café-Abschnitt), 1 Draufsicht „Gericht der Woche“ (optional in der Wochenkarte), 1 Terrassenfoto. Alle als WebP ≤ 1200 px, lazy.
- Optional: echte Skizzen/Kreidetafel der Inhaberin einscannen und als SVG nachzeichnen.

### Prototyp und Screenshots
- Prototyp: `material/prototyp-handgemacht/index.html` (eine Datei, ohne Build, keine externen Bibliotheken, Schriften lokal in `fonts/`). Testhilfe: `?sofort` lässt die Linie ohne Nachlauf springen (nur für Screenshots).
- Desktop (1440 × 900): `material/prototyp-handgemacht/screenshot-desktop-1-hero.png`, `-2-feld`, `-3-woche`, `-4-cafe`, `-5-wohnzimmer`, `-6-events`, `-7-anfrage`, `-8-besuch`, `-9-footer.png`
- Handy (390 × 844): `material/prototyp-handgemacht/screenshot-handy-1-hero.png` bis `-9-footer.png`
- Ruhige Variante: `material/prototyp-handgemacht/screenshot-handy-ruhig.png`
- Die Scroll-Reihe zeigt den Effekt: Anfang (Hero, Zweig gezeichnet) → Mitte (Schüssel/Sonne halb bzw. fertig mit Aquarell) → Ende (Herz fertig, Feder weg).

## Quellen
- `00-briefing.md` inkl. Nachtrag, `01-recherche.md` (alle Fakten: Adresse, Zeiten, Telefon, Mail, 70/50 m², Bäuerin, Angebot, Nordkurier-Zitat, „Genießen, Austauschen, Arbeiten, Feiern“).
- Skills `tims-effekte`, `tims-webseiten-stil`. Schriften: Fontsource-Pakete über npm (Fraunces, Nanum Pen Script, Bricolage Grotesque, SIL OFL).

## Unsicher / Platzhalter
- Gericht der Woche, alle Preise, Fotos, Instagram, Datenschutz-Link, Event-Konditionen, Catering-Mindestmenge: `[FEHLT]`.
- Telefon 0178 4080619 und Öffnungszeiten (laut alter Website) `[PRÜFEN]`; Feiertage/zwischen den Jahren `[FEHLT]`.
- Catering „Abholung oder Lieferung“ `[PRÜFEN]`.
- Textvorschläge (nicht belegt, nur Ton): „Pflanzlich gekocht.“, „Pflanzlich, regional und so lecker, dass niemand etwas vermisst.“, „Termine früh anfragen, die Nachfrage ist groß“ (abgeleitet aus Nordkurier: Vorbuchungen/Reservierungen) – von der Inhaberin freigeben lassen.
- Farben und Schriften sind ein Vorschlag; sobald Logo/Farben von cafe-mokka-hro.de vorliegen, tauschen wir die Tokens (die Linie und Zeichnungen bleiben).
- Das Nordkurier-Zitat ist wörtlich aus dem Suchauszug; Datum des Artikels nur „2026“.

## Für Kollegen
- **Webentwickler:** Alles steckt in einer Datei. Kernfunktion `bauen()` (Linie zusammensetzen), `zielY()`/`lenAtY()` (Scroll → Länge), `zeichnen()`. Neue Abschnitte bekommen einfach ein `<div class="ill-box">` mit `<svg data-ill viewBox=…><path class="ink" d=…/></svg>` – die Linie nimmt sie automatisch mit. Pfade sollten oben anfangen und unten enden und möglichst durchgehend sein (Unterpfade erzeugen Sprünge). Elemente mit `transform`-Einblendung nicht um Illustrationen legen (Messung wäre versetzt). Für Netlify das Formular auf Netlify Forms umstellen (`data-netlify="true"`) und Empfänger mit der Inhaberin klären.
- **Texter:** Handschrift-Sätze kurz halten (max. 8 Wörter pro Zeile wirken). „pflanzlich“ steht überall vor „vegan“; das Wort „vegan“ kommt im Prototyp gar nicht vor (Wunsch der Inhaberin) – bei SEO-Texten bewusst einmal in Meta/Fließtext ergänzen („pflanzlich, also komplett vegan“), weil Leute „veganes Catering Rostock“ suchen.
- **Chef:** Pitch-Satz für diese Variante: „Ihre Küche ist von Hand gemacht – Ihre Website auch.“

---
## Chef-Entscheidung (21.12.2026)
Gewählt: **HANDGEMACHT – „Ein Strich vom Feld bis zum Teller“**.
Warum: passt am ehrlichsten zu einer kleinen, pflanzlichen Küche einer Inhaberin; sofort verständlich (Pastow-Lehre: Hero darf nicht rätseln lassen); Wochenkarte leicht pflegbar; unterscheidet sich klar von To Steki (Retro-Neon) und Diyar (Plakat-Abriss).
Übernahme aus SPIELERISCH: im Anfrage-Zettel Anlass-Auswahl + Gästezahl-Regler (ohne Fantasie-Kapazitäten, Spanne als [PRÜFEN]).
Regel: sichtbar „pflanzlich“; „vegan“ nur dezent in Meta/SEO, falls die Inhaberin es bestätigt – bis dahin [PRÜFEN].
