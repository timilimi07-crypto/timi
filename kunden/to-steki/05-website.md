# 05 – Website: To Steki (Demo, Design RETRO + Abhol-Bon)
Stand: 2026-12-21 · von: Webentwickler

## Ergebnis

### Wie starten
- **Doppelklick:** `kunden/to-steki/website/index.html` öffnen. Läuft ohne Server, ohne Build, ohne Internet. Getestet per `file://`, ohne Konsolenfehler.
- **Netlify:** Den Ordner `website/` per Drag & Drop hochladen (Netlify Drop). `_headers` (noindex) und `robots.txt` werden automatisch berücksichtigt.
- **Vor dem Hochladen optional:** `website/screenshots/` löschen, das spart 9 MB. Der Ordner hat per `_headers` ohnehin `noindex`.

### Aufbau
```
website/
  index.html            One-Page (8 Abschnitte + Abhol-Bon als Dialog)
  impressum.html        Gerüst, gelbe [FEHLT]-Marker
  datenschutz.html      Gerüst, gelbe [FEHLT]-Marker
  css/style.css         alle Styles (auch Rechtsseiten)
  js/main.js            Effekte, Öffnungsstatus, Stecktafel, Bon
  js/gsap.min.js, js/ScrollTrigger.min.js   GSAP 3.13.0 lokal
  fonts/                Bungee, Bungee Hairline, Archivo (variabel), Permanent Marker, Comfortaa (griech.) – lokal, OFL
  bilder/favicon.svg, favicon-32.png, apple-touch-icon.png   aus der Neon-Wortmarke („TS“ + Markisenstreifen)
  bilder/og-to-steki-ktv-rostock.jpg   OG-Bild 1200×630 (Neon-Wortmarke, keine Essensfotos)
  robots.txt, sitemap.xml (Platzhalter-Domain www.tosteki-rostock.de), _headers (noindex für die Demo)
  screenshots/          Testbilder
```
**Keine externen Requests:** Es gibt keine CDNs, keine Google Fonts, kein Maps-Embed und keine Tracker. Im Test wurden über alle Viewports 0 externe Anfragen gezählt. Google Maps, Uber Eats und Wolt sind nur Links.

