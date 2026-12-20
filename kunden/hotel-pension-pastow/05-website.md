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
