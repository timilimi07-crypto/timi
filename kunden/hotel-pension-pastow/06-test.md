# 06 – Test: Hotel-Pension Pastow (Demo-Website, Design edel-minimal)
Stand: 2026-12-20 · von: Tester
Grundlage: 00-briefing, 01-recherche, 03-design, 04-texte, 05-website · getestet: `website/index.html`, `impressum.html`, `datenschutz.html`

## Ergebnis

**Mit Fehlern – aber nichts blockiert.** Ein Gast kann auf jedem getesteten Gerät die Seite lesen, anrufen, die Route öffnen und eine Anfrage absenden. Die Technik ist sauber: keine Konsolenfehler, keine externen Anfragen, flüssiges Scrollen. Vor der Vorführung beim Inhaber sollten aber die Punkte S1 und S2 behoben sein. S1 sieht der Inhaber auf seinem Handy sofort am Ende des Heros.

### Wie getestet
- Playwright 1.63 mit Chromium (in der Sitzung ist nur Chromium installiert, **kein WebKit/Safari**). Lokaler HTTP-Server, nach dem Test beendet.
- Geräte: iPhone 13 (390 × 664 sichtbare Fläche, Touch), iPhone SE (320 × 568), iPhone 13 quer (750 × 342), Pixel 7 (412 × 839), Tablet 768 × 1024, Desktop 1440 × 900. Zusätzliche Breitenprüfung: 320, 375, 390, 412, 768, 1024, 1440.
- Zusätzlich: reduzierte Bewegung, ohne JavaScript, Uhrzeit im Browser gesetzt (7 Uhrzeiten plus ein Gerät in der Zeitzone New York), Tastatur (40 Tabs), Scroll-Ruckel-Messung (normal und mit 4-fach gedrosselter CPU), Lighthouse (Handy und Desktop).
- Alle neuen Screenshots liegen in `website/screenshots/test-*.png`. Die Aufnahmen des Webentwicklers ohne `test-` habe ich nicht angefasst.

### Fehlerliste

#### Blockiert
– keine –

#### Stört

**S1 – Hero-Ende am Handy: „Die Zimmer ansehen“ liegt über Seitentitel und km-Zähler**
- Gerät: iPhone 13 hochkant (664 px sichtbare Höhe, also Safari mit eingeblendeten Leisten), deutlich schlimmer auf dem iPhone SE. Auch mit reduzierter Bewegung, denn dort ist das Endbild sofort zu sehen. Auf dem Pixel 7 (839 px) ist alles in Ordnung.
- Schritte: Seite öffnen und bis zum Ende des Heros scrollen („Still.“ und die Sonne stehen, die Buttons erscheinen).
- Beobachtung: Der zweite Button „Die Zimmer ansehen“ liegt auf „Hotel-Pension Pastow · Ruhige Pension …“ (H1) und auf „Rostock-Zentrum / Luftlinie“. Auf dem SE liegen beide Buttons über der H1, die Texte sind unleserlich übereinander.
- Screenshots: `website/screenshots/test-iphone-hero-100.png`, `test-iphonese-hero-100.png`, `test-iphone-ruhig-hero.png`. Zum Vergleich ohne Fehler: `test-android-hero-100.png`.
- Vorschlag: Auf dem Handy die `.hero-foot` ausblenden, sobald `.hero-cta.on` gesetzt ist (oder sie unter die Buttons schieben). Alternativ ab `max-height:720px` die Buttons nebeneinander und kleiner setzen oder `--hz` auf ca. 52 % senken. Danach auf 568, 664 und 844 px Höhe nachprüfen.

**S2 – Datenschutzseite ist am Handy zu breit (seitliches Scrollen)**
- Gerät: alle Breiten bis 412 px (gemessen: `scrollWidth` 462 px bei 320, 375, 390 und 412 px). Tablet und Desktop sind in Ordnung, das Impressum auch.
- Schritte: Im Footer auf „Datenschutz“ tippen.
- Beobachtung: Die Überschrift „Datenschutzerklärung“ (Mindestgröße 54 px) passt nicht in die Zeile. Die Seite lässt sich seitlich verschieben, der Button „Anfragen“ oben rechts ist abgeschnitten.
- Screenshot: `website/screenshots/test-iphone-datenschutz-ueberbreite.png` (ganze Seite: `test-iphone-datenschutz.png`)
- Vorschlag: `Datenschutz&shy;erklärung` im HTML, oder `.legal h1{hyphens:auto;overflow-wrap:anywhere}`, oder am Handy `clamp(40px,…)`.