### Abschnitte und umgesetzte Effekte
| # | Abschnitt | Effekt (poliert gegenüber Prototyp) |
|---|---|---|
| 0 | Kopfleiste: Wortmarke, Live-Pille (Geöffnet / Gleich zu / Gerade zu), **Pause-Knopf** | Live-Punkt oliv/gelb/rot. Der Pause-Knopf stoppt alle Daueranimationen (Neon-Brummen, LED-Laufband, WCAG 2.2.2). Die Wahl wird lokal gespeichert, ohne Cookie. |
| 0 | Daumenleiste Handy: Anrufen · Route · Bestellen | Im Querformat (Höhe ≤ 500 px) wird sie zur kompakten Leiste rechts unten. Hero, Tafel und Footer haben unten Platz für die Leiste, deshalb verdeckt sie am Seitenende nichts. Im Test lag die letzte Footerzeile 36 px über der Leiste. |
| 1 | Hero „Rolltor“ | Tor fährt hoch, hakt, **ruckelt kurz** und rastet mit Überschwingen ein. Danach zündet die Leuchtreklame Buchstabe für Buchstabe, das „E“ brummt alle paar Sekunden. **Neu:** Bürgersteig-Lichtschein, wenn das Neon brennt. Ist der Laden zu, bleibt das Tor halb unten, mit Zettel „Gerade zu · heute ab 11:00“. Beim Scrollen fährt das Tor ganz hoch und das Schild zoomt leicht. Im Querformat fährt das Tor weiter hoch, damit das Schild frei bleibt. |
| 2 | LED-Laufband | Tempo und Richtung folgen dem Scrollen. Läuft nur, solange es sichtbar ist (spart Akku), und ist pausierbar. |
| 3 | „Treffpunkt KTV. Seit 2019.“ | Wörter springen einzeln hoch, Faktenkarten gleiten gestaffelt ein. |
| 4 | **Stecktafel (Signature)** | Die Karte steht als **echte HTML-Liste** im Code (Name, Beschreibung, Preis). Das Script baut daraus die Steckbuchstaben, der Originaltext bleibt für Screenreader und Google im DOM. Ohne JS ist die Karte normal lesbar. Die Buchstaben fliegen aus der Kiste an die Tafel. **Desktop ≥ 1180×760:** zweispaltig mit gepinnter Tafel. **Kleiner (Handy, Tablet, Querformat):** kein Pin, die Tafel steckt sich beim Durchscrollen. Das verhindert, dass gepinnte Inhalte höher als der Bildschirm werden. Ist die Tafel fertig, klappen die **Bon-Laschen** nacheinander heraus. |
| 4b | **Abhol-Bon** je Gericht | Lasche „Anrufen & abholen“ (Desktop mit Text, Handy als Bon-Symbol). Die **ganze Zeile ist die Tippfläche** (44 px hoch). Ein Tipp öffnet einen Bon-Dialog, der aus einem Druckerschlitz „gedruckt“ wird: 1 × Gericht ……… Preis, „Jetzt anrufen“ (tel:), „Zurück zur Karte“. Außerhalb der Öffnungszeiten erscheint „Gerade zu – ab … nehmen wir Ihre Bestellung gern an.“ Ohne JS ist die Lasche ein direkter tel:-Link. Esc, Klick daneben und Fokus-Rückgabe funktionieren (natives `<dialog>`). |
| 5 | Leuchtkästen | Die Kästen schalten nacheinander mit „Klack und Zucken“ an. Platzhalter sind gestreiftes Butterbrotpapier mit Linien-Piktogramm und „Foto vom Kunden folgt“. Das ist ehrlich als Platzhalter erkennbar, kein Fake-Foto. |
| 6 | Abholen (Ketchup-Rot) | Die LED-Abholnummer rollt von 000 auf 001 und blinkt danach dreimal **langsam**. |
| 7 | Laden-Karte | Das Neon-Schild OFFEN (oliv), OFFEN (gelb in der letzten halben Stunde) oder ZU (rot) zündet beim Reinscrollen. Restzeit nach der echten Uhrzeit in Europe/Berlin, alle 30 s aktualisiert. Der heutige Tag in der Tabelle ist rot und mit „heute“ markiert. |
| 8 | Footer | Die Riesen-Wortmarke läuft beim Scrollen seitlich und zündet als rote Neon-Kontur. Kontakt, Zeiten, Impressum/Datenschutz und der dezente Hinweis „Entwurf · Farben, Schriftzug und Fotos sind Vorschläge“. |
| – | Cursor (nur Maus) | Roter Neonpunkt, über Links, Buttons und Tafelzeilen wird er zum Ring. |

### Links (alle echt)
- Anrufen `tel:+4938151088900` (Hero, Tafel, jede Bon-Lasche, Bon, Abholen, Laden, Footer, Daumenleiste)
- Route `https://www.google.com/maps/search/?api=1&query=To+Steki+Barnstorfer+Weg+3+18057+Rostock`
- E-Mail `mailto:info@tosteki-rostock.de`
- Uber Eats und Wolt wie in `03-design.md`, sichtbar als **[PRÜFEN] „Links vor Livegang testen“** markiert (aus der Cloud-Sitzung nicht aufrufbar).

### SEO (aus 04-seo.md eingebaut, [SEO-ABGLEICH] aufgelöst)
- Title: „Gyros in Rostock: To Steki – griechischer Imbiss in der KTV“ · Meta-Beschreibung laut SEO (152 Zeichen).
- H1: „Das griechische Imbisslokal im Herzen der KTV von Rostock.“ (SEO-Fassung, „KTV“ rot hervorgehoben).
- Karte: H2 „Die Karte. Frisch gesteckt.“ plus SEO-Unterzeile „Gyros Pita, Gyros Teller, Salate und Vegetarisches – unsere Speisekarte in Rostock.“
- Abholen: H2 bleibt, dazu die SEO-Unterzeile „Gyros zum Mitnehmen im Barnstorfer Weg 3 – oder liefern lassen über Uber Eats und Wolt.“
- Laden: H2 „Vorbeikommen.“ mit Unterzeile in der H2 „Barnstorfer Weg 3, Rostock-KTV“.
- Kästen: H2 „Am meisten gelobt: das Gyros.“ unverändert.
- JSON-LD `Restaurant` 1:1 aus 04-seo (ohne Bewertungen, ohne Preise). Canonical, Open Graph und Twitter-Card sind eingebaut. Nur eine H1, Rechtsseiten mit eigenem Title und Meta.
- **Demo-Schutz:** `<meta name="robots" content="noindex, nofollow">` in allen drei Seiten und `X-Robots-Tag` in `_headers`. Beide sind im Code kommentiert: **„BEIM LIVEGANG ENTFERNEN“**. In der robots.txt steht bewusst kein `Disallow`.

