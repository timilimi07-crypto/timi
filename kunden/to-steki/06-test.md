# 06 – Test: To Steki Demo-Website
Stand: 2026-12-21 · von: Tester · Erster Test (kein Nachtest)

## Ergebnis

**Mit Fehlern – aber nichts Kritisches.** Die Seite funktioniert. Auf allen getesteten Geräten gibt es 0 Konsolenfehler, 0 fehlende Dateien und 0 externe Anfragen. Die Stecktafel wird fertig, der Abhol-Bon öffnet sich und wählt per `tel:`, und die Öffnungszeiten-Logik stimmt zu allen getesteten Uhrzeiten. Verbotene Aussagen („bestes Restaurant“, „erste Gyros-Imbissbude“, „Restaurant des Jahres“) kommen nicht vor. Vor dem Pitch sollten die 6 Punkte unter **Wichtig** behoben werden. Am peinlichsten wären der abgeschnittene Text auf mittelbreiten Bildschirmen und die abgeschnittene Datenschutz-Überschrift auf dem Handy.

### Getestet
- **Viewports (Chromium 1243, Playwright 1.63):** 1440×900, 1366×768 (gepinnt), 1280×720, 1024×768, 768×1024, 390×844, 375×664, 320×568, 844×390 quer, 390 mit `prefers-reduced-motion`, ohne JavaScript. Zusätzlich gab es einen Breiten-Sweep von 760 bis 1200 px in 20-px-Schritten.
- **WebKit/Safari:** nicht lauffähig, weil der Download der Playwright-WebKit-Engine hier gesperrt ist. iOS-Safari ist deshalb **ungetestet**, siehe Für Kollegen.
- **Uber Eats, Wolt, Google Maps:** In dieser Cloud-Sitzung gesperrt (Proxy 403). Geprüft wurde nur, ob die Links korrekt aufgebaut sind, nicht, ob sie ankommen.

### Was funktioniert (Kurzfassung)
| Prüfpunkt | Ergebnis |
|---|---|
| Überbreite Startseite (`scrollWidth`) | Bei 320/375/390/768/844/1280/1366/1440 keine. **Abschnitt Abholen bei 900–999 px abgeschnitten** (W1). |
| Konsole / Fehler / 404 / externe Requests | 0 / 0 / 0 / 0 auf allen Viewports. Impressum und Datenschutz ebenfalls 0. |
| Ladezeit lokal | 130–320 ms bis `load` |
| Stecktafel | Auf allen Größen fertig gesteckt: 195 Buchstaben, keiner außerhalb der Tafel, keine Zeile überlappt, alle Zeilen ≥ 44 px. Gepinnt nur ab 1180×760, wie dokumentiert. |
| Abhol-Bon | Öffnet sich per Tipp auf die **Zeile** (nicht nur die Lasche), per Mausklick und per Enter. Gericht und Preis stimmen, „Jetzt anrufen“ = `tel:+4938151088900`. Esc, „Zurück zur Karte“ und Klick daneben schließen ihn, danach liegt der Fokus wieder auf der Lasche. Der Bon passt auch bei 320×568 und 844×390 komplett auf den Bildschirm. Knöpfe 316×52 und 316×44. |
| Öffnungsstatus (Browser auf New York gestellt, Logik rechnet trotzdem richtig in Berlin-Zeit) | Mo 09:59 → „Gerade zu · heute ab 11:00“ · Mo 11:00 → offen · Mo 21:35 und 21:59 → „Gleich zu“ · Mo 22:00 → „Di ab 11:00“ · Sa 23:00 → „So ab 12:00“ · So 11:30 → „heute ab 12:00“ · So 22:30 → „Mo ab 11:00“ · Di 00:30 → „heute ab 11:00“ · Sommerzeit Mi 10:30 → richtig. Tor-Zettel, Pille, Neon-Schild, „heute“-Zeile und Bon-Hinweis passen jeweils zueinander. |
| Pause-Knopf | Laufband steht sofort, Neon-Brummen aus, `aria-pressed`/Label wechseln. Die Wahl bleibt nach dem Neuladen erhalten. |
| `prefers-reduced-motion` | Kein Tor, Neon ruhig, Tafel steht fertig, Laufband steht, Pause-Knopf ausgeblendet, Bon ohne Animation. |
| Ohne JavaScript | Karte als Text lesbar, Laschen sind direkte `tel:`-Links, keine Überbreite. |
| Tastatur | Skip-Link sichtbar und funktioniert. Alle 27 Tab-Stopps haben einen sichtbaren Fokusring und werden weder von der Kopfleiste noch von der Daumenleiste verdeckt. Laschen sind auch vor „Tafel fertig“ per Tab erreichbar. Beim Öffnen des Bons liegt der Fokus auf „Jetzt anrufen“. |
| Ruckeln beim schnellen Scrollen | 1440: Median 16,7 ms, 2 Frames > 50 ms · 390: 0 Frames > 50 ms · 390 mit 4-facher CPU-Drosselung: 4 Frames > 50 ms, max. 67 ms. CLS 0,000–0,003. Flüssig. |
| Tippflächen | Startseite: kein Link und kein Button unter 44 px. Impressum siehe K5. |
| noindex | `<meta name="robots" content="noindex, nofollow">` in index, impressum und datenschutz, dazu `X-Robots-Tag` in `_headers`, robots.txt ohne `Disallow`. Korrekt. |
| Telefon / Adresse / Mail | Überall 0381 510 88 900 / `+4938151088900`, Barnstorfer Weg 3, 18057 Rostock, info@tosteki-rostock.de. Identisch mit `01-recherche.md`. |
| Firmenname | Überall „To Steki“ bzw. „TO STEKI“ (Logo-Satz), im Bon bewusst klein „to steki“. Einheitlich. |
| Lighthouse (lokal) | Handy: Performance 79 · Barrierefreiheit 96 · Best Practices 100 · SEO 66. Desktop: 99 · 96 · 100 · 66. SEO 66 kommt allein vom gewollten noindex. |
| axe-core (WCAG 2.2 AA + Best Practice) | 1 Regel verletzt: Label-in-Name (W4). Keine Kontrastfehler. |

