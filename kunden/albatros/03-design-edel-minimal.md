# 03 – Design EDEL-MINIMAL: „Drei Falten“
Stand 27.12.2026 · Prototyp: `material/prototyp-edel-minimal/index.html` · Screenshots: `material/prototyp-edel-minimal/screenshots/`

# Ergebnis
## Drei Ideen
| | Idee | Urteil |
|---|---|---|
| Sicher | **„Spannweite“**: Das Wort Albatros zieht sich beim Scrollen über die ganze Breite, Masken geben die Abschnitte frei. | Schön, aber jede Agentur hat so etwas. Erzählt nichts vom Tisch. |
| **Mutig (gewählt)** | **„Drei Falten“**: Eine weiße Leinenserviette liegt auf rosa Tischtuch. Drei Falten beim Scrollen, und sie ist ein Albatros. Er hebt ab, sein weißer Flügel füllt den Bildschirm und wird zur Seite. | Verbindet Restaurant, Festtafel und Namen in einem Bild. |
| Verrückt | **„Tafel ohne Ende“**: Eine 100 Meter lange Tafel, man scrollt an allen 200 Plätzen vorbei. | Stark, aber lang, am Handy klein, und zu nah an Mokkas wachsender Tafel. |

**Warum „Drei Falten“:** Albatros heißt beim Golf drei Schläge unter Par. Also zählt der Stand bei jeder Falte mit: Par 0, Birdie −1, Eagle −2, Albatros −3. Golfer grinsen, alle anderen sehen eine gefaltete Serviette und denken an ihre Feier. Kein Ostseevogel, kein Meerblick, kein Foto nötig. **Neu bei Tim:** kein früherer Kunde hatte Falten, Stoff oder ein 3D-Objekt als Hero.

## Signature-Effekt (gebaut)
- `napkin.js`, eigenes WebGL2, keine Bibliothek. Ein Stoffgitter mit echten Knicklinien, Leinenstruktur, Hohlsaum und Schatten auf Tuch und Tisch.
- Bühne `.hero` 520vh (Handy 440vh), innen `sticky`, 100svh. Fortschritt p, weich nachgezogen.

| p | Bild | Text |
|---|---|---|
| 0 | Serviette liegt flach | „Restaurant für Jedermann.“ · Par 0 |
| 0,05–0,23 | Falte 1: Ecke nach vorn, Dreieck | ab 0,14 „Ein Knick: Essen zu zweit.“ · Birdie −1 |
| 0,29–0,46 | Falte 2: Schnabel nach oben, Heck nach hinten | ab 0,37 „Zwei: Geburtstag mit allen.“ · Eagle −2 |
| 0,52–0,80 | Falte 3: Rücken knickt, Schwingen öffnen sich, er hebt ab. Die Buchstaben ruckeln im Wind | ab 0,60 „Drei: Euer großer Tag.“ · Albatros −3 |
| 0,84–0,985 | Flug auf die Kamera zu, Weiß füllt das Bild | Übergang in den weißen Abschnitt |

- „Feier anfragen“ und „Tisch reservieren“ stehen vom ersten Bild an da.
- **Handy:** weniger Stützpunkte (48 statt 80 Spalten), kleinere Schattenkarte, Pixeldichte höchstens 1,6. Verformung im Test 3,5 ms je Bild bei vierfach gedrosseltem Prozessor. Pause außerhalb des Bildes.
- **`prefers-reduced-motion`:** kein Scrollweg, der fertige Vogel steht als Standbild, Texte und Knöpfe sind sofort da. **Ohne WebGL2:** nur Wortmarke, Text und Knöpfe. **Ohne JavaScript:** alles lesbar.

## Design-Tokens
| Token | Wert | Einsatz |
|---|---|---|
| `--azalee` | `#F4A9C6` | Tischtuch: Hero, Feiern, Unterseitenköpfe |
| `--azalee-hell` | `#FBDDE8` | Öffnungszeiten, Feiern-Unterseite |
| `--gruen` | `#0B3B2C` | Schrift, Knöpfe, Terrasse, Fuß |
| `--gruen-2` | `#14503D` | nur Deko („18“) |
| `--leinen` | `#FBFCFA` | Serviette, Seitengrund |

- Grün auf Rosa etwa 6,7:1. Rosa und Grün sind ein **Vorschlag**, die Logofarben sind unbekannt. Der Tausch geht über die Tokens, dazu `bounce` und `tint` in `napkin.js` (Lichtfarbe und Schatten).
- **Schrift:** nur Mona Sans variabel (OFL, lokal, 100 KB). Überschriften Breite 125 %, Gewicht 560, Laufweite −0,045em. Fließtext Breite 100 %, 17–20 px. Wortmarke 23,6vw.
- Knöpfe eckig mit umgeschlagener Ecke, mindestens 56 px hoch. Keine Karten, keine Schatten, keine Rundungen.

