# 06 – Test: Café Mokka Demo-Website
Stand: 2026-12-21 · von: Tester · getestet: `website/` (Start, /catering/, /events/, /impressum/, /datenschutz/, 404)

## Ergebnis: **mit Fehlern** (nichts kaputt, aber 1 Punkt peinlich zur Pitch-Zeit, 4 wichtige)

Die Seite ist technisch sauber: keine Konsolenfehler, kein Querscrollen, alle Links funktionieren, das Formular verschickt im Demo-Modus nichts, die Tintenlinie läuft flüssig und hält in Ruhe still. Die Fehler betreffen den Live-Status an Feiertagen, die Formular-Prüfung und Kleinigkeiten.

### Wie getestet
- Lokaler Server, der Netlify nachbildet: `_headers` aktiv (CSP, noindex, …), falsche Adressen liefern `404.html` mit Status 404. Danach wieder beendet. Zusätzlich `file://` (Doppelklick).
- Playwright **Chromium** 1.63: 1440×900, 768×1024, 390×844, 375×664, 320×568, 844×390 (Handys mit Touch und isMobile), alle 6 Seiten, je bis zu 15 Scrollpositionen. Dazu `prefers-reduced-motion`, Drehen vom Hoch- ins Querformat, Zeitzone New York, 17 Uhrzeiten für den Live-Status.
- **WebKit (Safari) lief nicht:** Der Download-Server für den WebKit-Browser ist in dieser Sitzung gesperrt. Safari-Eigenheiten (Datumsfeld, Regler-Daumen, Adressleiste) sind damit **nicht geprüft**.
- axe-core 4 (WCAG 2.2 AA + Best Practice) auf allen Seiten, Lighthouse 12 (Handy und Desktop) auf Start und /catering/.
- Screenshots: `website/_test/` (228 Bilder, JPEG, 19 MB), Testskripte für den Nachtest: `website/_test/skripte/`.

