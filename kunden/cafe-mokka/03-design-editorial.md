# 03 – Design „Editorial“: Café Mokka – Die Ausgabe der Woche
Stand: 2026-12-21 · von: Webdesigner (Design-Wettbewerb, Richtung edel/editorial)

## Ergebnis

### Leitgedanke
Die Seite ist **ein Food-Magazin, das jede Woche neu erscheint**: Titelseite mit Ausgabe-Nummer (echte Kalenderwoche), Inhaltsverzeichnis mit Seitenzahlen, Leitartikel, „Die Woche“ als Wochenkarte und ein **Catering-Dossier** für Firmen und Feiern. Der Name „Mokka“ und das Wort „pflanzlich“ tragen die Geschichte: Kaffee steigt in die Buchstaben, man taucht durch das **o** in eine Tasse, dort wird eine Latte-Art-Rosetta gegossen, und sie wird zu einem Blatt. Das ist der Wechsel vom Kaffee zum pflanzlichen Mittagstisch, also genau das, was dieses Café ausmacht.

### Drei Ideen
| | Idee | Kurz |
|---|---|---|
| **Sicher** | *Kaffeeringe* | Abschnitte decken sich über kreisrunde Tassenabdrücke auf (Clip-Path-Kreise), Texte erscheinen Zeile für Zeile. Edel und ruhig, aber ein reines Übergangsmuster, das nichts über „pflanzlich“ erzählt. |
| **Mutig (gewählt)** | **„Vom Mokka zum Blatt“** | Titelseite mit riesigem „Mokka“ in Bodoni als Umriss. Beim Scrollen steigt Kaffee mit Crema-Welle in den Buchstaben auf. Die Kamera taucht durch das Innere des **o** in eine Tasse von oben, eine Rosetta wird Schicht für Schicht gegossen und verwandelt sich in ein grünes Farnblatt. Ein grüner Kreis öffnet sich aus der Tassenmitte und füllt den Bildschirm: „Pflanzlich gekocht.“ |
| **Verrückt** | *Kaffeesatz-Orakel* | Am Tassenboden liegt Kaffeesatz (Partikel). Wer die Tasse mit der Maus oder dem Finger „schwenkt“, bekommt ein Muster und die „Prophezeiung“ des Tages: das Gericht der Woche. Witzig, aber für eine Inhaberin, die Catering an Firmen verkaufen will, zu albern. Und ohne echte Wochenkarte bliebe die Pointe leer. |

**Warum „Mutig“:** Der Effekt erzählt in 6 Sekunden, was das Café ist: Kaffee *und* pflanzliche Küche, und er sagt „pflanzlich“, ohne „vegan“ zu schreien (Wunsch der Inhaberin). Er braucht **kein einziges Foto** (wir haben keine), und alles ist klar als „Illustration“ gekennzeichnet. Er ist eine einzige ruhige Kamerafahrt, also edel genug für Catering-Kunden aus Firmen. Kein Effekt aus früheren Projekten: Pastow hatte Wellenlinien→Horizont, eine Kamerafahrt durch eine Landschaft und Frühstücks-Physik. Masken-Typo mit steigender Flüssigkeit, Zoom durch einen Buchstaben und Rosetta→Blatt gab es bei Tim noch nicht.

### Prototyp und Screenshots
- Prototyp (eine Datei, ohne Build, keine externen Skripte, Schriften lokal): `material/prototyp-editorial/index.html`
- **Signature in 6 Scroll-Positionen** (Desktop 1440 px und Handy 390 px):
  - `material/prototyp-editorial/screenshot-{desktop|handy}-1-titel.png` – Titelseite, „Mokka“ als Umriss
  - `…-2-kaffee-steigt.png` – Kaffee mit Crema-Welle in den Buchstaben
  - `…-3-durch-das-o.png` – Kamera taucht durch das o, die Tasse erscheint
  - `…-4-rosetta.png` – Rosetta wird gegossen (Abb. 2)
  - `…-5-blatt.png` – Milch wird zum Farnblatt (Abb. 3)
  - `…-6-pflanzlich.png` – grüner Kreis, „Pflanzlich gekocht.“
- Weitere Abschnitte: `…-7-leitartikel`, `-8-woche`, `-9-catering`, `-10-occ` (Anlässe), `-11-feiern`, `-12-anfrage`, `-13-besuch`, `-14-footer.png`
- Ruhige Variante: `material/prototyp-editorial/screenshot-handy-reduced-motion.png`
- Geprüft: `scrollWidth` = Viewport bei 390 und 1440 px (eine anfängliche Überbreite am Handy von 407 px kam von den Wochentag-Kacheln und den versteckten Radio-Buttons und ist behoben), keine JS-Fehler in der Konsole.

