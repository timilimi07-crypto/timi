# 03 – Design „KINO“: Ein Tag in Pastow
Stand: 2026-12-20 · von: Webdesigner (Design-Wettbewerb, Richtung KINO)

## Ergebnis

### Die Idee in einem Satz
Die Startseite ist ein Kurzfilm. Beim Scrollen fährt eine Kamera ohne Schnitt durch einen Tag eines Gastes: Morgennebel über Pastow, Frühstück im Garten, Mittag in Rostock, Nachmittag am Leuchtturm in Warnemünde, Sonnenuntergang über der Ostsee, Nacht mit erleuchteten Fenstern im Haus. Der Film beginnt hinter schwarzen Breitwand-Balken und endet mit einer Abblende: „Die Fortsetzung drehen Sie.“ → Anfrage.

### Drei Ideen
1. **Sicher – „Tageszeiten-Kapitel“:** Vier fixierte Abschnitte (Morgen, Mittag, Abend, Nacht), die Hintergrundfarbe wechselt mit der Uhrzeit des Abschnitts, Texte blenden ein. Läuft sauber, ist aber eine bekannte Scroll-Vorlage.
2. **Mutig – „Die 14-km-Kamerafahrt“ (gewählt):** Eine durchgehende, selbst gezeichnete Panorama-Landschaft von Pastow bis zur Ostsee. Der Scroll ist die Kamera: Sie hält bei jeder Szene, fährt dann weiter, mit Parallaxe in drei Ebenen. Der Himmel wird über den Tag hinweg von der Dämmerung zur Nacht. Die Sonne geht im Bild auf, steht mittags hoch und versinkt hinter dem Ostsee-Horizont. Oben im Balken laufen Uhrzeit und Kilometer mit (06:30 · 0,0 km bis 22:30 · 0,0 km, über 14,0 km an der Ostsee).
3. **Verrückt – „Das Fenster von Zimmer X“:** Ein fixierter Fensterrahmen ist die Leinwand, draußen wechselt die Welt. Am Ende öffnen sich die Fensterflügel in 3D und man „steigt hinaus“ in das Buchungsformular. Sehr stark, aber ohne echtes Foto vom Fenster und Ausblick wäre das eine erfundene Ansicht des Hauses. Deshalb nur als späteres Upgrade, wenn Fotos da sind.

**Warum Nr. 2:** Das Besondere an diesem Haus ist kein Gebäude, sondern die Kombination aus ruhigem Dorf und kurzer Fahrt zu Stadt und Meer. Genau das *fühlt* man in einer Kamerafahrt, die vom Frühstückstisch bis zum Strand reicht. Mit Kilometerzähler und Uhrzeit wird die Lage spürbar und ist trotzdem durch belegte Zahlen gedeckt. Die Idee funktioniert ohne ein einziges Foto, weil alles gezeichnet ist und als „Illustration“ markiert wird. Später lassen sich echte Fotos in die Szenen 2 und 3 einsetzen (siehe Für Kollegen). Bei einer Pension ist sie ruhig genug: Die Kamera hält, statt zu hetzen.