### Was bestanden hat
| Bereich | Ergebnis |
|---|---|
| Querscrollen | `scrollWidth` = Breite auf **allen** 36 Kombinationen (6 Seiten × 6 Größen) |
| Konsole / JS / CSP | 0 Fehler, 0 CSP-Verstöße unter der echten `_headers`-CSP, 0 externe Anfragen. Einzige Meldung: der gewollte 404-Status der 404-Seite |
| Bilder/Schriften | alle geladen (4 Schriften „loaded“), Favicons, OG-Bild, robots, sitemap: 200 |
| Links | alle internen Links 200, alle Anker vorhanden; `tel:+491784080619` (34×), `mailto:kontakt.cafemokka@mail.de`, Route → Google Maps mit Café-Mokka-Adresse, `target=_blank rel=noopener`. `file://`: Unterseiten-Links werden korrekt auf `…/index.html` umgebogen |
| Tintenlinie | baut sich nach dem Laden auf, folgt dem Scroll (Handy 18 % → 100 %, alle 9 Zeichnungen färben sich), Feder bleibt im Bild. **0 rAF-Aufrufe in 2 s Ruhe** (keine Dauer-CPU). Schnelles Scrollen Handy: Median 16,7 ms/Frame, kein Frame > 50 ms, keine Long Tasks. Desktop: 4 von 243 Frames > 50 ms (Headless ohne Grafikkarte, unkritisch). Nach Drehen auf quer: neu vermessen, kein Überlauf |
| Reduced Motion | keine Linie, keine Feder, Zeichnungen und Wochenkarte stehen sofort fertig da, keine laufenden Animationen. Schalter „Bewegung reduzieren“ schaltet um und merkt sich die Wahl |
| Menü (Handy) | `aria-expanded`, Fokus auf „Menü schließen“, Tab-Falle (10× Tab bleibt im Menü), Escape schließt, Fokus zurück auf Menü-Knopf, Scroll gesperrt; Link schließt Menü und springt richtig; auf 320×568 und 844×390 scrollbar, alles erreichbar |
| Anker-Sprünge | Überschriften nie vom Kopf verdeckt (Handy: Kopf blendet aus; Desktop: H2 bei 255 px, Kopf endet bei 80 px) |
| Anfragezettel | leer abgeben → 7 Meldungen (wörtlich laut Texten) + Sammelmeldung, Fokus aufs erste Feld; Chips werden eingekringelt; „Catering“ blendet Lieferort ein, „Sonstiges“ das Freitextfeld; Regler ↔ Zahlenfeld synchron (Tippen, Ziehen, Pfeiltasten); Unterseiten wählen richtig vor (Catering / Event). **Absenden erzeugt keine einzige Netzwerk-Anfrage.** Danke-Stempel bekommt den Fokus. mailto-Inhalt vollständig (siehe unten) |
| Live-Status | Öffnen/Schließen auf die Minute richtig (11:30 offen, 17:29 offen, 17:30 zu, Sa 12:29 „Heute ab 12:30“), springt ohne Neuladen um, Sommerzeit richtig, Besucher in anderer Zeitzone sehen Berliner Zeit, „morgen“/Wochentag richtig, heutiger Tag eingekringelt, KW richtig (2026 hat 53 ISO-Wochen; 28.12.–3.1. = KW 53 stimmt) |
| Inhalt gegen 01-recherche.md | „Café Mokka“ 86× gleich geschrieben; Telefon 0178 4080619, Mail, Ernst-Haeckel-Straße 1, 18059 Rostock, Zeiten Di–Fr 11:30–17:30 / Sa 12:30–17:30, 70 m² / 50 m², „Seit Mai 2026“, Nordkurier-Zitat wörtlich belegt. Keine Preise, Bewertungen oder Gerichte erfunden; Unbelegtes ist gelb/rosa markiert |
| „vegan“ | kommt **nirgends** vor (weder sichtbar noch Meta/JSON-LD). Achtung beim Nachsuchen: `grep vegan` findet „Li**vegan**g“ in HTML-Kommentaren – Fehlalarm |
| noindex | `<meta name="robots" content="noindex, nofollow">` auf allen 6 Seiten **und** `X-Robots-Tag` in `_headers`. Titles/Metas wörtlich wie 04-texte.md |
| Tastatur | 1. Tab = „Zum Inhalt springen“, sichtbar |
| Lighthouse | Barrierefreiheit 100, Best Practices 100 (beide Seiten, Handy + Desktop). SEO 63 nur wegen noindex (gewollt). Leistung siehe W4 |

**mailto-Test** (Catering, Sonstiges „Hoffest & Lesung“, 35 Gäste, 12.03.2027): An `kontakt.cafemokka@mail.de`, Betreff `Anfrage über die Website: Sonstiges, 12.03.2027, 35 Gäste`, Text mit Wo/Anlass/Gäste/Datum/Lieferort/Wünsche (Zeilenumbrüche bleiben)/Name/Kontakt. Passt.

## Fehlerliste

### Kritisch (peinlich, weil der Pitch in die Feiertage fällt)

**K-1 · Live-Status sagt an Feiertagen „Jetzt geöffnet … Kommen Sie vorbei.“**
- Gerät: alle. Nachstellen: Browser-Uhr auf Fr 25.12.2026 12:00 oder Fr 01.01.2027 12:00 stellen (Skript `t3-status.js`) → Kopf „Geöffnet · bis 17:30“, Besuch „Jetzt geöffnet, noch bis 17:30 Uhr. Kommen Sie vorbei.“ Ebenso 24.12. 14:00 und Sa 26.12. „Heute ab 12:30“. So sieht der Status aus: `website/_test/status-Di22121200-kopf.jpg`.
- Warum kritisch: Heute ist der 21.12. Wenn Tim oder Frau Wunderlich die Demo zwischen 24.12. und 1.1. öffnet und das Café zu hat, lädt die Seite Gäste vor eine geschlossene Tür. Ob sie an den Feiertagen öffnet, wissen wir nicht (`AUSNAHMEN = []`, im Kleingedruckten als [FEHLT] markiert, aber der Status klingt sicher).
- Vorschlag (ohne etwas zu erfinden): An gesetzlichen Feiertagen in MV (25./26.12., 1.1., Karfreitag, Ostermontag, 1.5., Himmelfahrt, Pfingstmontag, 3.10., 31.10.) **keinen sicheren Status** zeigen, sondern z. B. „Feiertag – bitte kurz anrufen“ (in `status()` vor der Zeitenprüfung). Sobald die Inhaberin ihre Tage nennt, in `AUSNAHMEN` eintragen. Mindestens für den Pitch: 24.–26.12. und 31.12./1.1. mit `[PRÜFEN]`-Hinweis abfangen.

