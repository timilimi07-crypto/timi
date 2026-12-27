# 05 – Website: Restaurant Kogan („Ein Licht“)
Stand: 27.12.2026 · von: Webentwickler · Status: Demo fertig, noindex

# Ergebnis

## Starten
- **Ansehen:** `website/index.html` doppelklicken. Im Browser laufen alle Seiten auch ohne Server.
- **Hochladen:** `kogan-demo-netlify.zip` direkt bei Netlify Drop ablegen (index.html liegt oben, gleicher Inhalt wie `website/`, ohne Screenshots).
- **Danach einmal:** `DEMO_URL=https://DEINE-ADRESSE.netlify.app python3 material/quellen-website/bau.py`, dann neu hochladen. Vorher zeigen WhatsApp und Co. das Vorschaubild eventuell nicht, weil es eine volle Adresse braucht.
- **Ändern:** Texte und Seiten in `material/quellen-website/bau.py`, dann `python3 bau.py`. CSS und JS direkt in `website/`. Nicht die HTML-Dateien von Hand ändern, der nächste Bau überschreibt sie.

## Seiten und Effekte
| Seite | Eigenes Detail |
|---|---|
| `/` | Scherenschnitt-Film „Ein Licht“ in fünf Bildern, Gerichte in der Wabe, Chinkali zum Mitmachen, Anfrage |
| `/speisekarte/` | 38 Einträge in 8 Gruppen, dazu je eine **Papierlaterne**: ausgeschnittenes Motiv im Sechseck, das Licht geht beim Erreichen an. Weine vor dem leuchtenden Qvevri |
| `/georgische-kueche/` | Vier Brotformen als Laternen, **Wein steigt beim Scrollen im Qvevri**, 33 Buchstaben leuchten in Leserichtung auf |
| `/kontakt/` | **Sechseck-Tisch von oben:** Je gewählter Person wird ein Platz hell. Der Tisch steht auch auf der Startseite |
| `/impressum/`, `/datenschutz/`, `404.html` | Laterne mit Segelschiff, Schlüsselloch, leerem Stuhl |

Menü und Knöpfe führen auf eigene Seiten. Einzige Sprungmarken derselben Seite: „Film überspringen“ und „Zum Inhalt springen“ für die Tastatur.

## Technik
- **Erstes Bild:** Ein Standbild liegt deckungsgleich unter dem Film und ist sofort da. Startseite am Handy: rund 130 KB gepackt bis zum ersten Bild samt Schrift und Skripten, die Papierschichten (182 KB) laden danach einzeln nach.
- **Handy:** Film im Hochformat 4,4 Bildschirmhöhen (Desktop 7,2), davon überlappt der nächste Abschnitt das Ende, alle fünf Bilder bleiben. Pixelverhältnis höchstens 1,5. Sinkt die Bildrate, sinkt die Auflösung. Im Stand 30, nach 20 Sekunden Ruhe 15 Bilder je Sekunde. Außerhalb des Bildes und im Hintergrund-Tab wird nicht gerechnet.
- **Ruhige Fassung** (reduzierte Bewegung, ohne WebGL, ohne JavaScript): fünf Standbilder mit allen Texten und Knöpfen.
- **Anfrage:** `website/js/konfig.js`, `anfrage:'demo'` zeigt nur die fertige Nachricht mit Kopierknopf. `'mailto'` öffnet das Mailprogramm.
- **Zeiten:** Europe/Berlin, auch wenn das Gerät anders steht. An Feiertagen in MV und vom 24.12. bis 1.1. steht nie „geöffnet“, sondern die Bitte anzurufen. Der Fehler „um undefined Uhr“ ist weg: Tage ohne freie Uhrzeit werden nicht angeboten. Bleibt die Seite offen, verschwinden vergangene Zeiten.
- **Kopfzeilen:** `_headers` mit noindex, Inhaltsrichtlinie (nur eigene Dateien), Schutz vor Einbettung und Cache-Zeiten. Keine externen Anfragen, keine Cookies.
- **Livegang:** `_redirects`, Sitemap, robots, Canonicals, Schema mit Zeiten und eine Schrittliste in `material/livegang/`.

## Geprüft
Mit Chromium bei 320, 390, 768 und 1440 px: Konsole, Querscrollen, alle internen Links samt Zielen, 404, Film, Chinkali, Menü per Tastatur, Anfrage, zwölf Uhrzeiten und Daten, ruhige Fassung, ohne JavaScript, ohne WebGL, Doppelklick, Menü-Schema gleich Karte: 239 Prüfungen, 0 Fehler (Stand Fix-Runde 1). Textkontrast über Bildern siehe Fix-Runde 1.
Wiederholen: `NODE_PATH=/opt/node22/lib/node_modules node material/test-skripte/pruefen.js` (auch `kontrast.js`, `bilder.js`). Screenshots: `website/screenshots/`. Ganze Seiten sind in der ruhigen Fassung aufgenommen.

