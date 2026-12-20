# 05 – Website: Hotel-Pension Pastow (Demo, Design EDEL-MINIMAL)
Stand: 2026-12-20 · von: Webentwickler
Grundlage: 00-briefing, 01-recherche, 03-design (edel-minimal), 04-seo, 04-texte, brauche-vom-kunden, Prototyp `material/prototyp-edel-minimal/`

## Ergebnis

### Wie starten
- **Doppelklick** auf `website/index.html`. Die Seite läuft ohne Build, ohne Server und ohne Internet (Schriften liegen lokal).
- **Netlify:** Ordner `website/` per Drag-and-drop hochladen. Ein Build-Befehl ist nicht nötig.
- Vor dem Livegang `domain-fehlt.example` überall ersetzen: `index.html` (canonical, og:url, og:image, JSON-LD), `impressum.html`, `datenschutz.html`, `robots.txt`, `sitemap.xml`.

### Aufbau `website/`
| Datei | Inhalt |
|---|---|
| `index.html` | One-Page mit Hero, 01 Haus, 02 Gäste, 03 Zimmer, 04 Morgen, 05 Garten, 06 Lage, 07 Ankommen und Anfrage, Footer |
| `impressum.html`, `datenschutz.html` | Gerüste mit `[FEHLT]`, `noindex, follow`, gleiche Optik |
| `css/style.css` | gesamtes Design, Tokens aus 03-design |
| `js/main.js` | alle Effekte, Live-Status, Formular. **Oben ein `CONFIG`-Block:** E-Mail für die Anfrage, Schalter für Betriebsferien, Check-in-Zeiten |
| `fonts/` | Cormorant Garamond 300/400/500 (+ kursiv) und Manrope 400/500/600, woff2, SIL OFL, zusammen ca. 200 KB |
| `bilder/LIESMICH.txt` | erwartete Foto-Dateinamen (aus 04-seo); noch keine Fotos |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | aus der Wortmarke: Horizontlinie mit Rapssonne |
| `og-hotel-pension-pastow.jpg` | Vorschaubild 1200 × 630 (Wortmarke auf Horizont, kein Foto vorgetäuscht) |
| `robots.txt`, `sitemap.xml` | mit Platzhalter-Domain; Sitemap enthält nur die Startseite |
| `screenshots/` | 71 Playwright-Aufnahmen (Desktop 1440, Handy 390, jeweils auch „ruhig“) |

### Umgesetzte Effekte (aus 03-design, poliert)
1. **Signature „Die Linie wird still“** (Canvas, Sticky-Hero 270vh / Handy 200vh): 23 bzw. 13 zitternde Linien, Lärmwörter verschwinden nacheinander, die Zeit läuft langsamer (bis 15 %), alles verschmilzt zu einem Horizont, „Stil*l*.“ steigt aus der Maske, die Rapssonne geht auf.
   - **Poliert:** Der Kilometerzähler erreicht **6,0 km genau in dem Moment**, in dem „Sechs Kilometer / Luftlinie *weiter …*“ vollständig steht (vorher stand dort ca. 3,6). Neu ist ein weicher Sonnenschein über dem Horizont (nur oberhalb der Linie). Der Scroll-Hinweis hat eine atmende Linie. Der Canvas-Loop stoppt komplett, sobald der Hero nicht sichtbar ist, und baut sich bei der Handy-Adressleiste nicht neu auf. Das Abschneiden der Oberlängen bei „Still.“ ist behoben.
2. **Wörter werden beim Scrollen dunkel** (01 Das Haus).
3. **Masken-Reveal** der Überschriften (Zeilen gleiten aus einer Kante, gestaffelt).
4. **Riesige 8,9 aus der Maske** und eine Lobliste, deren aktive Zeile in der Bildmitte einrückt (jetzt nur der Text per `transform`, damit die Trennlinien stehen bleiben).
5. **Bildvorhang** „Foto folgt“ (clip-path von unten, Zoom 1,14 → 1). Am Desktop zoomt das Zimmerbild beim Hover leicht.
6. **Geteilter Bildschirm** Frühstück (Bild sticky, Handy untereinander).
7. **Lage-Skala:** Die Linie zeichnet sich, die Punkte wachsen gestaffelt auf. Desktop waagerecht maßstabsgetreu, Handy senkrecht.
8. **Footer-Bookend (neu):** Beim Reinscrollen zeichnet sich die Horizontlinie unter dem riesigen „Pastow“, danach geht die Sonne auf, als Echo auf den Hero.
9. **Live-Status Check-in** (Europe/Berlin über `Intl`, nicht über die Gerätezeit), pulsierender Rapspunkt. Startwert ohne JS: „Check-in täglich 14–18 Uhr“.
10. **Ruhiger Cursor** (nur Maus): träger Ring, über Links ein Rapsschimmer, auf dem dunklen Lage-Abschnitt hell.
11. **Buttons füllen sich in 0,6 s von unten**, Textlinks zeichnen ihren Unterstrich neu, die Navigation weicht beim Runterscrollen aus und kommt beim Hochscrollen zurück. Der aktive Abschnitt ist in der Navigation unterstrichen.
12. **Stillhalte-Detail:** Wer 6 s nichts tut, sieht „Hören Sie das? Genau.“, und die Restwellen glätten sich jetzt weich statt abrupt.

