# 03 – Design „edel-minimal“: Restaurant Kogan
Stand: 2026-12-27 · von: Webdesigner (Design-Wettbewerb, Richtung EDEL-MINIMAL)

# Ergebnis

## Die Idee in einem Satz
**Ein einziges weißes Tuch mit dem roten Kogan-Sechseck faltet sich beim Scrollen zu allem, was georgisch essen ausmacht:** Teigtasche, Käsebrot, Weingefäß. Am Ende liegt es wieder glatt da, das offene Viertel löst sich heraus, und darauf steht „Ihr Platz“.

## Drei Ideen
| | Idee | Urteil |
|---|---|---|
| **Sicher** | *Das Sechseck als Fenster.* Eine Sechseck-Maske öffnet nacheinander Gerichte. Große Schrift, viel Weiß. | Sauber, aber ohne eigene Fotos leer, und Masken allein kennt man. Die Maske lebt als Kapitelwechsel weiter. |
| **Mutig (gewählt)** | *„Die Faltung“.* Ein sechseckiges Tuch wird in Echtzeit-3D zu Chinkali, Adjaruli, Qvevri und wieder zum Tuch. | Supra heißt Tischtuch und Festmahl zugleich, Chinkali ist gefalteter Teig, das Logo ist ein Sechseck mit offenem Viertel. Eine Form erzählt alles, ganz ohne Fotos. |
| **Verrückt** | *Falten mit dem Finger.* Der Gast legt selbst jede Falte, sonst geht es nicht weiter. | Schön, hält aber Menschen auf, die nur einen Tisch wollen. Übrig bleibt: Die Form lässt sich mit Maus oder Finger drehen. |

**Abgrenzung:** keine Linie, keine Kamerafahrt, keine Physik, kein Abriss, kein Spieß und kein Messer. Eine durchgehend verformte 3D-Fläche gab es bei keinem früheren Kunden.

## Design-Tokens
| Name | Wert | Einsatz |
|---|---|---|
| Kogan-Rot | `#FD0202` | Logo und Druck auf dem Tuch, sehr große Wörter auf hellem Grund. Nie für kleinen Text |
| Grundrot | `#DC0000` | Flächen und Knöpfe. Weiß darauf hat rechnerisch rund 5,2:1 |
| Weiß | `#FFFFFF` | Tuch, Kopfzeile, Formular |
| Hafenlicht | `#D8E3E9` | kühle helle Fläche: Chinkali, Karte, Fuß |
| Saperavi | `#36040F` | Text auf Hell, Wein-Kapitel |
| Dotter | `#FFB80A` | nur das Eigelb, einmal auf der Seite |

- **Überschriften:** Anybody (variabel, Breite 50–150). Regel: **Jedes Kapitelwort hat fast dieselbe Höhe und Breite, nur die Buchstaben werden gestaucht oder gedehnt**, wie Falten in einem Tuch (Kchatschapuri 50 %, Chinkali 100 %, Qvevri 124 %).
- **Text:** Golos Text 400–600, 17 px, auf den Farbflächen bis 21 px.
- **Georgisch:** Noto Sans Georgian als Auszug (9 KB) für ხინკალი, ხაჭაპური, ქვევრი. Alle Zeichen geprüft vorhanden. Neue Wörter brauchen einen neuen Auszug.
- Alle drei Schriften lokal, Lizenz SIL OFL.
- **Knöpfe:** flaches Sechseck, mindestens 52 px hoch. Hover: Saperavi klappt aus der Mitte auf.
- **Raster:** linksbündig, Rand 20–64 px, keine Karten, keine Rahmen, keine Schatten an Kästen.