---

### Identität (VORSCHLAG, von Frau Wunderlich freigeben lassen)
Logo, Hausfarben und Fotos waren nicht einsehbar (cafe-mokka-hro.de in der Sitzung gesperrt). Die Farben habe ich aus dem Produkt abgeleitet: Milchschaum, Crema, Espresso, Blatt. **Hat die bestehende Website ein Logo oder Farben, werden die übernommen** und dieses System wird nur als Inszenierung behalten.

**Farben (Design-Tokens)**
| Token | Hex | Herkunft / Einsatz |
|---|---|---|
| `--crema` | `#EFE5D5` | Milchschaum · Haupthintergrund |
| `--papier` | `#F8F3EA` | Feiern, Besuch, Anfrageschein |
| `--hafer` | `#E6D6BC` | Milch der Rosetta, Bild-Platzhalter, Linien auf dunkel |
| `--karamell` | `#B06A34` | Crema-Rand · Akzent: Ziffern, Cursor, Demo-Etikett |
| `--mokka` | `#2A1A12` | Tinte · Text, Buttons |
| `--espresso` | `#150D09` | Catering-Dossier, Menü, Footer |
| `--blatt` | `#38533A` | pflanzlich · Leitartikel, Haupt-Button am Handy, Fokus |
| `--blatt-hell` | `#AFC08F` | Blattadern, Initiale, Live-Status „geöffnet“ |

Regel: Pro Abschnitt eine Grundfläche (Crema → Grün → Crema → Espresso → Papier → Crema → Papier → Espresso). Der Farbwechsel ist die Seitenwende im Magazin.

**Schriften (lokal, `material/prototyp-editorial/fonts/`, OFL-Lizenzen liegen bei)**
- **Bodoni Moda** (variabel, `opsz` 6–96, Gewicht 400–900, kursiv): Titel, Überschriften, Zitate, Adresse. Hoher Kontrast = Modemagazin. Große Titel mit `font-variation-settings:"opsz" 96`, Gewicht 500. Die Betonung steht immer **kursiv** (`<em>`), z. B. „Diese Woche *auf dem Teller.*“
- **Hanken Grotesk** (variabel 100–900): Fließtext, Buttons, Etiketten. Etiketten (Folios) in Versalien, 11–12 px, Laufweite .18–.2em.
- **Bekannte Eigenheit:** Bodoni Moda hat in diesem Schnitt kein Kerning für **W + Kleinbuchstabe** („W oche“). Der Prototyp setzt per JS `<span class="kw">` mit `margin-right:-.13em` in großen Zeilen. Beim Bauen beibehalten.
- Größen: Titel-H2 `clamp(46px, 9.5vw, 150px)`, Zeilenhöhe .92, Laufweite −.025em · Lead `clamp(22px, 2.6vw, 34px)` · Fließtext 17/18 px, 1.55.

**Magazin-Elemente (wiederkehrend)**
- Abschnittskopf: 2-px-Linie oben, 1-px-Linie unten, links Folio „S. 06 · Die Woche“, rechts Kontext.
- Abbildungen tragen „Abb. 1 · Illustration“ bzw. „Abb. 4 · Platzhalter“. So ist klar, was gezeichnet ist und was noch ein Foto wird.
- Initiale (Drop Cap) im Leitartikel in `--blatt-hell`.
- Ausgabe-Nummer = echte ISO-Kalenderwoche (Europe/Berlin), Gruß nach Uhrzeit („Mahlzeit“ zwischen 11 und 14 Uhr).

---