---

## Fehlerliste

### Kritisch
– keine –

### Wichtig

**W1 · Abschnitt „Abholen“ wird bei 900–999 px Breite rechts abgeschnitten**
- Gerät: Fensterbreite 900–999 px, etwa ein kleines Laptop-Fenster, ein Tablet quer mit Seitenleiste oder ein Browser neben einem anderen Fenster. Bei 1024 px und ab 1000 px ist alles in Ordnung, unter 900 px auch.
- Nachstellen: Fenster auf 900×700 stellen und zu „Anrufen. Abholen. Reinbeißen.“ scrollen. „REINBEIẞEN“ ist angeschnitten, ebenso „…oder lief…“, „…holen Sie es…“ und „Dann geht'…“. Die rechte Spalte endet bei 928 px, der Abschnitt hat `overflow:hidden`.
- Screenshot: `website/_test/laptop-900x700-abholen.png`
- Ursache: `.abhol .wrap` wird ab 900 px zweispaltig (`1fr 1.1fr`). Die Überschrift ist mit `clamp(2rem,7vw,4.3rem)` bei 900 px etwa 63 px groß, und das Wort „REINBEIẞEN.“ ist breiter als die Spalte. Dadurch drückt das Grid die Spalte nach rechts raus.
- Fix: `@media (min-width:900px){ .abhol .wrap{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)} .abhol h2{font-size:clamp(2rem,5vw,4.3rem)} }`. Alternativ den Zweispalter erst ab 1000 px. Danach den Breiten-Sweep (760–1200 px) wiederholen.

**W2 · Datenschutz-Seite: Überschrift auf jedem Handy abgeschnitten, Seite wackelt seitlich**
- Gerät: alle Handys (320, 375, 390, getestet bis ca. 500 px). Bei 320 px betrifft es zusätzlich das Impressum.
- Nachstellen: Im Footer auf „Datenschutz“ tippen. „DATENSCHUTZERKLÄ…“ ist abgeschnitten, die Seite ist 512 px breit und lässt sich seitlich verschieben. Im Impressum bei 320 px läuft „VERBRAUCHERSTREITBEILEGUNG“ (H2) über, die Seite ist dort 377 px breit.
- Screenshot: `website/_test/datenschutz-390-handy.png`, `website/_test/impressum-320.png`
- Fix: in `css/style.css`: `.recht h1,.recht h2{overflow-wrap:anywhere;hyphens:auto}` (die Seite hat `lang="de"`) und `.recht h1{font-size:clamp(1.6rem,7vw,3.6rem)}`. Alternativ im HTML `Datenschutz&shy;erklärung` und `Verbraucher&shy;streit&shy;beilegung`.