### Wichtig

**W-1 · Ein Datum in der Vergangenheit wird angenommen**
- Gerät: alle (Formular hat `novalidate`, `min` im Datumsfeld wirkt nur auf den Kalender). Nachstellen: Start → Anfragezettel → Datum 01.01.2025 eintippen → abgeben: keine Meldung zum Datum, Anfrage geht durch.
- Vorschlag: In `REGELN.datum` zusätzlich `$('datum').value >= heute` prüfen, Meldung z. B. „Bitte wählen Sie einen Tag ab heute.“ (Text vom Texter freigeben lassen).

**W-2 · Gäste-Regler steht auf 20, Anzeige sagt „– Gäste“, Zahlenfeld leer**
- Gerät: alle, auf dem Handy am auffälligsten. Nachstellen: Start → Anfragezettel ansehen: Daumen sitzt sichtbar bei ca. 20, daneben „– Gäste“ und „z. B. 25“. Wer den Regler für eingestellt hält, bekommt beim Abgeben „Bitte geben Sie ungefähr an, wie viele Gäste kommen.“ Screenshot: `website/_test/form-leer-fehler-390.jpg` (Fehlerbild), `website/_test/handy390-start-10.jpg` (Regler bei 20, Anzeige leer).
- Vorschlag: Startzustand eindeutig „noch nicht gewählt“ zeigen (Daumen ganz links und blass, ohne Füllspur, bis zur ersten Berührung) – **keine** Zahl vorbelegen, das wäre eine erfundene Angabe.

**W-3 · Datenschutz sagt „keine Cookies“, die Seite speichert aber etwas im Browser**
- Gerät: alle. Nachstellen: Fuß → „Bewegung reduzieren“ tippen → im Browser-Speicher steht `localStorage: mokka-ruhig`.
- Das ist harmlos und ohne Einwilligung zulässig (nur auf Wunsch des Nutzers), gehört aber in die Datenschutzerklärung, sonst stimmt Abschnitt 2 nicht. Vorschlag (Texter/Tim, vor Livegang): ein Satz „Wenn Sie ‚Bewegung reduzieren‘ wählen, merkt sich Ihr Browser diese Einstellung lokal; an uns wird nichts übertragen.“

**W-4 · Handy lädt im Lighthouse-Test langsam (erste Anzeige 3,6–3,8 s)**
- Gerät: Handy (Lighthouse simuliert langsames 4G). Leistung 82 (Start) / 78 (Catering), Desktop 99. Grund: 410 KB Schriften (Fraunces normal + kursiv als volle Variable Fonts, je ~120–150 KB), CSS blockiert, lokaler Testserver ohne Kompression (Netlify komprimiert, das holt etwa 60 KB).
- Vorschlag: Fraunces und Bricolage per `<link rel="preload" as="font" crossorigin>` vorladen; Fraunces auf die genutzten Stärken/Zeichen verkleinern (Subset), ggf. kursiv nur als statische Datei. Ziel: Leistung ≥ 90 auf dem Handy.

### Kleinigkeit

