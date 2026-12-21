# 03 – Design „Spielerisch“: To Steki
Stand: 2026-12-21 · von: Designer (Richtung spielerisch, Design-Wettbewerb)

## Ergebnis

### Drei Ideen
1. **Sicher: „Der Bon druckt mit“.** Die Speisekarte ist eine Kasse: Wer auf + tippt, sieht einen Bon Zeile für Zeile ausdrucken, mit Summe und dem Button „Bestellung telefonisch aufgeben“. Das ist nützlich und charmant, als Hero aber zu leise.
2. **Mutig: „Teller-Baukasten“.** Man zieht Gyros, Tsatsiki, Krautsalat und Pommes auf einen Teller, und die Seite erkennt, welcher Teller es ist (Teller 1 oder Teller 2, mit Preis). Das ist spielerisch, aber am Handy fummelig (Drag and Drop über vier Zutaten), und der Kern des Ladens (das Gyros) kommt nur als Zutat vor.
3. **Verrückt: „Schneid dir dein Gyros“ (gewählt).** Im Hero dreht sich ein gezeichneter Gyros-Spieß vor einem glühenden Grill. Wer mit Finger oder Maus von oben nach unten am Spieß entlangstreicht, schneidet Scheiben ab. Die Scheiben fliegen in eine Pita im Papier mit „to steki“-Aufdruck. Wischt man seitlich, dreht sich der Spieß mit Schwung. Nach 7 Scheiben kommen Tomate, Zwiebel und Tzatziki drauf, und eine Bon-Karte springt auf: „Fertig. Ihre Gyros Pita. 9,90 €“, darunter „Anrufen und abholen“ und „Liefern lassen“.

### Warum Idee 3
- **Der Effekt ist der Laden.** Alle Bewertungen loben das Gyros, und das Typische an einem Gyros-Imbiss ist der drehende Spieß mit dem Messer. Genau diese Bewegung macht der Besucher selbst. Man liest nicht „bestes Gyros“, man schneidet es.
- **Man will es auf dem Handy ausprobieren** und dem Kumpel zeigen. Das passt zur KTV und zu Studenten. Ein Imbiss verträgt so etwas, ein Steuerberater nicht.
- **Am Ende steht ein echter Bestellweg** (Anruf zur Abholung). Das Spiel führt direkt zum Pitch-Argument „Abholung ohne Plattform-Provision“.
- **Neu im Repo:** Pastow hatte fallendes Frühstück mit Physik, Wellenlinien und eine Panorama-Kamerafahrt. Hier gibt es keine Physik-Engine und kein Scroll-Storytelling. Es ist eine direkte Geste am Objekt, mit eigenem Canvas-Rendering (der Spieß wird pro Pixel auf einen Kegel projiziert).
- Idee 1 ist als Speisekarten-Abschnitt mit eingebaut, Idee 2 bleibt als mögliches Upgrade.