**S3 – Handy quer: Hero zerfällt**
- Gerät: iPhone 13 quer (750 × 342).
- Schritte: Handy drehen und bis zum Hero-Ende scrollen.
- Beobachtung: „Still.“ ragt oben unter die Navigation. Die Buttons liegen über H1 und Zähler und verschwinden zur Hälfte unter der Daumenleiste.
- Screenshot: `website/screenshots/test-iphone-quer-hero-100.png`
- Vorschlag: eigene Regel `@media (orientation:landscape) and (max-height:500px)`: „Still.“ kleiner (z. B. 22vh), `.hero-foot` ausblenden, Buttons nebeneinander über der Daumenleiste.

**S4 – Kein Menü am Handy**
- Gerät: alle Breiten unter 821 px.
- Beobachtung: Am Handy gibt es oben nur „Anfragen“ und unten die Daumenleiste (Anrufen · Route · Anfragen). Wer schnell zu Zimmern/Preisen oder zur Lage will, muss die ganze Seite scrollen: rund 11.800 px, davon 2 Bildschirme Hero. Dazu kommt: Der Nav-Button „Anrufen“ (`li.only-m`) wird **nie angezeigt**, weil `.nav .only-m{display:none}` in der Handy-Regel nicht wieder eingeschaltet wird. Laut 05-website soll er im Handy-Kopf stehen. Durch die Daumenleiste fehlt die Funktion zwar nicht, der Code ist aber toter Code.
- Screenshot: `website/screenshots/test-iphone-hero-0.png` (Kopf nur mit „Anfragen“)
- Vorschlag: am Handy eine schlanke Sprungzeile (Zimmer · Frühstück · Lage) unter dem Kopf oder als ausklappbares Menü. Den `only-m`-Eintrag entweder anzeigen oder löschen.

**S5 – Tippflächen unter 44 px**
- Gerät: Handy (iPhone 13 / Pixel 7).
- Beobachtung (Breite × Höhe in px): Telefonnummer im Kontaktblock 94 × 21, Telefonnummer im Footer 78 × 17, Link „Datenschutzerklärung“ in der Einwilligung 139 × 18, Formularfelder 40–41 hoch, Textlinks („Frühstück dazubuchen“, „Familienzimmer anfragen“, „Route planen“) 37 hoch, Skip-Link 36 hoch. Die Checkbox selbst ist 22 × 22, über das Label aber gut antippbar (geprüft).
- Screenshot: `website/screenshots/test-iphone-anfrage.png`
- Vorschlag: `min-height:44px` für `.ask input, .ask select`, Telefon-Links mit `padding:12px 0; display:inline-block`, Textlinks mit 4 px mehr Polsterung.

**S6 – Link „Datenschutzerklärung“ im Formular verwirft die Eingaben**
- Gerät: alle.
- Schritte: Formular halb ausfüllen und im Einwilligungstext auf „Datenschutzerklärung“ tippen.
- Beobachtung: Der Link öffnet sich im selben Tab. Wer zurückgeht, findet je nach Browser ein leeres Formular. Gerade am Handy ist das ärgerlich.
- Vorschlag: `target="_blank" rel="noopener"` mit Hinweis „(öffnet in neuem Tab)“ oder die Datenschutz-Kurzinfo direkt im Formular aufklappbar machen.

#### Kosmetisch

**K1 – Abschnittsnummer „05“ fehlt.** Sichtbar sind 01, 02, 03, 04, 06, 07. Der Garten (`#garten`) hat keine `sec-head`-Zeile. Ort: alle Geräte, zwischen Frühstück und Lage. Vorschlag: `05 — Garten` ergänzen oder neu durchnummerieren. Screenshot: `test-iphone-garten.png`.

