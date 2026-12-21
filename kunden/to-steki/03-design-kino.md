# 03 – Design „KINO“: Der Schnitt
Stand: 2026-12-21 · von: Webdesigner (Design-Wettbewerb, Richtung KINO)

## Ergebnis

### Die Idee in einem Satz
Die Startseite ist ein griechischer Kurzfilm mit deutschen Untertiteln. Jeder Szenenwechsel ist ein echter Gyros-Schnitt: Das runde Elektro-Messer, das wie eine Filmspule aussieht, fährt am drehenden Spieß hinunter, eine Lichtlinie schneidet den Bildschirm diagonal, die alte Szene fällt in zwei Hälften auseinander, und die Scheiben landen nach und nach in einer Pita, die am Ende eingewickelt und mit dem „City Winner 2026“-Sticker versiegelt wird.

### Drei Ideen
1. **Sicher – „Vom Spieß in die Hand“:** Vier fixierte Kapitel (Glut, Spieß, Pita, Abholung) mit Überblendungen und einem gezeichneten Spieß, der sich beim Scrollen dreht. Das läuft sauber, ist aber ein bekanntes Sticky-Kapitel-Muster.
2. **Mutig – „Der Schnitt“ (gewählt):** Das Wort „Schnitt“ bedeutet im Kino und am Gyros-Spieß dasselbe. Der Scroll schneidet: Messer runter, Lichtlinie, die Szene zerfällt diagonal, die nächste Szene kommt. Dazu läuft ein Erzählfaden durch alle Schnitte: Scheiben fallen in die Pita, dann kommen Tomate, Zwiebel und Tzatziki, dann das Papier, dann der Award-Sticker. Griechische „Dialogzeilen“ (GFS Didot) mit deutschen Untertiteln machen daraus einen Film statt einer Folie.
3. **Verrückt – „Der Spieß als Projektor“:** Die Speisekarte ist eine 3D-Walze, die sich als Spieß dreht. Jedes Gericht ist eine „Lage“ auf dem Zylinder, und Licht projiziert die Szenen auf die Wand dahinter. Sehr eindrucksvoll, aber auf dem Handy schwer lesbar (Text auf einer gekrümmten 3D-Fläche) und für eine Speisekarte, die man schnell überfliegen will, zu umständlich. Deshalb nicht gewählt.

**Warum Nr. 2:** Das Besondere an To Steki ist das Gyros, also das meistgelobte Gericht, und die Arbeit am Spieß ist das, was Gäste am Tresen tatsächlich sehen. Der Effekt *ist* diese Handbewegung, als Filmschnitt erzählt. Er braucht kein einziges Foto, denn alles ist selbst gezeichnet. Er ist laut genug für einen Imbiss im Studentenviertel, und die Geschichte endet bei einer echten Handlung: Anrufen und abholen. Den Pastow-Effekt (Horizont, Sonne, Kamerafahrt durch einen Tag, Letterbox-Balken mit HUD) habe ich bewusst nicht wiederholt: keine Breitwand-Balken, keine Tageszeit, keine Kamerafahrt.