## Startseite: Abschnitte und Effekte
| # | Abschnitt | Effekt |
|---|---|---|
| 1 | **Georgien entfaltet sich.** Satz, „Tisch reservieren“, „Speisekarte ansehen“ | Tuch mit Originallogo wellt sich leicht, feine Knickfalten |
| 2 | **Chinkali** | Rand hebt sich, 18 Falten drehen sich zum Knoten |
| 3 | **Kchatschapuri** | Teigtasche öffnet sich zum Schiffchen, Eigelb geht auf |
| 4 | **Qvevri** | Schiffchen wächst zum Tongefäß, Grund wird dunkel |
| 5 | **Dieses Stück ist für Sie.** | Tuch wird glatt, Viertel löst sich: „Ihr Platz“ |
| 6 | **Reservieren** | Sechseck-Tisch: sechs Seiten sind sechs Plätze, antippen färbt sie rot. Danach Tag, Uhrzeit (passend zu den Öffnungszeiten), Name, Telefon. Öffnet eine fertige E-Mail |
| 7 | **In die Mitte** (sechs Gerichte) | Zeile klappt beim Darüberfahren rot auf |
| 8 | **Mit der Hand** (Chinkali essen) | drei Standbilder aus derselben 3D-Form: ganz, angebissen, nur der Knoten |
| 9 | **Aus dem Keller** (drei Weine) | ruhig, Weinfarbe im Sechseck |
| 10 | **Am Hafen** | Live-Status, Route, Zeiten |
| 11 | Fuß | „Kogan“ über die ganze Breite |

## Signature-Effekt technisch (`faltung.js`, ohne Bibliothek)
- **Netz:** Scheibe aus 88 × 360 Feldern, auf dem Handy 52 × 216. Der Vertex-Shader kennt vier Formen als Profilkurven und mischt immer zwei davon. Der Rand faltet zuerst, die Mitte folgt.
- **Druck:** Glatt trägt das Tuch das **unveränderte Originallogo**. Beim Falten blendet es in ein eigenes Blattmuster über. Es wird im Code gezeichnet und ist kein Teil des Logos.
- **Licht:** Schatten nehmen die Farbe der Fläche an, die Faltentäler werden dunkler.
- **Kapitelwechsel:** Jedes Kapitel ist echtes HTML. Das nächste öffnet sich als drehendes, wachsendes Sechseck (`clip-path`) genau hinter der Form.
- **Scrollweg:** 620svh am Desktop, 520svh am Handy. `s` läuft von 0 bis 4, gehalten wird jeweils um die ganzen Zahlen.
- **Pause:** Außerhalb des Bildes und bei verdecktem Tab wird nicht gerechnet.
- **Rückfall:** ohne JS, ohne WebGL2 oder nach Verlust der Grafik erscheinen automatisch die fünf Kapitel als normale Abschnitte mit Standbildern.

## Bewegungssprache
Alles wird gefaltet, nichts schwebt ein. Überschriften klappen Buchstabe für Buchstabe wie eine Ziehharmonika auf. Knöpfe und Gerichte klappen aus der Mitte auf. Kurve überall `cubic-bezier(.2,.75,.15,1)`. Kein eigener Mauszeiger, kein Laufband, kein Ladebildschirm.

## Handy und Barrierefreiheit
- Die Form wird aus dem freien Platz zwischen Überschrift und Text berechnet, auch auf kleinen Geräten (geprüft: 375 × 620, 390 × 844, 820 × 1180).
- Untere Leiste „Tisch reservieren / Anrufen“ nach dem Start, ausgeblendet über dem Formular.
- Seitlich wischen dreht die Form, senkrecht scrollen bleibt frei.
- Bildschärfe höchstens 1,5-fach, weniger Felder im Netz.
- `prefers-reduced-motion`: kein Festhalten, keine Bewegung, dieselben Kapitel mit Standbildern.
- Bedienung per Tastatur: Fokus auf einen verdeckten Knopf holt dessen Kapitel nach vorn.

## Unterseiten
Menülinks führen auf eigene Seiten. Im Prototyp gibt es dafür Kopfseiten, Links stehen dort als `…/index.html`, damit sie auch per Doppelklick funktionieren. Live: `/speisekarte/` usw.

