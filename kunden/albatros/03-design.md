> **Chef, 27.12.2026: Tim hat diesen Entwurf gewählt („Spielt den Namen“).** Basis: material/prototyp-spielerisch/.
> Beim Bau: echte Unterseiten /speisekarte/, /feiern/, /kontakt/, /impressum/, /datenschutz/ und 404. Links im Menü führen auf diese Seiten. Der Tischplaner soll auch auf /feiern/ laufen. „Genau daher kommt unser Name“ ist nicht belegt und muss weg; erlaubt ist nur, was ein Albatros beim Golf ist. „100 Plätze“ steht nur in der Presse: als [PRÜFEN] führen. /feiern/ soll für Hochzeiten etwas festlicher wirken (Abendlicht, Lichterketten).

# 03 – Design Albatros, Richtung SPIELERISCH: „Spielt den Namen“

Stand: 27.12.2026. Prototyp: `material/prototyp-spielerisch/index.html` (Doppelklick genügt, keine externen Anfragen).

# Ergebnis

## 1. Drei Ideen
1. **Sicher – „Scorekarte“:** Die Anfrage für Feier und Tisch sieht aus wie eine Golf-Scorekarte und wird mit Bleistift ausgefüllt. Das ist nützlich und sofort verständlich, trägt aber keinen Hero. *Als Anfrageformular übernommen.*
2. **Mutig – „Spielt den Namen“ (gewählt):** Das Wort ALBATROS steht als 3D-Minigolfbahn auf dem Rasen. Die Buchstaben sind echte Hindernisse, das O ist ein Teller mit Loch, die Fahnenstange eine Gabel. Wer mit zwei Schlägen einlocht, spielt auf Par 5 einen Albatros und versteht den Namen.
3. **Verrückt – „Ein Flug, eine Seite“:** Ein Albatros mit voller Spannweite segelt durch die ganze Seite, sein Schatten deckt Inhalte auf. Schön, erklärt Nicht-Golfern aber weder das Restaurant noch die Feier. *Übernommen: der Vogel fliegt nach dem Einlochen und einmal beim Scrollen.*

**Warum Nr. 2:** Der Name kommt aus dem Golf, das Haus will aber alle einladen. Minigolf kann jeder. Teller und Gabel sagen in einer Sekunde „Restaurant“. Außerdem passt es zur Minigolfanlage, deren Eröffnung für den 1. April 2027 angekündigt ist (Recherche 8, Suchauszug). Der Effekt funktioniert ohne ein einziges Foto.

**Abgrenzung:** Kein Kunde hatte bisher ein spielbares 3D-Wort. Mokkas Entwurf „Die Tafel wächst“ (nicht umgesetzt) ist am nächsten am Tischplaner. Hier rollen jedoch Bälle als Gäste auf ihre Plätze, und die Besucher bestimmen die Zahl.

## 2. Signature-Effekt in drei Akten
| Akt | Was passiert | Auslöser |
|---|---|---|
| 1 Tag | Ball zurückziehen, gepunktete Linie zeigt den Weg samt Bande, loslassen. Kollision gegen die echten Buchstabenkonturen | Finger, Maus, Tastatur oder „Vormachen“ |
| 2 Abend | Ball fällt in den Teller, Gabel und Buchstaben hüpfen, Lichterketten fahren hoch, ein Albatros zieht mit Schatten über den Platz | Einlochen **oder** Scrollen |
| 3 Fest | Buchstaben versinken, gelbe Tische wachsen aus dem Rasen. Jeder Gast ist ein Golfball und rollt auf ein Tee am Tisch. Regler 2–100, runde Tische oder lange Tafel | Scrollen, dann Regler |

Golfbegriffe: 1 Schlag = Ass/Kondor, 2 = Albatros, 3 = Eagle, 4 = Birdie, 5 = Par. Ab 6: „Drin ist drin!“. Keine Gewinne oder Rabatte versprechen.