### Signature-Effekt „Der Schnitt“ (neu, nicht aus dem Baukasten)
- **Bühne:** ein `position: sticky`-Bereich mit 640vh Scrollweg am Desktop und 500vh auf dem Handy, aufgeteilt in **6 Szenen und 5 Schnitte**. Je Szene: 66 % Halten (der Spieß dreht sich, das Messer wartet), 34 % Schnitt.
- **Spieß (SVG, prozedural):** Ein Kegel mit Taille wird per Clip-Path ausgeschnitten. Die Fleischtextur entsteht per Skript als nahtlose 200er-Kachel (wellige Fleischlagen, quer liegende gezackte Röststellen, Fett-Tropfen) und wird per `translateX` endlos verschoben. Die Drehung kommt aus Zeit plus Scroll, darüber liegt eine feste Zylinder-Schattierung. So wirkt es echt rund, obwohl nur ein Transform läuft.
- **Glut:** Die Heizstäbe hinter dem Spieß, der Glow im Raum und der Randschein werden mit dem Scroll heißer (nur `opacity`).
- **Messer = Filmspule:** ein rundes Gyros-Elektromesser mit drei Löchern wie eine Filmrolle. Es rotiert, fährt beim Schnitt mit `easeInOutCubic` entlang der Kegelkante nach unten und vibriert dabei leicht.
- **Scheiben:** 4 je Schnitt (Handy 3), deterministisch aus dem Scroll-Fortschritt berechnet. Rückwärts scrollen setzt sie also sauber zurück. Sie fallen mit Gravitation (`easeIn` in y) und Drehung in die Pita und bleiben dort liegen.
- **Filmschnitt:** Bei 38–52 % des Schnitts zieht eine glühende Linie quer durchs Bild, im Winkel passend zum Bildformat. Bei 52 % gibt es einen kurzen Blitz (Überblendung). Danach teilt sich die alte Szene entlang der Linie: Die obere Hälfte wird per `clip-path: polygon` herausgeschnitten und fährt nach oben, die untere Hälfte ist ein `aria-hidden`-Klon und fährt nach unten. Die neue Szene zoomt von 1,06 auf 1.
- **Erzählfaden unten am Spieß:** ab Szene 2 die Pita → Szene 3 Tomate, Zwiebel, Tzatziki → Szene 4 Wickelpapier „TO STEKI“ fährt hoch → Szene 5 der goldene Sticker „City Winner 2026“ stempelt sich drauf (Skalierung 1,8 → 1 mit Drehung).
- **Kino-Details:** Die Filmklappe im Logo-Bereich schlägt bei jedem Schnitt zu. Oben rechts laufen der Timecode `00:00:SS:FF` und `Sz 03 · Der Schnitt` mit. Dazu Perforation links und rechts, Filmkorn (9 %), Vignette und ein Fortschrittsbalken unten. Am Desktop gibt es „Film überspringen ↓“.

### Szenen (alle Texte echtes HTML)
| # | Klappe | Griechisch (Dialog) | Headline | Inhalt / Untertitel | Beleg |
|---|---|---|---|---|---|
| 1 | Die Glut | Το Στέκι | **TO STEKI** (h1, mit verstecktem Zusatz „Griechisches Imbisslokal in der KTV, Rostock“) | „Das griechische Imbisslokal im Herzen der KTV von Rostock.“ Buttons *Anrufen & abholen*, *Speisekarte*. UT: „To Steki“ heißt ungefähr: der Treffpunkt. | eigene Website (Suchauszug), Recherche |
| 2 | Der Spieß | Γύρος | Er dreht *sich.* | Das Gyros ist das meistgelobte Gericht auf den Portalen. UT: Gýros – das Gedrehte. | Recherche Abschnitt 4 |
| 3 | Der Schnitt | Πίτα γύρος | Gyros *Pita.* | **9,90 €** + Marke „Preis laut Uber Eats, Stand 2026 · Ladenpreis PRÜFEN“, Beschreibung laut Plattform | Recherche Abschnitt 2A |
| 4 | Der Treffpunkt | Στο Στέκι | Barnstorfer *Weg 3.* | seit Februar 2019 an dieser Adresse, Chips Terrasse / Mittagstisch / Zum Mitnehmen / Kartenzahlung | Nordkurier, speisekarte.de/Coolibri |
| 5 | Der Preis | Βραβείο | City *Winner* 2026. | Uber Eats Awards 2026: City Winner Rostock, Landessieger MV, 2024 im Finale | Nordkurier |
| 6 | Abholung | Καλή όρεξη! | Hunger? *Anrufen.* | Buttons Telefon, Route, Lieferung. UT: Guten Appetit! | – |

Untertitel sind eigene, kurze Texte (keine Zitate, keine Tatsachenbehauptungen außer den belegten).