**W3 · Bewertung 4,8 im LED-Laufband ohne Prüfmarker, Quellen widersprechen sich**
- Gerät: alle, gleich unter dem Hero. Das ist der auffälligste Platz der Seite.
- Nachstellen: Seite öffnen und kurz scrollen. Das Laufband zeigt „4,8 BEI UBER EATS · ÜBER 480 BEWERTUNGEN“ ohne gelben Marker, das `aria-label` auch.
- Laut `01-recherche.md` steht auf der **englischen** Uber-Eats-Seite 4,8/480+, auf der **deutschen** 4,6/500+. Beides stammt aus Suchauszügen mit unbekanntem Stand. Weiter unten in „Lob“ ist der Wert korrekt mit „vor Livegang prüfen“ markiert, im Laufband nicht.
- Screenshot: `website/_test/handy-390-1-hero.png` (Laufband direkt darunter), `website/_test/desktop-1440-2-steki.png`
- Fix: Die Bewertung bis zur Bestätigung aus dem Laufband (Text und `aria-label`) nehmen. Alternativ „4,6–4,8 BEI UBER EATS“ schreiben. Vor dem Termin auf Tims Handy in der Uber-Eats-App nachsehen und den echten Wert mit Datum eintragen.

**W4 · Barrierefreiheit: Sichtbarer Text steckt nicht im Namen der Laschen (WCAG 2.5.3, Stufe A)**
- Gerät: Desktop und Querformat (dort steht „Anrufen & abholen“ sichtbar auf der Lasche) sowie die Wortmarke oben links auf allen Geräten.
- Nachstellen: axe-core oder Lighthouse laufen lassen. Die Lasche zeigt „Anrufen & abholen“, das `aria-label` lautet aber „Gyros Pita zum Abholen bestellen – ruft 0381 … an“. Wer per Sprachsteuerung „Anrufen und abholen klicken“ sagt, trifft nichts. Bei der Wortmarke fehlt „Το Στέκι“ im Label „To Steki – zum Seitenanfang“. Auf Impressum und Datenschutz gilt dasselbe für „To Steki – zur Startseite“.
- Screenshot: `website/_test/tastatur-1440-lasche-fokus.png`
- Fix: `aria-label="Anrufen & abholen: Gyros Pita"` (sichtbarer Text zuerst). Bei der Wortmarke das `aria-label` weglassen (der sichtbare Text reicht) oder auf „TO STEKI Το Στέκι – zum Seitenanfang“ ändern.

**W5 · „Landessieger MV“ widerspricht der Vorgabe „nur City Winner Rostock 2026“**
- Gerät: alle. Betroffen sind Laufband, `aria-label` des Laufbands und Faktenkarte 1 („City Winner Rostock und Landessieger MV“).
- Kein erfundener Fakt: `01-recherche.md` nennt „Landessieger für MV“. Die Recherche schreibt aber auch, dass City Winner **je Bundesland** ermittelt wurden. „City Winner Rostock“ und „Landessieger MV“ sind also sehr wahrscheinlich **derselbe Titel**. Nebeneinander wirken sie wie zwei Auszeichnungen, und das ist eine Übertreibung, die dem Inhaber auffällt.
- Screenshot: `website/_test/handy-390-2-steki.png`
- Fix: In Laufband, `aria-label` und Faktenkarte „Landessieger MV“ streichen. Die Faktenkarte lautet dann „Uber Eats Awards 2026: City Winner Rostock“. Chef entscheidet.

**W6 · Öffnungsstatus kennt keine Feiertage, Pitch fällt in die Weihnachtswoche**
- Gerät: alle (Pille „Geöffnet“, Neon-Schild OFFEN, Tor geht auf, Bon ohne Zu-Hinweis).
- Nachstellen: Datum auf Fr 25.12.2026, 14:00 setzen. Die Seite meldet „Geöffnet · noch 8 Std.“, egal ob der Laden an Weihnachten zu hat. Gleiches gilt für 24., 26. und 31.12. sowie 1.1.
- Screenshot: Logik-Test (`06-test.md`, Tabelle oben). Der Fehler zeigt sich nur bei Feiertagen.
- Fix: kurzfristig vor dem Pitch die Feiertagszeiten beim Inhaber erfragen (steht schon als Frage in `brauche-vom-kunden.md`). Technisch in `js/main.js` eine kleine Ausnahmeliste `SONDER = {'2026-12-24':null, …}` vor `ZEITEN` prüfen. Bis dahin im Pitch nicht live auf die Pille zeigen, wenn Feiertag ist.