### Pflichtbausteine und Technik
- Texte 1:1 aus 04-texte; Title, Meta, OG und JSON-LD aus 04-seo. Im JSON-LD steht „Privat geführte Pension …“. Es gibt kein `aggregateRating`, kein `starRating` und kein `telephone`.
- Genau eine H1 (Hero unten links). Kicker stehen in den H2, Lage nutzt `h3` statt `h4`. Neue Anker: `#haus`, `#bewertungen`, `#garten`.
- `tel:`-Links (Nav-Handy, Kontakt, Daumenleiste, Footer), „Route planen“ als normaler Google-Maps-Link (öffnet erst beim Klick, nichts eingebettet).
- **Formular ohne Backend:** Es prüft alle Fälle aus 04-texte (Datum in der Vergangenheit, Abreise ≤ Anreise, Doppelzimmer mit 3–4 Gästen, Kontakt ungültig, Einwilligung). Die Fehler stehen am Feld (`aria-describedby`, `aria-invalid`), bei mehreren Fehlern gibt es oben eine Sammelmeldung. Die Danke-Meldung bekommt den Fokus. **Demo-Modus** (solange `CONFIG.anfrageMail` leer ist): Es wird nichts gesendet oder gespeichert, ein Hinweis sagt das. Mit E-Mail-Adresse öffnet sich das Mailprogramm des Gastes mit der fertigen Anfrage (mailto). Es gehen keine Daten an Dritte.
- „Familienzimmer anfragen“ wählt im Formular das Familienzimmer vor (und 3 Gäste, falls weniger gewählt waren).
- **Betriebsferien:** Der Zustand ist eingebaut, aber **aus** (`CONFIG.betriebsferien.aktiv = false`), wie der Chef entschieden hat.
- **Datenschutz:** keine CDNs, keine Google Fonts, keine Cookies, kein Tracking. Der Test prüft, dass keine externe Anfrage beim Laden entsteht.
- **Barrierefreiheit:** Skip-Link, sichtbarer Fokus, Tastaturreihenfolge geprüft (Skip → Marke → Navigation → Hero-Buttons → …). Die Hero-Buttons sind per Tab erreichbar, auch bevor sie eingeblendet sind (sie erscheinen beim Fokus). Deko (Canvas, Lärmwörter, „Still.“, 8,9, Riesen-„Pastow“, Foto-Flächen) ist `aria-hidden`. Kontrast der Kleintexte gemessen: 5,6–7,9 : 1 (AA).
- **prefers-reduced-motion:** Hero 100vh direkt im Endbild (Linie, „Still.“, Sonne halb, Buttons), keine Reveals, kein Puls, kein Cursor, kein Stillhalte-Hinweis.
- **Ohne JavaScript:** Der Hero zeigt das ruhige Endbild mit CSS-Horizontlinie, alle Inhalte sind sichtbar.

