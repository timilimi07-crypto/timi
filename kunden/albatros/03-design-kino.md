# 03 – Design „KINO“: Unter den Flügeln wird es Abend
Stand: 27.12.2026 · Webdesigner im Design-Wettbewerb, Richtung KINO

# Ergebnis

## Die Idee in einem Satz
Man schaut senkrecht von oben auf Grün und Terrasse, und der Schatten eines Albatros zieht darüber: **Innerhalb der Flügel gilt eine andere Tageszeit.** Mittags ist unter ihnen schon Abend, dann wächst der Schatten über das ganze Bild, und am Ende landet er auf der Terrasse und **wird zur Festtafel in Form eines Albatros**.

## Drei Ideen
1. **Sicher – „Ein Tag auf der Terrasse“:** Drei fixierte Bilder (Mittag, Abend, Fest) blenden beim Scrollen ineinander. Schön, aber eine Überblendung kennt jeder.
2. **Mutig – „Unter den Flügeln wird es Abend“ (gewählt):** Der Name des Hauses wird zum Schnittwerkzeug des Films. Eine feste Kamera, ein Ort, drei Tageszeiten, und nur der Schatten entscheidet, welche wo gilt.
3. **Verrückt – „Flugsimulator“:** Man steuert den Vogel per Handyneigung über alle 27 Löcher und landet auf seinem Tisch. Lustig, aber der Weg zur Anfrage wird lang, und die Neigung braucht auf dem iPhone eine Erlaubnis.

**Warum Nr. 2:** Der Gast fühlt, was das Lokal ausmacht: Blick auf den Platz, Abendlicht, eine lange Tafel. Der Film endet genau beim Hauptziel, der Feier. Der Vogel erscheint nur als Umriss und Schatten, nie als heimischer Ostseevogel. Vom Meer ist nichts zu sehen.

**Abgrenzung:** keine Kamerafahrt, keine Wellenlinien, keine Physik (Pastow), keine gezeichnete Linie (Mokka), kein Abriss und keine Glut (Diyar), kein diagonaler Schnitt mit zwei Hälften (To Steki).

## Signature-Effekt (gebaut, `film.js`)
- **Bilder:** Eine eigene 3D-Szene (Blender/Cycles) wurde aus derselben Kamera dreimal gerendert: Mittag, Abend, Nacht. Quer 16:9 und hoch 1:2 sind getrennt komponiert, nicht nur beschnitten. Die schwere Arbeit steckt im Bild, das Handy mischt nur noch.
- **Mischer:** Ein kleiner WebGL-Shader ohne Bibliothek. Die Silhouette liegt als Distanzfeld vor (`schwinge-sdf.png`, 520 × 260). Dadurch kann der Umriss weich wachsen, statt nur größer zu werden. Ein Höhenbild (`tiefe-*.webp`) gibt den Baumkronen leichte Tiefe.
- **Kein WebGL oder ruhige Bewegung eingestellt:** drei stehende Vollbilder untereinander, gleicher Text, gleiche Knöpfe.

| Scroll | Was passiert | Text (echtes HTML) |
|---|---|---|
| 0–7 % | Schatten kreist. Er folgt der Maus, am Handy dem Fingertipp. In den Flügeln brennen schon die Lampen | H1 **Albatros**, „Auf dem Platz ist ein Albatros extrem selten. Bei uns gibt es ihn Mittwoch bis Sonntag ab 12 Uhr.“ Tisch / Feier |
| 7–36 % | Buchstaben gleiten auseinander, Schatten wächst, der Abend breitet sich vom Flügelrand aus | – |
| 36–54 % | Abendlicht, lange Schatten | **Unter den Flügeln wird es Abend.** Blick auf Bahn 9 und 18, Golf nicht nötig. Tisch reservieren |
| 54–70 % | Ein zweiter Schatten segelt von unten herein und landet deckungsgleich auf der Festtafel | – |
| 70–86 % | Die Nacht breitet sich von der Tafel aus | – |
| 86–100 % | Tafel mit Kerzen, Lichterketten flackern | **Und der Schatten wird zu Eurer Tafel.** Je 100 Plätze. Feier anfragen |