**K2 – Live-Status „in 6 Std. 0 Min.“ / „noch 4 Std. 0 Min.“** Bei vollen Stunden steht „0 Min.“ da. Schritte: Uhrzeit 08:00 bzw. 14:00 Berlin. Vorschlag: In `fmtDur` die Minuten weglassen, wenn sie 0 sind. (Alle anderen Zustände stimmen, siehe unten.)

**K3 – Lärmwörter im Hero am Handy.** „PARKPLATZ SUC…“ und „LIEFERV…“ sind am rechten Rand abgeschnitten. „MITTEILUNGEN“ liegt genau auf „Stadt“, „SIRENE“ auf „ist“, dadurch ist der erste Satz beim Öffnen schwer lesbar. Das ist zum Teil gewollt (Lärm), aber der erste Satz sollte frei stehen. Screenshot: `test-iphone-hero-0.png`. Vorschlag: am Handy die `left/top`-Werte der Wörter neu setzen (rechts max. ~70 %) und das Satzband aussparen.

**K4 – „Bewertungen auf Booking.com ansehen →“ sieht aus wie ein Link, tut aber nichts.** Daneben steht korrekt „FEHLT Booking-Link“. Für die Demo in Ordnung, vor Livegang den Link setzen oder den Text bis dahin ausblenden.

**K5 – Doppelzimmer + 3/4 Gäste:** Die Fehlermeldung steht nur am Feld „Zimmer“, das Feld „Gäste“ wird nicht markiert. Verständlich ist es trotzdem. Screenshot: `test-iphone-formular-doppelzimmer-4-gaeste.png`.

**K6 – Nach der Danke-Meldung** gibt es keinen Weg zu einer zweiten Anfrage ohne Neuladen. Optional: Link „Weitere Anfrage stellen“.

**K7 – Kontaktfeld nimmt „1 2 3 4 5 6“ als Telefonnummer an.** Das ist harmlos, ich erwähne es nur der Vollständigkeit halber.

**K8 – Lighthouse meldet Kontrast 1,3 : 1** bei den noch hellen Wörtern in „01 Das Haus“. Das ist der gewollte Scroll-Effekt (die Wörter werden beim Scrollen dunkel; mit reduzierter Bewegung sind sie sofort dunkel). Kein Handlungsbedarf, nur als Erklärung für die 97 Punkte bei Barrierefreiheit.

