# 06 – Test: Restaurant Kogan
Stand: 27.12.2026 · von: Tester · geprüft: `website/` und `kogan-demo-netlify.zip`

# Ergebnis
**Mit Fehlern. Kritisch 0 · wichtig 4 · klein 9.** Im Hochformat am Handy und am Desktop läuft alles. Vor dem Pitch bitte W1 bis W4 beheben.

**Safari und Firefox sind hier nicht testbar.** Alles lief in Chromium auf einem Rechner ohne Grafikkarte. Echtes iPhone und echtes Android fehlen noch.

Bilder: `material/test-skripte/tester/bilder/`

## Kritisch
Nichts gefunden.

## Wichtig
**W1 · Anfrage springt still auf einen anderen Tag** · `/kontakt/` und `/`, alle Geräte
- Schritt: Um 19:58 Uhr heute, Dienstag, 20:30 Uhr wählen. Um 20:01 Uhr auf „Anfrage ansehen“ tippen.
- Erwartet: Meldung, dass diese Zeit vorbei ist. Keine Nachricht, bis der Gast neu wählt.
- Tatsächlich: Die fertige Nachricht lautet auf **Mittwoch**, 20:30 Uhr. Der Hinweis „Für heute …“ steht oben außerhalb des Bildes. Dasselbe passiert, wenn die Seite offen liegen bleibt. In der Demo wird nichts gesendet, nach dem Umschalten auf E-Mail käme eine falsche Anfrage an.
- Bild: `falscher-tag.png` · Vorschlag: Fällt der gewählte Tag oder die Zeit weg, keine neue Uhrzeit setzen und „Bitte wählen Sie eine Uhrzeit.“ zeigen (`js/platz.js`, `tageBauen` und `submit`).

**W2 · Handy quer bis 760 px Breite: Film verdeckt** · `/`
- Schritt: Start bei 667 × 375, 740 × 300 oder 640 × 320 öffnen und scrollen.
- Erwartet: Überschrift, Text und Knöpfe frei sichtbar.
- Tatsächlich: „Film überspringen“ und „Speisekarte ansehen“ liegen unter der unteren Leiste. Ein Tipp darauf trifft „Route“ oder „Tisch reservieren“. Bei 740 × 300 und 640 × 320 (Adressleiste eingeblendet) verschwinden auch Überschriften unter dem Kopf und Textzeilen unter der Leiste. Bei 844 × 390 ist alles in Ordnung.
- Bild: `quer-667x375-0.jpg`, `quer-740x300-3.jpg`, `film-klein-gedreht.jpg` · Vorschlag: Leiste im Querformat bei geringer Höhe ausblenden, bei sehr kleiner Höhe die Standbilder zeigen.

**W3 · Leerer Bildschirm am Filmende** · `/`, Handy und Desktop
- Schritt: Nach „Ein Platz ist noch frei“ normal weiterscrollen.
- Erwartet: Der nächste Abschnitt ist gleich zu sehen.
- Tatsächlich: Der ganze Bildschirm wird leer und hell. Am Handy (390 × 844) vergehen rund 400 px ohne jeden Inhalt, am Handy schwebt nur „Film überspringen“ darüber. Der Übergang „Saallicht“ ist so entworfen, wirkt aber wie eine Seite, die nicht lädt.
- Bild: `film-handy-ende.jpg`, `film-desktop-ende.jpg` · Vorschlag: Den Abschnitt „Was in die Mitte kommt“ ins Licht hochziehen und „Film überspringen“ dort ausblenden.

**W4 · Überschrift abgeschnitten** · `/impressum/`, 320 und 360 px
- Schritt: Seite öffnen, bis „Verbraucherstreitbeilegung“ scrollen.
- Erwartet: Wort ganz lesbar.
- Tatsächlich: Bei 320 px steht „Verbraucherstreitbeileg“, bei 360 px (viele Android-Handys) fehlt der Rand des letzten Buchstabens. Eine Scrollleiste erscheint nicht, weil die Seite Überstand abschneidet.
- Bild: `seite-320x640-impressum.jpg` · Vorschlag: weiches Trennzeichen `Verbraucher&shy;streitbeilegung`.