**Technik:** three.js 0.170, zu einer Datei gebündelt (`js/feld.js`, 544 KB, gepackt etwa 147 KB). Physik selbst geschrieben: Kreis gegen Strecken, 240 Schritte pro Sekunde, Reibung 8,5, Prallfaktor 0,72. Buchstabenformen aus der Schrift in `src/glyphs.json`. Alles Wiederholte (Bäume, Gäste, Teller, Tees, Lampen) ist instanziert. Schatten werden nur bei Bewegung neu berechnet, außerhalb des Bildes ruht die Darstellung. Quelle `src/main.js`, bauen mit `src/bauen.sh`; HTML kommt aus `src/seiten.py`.

## 3. Design-Tokens
Es gibt ein Logo, das hier nicht ladbar war. Die Farben sind deshalb **vorläufig** und werden nach Erhalt angepasst (`:root` in `stil.css`, Konstante `C` in `main.js`). Der Name steht als reine Schrift.

| Token | Wert | Einsatz |
|---|---|---|
| Wald | `#0b3a2b` | Text, dunkle Flächen |
| Grün / Rough | `#1c7a4a` / `#15603f` | Flächen, Bühne |
| Hellgrün | `#d7efd3` | Raum der Scorekarte |
| Gelb | `#ffd02e`, Kante `#e8890c` | Buchstaben, Tische, Hauptknopf (Text immer in Wald) |
| Rot | `#d2321a` | nur Wimpel, Tees, Striche |
| Weiß | `#ffffff` | Bälle, Teller, Bande, Karten |

- **Anybody** (variabel, 800–900, Breite 66–88 %): Überschriften, Name, Zahlen. **Familjen Grotesk**: Text und Bedienung. **Shantell Sans**: nur „von Hand Geschriebenes“ (Einträge der Scorekarte, Ballnamen). Alle lokal, OFL-Lizenzen liegen in `fonts/`.
- Überschriften linksbündig, `clamp(40px, 6.6vw, 104px)`. Fließtext 18 px, Handy 17 px.
- Knöpfe als Pillen mit 5 px Unterkante, sie drücken sich beim Tippen ein. Bahnen haben weiße Banden, die Scorekarte ist kantig wie Papier.

## 4. Abschnitte der Startseite
| Nr. | Abschnitt | Inhalt | Bewegung |
|---|---|---|---|
| 1 | Hero | „Das Restaurant am Golfplatz Warnemünde. Schläger braucht Ihr nicht.“, Tisch reservieren, Feier planen | Akt 1 und 2 |
| 2 | Feierplaner | „Jeder Gast ein Ball. Wie viele seid Ihr?“, Regler, Tischform, Anlass (auf dem Handy erst in der Scorekarte) | Akt 3 |
| 3 | Scorekarte | Umschalter Feier/Tisch, sechs Felder. Zahl und Anlass kommen aus dem Planer. Öffnet eine fertige E-Mail | Ausgefülltes Feld wird mit Stift umkringelt, wie ein Birdie |
| 4 | Was Ihr braucht | Platzreife, Mitgliedschaft, Schläger, Polohemd durchgestrichen, Hunger eingekreist | Striche ziehen sich einmal |
| 5 | Wie weit reicht der Hunger? | Drei Bahnen: Snack, dazwischen, Menü. Link zur Karte | Ball rollt einmal je Bahn |
| 6 | Team | Janett, Maria, Fabi mit Originalzitat | Gezeichnete Bälle mit Namen, rollen beim Darüberfahren |
| 7 | Kontakt | Adresse, Telefon, Route, Zeiten | Öffnungsstatus nach deutscher Zeit |

**Bewegungssprache:** Alles rollt, fällt oder wird gezeichnet. Kein allgemeines Einblenden von unten, kein eigener Mauszeiger.

## 5. Unterseiten
Das Menü führt auf echte Seiten, nicht zu Scrollmarken. Alle drei liegen als Skizze im Prototyp.

