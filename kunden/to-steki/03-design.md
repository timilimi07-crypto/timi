> Vom Chef gewählt am 2026-12-21 (Tim unterwegs, komplett automatisch): Variante RETRO/LOKALKOLORIT (Rolltor + Neon + Steckbuchstaben-Menütafel). Begründung: stärkste eigene Identität, Menütafel mit aktuellen Preisen trifft genau den Pitch (alte Seite zeigt alte Preise), Bestellen/Anrufen sofort sichtbar. Übernahme aus SPIELERISCH: an der Menütafel je Gericht ein „Anrufen & abholen“-Bon (Abholung ohne Plattform-Provision). Anrede einheitlich: Sie (Slogan darf locker bleiben, Texter entscheidet). Prototyp: material/prototyp-retro/index.html

# 03 – Design „RETRO / Lokalkolorit“: To Steki
Stand: 2026-12-21 · von: Webdesigner (Design-Wettbewerb, Richtung Retro/Lokalkolorit)

## Ergebnis

### Leitgedanke
„Steki“ heißt Treffpunkt oder Stammlokal. Die Seite soll sich deshalb nicht wie eine Restaurant-Website anfühlen, sondern wie der Imbiss selbst, nur abends um acht in der KTV: **Rolltor hoch, Leuchtreklame an, Karte an die Stecktafel.** Alles bewegt sich wie echte Imbiss-Mechanik: Es rollt, flackert, klackt, wird gesteckt und zählt hoch. Der Pitch-Satz passt dazu: Auf der alten Seite stehen noch die alten Preise. Hier steckt die Karte jedes Mal frisch.

### Drei Ideen
| | Idee | Kurz |
|---|---|---|
| **Sicher** | *Neon und Kreidetafel* | Eine Leuchtreklame „TO STEKI“ zündet beim Laden flackernd, die Speisekarte steht wie handgemalt auf einer Kreidetafel, und die Abschnitte blenden ruhig ein. Funktioniert, aber das sieht man bei jedem zweiten Street-Food-Laden. |
| **Mutig (gewählt)** | **„Rolltor hoch – Karte stecken“** | Im Hero rollt ein Blech-Rolltor hoch, dahinter zündet die Leuchtreklame (lateinisch rot, griechisch „Το Στέκι“ in Oliv-Neon). Signature-Effekt ist eine echte **Steckbuchstaben-Tafel**: Die Buchstaben liegen als wilder Haufen in der „Buchstabenkiste“ und fliegen beim Scrollen einzeln an ihren Platz in den Rillen, leicht schief, wie von Hand gesteckt, bis die komplette Karte mit Preisen dasteht. Dazu kommen die Abholnummer als rote LED-Anzeige und ein echtes „OFFEN/ZU“-Neonschild, das nach der echten Uhrzeit leuchtet. |
| **Verrückt** | *Der Spieß dreht sich* | Die ganze Seite ist ein senkrechter Gyros-Spieß in 3D. Scrollen dreht ihn, jeder Abschnitt ist eine „abgesäbelte“ Scheibe, die in eine Pita fällt. Das ist lustig, aber in 3D schwer, auf dem Handy teuer und als Bild schnell unappetitlich. Wirkt eher nach Gag als nach Stammlokal. |

**Warum die mutige Idee:** Sie kommt direkt aus dem Laden und aus dem Verkaufsargument. Rolltor, Leuchtreklame, Stecktafel und Abholnummer kennt jeder aus seinem Stammimbiss. Das ist das Lokalkolorit, das der Name verspricht. Die Stecktafel zeigt nebenbei die eigentliche Botschaft an den Inhaber: Die Preise sind immer aktuell, anders als auf der alten Seite (Gyros Pita 8,00 €). Technisch läuft alles nur über transform und opacity, ohne WebGL, also flüssig auf Mittelklasse-Handys. Keiner der Pastow-Entwürfe (Horizont, Kamerafahrt, Frühstücks-Physik) wird wiederholt.

