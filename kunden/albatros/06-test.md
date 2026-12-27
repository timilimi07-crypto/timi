# 06 – Test Albatros

Stand: 27.12.2026. Eigene Skripte in `material/test-skripte/tester/`, geprüft in Chromium mit Software-3D. **Safari und Firefox waren hier nicht testbar.**

# Ergebnis

**Nachtest nach Fix-Runde 1: bestanden, 4 Kleinigkeiten offen.** Details unter „Nachtest“.

**Erster Durchgang (Stand nach dem Nachtest siehe unten): Mit Fehlern, 1 kritisch, 6 wichtig, 9 klein.** Am Handy im Hochformat und auf dem Desktop läuft die Demo rund. 

## Kritisch

**K1: Spiel im Querformat unbrauchbar**
- Seite: Start, 844×390, 667×375, 568×320
- Schritt: Handy quer halten oder drehen
- Erwartet: Bahn groß genug zum Spielen
- Tatsächlich: Die Bahn ist nur noch briefmarkengroß. „Zieh mich zurück“ verdeckt den Namen Albatros. Bei 568×320 liegen Spielstand, Hinweis und Knöpfe übereinander.
- Vorschlag: Bei niedriger Höhe (etwa unter 500 px) Text links und Bahn rechts setzen, oder die Bahn unter dem Text in voller Höhe zeigen. Notfalls dort Standbild statt Spiel.

## Wichtig

**W1: Plus und Minus zu schmal**
- Seite: Tischplaner auf Start und /feiern/, 760 bis etwa 1000 px, also Tablet hoch und Handy quer
- Erwartet: runde Knöpfe, mindestens 44 px
- Tatsächlich: 20 × 54 px bei 760 bis 800 px, 31 px bei 900, 43 px bei 1000. Bei 760 und 768 px klebt „Gäste“ am Kartenrand. Bei 320 px sind es 39 px.
- Vorschlag: `flex:none` für die Knöpfe, Zahl und Abstände kleiner, Karte ab 760 px mindestens etwa 380 px breit.

**W2: Der Planer überschreibt eine selbst eingetragene Gästezahl**
- Seite: Start und /feiern/
- Schritt: In der Scorekarte 150 eintragen, danach oben Tischform oder Anlass ändern
- Erwartet: 150 bleibt. Der Hinweis bei 100 Gästen bittet genau darum, die Zahl dort einzutragen.
- Tatsächlich: Die Zahl springt ohne Hinweis auf 24 (Start) oder 36 (/feiern/). Auch „Weiter mit … Gästen“ nimmt 150 nicht mit.
- Vorschlag: Personen nur ändern, wenn Regler, Plus oder Minus benutzt werden. „Weiter“ soll eine höhere Zahl aus der Karte übernehmen.

**W3: Tastatur verliert nach jedem Schlag den Ball**
- Seite: Start, Desktop
- Schritt: Ball mit Tab wählen, zielen, Eingabetaste, warten, wieder Eingabetaste
- Erwartet: nächster Schlag
- Tatsächlich: Nichts passiert. Der Ball wird beim Rollen unsichtbar und verliert den Fokus. Tab führt danach zu „Nochmal“, Umschalt+Tab zu „Feier planen“.
- Vorschlag: Ball beim Rollen mit `opacity` statt `visibility` ausblenden oder den Fokus nach dem Ausrollen zurückgeben.

**W4: Text auf /feiern/ im Querformat kaum lesbar**
- Seite: /feiern/, 844×390
- Erwartet: mindestens 4,5:1
- Tatsächlich: weißer Absatz auf orangem Himmel, typisch 3,1:1, an hellen Stellen 2,0:1. Der Textschatten ist mitgemessen. Die Festtafel ist quer kaum zu sehen.
- Vorschlag: dunkler Verlauf hinter dem Text auch bei niedriger Höhe, Kamera wie bei K1 anpassen.

**W5: Untere Leiste verdeckt „Text kopieren“**
- Seite: /kontakt/, 390×844
- Schritt: Anfrage ausfüllen und abschicken
- Erwartet: Kopierknopf nach dem automatischen Scrollen ganz sichtbar
- Tatsächlich: Er liegt bei 762 bis 816 px, die Leiste beginnt bei 780 px. Bei 375×667 ist er ganz außerhalb. Mit Weiterscrollen ist er erreichbar.
- Vorschlag: `scroll-padding-bottom` von etwa 80 px, bei kleinen Handys den Knopf über die Nachricht setzen.

**W6: Schrift auf 200 %**
- Seite: alle, 390 px, jede Schriftgröße im Test verdoppelt
- Erwartet: alles lesbar und bedienbar
- Tatsächlich: „Kontakt“ im Menü ist abgeschnitten, ebenso große Überschriften (Feiern, Kontakt, Platzreife). Auf Start überlappen Spielstand und Knöpfe. Der Reiter „Tisch reservieren“ ragt aus der Scorekarte.
- Vorschlag: Menü umbrechen lassen, Überschriften mit `overflow-wrap`, Kopfbereich mit `min-height` statt fester Höhe. Auf einem echten Handy mit großer Schrift nachprüfen, weil dort nicht jede Schrift gleich stark wächst.