### Was bestanden hat
| Bereich | Ergebnis |
|---|---|
| Konsole, Requests | 0 Fehler/Warnungen, 0 fehlgeschlagene Requests, **0 externe Requests** auf allen Geräten, auch nicht beim Laden (Datenschutz-Versprechen stimmt) |
| Überbreite Startseite | `scrollWidth` = Breite bei 320–1440 px an jeder Abschnittsposition; Impressum ebenso. Ausnahme: Datenschutz (S2) |
| Hero „laut → still“ | Reihenfolge stimmt auf allen Geräten: Satz 1 → „Sechs Kilometer Luftlinie weiter …“ → „Still.“ → Sonne → Buttons. Zähler steht bei 0,0 → 1,7 → **6,0 genau mit Satz 2**. Lärmwörter verschwinden nacheinander (12 → 10 → 5 → 0). Screenshots `test-{iphone,android,tablet,desktop}-hero-{0,20,45,70,100}.png` |
| Flüssigkeit | Schnelles Scrollen über die ganze Seite: Median 16,7 ms/Frame, 95 % ≤ 16,8 ms, keine Frames über 50 ms. Gleiches Ergebnis am Pixel 7 mit 4-fach gedrosselter CPU |
| Lighthouse | Handy: Leistung 98, Barrierefreiheit 97, Best Practices 100, SEO 100 (LCP 2,4 s, CLS 0). Desktop: 100/97/100/100. Gesamtgewicht ca. 237 KB |
| Navigation / Anker | Zimmer, Frühstück, Lage, Hero-Buttons, „Jetzt anfragen“: Der Abschnitt steht jeweils 76–90 px unter der Oberkante und ist nicht vom Kopf verdeckt. Der aktive Menüpunkt wird unterstrichen. Keine toten Anker |
| „Familienzimmer anfragen“ | springt zum Formular und wählt Familienzimmer + 3 Gäste vor (Desktop und iPhone) |
| Links | `tel:+493820414310` an 4 Stellen + Daumenleiste; Google-Maps-Route mit `target="_blank" rel="noopener"` und Screenreader-Hinweis; Impressum/Datenschutz 200; Favicons, OG-Bild, robots.txt, sitemap.xml 200 |
| Formular – Fehlerfälle | alle Texte wörtlich wie 04-texte: leer (5 Meldungen + Sammelmeldung, Fokus aufs erste Feld), Anreise in der Vergangenheit, Abreise = Anreise, Abreise vor Anreise, Doppelzimmer mit 4 Gästen, Name nur aus Leerzeichen, Kontakt „abc“/„12345“/„test@x“/„------“ abgelehnt, „0381 123456“, „+49 381 1234567“, „a@b.de“ angenommen, fehlende Einwilligung. Fehler werden nach dem ersten Absenden live nachgeführt. Screenshots `test-iphone-formular-*.png` |
| Danke + Demo-Modus | Formular verschwindet, Danke-Meldung bekommt den Fokus, Demo-Hinweis „Es wurde nichts gesendet und nichts gespeichert …“ steht da. Screenshot `test-iphone-danke-demo.png` |
| Datumsfelder | `min` = heutiges Datum in Berlin (auch bei Gerätezeitzone New York und um 23:30 Uhr korrekt), Abreise-`min` folgt der Anreise |
| Live-Status (Berlin-Zeit) | 08:00 „heute ab 14 Uhr“, 13:59 „in 1 Min.“, 14:00 „läuft gerade“, 16:45 „noch 1 Std. 15 Min.“, 17:59 „noch 1 Min.“, 18:00 und 23:30 „wieder morgen ab 14 Uhr“. Gerät in New York 10:00 → richtig „läuft gerade“ (16:00 Berlin). Screenshot `test-desktop-status-1645.png` |
| Tastatur | Skip-Link erscheint oben links und springt zu `#haus`. Reihenfolge logisch (Marke → Menü → Hero-Buttons → Inhalt → Formular → Footer → Daumenleiste). Fokus überall sichtbar, auch bei den Formularfeldern (Rahmen um das Feld). Screenshots `test-desktop-skiplink.png`, `test-desktop-fokus-eingabefeld.png`, `test-*-tastatur-8.png` |
| Reduzierte Bewegung | Hero genau 1 Bildschirm hoch, Endbild sofort, keine laufenden Animationen, kein „Hören Sie das?“. Screenshots `test-{iphone,desktop}-ruhig-*.png`. (Normalmodus: Stillhalte-Hinweis kommt nach 6 s, `test-desktop-stillhalten.png`) |
| Ohne JavaScript | ruhiges Endbild, alle Inhalte sichtbar, keine Überbreite (`test-iphone-ohne-js*.png`) |
| Inhalt | Name überall „Hotel-Pension Pastow“ (mit Bindestrich, „Garni“ nur in `alternateName` und als Kicker „Garni · Zimmer mit Frühstück“). Telefon 038204 14310 und Adresse Alte Schulstraße 36a, 18184 Broderstorf (OT Pastow) identisch mit 01-recherche. Note 8,9 / 436 / Stand 20.12.2026 identisch. Keine unmarkierten Platzhalter: alle offenen Punkte tragen sichtbar „FEHLT“ oder „PRÜFEN“, im Code `[FEHLT: …]`/`[PRÜFEN: …]`. Keine Rechtschreib- oder Tippfehler gefunden |

## Quellen
- Eigene Playwright-Läufe vom 2026-12-20 (Chromium 1243, Geräteprofile „iPhone 13“, „iPhone 13 landscape“, „iPhone SE“, „Pixel 7“ und eigene Viewports), Lighthouse-Berichte Handy/Desktop aus derselben Sitzung.
- Abgleich mit 01-recherche.md (Name, Telefon, Adresse, Note), 04-texte.md (Fehler-, Danke- und Statustexte), 05-website.md (zugesagte Funktionen).
- Code gelesen: `website/index.html`, `js/main.js`, `css/style.css` (nur zur Ursachensuche, nichts geändert).