### Prototyp (lauffähig)
- **Datei:** `kunden/to-steki/material/prototyp-retro/index.html` (eine Datei, Schriften in `fonts/`, GSAP 3.13.0 lokal in `js/`, kein CDN)
- Testparameter für den Öffnungsstatus: `?zeit=1-0800` (Wochentag 0=So … 6=Sa, Uhrzeit HHMM), z. B. `?zeit=3-1930`
- **Screenshots** in `kunden/to-steki/material/prototyp-retro/screenshots/`:
  - Desktop 1440: `desktop-1-hero.png`, `desktop-2-tafel-anfang.png` (Buchstaben in der Kiste), `desktop-3-tafel-mitte.png` (fliegen), `desktop-4-tafel-fertig.png`, `desktop-5-kaesten.png`, `desktop-6-abholen.png`, `desktop-7-laden.png`
  - Handy 390: `handy-1-hero.png` bis `handy-7-laden.png` (gleiche Reihenfolge), `handy-8-hero-geschlossen.png` (Rolltor bleibt halb unten, Zettel „Gerade zu · heute ab 11:00“), `handy-9-ruhig-tafel.png` (prefers-reduced-motion)
- Geprüft: keine Überbreite (scrollWidth = Viewport bei 390 und 1440), keine JS-Fehler, Pin-Ende sauber.

### Wortmarke und Identität (VORSCHLAG, kein Kundenmaterial)
Es gibt kein Logo und keine Hausfarben (siehe `01-recherche.md`). Der Vorschlag nutzt nur den Namen:
- **Wortmarke:** „TO STEKI“ in Bungee (Leuchtkasten-Schrift), daneben klein „Το Στέκι“ in griechischen Buchstaben (Comfortaa, Oliv). Als Leuchtreklame dieselbe Marke in Bungee Hairline, einer einlinigen Schrift, die wie gebogene Neonröhren wirkt.
- Bewusst **kein** Blau-Weiß, keine Säulen und kein Mäander. „Griechisch“ entsteht über die griechische Schreibweise des Namens und über Oliv-Neon.
- Sobald der Kunde Logo oder Fotos vom Laden liefert (Schild, Markise, echte Tafel), wird die Inszenierung darauf umgebaut. Hat der Laden zum Beispiel eine echte Markise in anderer Farbe, wird sie übernommen.

### Design-Tokens (Vorschlag)
| Token | Wert | Einsatz |
|---|---|---|
| `--nacht` | `#120D0B` | Grundfläche (warmes Schwarz, Abend in der KTV) |
| `--asphalt` | `#1E1714` | Abschnitt Stecktafel |
| `--filz` / `--rille` | `#1A1817` / `#0C0B0B` | Stecktafel, Rillen 7 px + 1 px |
| `--buchstabe` | `#F3EEE4` | Steckbuchstaben, Text auf dunkel |
| `--neon` | `#FF2E3B` | Leuchtreklame, Hauptbutton, Cursor |
| `--oliv` | `#C9F24E` | griechische Neon-Zeile, „OFFEN“, Live-Punkt |
| `--pita` | `#F2B13A` | Zettel, Sticker, Preise, Platzhalter-Marker |
| `--ketchup` | `#D7261E` | Markise, Abholen-Abschnitt, Akzent auf Papier |
| `--papier` | `#F1E6D2` | helle Abschnitte (Butterbrotpapier) |
| `--blech` | Verlauf `#5d6166`–`#b9bdc2` | Rolltor-Lamellen (CSS, kein Bild) |

**Schriften (lokal, alle OFL, aus npm @fontsource):** Bungee (Überschriften, Buttons), Bungee Hairline (Neon), Archivo variabel mit Breitenachse (Fließtext; Stecktafel mit `font-stretch:75%`, Gewicht 640), Permanent Marker (handgeschriebene Zettel), Comfortaa 700 nur für die griechische Zeile.
**Radien:** Buttons als Pille, Karten 14 px. **Easing:** `--ease-klack: cubic-bezier(.2,1.4,.4,1)` (leichtes Überschwingen wie ein Schalter).