## Kleinigkeiten

| Nr. | Seite, Schritt | Erwartet | Tatsächlich | Vorschlag |
|---|---|---|---|---|
| L1 | Start: „Vormachen“, in der kurzen Pause nach Schlag 1 selbst schlagen, zu Ende spielen | echte Schlagzahl | Schlag 3, aber „So geht das. Zwei Schläge auf Par 5.“ | bei eigenem Schlag Vormachen beenden oder Ball so lange sperren |
| L2 | Start: Handy während des Spiels drehen | Spielstand bleibt | Spiel beginnt ohne Hinweis neu | Schlagzahl behalten oder „Neue Bahn, neuer Versuch“ zeigen |
| L3 | Start: Scorekarte ausfüllen, dann „Weiter mit … Gästen“ | Name und Datum bleiben | auf /feiern/ sind sie weg | Angaben in `sessionStorage` mitnehmen |
| L4 | Scorekarte: Datum mehr als 5 Jahre voraus | passende Meldung | „Bitte ein Datum ab heute.“ | „Bitte ein Datum in den nächsten fünf Jahren.“ |
| L5 | Scorekarte: 99999 Personen | Rückfrage | wird angenommen | ab vier Stellen freundlich nachfragen |
| L6 | Alle Seiten: Telefon und E-Mail im Fließtext und Fuß | 44 px Tipphöhe | 20 bis 30 px, der Name oben am Handy 40 px | mehr Innenabstand |
| L7 | Start: „Der Ball ist im Teller“ beim Scrollen, 320 und 1440 px | gut lesbar | läuft kurz über gelbe Buchstaben, dort rund 2,1:1 | Buchstaben früher versinken lassen |
| L8 | Start per Doppelklick geöffnet | keine Fehler | zwei Meldungen zur vorgeladenen Schrift, Seite und 3D laufen | zum Vorführen Netlify nutzen |
| L9 | Tischplaner, 844×390 | Karte passt etwa ins Bild | Karte ist 878 px hoch, Zahl und „Weiter“ sind nie zusammen sichtbar | Anlässe und Text quer ausblenden |

## Bestanden

- **Breiten:** 320, 390, 768, 1440 und drei Querformate, je 7 Seiten. Kein Querscrollen, je eine H1. Die untere Leiste verdeckt unter 760 px keinen Knopf dauerhaft.
- **Links:** Alle internen Ziele und Sprungmarken gehen. Das Menü führt auf eigene Seiten. Telefon, Mail und Route stimmen mit der Recherche überein. Unbekannte Adressen zeigen die 404-Seite. Google Maps wurde nicht geöffnet, nur der Link geprüft.
- **Spiel im Hochformat und auf dem Desktop:** Maus, Touch und „Vormachen“ gehen, bei der Tastatur nur der erste Schlag (W3). 3.560 Schläge mit der nachgerechneten Physik: kein endloser Lauf, kein Ausbruch, längster Lauf 2,9 Sekunden. Zufallsspiele kamen in 798 von 800 Fällen in höchstens 60 Schlägen ins Loch, die übrigen zwei brauchten mehr. „Vormachen“ trifft immer mit zwei. Schlagzahl und Golfbegriffe stimmen, außer L1.
- **Scrollen und Drehen:** Wischen neben dem Ball und Mausrad scrollen. Nach zehnmal Hin und Her kein leerer Bildschirm. Nach mehrfachem Drehen ist die Ansicht wieder richtig. Auf dem Ball selbst zielt der Finger, das ist so gewollt.
- **Tischplaner:** 2 und 100 halten als Grenzen. Unsinnige Werte in der Adresse werden abgefangen. Zahl, Tischform und Anlass kommen auf /feiern/ an, der Anlass auch auf /kontakt/.
- **Anfrage:** Abgelaufene Uhrzeit vor dem Abschicken, 19:30 ja und 19:31 nein, Mo und Di, vergangene Tage, Feiertage mit Anrufhinweis, Gerätezeit New York kurz nach Mitternacht deutscher Zeit.
- **Öffnungsstatus:** 17 Zeitpunkte mit Gerätezeit Tokio, alle richtig.
- **Demo:** Kein Mailprogramm, keine Sendung, kein Seitenwechsel. Kopieren liefert Betreff und Text.
- **Weniger Bewegung, ohne WebGL, ohne JavaScript, 3D-Absturz:** Inhalte bleiben da, gezeichneter Ersatzplan erscheint.
- **Kontrast über 3D im Hochformat und auf dem Desktop:** Kopftexte mindestens 4,6:1.
- **Technik:** Keine externen Anfragen, keine Konsolenfehler auf dem Server (außer dem gewollten 404), noindex auf allen Seiten per Meta und Header.
- **Texte:** Keine Rechtschreibfehler gefunden. Keine Platzzahl, kein Meerblick, keine Namensherkunft, keine Gerichte oder Preise.