Filmlänge: Desktop 620svh, Handy 520svh. Mit „Mittag / Abend / Fest“ unten springt man direkt zur Szene.

## Aufbau der Startseite
| # | Abschnitt | Inhalt | Bewegung |
|---|---|---|---|
| 1 | Film | siehe oben | Signature |
| 2 | „Ihr braucht Hunger, keine Platzreife.“ | Einladung an Nicht-Golfer, Originalzitat des Teams | Bild öffnet sich einmal aus der Schwinge |
| 3 | Speisekarte | „Vom Snack … bis zum vollständigen Menü“, Platzhalter für Gerichte | ruhig |
| 4 | Feier-Satz | Anfrage als Lückentext, daneben 100 Plätze rund um die Schwinge, die mit der Gästezahl aufleuchten. Erzeugt eine fertige Mail an albatros@golf-warnemuende.de | Licht folgt der Eingabe |
| 5 | Besuch | Adresse, Anruf, Route, Wochenplan mit Zeitstrich, Live-Status (Europe/Berlin) | ruhig |
| 6 | Fuß | Riesen-Wortmarke, Kontakt, Platzhalter Impressum | ruhig |

Bewertungen fehlen bewusst, es gibt keine belegten. Platz dafür: zwischen 4 und 5.

## Unterseiten
Alle Menülinks führen auf eigene Seiten, nicht zu Scrollmarken. Die drei Seiten liegen als einfache Muster im Prototyp und nutzen dieselbe `site.css`.

| Seite | Kopf (64svh, stehendes Bild) | Darunter |
|---|---|---|
| `/speisekarte/` | gedeckter Tisch im Abendlicht | Gruppen als Zeilen mit Preis rechts, Allergene, danach „Tisch reservieren“ |
| `/feiern/` | Festtafel bei Nacht | Feier-Satz mit 100 Plätzen **zuerst**, dann Anlässe, Räume drinnen/draußen, Ablauf, Fragen (alles nach Kundenangaben) |
| `/kontakt/` | Abendbild von oben | Anruf, Route, Zeiten, Live-Status, später Reservierungsformular |

**Seitenwechsel:** Die neue Seite öffnet sich aus der Schwinge (CSS View Transitions, 1 s). Browser ohne diese Technik wechseln normal. Der Film läuft nur auf der Startseite.

```
Start                      Unterseite
[Marke      Karte Feiern Kontakt Tel]  gleicher Kopf, aktive Seite unterstrichen
[Bild oben von oben       ]            [Bild 64svh, H1 unten links]
[Albatros | Terrasse      ]            [Inhalt, eine Hauptaktion  ]
[… 5 Abschnitte           ]            [Besuch / Fuß              ]
```

## Design-Tokens (Vorschlag, bis das Logo vorliegt)
| Token | Wert | Einsatz |
|---|---|---|
| `--nacht` | `#0A1F1A` | Film, Feiern, Fuß |
| `--wald` | `#123329` | Zeitbalken |
| `--tau` | `#E3ECE3` | helle Flächen (Morgentau statt Creme) |
| `--tinte` | `#10261E` | Text auf hell |
| `--licht` | `#FFCA6B` | Lampenlicht: Hauptknopf, Eingaben, Plätze |
| `--linnen` | `#F6F8F2` | Text auf dunkel |
| `--rinde` | `#5B3B26` | Speisekarten-Abschnitt, Terrassenholz |

- **Roboto Serif**, breit gezogen (Breite 112–150, Stärke 200–350): Name, Überschriften, Feier-Satz. Die Breite ist die Spannweite.
- **Mona Sans** 400–650: Fließtext, Knöpfe, Menü.
- Beide lokal, zusammen rund 150 KB, SIL Open Font License, Lizenztexte in `fonts/`.
- H1 10,4vw (Handy 16,6vw), H2 33–68 px, Text 17–19 px.