### Signature-Effekt: „Ein Tag, eine Kamerafahrt“ (neu, nicht aus dem Baukasten)
- **Bühne:** ein `position: sticky`-Bereich, 760vh Scrollweg am Desktop, 600vh am Handy. Phasen: Vorspann 0–7 %, Film 7–93 %, Abblende 93–100 %.
- **Panorama:** ein SVG mit 7 Szenen à 1000 Einheiten (`viewBox 0 0 7000 1000`), Höhe = Bildschirmhöhe, Breite = 7 × Höhe. Die Kamera zentriert die jeweilige Szene: `T = clamp((500 + 1000·pos)·s − W/2, 0, MW − W)`.
- **Halten und Fahren:** Pro Szene steht die Kamera die ersten 32 % des Abschnitts still und fährt dann mit `easeInOutCubic` weiter. Dazu ein weicher Nachlauf (lerp 0,1 Desktop / 0,16 Handy) statt Lenis. Kein CDN nötig.
- **Parallaxe (3 Ebenen):** Wolken 0,25×, Panorama 1×, Vordergrund (Gräser, Raps, Strandhafer) 1,5×, und zwar relativ zur Bildmitte (`−1,5·T − 0,25·W`), damit der Vordergrund auf jedem Bildformat zur Szene passt.
- **Himmel:** 6 Verlaufsebenen (Dämmerung, Morgen, Mittag, Nachmittag, Abendrot, Nacht), die nur über `opacity` überblenden. Darüber drei Farbfilter (Morgen-Violett, Abend-Orange, Nachtblau), die die gesamte Landschaft einfärben.
- **Sonne & Mond:** Die Sonne ist am Bildschirm fixiert und läuft auf einem Bogen. Sie liegt *hinter* der Landschaft, steigt also aus den Feldern auf und versinkt hinter dem Meereshorizont. Danach kommen Mond und Sterne.
- **Lichter-Ebene über den Farbfiltern:** Fenster und Laterne leuchten nachts warm, ein Fenster schon in der Morgendämmerung. Dazu der Glanz der Abendsonne auf dem Wasser und die Leuchtturm-Laterne.
- **Breitwand-Balken:** Der Hero ist ein Schlitz (Bildstreifen ca. 34 % Höhe) mit Titel oben und Buttons unten auf Schwarz. Beim Scrollen öffnen sich die Balken bis auf ein Kino-Letterbox (6 % / Handy 5 %) und schließen sich am Ende ganz („Abblende“). Animiert wird nur `scaleY`.
- **HUD im Balken:** `● SZENE 4 · ROSTOCK` links, `13:00 · 6,0 km von Pastow` rechts, die Werte laufen mit. Unten ein Filmstreifen mit 7 Feldern zum Anspringen jeder Szene und „Film überspringen ↓“.
- **Kleine Szenen-Animationen:** Kaffeedampf (Tims Favorit Dampf), ziehender Morgennebel, Wellen, schaukelndes Segelboot, Filmkorn und Vignette.

### Szenen (Texte sind echtes HTML als Untertitel)
| # | Zeit | Bild | Untertitel | Beleg |
|---|---|---|---|---|
| 1 | 06:30 | Felder, Nebel, Pappeln, Haus-Silhouette, ein Fenster brennt | „Morgens in Pastow.“ Dorf in der Gemeinde Broderstorf | Recherche |
| 2 | 08:00 | Frühstückstisch im Garten: Kanne, Brötchenkorb, dampfende Tasse, Marmelade, Ei | „Erst mal frühstücken.“ Frühstück wird von Gästen oft gelobt + `[FEHLT: Zeiten]` | Booking-Zusammenfassung |
| 3 | 11:00 | Apfelbaum, Terrasse, Liegestühle, Sonnenschirm, P-Schild, Auto | „Garten, Terrasse, Ruhe.“ kostenloser Privatparkplatz | Booking |
| 4 | 13:00 | Backstein-Silhouette mit Treppengiebeln, Kirchturm, Kran, Warnow (frei gezeichnet, kein exaktes Gebäude) | Rathaus 7,7 km, Hbf 8,6 km | Booking (Straße) |
| 5 | 16:00 | Dünen, Strandkörbe, Leuchtturm | Warnemünde/Markgrafenheide ca. 13–14 km Luftlinie | eigene Berechnung Recherche |
| 6 | 20:30 | Ostsee, Mole, Segelboot, Möwen, Sonnenuntergang | „Die Sonne geht in der Ostsee unter.“ | – (Stimmung) |
| 7 | 22:30 | Rückkehr aufs Land, Haus mit erleuchteten Fenstern, Mond, Sterne | 15 Zimmer + Familienzimmer, Check-in 14–18, Check-out 11 | mvp.de/hotel.de, Booking |