### Seitenaufbau nach dem Film
1. **Die Karte (Leuchttafel, helle Pita-Fläche):** Die Speisekarte ist eine Kino-Anzeigetafel mit Glühbirnen-Lauflicht. Die Gerichtsnamen bestehen aus Wechselbuchstaben-Kacheln, die beim Reinscrollen nacheinander aufklappen (`rotateX`). Gyros Pita ist in Glut-Orange hervorgehoben. Enthält alle 9 Gerichte mit Preisen aus 01-recherche (Uber Eats, Gyros Metaxa laut Wolt) und dem Hinweis „Preise beispielhaft · laut Uber Eats / Wolt, Stand 2026 · Ladenpreise PRÜFEN“. Buttons: Abholen per Telefon, „Ganze Karte bei Wolt“.
2. **Ausgezeichnet (dunkel):** drei Festival-Lorbeerkränze, **aus Olivenzweigen** gezeichnet (Stiel zeichnet sich per `stroke-dashoffset`, Blätter und Oliven springen gestaffelt auf): City Winner 2026 · 4,8 Uber Eats (über 480 Bewertungen) · Finale 2024. Darunter „Was Gäste loben“ als gekennzeichnete Zusammenfassung, Cylex/Restaurant Guru mit Stand-Hinweis, zwei gestrichelte Plätze `[FEHLT: echte Google-Bewertung]`.
3. **Kasse (volle Glut-Fläche):** „Ihr Ticket zum *Gyros.*“ Kinokarten mit Stanzrand (CSS-Maske) und senkrechter Ticketnummer: 01 Anrufen & abholen (dunkel, Hauptaktion) · 02 Hinkommen (Route) · 03 Uber Eats · 04 Wolt (beide `Link PRÜFEN`). Daneben „Vorstellungen“: Öffnungszeiten-Tafel mit **Live-Status in Europe/Berlin** („Jetzt geöffnet · noch 8 Std. 48 Min.“ / „Gerade geschlossen · öffnet morgen um 11:00“), heutige Zeile markiert, Hinweis auf widersprüchliche Quellen, Adresse, Route, E-Mail.
4. **Ende (Footer):** „Τέλος.“ mit Untertitel „Ende. Bis gleich im Barnstorfer Weg.“, riesige Kontur-Wortmarke „TO STEKI“ und Credits (Drehort, Kontakt, Impressum mit Platzhaltern, Rechtliches). Dazu ein Demo-Hinweis.

### Echte Links (im Prototyp eingebaut)
- Anrufen: `tel:+4938151088900` (Header, Hero, Szene 6, Karte, Ticket, Footer, Daumenleiste)
- Route: `https://www.google.com/maps/dir/?api=1&destination=To+Steki+Barnstorfer+Weg+3+18057+Rostock`
- Uber Eats: `https://www.ubereats.com/de/store/to-steki-griechisches-imbisslokal/-P-lYZWbXDeTVWzyg9jcWw` [PRÜFEN]
- Wolt: `https://wolt.com/de/deu/rostock/restaurant/to-steki-griechisches-imbisslokal` [PRÜFEN]
- Mail: `mailto:info@tosteki-rostock.de`
- Kein Instagram-Link (nicht gefunden).

### Design-Tokens (VORSCHLAG – kein Logo und keine Hausfarben vorhanden)
Abgeleitet aus dem Grill, nicht aus Blau-Weiß-Klischee oder Plattform-Farben:
| Token | Wert | Herkunft / Einsatz |
|---|---|---|
| `--kohle` | `#14100E` | Holzkohle, Grundfarbe Film und Footer |
| `--glut` | `#FF5B1F` | Glut, Akzent, Haupt-Buttons, Kasse-Fläche |
| `--glut-hell` | `#FFB347` | Preise, Klappen-Etiketten |
| `--pita` | `#F2DFB8` | Fladenbrot, helle Flächen (Karte, Tickets) |
| `--tzatziki` | `#EEF1E4` | Text auf dunkel |
| `--oregano` | `#7C8A3E` | Oliven, Status „geöffnet“ |
| `--metaxa` | `#9C4A1A` | Platzhalter auf hell |
| `--gold` | `#E8B84A` | Auszeichnung, Lorbeer, Sticker |
| `--sub` | `#FFF1BF` | Untertitel-Gelb |

**Schriften (lokal, Fontsource via npm, SIL OFL, in `material/prototyp-kino/fonts/`):**
- **Anybody** (variabel, Breite 50–150 %, Gewicht 100–900): Headlines in Großbuchstaben, sehr breit (`font-stretch` 110–150 %) wie Filmplakate. Kursive Betonung in Glut-Orange und schmaler (100 %) als Kontrast. Auf dem Handy wird die Breite auf 100 % reduziert (lange Wörter wie „Barnstorfer“ auf 70 %).
- **GFS Didot** (Greek Font Society): die griechischen Dialogzeilen. Echte griechische Typografie statt Mäander-Deko.
- **Instrument Sans** (variabel): Fließtext, Buttons, Untertitel.
- **IBM Plex Mono:** Klappe, Timecode, Etiketten, Platzhalter.
- Gesamtgewicht: HTML ca. 60 KB + Schriften ca. 212 KB, keine Bilder und keine Bibliothek.

