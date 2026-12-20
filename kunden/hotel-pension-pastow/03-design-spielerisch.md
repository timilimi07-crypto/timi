# 03 – Design „Spielerisch“: Der Frühstückstisch zum Anfassen
Stand: 2026-12-20 · von: Webdesigner (Variante spielerisch) · Design-Wettbewerb 1 von 3

## Ergebnis

### Drei Ideen
1. **Sicher – „Schlüsselbrett“:** Die Zimmer hängen als klassische Hotel-Schlüsselanhänger an einem Holzbrett. Sie pendeln, wenn die Maus vorbeistreicht, und wer einen Schlüssel antippt, öffnet das Zimmer. Charmant, aber nur ein Abschnitt und kein Hero.
2. **Mutig – „Brötchen an den Strand“:** Eine gezeichnete Karte Pastow → Rostock → Ostsee. Man zieht ein Brötchen die Route entlang, die Entfernungen springen auf, und an der Küste fangen die Wellen an zu laufen. Das macht die Lage greifbar, trägt als Hero aber zu wenig Gefühl.
3. **Verrückt – „Der Frühstückstisch zum Anfassen“:** Im Hero fällt beim Laden ein komplettes, selbst gezeichnetes Frühstück auf die Seite: Brötchen, Ei, Croissant, Marmeladenglas, Kaffeetasse, Käse, Butter, Obst. Es landet auf den Buchstaben von „Guten Morgen in Pastow.“, auf den Buttons und auf der karierten Tischdecke. Alles lässt sich greifen, werfen und stapeln. Ein Tippen ins Leere holt „Nachschlag“, und beim Scrollen wackelt der Tisch.

### Gewählt: Idee 3 als Signature, Idee 1 und 2 als Nebenrollen
**Begründung:** Gäste loben das Haus vor allem für das **Frühstück**, und das gibt die Idee vor. Eine Garni-Pension hat kein Restaurant, das Frühstück ist ihr Erlebnis. Wer die Seite öffnet, frühstückt also zuerst mit. Das ist albern genug, dass man es Freunden zeigt, und warm genug für einen privaten Gastgeber in einem Dorf. Ein Steuerberater dürfte das nicht, eine Pension mit gelobtem Buffet schon. Schlüsselbrett und Karte erzählen den Rest der Geschichte im gleichen Spielzeug-Ton weiter: *aufwachen, frühstücken, Schlüssel nehmen, ab an die Ostsee*.
Kein Effekt aus früheren Projekten: Es gibt bisher keine anderen `03-design*.md` im Repo. Die Physik-Idee stammt aus Katalog Nr. 18/27, das Motiv (Frühstück, das auf der Überschrift landet) ist neu.

### Identität – VORSCHLAG (kein Logo, keine Farben, keine Fotos vom Haus verfügbar)
Abgeleitet aus Ort und Region, **vom Inhaber bestätigen lassen**:

| Token | Wert | Herkunft |
|---|---|---|
| `--leinen` | `#F6EFE0` | Tischdecke, Frühstücksweiß – Grundfläche |
| `--papier` | `#FBF7EE` | Karten, Buttons hell |
| `--tinte` | `#1E1B18` | Text, alle Konturen (2–4 px, runde Enden) |
| `--backstein` | `#B3412A` | Rostocker Backsteingotik – Hauptakzent, Buttons, Karomuster |
| `--raps` | `#EDC23B` | Rapsfelder in Mecklenburg – Sticker, Markierungen |
| `--ostsee` | `#1D4D63` (hell `#7FB2C4`) | Ostsee bei Wind – Lage-Abschnitt, Nachtmodus |
| `--wiese` | `#5F7F33` | Garten – Anreise-Abschnitt |
| `--kruste` | `#C98A45` | Brötchen – Illustrationen |

- **Schriften (lokal eingebunden, DSGVO):** *Fraunces* (variable Serife, Achsen `SOFT 100`, `WONK 1`: weich, leicht schief, „hausgemacht“) für Überschriften, kursiv für das betonte Wort. *Figtree* für Fließtext und UI. Dateien liegen in `material/prototyp-spielerisch/fonts/`.
- **Wortmarke:** „Hotel-Pension Pastow“ in Fraunces 800, in der Kopfzeile mit dem Zusatz „bei Rostock“. Ausdrücklich nur ein Platzhalter, bis klar ist, ob ein Logo existiert.
- **Motiv:** rot-weißes Karo (Tischdecke) als wiederkehrendes Element (Tischkante im Hero, Frühstücks-Abschnitt, Deckel vom Marmeladenglas). Dazu harte, versetzte Schatten (`box-shadow: 0 4–8px 0 Tinte`), die wie ausgeschnittene Pappe wirken.

