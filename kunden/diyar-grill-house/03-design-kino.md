# 03 – Design „KINO / FEUER“: Anfachen
Stand: 2026-12-21 · von: Webdesigner (Design-Wettbewerb, Richtung KINO / FEUER)

## Ergebnis

### Die Idee in einem Satz
Die Seite beginnt mit kalter Holzkohle. **Jeder Scroll ist ein Luftstoß:** Die Glut erwacht, Funken steigen, der riesige Schriftzug „DIYAR“ glüht von unten nach oben auf. Dann erzählt die Seite wie ein Film weiter: Der Lammspieß fährt auf den Rost und bräunt, Fett tropft und lässt Flammen aufzischen, das Brot geht im Ofen auf und kommt dampfend heraus. Am Ende kühlt der Name im Footer zu Asche ab.

### Drei Ideen
1. **Sicher – „Der Spieß als Speisekarte“:** Die Gerichte stecken als Stücke auf einem langen Spieß, und beim Scrollen dreht er sich weiter zum nächsten Gericht. Das ist hübsch und klar, trägt aber nur einen Abschnitt und erzählt nichts vom Umbau.
2. **Mutig – „Anfachen“ (gewählt):** Ein Glutbett auf Canvas, dessen Hitze am Scrollen hängt. Finger oder Maus fächern die Glut zusätzlich an (die Kohle glüht unter dem Zeiger auf, Funken fliegen, ein Tippen lässt einen Funkenschauer los). Danach folgen drei Kino-Kapitel: Glut, Spieß, Brot. Jedes Kapitel ist sticky, und der Scroll steuert den Garprozess.
3. **Verrückt – „Die Nacht am Grill, 11 bis 23 Uhr“:** Der Scroll ist eine Uhr. Man erlebt einen ganzen Öffnungstag im Zeitraffer, mit Mittagsansturm, Abendlicht und K.I.Z. vor der Tür. Die Idee ist stark, aber die Öffnungszeiten sind laut Recherche widersprüchlich, und ohne echte Fotos und Szenen wäre zu viel erfunden.

**Warum Nr. 2:** Das Besondere an diesem Laden ist der Umbau 2025 vom Döner-Bistro zum **Grillhaus mit Holzkohlegrill**, dazu das selbst gebackene Brot. Genau das macht die Seite *spürbar*: Man bringt die Kohle selbst zum Glühen. Die Idee braucht kein einziges Foto, und alle Aussagen sind belegt (Holzkohlegrill, Lammspieße, Brot und Soßen hausgemacht, Umbau 2025). Für einen Imbiss in der KTV mit Szenepublikum darf es laut und dramatisch sein. Die Pflichtbausteine (Anrufen, Karte) stehen trotzdem ab Sekunde 1 im Hero.

**Abgrenzung:** To Steki (Barnstorfer Weg 3, parallel gestaltet) bekommt Griechenland, also Didot-, Retro- und Ägäis-Welten. Diyar ist Schwarz/Glut und Industrie-Kondensschrift, ohne Meer und ohne Sonne. Pastow-KINO nutzte Breitwand-Balken, Kamerafahrt und Fraunces. Davon ist hier nichts übernommen (keine Letterbox, kein Panorama, andere Schriften).

### Signature-Effekt „Anfachen“ (neu, nicht aus dem Baukasten)
- **Bühne:** `#glut` ist 260vh hoch (Handy 210vh), darin eine `position: sticky`-Bühne mit 100svh. Der Fortschritt `p` = `-rect.top / (rect.height - innerHeight)`. Kein GSAP nötig, nur ein rAF-gedrosselter Scroll-Listener.
- **Glutbett (Canvas 2D):** Beim Laden werden einmal ca. 150–300 unregelmäßige Kohlestücke (7–10 Ecken, unten größer) erzeugt und in **drei Offscreen-Canvas** gemalt:
  - `base` mit kalter Kohle (Verlauf plus Holzmaserung) und dunklen Fugen
  - `glowA` und `glowB`: glühende Fugen (Fläche minus ausgestanzte Stücke), Glutränder und glühende Kerne, je mit anderem Zufallsmuster