## Unsicher / Platzhalter
- **Kein echtes Safari getestet.** Die iPhone-Profile laufen in Chromium mit iPhone-Größe und -UA. Offen bleiben also: Verhalten des Sticky-Heros beim Ein- und Ausblenden der Adressleiste, Aussehen der Datumsfelder (im Test US-Format „mm/dd/yyyy“, weil Headless-Chromium so rendert; ein deutsches iPhone zeigt TT.MM.JJJJ bzw. ein Rad) und das Öffnen von `tel:`/Maps. **Bitte einmal auf einem echten iPhone durchtippen**, am besten Tims eigenes.
- **mailto-Modus nicht live getestet**, weil `CONFIG.anfrageMail` leer ist (Demo-Modus). Der Code ist gelesen und plausibel (Betreff „Zimmeranfrage TT.MM.JJJJ–TT.MM.JJJJ“, alle Felder im Text). Nachtesten, sobald die E-Mail-Adresse eingetragen ist.
- Ladezeit nur lokal gemessen. Auf Netlify mit echtem Mobilnetz wird LCP etwas höher liegen, bei 237 KB aber unkritisch.
- Inhaltliche `[FEHLT]`/`[PRÜFEN]`-Punkte (Preise, E-Mail, Fotos usw.) sind keine Testfehler. Sie stehen schon in brauche-vom-kunden.md; neues Material ist nicht nötig.

## Für Kollegen
- **Webentwickler:** Zuerst S1 und S2 (vor der Vorführung beim Inhaber), dann S3 bis S6. Danach bitte kurz Bescheid geben, dann teste ich nach. Beim Nachtest prüfe ich zusätzlich 568/664/844 px Höhe, quer und die Datenschutzseite bei 320 px.
- **Chef:** Wenn die Demo auf dem Handy des Inhabers gezeigt wird und das ein kleineres iPhone ist, fällt S1 als Erstes auf. Ich empfehle, das vorher beheben zu lassen.
- Zu 05-website, „Prüfung … keine Überbreite“: Das stimmt für die Startseite, für `datenschutz.html` am Handy aber nicht (S2).
- Hinweis zur Testumgebung: Auf Port 8765 lief noch ein `http-server` aus meinem ersten, abgebrochenen Testlauf. Er lieferte nachweislich dieselben Dateien aus (byte-gleich geprüft) und ist jetzt beendet.

---

## Nachtest Fix-Runde 1 (2026-12-20)

**Ergebnis: bestanden, mit 2 neuen kleinen Fehlern im Handy-Menü.** Alle Punkte S1 bis S6 und K1 bis K6 sind behoben. Es gibt keine Regressionen: 0 Konsolenfehler/-warnungen, 0 fehlgeschlagene oder externe Requests, keine Überbreite. Für eine Demo beim Inhaber reicht das. N1 sollte trotzdem vor dem Livegang behoben werden.

Getestet mit Playwright/Chromium über einen eigenen HTTP-Server (Port 8791, danach beendet), auf iPhone 13 (390 × 664), iPhone SE (320 × 568), iPhone 13 quer (750 × 342), Pixel 7, Tablet 768 und Desktop 1440. Jedes Gerät lief normal und mit reduzierter Bewegung. Breiten 320, 360, 375, 412, 768, 1024 und 1440 jeweils für Startseite, Impressum und Datenschutz. Screenshots: `website/screenshots/nachtest-*.png`.