Typo-Skala: Film-Headline `clamp(56px, 8.8vw, 156px)` (Handy 46–64 px), h2 `clamp(46px, 8vw, 132px)`, Preis `clamp(54px, 7vw, 120px)`, Wortmarke `clamp(80px, 22vw, 380px)`.

### Bewegungssprache (aus einem Guss)
- **Grundprinzip „Halten – Schneiden“:** Die Bewegung hält (Spieß dreht, Lauflicht läuft) und wechselt dann hart und schnell. Keine weichen Überblendungen ohne Anlass, jeder Wechsel ist ein Schnitt.
- **Diagonale ist die Signatur:** Die Schnittlinie steigt nach rechts an. Dieselbe leichte Schräge taucht bei Ticket-Hover (−0,4°) und beim Sticker wieder auf.
- **Text:** h2 fahren zeilenweise aus einer Maske (`translateY 105 % → 0`, 1,1 s, `cubic-bezier(.65,0,.35,1)`, Zeile 2 +0,12 s). Karten- und Ticketblöcke blenden mit 24 px Hub ein. Die Tafel-Kacheln klappen Buchstabe für Buchstabe (35 ms Versatz).
- **Hover (nur Maus):** Magnet-Buttons (Katalog Nr. 15), Tickets heben sich und kippen leicht.
- **Akzent:** Glut-Orange heißt immer „hier klicken / bestellen“.
- **Technik:** pro Frame nur `transform`, `opacity` und im Schnitt `clip-path`. Ein rAF-Loop mit weichem Nachlauf (lerp 0,12 Desktop / 0,22 Handy), der pausiert, sobald der Film aus dem Bild ist. Keine Bibliothek, kein CDN.

### Handy-Regeln
- Getestet bei 390 × 844: `scrollWidth = 390`, keine JS-Fehler. Desktop 1440 × 900 ebenso.
- Spieß unten rechts (47svh hoch, leicht angeschnitten), Text oben links mit Schatten zur Lesbarkeit, Untertitel links unten neben dem Spieß.
- Film kürzer (500vh), 3 statt 4 Scheiben je Schnitt, HUD ohne Szenennamen, kein „Film überspringen“ (dafür die Daumenleiste).
- **Daumenleiste** unten (Route · Karte · **Anrufen**) erscheint nach dem ersten Bildschirm. Buttons ≥ 48 px.
- Leuchttafel: Wörter brechen nur zwischen Wörtern, Kacheln 16 px.
- **Reduzierte Bewegung:** kein Sticky-Film, die sechs Szenen stehen untereinander als normale Abschnitte. Am Desktop steht der fertige Spieß (mit gefüllter Pita, Papier und Sticker) daneben, auf dem Handy wird er ausgeblendet. Keine Schnitte, kein Korn, kein Lauflicht-Blinken, alle Reveals sofort sichtbar. Screenshots `screenshot-*-ruhig-reduced-motion.png`.
- Ohne JavaScript: Szene 1 ist sichtbar, alle Abschnitte nach dem Film sind voll lesbar.

### Bildbedarf (für den echten Bau)
Der Prototyp kommt ohne Fotos aus (Hinweis „Illustration · Fotos folgen“ im Film). Mit Fotos wird es stärker:
- **Der echte Spieß am Grill**, frontal, warmes Licht, gern als 3–5-Sekunden-Video (stumm, ≤ 1,5 MB, WebM/MP4, max. 1024 px). Es kann in Szene 2 als „Insert“ aufblenden.
- Gyros Pita und Gyros Teller von oben (Szene 3, Karte)
- Laden außen mit Schild und die Terrasse (Szene 4)
- Award-Urkunde oder Aufkleber, falls vorhanden (Szene 5, nur mit Freigabe der Award-Grafik)
- Logo (dann Wortmarke, Papier-Aufdruck und Klappe anpassen)
- Formate: WebP, max. 1600 px, im Film max. 1024 px, Lazy-Loading.