## Klein
| Nr. | Seite, Gerät | Schritt | Erwartet | Tatsächlich | Vorschlag |
|---|---|---|---|---|---|
| K1 | Anfrage, Tastatur | Zeit fokussieren, bis zu 5 Minuten warten | Fokus bleibt | Tage und Zeiten werden neu gebaut, der Fokus springt an den Seitenanfang | nur neu bauen, wenn sich Tage oder Zeiten ändern |
| K2 | `/`, 390 × 844 | Bei „Die Sonne liegt im Brot“ quer drehen | gleiche Szene mit Text | landet zwischen zwei Szenen, nur Bild ohne Text; zurückgedreht stimmt es wieder | Filmposition beim Drehen anteilig halten |
| K3 | `/`, 844 × 390 | Szene „Ein Platz ist noch frei“ | Kontrast mindestens 4,5:1 | „Film überspringen“ über dem hellen Fenster nur etwa 3,5:1 | dunkler Grund wie am Handy hochkant |
| K4 | `/`, 320 × 640 und 360 × 640 | Film ansehen | alle Texte | Je ein Absatz fehlt: Startsatz, Kchatschapuri Kogan, Rkatsiteli Qvevri. Vermutlich Absicht, `05-website.md` sagt „alle Texte“ | bestätigen oder kürzen statt weglassen |
| K5 | `/`, WebGL fällt während des Films aus (erzwungen) | mitten im Film | gleiche Stelle | nach 4 Sekunden Standbilder, aber Sprung ganz nach oben | zur passenden Szene springen |
| K6 | Kontakt und Anfrage, Feiertag | 8.3. oder 31.10. | ein Hinweis | „Rund um die Feiertage rufen Sie bitte vorher an.“ steht zweimal, dazu „An Feiertagen …“. Bei einzelnen Feiertagen klingt „rund um“ schief | einmal reicht |
| K7 | Fertige Nachricht | Text kopieren | klar, wohin damit | Empfängeradresse fehlt in der Demo | „An: info@restaurant-kogan.de“ ergänzen |
| K8 | Alle, Schrift auf 200 % (simuliert) | `/kontakt/`, `/speisekarte/` bei 390 px | Text bricht um | Texte ragen rechts hinaus und werden abgeschnitten | Raster mit `minmax(0,1fr)` |
| K9 | Speisekarte, Zeiten | als Inhaber lesen | unbestätigte Angaben erkennbar | Karte, „vegan“ und Zeiten stehen als feste Tatsache da, der Fuß nennt nur die Bilder Illustrationen | Fuß ergänzen: „Karte und Zeiten aus öffentlichen Quellen, noch nicht bestätigt.“ |

## Bestanden
| Bereich | Ergebnis |
|---|---|
| Breiten 320, 390, 768, 1440, 844 × 390 | alle sieben Seiten ohne Querscrollen, keine Knöpfe unter 44 px, keine fehlenden Bilder, Fuß nicht von der Leiste verdeckt |
| Links | alle internen Ziele und Anker erreichbar, 404 richtig. Telefon, Mail und Route auf Warnowufer 59 stimmen mit `01-recherche.md` überein. Menü führt auf eigene Seiten, auf derselben Seite springen nur „Film überspringen“ und „Zum Inhalt springen“ |
| Film hochkant und Desktop | fünf Szenen, schnelles Hin- und Herscrollen, zurück nach oben, Überspringen, Zurück-Taste des Browsers: richtig |
| Uhrzeiten | 21 gestellte Zeitpunkte: 21:59 und 22:00, 23:59, nach Mitternacht, Fr/Sa/So, Karfreitag, Ostern, 8.3., Himmelfahrt, 31.10., 24.12. bis 1.1., Zeitumstellung. Los Angeles und Auckland liefern dasselbe wie Berlin |
| Anfrage | 1, 2, 7+ Personen, Tageswechsel, Absenden ohne Uhrzeit, Kopieren (auch ohne moderne Zwischenablage), nachträgliche Änderung |
| Demo sendet nichts | nach dem Laden beim Bedienen keine einzige Netzanfrage, kein Mailprogramm |
| Tastatur | sichtbarer Fokus überall, sinnvolle Reihenfolge, Pfeiltasten und Enter gehen |
| Ausfälle | reduced motion, ohne JavaScript und ohne WebGL: alle Texte, Menü und Telefon da |
| Kontrast | Fließtext überall mindestens 4,5:1, einzige Ausnahme K3 |
| Technik | keine JavaScript-Fehler, keine externen Anfragen, noindex im Kopf und im HTML jeder Seite |
| Texte | keine Rechtschreibfehler, keine Preise, keine Bewertungen, kein „bestes“ oder „einziges“, kein Business Lunch, keine Terrasse. `[FEHLT]` nur in Impressum und Datenschutz |
| Zip | gleich mit `website/`, es fehlen nur die Screenshots, wie beschrieben |

**Ladegröße Startseite, Handy:** rund 450 KB ungepackt, gepackt etwa 300 KB, alles eingerechnet.
**Gebremst (CPU 4-fach, 1,6 Mbit/s):** erstes Bild nach 1,1 s, Film komplett nach 5,2 s, kein Springen des Layouts, längste Blockade 0,26 s. Beim Scrollen meist 33 ms je Bild, schlechtester Wert 108 ms. Das ist Software-Grafik und sagt wenig über echte Handys.