### Abgehakt (aus dem ersten Test)
| Punkt | Ergebnis | Nachweis |
|---|---|---|
| **S1** Hero-Ende auf kleinen iPhones | ✅ behoben. Keine Überlappung der Hero-Buttons mit Titel, Zähler, Daumenleiste oder Pause-Knopf auf allen 6 Geräten, normal und mit reduzierter Bewegung (gemessen) | `nachtest-iphone13-hero-100.png`, `nachtest-se-hero-100.png`, `nachtest-iphone13-ruhig-hero-100.png`, `nachtest-se-ruhig-hero-100.png` |
| **S2** Datenschutz zu breit | ✅ behoben. Überbreite 0 bei 320–1440 px | `nachtest-iphone13-datenschutz.png` |
| **S3** Handy quer | ✅ behoben. Ruhiges Endbild, „Still.“ auf der Linie, Buttons nebeneinander, nichts verdeckt | `nachtest-quer-hero-0.png` |
| **S4** Handy-Menü | ✅ vorhanden (Details und 2 neue Fehler siehe unten). Der tote „Anrufen“-Eintrag ist weg. Kopf: „Menü · Anfragen“, auf dem SE nur „Menü“ (Anfragen steht in der Daumenleiste) | `nachtest-iphone13-menue-offen.png`, `nachtest-se-menue-offen.png` |
| **S5** Tippflächen ≥ 44 px | ✅ behoben. Am Handy kein Bedienelement unter 44 px Höhe. Nur noch der Desktop-Menüpunkt „Lage“ ist 37 px breit (bei 44 px Höhe), das ist unkritisch | – |
| **S6** Datenschutz-Link im Formular | ✅ öffnet in neuem Tab (`_blank`, `noopener`, Hinweis für Screenreader), das Formular behält die Eingaben | – |
| **K1** „05“ fehlte | ✅ 01–07 lückenlos | `nachtest-iphone13-k1-garten.png` |
| **K2** „0 Min.“ | ✅ 08:00 „in 6 Std.“, 14:00 „noch 4 Std.“, 16:45 „noch 1 Std. 15 Min.“, 18:30 „wieder morgen ab 14 Uhr“ | – |
| **K3** Lärmwörter am Handy | ✅ kein Wort am Rand abgeschnitten, keins im Satzband, keins unter dem Pause-Knopf (gemessen). Der erste Satz steht frei | `nachtest-iphone13-hero-0.png` |
| **K4** Booking-Text wie Link | ✅ grau, ohne Pfeil und ohne Linie, das FEHLT-Etikett bleibt | `nachtest-iphone13-k4-booking.png` |
| **K5** Gäste nicht markiert | ✅ Bei Doppelzimmer mit 4 Gästen sind „Zimmer“ und „Gäste“ `aria-invalid` | `nachtest-iphone13-formular-k5-gaeste.png` |
| **K6** Weitere Anfrage | ✅ „Weitere Anfrage stellen“ leert das Formular, zeigt keine alten Fehler mehr, setzt den Fokus auf „Anreise“. Ein erneutes leeres Absenden zeigt wieder 4 Fehler | `nachtest-iphone13-danke.png`, `nachtest-iphone13-weitere-anfrage.png` |
| K7 („1 2 3 4 5 6“) | bewusst gelassen, einverstanden | – |
| K8 (Kontrast Scroll-Wörter) | kein Handlungsbedarf, Ausgangsdeckkraft jetzt .5 | – |

### Neue Teile geprüft
- **Handy-Menü:** Knopf 78 × 44 px. Er öffnet das Panel (`aria-expanded=true`, die Beschriftung wechselt auf „Schließen“), Links 61 px hoch. Ein Tipp auf „Lage“ schließt das Menü und springt zum Abschnitt (76 px unter der Oberkante). Escape schließt und gibt den Fokus an den Knopf zurück. Beim Öffnen per Tastatur liegt der Fokus auf „03 Zimmer“. Beim Runterscrollen weicht der Kopf aus, beim Hochscrollen kommt er zurück. Ab 1024 px gibt es das normale Menü ohne Knopf.
- **Pause-Knopf:** am Handy „Pause“/„Weiter“, am Desktop „Bewegung anhalten“/„Bewegung fortsetzen“. Der Screenreader-Name ist immer „Bewegung anhalten“, `aria-pressed` wechselt. 93 × 44 bzw. 198 × 44 px. Angehalten: Hero springt auf 1 Bildschirm ins Endbild, keine laufenden Animationen, Canvas steht, kein „Hören Sie das?“ nach 7 s. Ein zweiter Klick stellt alles wieder her. Mit reduzierter Bewegung ist der Knopf ausgeblendet. In der Tastaturreihenfolge kommt er direkt nach „Anfragen“. Screenshots `nachtest-iphone13-pause-an.png`, `nachtest-desktop-pause-an.png`, `…-pause-aus.png`.
- **Canvas-Ruhe:** Nach 10 s ohne Eingabe bleibt das Bild stehen, nach einer Mausbewegung läuft es wieder (Handy und Desktop).
- **Formular ohne Checkbox:** keine Checkbox mehr. Der Hinweistext „Ihre Angaben verwenden wir nur, um Ihre Anfrage zu beantworten. Mehr dazu in der Datenschutzerklärung.“ steht da, der Link ist 45 px hoch. Leeres Absenden zeigt 4 Fehler (Anreise, Abreise, Name, Kontakt) plus Sammelmeldung, Fokus auf „Anreise“. Danke-Meldung bekommt den Fokus. Screenshot `nachtest-iphone13-formular-fehler.png`.
- Neue Dateien `fonts/OFL.txt` und `_headers` werden ausgeliefert (200). `aria-live` am Status ist entfernt.