### Prototyp & Screenshots
- Prototyp: `material/prototyp-kino/index.html` (läuft offline, Schriften in `fonts/`)
- Desktop (1440 × 900): `screenshot-desktop-1-vorspann.png`, `-2-spiess`, `-3-schnitt-mitten` (Schnittlinie im Bild), `-4-pita`, `-5-treffpunkt`, `-6-winner` (Papier + Sticker), `-7-abspann`, `-z-karte`, `-z-lorbeer`, `-z-kasse`, `-z-ende`, `-ruhig-reduced-motion`
- Handy (390 × 844): dieselben Namen mit `screenshot-handy-…`

## Quellen
- `00-briefing.md` (inkl. Nachtrag), `01-recherche.md`: Name, Adresse, Telefon, Mail, Bedeutung „Treffpunkt“, Eigenformulierung „im Herzen der KTV“, seit Februar 2019, City Winner 2026 / Landessieger MV / Finale 2024 (Nordkurier), Uber-Eats-/Wolt-Preise (Stand 2026), Bewertungsschnitte, Merkmale, Öffnungszeiten laut eigener Website, Plattform-Links
- `kunden/hotel-pension-pastow/03-design*.md` (zur Abgrenzung gelesen)
- Tims Skills `tims-effekte` (Katalog Nr. 2, 15, 24, Öffnungszeiten-Live-Status) und `tims-webseiten-stil`
- Schriften: npm `@fontsource-variable/anybody`, `@fontsource-variable/instrument-sans`, `@fontsource/ibm-plex-mono`, `@fontsource/gfs-didot`

## Unsicher / Platzhalter
- **Farben und Schriften sind ein Vorschlag.** Sobald Logo und Hausfarben da sind, werden Glut und Pita angepasst. Die Spieß-Illustration bleibt farblich davon unabhängig.
- **Preise:** Plattformpreise (Uber Eats, Gyros Metaxa laut Wolt), gekennzeichnet. Die Ladenpreise kennt nur der Inhaber.
- **Öffnungszeiten:** laut eigener Website, mit Hinweis auf widersprüchliche Quellen. Der Live-Status rechnet damit, also erst nach Bestätigung live schalten.
- **Bewertungsschnitte:** aus Suchauszügen, Stand 2026, vor Livegang prüfen. Keine Zitate, zwei `[FEHLT]`-Plätze.
- **Griechische Zeilen** (Το Στέκι, Γύρος, Πίτα γύρος, Στο Στέκι, Βραβείο, Καλή όρεξη!, Τέλος.) sind gängige Wörter. Trotzdem bitte vom Inhaber gegenlesen lassen, ob er sie so mag. „Gýros – das Gedrehte“ ist die übliche Wortherkunft.
- Uber-Eats-/Wolt-Links: `[PRÜFEN]` (aus der Recherche, nicht selbst geöffnet).
- Impressum: Name laut altem Impressum, Rechtsform/USt-IdNr. und Datenschutz `[FEHLT]`. Die Online-Abholbestellung ist als `[OFFEN]` markiert.

## Für Kollegen
- **Webentwickler:** Der Prototyp ist eine Datei ohne Abhängigkeiten. Szenen sind `<article class="scene">`, die Klone für die untere Schnitt-Hälfte erzeugt das Skript (`aria-hidden`, `inert`, h1/h2 werden zu `p`). Neue Szene = neues `article` plus `CUTS` anpassen (= Szenen − 1). Die Erzähl-Schwellen für Pita/Tomate/Papier/Sticker stehen in `render()` als `seg`-Werte. Für Netlify einfach den Ordner `prototyp-kino` hochladen. Impressum und Datenschutz als eigene Seiten ergänzen.
- **Texter:** Untertitel max. 2 Zeilen auf dem Handy, Ton locker (KTV, „Treffpunkt“), Sie-Form in Handlungsaufforderungen. „Restaurant des Jahres“ nirgends verwenden.
- **Vertrieb/Pitch:** Auf dem Handy des Inhabers langsam scrollen und beim ersten Schnitt kurz anhalten: „Jeder Abschnitt ist ein Schnitt an Ihrem Spieß. Am Ende liegt eine fertige Pita mit Ihrem Award drauf, und der nächste Daumendruck ruft bei Ihnen an, ohne App-Provision.“
- **Tester:** Bitte das Zurück-Scrollen durch die Schnitte prüfen (Scheiben müssen zurückspringen), außerdem iPhone Safari (`100svh`, `clip-path` auf Artikel) und `prefers-reduced-motion`.
