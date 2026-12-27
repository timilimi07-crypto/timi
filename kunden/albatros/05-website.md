# 05 – Website Albatros (Demo)

Stand: 27.12.2026. Fertige Seite: `website/`

# Ergebnis

## Starten
- **Netlify:** Ordner `website/` auf Netlify Drop ziehen. `_headers` und `404.html` greifen dann automatisch. Den Unterordner `screenshots/` vorher löschen, er gehört nicht online.
- **Doppelklick:** `website/index.html` öffnen. Links und 3D laufen auch so. Nur `404.html` braucht einen Server.
- **Anfrage umstellen:** in `website/js/konfig.js` `anfrageModus: 'demo'` auf `'mailto'` setzen. Mehr ist nicht nötig.
- **Inhalte ändern:** Quellen in `material/quelle-website/` (`seiten.py` = HTML und `_headers`, `main.js` = 3D), dann `bauen.sh`. CSS und `seite.js` liegen direkt in `website/`. Wer HTML direkt in `website/` ändert, verliert es beim nächsten Bauen.

## Seiten
| Seite | Eigenes Detail |
|---|---|
| Start | Minigolfbahn ALBATROS spielen, danach wird es Abend und der Tischplaner wächst aus dem Rasen. „Weiter mit … Gästen“ nimmt Zahl, Tischform und Anlass mit nach /feiern/ |
| /speisekarte/ | Ball rollt beim Scrollen auf einer Bahn neben der Karte bis ins Loch |
| /feiern/ | 3D-Festtafel im Abendrot mit Kerzen, Blumen und Lichterketten. Beim Scrollen fährt die Kamera hoch zum Planer. Hochzeit: Schleier, Zylinder, Blütenregen. Geburtstag: Partyhüte. Jubiläum: Kronen |
| /kontakt/ | Telleruhr mit Gabel und Messer (deutsche Zeit, grüner Rand 12 bis 20 Uhr), gezeichnete Lageskizze, Scorekarte |
| /impressum/, /datenschutz/ | Gerüst mit Platzhaltern |
| 404 | Ball rollt ins Aus |

## Technik
- Keine externen Anfragen, Schriften lokal (102 KB). HTML, CSS und Seiten-JS zusammen rund 22 KB gepackt, Standbild am Handy 21 bis 24 KB.
- three.js (149 KB gepackt) lädt nur auf Start und /feiern/, erst nach der Seite. Bis dahin steht ein Standbild. Im Datensparmodus lädt es erst beim Antippen von „Vormachen“ oder des Planers.
- Pixelverhältnis höchstens 1,6 (Handy) und 1,75 (Desktop). Bei niedriger Bildrate sinken Pixeldichte, Schatten-Takt und Baumzahl in drei Stufen. Außerhalb des Bildes und im Hintergrund-Tab ruht das Rendern.
- Ohne WebGL: Standbild und gezeichneter Tischplan, three.js wird nicht geladen. Ohne JavaScript: alle Inhalte lesbar, statt Scorekarte die Telefonnummer.
- Status: Feiertage in MV, Oster- und Pfingstsonntag sowie 24.12. bis 1.1. bitten um Anruf. Auch „morgen“ und „am Mittwoch“ werden dann nicht versprochen.
- noindex per Meta und Header, robots.txt ohne Disallow, strenge CSP. Wer das kleine Skript im `<head>` ändert, muss neu bauen, sonst passt der CSP-Hash nicht.

## Geprüft (Chromium, Skripte in `material/test-skripte/`)
- 320, 390, 768, 1440 px: kein Querscrollen, keine Konsolenfehler, keine externen Anfragen, je eine H1, Tippflächen ab 43 px. Alle internen Links und Sprungziele erreichbar.
- Spiel: Vormachen, Ziehen und Nochmal in allen vier Breiten, Tastatur auf Desktop. Wischen über dem Spielfeld scrollt.
- Formular: Pflichtfelder, vergangene Tage, abgelaufene Uhrzeit, Mo/Di, nach 19:30, beide Nachrichten, Kopieren. 13 Zeitpunkte für den Status, mit Gerät in New Yorker Zeit.
- Weniger Bewegung, ohne WebGL, ohne JavaScript, Doppelklick-Fassung.
- 371 Texte auf festen Flächen: alle mindestens 4,5:1. Texte über dem 3D-Bild nur per Auge geprüft.

## Abweichungen vom Design und von den Texten
| Was | Warum |
|---|---|
| „Tisch reservieren“ führt auf /kontakt/, Scorekarte dort eingebaut | Tims Vorgabe: Knöpfe auf eigene Seiten |
| „Weiter mit … Gästen“ auf /feiern/ füllt die Scorekarte darunter | Formularschritt, keine Navigation. Einzige Ausnahme |
| Anlass-Links auf /feiern/ führen auf /kontakt/ mit ausgefülltem Anlass | wie oben |
| Unterseiten-Köpfe auf dunklerem Grün | Gelb auf dem alten Grün hatte nur etwa 3,6:1 |
| Eigene kurze Texte: Demo-Hinweise, Feiertags-Status, „Diese Uhrzeit ist heute schon vorbei.“, zwei Foto-Platzhalter, Hinweis ohne JavaScript, Skizzen-Unterschrift | standen nicht in `04-texte.md`. Bitte gegenlesen |
| Kontaktfeld prüft auf Mailadresse oder mindestens 5 Ziffern | sonst keine Antwort möglich |

# Quellen
`00-briefing.md`, `01-recherche.md`, `03-design.md`, `04-texte.md`, `04-seo.md`, Prototyp Spielerisch. three.js 0.170 (MIT), Schriften OFL.