- **Pro Frame** werden nur 3 `drawImage` gezeichnet: Basis, dann A und B mit `lighter`. Die Alpha-Werte folgen `heat × 0,8 × (0,6 + 0,4·sin(t))` mit zwei Frequenzen, das ergibt ein natürliches „Atmen“ der Glut.
- **Hitze:** `heatT = 0,08 + smoothstep(0, .8, p) × 0,92`, der Wert läuft mit Nachlauf (lerp 0,08).
- **Anfachen mit Finger/Maus:** Unter dem Zeiger wird in einem Kreis (Radius 190 px, Handy 130 px) die Glutkarte zusätzlich eingeblendet, dazu ein warmer Lichthof. `pointerdown` löst 14 Funken aus. Der Effekt klingt mit `fan *= 0,94` ab.
- **Funken:** Partikel steigen aus zufälligen Kohlestücken mit leichtem Schlingern. Höchstens 160 (Handy 70), die Spawn-Rate hängt an der Hitze.
- **Schriftzug glüht von unten:** `DIYAR` liegt zweimal übereinander, kalt (Kohlegrau mit feiner Kontur) und heiß (Verlauf Weißgelb → Glutorange → Dunkelrot). Die heiße Kopie wird mit `clip-path: inset((1-heat)·100% 0 0 0)` von unten freigelegt, Hitze steigt ja nach oben. Der Glow-Filter liegt auf einem Wrapper (`.hotwrap`), damit keine Kante entsteht.
- **Dreischritt-Untertitel** (nur Deko, `aria-hidden`): „Erst die *Kohle.*“ → „Dann die *Glut.*“ → „Dann wird *gegrillt.*“ (Wechsel bei p 0,30 / 0,62)
- **Hitze-Leiste** links (Desktop): 3 px, `scaleY(heat)`, Beschriftung „GLUT“. Oben rechts der Hinweis „Scrollen gibt Luft ●“ mit pulsierendem Glutpunkt, der ab p 0,05 ausblendet.
- **Performance:** DPR höchstens 1,5 (Handy 1,25). Gerendert wird nur, solange die Hero-Bühne sichtbar ist (IntersectionObserver). Beim Resize baut die Bühne nur bei echten Größenänderungen neu auf (nicht bei der Adressleiste auf dem Handy).

### Seitenaufbau (6 Kapitel + Footer)
| # | Abschnitt | Inhalt (nur belegte Fakten) | Effekt (höchstens zwei) |
|---|---|---|---|
| 1 | **Glut (Hero)** | h1 als echtes HTML: „Diyar Grill House · Döner, Lammspieße & Brot vom Holzkohlegrill · Barnstorfer Weg 29, Rostock-KTV“. Buttons „Anrufen & abholen“ (tel:) und „Zur Karte“ | Signature „Anfachen“ + glühender Schriftzug |
| 2 | **Der Spieß** (sticky, 230vh / Handy 190vh) | h2 „Lammspieße *vom Holzkohlegrill*“, Satz zum Umbau 2025. Preis-Chips: Kuzu Şiş Dürüm 14,00 € · Scharfer Lammhackspieß mit Reis oder Pommes 19,00 € · Grillplatte für 2 Personen 46,00 € (Lieferpreise Uber Eats, Stand 12/2026) | SVG-Spieß (9 Stücke: Lamm, Zwiebel, Paprika rot/grün) fährt auf den Rost. Mit dem Scroll garen die Stücke: Roh-Verlauf → gegrillter Verlauf, Grillstreifen, ein wanderndes Lichtband simuliert das Drehen. Darunter tropft Fett, und Stichflammen zischen auf (CSS-Keyframes, nur solange gegart wird). **Handy:** Der Spieß ist 2,5× breiter, die Kamera fährt beim Garen an ihm entlang |
| 3 | **Das Brot** (sticky, 230vh / Handy 190vh) | h2 „Das Brot *machen wir selbst.*“, Döner-Brot und Soßen hausgemacht (Nordkurier) | Gemauerter Ofen mit Glut, Teigfladen geht auf (`scaleY` 0,38 → 1), bräunt (Krusten-Verlauf + Rautenmuster) und kommt nach vorn. Dann **Farbwechsel**: Die Bühne wird mehlhell, der Ofen blendet aus, Dampf steigt (Tims Favorit Dampf). Text und Kopfleiste wechseln auf dunkle Schrift |
| 4 | **Die Karte – „Vom Rost“** (hell) | 9 Gerichte mit Uber-Eats-Preisen (siehe 01-recherche), Hinweis „im Laden laut Nordkurier 7 €“, Tags *fleischlos* und *Holzkohle*. Buttons Uber Eats [PRÜFEN] und Anrufen. Darunter die Seitan-Kachel | Jede Zeile bekommt beim Reinscrollen **Grillstreifen, die sich einbrennen** (3 diagonale Streifen `scaleY` 0 → 1, kurz glutorange, dann dunkel). Auf Hover (Maus) brennen sie neu auf, und die Zeile rückt 14 px ein |
| 5 | **Was man hört** (Nacht) | „Geht hier essen!“ riesig, darunter wörtlich: „K.I.Z. in einem Instagram-Post vor dem Laden – laut Nordkurier.“ Monchi nur indirekt mit Platzhalter „nur nach Rückfrage“. Kennzahlen: 4,6 bei 409 (Google-Daten über Wanderlog, 12/2026), 4,5 bei 110+ (Uber Eats), 100–150 Döner/Tag (Nordkurier) | Das Zitat glüht Wort für Wort auf (gestaffelt 0,35 s) und kühlt nach 3,2 s zu Mehlweiß ab |
| 6 | **Der Laden** (hell) | „Ab *ans Feuer.*“, Familienbetrieb Bahri Oktan, seit fast 20 Jahren (laut Nordkurier), Adresse, Telefon, Zeiten 11–23 (Nordkurier) mit Platzhalter, Lieferzeiten Uber Eats. Buttons Anrufen, Route, Facebook | **Glut-Uhr** (abgewandelter Favorit Öffnungszeiten-Uhr): 24-Stunden-Zifferblatt, der Glutring zeigt 11–23 Uhr, ein Glutpunkt zeigt die echte Uhrzeit (Europe/Berlin). In der Mitte „Jetzt geöffnet · noch X Std. Y Min.“ bzw. „Gerade zu · öffnet um 11 Uhr“ |
| F | **Footer** | Wortmarke, Adresse, Telefon, Impressum/Datenschutz [FEHLT], Hinweis „Design-Entwurf, Illustrationen“ | Riesiges „DIYAR“ glüht zu Beginn und **kühlt beim Runterscrollen zu Asche ab** (Opacity der heißen Kopie 1 → 0,08) |