### Prototyp und Screenshots
- **Prototyp:** `material/prototyp-spielerisch/index.html` (eine Datei, ohne Bibliotheken, Schriften lokal in `fonts/`). Er läuft auch direkt per Doppelklick (file://).
- **Screenshots** (alle in `material/prototyp-spielerisch/`), je Desktop 1440 px und Handy 390 px:
  - `screenshot-{desktop|handy}-1-hero-vorfuehrung.png`: Hero nach dem Laden. Das „Geistermesser“ hat von selbst eine Scheibe abgeschnitten.
  - `screenshot-{desktop|handy}-2-hero-pita-fertig.png`: nach 7 Scheiben, mit Ergebnis-Karte und Bestellwegen.
  - `screenshot-{desktop|handy}-3-sticker.png`: Sticker-Bogen „Steki heißt Treffpunkt“.
  - `screenshot-{desktop|handy}-4-karte-bon.png`: Speisekarte mit gedrucktem Bon (4 Positionen).
  - `screenshot-{desktop|handy}-5-spiess-status.png`: Live-Status und Öffnungszeiten.
  - `screenshot-{desktop|handy}-6-footer.png`: Footer mit hüpfender Wortmarke.
  - `screenshot-handy-ruhige-variante.png`: Ansicht mit prefers-reduced-motion.
- Geprüft: keine Überbreite (scrollWidth = 1440 bzw. 390), keine JS-Fehler in der Konsole.

---

### Identität (VORSCHLAG, vom Inhaber freigeben lassen)
Es gibt kein Logo, keine Hausfarben und keine Fotos (siehe 01-recherche). Die Welt unten ist aus dem Imbiss abgeleitet: Oregano und Olive, Zitrone auf dem Teller, Glut am Grill, Pita und Butterbrotpapier. Sie ist bewusst **nicht Blau-Weiß mit Säulen**, wie es die Recherche empfiehlt. Kommt ein echtes Logo, werden die Farben daran angepasst.

| Token | Hex | Herkunft / Einsatz |
|---|---|---|
| `--oregano` | `#2E4620` | getrockneter Oregano · Hero, Status-Abschnitt, Hauptfläche |
| `--tinte` | `#1E2B14` | dunkle Olive · Text auf hellem Grund, Daumenleiste |
| `--zitrone` | `#F5D04A` | Zitronenspalte · Headlines auf Grün, Sticker-Abschnitt, Hover-Schnitt |
| `--glut` | `#E9531D` | Grill-Glut · Haupt-Buttons, Footer, i-Punkt der Wortmarke |
| `--pita` | `#F7E9C8` | Fladenbrot · Seitenhintergrund, Text auf Grün |
| `--papier` | `#FFFDF6` | Einwickelpapier · Bon, Ergebnis-Karte, Sticker |
| (nur Illustration) | `#4E2610 / #A05C28 / #DE984A / #CD8C6C` | Fleisch dunkel, mittel, Kruste, frischer Anschnitt |

**Schriften** (lokal, OFL, aus npm @fontsource):
- **Bricolage Grotesque** (variabel, Gewicht 200–800, Breite 75–100 %). Headlines 800 bei **75 % Breite**: schmal, fett, laut wie eine Imbiss-Leuchtreklame. Fließtext 400–600 bei 100 %. Dateien: `fonts/bricolage-grotesque-latin(-ext)-standard-normal.woff2`.
- **DM Mono** 400/500 **nur** für Bon, Preise und Uhrzeiten, also überall dort, wo etwas „gedruckt“ ist.
- Größen: Hero `clamp(60px,17vw,210px)` · h2 `clamp(54px,11vw,150px)` · Status-h2 `clamp(44px,8vw,110px)` · Fließtext 17–22 px · Footer-Wortmarke `clamp(96px,27vw,420px)`.

**Wortmarke (Vorschlag):** „to steki“ klein geschrieben in Bricolage 800/75 %. Der i-Punkt ist ein glühender Glut-Punkt (`.mark .i`, als HTML/CSS umgesetzt). Für Favicon und Druck als SVG nachbauen. Den Namen in Texten weiter „To Steki“ schreiben, wie auf den Plattformen.

**Motive, die sich durchziehen:** der **Schnitt** (Abschnittskanten schräg wie angeschnitten, die Headline setzt sich aus zwei versetzten Hälften zusammen, beim Hover fährt eine Zitronenfläche schräg durch den Button) und das **Papier** (Pita-Papier, Bon mit Zackenrand, Sticker).

### Abschnitte mit Effekt
| # | Abschnitt | Inhalt (echtes HTML) | Effekt |
|---|---|---|---|
| 0 | Kopfzeile | Wortmarke, „Speisekarte“, „Öffnungszeiten“, Pille „Anrufen“ (`tel:+4938151088900`) | keiner |
| 1 | **Hero: „Schneid dir dein Gyros.“** | Deko-Headline (aria-hidden). **h1:** „To Steki – das griechische Imbisslokal im Herzen der KTV von Rostock. Gyros Pita, Teller, Salate und Vegetarisches, seit Februar 2019 im Barnstorfer Weg 3.“ Buttons „Zum Abholen anrufen“ und „Speisekarte“. Zeile „City Winner Rostock bei den Uber Eats Awards 2026“ | **Signature-Spieß** (siehe unten). Die Headline-Zeilen werden beim Laden „zusammengeschnitten“: obere und untere Hälfte jeder Zeile kommen versetzt und schieben sich zusammen (je 0,9 s, gestaffelt 0,17 s). |
| 2 | Treffpunkt / Sticker-Bogen | h2 „Steki heißt Treffpunkt.“ + kurzer Text. Sticker: City Winner Rostock 2026 (Landessieger M-V), 4,8 ★ Uber Eats über 480 Bewertungen (Stand 2026), Finale Uber Eats Awards 2024, seit 2019 im Barnstorfer Weg 3, Terrasse · Mittagstisch · Kartenzahlung | Sticker lassen sich mit Finger oder Maus verschieben, sie kippen in Zugrichtung und heben sich mit Schatten ab. Kein Einblend-Effekt. |
| 3 | Speisekarte + Bon | h2 „Was darf’s sein?“, Stand-Hinweis zu den Preisen, 3 Gruppen mit 9 Gerichten aus 01-recherche (Uber-Eats/Wolt-Preise), Pita Veggie/Gigantes/Pita Knoblauch mit Preis `[FEHLT]` | Ein Tippen auf + lässt den Knopf hüpfen, und eine neue Bon-Zeile „druckt“ in 6 Schritten (steps). Der Bon summiert und hat × zum Entfernen. Am Desktop klebt der Bon (sticky). Am Handy zählt die Daumenleiste mit („Bon 4“). |
| 4 | Spieß-Status / Besuch | Live-Status (Europe/Berlin): „Der Spieß dreht sich. Jetzt geöffnet, bis 22:00 Uhr – noch X Std. Y Min.“ bzw. „Der Spieß steht still. Morgen ab 11:00 Uhr wieder da.“ Tabelle mit heute markiertem Tag, Hinweis auf widersprüchliche Zeiten, Adresse, Route, Telefon, E-Mail | Mini-Spieß-Icon dreht sich nur, wenn geöffnet ist, und wird grau, wenn zu ist. |
| 5 | Footer | Riesige Wortmarke „to steki“, Adresse, Impressum, Datenschutz, Hinweis „Illustrationen sind Platzhalter“ | Buchstaben hüpfen bei Hover oder Antippen einzeln (mit zufälliger Drehung). |
| – | Daumenleiste (nur Handy) | **Anrufen · Route · Bon** (64 px hoch, Anrufen in Glut) | Zähler am Bon |

### Signature-Effekt: Der Spieß zum Selberschneiden (Technik)
- **Rendering:** ein Canvas, ohne Bibliothek. Die Fleischtextur wird einmal „abgewickelt“ erzeugt (512 × Höhe, Value-Noise in drei Stufen + unregelmäßige Schichtkanten = gestapelte Fleischlagen). In jedem Frame wird jedes Pixel des Kegels per `asin(x/r)` + Drehwinkel auf die Textur projiziert, dazu Licht (cos) und Glutschein von links. Das läuft in ein kleines Offscreen-ImageData (Handy 0,6×, Desktop 0,8× der CSS-Größe) und wird weich hochskaliert. Rechenlast: ca. 20.000 Pixel (Handy) bzw. 70.000 Pixel (Desktop) pro Frame.
- **Frischer Anschnitt:** Wo geschnitten wurde, wird die Fläche heller (72 Winkel-Bins). Dreht sich die Stelle nach hinten zum Grill, bräunt sie schneller nach als vorne. Das ist ein Detail fürs zweite Hinsehen.
- **Gesten:** Eine unsichtbare Zone liegt genau über dem Kegel (`touch-action:none`). Daneben bleibt die Bühne `pan-y`, also kann man am Handy links und rechts vom Spieß ganz normal scrollen.
  - Senkrecht nach unten streichen in der Zone: alle 30 px eine Scheibe.
  - Waagerecht wischen (überall auf der Bühne): Drehung mit Schwung, die auf die Leerlaufdrehung (0,55 rad/s) zurückfällt.
  - Maus: Ein SVG-Messer ersetzt den Cursor über dem Spieß. Touch: Das Messer wird beim Streichen im Canvas gezeichnet.
- **Scheiben:** gebogene Streifen, die in 0,75 s auf einem Bogen mit Drehung in die Pita fliegen und dort in Reihen zu je 4 liegen bleiben. Die Pita hat eine hintere Hälfte, dann die Scheiben, dann den Papierrand vorne, damit die Scheiben *in* der Pita liegen.
- **Ablauf:** Zähler „0/7 Scheiben in der Pita“ (aria-live). Bei 7/7 kommen Toppings dazu, nach 350 ms springt die Karte `.fertig` auf (Animation „einwickeln“). „Noch eine schneiden“ setzt zurück.
- **Vorführung:** 1,3 s nach dem Laden schneidet ein Geistermesser von selbst (zwei Schnitte), solange niemand angefasst hat. So versteht man die Geste ohne Lesen. Der Hinweis „Runterstreichen schneidet, Wischen dreht“ verschwindet bei der ersten Berührung.
- **Barrierefrei:** Knopf „Scheibe abschneiden“ (Tastatur, Screenreader, alle, die nicht wischen wollen). Canvas `aria-hidden`, alle Inhalte stehen daneben als HTML.
- **Leistung:** Der rAF-Loop zeichnet nur, solange die Bühne sichtbar ist (IntersectionObserver). devicePixelRatio höchstens 1,5 am Handy und 2 am Desktop. Dampf hat höchstens 14 Partikel.
- Testschnittstelle im Prototyp: `window.__steki.schneiden()`. Im echten Bau entfernen.

### Bewegungssprache
- **Ein Verb: schneiden.** Die Headline wird zusammengeschnitten, Abschnittskanten sind schräg angeschnitten, und beim Hover schiebt sich eine Zitronenfläche schräg durch den Button (`skewX(-18deg)` → 0, 0,35 s, `cubic-bezier(.7,0,.2,1)`).
- **Federnd, wenn der Nutzer etwas tut** (Plus-Knopf, Ergebnis-Karte, Footer-Buchstaben: `cubic-bezier(.3,1.6,.5,1)`). **Mechanisch, wenn etwas gedruckt wird** (Bon: `steps(6)`).
- Keine Einblend-Animationen an jedem Abschnitt. Bewegung entsteht dort, wo man etwas anfasst.
- **Zweites Hinsehen:** Der i-Punkt der Wortmarke glüht. Der Anschnitt am Spieß bräunt nach, wenn er am Grill vorbeidreht. Die Grillstäbe flackern unterschiedlich. Der Spieß im Status-Abschnitt steht nachts still.

### Handy-Regeln
- Reihenfolge am Handy: Headline → Spieß → h1 und Buttons. Der Spieß ist schon im ersten Bildschirm sichtbar (Bühne `min(58svh,520px)`, mindestens 430 px).
- Die Schneidezone liegt nur über dem Kegel, der Rest der Bühne scrollt normal. Den Hinweistext gibt es in einer Kurzfassung.
- Textur in 0,6-facher Auflösung, DPR ≤ 1,5, Pita kleiner (50 % der Breite).
- Sticker kleiner (Kreis 138 px), Bogen 500 px hoch. Der Bon steht unter der Karte, die Daumenleiste zählt mit.
- Messer-Cursor und Hover-Schnitt nur bei `(hover:hover) and (pointer:fine)`.
- Alle Tippziele ≥ 44 px (Plus 48 px, Daumenleiste 64 px).

### Ruhige Variante (prefers-reduced-motion)
Der Spieß steht still, die Grillstäbe glühen gleichmäßig, es gibt keinen Dampf und keine Vorführung. Schneiden geht weiter, aber die Scheiben liegen sofort in der Pita (kein Flug), und die Karte erscheint ohne Animation. Die Headline steht sofort ohne Schnitt, Bon-Druck, Hüpfen und Status-Spieß sind statisch. Die Aussage bleibt gleich, nur ohne Bewegung. Screenshot: `screenshot-handy-ruhige-variante.png`.

### Echte Links (im Prototyp eingebaut)
- Anruf `tel:+4938151088900` (Kopf, Hero, Ergebnis-Karte, Bon, Status, Daumenleiste)
- Route `https://www.google.com/maps/search/?api=1&query=To+Steki+Barnstorfer+Weg+3+18057+Rostock`
- Mail `mailto:info@tosteki-rostock.de`
- Uber Eats `https://www.ubereats.com/de/store/to-steki-griechisches-imbisslokal/-P-lYZWbXDeTVWzyg9jcWw` **[PRÜFEN]**
- Wolt `https://wolt.com/de/deu/rostock/restaurant/to-steki-griechisches-imbisslokal` **[PRÜFEN]**
- Kein Instagram-Link (nicht gefunden).

### Bildbedarf
- **Keine Fotos nötig für den Hero:** Spieß, Pita und Papier sind gezeichnet und als Illustration gekennzeichnet (Footer-Hinweis).
- Später wünschenswert: echte Fotos von Gyros Pita und Teller für die Speisekarte (als kleine Bilder an den Gerichten, WebP, max. 800 px), Terrasse und Laden für den Treffpunkt-Abschnitt (als zusätzlicher Sticker-„Polaroid“ auf dem Bogen, das passt ins Konzept).
- Fotos oder Video vom echten Spieß, um die Zeichnung farblich anzugleichen (in `brauche-vom-kunden.md` eingetragen).

## Quellen
- Alle Fakten, Preise, Zeiten und Links stammen aus `01-recherche.md` (Stand 2026-12-21): Uber-Eats-/Wolt-Preise 2026, Öffnungszeiten der bisherigen Website, City Winner 2026, Finale 2024, seit Februar 2019, 4,8 bei Uber Eats über 480 Bewertungen, Merkmale Terrasse, Mittagstisch, Kartenzahlung, Gerichtsbeschreibungen der Plattformen.
- Schriften: @fontsource-variable/bricolage-grotesque 5.3.2, @fontsource/dm-mono 5.3.1 (npm, SIL Open Font License).

## Unsicher / Platzhalter
- **Farben, Schriften und Wortmarke sind ein Vorschlag**, weil es kein Kundenmaterial gibt.
- **Preise** sind Plattformpreise (Stand 2026) und auf der Seite so gekennzeichnet. Die Ladenpreise fehlen. Gyros Metaxasoße stammt nur von Wolt.
- **Öffnungszeiten** stammen von der bisherigen Website, andere Quellen weichen ab. Auf der Seite ist das vermerkt.
- **„Finale 2024“** und **„Landessieger M-V“** sind nur über Nordkurier und Suchauszüge belegt, also vor dem Termin kurz bestätigen lassen.
- **Bewertung 4,8 / über 480** ist eine Momentaufnahme mit unbekanntem Datum (die deutsche Uber-Eats-Seite zeigt 4,6 / über 500). Vor dem Livegang aktualisieren.
- Ob der Laden **telefonische Vorbestellung zur Abholung** möchte, ist offen. Der Bon und die Ergebnis-Karte setzen darauf.
- Impressum und Datenschutz sind nur Links bzw. Gerüst.
- Die Pita-Papier-Beschriftung „to steki“ ist erfunden als Gestaltung, nicht als Behauptung über die echte Verpackung.

## Für Kollegen
- **Chef:** Stärkstes Pitch-Bild ist `screenshot-handy-2-hero-pita-fertig.png`. Live am Handy des Inhabers wirkt es am besten: Er soll selbst schneiden. Pitch-Satz: „Ihre Gäste schneiden sich ihr Gyros auf Ihrer Seite selbst, und am Ende steht nicht Uber Eats, sondern Ihre Telefonnummer.“
- **Webentwickler:** Den Prototyp direkt als Basis nehmen. Die Signature steht im Script-Block `SIGNATURE`, Geometrie in `layout()`, Textur in `baueTextur()`, Projektion in `zeichneFleisch()`. Die Anzahl der Scheiben steuert `MAX`. `window.__steki` vor dem Livegang entfernen. Uber-Eats/Wolt-Links vor dem Livegang einmal im Browser öffnen [PRÜFEN].
- **Texter:** Die Headline „Schneid dir dein Gyros.“ ist bewusst geduzt, weil sie die Aufforderung im Spiel ist. Alle anderen Texte siezen. Wenn der Chef durchgehend „Sie“ will: „Schneiden Sie sich Ihr Gyros.“ funktioniert auch, ist aber schwächer. Bitte entscheiden.
- **SEO:** Das h1 ist echtes HTML und steht direkt unter dem Spieß bzw. links neben ihm. Die Riesen-Headline ist `aria-hidden`.
- **Angebot/Vertrieb:** Für das Angebots-PDF passt die Farbwelt so: Oregano-Grün als Fläche, Zitronen-Headlines in Bricolage 75 %, Bon-Optik (DM Mono, Zackenrand) für die Preistabelle.
- **Andere Designer:** Meine Skripte liegen im Scratchpad-Unterordner `steki-spiel/` (`shot.js`).