### Barrierefreiheit
- `prefers-reduced-motion`: Das Tor ist weg, das Neon brennt ruhig, die Tafel steht fertig (leicht schiefe Buchstaben bleiben), das Laufband steht als Text. Die Kästen sind an, der Bon wird nicht animiert. Der Pause-Knopf ist dann ausgeblendet, weil sich nichts bewegt.
- **WCAG 2.2.2:** Der Pause-Knopf ist in der Kopfleiste und hat `aria-pressed`. **WCAG 2.3.1:** Das Flackern ist weicher als im Prototyp (keine Wechsel auf fast schwarz), die LED blinkt höchstens rund 1,7-mal pro Sekunde, und das Doppel-Klacken der Kästen geht nur auf halbe Helligkeit.
- **Kontrast AA nachgerechnet:** Weiß auf Button-Rot #D91E2B = 5,0:1. Der Prototyp hatte #FF2E3B mit 3,7:1, das ist nicht AA. Helle Schrift auf Ketchup #C41F19 = 5,6:1 (vorher 4,1:1). Rot als Schrift auf Papier #B81D17 = 5,3:1. LED-Kleintext #c77a66 = 6,2:1 (vorher 2,7:1). Das Neon-Rot #FF2E3B bleibt für Leuchtschrift und Glow.
- **Tippflächen:** Alle Links und Buttons sind mindestens 44 px groß, im Test wurde keines darunter gefunden. Dazu gehören auch die Footer-Links, Pillen und Tafelzeilen.
- **Tastatur:** Skip-Link „Direkt zur Speisekarte“, sichtbarer Fokus (oliv). Jede Bon-Lasche ist per Tab erreichbar und wird beim Fokus sichtbar, auch wenn die Tafel noch nicht fertig ist. Esc schließt den Bon.
- `lang="de"`, griechische Stellen mit `lang="el"`. Öffnungszeiten als echte Tabelle mit `caption`/`th`, Status mit `role="status"`, Deko mit `aria-hidden`.

### Test (Playwright, Chromium 158, lokaler Server + file://)
| Viewport | Überbreite | Konsolenfehler | externe Requests | Tafel fertig / Zeilen 44 px / Text passt | Bon öffnet |
|---|---|---|---|---|---|
| 1440×900 | nein | 0 | 0 | ja (gepinnt) | ja |
| 390×844 | nein | 0 | 0 | ja | ja |
| 375×664 | nein | 0 | 0 | ja | ja |
| 320×568 | nein | 0 | 0 | ja | ja |
| 844×390 quer | nein | 0 | 0 | ja | ja |

Zusätzlich geprüft: geschlossener Zustand (Mo 08:00, Tor halb unten, Bon-Hinweis „Gerade zu“), reduzierte Bewegung, ohne JavaScript (Karte als Text lesbar, keine Überbreite), Pause-Knopf (Laufband steht), Tab-Reihenfolge, Impressum und Datenschutz.
**Beim Testen behoben:** 320 px war 339 px breit. Ursache waren „VORBEIKOMMEN.“ und das OFFEN-Neon im Grid, beides ist jetzt kleiner bzw. als minmax-Spalte gelöst. Die Kästen-Bildunterschriften brechen jetzt um. Im Querformat verdeckte das halb offene Tor den Schriftzug. Unter `file://` blockierte der Font-Preload, er wird jetzt nur unter http(s) gesetzt. Im Prototyp lag die gepinnte Tafel auf dem Handy unter der Kopfleiste.