### Design-Tokens (VORSCHLAG – kein Logo/keine Hausfarben vorhanden)
Abgeleitet aus Ort und Region, nicht aus der Portal-Vorlage:
| Token | Wert | Herkunft |
|---|---|---|
| `--kalk` | `#F3EDE2` | Leinen, gekalkte Wand, Tischdecke |
| `--nacht` | `#0F1A2C` | Nachthimmel über dem Land, Grundfarbe |
| `--backstein` | `#A5462D` | Norddeutsche Backsteingotik (Rostock) |
| `--raps` | `#E2B740` | Rapsfelder um Rostock; Akzent und Haupt-Buttons |
| `--kiefer` | `#3F5B45` | Feld- und Heckengrün |
| `--ostsee` | `#2E5A7A` | Ostsee |
| `--apricot` | `#F0A070` | Abendlicht |
| `--ink` | `#16181D` | Text auf hell |

**Schriften (lokal eingebunden, kein Google-Server):**
- **Fraunces** (variabel, mit `SOFT 100, WONK 1`): Überschriften, kursive Betonungen. Wirkt warm, ein bisschen altmodisch-gastlich wie ein Filmplakat, aber nicht steif.
- **Hanken Grotesk** (variabel): Fließtext und Buttons, gut lesbar auf dem Handy.
- **DM Mono:** Zeitcode, Szenen-Etiketten und Platzhalter. Das ist die „Filmklappe“ der Seite.
- Dateien: `material/prototyp-kino/fonts/` (aus Fontsource, SIL Open Font License).

Typo-Skala: H1 `clamp(2.6rem, 8.4vw, 8.2rem)`, Abschnitts-H2 `clamp(2.6rem, 7.5vw, 7rem)`, Note „8,9“ `clamp(8rem, 26vw, 22rem)`, Footer-Wortmarke `clamp(5rem, 27vw, 30rem)`.

### Seitenaufbau (8 Abschnitte)
1. **Vorspann (Hero, im Film):** Gruß nach echter Uhrzeit in Berlin („Guten Abend aus Pastow“, Tims Favorit Tageszeit), H1 „Hotel-Pension *Pastow*“, ein Satz, Buttons „Zimmer anfragen“ und „Anrufen“, Booking-Note mit Datum. Durch den Schlitz sieht man schon die Morgendämmerung.
2. **Der Film:** 7 Szenen, siehe oben.
3. **Abblende:** Die Balken schließen sich: „Ende von Tag 1 – Die Fortsetzung drehen *Sie.*“ + Button.
4. **Die Besetzung (Zimmer):** Doppelzimmer (15 m², bis 2 Pers.) und Familienzimmer (60 m², bis 4 Pers.) als Filmkader mit Perforation. Fotofläche als Verlauf mit „FOTO FOLGT“, Preise als `[FEHLT]`.
5. **Die Kritiken:** riesige „8,9“ in Backsteinrot, die hochzählt. Daneben „oft gelobt“: Personal, Sauberkeit, Frühstück, ruhige Lage (Zusammenfassung, ausdrücklich keine Zitate). Drei gestrichelte Zitat-Plätze `[FEHLT: echtes Gastzitat]`.
6. **Im Abspann (Gut zu wissen):** Hausregeln als Film-Credits (Rolle rechtsbündig, Wert links). Die Zeile in Bildmitte ist hell, die anderen verblassen (Katalog Nr. 6). Inhalt: Check-in/-out, WLAN, Parkplatz, Garten, Nichtraucher, keine Haustiere, kein Aufzug, ab 18.
7. **Der Drehort (Lage):** Backsteinrote Fläche. Adresse, Entfernungsliste, Bus 123 `[PRÜFEN]`, „Route planen“ (Google-Maps-Link), Telefon. Dazu die **Check-in-Uhr** (abgewandelter Favorit Öffnungszeiten-Uhr): analoge Uhr in Berliner Zeit mit gelbem Bogen 14–18 Uhr und Live-Status („Check-in läuft · noch 1 Std. 20 Min.“ / „ab 14 Uhr · in …“ / „für heute vorbei“).
8. **Anfrage:** Direktanfrage (An-/Abreise, Personen, Zimmer, Name, E-Mail, Nachricht). Das ist das Hauptargument gegen Portalprovision. Danach der Footer mit riesiger Wortmarke „Pas*tow*“, Impressum und Datenschutz `[FEHLT]`.