### Prüfung (Playwright, Chromium)
- Desktop 1440 × 900 und Handy 390 × 844 (DPR 2, Touch), jeweils normal und mit reduzierter Bewegung, plus Aufruf per `file://` (Doppelklick) und per HTTP-Server (wie Netlify).
- Ergebnis: **keine Konsolenfehler oder -warnungen, keine fehlgeschlagenen oder externen Requests, keine Überbreite** (scrollWidth = Viewport an jeder Screenshot-Position), Danke-Meldung bekommt den Fokus.
- Wichtigste Screenshots in `website/screenshots/`:
  - Hero: `desktop-01-hero-laut.png`, `desktop-02-hero-sechs-km-luftlinie.png`, `desktop-03-hero-still.png`, dazu `handy-01…03`
  - Ganze Seite: `desktop-00-ganze-seite.png`, `handy-00-ganze-seite.png`
  - Abschnitte: `*-04-haus` bis `*-13-formular`, Formularfehler `*-14-formular-fehler`, Danke `*-15-danke`, Footer `*-16-footer`, Rechtsseiten `*-20-impressum`, `*-20-datenschutz`
  - Ruhige Variante: `handy-ruhig-01-hero-ruhig.png`, `desktop-ruhig-01-hero-ruhig.png`
  - Tastaturfokus: `desktop-30-tastatur-fokus.png`

### Abweichungen vom Design / von den Texten (mit Grund)
| Was | Grund |
|---|---|
| Hero-Satz 2: „Sechs Kilometer / Luftlinie *weiter …*“, „Luftlinie“ eine Spur leiser (Tinte-2), gleiche Schrift und Größe | Chef-Entscheidung: „Luftlinie“ direkt an der Zahl. Die Typografie bleibt intakt, der Zähler steht gleichzeitig auf 6,0. Handy: Satzgröße 11,6vw, damit die Zeile einzeilig bleibt |
| Zähler-Kicker am Handy jetzt „Rostock-Zentrum / Luftlinie“ (zweizeilig) statt nur „Rostock“ | Im Prototyp fehlte „Luftlinie“ am Handy, das widerspricht 04-seo |
| Neue Farbe `--feldstein-t` #625D54 für Kleintext | `--feldstein` #8C867B hat auf Kalk nur 3,1 : 1 (unter AA). Feldstein bleibt für Linien und Deko |
| Links `impressum.html` / `datenschutz.html` statt `/impressum/` | Nur so funktioniert es beim Doppelklick. Für Netlify lassen sich Pretty URLs später per Umbenennung in Ordner oder per `_redirects` einrichten |
| Platzhalter-Domain `https://domain-fehlt.example/` | `[DOMAIN]` wäre keine gültige URL. Die Endung `.example` ist reserviert und deutlich als Platzhalter erkennbar |
| Footer-Sonne: Sie geht auf, statt nur dazustehen | Polish: Sie schließt die Geschichte des Heros |
| Gästezitate-Feld ausgeblendet (nur HTML-Kommentar) | So steht es in 04-texte: „bis dahin ausblenden“ |
| Bewertungs-Link „Bewertungen auf Booking.com ansehen“ ist noch kein Link | Es fehlt der Link ohne Partnerkennung, daneben steht `[FEHLT]` |
| `tel:`-Links sind schon aktiv, trotz `[PRÜFEN]` | Für die Demo am Handy des Inhabers wichtig. Die Markierung steht sichtbar daneben. Vor Livegang bestätigen lassen (04-seo will erst dann scharf schalten) |
| Font-Preload entfernt | Ein Preload mit `crossorigin` blockiert die Schriften beim Doppelklick (`file://`) |

## Quellen
- Prototyp `material/prototyp-edel-minimal/index.html` (Struktur, Signature-Logik), 03-design.md (Tokens, Bewegungssprache, Handy-Regeln, reduced motion)
- 04-texte.md (alle sichtbaren Texte, Fehler- und Danke-Texte, Alt-Regeln, Rechtsseiten-Gerüste), 04-seo.md (Title, Meta, OG, JSON-LD, robots, sitemap, Anker, H-Struktur)
- Skill `tims-webseiten-stil` (Prüfregeln, Rechtliches); die Effekt-Bausteine aus `tims-effekte` stecken bereits im Prototyp (Masken-Reveal, Wortliste, Split, Bild-Reveal, Cursor, Riesen-Wortmarke) und wurden hier verfeinert

## Unsicher / Platzhalter
Auf der Seite sichtbar als Rapston-Etikett „FEHLT“ oder „PRÜFEN“:
- `[PRÜFEN]` Telefon 038204 14310 · Zimmeranzahl „15 + Familienapartment“ · familiengeführt? · Prüfsatz Booking-Bewertungen · Familienzimmer = Familienapartment? · Frühstücksbuffet · WLAN „im ganzen Haus“ · Bus 123 / Haltestelle / Fahrzeit · Einwilligungstext Formular
- `[FEHLT]` E-Mail · Preise DZ/FZ · Frühstückszeiten und -preis · Booking-Link · Fahrzeiten Auto · Vorteil Direktbuchung · Antwortzeit · Impressum-Angaben · Datenschutzerklärung · Domain · alle Fotos („Foto folgt“)
- Betriebsferien 23.12.2026–10.01.2027: nur ein Suchausschnitt, Anzeige deshalb aus
- Farben, Schriften, Wortmarke, Favicon und OG-Bild sind ein **Vorschlag**, im Footer dezent gekennzeichnet
- Note 8,9 / 436 Bewertungen mit Stand 20.12.2026, vor Livegang neu abfragen
- Neue Fehlt-Punkte für `brauche-vom-kunden.md`: keine, alles steht dort schon