### Abschnitte und Effekte (Reihenfolge der Startseite)
| # | Abschnitt | Inhalt (nur belegte Fakten) | Effekt |
|---|---|---|---|
| 0 | Kopfzeile (fixiert, Pille) | Wortmarke, Zimmer · Frühstück · Lage · Anreise, Button „Anfragen“ | – |
| 1 | **Hero „Frühstückstisch“** | H1 „Guten Morgen in Pastow.“ (Gruß nach echter Uhrzeit: Morgen/Tag/Abend/Nacht, Europe/Berlin), Zeile „Hotel-Pension · Pastow bei Rostock“, Satz mit 15 Zimmern, Familienapartment, Garten/Terrasse, Buffet. Buttons „Zimmer anfragen“ + „Anrufen“. Sticker 8,9 · 436 Bewertungen · Booking.com · Stand 20.12.2026 | **Signature:** Matter.js-Physik. 16 Teile am Desktop, 10 am Handy, fallen gestaffelt. Hindernisse werden aus den echten HTML-Elementen gebaut (Wörter der H1, Buttons, Tischkante). Ziehen und Werfen mit Maus und Finger, Tippen ins Leere holt „Nachschlag“ (max. 30 bzw. 18 Teile, die ältesten verschwinden), schnelles Scrollen rüttelt am Tisch. Abend: pfirsichfarbener Grund, Nacht: Ostsee-Blau mit Raps-Akzent. |
| 2 | Willkommen | großer Satz (Ruhe, Frühstück, schnell in der Stadt), Ausstattungs-Pillen: Parkplatz, WLAN, Garten & Terrasse, Bar, Familienzimmer 60 m², Nichtraucher | Einblenden mit kleinem Federn (`.rv`) |
| 3 | **Zimmer – Schlüsselbrett** (Backstein-Rot) | Tabs: Doppelzimmer 15 m², max. 2 · Familienzimmer 60 m², bis 4, Küchenzeile. Ausstattung laut Booking, Hinweis Treppe, Preis `[FEHLT]`, Foto-Platzhalter | Schlüsselanhänger als Pendel (Feder-Dämpfer-Simulation, ±32° begrenzt). Maus/Finger stößt sie an, Klick nimmt den Schlüssel (wird Raps-gelb) und öffnet das Zimmer-Panel mit Plopp. Beim ersten Erscheinen schaukeln beide einmal an. Barrierefrei als `role=tablist`. |
| 4 | **Frühstück** (Karo-Tischdecke) | Buffet, kein Restaurant, Frühstück zubuchbar, Zeiten/Preis `[FEHLT]`, „Das loben Gäste“: Frühstück · Freundlichkeit · Sauberkeit (als Zusammenfassung gekennzeichnet, keine Zitate) | **Ei köpfen:** Antippen, die Kappe fliegt im Bogen und landet neben dem Becher, das Eigelb leuchtet, erneutes Tippen legt ein neues Ei hin. Die Lob-Wörter sind Sticker zum Herumziehen. |
| 5 | **Lage – Brötchen an den Strand** (Ostsee-Blau) | schematische Karte Pastow · Rostock · Warnemünde · Markgrafenheide. Luftlinie: ca. 6 km Rostock-Zentrum, ca. 13 km Strand Markgrafenheide, ca. 14 km Warnemünde (eigene Berechnung, als Luftlinie benannt) | Brötchen-Token entlang der Route ziehen (Punkt wird auf die nächste Stelle des Pfads gesetzt), die Route zeichnet sich gelb nach, die Ziel-Karten leuchten auf, an der Küste laufen Wellen und der Abschnitt dunkelt nach. Buttons „Pastow/Rostock/Ostsee“ als zugängliche Alternative. Beim ersten Sichtbarwerden rollt das Brötchen einmal kurz an. |
| 6 | **Bewertung – Stempel** | 8,9 von 10 · 436 Bewertungen auf Booking.com · Stand 20.12.2026. Drei Platzhalter für echte Gästestimmen | Zahl zählt hoch. Danach knallt ein Stempel „Booking.com 8,9 · 436 Gäste“ aufs Papier, jeder Klick/Tipp setzt einen weiteren (max. 14). |
| 7 | **Anreise** (Wiesen-Grün) | 24-h-Ring mit Check-in-Fenster 14–18 Uhr und Zeiger auf „jetzt“, Live-Status („Jetzt Anreise möglich · noch 35 Min. bis 18 Uhr“ / „ab 14 Uhr“ / „morgen“ / „Betriebsferien“). Hausregeln ehrlich als Pillen (Parkplatz/WLAN ja, keine Haustiere, kein Aufzug, nicht barrierefrei, keine Klimaanlage). Adresse, Telefon `[PRÜFEN]`, „Route planen“. Anfrageformular (An-/Abreise, Zimmer, Personen, Frühstück, E-Mail). | Status-Punkt pulsiert. Buttons „… anfragen“ in den Zimmer-Panels füllen das Zimmer im Formular vor. |
| 8 | Fußzeile (Tinte) | Riesen-Wortmarke „Pastow“, Adresse, Impressum/Datenschutz `[FEHLT]`, Hinweis „Farben, Schrift & Wortmarke: Vorschlag“ | Buchstaben hüpfen bei Hover/Tipp und werden kurz Raps-gelb. |
| – | Daumenleiste (nur Handy) | Anrufen · Route · Anfragen | fixiert unten |