**Wichtigste Screenshots** (`website/screenshots/`):
- `desktop-1440-1-hero.png`, `desktop-1440-4-tafel-mitte.png` (Buchstaben fliegen), `desktop-1440-5-tafel-fertig.png` (mit Laschen), `desktop-1440-6-bon.png`, `desktop-1440-9-laden.png`
- `handy-390-1-hero.png`, `handy-390-5-tafel-fertig.png`, `handy-390-6-bon.png`, `handy-390-zu-hero.png`, `handy-390-zu-bon.png`, `handy-390-ruhig-tafel.png`, `handy-390-ohne-js-karte.png`
- `handy-320-5-tafel-fertig.png`, `handy-375-z-footer.png`, `quer-844-1-hero.png`, `quer-844-5-tafel-fertig.png`

## Quellen
- Texte 1:1 aus `04-texte.md`, SEO aus `04-seo.md`, Tokens/Effekte aus `03-design.md`, Basis `material/prototyp-retro/` (Bon-Idee aus `material/prototyp-spielerisch/`).
- Fakten, Preise und Links aus `01-recherche.md` (über Texte/SEO). Nichts Neues erfunden.
- Bibliotheken/Schriften: GSAP 3.13.0 (kostenlos), Schriften @fontsource (SIL OFL), alle lokal.

## Unsicher / Platzhalter
Auf der Seite gelb markiert („prüfen“ / „fehlt: …“), vor dem Livegang entfernen:
- Preise sind Plattformpreise (Zettel, Kleintext, Bon). Die Preise für Pita Veggie, Gigantes und Pita Knoblauch fehlen.
- Öffnungszeiten (Tabelle, Footer, Statuslogik in `js/main.js` → `ZEITEN`, JSON-LD) sind unbestätigt.
- Telefonische Vorbestellung zur Abholung ist unbestätigt. Davon hängen Bon-Laschen, Abholen-Text und Meta-Beschreibung ab.
- Terrasse, Mittagstisch, Kartenzahlung und „bleibt sitzen“ stammen nur aus Verzeichnissen.
- Die Uber-Eats-Bewertung (4,8/480+ oder 4,6/500+) und Restaurant Guru sind ungeprüft. Google-Bewertungen fehlen.
- Die Uber-Eats- und Wolt-Links sind nicht getestet.
- Vier Gerichtfotos fehlen (Alt-Texte stehen in 04-texte und werden beim Einbau gesetzt).
- Impressum und Datenschutz sind nur Gerüste.
- Die Schreibweisen „Tzatziki“, „Το Στέκι“ und „Καλή όρεξη!“ sind ungeprüft.
- `og:image` und `canonical` zeigen auf die Platzhalter-Domain. Damit die WhatsApp-Vorschau der **Netlify-Demo** ein Bild zeigt, muss `og:image` auf die Netlify-URL geändert werden, sobald sie feststeht.