### Signature-Effekt „Vom Mokka zum Blatt“ – Bauanleitung
- **Bühne:** `section.hero` 430vh (Handy 330vh), darin `.stage` `position:sticky; height:100svh; overflow:hidden`. Fortschritt `p = −rect.top / (Höhe − Viewport)`, weich nachgezogen (`cur += (p − cur)·0.14` pro Frame). Keine Bibliothek nötig.
- **Phasen:**
  | p | Was passiert | Technik |
  |---|---|---|
  | 0,02–0,26 | Kaffee steigt in „Mokka“ | SVG `<mask>` mit `<text textLength=960>`; darin ein Kaffee-Verlauf mit Wellen-Oberkante, `transform: translate(0, y)`; die Welle läuft per CSS (`translateX`, 3,2 s Schleife); Umriss-Text darüber mit 1,3 px Strich |
  | 0,24–0,32 | Unterzeile, Cover-Lines und Buttons blenden aus | `opacity` + `translateY` |
  | 0,26–0,42 | Kamera taucht durch das o | `scale(1 + e²·22)` auf dem SVG, `transform-origin: 35.4% 63%` (Mitte des o-Innenraums, gemessen für Bodoni Moda 500). Kein `will-change`, sonst wird das SVG unscharf gerastert |
  | 0,33–0,46 | Tasse von oben erscheint | SVG (Untertasse, Tasse, Henkel, Crema-Radialverlauf), `scale .35→1`, leichte Drehung mit dem Scroll |
  | 0,44–0,74 | Rosetta wird gegossen | 9 Halbmonde + Herz, per JS erzeugt; jede Schicht hat ein eigenes Zeitfenster, `scale` von unten (`transform-origin: 50% 100%`) + `opacity` |
  | 0,72–0,79 | „Durchziehen“ | Strich von der Spitze zur Basis, `stroke-dashoffset` |
  | 0,79–0,88 | Milch → Blatt | Blatt-Gruppe (grüne Blattform, Halbmonde als hellgrüne Adern, Stiel) blendet ein, Milch aus, Drehung −18° |
  | 0,88–0,98 | Grüner Kreis füllt den Bildschirm | 200-px-Kreis, `scale` bis `Diagonale/200·1,25` |
  | 0,93–0,99 | „Pflanzlich *gekocht.*“ + Satz zu Gericht und Bäuerin | `opacity` + `translateY`; Kopfzeile schaltet auf hell |
- **Bildunterschriften** Abb. 1–3 links unten (echtes HTML), „Titel überspringen ↓“ rechts unten (Handy: oben), erst ab p 0,28 sichtbar.
- **Echtes HTML:** Ein `<h1 class="sr">` beschreibt das Café vollständig. Alle Cover-Texte sind DOM, das SVG ist `aria-hidden`.

### Abschnitte und Effekte (Startseite)
| # | Abschnitt | Inhalt (nur belegte Fakten) | Effekt |
|---|---|---|---|
| 0 | Kopfzeile (fixiert) | „Café *Mokka*“ + „Bistro \| Events \| Catering“, **Tassen-Füllstand** (Lesefortschritt), Anrufen (Desktop mit Nummer), „Inhalt“ | wechselt hell/dunkel je Abschnitt, versteckt sich beim Runterscrollen |
| – | Inhalt (Menü) | 6 Einträge mit Seitenzahlen S. 03–20 | Vollbild-Espresso öffnet als Kreis aus dem Button (`clip-path: circle`), Einträge gleiten gestaffelt aus Masken |
| 1 | **Titelseite** (Signature) | „Mittags pflanzlich, nachmittags Kuchen, abends gefeiert.“; Cover-Lines: Mittagstisch Di–Fr ab 11:30 · Kaffee & Kuchen Di–Sa · Catering für Büro, Feier, Empfang · Terrasse 50 m²; Buttons „Catering anfragen“, „Diese Woche“ | siehe oben |
| 2 | Leitartikel (Grün) | „Ein Wohnzimmer für die Südstadt.“; seit Mai 2026, Inhaberin kocht selbst, Gericht wechselt wöchentlich, Sandwiches/Salate/Wraps, Kuchen, Crêpes, Waffeln, Bäuerin aus der Umgebung; Zitat „Seit der Eröffnung rennen mir die Leute die Bude ein.“ (Nordkurier); Zahlen 70 m² · 50 m² · 6 Vorbuchungen · Di–Sa | Zeilen-Masken-Reveal, Initiale, Zähler |
| 3 | Die Woche | Gericht der Woche `[FEHLT]`, Beschreibung `[FEHLT]`, Preis `[FEHLT]`; Tagesleiste Di–Sa mit echten Daten der laufenden Woche, heute dunkel markiert; „Außerdem täglich“ mit Preisplatzhaltern; Foto-Platzhalter | Bild-Vorhang von unten (`clip-path: inset`, „wie Kaffee, der steigt“) |
| 4 | **Catering-Dossier** (Espresso) | „Pflanzliches *Catering,* über das alle reden.“; drei Gründe (für alle am Tisch · aus der Region · eine Anfrage genügt); Anlässe; Ablauf in 4 Schritten; Buttons Anfrage + Mail | **Wortliste mit Fokus:** Das Wort in der Bildmitte leuchtet kursiv mit grünem Punkt, die anderen sind blass (Katalog Nr. 6) |
| 5 | Feiern im Mokka (Papier) | kleine Veranstaltungen im Café, 70 m² + 50 m² Terrasse, Kurse/Kulturabende geplant `[PRÜFEN]`; Button „Event im Café anfragen“ | zwei versetzte Bild-Platzhalter mit Vorhang-Reveal |
| 6 | **Anfrageschein** | Art (Catering außer Haus / Event im Café / Tisch Gruppe), Datum, Personen, Anlass (Chips), Budget optional, Ort, Wünsche, Name/Firma, Kontakt, Einwilligung; **Demo-Modus**: zeigt die Anfrage als Zusammenfassung + „Als E-Mail öffnen“ (mailto mit allem vorausgefüllt) | doppelter Rahmen wie ein Bestellschein; Buttons aus Dossier/Feiern wählen die Art vor |
| 7 | Besuch | Adresse, **Live-Status** (Europe/Berlin: „Jetzt geöffnet · noch 2 Std. 10 Min.“ / „Geschlossen · morgen ab 11:30 Uhr“), Route (Google-Maps-Link), Telefon, Mail, Instagram `[FEHLT]`, Öffnungszeiten-Tabelle mit heute markiert; Karten-Platzhalter (statisches Bild, kein Embed ohne Einwilligung) | Puls am grünen Status-Punkt |
| 8 | Footer (Espresso) | Kontakt, Ausgabe-Links, Impressum/Datenschutz `[FEHLT]`; riesige Umriss-Wortmarke „Mok*ka*“; „Nächste Ausgabe: Montag, mit neuem Gericht.“ | – |