## Für Kollegen
- **Tester:** Bitte auf echtem iPhone (Safari) prüfen, wie sich der Sticky-Hero beim Ein- und Ausblenden der Adressleiste verhält und wie die Datumsfelder aussehen. Im Headless-Chromium erscheinen sie im US-Format, ein deutsches System zeigt TT.MM.JJJJ.
- **Wenn die E-Mail da ist:** `CONFIG.anfrageMail` in `js/main.js` eintragen, im Kontaktblock die E-Mail ergänzen, im JSON-LD `email` und (nach Bestätigung) `telephone` nachtragen. Ein Formulardienst (z. B. Netlify Forms) ginge auch, muss dann aber in die Datenschutzerklärung.
- **Fotos:** Die Flächen sind `figure.ph`. Ein echtes Bild kommt als `<img>` in `.ph-in` (object-fit: cover), Alt-Text nach 04-seo Abschnitt 8. Der Vorhang-Effekt bleibt so erhalten.
- **Angebot/Vertrieb:** `og-hotel-pension-pastow.jpg` und `favicon.svg` lassen sich als Look-Muster für das Angebots-PDF verwenden.
- **Rechtstexte:** Die Gerüste nennen schon die Punkte, die die Datenschutzerklärung abdecken muss (u. a. lokale Schriften, Maps-Link, keine Cookies).

---

## Fix-Runde 1 (2026-12-20, nach 06-test, 06-speed-barrierefreiheit, 06-recht)

### Erledigt
**Aus 06-test**
- [x] **S1 Hero-Ende auf kleinen iPhones** (auch reduzierte Bewegung): Der Horizont liegt jetzt je nach Höhe unterschiedlich hoch (Handy ≤ 760 px: 52 %, ≤ 620 px: 45 %). „Still.“ wird auf dem SE auf höchstens 30vh begrenzt, die Buttons sind dort 44 px hoch. Der Canvas liest die Horizont-Höhe aus dem CSS (`--hz`), so liegen Linie und Schrift immer deckungsgleich. Der Test misst die Überlappung von Buttons mit Titel, Zähler und Daumenleiste: 0 bei 375 × 664, 320 × 568, 390 × 844, quer und 1440.
- [x] **S2 datenschutz.html zu breit:** Überschrift `Datenschutz&shy;erklärung`, `.legal h1` mit Mindestgröße 40 px und `overflow-wrap`. Keine Überbreite mehr bei 320 px.
- [x] **S3 Querformat / niedrige Fenster** (`max-height:500px`): Der Hero steht als ruhiges Endbild im normalen Fluss: „Still.“ auf der Linie mit Sonne, die Buttons nebeneinander, darunter Titel und Zähler. Die Navigation scrollt mit, die Daumenleiste steht am Seitenende statt fest. Das löst auch Speed-Punkt 8 (400 % Zoom, 320 × 256).
- [x] **S4 Handy-Menü:** Knopf „Menü“ im Kopf öffnet ein Panel mit 03 Zimmer · 04 Frühstück · 05 Garten · 06 Lage · 07 Anfragen sowie „Anrufen“ und „Route planen“. Escape schließt es und gibt den Fokus zurück, ein Tipp auf einen Link schließt es auch, `aria-expanded` ist gesetzt. Der tote Eintrag `only-m`/„Anrufen“ ist ersetzt. Bis 360 px fällt im Kopf „Anfragen“ weg, weil die Daumenleiste es hat.
- [x] **S5 Tippflächen ≥ 44 px:** Formularfelder, Telefon-Links (Klasse `tel`), Textlinks, Footer-Links, Navigationslinks, Skip-Link und der Datenschutz-Link. Der Test findet keine Bedienelemente unter 44 px mehr.
- [x] **S6** Datenschutz-Link im Formular: `target="_blank" rel="noopener"`, für Screenreader mit „(öffnet in neuem Tab)“.
- [x] **K1** „05 — Garten · Pastow · Mecklenburg“ ergänzt. **K2** `fmtDur` ohne „0 Min.“ (z. B. „in 6 Std.“). **K3** Lärmwörter am Handy neu gesetzt: nicht im Satzband, nicht am Rand, nicht unter dem Pause-Knopf. **K4** „Bewertungen auf Booking.com ansehen“ sieht nicht mehr wie ein Link aus (graue Schrift, kein Pfeil, keine Linie), daneben steht weiter das FEHLT-Etikett. **K5** Bei Doppelzimmer mit 3–4 Gästen wird „Gäste“ mit markiert (`aria-invalid`). **K6** In der Danke-Meldung gibt es „Weitere Anfrage stellen“ (leert das Formular und setzt den Fokus auf „Anreise“).