### Regressionen
| Prüfung | Ergebnis |
|---|---|
| Konsole / Requests | 0 Fehler, 0 Warnungen, 0 fehlgeschlagen, 0 extern (alle Läufe) |
| Überbreite | 0 auf allen Geräten an jeder Scrollposition; Startseite, Impressum und Datenschutz bei 320–1440 px |
| Hero-Ablauf | auf allen hochkant-Geräten und Desktop unverändert: Satz 1 → „Sechs Kilometer Luftlinie weiter …“ (Zähler 6,0) → „Still.“ → Buttons. Mit reduzierter Bewegung und quer: sofort Endbild, 6,0 |
| Anker / Links | keine toten Anker, alle Dateien 200, `tel:` und Maps-Link unverändert |
| Flüssigkeit | Pixel 7 mit 4-fach gedrosselter CPU: Median 16,7 ms, 95 % ≤ 33 ms, keine Frames über 50 ms (vorher 95 % ≤ 16,8 ms; leicht schlechter, aber ohne spürbare Ruckler) |

### Neue Fehler

**N1 – stört: Im Handy-Menü liegt „Route planen“ unter der Daumenleiste, ein Tipp darauf ruft an**
- Gerät: iPhone SE (320 × 568), allgemein Handys mit wenig Höhe.
- Schritte: „Menü“ öffnen und unten auf „Route planen“ tippen.
- Beobachtung: Das Panel (`z-index` 49) liegt unter der Daumenleiste (`z-index` 55). Die Mitte von „Route planen“ (y 491–539) liegt im Bereich der Daumenleiste (ab y 500). Der Tipp trifft deshalb „**Anrufen**“ der Daumenleiste. Das Panel lässt sich zwar scrollen (649 px Inhalt bei 568 px Höhe), das sieht man aber nicht.
- Screenshot: `website/screenshots/nachtest-se-menue-offen.png`
- Vorschlag: Daumenleiste ausblenden, solange das Menü offen ist (z. B. `html.menu-open .mbar{display:none}`), oder dem Panel `padding-bottom` in Höhe der Daumenleiste (ca. 90 px) geben.

**N2 – kosmetisch: Menü hält Fokus und Scrollen nicht fest**
- Gerät: Handy, Tastatur bzw. Bildschirmleser. Scrollen betrifft alle.
- Schritte: Menü öffnen, mehrmals Tab drücken bzw. auf dem Panel wischen.
- Beobachtung: Nach „Route planen“ springt der Fokus auf Elemente hinter dem Panel (Pause, Zimmer anfragen …), das Menü bleibt offen. Die Seite dahinter scrollt mit, und ein Tipp auf eine leere Stelle im Panel schließt es nicht.
- Screenshot: `website/screenshots/nachtest-iphone13-menue-scroll.png`
- Vorschlag: Solange das Menü offen ist, `inert` auf `main`, `footer` und `.mbar` setzen (oder den Fokus im Panel halten) und `overflow:hidden` auf `body`. Optional: Tipp auf eine leere Fläche schließt.

### Weiter offen (unverändert aus dem ersten Test)
- Kein echtes Safari/iPhone getestet (Adressleiste, Datumsfelder, `tel:`/Maps). Bitte einmal am echten Gerät durchtippen.
- mailto-Modus erst testbar, wenn `CONFIG.anfrageMail` gesetzt ist.