## Bewegungssprache: alles faltet
1. Falte (Hero, Unterseitenköpfe). 2. Umgeschlagene Ecke: Der Feiern-Abschnitt klappt beim Scrollen auf, die Knopf-Ecke beim Zeigen, das Handy-Menü diagonal. 3. Überschriften steigen aus einer Maske. Mehr nicht.

## Abschnitte der Startseite
| # | Abschnitt | Inhalt | Effekt |
|---|---|---|---|
| 1 | Hero | H1 Albatros, vier Texte, zwei Knöpfe | Drei Falten |
| 2 | Für alle | „Golfer essen hier. Alle anderen auch.“, Team Janett, Maria, Fabi | Maske |
| 3 | **Feiern** | „Wir sind 48 Leute und feiern Hochzeit im Juni.“ Anlass, Monat und Zahl sind wählbar, je Gast erscheint ein Vogel. Knopf öffnet die fertige Mail | aufklappende Ecke |
| 4 | Terrasse | „Letzte Bahn, erste Reihe“, Blick auf Bahn 9 und 18 | Serviettenrosa Fahne steckt im Loch der „18“ |
| 5 | Karte | drei Zeilen mit Platzhaltern | Maske |
| 6 | Zeiten | 12 bis 20, Raute wandert mit der Uhrzeit, Live-Status Europe/Berlin, Anruf, Route | Live |
| 7 | Fuß | Kontakt, Menü, Platzhalter Rechtstexte, Wortmarke | keiner |

Handy: Daumenleiste „Anrufen · Route · Feier anfragen“, erscheint nach dem Hero.

## Unterseiten (als Gerüst schon gebaut)
Menülinks führen auf echte Seiten, nicht zu Scrollmarken. Jeder Kopf ist rosa, mit großem Titel und einem anderen Faltschritt, der sich beim Laden einmal faltet.
- **/speisekarte/**, Falte 1: Kategorien als große Zeilen, Gericht, Beschreibung, Allergene, Preis. Echte HTML-Liste, kein PDF. Unten „Tisch reservieren“.
- **/feiern/**, fertiger Vogel: Satz-Formular zuerst, darunter Anlässe, Drinnen und Terrasse, Ablauf der Anfrage, Fotos. Für später: eigener Absatz „Hochzeit“ für Google.
- **/kontakt/**, Falte 2: Zeiten, Live-Status, Route, Turnierhinweis. Karte nur als Link (DSGVO).

Der Prototyp verlinkt auf `…/index.html`, damit er per Doppelklick läuft. Live auf `/feiern/` usw. umstellen.

## Für den Webentwickler
- Den Prototyp direkt übernehmen: `style.css`, `napkin.js`, `app.js`. `new Napkin(canvas).draw({f1,f2,f3,…})` zeichnet genau ein Bild, die Zeitachse steht in `bild(p, t)`.
- Feiern-Anfrage ist im Entwurf ein `mailto:`. Live durch ein Formular mit Datum, Name und Telefon ersetzen, den Satz behalten.
- Vor dem Go-live: auf echten Mittelklasse-Handys und in Safari testen, `noindex` bis zur Freigabe.

## Bildbedarf
Kein Foto nötig, um zu wirken. Am meisten bringen: Terrasse am Abend, eine gedeckte Festtafel, das Team, zwei Teller. Platz: /feiern/ und Abschnitt Terrasse.

## Screenshots
Je `desktop-` (1440) und `handy-` (390): `1-hero` bis `7-weiss` zeigen den Effekt, `8` bis `13` die Abschnitte, dazu `ganze-seite`, drei `unterseite-…`, `handy-menue-offen`, `handy-ruhig-reduced-motion`. Die ganze Seite ist in der ruhigen Fassung aufgenommen, sonst wären dort fünf Bildschirme Scrollweg.

# Quellen
`00-briefing.md`, `01-recherche.md` (Fakten G1, G2, S1, S2, S11), `03-design*.md` der anderen Kunden. Schrift: Mona Sans, Lizenz in `fonts/OFL-MonaSans.txt`.

# Unsicher / Platzhalter
- [FEHLT]: Logo und Farben, Gerichte, Preise, Impressum, Datenschutz, Höchstzahl für geschlossene Feiern.
- [PRÜFEN]: 100 Plätze innen und außen stammen aus der Presse (nur Suchauszug). Der Regler endet deshalb bei 100 und verweist darüber hinaus aufs Telefon.
- Geprüft in Chromium mit Software-Grafik: kein Querscrollen von 320 bis 1920 px, keine externen Aufrufe. Bildrate auf echten Handys **nicht** gemessen.
- Im Abflug liegen Vogel und Schatten kurz unter kleinen Texten, dort sinkt der Kontrast für einen Moment auf etwa 3:1.

# Für Kollegen
- **Texte:** Der Stand −3 darf nie erklärungsbedürftig werden, die Auflösung steht im letzten Hero-Text. „Kommt mit Oma“ und „Applaus ist erlaubt“ sind Tonvorschläge.
- **Chef:** Rosa ist die mutigste Entscheidung. Falls das Logo andere Farben hat, zuerst das Tischtuch umfärben, nicht die Idee ändern.