### Bewegungssprache
- **Alles federt:** Standardkurve `cubic-bezier(.34,1.56,.64,1)` (leichtes Überschwingen), weiche Kurve `(.22,1,.36,1)` für Einblendungen. Nichts gleitet linear.
- **Pappe-und-Tinte-Look:** 2–4 px Tinte-Konturen, versetzte harte Schatten. Buttons heben sich beim Hover um 3 px und drücken sich beim Klick ein (Schatten wird kleiner).
- **Alles Bewegte reagiert auf den Gast**, nichts zappelt von allein. Ausnahmen sind nur die Einladungen beim ersten Erscheinen (Fallen, Anschaukeln, Anrollen) und der langsam wackelnde Bewertungs-Sticker.
- **Cursor (nur Maus):** roter Punkt, der über Anfassbarem zur dunklen Scheibe mit Verb wird: „greifen“, „werfen“, „nehmen“, „köpfen“, „ziehen“.
- **Tageszeit:** Gruß und Hero-Farbe folgen der echten Uhrzeit in Berlin (Testen mit `?t=morgen|abend|nacht`).

### Handy-Regeln
- Physik mit 10 statt 16 Teilen, Größe ×0,72, Pixel-Ratio höchstens 1,5. Die Schleife pausiert außerhalb des Bildes (IntersectionObserver).
- **Scrollen bleibt frei:** Nur ein Finger, der direkt auf einem Frühstücksteil landet, greift (`touchstart` mit `preventDefault` nur bei Treffer). Überall sonst scrollt die Seite normal. Die Karte hat `touch-action: pan-y`, gezogen wird nur am Brötchen (Trefferfläche r = 42 Einheiten).
- Brötchen landen nie *auf* den Buttons, sondern bleiben darauf liegen, weil die Buttons selbst Hindernisse sind. Die Buttons bleiben also immer klickbar.
- Daumenleiste unten (Anrufen/Route/Anfragen, 48 px hoch), Kopfzeile ohne Menü.
- Geprüft: `scrollWidth` = 390 px (keine Überbreite), keine Konsolenfehler.

### Ruhige Variante (`prefers-reduced-motion`)
Das Frühstück liegt schon fertig auf dem Tisch: Die Physik wird unsichtbar vorgerechnet und als Standbild gezeichnet, Anfassen ist abgeschaltet. Schlüssel pendeln nicht, die Karte zeigt die volle Route mit allen Entfernungen, die Zahl steht sofort. Alle Übergänge sind aus, der Inhalt ist identisch. Screenshot: `screenshot-desktop-0-hero-abend-ruhig.png`.

### Technik für den Webentwickler
- Eine Datei `index.html`, ohne Build. **Matter.js 0.20.0 lokal** in `vendor/matter.min.js` (CDNs waren in der Sitzung gesperrt, für DSGVO ohnehin besser). Kein GSAP nötig.
- Illustrationen: komplett selbst gezeichnet (Canvas-Pfade für die Frühstücksteile, Inline-SVG für Schlüssel, Ei und Karte). Keine fremden Bilder.
- Text steht immer als echtes HTML im DOM, das Canvas ist `aria-hidden` und reine Deko.
- Nur `transform`/`opacity`. Canvas-Zeichnung pro Frame nur, solange der Hero sichtbar ist.
- Anfrageformular ist im Prototyp ohne Versand. Für die echte Seite: Formular-Backend oder `mailto`, sobald die E-Mail bekannt ist. Ein Kalender/Buchungssystem nur, wenn der Inhaber das will.

### Bildbedarf (vom Kunden)
1. Haus außen (Querformat, Tageslicht) – für „Willkommen“ oder als Hero-Variante B.
2. Doppelzimmer, Familienzimmer (je 2–3).
3. **Frühstücksbuffet** (das wichtigste Foto) – ersetzt bzw. ergänzt das Ei im Frühstücks-Abschnitt.
4. Garten/Terrasse.
Format: Original in voller Auflösung, wir liefern WebP ≤ 1600 px (Zimmer ≤ 1024 px). Alle Foto-Flächen sind im Prototyp als „Foto folgt“ gekennzeichnet.