Dazu kommen die **Daumen-Leiste** auf dem Handy (fest unten: Anrufen · Route · Karte, Anrufen in Glutorange) und die **Kopfleiste** mit Wortmarke, Karte, Laden und „Anrufen“. Die Kopfleiste schaltet über hellen Abschnitten automatisch auf dunkle Schrift.

### Design-Tokens (VORSCHLAG – kein Logo, keine Hausfarben vorhanden)
| Token | Wert | Herkunft |
|---|---|---|
| `--kohle` | `#0E0B09` | Grundfarbe, Holzkohle |
| `--asche` | `#2A2420` | kalte Kohle, Asche-Schrift im Footer |
| `--rauch` | `#8C8178` | Nebentext auf dunkel |
| `--glut` | `#FF5A1F` | Akzent, Haupt-Buttons, Anrufen |
| `--glutkern` | `#FFB347` | Funken, Betonungen, Preise auf dunkel |
| `--kruste` | `#C98A4B` | Brotkruste |
| `--mehl` | `#F3E9DA` | heller Grund (Karte, Laden), Text auf dunkel |
| `--ink` | `#1B1310` | Text auf hell |
| `--lauch` | `#7E9B4A` | nur für den Tag „fleischlos“/Seitan |
| Betonung auf hell | `#B4470F` | Kursiv-Ersatz und Kicker auf Mehl (Kontrast) |

**Schriften (lokal, Fontsource, SIL OFL, mit latin-ext für Ş/İ/ç):**
- **Big Shoulders Display** (variabel 100–900): Wortmarke, Überschriften, Preise. Hoch, schmal und industriell, sie erinnert an Grillstäbe und Imbiss-Leuchtschilder.
- **Gloock** (400): die weichen Betonungen („Kohle.“, „vom Holzkohlegrill“, „Geht hier essen!“). Kontrastreiche, warme Serifenschrift, also Brot statt Stahl.
- **Familjen Grotesk** (variabel 400–700): Fließtext, Buttons, Etiketten.
- Größen: Hero-Wort `clamp(7rem, 31vw, 30rem)` (Handy 36vw) · h2 `clamp(3rem, 8.6vw, 8.4rem)`, Betonung darunter 0,46em · Zitat `clamp(3.6rem, 13vw, 13rem)` · Footer-Wort `clamp(6rem, 30vw, 32rem)`
- Wortmarke im Kopf: **DIYAR** (Big Shoulders 800) + *Grill House* (Gloock, Glutkern). Das ist ausdrücklich ein Vorschlag, solange kein Logo da ist.