### Bewegungssprache („gießen“)
- Alles kommt **von unten**, wie eine Flüssigkeit, die steigt: Zeilen aus Masken (`translateY(108%) → 0`, 1,15 s, `cubic-bezier(.2,.7,.1,1)`, 0,1 s Versatz pro Zeile), Bilder per `clip-path: inset(100% 0 0 0) → 0` (1,4 s, `cubic-bezier(.65,0,.15,1)`).
- Scroll-Hinweis auf der Titelseite: eine Linie, die wie ein Tropfen herunterläuft.
- Kreis als zweites Motiv: Tasse, grüne Scheibe, Menü öffnet als Kreis, Cursor ist ein Crema-Tropfen (12 px, auf Links 64 px), Status-Punkt.
- Haupt-Buttons sind leicht magnetisch (nur Maus). Pfeil im Button rückt beim Hover 4 px vor.
- **Details beim zweiten Hinsehen:** Tassen-Füllstand in der Kopfzeile, Ausgabe = echte KW, „Mahlzeit“ zur Mittagszeit, Seitenzahlen im Inhalt, Abbildungsnummern, „Nächste Ausgabe: Montag“.

### Handy-Regeln (390 px zuerst)
- Titelseite 330vh statt 430vh. „Mokka“ läuft fast randlos (104 % Breite), Unterzeile 27 px, mittleres Folio ausgeblendet.
- **Daumen-Leiste** unten (erscheint nach 60 % der ersten Bildschirmhöhe): Anrufen · Route · **Anfrage** (grün). Bildunterschriften im Hero sitzen darüber.
- Cursor, Magnet und Hover nur bei `(hover:hover) and (pointer:fine)`. Kein Lenis (native Trägheit am Handy).
- Wochentage als 5 Kacheln mit `minmax(0,1fr)` und weichem Trennstrich („Mittags-tisch“).
- Alle Tippziele ≥ 44 px (Buttons 52 px, Formularfelder 50 px, Art-Auswahl 56 px).
- Nur `transform`/`opacity` (plus `clip-path` für Reveals, `stroke-dashoffset` für einen einzigen Strich).

### Ruhige Variante (`prefers-reduced-motion`)
Kein Sticky, keine Kamerafahrt: Die Titelseite steht als fertiges Cover da, die Buchstaben bereits fast voll mit Kaffee. Alle Reveals sind sofort sichtbar, Zähler zeigen den Endwert, Puls und Wellen stehen still (siehe `screenshot-handy-reduced-motion.png`).

### Bildbedarf
| Wo | Motiv | Format |
|---|---|---|
| Die Woche | Gericht der Woche, Draufsicht, Tageslicht (wöchentlich vom Café selbst, Handyfoto reicht) | 4:5, 1200 px, WebP |
| Feiern | Gastraum mit gedeckter Tafel, Abendlicht | 3:4 |
| Feiern | Terrasse im Sommer | 16:9 |
| Besuch | statisches Kartenbild Beginenhof (selbst erstellt, z. B. aus OpenStreetMap mit Quellenangabe) | 4:3 |
| optional | Inhaberin in der Küche (nur mit Einverständnis), für den Leitartikel | 3:4 |
Die Titelseite braucht **kein** Foto.