### Bewegungssprache (aus einem Guss)
- **Grundprinzip „Kino“:** Kamera hält, dann fährt sie. Übergänge sind Blenden (opacity) und Balken (scaleY), nie Zappeln.
- **Text:** Überschriften fahren zeilenweise aus einer Maske (`translateY 105% → 0`, 1,1 s, `cubic-bezier(.65,0,.35,1)`), Zeile 2 mit 0,12 s Versatz. Karten blenden mit 24 px Hub ein.
- **Untertitel:** blenden nach Kameraposition ein und aus und wandern dabei 30 px pro Szene mit (Untertitel-Gefühl).
- **Akzent:** Raps-Gelb = „hier klicken“. Alle Haupt-Buttons, aktiver Filmstreifen, Szenen-Etiketten.
- **Hover (nur Maus):** Buttons heben sich 2 px. Weitere Cursor-Effekte bewusst nicht, damit die Ruhe bleibt.
- **Textur:** feines Filmkorn (9 % Deckkraft) und Vignette nur im Film, nicht auf den Inhalts-Abschnitten.

### Handy-Regeln
- Getestet bei 390 × 844: keine Überbreite (`scrollWidth = 390`), Buttons ≥ 46 px.
- Film kürzer (600vh statt 760vh), Kamera-Nachlauf schneller, HUD kompakter (ohne „von Pastow“, Filmstreifen ohne Zahlen), „Film überspringen“ ausgeblendet. Der Filmstreifen bleibt zum Springen.
- Szenen sind so gezeichnet, dass das Motiv in der Mitte ±200 Einheiten liegt. So sitzt es im Hochformat immer im Bild (Haus, Tasse, Kirchturm, Leuchtturm, Boot).
- Daumen-Leiste unten (Anrufen · Route · **Anfragen**) erscheint erst nach dem Film.
- Nur `transform` und `opacity` werden pro Frame gesetzt. Ein SVG-Panorama, keine Bitmaps, keine Bibliothek. Gesamtgröße: HTML ca. 57 KB + Schriften ca. 320 KB.
- **Reduzierte Bewegung (`prefers-reduced-motion`):** keine Kamerafahrt. Die Kamera springt Szene für Szene, Himmel und Untertitel überblenden sanft (0,8 s). Kein Dampf, Nebel, Korn, keine Wellen, kein Hochzählen. Screenshot: `screenshot-handy-ruhig-reduced-motion.png`.
- Ohne JavaScript: Hero sichtbar, Szenen-Texte stehen als Liste da, alle Abschnitte lesbar.

### Bildbedarf (für den echten Bau)
- Haus außen, am besten in der Abenddämmerung mit Licht in den Fenstern (ersetzt/ergänzt Szene 1 und 7 oder kommt als Standbild in die Abblende)
- Frühstückstisch/-buffet von oben und schräg (Szene 2 → als „Insert“-Foto, das sich im Film aufblendet)
- Garten/Terrasse (Szene 3)
- Doppelzimmer und Familienzimmer, je 2–3 Bilder (Besetzung)
- Optional: Ausblick aus einem Zimmerfenster (für Idee 3 als Upgrade)
- Formate: WebP, max. 1600 px Breite, Lazy-Loading. Im Film höchstens 1024 px.

### Prototyp & Screenshots
- Prototyp: `material/prototyp-kino/index.html` (läuft lokal ohne Internet, Schriften in `fonts/`)
- Desktop (1440 × 900): `material/prototyp-kino/screenshot-desktop-1-vorspann.png`, `-2-morgen`, `-3-fruehstueck`, `-4-rostock`, `-5-warnemuende`, `-6-ostsee`, `-7-nacht`, `-8-abblende`, dazu `-z-zimmer`, `-z-kritiken`, `-z-abspann`, `-z-lage`, `-z-anfrage`
- Handy (390 × 844): dieselben Namen mit `screenshot-handy-…` plus `screenshot-handy-ruhig-reduced-motion.png`
- Geprüft: keine JS-Fehler, keine Überbreite auf Desktop und Handy.