### Abschnitte und Effekte
| # | Abschnitt | Inhalt (echtes HTML) | Effekt |
|---|---|---|---|
| 0 | Kopfleiste + Daumenleiste | Wortmarke, Live-Pille „Geöffnet/Gerade zu“. Auf dem Handy feste Leiste unten: Anrufen · Route · Bestellen | Live-Punkt leuchtet oliv oder rot |
| 1 | **Hero „Rolltor“** | H1 „Das griechische Imbisslokal im Herzen der KTV.“ (Formulierung der eigenen Website), Satz mit seit Februar 2019 / Barnstorfer Weg 3 / City Winner, Buttons Telefon und Karte | Markise mit Bogenkante (CSS-Maske). Rolltor fährt beim Laden hoch, hakt kurz und rastet ein (GSAP-Timeline). Danach zündet „TO STEKI“ Buchstabe für Buchstabe flackernd, ein Buchstabe brummt dauerhaft leicht. **Ist der Laden zu, bleibt das Tor halb unten** und ein Zettel zeigt „Gerade zu · heute ab 11:00“. Beim Scrollen fährt das Tor ganz hoch, das Schild zoomt leicht heran. |
| 2 | LED-Laufband | City Winner 2026, Landessieger MV, Finale 2024, 4,8 bei Uber Eats | Punktraster-LED, Richtung und Tempo folgen dem Scroll |
| 3 | „Steki = Treffpunkt“ (Papier) | Lexikonzeile „στέκι – Treffpunkt, Stammlokal“, Riesensatz „Dein Stammimbiss in der KTV.“, 4 Faktenkarten mit Quelle | Wörter springen einzeln hoch (back-Ease), Karten gleiten gestaffelt ein |
| 4 | **SIGNATURE: Stecktafel** | Speisekarte, 9 Gerichte mit Preisen, jede Zeile mit `aria-label` lesbar, Zettel „Preise wie bei Uber Eats, Stand 2026. Ladenpreise folgen! [PRÜFEN]“, Buttons Anrufen und Uber Eats | Abschnitt wird gepinnt (Desktop 170 %, Handy 110 % Scrollweg). Alle Buchstaben starten als Haufen in der Kiste (Position wird live gemessen, damit es auf jeder Breite passt) und fliegen gestaffelt mit Drehung an ihren Platz. Endlage leicht schief (±1,6°). Am Schluss klebt der Zettel auf. Desktop-Hover: Die Zeile hüpft. |
| 5 | Leuchtkästen „Am meisten gelobt: das Gyros“ | 4 nummerierte Foto-Leuchtkästen wie über einem Imbisstresen (Gyros Pita, Teller 1, Choriatiki, Feta Fournou) mit Preis, darunter Bewertungsdurchschnitte mit Quelle und Stand | Kästen schalten nacheinander mit Doppel-Klack an (opacity). **Fotos fehlen:** gestreifte, beschriftete Platzhalter „Foto vom Kunden folgt“ |
| 6 | Abholen (Ketchup-Rot) | „Anrufen. Abholen. Reinbeißen.“, Buttons Telefon, Uber Eats, Wolt | Rote LED-Abholnummer springt von 000 auf 001 und blinkt wie am Tresen |
| 7 | Laden-Karte (Papier) | Adresse, Zeiten-Tabelle (heutiger Tag rot), Route, Telefon, E-Mail | Neon-Schild „OFFEN“ (oliv) oder „ZU“ (rot) nach echter Uhrzeit Europe/Berlin, mit Restzeit („noch 2 Std. 30 Min.“). Es zündet beim Reinscrollen. |
| 8 | Footer | Riesen-Wortmarke als Kontur, Kontakt, Impressum/Datenschutz | Wortmarke läuft beim Scrollen seitlich |

### Bewegungssprache „Imbiss-Mechanik“
- **Rollen** (Tor), **Zünden/Flackern** (Neon, nur opacity mit steps), **Stecken** (Buchstaben), **Klacken** (Leuchtkästen, Buttons mit leichtem Kipp-Hover −1,5°), **Zählen** (LED).
- Kein weiches Schweben, sondern kurze, mechanische Bewegungen mit Überschwingen (`--ease-klack`, `back.out`).
- Cursor (nur Maus): roter Neonpunkt, über Links und Tafelzeilen wird er zum Ring.
- Pro Abschnitt höchstens zwei Effektarten.