1. **Telefonnummer mit Klammern wird abgelehnt** – alle Geräte. „(0381) 1234-56“ → „Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse an.“ (0381/123456 und +49 … gehen). Vorschlag: Regex in `REGELN.kontakt` vorne auch `(` erlauben: `/^[+(\d][\d\s/()-]{5,}$/`.
2. **mailto-Betreff bei „Sonstiges“ ohne den Freitext** – Betreff „… Sonstiges, 12.03.2027 …“, der Freitext steht nur im Text. Vorschlag: im Betreff die Variable `anlass` statt `d.get('anlass')` nehmen.
3. **Handschrift macht Großbuchstaben klein** – alle Geräte. In „Nanum Pen Script“ sehen C und K wie Kleinbuchstaben aus: Logo-Zeile liest sich „Bistro · Events · catering“, Wochenkarte „kw 52“, Menü „kaffee & kuchen“. Screenshot `website/_test/handy390-404-00.jpg` (Kopf). Vorschlag: Logo-Zusatz in Bricolage/Fraunces-Kapitälchen setzen oder Kleinschreibung bewusst überall gleich machen.
4. **Linie und Feder berühren auf 320 px den Textrand** – 320×568, Start, Wochenkarte: Feder sitzt auf dem Etikett „[PRÜFEN: Nordkurier nennt Di–Sa]“. Screenshot `website/_test/klein320-start-02.jpg`. Vorschlag: unter 360 px `gutR` 2–4 px weiter nach außen oder Text-Container rechts etwas mehr Innenabstand.
5. **Kopf-Verlauf lässt große Überschriften durchscheinen** – Handy, beim Hochscrollen: unter „Café Mokka / Bistro · Events · Catering“ scheint „im Topf.“ durch. Screenshot `website/_test/wochenkarte-fertig-320.jpg`. Vorschlag: Verlauf im `.top` erst bei 90 % auslaufen lassen oder dezenten Papier-Hintergrund bis zur Unterkante.
6. **Logo-Link: Name für Sprachsteuerung passt nicht zum sichtbaren Text** (axe „label-content-name-mismatch“, WCAG 2.5.3) – alle Seiten. `aria-label="Café Mokka – zum Anfang"` bzw. „– zur Startseite“, sichtbar steht zusätzlich „Bistro · Events · Catering“. Vorschlag: `aria-label` weglassen (der sichtbare Text reicht) oder „Café Mokka Bistro · Events · Catering – Startseite“.
7. **Kontrast der rosa [FEHLT]-Etiketten auf /events/** (Kästen „Essen & Getränke“, „Was es kostet“) 4,35:1 statt 4,5:1. Nur Platzhalter, verschwindet beim Livegang.
8. **Entwurfs-Band liegt außerhalb jeder Landmark** (axe, Best Practice). Fällt beim Livegang weg; sonst `role="region" aria-label="Hinweis zum Entwurf"`.
9. **Catering mobil: Layout-Verschiebung 0,10** (Lighthouse CLS) durch das Etikett „[PRÜFEN: Liefergebiet]“ im H1-Kicker beim Schriftwechsel. Verschwindet mit dem Platzhalter; bis dahin unkritisch.
10. **Live-Region wird jede Minute neu beschrieben** – `data-live` hat `aria-live="polite"`, `zeigeStatus()` setzt den Text alle 60 s neu, auch wenn er gleich bleibt. Manche Screenreader sagen ihn dann wiederholt an. Vorschlag: nur schreiben, wenn sich der Text ändert.
11. **Nach „Danke!“ kein Weg zurück zum Zettel** (Demo). Wer sich vertippt hat, muss neu laden. Optional: Link „Noch einen Zettel ausfüllen“.
12. **Gäste-Regler sehr fein** – 390 px: 204 px Spur für 1–150 Gäste, ~1,4 px pro Gast. Das Zahlenfeld gleicht aus; ggf. Schritt 5 ab 30 Gästen oder Spanne nach Antwort der Inhaberin verkleinern.
13. **Querformat 844×390: Menü-Knöpfe „Anfragen“/„Anrufen“ unter dem Rand** – erreichbar durch Scrollen im Menü, aber nicht auf den ersten Blick. Screenshot `website/_test/menue-offen-844x390.jpg`.
14. **Firmen-Zusatz in vier Schreibweisen**: „Bistro · Events · Catering“ (Logo), „Bistro | Events | Catering“ (Fuß, Impressum – so auf der echten Website), „Bistro.Events.Catering“ (JSON-LD alternateName), „Bistro, Events, Catering“ (Impressum-Meta). Der Name „Café Mokka“ selbst ist überall gleich. Vorschlag: im Text überall „Bistro | Events | Catering“ wie auf cafe-mokka-hro.de; das Logo darf gestaltet bleiben.
15. **Vor dem Netlify-Drop `website/_test/` (19 MB) und `website/screenshots/` herausnehmen** – sonst liegen Testbilder und -skripte öffentlich. Ebenso wird `_headers` vom lokalen Server ausgeliefert; Netlify verarbeitet die Datei, bitte nach dem Drop einmal `/_headers` aufrufen und prüfen, dass sie nicht sichtbar ist.

## Quellen
- Getestet: `website/` (Stand 21.12.2026, 21:46), Doku `05-website.md`, Texte `04-texte.md`, SEO `04-seo.md`, Fakten `01-recherche.md`, `00-briefing.md`, `status.md`.
- Werkzeuge: Playwright 1.63 (Chromium 1243), axe-core (npm), Lighthouse 12 (npm), eigener Mini-Server mit `_headers`-Unterstützung (`website/_test/skripte/server.js`).
- Rohdaten/Screenshots: `website/_test/` – Namensschema `<gerät>-<seite>-<scrollschritt>.jpg` (z. B. `handy390-start-07.jpg`), dazu gezielte Bilder `form-*`, `menue-*`, `linie-*`, `ruhig-*`, `status-*`, `tastatur-*`, `wochenkarte-fertig-*`.

## Unsicher / Platzhalter
- **Safari/iPhone nicht getestet** (WebKit-Download gesperrt). Offen: Datumsfeld-Darstellung, Regler-Daumen, `position:sticky` + ausblendender Kopf mit iOS-Adressleiste, Tintenlinie mit iOS-Scrollverhalten. Bitte einmal auf einem echten iPhone durchklicken (5 Minuten: Start runterscrollen, Menü, Zettel abgeben, „Als E-Mail öffnen“).
- Das Datumsfeld zeigt im Test „mm/dd/yyyy“ – das ist das Headless-Chromium, auf deutschen Handys erscheint TT.MM.JJJJ bzw. der System-Kalender. Nicht als Fehler gewertet.
- Lighthouse-Ladezeiten stammen vom lokalen Server ohne Kompression; auf Netlify werden sie etwas besser sein.
- Rechtschreibung: alle sichtbaren Texte gelesen, keine Fehler gefunden. Inhaltlich prüfe ich nur gegen 01-recherche.md, nicht gegen die (gesperrte) echte Website.
- Alle [FEHLT]/[PRÜFEN]/gelben Markierungen sind gewollt und wurden nicht als Fehler gezählt.

## Für Kollegen
- **Webentwickler:** K-1 (Feiertage) bitte vor dem Pitch, W-1 und W-2 sind je wenige Zeilen in `js/main.js` bzw. `material/website-generator/bauen.py`. Nachtest: Server starten mit `node website/_test/skripte/server.js <pfad-zu-website> 8731`, dann die Skripte `t2-func.js` (Formular), `t3-status.js` (Uhrzeiten) laufen lassen (Pfade in den Skripten ggf. anpassen).
- **Texter:** Meldung für vergangenes Datum (W-1) und Satz zum lokalen Speicher in der Datenschutzerklärung (W-3) formulieren.
- **Chef / Vertrieb:** Wenn zwischen 24.12. und 1.1. gepitcht wird und K-1 nicht behoben ist: den Status vorher selbst anschauen oder im Gespräch erwähnen, dass die Feiertage noch fehlen.
- **SEO:** Lighthouse-SEO 63 kommt nur von noindex; sonst keine Beanstandung.
- In `05-website.md` steht „leer → 6 Fehlermeldungen“; tatsächlich sind es 7 (inkl. Datenschutz-Häkchen). Kein Fehler, nur zur Info.