## Bewegungssprache
- **Gleiten, nie flattern:** lange, weiche Kurven, keine Federn, kein Hüpfen.
- **Alles öffnet sich aus derselben Schwinge:** Film, Bild, Seitenwechsel.
- **Licht antwortet:** Gästezahl schaltet Plätze an, Maus oder Finger bringen den Abend mit.
- Keine Standard-Einblendungen je Abschnitt.

## Handy-Regeln
- Eigenes Hochformatbild, Text oben, Terrasse unten, Knöpfe im Daumenbereich.
- Pixeldichte im Film höchstens 1,5; Zeichnen stoppt außerhalb des Bildes.
- Nach dem Film feste Leiste: Anrufen, Route, Feier anfragen. Tippflächen mindestens 44 px.

## Bildbedarf
Alle Bilder sind computererzeugte Illustrationen, im Fuß so gekennzeichnet. Später ersetzen: Tisch und Festtafel durch echte Fotos (1600 px), dazu Teamfoto. **Der Film kann bleiben**, wenn der Betrieb die Darstellung mag. Noch stärker wären drei Drohnenfotos vom selben Punkt (Mittag, Abend, Nacht): Sie passen ohne Umbau in `img/mittag|abend|nacht-d/-m.webp`; die Tischposition steht als `TISCH` in `film.js`.

## Dateien
- Prototyp: `material/prototyp-kino/index.html` (dazu `site.css`, `film.js`, `site.js`, `img/`, `fonts/`, drei Unterseiten)
- Starten: im Ordner `python3 -m http.server`, dann `http://localhost:8000`. Doppelklick auf `index.html` geht auch (dafür liegt `img/daten.js` bei; auf Netlify wird die Datei nicht geladen und kann weg).
- Status testen: `?zeit=Wed-14:30`
- Screenshots: `material/prototyp-kino/screenshots/`
- 3D-Szene zum Neurendern: `material/prototyp-kino/quelle/`

# Quellen
- `00-briefing.md`, `01-recherche.md` (Fakten G1–G5, S1, S2, S11), frühere `03-design*.md` für die Abgrenzung
- Schriften: Fontsource-Pakete Roboto Serif und Mona Sans. 3D: Blender 5.3 (bpy). Keine fremden Bilder.

# Unsicher / Platzhalter
- [FEHLT] Logo, Hausfarben, Speisekarte und Preise, Teamfoto, Betreiberdaten, Bewertungen. Im Prototyp sichtbar markiert.
- [PRÜFEN] Die Terrasse ist laut G3 **überdacht**. Die Illustration zeigt sie offen, sonst sähe man von oben nur ein Dach. Dem Inhaber im Pitch sagen, dass es ein Sinnbild ist.
- [PRÜFEN] „Je 100 Plätze“ stammt aus der Presse. Die Höchstzahl für geschlossene Feiern ist offen.
- [PRÜFEN] Montag und Dienstag stehen als „geschlossen“: aus „Mi–So“ gefolgert.
- [PRÜFEN] Feiern enden evtl. nach 20 Uhr. Deshalb nennt die Nachtszene keine Uhrzeit.
- Die Festtafel in Vogelform ist ein Bild, kein Angebot.

# Für Kollegen
- **Webentwickler:** Prototyp ist direkt ausbaubar. Zeitpunkte der Szenen stehen in `texte()` und `bild()` in `film.js`. Formular ist bisher `mailto:`; auf Netlify besser ein Netlify-Formular samt Datenschutzhinweis.
- **Texter:** Bitte beim „Ihr“ bleiben. Den Satz „extrem selten“ nicht mit Zahlen belegen, die Schätzungen gehen weit auseinander.
- **Tester:** echtes Mittelklasse-Handy und Safari prüfen. Hier lief nur Chromium mit Software-Grafik.
- **Vertrieb:** Pitch-Moment: dem Inhaber das Handy geben und auf den Rasen tippen lassen.