# Unsicher / Platzhalter
- **Bildrate auf echtem Handy nicht gemessen.** Hier lief nur ein Software-Renderer. Vor dem Termin auf Tims Handy und einem älteren Android testen. Safari und Firefox sind ebenfalls ungetestet.
- Farben vorläufig, Logo fehlt. Fotos, Karte, Preise, Allergene, Personenzahl, Impressum und Datenschutz sind Platzhalter.
- [PRÜFEN] „Polohemd“ durchgestrichen, Team-Namen, Konfirmation und Sommerfest, Appartements in 600 m.
- Die Lageskizze zeigt nur die ungefähre Reihenfolge der Orte.
- Telefonnummer und Mailadresse sind echt und anklickbar. Beim Vorführen nicht versehentlich anrufen.

# Für Kollegen
- **Test:** `node pruefen.js seiten`, `formular`, `sonder`, `spiel`, `spiel 320,768`. Jeder Lauf dauert unter einer Minute.
- **SEO:** Vorschaubilder (1200 × 630) liegen in `bilder/`. `og:url` und `og:image` fehlen, bis die Domain feststeht.
- **Vertrieb:** Auf /feiern/ „Hochzeit“ antippen (am Handy in der Scorekarte), das ist der schönste Moment nach dem Spiel.

---

# Fix-Runde 1 (27.12.2026)

Alle Punkte aus `06-test.md` sind bearbeitet. Neues Netlify-Paket: `albatros-demo-netlify.zip`.

- [x] **K1 Querformat:** Ab 560 px Breite und bis 500 px Höhe steht der Text links, die Bahn füllt rechts die Breite. Der Hinweis liegt unter dem Namen, der Spielstand unter der Bahn. Geprüft und per Touch bespielt: 844×390, 667×375, 568×320. Dafür gibt es eigene Standbilder (`*-flach.webp`). Die untere Leiste ist quer ausgeblendet, ab 680 px steht die Telefonnummer oben.
- [x] **W1 Plus und Minus:** mindestens 46 px in allen geprüften Breiten (320 bis 1300 px).
- [x] **W2 Gästezahl:** Tischform und Anlass ändern sie nicht mehr. „Weiter“ zeigt und übernimmt 150. Bewegt jemand danach den Regler, steht dort zum Beispiel „Die Scorekarte steht jetzt auf 99 statt 150 Personen.“
- [x] **W3 Tastatur:** Der Fokus bleibt auf dem Ball, die Ziellinie erscheint nach dem Ausrollen wieder. Nach dem Einlochen springt der Fokus auf „Nochmal“.
- [x] **W4 /feiern/ quer:** dunkler Verlauf hinter dem Text (gemessen ab 15:1), Festtafel rechts.
- [x] **W5 „Text kopieren“:** steht jetzt über der Nachricht und ist auf 390×844 und 375×667 nach dem Abschicken sichtbar.
- [x] **W6 Schrift 200 %:** Menü, Reiter und Überschriften brechen um, der Kopfbereich wächst mit, nichts überlappt. Rest: Sehr lange Wörter werden ohne Trennstrich geteilt („Feie-rn“), beim Punkt hinter „Warnemünde“ fehlen am Rand ein paar Pixel. Auf einem echten Handy nachsehen.
- [x] **L1** Eigener Schlag beendet das Vormachen, die Schlagzahl stimmt. **L2** Nach dem Drehen steht dort „Neue Bahn, neuer Versuch.“ **L3** Datum, Ort, Name und Kontakt kommen auf /feiern/ mit. **L4** eigene Meldung ab fünf Jahren. **L5** Ab 1.000 Personen fragt die Karte einmal nach, der zweite Tipp nimmt die Zahl an. **L6** Tippflächen mindestens 44 px. **L7** Buchstaben versinken früher, die Zeile steht links neben den Tischen und blendet am Handy aus (gemessen ab 5,8:1). **L8** Per Doppelklick keine Konsolenmeldungen mehr. **L9** Planer quer 249 bis 317 px hoch, passt ins Bild.
- [x] **Chef: Reihenfolge:** Tisch fragt zuerst „Wann?“, dann „Um wie viel Uhr?“. In der Feier-Karte steht das Datum dadurch auf Platz 2, vor der Personenzahl. So bleibt die Tab-Reihenfolge in beiden Karten richtig.
- [x] **Chef: abgelaufene Zeit:** Beim Abschicken kommt „13:30 Uhr ist heute schon vorbei. Wählt bitte eine spätere Zeit oder einen anderen Tag.“ Die Eingabe bleibt stehen, die Nachricht wird nicht erstellt. Das Gleiche gilt für einen vergangenen Tag.

**Nachgetestet:** alle Tester-Skripte, dazu die eigenen (`seiten` 250, `formular` 34, `sonder` 14, `spiel` je 12 bei 390/1440 und 320/768 px) und neu `runde1.js` (`form` 19, `spiel` 11). Alles ohne Fehler. Neue Bilder: `website/screenshots/`, quer mit `quer-*.jpg`.

**Weiter offen:** Safari, Firefox und echtes Handy nicht getestet, damit auch nicht die Bildrate quer.

**Für Kollegen**
- Datenschutztext: „Weiter“ auf der Startseite legt Datum, Ort, Name und Kontakt für den Wechsel nach /feiern/ in den `sessionStorage` und löscht sie dort sofort. Es wird nichts übertragen. Das gehört in den Text.
- Neue kurze Texte (Meldungen oben) stehen nicht in `04-texte.md`, bitte gegenlesen.