```
KOPF (weiß, Logo, Menü, aktueller Punkt rot unterstrichen)
ROTES BLATT:  Seitentitel schmal und groß   |  eine Form als Standbild
INHALT
FUSS (wie Startseite)
```
| Seite | Form | Inhalt |
|---|---|---|
| `/speisekarte/` | Adjaruli | Gänge als Sprungleiste (sticky). Gericht groß und schmal, Beschreibung, „vegan“. Preis rechts, sobald die Restaurantkarte da ist. Grund wechselt je Gang Weiß / Hafenlicht, Wein auf Saperavi. **Keine Faltung beim Scrollen: Wer hier ist, will lesen.** |
| `/georgische-kueche/` | Chinkali | Supra, Tamada, Chinkali, die drei Kchatschapuri-Formen (Imeruli, Megruli, Adjaruli), Qvevri. Pro Thema ein Farbblatt mit Riesenwort. Neue Formen als Standbild aus `faltung.js` |
| `/kontakt/` | Tuch mit Logo | Sechseck-Reservierung, Zeiten, Route, danach Impressum und Datenschutz (später eigene Seiten) |

Neue Standbilder: `index.html?still=1` öffnen, `window.__still({s:2, z:{x:0,y:0,scale:1}})` liefert ein PNG mit durchsichtigem Grund.

## Bildbedarf
Die Startseite funktioniert ohne Fotos. Später gewinnen echte Bilder an drei Stellen: Gastraum und Hafen in „Am Hafen“, Tisch von oben in „In die Mitte“, Keller in „Aus dem Keller“. Am besten randlos, mit Sechseck-Maske aufgedeckt.

## Dateien
- Prototyp: `material/prototyp-edel-minimal/index.html` (dazu `style.css`, `app.js`, `faltung.js`, `logo-daten.js`, `fonts/`, `bilder/`)
- Screenshots: `material/prototyp-edel-minimal/screenshots/`, jeweils `1440-…` und `390-…`: hero, effekt-mitte-1, chinkali, kchatschapuri, qvevri, effekt-mitte-2, ihr-platz, ganze-seite, ruhige-fassung. In „ganze-seite“ sind die Kapitel des Effekts untereinander gesetzt.

# Quellen
Fakten nur aus `01-recherche.md`. Farbe und Logo aus `material/logo-kogan-website.png`. Alle Formen und Muster selbst programmiert. Schriften aus den Fontsource-Paketen (npm).

# Unsicher / Platzhalter
- [PRÜFEN] Öffnungszeiten, Telefon, Mail: aus der Recherche, stehen im Prototyp sichtbar. Vor dem Livegang bestätigen lassen. Vom Formular hängen auch die Uhrzeiten daran.
- [PRÜFEN] Gerichte und Weine stammen aus Suchauszügen. Preise fehlen bewusst (vermutlich Lieferpreise).
- [PRÜFEN] „Aus dem Keller“: Laut WIRO gibt es Wein aus dem Keller (nur Suchauszug).
- „Ihr Platz“ im offenen Viertel ist **unsere** Deutung des Logos. Den Inhaber fragen, ob sie ihm gefällt.
- [FEHLT] Impressum, Datenschutz, Restaurantpreise, Allergene, Logo als Vektor (das PNG ist nur 370 px breit und wird auf großen Bildschirmen leicht weich).
- Flüssigkeit auf echten Mittelklasse-Handys ist **nicht gemessen**, hier lief nur ein Software-Browser.

# Für Kollegen
- **Entwicklung:** Form und Text sind getrennt, Texte lassen sich ohne 3D-Kenntnisse ändern. Einstellwerte je Kapitel stehen in `pose()` in `app.js`. Auf einem echten Android testen, notfalls Netz (`NT`, `NU`) und Bildschärfe in `faltung.js` senken.
- **Text:** „Bei uns mit Fleisch oder Käse“ und „Käse und Brot, mehr sagt der Name nicht“ sind Entwürfe. Vitali Kogan kommt nicht vor, die WIRO-Zitate auch nicht, weil der Wortlaut offen ist.
- **SEO:** H1 ist „Georgien entfaltet sich.“, der Ort steht direkt darunter und im Seitentitel.