## Quellen
- `01-recherche.md`: Adresse, Zimmergrößen, Ausstattung, Hausregeln, Entfernungen, Booking 8,9 / 436 (Stand 20.12.2026), wiederkehrendes Lob
- `02-social-media.md`: kein Logo, keine Farben, Portal-Farben nicht übernehmen
- Tims Skills `tims-effekte` (Favoriten Dampf, Tageszeit, Öffnungszeiten-Uhr als Check-in-Uhr abgewandelt; Katalog Nr. 2, 6, 10) und `tims-webseiten-stil`
- Schriften: Fontsource-Pakete (npm) `@fontsource-variable/fraunces`, `@fontsource-variable/hanken-grotesk`, `@fontsource/dm-mono`

## Unsicher / Platzhalter
- **Farben und Schriften sind ein Vorschlag** und vom Inhaber zu bestätigen. Wenn ein Logo auftaucht, werden Raps/Backstein daran angepasst.
- **Alle Bilder sind eigene Illustrationen.** Das gezeichnete Haus ist *kein* Abbild der Pension (deshalb im Film der Hinweis „Illustration · Fotos vom Haus folgen“). Vor dem Pitch entweder so lassen oder nach einem echten Foto nachzeichnen (Dachform, Fensterzahl, Farbe).
- Rostock-Silhouette und Leuchtturm sind frei gezeichnet und stellen keine bestimmten Gebäude exakt dar.
- Telefon 038204 14310 stammt nur aus einem Fremdportal → im Prototyp als Link verwendet, im Footer als `[PRÜFEN]` markiert.
- `[FEHLT]`: Frühstückszeiten/-preis, Zimmerpreise, Gastzitate (mit Freigabe), E-Mail des Hauses, Impressum, Datenschutz. `[PRÜFEN]`: Bus 123.
- „Oft gelobt“ ist eine Zusammenfassung aus Booking/hotel.de, keine wörtlichen Bewertungen.
- Szene 6 und 7 („Sonnenuntergang“, „still am Abend“) sind Stimmung, keine Tatsachenbehauptung über das Haus.

## Für Kollegen
- **Webentwickler:** Der Prototyp ist schon fast Produktionscode: eine Datei, keine Abhängigkeiten. Zum Ausbauen:
  - die Szenen-Daten (`SC` im Skript) und die Untertitel (`<ol class="caps">`) gemeinsam pflegen
  - Echte Fotos als „Insert“ einbauen: pro Szene ein `<figure>` über dem Untertitel, das mit der Szene ein- und ausblendet (gleiche Logik wie `.cap`), Bild max. 1024 px
  - Formular an E-Mail oder Formspree anschließen, Datenschutzhinweis ergänzen
  - Seite für SEO braucht zusätzlich Unterseiten oder Anker für Zimmer, Lage, Impressum und Datenschutz. Die Szenen-Texte bleiben echtes HTML.
- **Texter:** Untertitel sind bewusst kurz (max. 2 Zeilen auf dem Handy). Ton: ruhig, „Sie“, keine Superlative. Wenn Frühstückszeiten kommen, gehören sie in Szene 2 *und* in den Abspann.
- **Fotograf/Tim:** Das wichtigste Foto ist **das Haus in der Blauen Stunde mit Licht in den Fenstern**. Es passt 1:1 zur Schlussszene und wäre das stärkste Bild der Seite.
- **Vertrieb/Pitch:** Beim Zeigen auf dem Handy langsam scrollen, damit die Kamera hält. Den Kilometerzähler oben rechts zeigen: „Von Ihrem Frühstückstisch bis an die Ostsee, in einem Scroll.“
- **Tester:** Bitte auch nach dem Film-Ende (Pin-Ende) und mit `prefers-reduced-motion` prüfen. Auf iPhone Safari die Adressleisten-Höhe (`100svh`) testen.