## Abweichungen
| Stelle | Umsetzung | Grund |
|---|---|---|
| Neue kurze Texte | „Rund um die Feiertage rufen Sie bitte vorher an.“, „Die gewählte Uhrzeit ist inzwischen vorbei.“, „Anfrage ansehen“, „So sieht Ihre Anfrage aus“, „Text kopieren“, „Kopiert“, zwei Demo-Hinweise | Für Demo-Modus und Feiertage gab es keinen Text |
| Kontaktseite | Kopfknopf ruft an, Handyleiste zeigt „Speisekarte“ statt „Tisch reservieren“ | Sonst Sprung auf derselben Seite |
| Menüpunkt „Start“ (04-seo.md) | nicht eingebaut, Logo führt zur Startseite | 04-texte.md nennt ihn nicht |
| Schema | Menü um Salate, vier Teiggerichte, Kinder und Getränke ergänzt, Logo und Bild unter `/bilder/` | Entspricht der sichtbaren Karte |
| `og:url` | fehlt bis zum Hochladen | Adresse noch unbekannt |

## Fix-Runde 1 (27.12.2026, nach 06-test.md)
- [x] **W1** Ist die Zeit abgelaufen, bleibt die Auswahl leer. Meldung: „Die gewählte Uhrzeit ist inzwischen vorbei. Bitte wählen Sie einen Tag.“ (oder „eine Uhrzeit“). Nachricht erst nach neuer Wahl.
- [x] **W2** Handy quer: keine untere Leiste, eigene Anordnung. Geprüft von 640 × 300 bis 932 × 430. Unter 290 px Höhe Standbilder statt Film.
- [x] **W3** „Was in die Mitte kommt“ schiebt sich in das Licht, Scrollweg kürzer, „Film überspringen“ blendet aus. Es ist immer Bild oder Überschrift zu sehen. Am Handy bleibt über der Überschrift kurz eine helle Fläche, das ist das Saallicht.
- [x] **W4** „Verbraucherstreitbeilegung“ trennt sauber.
- [x] **K1** Auswahl wird nur bei echten Änderungen neu gebaut, der Fokus bleibt.
- [x] **K2** Beim Drehen bleibt dieselbe Szene.
- [x] **K3** „Film überspringen“ überall mit dunklem Grund.
- [x] **K4** Kurzfassungen statt Weglassen (Hochformat bis 700 px Höhe, Handy quer), aus den vorhandenen Texten gekürzt: „Moderne georgische Küche am Warnowufer in Rostock.“ / „Bei uns gibt es auch das Kchatschapuri Kogan mit Gorgonzola und Feigen.“ / „Unser Rkatsiteli Qvevri ist ein trockener Amberwein aus Kachetien.“
- [x] **K5** Fällt WebGL aus, bleibt die Seite bei derselben Szene.
- [x] **K6** Feiertagshinweis nur einmal; an einzelnen Feiertagen „An Feiertagen rufen Sie bitte vorher an.“
- [x] **K7** „An: info@restaurant-kogan.de“ in der Nachricht und im kopierten Text.
- [x] **K8** 200 % Schrift: kein Text läuft mehr aus dem Bild.
- [x] **K9** Fußzeile ergänzt, Entfernen zum Livegang in `material/livegang/LIESMICH.md` vermerkt.

Beim Nachtesten selbst gefunden und behoben: Die vorbelegte letzte Uhrzeit (abends) ging beim Absenden verloren.
**Kontrast** (`kontrast.js` und Tester-Skript 10): Texte im Film mindestens 4,5:1 bei 320 × 568, 390 × 844, 768 × 1024, 844 × 390 und 1440 × 900. Die frühere Angabe zu 844 × 390 war wegen K3 falsch.
**Neues Prüfskript:** `material/test-skripte/runde1.js` (Filmende, Handy quer, kleine Handys, Drehen, WebGL-Ausfall).
**Weiter offen:** Safari, Firefox und echte Handys. Das Drehen ist nur simuliert geprüft.

# Quellen
`01-recherche.md`, `03-design.md`, `04-texte.md`, `04-seo.md`, `material/prototyp-kino/`. Laternen, Tisch und Qvevri selbst gezeichnet (`material/quellen-website/laternen.py`). Logo unverändert aus `material/logo-kogan-website.png`. Schriften: Noto, SIL OFL.

# Unsicher / Platzhalter
- **Flüssigkeit nur auf einem Rechner ohne Grafikkarte geprüft.** Vor dem Pitch auf iPhone (Safari) und einem Mittelklasse-Android testen. Safari und Firefox sind ungetestet.
- `[FEHLT]` sichtbar in Impressum und Datenschutz. Allergene sind ausgeblendet.
- Zeiten, Telefon, Mail, Gerichte, „vegan“ und georgische Wörter sind unbestätigt.
- Anfrageschluss 90 Minuten vor Ende und 30 Minuten Vorlauf sind Annahmen.
- Bis 1.1. sieht man in der Demo den Feiertagshinweis statt „Jetzt geöffnet“. Die Tage bleiben wählbar.

# Für Kollegen
- **Tester:** iPhone-Safari, Adressleiste beim Scrollen, Drehen des Geräts, Stromsparmodus.
- **Vertrieb:** Gute Vorführung: Film scrollen, auf `/kontakt/` die Personenzahl antippen, `/speisekarte/` durchscrollen.