### Kleinigkeit

**K1 · 320 px: Leuchtschrift „TO STEKI“ im Hero ragt 6 px links und rechts aus dem Fenster**
- Gerät: 320×568 (iPhone SE 1. Gen.). Ab 375 px passt sie.
- Nachstellen: Seite bei 320 px öffnen. Der T-Querbalken und das I berühren den Rahmen bzw. werden angeschnitten (Neon 22–298 px, Fenster 28–292 px).
- Screenshot: `website/_test/handy-320x568-1-hero.png`
- Fix: Schriftgröße für `#neon` unter 360 px etwas senken, z. B. `@media (max-width:359px){.neon{font-size:15.5vw}}`, oder den Buchstabenabstand verringern.

**K2 · Footer: Riesen-Wortmarke endet als „O STEKI“**
- Gerät: alle, am Seitenende.
- Nachstellen: Ganz nach unten scrollen. Durch `xPercent: -12` ist das T links abgeschnitten, rechts bleibt Platz frei. Der Inhaber sieht seinen Namen angeschnitten.
- Screenshot: `website/_test/desktop-1440-9b-unten.png`, `website/_test/handy-390-9b-unten.png`
- Fix: in `js/main.js` Abschnitt 8 die Endposition so wählen, dass das T sichtbar bleibt, z. B. `fromTo('#riesen',{xPercent:4},{xPercent:-4,…})`. Oder bewusst so lassen, dann aber dem Chef zeigen.

**K3 · Querformat 844×390: Daumenleiste liegt über den Laschen der unteren Tafelzeilen**
- Gerät: Handy quer.
- Nachstellen: Tafel quer durchscrollen. Die kompakte Leiste rechts unten (x 472–834) deckt die Lasche „Anrufen & abholen“ der jeweils untersten sichtbaren Zeile ab. Weil die ganze Zeile antippbar ist, kann man links daneben tippen. Es fällt trotzdem auf.
- Screenshot: `website/_test/quer-844x390-3b-tafel-fertig.png`
- Fix: im Querformat die Daumenleiste ausblenden, solange `#karte` im Bild ist, oder sie links unten platzieren.

**K4 · Texte: Kleinkram**
- Abholen-Absatz: „Dann geht's“ mit geradem Apostroph → „geht’s“.
- Sauce/Soße gemischt: „würziger Sauce“, „Salat und Soße“, „Metaxasoße“, „Metaxasauce“. Das stammt von den Plattformen. Vorschlag: einheitlich „Soße“ oder einheitlich „Sauce“, vom Inhaber bestätigen lassen.
- Bon-Kopf: „Tel. 0381 / 510 88 900“ bricht auf dem Handy zwischen „0381“ und „510“ um (`website/_test/handy-390-8-bon.png`). Fix: Nummer mit `&nbsp;` zusammenhalten.
- Status-Texte: „ab heute 11:00 nehmen wir …“ wirkt holprig → „heute ab 11 Uhr nehmen wir …“. Aus „noch 11 Std. 0 Min.“ besser „noch 11 Std.“ machen (0 Min. weglassen).
- Gericht „Gyros Metaxasoße“: Die Beschreibung „Gyros mit Metaxasoße, Preis laut Wolt“ ist selbst formuliert, laut Recherche gibt es keine Plattform-Beschreibung. Das ist harmlos, steht aber nicht in der Recherche.

**K5 · Impressum: Telefon und E-Mail sind nur 19 px hohe Textlinks**
- Gerät: Handy. Screenshot: `website/_test/impressum-320.png`
- Fix: `.recht a{display:inline-block;padding:12px 0}` oder `min-height:44px` wie im Footer der Startseite.

**K6 · Barrierefreiheit: Live-Pille heißt für Screenreader nur „Gerade zu“ / „Geöffnet“**
- Es ist ein Link zu `#laden`. Ohne Kontext ist unklar, wohin er führt.
- Fix: `aria-label` dynamisch setzen, z. B. „Gerade zu – zu den Öffnungszeiten“.