### Hinweise für den Bau (Netlify)
- Formular: `<form name="anfrage" method="POST" data-netlify="true" netlify-honeypot="bot-field">`, Demo-JS entfernen. Empfänger: kontakt.cafemokka@mail.de.
- Wochenkarte: Daten aus einer kleinen `woche.json` (Name, Beschreibung, Preis, Allergene), die die Inhaberin z. B. über Netlify CMS/Decap oder ein Google-Sheet pflegt. Leeres Feld → Hinweis „Die Karte dieser Woche folgt am Montag.“
- Unterseiten für SEO: `/catering` (Dossier + Formular, Ziel-Suchbegriff „pflanzliches Catering Rostock“), `/woche`, `/feiern`, `/impressum`, `/datenschutz`.
- Kein Google-Maps-Embed ohne Einwilligung. Schriften liegen lokal.

## Quellen
- Fakten: `01-recherche.md` (Website des Cafés laut Suchauszug, Nordkurier, 0381-Magazin, Südstern), `00-briefing.md` inkl. Nachtrag.
- Effekte: Skill `tims-effekte` (Katalog Nr. 2 Zeilen-Reveal, Nr. 6 Wortliste mit Fokus, Nr. 10 Zähler, Nr. 11 Bild-Reveal, Nr. 14 Cursor, Nr. 15 Magnet). Signature und Kreis-Menü sind neu.
- Schriften: Bodoni Moda und Hanken Grotesk über npm/Fontsource (SIL Open Font License), lokal eingebunden.
- Abgrenzung: `kunden/hotel-pension-pastow/03-design*.md` gelesen; dort gab es Horizontlinie, Kamerafahrt und Frühstücks-Physik.

## Unsicher / Platzhalter
- **Farben und Schriften sind ein Vorschlag**, kein Branding des Cafés. Vorher prüfen, was cafe-mokka-hro.de zeigt.
- Öffnungszeiten laut Website des Cafés (Di–Fr 11:30–17:30, Sa 12:30–17:30) → `[PRÜFEN]`. Feiertage und die Woche zwischen den Jahren `[FEHLT]`. Die Tagesleiste zeigt in KW 52 auch 24.–26.12. als normale Tage.
- Telefon 0178 4080619 und Mail stammen von der Website (Suchauszug) → vor dem Pitch einmal prüfen.
- Gericht, Preise, Instagram, Impressum und Datenschutz: `[FEHLT]`.
- Anlässe im Dossier sind **Beispiele**. Ablauf-Details (Vorlauf, Mindestmenge, Abholung oder Lieferung) `[PRÜFEN]`. „Buffet, Grillgemüse“ stammen nur aus einem Suchauszug `[PRÜFEN]`.
- „6 Veranstaltungen schon vor der Eröffnung gebucht“ und das Zitat stammen aus dem Nordkurier (Suchauszug). Das Zitat ist wörtlich belegt, die 6 ebenfalls laut Recherche.
- Rosetta/Latte-Art ist eine **Illustration**, keine Aussage, dass das Café Latte-Art oder eine bestimmte Pflanzenmilch anbietet. Die Bildunterschrift sagt das so.

## Für Kollegen
- **Chef:** Stärke dieser Variante ist das **Catering-Dossier + Anfrageschein**: Das ist der Pitch („Anfragen ohne Telefon in der Mittagszeit“). Der Titel-Effekt wirkt am Handy des Inhabers am besten, wenn man langsam scrollt. Beim Zeigen ruhig selbst scrollen.
- **Webentwickler:** Alles in einer Datei, kein Build, keine Bibliotheken. Die Phasen-Tabelle oben gibt die Zeitfenster. Für die Live-Version den Demo-Teil des Formulars durch Netlify Forms ersetzen und die Wochenkarte an eine JSON-Datei hängen. Das W-Kerning beibehalten.
- **Texter:** Überschriften bitte kurz und mit einem kursiven Betonungswort halten (Magazin-Stil). „pflanzlich“ statt „vegan“ ist überall umgesetzt; das Wort „vegan“ kommt auf der Seite nicht vor. SEO-Seiten dürfen es im Meta-Text tragen, falls die Inhaberin zustimmt.
- **Angebot:** Die Variante ist als Upgrade gut zu verkaufen: Titelseite + Wochenkarte zum Selbstpflegen + Catering-Seite + Formular.