### Bewegungssprache: „Alles kommt heiß an und kühlt ab“
- Überschriften auf hellem Grund erscheinen **glutorange mit Glow** und kühlen in 1,6 s zur Endfarbe ab (`.sear`). Absätze und Kacheln steigen 28 px aus dem Boden auf (`.rise`, 0,9 s, `cubic-bezier(.2,.7,.2,1)`).
- Wiederkehrende Motive: Grillstreifen (Karte), Glow (Zitat, Footer, Hero), Glutpunkt (Hinweis, Uhrzeiger, Cursor).
- **Cursor (nur Maus):** ein kleiner Glutpunkt mit Nachlauf, der über Links zu einem 44-px-Hof wird. **Magnet-Buttons** (`.mag`) folgen der Maus leicht. Im Hero fächert die Maus die Glut an.
- Farbe über die Seite: Schwarz → Glut → Mehl (Brot, Karte) → Nacht (Stimmen) → Mehl (Laden) → Asche (Footer)

### Handy-Regeln
- Mobile first auf 390 px geprüft, `scrollWidth` = 390 (keine Überbreite), Desktop 1440 ebenso.
- Pin-Längen auf dem Handy kürzer (210/190/190vh). Kohlestücke 30 % kleiner, Funken höchstens 70, DPR höchstens 1,25.
- Anfachen per Finger (`pointermove`/`pointerdown`, passiv). Scrollen bleibt nativ, kein Lenis.
- Daumen-Leiste unten (54 px hohe Ziele). Hero-Buttons stehen über der Leiste, Preis-Chips umbrechen sauber (`white-space: nowrap` beim Preis).
- Spieß: Kamerafahrt am Spieß entlang statt Einfahren. Ofen höher gesetzt, damit Brot und Quellenhinweis nicht kollidieren.

### Ruhige Variante (`prefers-reduced-motion`)
Es gibt keine Pins: Jede Bühne ist genau 1 Bildschirm hoch und steht im **Endbild**. Die Glut brennt ruhig bei 75 % (ein einziges Standbild, keine Funken), der Schriftzug glüht fast ganz, der Spieß ist gegrillt, das Brot gebacken, die Karte ist sofort lesbar. Kein Cursor, kein Dampf, kein Tropfen. Screenshot: `screenshots/handy-ruhig-reduced-motion.png`.

### Ohne JavaScript
Die Klasse `js` wird per Script gesetzt, ohne JS ist also alles sichtbar. Alle Texte, Preise, Links und Zeiten stehen als echtes HTML. Canvas, Schriftzug und Untertitel sind `aria-hidden`.

### Bildbedarf (ersetzt später die Illustrationen)
1. Glut im Grill, Nahaufnahme, dunkel (optional als Hintergrund-Video ≤ 1,5 MB, Hero bleibt aber Canvas)
2. Lammspieß auf dem Rost (für Kapitel 2, als Clip-Reveal neben dem SVG-Spieß)
3. Brot, frisch aus dem Ofen, und Ofen/Backstation (Kapitel 3: ersetzt den gezeichneten Ofen, falls der echte anders aussieht)
4. Döner im Schnitt, Seitan-Döner, Grillplatte (Karte, als Hover-Bild je Zeile möglich)
5. Ladenfront Barnstorfer Weg 29 nach dem Umbau (Abschnitt Laden)
6. Optional Screenshot des K.I.Z.-Posts (nur mit Freigabe)
Format: WebP, max. 1600 px Breite, Lazy-Loading.

### Prototyp und Screenshots
- Prototyp: `/home/user/timi/kunden/diyar-grill-house/material/prototyp-kino/index.html` (eine Datei, Schriften in `fonts/`, keine CDN-Abhängigkeit, Netlify-fähig)
- Screenshots in `/home/user/timi/kunden/diyar-grill-house/material/prototyp-kino/screenshots/`:
  - Hero in drei Scroll-Positionen: `desktop-1-glut-kalt.png`, `desktop-2-glut-angefacht.png`, `desktop-3-glut-voll.png` (Handy: `handy-1/2/3-…`)
  - Spieß: `…-4-spiess-roh.png`, `…-5-spiess-gegrillt.png`
  - Brot: `…-6-brot-ofen.png`, `…-7-brot-fertig.png`
  - `…-8-karte.png`, `…-9-stimmen.png`, `…-10-laden.png`, `…-11-footer.png`
  - `handy-ruhig-reduced-motion.png`