**K7 · Speed auf dem Handy: Lighthouse 79**
- LCP 3,4 s, weil das größte Element die Neon-Schrift ist, die erst per Animation „zündet“. TBT 470 ms (GSAP + ScrollTrigger starten bei 4-facher Drosselung, `style.css` blockiert 0,3 s).
- Kein echter Nutzer-Bremser (gemessen flüssig), aber für den Livegang ausbaufähig: den Neon-Schriftzug ab dem ersten Frame mit geringer Helligkeit sichtbar machen (nicht `opacity:0`) und kritisches CSS für den Hero inline setzen.
- „Textkomprimierung fehlt“ und „bf-cache“ kommen vom lokalen Testserver (`no-store`, kein gzip). Netlify macht das selbst, deshalb ist das **kein Fehler**.
- Lighthouse meldet außerdem einen Kontrastfehler am dunklen „OFFEN“ (#3a2e2a auf #120d0b). Das ist die unbeleuchtete Röhre, liegt in einem `aria-hidden`-Block und hat darüber die leuchtende Kopie. Das ist **kein echter Fehler**, axe meldet ihn nicht.

---

## Quellen
- Testskripte (Playwright, Chromium 1243, axe-core 4.x, Lighthouse) liefen gegen einen lokalen Server (`http-server`) auf `website/`. Die Zeit wurde per Init-Skript im Browser verschoben, der Browser lief in der Zeitzone New York, um die Berlin-Logik zu prüfen.
- Alle Screenshots liegen in `kunden/to-steki/website/_test/` (99 Dateien, 16 MB). Benennung: `<gerät>-<nr>-<abschnitt>.png`, Zeit-Tests `zeit-…`, Tastatur `tastatur-…`, Laptops `laptop-…`, Rechtsseiten `impressum-…`/`datenschutz-…`, ohne JS `ohne-js-390-karte.png`.
- Fakten-Abgleich gegen `01-recherche.md`, `04-texte.md`, `04-seo.md`, `05-website.md`.

## Unsicher / Platzhalter
- **iOS-Safari ungetestet**, weil WebKit hier nicht installierbar ist. Benutzt werden `overflow-x:clip` (erst ab iOS 16), `100svh`, `<dialog>` und `:has()` (ab iOS 15.4). Auf iOS 15 könnte die Seite seitlich wackeln. → **Tim bitte vor dem Termin einmal auf dem eigenen iPhone durchscrollen und auf ein Gericht tippen.**
- Ob Uber Eats, Wolt und Google Maps ankommen, ist ungeprüft (hier gesperrt). Die Links sind syntaktisch korrekt, öffnen in neuem Tab und haben `rel="noopener"`.
- Echte Ruckel-Messung auf einem echten Handy fehlt (nur CPU-Drosselung im Headless-Chromium).
- Alle gelben Marker („prüfen“, „fehlt: …“) sind gewollt und als Platzhalter erkennbar. Sie sind kein Fehler im Sinne dieses Tests. Es wurden keine unmarkierten Platzhalter gefunden, mit Ausnahme der Bewertung im Laufband (W3).

## Für Kollegen
- **Webentwickler:** W1 und W2 sind reine CSS-Fixes (je 1–2 Zeilen). W4 betrifft die `aria-label` der 9 Laschen in `index.html` und die Wortmarke auf 3 Seiten. Danach bitte melden, dann mache ich den Nachtest mit denselben Skripten (Breiten-Sweep 760–1200, Rechtsseiten bei 320/390, axe).
- **Webentwickler/Tim:** **`website/_test/` (16 MB) und `website/screenshots/` (9 MB) vor dem Netlify-Upload löschen** oder aus dem Upload-Ordner herausnehmen. `_test/` ist durch `_headers` nicht auf noindex gesetzt, nur `/screenshots/*`.
- **Chef:** W5 („Landessieger MV“) und W3 (Bewertung im Laufband) sind inhaltliche Entscheidungen. Mein Vorschlag ist, beides bis zur Bestätigung zu streichen. Der Award steht korrekt als „City Winner Rostock, Uber Eats Awards 2026“ in H1-Text, Meta, OG und JSON-LD.
- **Vertrieb/Tim:** Den geschlossenen Zustand (Tor halb unten, „Gerade zu · heute ab 11:00“) zeigt `website/_test/zeit-mo-0959-390-hero.png`. Bitte wegen W6 in der Weihnachtswoche nicht live mit der „Geöffnet“-Pille argumentieren.
- **Widerspruch zu `05-website.md`:** Dort steht „keine Überbreite“. Das stimmt für die getesteten Viewports der Startseite, aber nicht für 900–999 px (W1) und nicht für die Datenschutz-Seite auf dem Handy (W2). Die Rechtsseiten wurden dort offenbar nur bei 1440 angesehen.