```
[Albatros        Speisekarte  Feiern  Kontakt  Tel]
KARTE  <- gelbes Wort mit orangener Kante auf Grün, nur CSS, kein 3D
Ein Satz
╭──────── weiße Bande, Rasenkante ────────╮
Inhalt auf Weiß / Hellgrün
```
- **/speisekarte/**: Gliederung kurze, mittlere, lange Bahn. Einfache Liste mit Preis rechts, Allergene darunter. Keine Effekte, schnell lesbar am Tisch.
- **/feiern/**: Scorekarte direkt oben, danach Räume, Platzzahlen, Menüs. Der 3D-Planer kann hier später mit eigenem Startzustand (Akt 3) stehen; im Prototyp gibt es ihn nur auf der Startseite.
- **/kontakt/**: Zeiten, Status, Route, Impressum und Datenschutz (später besser eigene Seiten).
- Im Prototyp enden Links auf `index.html`, damit sie per Doppelklick laufen. Live genügen `/speisekarte/` usw.

## 6. Handy und Zugänglichkeit
- Name in zwei Zeilen (ALBA/TROS), dadurch große Buchstaben und viel Platz zum Zielen in Daumennähe.
- **Keine Scroll-Falle:** Nur der Ball (88 px) fängt den Finger. Wischen auf dem übrigen Feld scrollt normal; per Touch-Ereignissen geprüft.
- Untere Leiste: Anrufen, Tisch, Route.
- Pixeldichte höchstens 1,75, kleinere Schattenkarte.
- **Tastatur:** Ball anspringen, links/rechts zielt, hoch/runter ändert die Kraft, Eingabe schlägt. Regler und Formular sind normale Bedienelemente.
- **Weniger Bewegung:** Kein Vogel, kein Hüpfen, keine Kamerafahrt. Tag und Abend wechseln direkt, Gäste sitzen sofort. Nur der selbst geschlagene Ball rollt.
- **Ohne WebGL:** Name erscheint als große Schrift, alles andere funktioniert.
- Spielen ist nie nötig: Kontakt, Zeiten, Anfrage und Menü stehen als HTML daneben.

## 7. Geprüft
Chromium mit 1440 × 900 und 390 × 844: kein Querscrollen auf Start- und Unterseiten, keine externen Anfragen. Einlochen, Touch-Schlag, Tastaturschlag, Formularfehler und fertige Anfrage getestet, dazu 360 × 640, weniger Bewegung und ohne WebGL angesehen.

Screenshots in `material/prototyp-spielerisch/screenshots/`, jeweils `1440-` und `390-`: `1-hero`, `2-zielen`, `3-eingelocht`, `4-uebergang`, `5-planer`, `6-tafel`, `ganze-seite` (aus Einzelbildern zusammengesetzt), `unterseite-…`.

# Quellen
`00-briefing.md`, `01-recherche.md` (G1, G2, G4, S1, S2, S11), Design-Dateien der früheren Kunden. Schriften: Fontsource-Pakete, OFL. three.js: MIT.

# Unsicher / Platzhalter
- **[FEHLT]** Logo und Hausfarben, Gerichte, Preise, Allergene, Teamfoto, Höchstzahl für geschlossene Feiern, Impressum, Datenschutz. Im Entwurf gestrichelt umrandet, außer Logo und Farben.
- **[PRÜFEN]** 100 Plätze drinnen und 100 draußen stammen aus Pressemeldungen und stehen so auf der Seite.
- **[PRÜFEN]** Tischformen und Lichterketten sind Illustration, kein Versprechen. Hinweis zu den Tischen steht unter dem Planer.
- Auf einem echten Mittelklasse-Handy ist die Bildrate **nicht gemessen**; hier lief nur ein Software-Renderer.
- Die Anfrage nutzt das Mailprogramm. Wer keines eingerichtet hat, braucht das Telefon. Live besser ein echtes Formular.

# Für Kollegen
- **Entwicklung:** Zuerst auf einem echten Android-Gerät testen. Ruckelt es: Pixeldichte auf 1,25 senken, dann Baumzahl (230) halbieren. Die Leiste unten trägt `opacity:.999` gegen einen Darstellungsfehler im Test-Browser (Streifen über dem Canvas).
- **Texte:** Albatros nicht als heimischen Vogel beschreiben. „Schläger braucht Ihr nicht“ ist der rote Faden für Nicht-Golfer.
- **Vertrieb:** Im Termin das Handy übergeben und „Zieh mal am Ball“ sagen. Zur Sicherheit gibt es „Vormachen“.