## Ladezeit
Start lädt gepackt rund 0,3 MB, davon 149 KB 3D. Mit 1,6 Mbit/s und vierfach gebremster CPU erscheint Text nach 1,2 Sekunden und die 3D-Bahn nach 7,3 Sekunden (hier ungepackt, 0,77 MB). Beim Scrollen waren es etwa 13 Bilder pro Sekunde, der längste Hänger dauerte 1,1 Sekunden. Das kommt vom Software-3D und sagt nichts Sicheres über echte Handys.

# Nachtest nach Fix-Runde 1 (27.12.2026)

**Bestanden.** Kein kritischer oder wichtiger Fehler mehr. Geprüft wurde der entpackte Inhalt von `albatros-demo-netlify.zip`. Er stimmt mit `website/` überein, nur `screenshots/` fehlt darin wie vorgesehen.

## Abgehakt
- [x] **K1:** Bahn bei 844×390, 667×375 und 568×320 groß genug, Name frei. Je drei Schläge per Touch und „Vormachen“ ohne Hänger, Wischen scrollt.
- [x] **W1:** Plus und Minus von 320 bis 1300 px mindestens 48 px.
- [x] **W2:** 150 bleibt beim Wechsel von Tischform und Anlass und kommt mit „Weiter“ auf /feiern/ an. Minus ändert auf 99 und sagt das dazu.
- [x] **W3:** Drei Schläge nacheinander nur mit der Tastatur, Fokus bleibt auf dem Ball.
- [x] **W4:** Text auf /feiern/ quer jetzt über 15:1.
- [x] **W5:** „Text kopieren“ endet bei 210 px, die Leiste beginnt bei 780 px (390×844). Auch bei 375×667 sichtbar.
- [x] **W6:** Menü bricht um, nichts überlappt mehr. Kleiner Rest siehe N4.
- [x] **L1 bis L9:** alle behoben. Bei L1 zählt der eigene Schlag richtig, ein falsches „Vormachen“-Ergebnis kam nicht mehr.
- [x] **Reihenfolge:** „Tisch reservieren“ fragt erst „Wann?“, dann „Um wie viel Uhr?“, auch nach dem Umschalten. Die Nummern stimmen.
- [x] **Abgelaufene Uhrzeit:** 13:30 um 13:31 abgeschickt: klare Meldung, Eingabe bleibt, keine Nachricht.
- [x] **Rundherum:** Minigolf hochkant bei 390 und 320 px, Planer und Scorekarte auf Start und /feiern/, Übergabe von Datum, Ort, Name und Kontakt (danach ist der Zwischenspeicher leer), Laptop 1366×768 und 1280×600, alle Links, Öffnungsstatus. Kein Querscrollen, keine Konsolenfehler, keine externen Anfragen.

## Neu oder übrig, alles klein
| Nr. | Seite, Schritt | Erwartet | Tatsächlich | Vorschlag |
|---|---|---|---|---|
| N1 | Planer: 1 Person eintragen, dann Regler bewegen | richtiges Deutsch | „… statt 1 Personen.“ | „Die Scorekarte steht jetzt auf 100 Personen statt auf 1.“ |
| N2 | Danach auf „Tisch reservieren“ umschalten | Hinweis verschwindet | „Die Scorekarte steht jetzt auf 100 …“ bleibt stehen, das Feld ist aber leer | Hinweis beim Umschalten löschen |
| N3 | Laptop 1280×600: Tischplaner | Karte passt ins Bild | 783 px (Start) und 711 px (/feiern/) hoch, durch Scrollen gut bedienbar | bei niedriger Höhe Abstände und Überschrift kleiner |
| N4 | Handy, Schrift 200 % | ganze Wörter | „Feie-rn“, „Konta-kt“ ohne Trennstrich, „Warnemünde.“ am Rand leicht angeschnitten | große Wörter bei Platzmangel verkleinern |

## Neue Meldungstexte
Gegengelesen: Rechtschreibung und „Ihr/Euch“ stimmen, außer N1.

## Weiter offen
Safari, Firefox, echtes Handy und echte Bildrate sind ungetestet. Der Zwischenspeicher (`sessionStorage`) gehört vor dem Livegang in den Datenschutztext.

# Quellen
`website/`, `01-recherche.md`, `04-texte.md`, `05-website.md`, `material/quelle-website/main.js` für die Spielphysik.

# Unsicher / Platzhalter
- Safari, Firefox und echte Handys sind ungetestet. Vor dem Termin auf Tims Handy prüfen, besonders Datum- und Uhrzeitfeld, Ziehen am Ball und Ruckeln.
- [PRÜFEN] beim Betrieb: „Polohemd“, Team, Konfirmation und Sommerfest, Appartements in 600 m.

# Für Kollegen
- **Webentwickler:** Offen sind nur N1 bis N4. N1 und N2 sind schnell gemacht.
- **Skripte:** Mit `ZIEL=<Ordner>` laufen sie gegen ein entpacktes Paket. z. B. `node nachtest.js form`, `node breiten.js 844x390`, `node formular.js c`, `node spiel.js tasten`, `node nachfass.js 1`. Bilder landen im Temp-Ordner.