## Abweichungen vom Design (mit Grund)
1. **Testhaken `?zeit=` entfernt** (Auftrag). Der Trick aus 03-design „geschlossenen Zustand im Pitch zeigen“ geht deshalb nicht mehr per URL. Stattdessen gibt es den Screenshot `handy-390-zu-hero.png`, oder man zeigt die Seite vor 11 Uhr.
2. **Stecktafel nur auf großen Bildschirmen gepinnt** (≥ 1180×760). Auf dem Handy war die Tafel mit 44-px-Zeilen höher als der Bildschirm. Gepinnt wäre etwas abgeschnitten gewesen, und die Kopfleiste lag über der Überschrift. Ungepinnt steckt sie sich beim Durchscrollen, der Effekt bleibt.
3. **Lasche auf dem Handy nur als Bon-Symbol** statt mit Text „Anrufen & abholen“. Grund: Auf 320–390 px passt „HACKFLEISCHBÄLLCHEN 16,20“ sonst nicht in eine Zeile. Der Text steht als `aria-label`, im Bon und auf Desktop/Querformat sichtbar. Die ganze Zeile ist antippbar.
4. **Button-Rot und Ketchup-Rot etwas dunkler** (#D91E2B / #C41F19 statt #FF2E3B / #D7261E). Grund: Kontrast AA. Das Leucht-Neon bleibt #FF2E3B.
5. **Flackern entschärft** (WCAG 2.3.1), der Look bleibt gleich.
6. Faktenkarte 1 heißt „Uber Eats Awards: City Winner Rostock und Landessieger MV“ statt „bestes Restaurant Rostocks“ (Auftrag/SEO).
7. Der Bon-Fuß bei „Gyros Metaxasoße“ lautet „Beispielpreis laut **Wolt**“, weil der Preis von Wolt stammt. Bei allen anderen Gerichten steht „laut Uber Eats“.
8. Neu eingeführte Mikrotexte, die nicht in 04-texte stehen: Pause-Knopf („Animationen anhalten/fortsetzen“), Skip-Link „Direkt zur Speisekarte“, Bon-Barcode (Deko). In der Datenschutz-Seite steht der technische Stand der Demo (keine Cookies, keine externen Schriften, lokale Speicherung der Pause-Wahl). Der Texter hatte darum gebeten, das vom Webentwickler bestätigen zu lassen.

## Für Kollegen
- **Preise ändern:** nur in `index.html` in der Liste `#zeilen` (`data-preis` und `.g-preis`). Die Tafel baut sich daraus selbst. Ein kürzerer Name für die Tafel geht über `data-tafel` (z. B. „Gef. Weinblätter“).
- **Öffnungszeiten ändern:** an drei Stellen, nämlich Tabelle/Footer in `index.html`, `ZEITEN` in `js/main.js` und JSON-LD.
- **Tester:** Checkliste Livegang: noindex-Meta in 3 HTML-Dateien und den ersten Block in `_headers` entfernen, `og:image`/`canonical` auf die echte Domain prüfen, alle gelben Marker entfernen.
- **Vertrieb/Chef:** Im Pitch die Tafel auf dem Handy durchscrollen und dann auf ein Gericht tippen. Der Bon „druckt“, „Jetzt anrufen“ wählt direkt. Das ist das Abholen-ohne-Provision-Argument zum Anfassen.
- **brauche-vom-kunden.md:** Nichts Neues angehängt, alles Fehlende steht dort schon. Die OG-/Netlify-URL ist Tims Sache, nicht die des Kunden.

---

## Fix-Runde 1 (nach 06-test.md, 2026-12-21)

### Chef-Entscheidungen umgesetzt
- [x] **W5 „Landessieger MV“ gestrichen**, und zwar überall: Laufband, `aria-label` des Laufbands und Faktenkarte 1. Die Faktenkarte heißt jetzt „City Winner Rostock 2026 (Uber Eats Awards)“, das Laufband „CITY WINNER ROSTOCK 2026 ★ UBER EATS AWARDS ★ FINALE 2024 …“.
- [x] **W3 Bewertung im Laufband:** „4,6 bei Uber Eats · über 500 Bewertungen (dt. Uber-Eats-Seite, Stand Recherche 21.12.2026)“ mit gelbem Marker „prüfen“ direkt im Laufband, im `aria-label` steht „noch zu prüfen“. Die Lob-Karte weiter unten habe ich zur Einheitlichkeit ebenfalls auf 4,6 / über 500 gesetzt (vorher 4,8 / 480, englische Seite). Ein echtes Stand-Datum der Plattform gibt es nicht, deshalb steht dort das Recherche-Datum.
- [x] **W6 Feiertage:** 24., 25., 26. und 31.12. sowie 1.1. gelten in `js/main.js` (`FEIERTAGE`) als „Feiertag“. Dann zeigt die Pille „Feiertag“ (gelber Punkt), das Neon-Schild FEIERTAG (gelb) mit „Feiertag – Zeiten [prüfen]“, das Tor bleibt halb unten mit dem Zettel „Feiertag – Zeiten prüfen“, und im Bon steht „Feiertag – Zeiten bitte telefonisch erfragen. [prüfen]“. Nie mehr „Geöffnet“. Die echten Feiertagszeiten trägt man nach, sobald der Inhaber sie nennt.

### Fehler behoben
- [x] **W1 Abholen bei 900–999 px abgeschnitten:** Das Grid nutzt jetzt `minmax(0,…)`, die Überschrift ist ab 900 px `clamp(2rem,5vw,4.3rem)`. Den Sweep von 760 bis 1200 px in 20-px-Schritten habe ich wiederholt: keine Überbreite, kein abgeschnittener Text (Screenshot `screenshots/sweep-900-abholen.png`).
- [x] **W2 Rechtsseiten auf dem Handy:** Silbentrennung (`Datenschutz&shy;erklärung`, `Verbraucher&shy;streit&shy;beilegung`), dazu `hyphens:auto` und `overflow-wrap:anywhere` und eine kleinere H1. Bei 320, 375 und 390 gibt es keine Überbreite mehr (`screenshots/handy-320-datenschutz.png`).
- [x] **W4 Label-in-Name:** Laschen heißen jetzt „Anrufen & abholen: {Gericht} – ruft 0381 510 88 900 an“, der sichtbare Text steht also zuerst. Die Wortmarke heißt auf allen drei Seiten „TO STEKI Το Στέκι – zum Seitenanfang“ bzw. „… – zur Startseite“.
- [x] **K1** 320 px: Die Leuchtschrift passt jetzt in den Fensterrahmen (Neon 46–274 px, Fenster 28–292 px).
- [x] **K2** Footer-Wortmarke: Die Scroll-Bewegung endet bei `xPercent 0`, damit „TO STEKI“ am Seitenende vollständig zu sehen ist (bei 320, 390, 844 und 1440 geprüft).
- [x] **K3** Querformat: Solange die Speisekarte im Bild ist, fährt die Daumenleiste nach unten weg und gibt die Laschen frei (nur bei Höhe ≤ 500 px). Ist die Karte aus dem Bild, kommt sie zurück.
- [x] **K4** Typografie: „geht’s“ mit typografischem Apostroph, einheitlich „Soße“ (würziger Soße, Metaxasoße). Die Telefonnummer im Bon-Kopf hält per `&nbsp;` zusammen. Statustexte: „noch 11 Std.“ ohne „0 Min.“, im Bon „Gerade zu – heute ab 11 Uhr …“ bzw. „Mittwoch ab 11 Uhr …“.
- [x] **K5** Impressum und Datenschutz: Alle Links sind mindestens 44 px hoch.
- [x] **K6** Die Live-Pille hat ein dynamisches `aria-label` („Gerade zu – zu den Öffnungszeiten“ usw.).
- [x] **K7 (teilweise)** Neon auf dem Handy ist günstiger: weniger Glow-Ebenen, eigene Ebene fürs Flackern, ohne Weichzeichner an der Footer-Kontur. Die Neon-Schrift war schon ab dem ersten Frame gedimmt sichtbar (opacity .18, nicht 0). **Nicht gemacht:** Kritisches CSS inline und GSAP später laden. Das lohnt erst beim Livegang. Lighthouse habe ich in dieser Runde nicht neu gemessen, das macht der Tester im Nachtest.
- [x] `website/_test/` gelöscht.

### Nachtest (eigener, Playwright)
- 1440×900, 390×844, 375×664, 320×568 und 844×390: keine Überbreite, 0 Konsolenfehler, 0 externe Requests, Tafel fertig, alle Zeilen 44 px, Bon öffnet, die Daumenleiste verdeckt am Seitenende nichts, kein Link und kein Button unter 44 px.
- Sweep 760–1200 px: in allen 23 Breiten ok.
- Rechtsseiten 320/375/390: ok, keine Tippfläche unter 44 px.
- Uhrzeiten: Fr 25.12. 14:00 → Feiertag. Di 11:00 → „Jetzt geöffnet · noch 11 Std.“. Di 23:00 → „Gerade zu · Mi ab 11:00“, Bon „Mittwoch ab 11 Uhr“.
- Neue Screenshots: `screenshots/sweep-900-abholen.png`, `sweep-960-abholen.png`, `handy-320-datenschutz.png`, `handy-390-datenschutz.png`, `handy-320-impressum.png`, `handy-390-feiertag-hero.png`, `handy-390-feiertag-bon.png`, `handy-390-feiertag-laden.png`, `handy-390-zu-bon.png`, `quer-844-tafel-ohne-leiste.png`, `handy-320-z-footer.png`, `desktop-1440-z-footer.png`, `laufband-1440.png`, `laufband-390.png`.

### Weiterhin offen
- iOS-Safari ungetestet (WebKit hier nicht installierbar). Tim sollte die Seite einmal auf dem eigenen iPhone durchscrollen.
- Den echten Uber-Eats-Wert vor dem Termin in der App nachsehen und mit Datum eintragen (Laufband + Lob-Karte).
- Feiertagszeiten beim Inhaber erfragen und danach in `FEIERTAGE` bzw. `ZEITEN` eintragen.
- `screenshots/` (11 MB) vor dem Netlify-Upload herausnehmen.