### Handy-Regeln
- Mobile first. Daumenleiste unten (Höhe 50 px je Button) mit Anrufen, Route und Bestellen (Sprung zu #abholen).
- Stecktafel: Schrift `clamp(15px, 4.5vw, 29px)`, damit „HACKFLEISCHBÄLLCHEN 16,20“ in 390 px passt. Pin auf 110 % verkürzt, Stagger kürzer (0,012). Rund 220 Buchstaben-Spans, nur transform. Läuft im Test flüssig.
- Rolltor und Neon sind reines CSS, keine Bilder, kein Canvas.
- `prefers-reduced-motion`: Tor ausgeblendet, Neon brennt ruhig, Tafel steht fertig, Laufband steht, Leuchtkästen an (siehe `handy-9-ruhig-tafel.png`).
- Ohne JS ist alles sichtbar (Startzustände nur mit Klasse `js`).

### Echte Links (im Prototyp eingebaut)
- Anrufen `tel:+4938151088900` · E-Mail `mailto:info@tosteki-rostock.de`
- Route `https://www.google.com/maps/search/?api=1&query=To+Steki+Barnstorfer+Weg+3+18057+Rostock`
- Uber Eats `https://www.ubereats.com/de/store/to-steki-griechisches-imbisslokal/-P-lYZWbXDeTVWzyg9jcWw` [PRÜFEN]
- Wolt `https://wolt.com/de/deu/rostock/restaurant/to-steki-griechisches-imbisslokal` [PRÜFEN]
- Kein Instagram-Link (nicht gefunden).

### Bildbedarf
1. Gyros Pita, Gyros Teller 1, Salat Choriatiki, Feta Fournou: je ein Foto im Hochformat 4:5, gern von oben oder schräg auf dem Tresen. WebP, 800 px breit.
2. Ladenfront oder Leuchtschild (falls vorhanden): Dann wird die gezeichnete Fassade daran angepasst, also Markisenfarbe und Schrift des echten Schilds.
3. Optional die Terrasse im Sommer für einen späteren Abschnitt „Draußen sitzen“.
Keine Stockfotos verwenden, die wie das eigene Essen wirken.

## Quellen
- Alle Fakten, Preise und Links aus `kunden/to-steki/01-recherche.md` (Uber Eats/Wolt 2026, Nordkurier Juli 2026, eigene Website laut Suchauszug, Bewertungsportale).
- Schriften: npm @fontsource/bungee, @fontsource/bungee-hairline, @fontsource-variable/archivo, @fontsource/permanent-marker, @fontsource/comfortaa (SIL Open Font License). GSAP 3.13.0 über npm (kostenlos, auch kommerziell).
- Effekt-Grundlagen aus Tims Baukasten (tims-effekte: Laufband nach Scrollrichtung Nr. 13, Riesen-Wortmarke Nr. 24, Live-Öffnungsstatus). Rolltor, Stecktafel, Leuchtkästen und LED-Abholnummer sind neu.

## Unsicher / Platzhalter
- **Farben, Wortmarke, Schriften: Vorschlag**, solange der Kunde kein Logo liefert.
- **Preise:** Plattformpreise Uber Eats (Metaxasoße laut Wolt), Stand 2026. Ladenpreise wahrscheinlich anders, im Prototyp per Zettel „[PRÜFEN]“ markiert. „Gef. Weinblätter“ ist auf der Tafel aus Platzgründen abgekürzt, im `aria-label` steht der volle Name.
- **Öffnungszeiten:** von der eigenen Website (Mo–Sa 11–22, So 12–22), Quellen widersprechen sich, auf der Seite als „vom Kunden bestätigen“ markiert.
- **Telefonische Vorbestellung zur Abholung:** nicht bestätigt, im Abschnitt 6 markiert.
- **Terrasse, Mittagstisch, Kartenzahlung:** aus Verzeichnissen, als „bestätigen“ markiert.
- **Bewertungen:** nur Durchschnittswerte mit Quelle. Google-Bewertungen fehlen (Platzhalter). Keine Zitate.
- „Dein Stammimbiss in der KTV.“ ist ein Werbesatz, abgeleitet aus der Bedeutung des Namens, keine Tatsachenbehauptung. Er duzt, der Rest der Seite siezt. Das ist im Imbiss-Ton gewollt, kann aber der Texter vereinheitlichen.

## Für Kollegen
- **Webentwickler:** Den Prototyp als Basis nehmen. Die Tafel-Daten stehen im Array `KARTE` im Script, neue Preise also nur dort ändern. Wichtig: Die Kisten-Positionen werden in `onRefreshInit` neu gemessen und nach `document.fonts.ready` aktualisiert. Ohne das landen die Buchstaben neben der Kiste. Die Zeilen brauchen `z-index` über der Kiste. Impressum und Datenschutz fehlen noch als Unterseiten (Footer-Links sind `#`). Vegetarische Gerichte (Pita Veggie, Gigantes, Pita Knoblauch) nachtragen, sobald Preise da sind.
- **Texter:** Tonfall locker, Imbiss. Belegte Bausteine siehe Recherche. „Anrufen. Abholen. Reinbeißen.“ kann bleiben.
- **Vertrieb / Chef:** Die Stecktafel ist das Gesprächsthema im Pitch: „Ihre Karte steckt hier immer frisch, auf der alten Seite steht die Pita noch für 8 €.“ Den geschlossenen Zustand zeigen (`?zeit=1-0800`). Das Rolltor bleibt halb unten, das versteht jeder Inhaber sofort.
- **brauche-vom-kunden.md:** Fotos von Fassade und Schild ergänzen (für die gezeichnete Fassade). Ist dort schon unter „Eigene Fotos“ erfasst, deshalb nichts Neues angehängt.