- Prüfung: Playwright (Chromium), Desktop 1440×900 und Handy 390×844 @2x. Keine JS-Fehler, keine Überbreite.

## Quellen
- `01-recherche.md` (alle Fakten, Preise, Bewertungszahlen, Presse)
- Nordkurier-Artikel zum Umbau/K.I.Z. (über die Recherche, Seite selbst gesperrt)
- Uber Eats (Preise, Stand 12/2026, über die Recherche)
- Skills `tims-effekte` (Favoriten Dampf + Öffnungszeiten-Uhr abgewandelt; Katalog Nr. 2/11 Reveals, 14 Cursor, 15 Magnet, 24 Riesen-Wortmarke) und `tims-webseiten-stil` (Pflichtbausteine, Prüfregeln)
- Schriften: Fontsource (npm), Lizenz SIL OFL

## Unsicher / Platzhalter
- **Farben, Schriften, Wortmarke:** reiner Vorschlag. Kommt ein Logo, werden die Tokens daraus abgeleitet, Glut und Kohle bleiben als Stimmung.
- **Telefon** 0381 4582854 aus Verzeichnissen `[PRÜFEN]`. **Uber-Eats-Link** `[PRÜFEN]`.
- **Öffnungszeiten:** Die Glut-Uhr rechnet mit 11–23 Uhr (Nordkurier), auf der Seite als `[bitte bestätigen]` markiert. Im Code steht das in einer Zeile: `const OPEN=[11,23]`.
- **Preise** sind Lieferpreise bei Uber Eats, so gekennzeichnet. Ladenpreise und vollständige Karte `[FEHLT]`.
- **Seitan-Döner:** als „fleischlos“ markiert, „vegan“ erst nach Bestätigung.
- **K.I.Z.:** nur „Geht hier essen!“ mit dem Hinweis „laut Nordkurier“, kein „bester Döner“-Zitat. **Monchi:** nur indirekt, mit dem Platzhalter „nur nach Rückfrage beim Inhaber zeigen“.
- **Ofen-Illustration:** Ob im Laden ein gemauerter Ofen steht, ist unbekannt. Es ist eine gezeichnete Stimmung, auf der Seite als Platzhalter gekennzeichnet.
- Kundenbewertungen wörtlich `[FEHLT]`. Impressum/Datenschutz `[FEHLT]`.

## Für Kollegen
- **Webentwickler:** Den Prototyp direkt als Basis nehmen. Es ist Vanilla JS ohne Bibliotheken: ein Scroll-Handler (`onScroll` → `upd[sectionId](p)`), die Canvas-Schleife läuft nur im Hero. Die Gerichte stehen als `<li>` in `#karte .rost`, die Preise im Spieß-Kapitel als `.chip`. Die Öffnungszeiten stehen in `OPEN`. Bei abweichenden Zeiten pro Wochentag `OPEN` zu einer Tabelle je Tag erweitern. Impressum und Datenschutz sind als eigene Seiten anzulegen, die Links im Footer zeigen noch auf Anker.
- **Texter:** Der Dreischritt „Erst die Kohle. / Dann die Glut. / Dann wird gegrillt.“ trägt das Konzept, bitte beibehalten. Die h2 folgen dem Muster *Kondensschrift + Gloock-Betonung darunter*. Die Seite spricht niemanden direkt an („Ab ans Feuer.“). Bitte entscheiden, ob du oder Sie, passend zum Laden.
- **SEO:** Das h1 steht ab der ersten Sekunde als echtes HTML im Hero, „DIYAR“ ist nur Deko. Wichtige Keywords stehen im Text: Döner, Lammspieße, Holzkohlegrill, Seitan-Döner, Barnstorfer Weg, KTV, Rostock.
- **Vertrieb/Angebot:** Pitch-Satz zum Effekt: „Sie haben 2025 in einen Holzkohlegrill investiert. Auf der neuen Seite bringt jeder Besucher Ihre Glut selbst zum Glühen – und hat den Anruf-Button immer unter dem Daumen.“ Auf dem Handy des Inhabers zeigen und ihn **mit dem Finger über die Kohle wischen lassen**.
- **Chef:** Der Hero braucht kein Foto und bleibt auch mit echten Bildern stark. Falls die Seite ruhiger sein soll: Funkenzahl halbieren und die Kapitel 2 und 3 auf 160vh kürzen. Das Konzept bleibt dabei erhalten.