# Quellen
Eigene Skripte in `material/test-skripte/tester/` (1 bis 11, Grundlage `lib.js`), unabhängig von `pruefen.js`. Start: `node 1-layout.js 390 844` und so weiter.

# Unsicher / Platzhalter
- Nicht geprüft: Safari, Firefox, echte Geräte, Stromsparmodus, ein- und ausfahrende Adressleiste, Netlify selbst.
- Google Maps wurde nicht geöffnet, nur die Adresse im Link geprüft.
- Georgische Wörter kann ich nicht beurteilen, das liest das Restaurant gegen.

# Für Kollegen
- **Webentwickler:** W1 bis W4 zuerst. Die Angabe „überall mindestens 4,5:1 bei 844 × 390“ stimmt wegen K3 nicht. Nach der Korrektur das Zip neu packen.
- **Tim:** Vor dem Pitch einmal auf iPhone und Android den Film durchscrollen, drehen und eine Anfrage ansehen. Bis 1.1. steht überall der Feiertagshinweis statt „Jetzt geöffnet“.

# Nachtest nach Fix-Runde 1 (27.12.2026)
**Bestanden.** Geprüft wurde der entpackte Inhalt von `kogan-demo-netlify.zip` (gleich mit `website/`, ohne Screenshots). Kritisch 0 · wichtig 0 · klein 3. Safari, Firefox und echte Geräte sind weiter ungetestet. Die Testbilder vom ersten Durchgang liegen nicht mehr im Projekt.

## Abgehakt
- [x] **W1** Heute 20:30 gewählt oder vorbelegt, um 20:01 abgesendet: keine Nachricht, kein Tag und keine Uhrzeit gewählt, Meldung sichtbar im Bild. Nach neuer Wahl stimmt die Nachricht. Auch bei offen gelassener Seite und wenn nur die Uhrzeit abläuft, auf Start und Kontakt.
- [x] **W2** 667 × 375, 740 × 300, 640 × 320: Texte und Knöpfe frei, jeder Tipp trifft das richtige Ziel.
- [x] **W3** Kein leerer Bildschirm mehr. „Was in die Mitte kommt“ kommt schon während des Aufhellens ins Bild, „Film überspringen“ blendet aus.
- [x] **W4** Überschrift bei 320 und 360 px vollständig, mit Trennstrich.
- [x] **K1** Fokus bleibt nach 11 Minuten in der Auswahl.
- [x] **K2** Alle vier Szenen bleiben beim Drehen und Zurückdrehen stehen.
- [x] **K3** „Film überspringen“ bei 844 × 390 mindestens 12:1.
- [x] **K4** Kurzfassungen bei kleinen Handys und quer, inhaltlich gedeckt.
- [x] **K5** Nach WebGL-Ausfall bleibt dieselbe Szene im Bild, alle vier geprüft.
- [x] **K6** Am Feiertag nur noch ein Hinweis, Wortlaut passend (Rest siehe N2).
- [x] **K7** „An: info@restaurant-kogan.de“ steht im kopierten Text.
- [x] **K8** 200 % Schrift bei 360 und 390 px ohne Abschneiden (Rest siehe N3).
- [x] **K9** Zusatz im Fuß auf allen Seiten.

Ohne neue Fehler: abends vorbelegte Uhrzeit sofort absenden (Dienstag 19:58), Film hochkant und quer, Überspringen, Zurück-Taste, 21 Zeitpunkte in drei Zeitzonen, Konsole, externe Anfragen.

## Neu, alles klein
| Nr. | Seite, Gerät | Schritt | Erwartet | Tatsächlich | Vorschlag |
|---|---|---|---|---|---|
| N1 | `/`, Handy hochkant | Szene „Ein Platz ist noch frei“ | Kopfzeile mindestens 4,5:1, großer Name 3:1 | Der Kronleuchter scheint durch: „Menü“ 3,5 bis 4,3:1, „Restaurant Kogan“ bei 360 px 2,9:1. Kein Rückschritt durch die Fixes belegt, im ersten Test durch Vollbilder übersehen | Kopfverlauf am Handy so dunkel wie im Querformat |
| N2 | Anfrage, Abend vor einem Feiertag | 25.3.2027, 22:30 Uhr | ein Hinweis | Hinweis bei der Tageswahl und noch einmal im Status | kann bleiben |
| N3 | `/`, 320 px mit 200 % Schrift | Chinkali-Knopf | ganz lesbar | „Am Knoten nehmen“ ragt etwas hinaus | kann bleiben |

Skripte: `12-nachtest.js` (anfrage, film, rest) und `13-kopf-kontrast.js`. Mit `KOGAN_WEB` den Ordner und mit `KOGAN_BILDER` die Bildablage angeben, sonst landen Bilder im Temp-Ordner.