**Aus 06-speed-barrierefreiheit**
- [x] 1 `aria-live` am Live-Status entfernt.
- [x] 2 **Knopf „Bewegung anhalten“** oben rechts im Hero (am Handy kurz „Pause“/„Weiter“; der Name für Screenreader bleibt „Bewegung anhalten“, dazu `aria-pressed`). Er setzt `.calm` auf `<html>`, dann gelten alle Regeln der ruhigen Variante (Selektoren automatisch aus dem Reduced-Motion-Block gedoppelt). Der Hero springt ins Endbild, Puls und Stillhalte-Hinweis sind aus, ein zweiter Klick setzt die Bewegung fort. **Keine Speicherung** (kein localStorage), damit nichts ohne Not auf dem Gerät abgelegt wird. Bei reduzierter Bewegung ist der Knopf ausgeblendet, weil es dann nichts anzuhalten gibt.
- [x] 3 **Canvas entlastet:** Nach 8 s ohne Eingabe bleibt das letzte Bild stehen (gemessen: Canvas nach 10 s unverändert, Handy und Desktop). Jede Eingabe startet den Loop wieder. Am Handy wird im Ruhezustand nur mit 30 fps gezeichnet. Die Lärmwörter werden nur jedes 3. Bild neu gewürfelt, die Deckkraft nur bei Änderung geschrieben. DPR am Handy höchstens 1,25.
- [x] 4 `.words .w` Ausgangsdeckkraft .5 (vom Chef freigegeben). Die Formel ist verkürzt, der Absatz ist spätestens in Bildmitte ganz dunkel.
- [x] 5 Fokussierte Elemente in noch nicht eingeblendeten Blöcken werden sofort sichtbar (`:focus-within`).
- [x] 6 `scroll-padding-bottom:90px` am Handy (Fokus nicht unter der Daumenleiste).
- [x] 7 Fokusrahmen auf dem hellen „Anfragen“ der Daumenleiste in Tinte statt Raps.
- [x] 8 Niedrige Fenster: siehe S3.
- [x] 9 **LCP:** Der erste Hero-Satz ist ohne JS-Wartezeit sichtbar (`.js .ph-a` sichtbar, ohne Versatz). Die Hero-Schrift (Cormorant 300) wird per kleinem Inline-Skript **nur auf einem Webserver** vorgeladen, beim Doppelklick (file://) nicht, dort würde der Preload die Schrift blockieren.
- [x] 10 Platzhalterfarbe #6f695f. `sum.focus` entfernt. `aria-disabled` entfernt. Hero-Sätze 1 und 2 sind `aria-hidden`, dafür steht fest im Hero `<p class="sr">Die Stadt ist laut. Sechs Kilometer Luftlinie weiter: Stille.</p>`.
- [x] 11 (teilweise) Die ungenutzte Datei Cormorant 500 kursiv und ihr `@font-face` sind gelöscht (optisch keine Änderung). Cormorant 500 und Manrope 500 bleiben, siehe unten.
- [x] 12 `website/_headers` für Netlify (Cache für fonts/css/js).

**Aus 06-recht**
- [x] 3 Die Einwilligungs-Checkbox ist durch einen Hinweistext ersetzt: „Ihre Angaben verwenden wir nur, um Ihre Anfrage zu beantworten. Mehr dazu in der Datenschutzerklärung.“ Prüfung und Fehlermeldung in `js/main.js` sind entfernt, das Etikett „Einwilligungstext prüfen“ ist weg. Im Datenschutz-Gerüst ist der Punkt „Anfrageformular“ ergänzt (Vertragsanbahnung, ohne Checkbox).
- [x] 7 `website/fonts/OFL.txt` mit den Copyright-Zeilen beider Familien aus den Fontsource-Paketen und dem vollständigen OFL-1.1-Text.
- Die Demo-Etiketten FEHLT/PRÜFEN, der Footer-Satz „Entwurf · …“ und der Demo-Hinweis im Formular bleiben bewusst stehen (Pitch-Demo).

### Nicht erledigt / bewusst gelassen
- **Speed 11, Rest:** Cormorant 500 trägt die Wortmarke „Pastow“ im Kopf, mit 400 wirkt sie sichtbar dünner. Manrope 500 → 600/400 würde alle Kicker und Etiketten verändern. Beides bleibt, wie beauftragt („nur streichen, wenn optisch nichts fehlt“).
- **K7** Das Kontaktfeld nimmt „1 2 3 4 5 6“ weiterhin an (harmlos, eine strengere Regel würde echte Schreibweisen von Nummern ablehnen).
- **Echtes Safari/iPhone** ist weiter ungetestet. In der Sitzung gibt es nur Chromium, die iPhone-Profile sind Chromium mit iPhone-Größe.
- Für den Livegang bleiben die Punkte aus 06-recht 1, 2, 4, 5, 6, 8–11 offen (Kundendaten und Rechtstexte).

### Prüfung Fix-Runde (Playwright/Chromium, per file:// und per HTTP-Server)
- Viewports: 375 × 664 (iPhone 13 mit Leisten), 320 × 568 (SE), 390 × 844, 844 × 390 (quer), 1440 × 900, dazu 320 × 256 (400 % Zoom). Je zweimal mit reduzierter Bewegung (375 und 320).
- Ergebnis: **keine Konsolenfehler oder -warnungen, keine externen oder fehlgeschlagenen Requests, keine Überbreite** (Startseite, Impressum, Datenschutz). **Keine Überlappung** von Hero-Buttons mit Titel, Zähler oder Daumenleiste. Menü springt korrekt (Abschnitt bei 76 px unter der Oberkante). Pause-Knopf schaltet um (`aria-pressed`, Hero 100vh). Canvas steht nach 10 s Ruhe. Keine Checkbox mehr, Datenschutz-Link in neuem Tab. Keine Bedienelemente unter 44 px.
- Screenshots: `website/screenshots/fix-<gerät>-<stelle>.png`, z. B.:
  - `fix-iphone13-375x664-hero-ende.png`, `fix-se-320x568-hero-ende.png`, `fix-se-ruhig-hero-ende.png`, `fix-iphone13-ruhig-hero-ende.png`
  - `fix-quer-844x390-hero-ende.png`, `fix-zoom-320x256-hero-ende.png`
  - `fix-iphone13-375x664-menue-offen.png`, `fix-iphone13-375x664-pause-an.png`, `fix-desktop-1440-pause-an.png`
  - `fix-se-320x568-hero-0.png` (Lärmwörter am Handy), `fix-*-garten.png` (05), `fix-*-formular-fehler.png`, `fix-se-320x568-datenschutz.png`
- Hinweis: Die älteren Screenshots ohne `fix-` zeigen noch den Stand vor der Fix-Runde (u. a. mit Checkbox).

---

## Fix-Runde 2 (2026-12-20, nach „Nachtest Fix-Runde 1“ in 06-test)

### Erledigt
- [x] **N1 – „Route planen“ unter der Daumenleiste (iPhone SE):** Solange das Menü offen ist, ist die Daumenleiste ausgeblendet (`.menu-on .mbar{display:none}`, ebenso der Pause-Knopf und „Hören Sie das?“). Das Panel geht jetzt über die volle Bildschirmhöhe (`top:0; bottom:0`, eigenes Scrollen, `overscroll-behavior:contain`). Gemessen auf 320 × 568: Ein Tipp auf die Mitte von „Route planen“ trifft „Route planen“, nicht mehr „Anrufen“.
- [x] **N2 – Menü hält den Fokus:**
  - Solange das Menü offen ist, sind `main`, `footer`, Daumenleiste, Skip-Link, Wortmarke und der Kopf-Button „Anfragen“ `inert`. Tab läuft nur durch das Panel und den Knopf „Schließen“.
  - `body{overflow:hidden}`, die Seite dahinter scrollt nicht mit.
  - Ein Tipp auf eine leere Fläche des Panels schließt das Menü und gibt den Fokus an den Menü-Knopf zurück. Escape und ein Tipp auf einen Link schließen es weiterhin.
  - Beim Schließen wird alles zurückgesetzt (inert aus, Daumenleiste und Scrollen wieder da).

### Prüfung (Playwright/Chromium, 320 × 568 und 375 × 664, Touch)
- Keine Konsolenfehler oder -warnungen, keine Überbreite.
- Menü offen: Daumenleiste weg, `main` inert, Seite gesperrt. Tab-Folge nur Panel → Browser → Menü-Knopf, nie Seiteninhalt.
- Tipp auf leere Fläche: Menü zu, Fokus auf dem Menü-Knopf, Seite wieder bedienbar.
- Screenshots: `website/screenshots/fix2-menue-se.png`, `website/screenshots/fix2-menue-iphone13.png`

## Hero-Umbau (2026-12-20, Tims Wahl: „Gegensatz in einem Bild“)

### Was sich geändert hat
- [x] **Lärm-Inszenierung komplett entfernt.** Es gibt keine Lärmwörter mehr, keine Sätze „Die Stadt ist laut / Sechs Kilometer … / Still.“, keinen km-Zähler, keinen Scroll-Hinweis und keinen 270-vh-Sticky-Scroll. Der Hero ist ein normaler Abschnitt (`min-height:100svh`) und steht sofort fertig da.
- [x] **Überschrift:** „Rostock in 6 km Luftlinie.“ / *„Ruhe ab der Haustür.“* (zweite Zeile kursiv, Tinte-2). Sie steht als großes `p.hero-title`. Die **H1 bleibt wie in 04-seo** („Hotel-Pension Pastow“ + „Ruhige Pension mit Frühstück · bei Rostock“) und ist jetzt die Kurzzeile unter der Linie. So gibt es weiter genau eine H1, und „Luftlinie“ steht direkt an der Zahl.
- [x] **Eine Horizontlinie über die volle Breite** (Canvas `#wave` im Band `.hz`):
  - Links zittert sie (Stadt), dazu zwei blasse Nebenstränge. Bis etwa 42 % der Breite (Handy: 56 %) klingt die Unruhe weich aus. Danach ist es eine glatte Linie mit der rapsgelben Sonne.
  - Beschriftungen: links „Rostock“, unter der Sonne „Pastow“ (Kleinschrift, aria-hidden; die Überschrift sagt es schon für Screenreader).
  - Beim Laden zieht sich die Linie einmal in etwa 1,7 s von links nach rechts. Sobald sie bei der Sonne ankommt, geht die Sonne auf, der Schein blendet ein und die Beschriftungen erscheinen.
  - Lebendig, aber ruhig: Scrollen (bis etwa ½ Bildschirmhöhe) oder Maus über der Linie beruhigt das linke Stück auf etwa 14 % Rest-Zittern. Auch die Zeit läuft dabei langsamer.
  - Die Überschrift rutscht beim Laden nur 0,2 em nach oben, ohne Ausblenden und ohne Maske. Der Text ist also sofort lesbar (gut für LCP).
- [x] **Unter der Linie:**
  - Kurzzeile (H1).
  - Note „**8,9** von 10 auf Booking.com · 436 Bewertungen · Stand 20.12.2026“ als Link zu `#bewertungen`. Das sind dieselben Zahlen und dieselbe Quelle wie in Abschnitt 02.
  - Buttons „Zimmer anfragen“ → `#anfrage` und „Die Zimmer“ → `#zimmer`. Der Text „Die Zimmer“ folgt jetzt 04-seo; vorher stand dort „Die Zimmer ansehen“. Ab 380 px Breite und schmaler stehen die Buttons nebeneinander und ohne Punkt, damit sie über der Daumenleiste Platz haben.
- [x] **Pause-Knopf** (`#calm`, aria-pressed, Name „Bewegung anhalten“) sitzt jetzt links oben im Linienband, direkt über dem unruhigen Stück. Er hält die Linie als stehendes Bild an; der Gegensatz bleibt sichtbar. Bei offenem Menü ist er ausgeblendet. Bei `prefers-reduced-motion` erscheint er nicht, weil sich dort ohnehin nichts bewegt.
- [x] **Reduzierte Bewegung / Pause:** Es gibt ein stehendes Bild (Zitterlinie eingefroren, Sonne aufgegangen, Beschriftungen da) und keine Animation.
- [x] **Ohne JavaScript:** Es gibt eine CSS-Linie mit Sonne und Beschriftungen.
- [x] **Akku:**
  - Die Schleife läuft nur, solange das Linienband sichtbar ist.
  - 8 s nach der letzten Eingabe bleibt das Bild stehen.
  - Am Handy werden 30 fps und höchstens DPR 1,25 gezeichnet.
- [x] **Navigation:** Sie wird schon beim ersten Scrollen (> 24 px) hinterlegt, weil der Hero nicht mehr 2,7 Bildschirme lang ist.
- [x] **Niedrige Fenster** (Handy quer, ≤ 500 px Höhe): Der Hero läuft normal im Fluss mit kleinerer Überschrift. Navigation und Daumenleiste verhalten sich wie bisher (nicht fixiert).
- [x] **Entfernt:**
  - HTML/CSS/JS für Lärmwörter, Satz-Masken, km-Zähler, Scroll-Hinweis, Sticky-Bühne und die `--hz`-Logik.
  - Das Easter-Egg „Hören Sie das? Genau.“: Ohne Lärm-Teil ergibt es keinen Sinn mehr.
  - Die Handy-Sonderpositionen der Lärmwörter und die alten Hero-Regeln für niedrige Fenster.
- [x] **Footer-Echo** (Horizont + Sonne, Riesen-„Pastow“) bleibt unverändert.

### Prüfung (Playwright/Chromium, file://)
- Viewports: 1440 × 900, 1280 × 720, 390 × 844, 375 × 664, 320 × 568 und 844 × 390 quer, außerdem 1440 und 390 mit reduzierter Bewegung.
- **Keine Konsolenfehler, keine Überbreite.**
- **Keine Überlappung** zwischen Überschrift, Navigation, Pause-Knopf, Zitterbereich der Linie, Beschriftungen, Sonne, H1, Note, Buttons und Daumenleiste.
- Die Buttons sind auf allen Hochformat-Größen im ersten Bild sichtbar. Bei 844 × 390 quer liegen sie knapp unter der Kante; dort ist die Daumenleiste nicht fixiert, sie sind also erreichbar.
- Canvas steht nach 10 s ohne Eingabe (Schleife aus).
- Pause-Knopf: `calm` an, `aria-pressed=true`, Label „Bewegung fortsetzen“ (Handy „Weiter“), das Bild steht.
- Tab-Folge im Hero: Pause → Note-Link → „Zimmer anfragen“ → „Die Zimmer“.
- Screenshots in `website/screenshots/`:

| Ansicht | Dateien |
|---|---|
| Desktop | `hero2-1440.png`, `hero2-1440-hover.png` (beruhigt), `hero2-1440-gescrollt.png`, `hero2-1440-pause.png`, `hero2-1440-reduced.png`, `hero2-1280x720.png` |
| Handy | `hero2-390.png`, `hero2-390-gescrollt.png`, `hero2-390-pause.png`, `hero2-390-reduced.png`, `hero2-375x664.png`, `hero2-320x568.png`, `hero2-320x568-pause.png` |
| Quer | `hero2-844x390-quer.png` |

### Abweichungen / Hinweise
- **Neue Hero-Überschrift:** Sie kommt aus Tims Vorgabe über den Chef, nicht aus 04-texte. Die Sätze aus 04-texte, Abschnitt HERO (`.ph-a/.ph-b/.ph-c`, Zähler-Kicker), sind damit nicht mehr auf der Seite.
  - **Texter:** bitte 04-texte nachziehen.
  - **SEO:** Der Hinweis „Still. bleibt Deko“ in 04-seo ist hinfällig. Die H1 ist unverändert.
- **03-design.md** beschreibt noch die alte Signature „Die Linie wird still“. Ich habe die Datei wie vereinbart nicht angefasst. Der Designer sollte die neue Signature „Gegensatz in einem Bild“ nachtragen.
- **Ältere Screenshots** mit dem alten Hero (`fix-*`, `fix2-*` und die ersten Screenshots) liegen noch im Ordner und zeigen den Stand vor dem Umbau.
- **Fix-Runde 2** erwähnt „Hören Sie das?“ bei offenem Menü. Das Element gibt es nicht mehr.
- **Safari/iOS:** nicht getestet, hier steht nur Chromium zur Verfügung. Die Canvas-Linie nutzt nur Standard-2D-Zeichnen.