### Prototyp und Screenshots
- Prototyp: `/home/user/timi/kunden/hotel-pension-pastow/material/prototyp-spielerisch/index.html` (lokal öffnen, läuft offline)
- Desktop (1440 × 900): `screenshot-desktop-1-hero.png`, `-2-zimmer-schluessel.png`, `-3-fruehstueck-ei.png`, `-4-lage-karte.png` (Brötchen an die Küste gezogen), `-5-bewertung-stempel.png`, `-6-anreise.png`, `-0-hero-abend-ruhig.png` (Abend + reduzierte Bewegung)
- Handy (390 × 844, Touch): `screenshot-handy-1-hero.png` … `-6-anreise.png`, `screenshot-handy-0-hero-nacht.png` (Nachtmodus)
- alle im Ordner `material/prototyp-spielerisch/`

## Quellen
- `00-briefing.md`, `01-recherche.md` (Booking-Connector 20.12.2026: 8,9/436, Zimmer, Ausstattung, Check-in, Hausregeln, Luftlinien, Bus 123), `02-social-media.md` (Tonfall „Sie“, Lob-Themen, keine Marke vorhanden).
- Skills `tims-effekte` (Nr. 18 Physik, 25 Tageszeit, 31 Stempel, 36 Öffnungszeiten-Ring als Vorlage für den Check-in-Ring, 14 Cursor, 24 Wortmarke) und `tims-webseiten-stil`.
- Schriften: Fraunces und Figtree (SIL Open Font License), lokal gespeichert.

## Unsicher / Platzhalter
- **Farben, Schriften, Wortmarke sind ein Vorschlag**, nicht vom Haus. Falls ein Logo existiert, wird die Palette daran angepasst. Das Konzept bleibt.
- Telefon 038204 14310 `[PRÜFEN]` (nur Fremdportal), E-Mail `[FEHLT]`.
- Frühstückszeiten, Frühstückspreis, Zimmerpreise `[FEHLT]`. Familienzimmer „bis 4 Personen“ `[PRÜFEN]` (Quellen widersprechen sich).
- **Betriebsferien 23.12.–10.01.** stehen nur in einem Suchausschnitt. Der Live-Status zeigt sie trotzdem an, markiert mit `[PRÜFEN]`. Muss vor dem Pitch bestätigt oder entfernt werden (Code-Kommentar im Abschnitt „Anreise“).
- „Viertelstunde in die Stadt“ stützt sich auf Bus 123, ca. 15 Min. laut Portal, `[PRÜFEN: Fahrplan]`.
- Gästestimmen: drei markierte Platzhalter, keine Zitate. Die Lob-Wörter sind als Zusammenfassung gekennzeichnet.
- Karte ist **schematisch** (nicht maßstäblich), die Entfernungen sind ausdrücklich Luftlinie.
- Impressum/Datenschutz `[FEHLT]`.

## Für Kollegen
- **Texter:** Die H1 „Guten Morgen/Tag/Abend / Gute Nacht in Pastow.“ ist Teil des Effekts (die Wörter sind die Physik-Hindernisse) und sollte kurz bleiben: 2 Zeilen, keine langen Wörter. Abschnittstitel im Spielzeug-Ton: „Welchen Schlüssel nehmen Sie?“, „Der Morgen beginnt am Buffet.“, „Vom Frühstück an den Strand.“, „Ankommen & auspacken.“ Gern verbessern, aber das „Sie“ und die Kürze halten.
- **Webentwickler:** Hindernisse bei Resize und nach `document.fonts.ready` neu bauen (ist drin). Wenn ein echtes Logo kommt, soll es ein Hindernis werden, auf dem die Brötchen landen. Bei echten Fotos im Hero: Physik bleibt über dem Foto, die Tischkante wird zur Fotokante.
- **Tester:** Auf echtem Mittelklasse-Android prüfen, ob die Physik mit 10 Teilen flüssig läuft und ob das Scrollen über dem Hero nie hängen bleibt (Finger neben ein Brötchen setzen und wischen).
- **Vertrieb/Pitch:** Beim Inhaber auf dem eigenen Handy zeigen und ihn ein Brötchen werfen lassen. Das ist der Moment. Danach den Stempel antippen lassen: „436 Gäste, 8,9 – das gehört auf Ihre eigene Seite, nicht nur auf Booking.“
- **An die anderen Designer:** Ich habe Frühstück und Ei für die Interaktion besetzt. Falls „kino“ ebenfalls mit Frühstück arbeitet, kann Tim die Versionen gut vergleichen: hier zum Anfassen, dort zum Anschauen.
- **Hinweis Farben:** Kino nutzt eine ähnliche Regionspalette (Raps, Backstein, Nachtblau, Leinen). Das bestätigt die Herleitung aus der Region. Wenn Tim Varianten kombiniert, kann man sich gemeinsam auf eine Palette einigen.
