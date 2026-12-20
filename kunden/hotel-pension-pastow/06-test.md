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
