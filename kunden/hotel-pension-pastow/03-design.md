> Von Tim gewählt am 2026-12-20: Variante EDEL-MINIMAL. Prototyp: material/prototyp-edel-minimal/index.html

# 03 – Design „edel-minimal“: Hotel-Pension Pastow
Stand: 2026-12-20 · von: Webdesigner (Design-Wettbewerb, Richtung edel-minimal)

## Ergebnis

### Leitgedanke
Das Haus verkauft keinen Luxus, sondern **Ruhe**. Bei Booking hat es eine Note von 8,9, liegt rund 6 km Luftlinie von Rostock entfernt und doch ländlich. Die Seite soll Ruhe nicht behaupten, sondern **spürbar machen**: Sie beginnt laut und wird mit jedem Scroll leiser, bis nur noch eine einzige gerade Linie übrig ist. Das ist der flache Mecklenburger Horizont.

### Drei Ideen
| | Idee | Kurz |
|---|---|---|
| **Sicher** | *Atmende Typo* | Eine große Serifen-Überschrift „atmet“ langsam (Laufweite und Größe im 6-Sekunden-Takt). Alle Texte erscheinen Zeile für Zeile aus Masken. Elegant, aber austauschbar, das könnte jedes Hotel haben. |
| **Mutig (gewählt)** | **„Die Linie wird still“** | Der Hero zeigt Stadtlärm als 23 zitternde Wellenlinien (wie ein Tonsignal) mit verstreuten Wörtern wie „Stau“, „Termine“ und „Hupen“. Beim Scrollen läuft ein Kilometerzähler von 0 auf 6 km (Rostock-Zentrum, Luftlinie), die Wörter verschwinden nacheinander, das Zittern ebbt ab, und selbst die Zeit läuft langsamer. Am Ende verschmelzen alle Linien zu **einem** ruhigen Horizont. Darauf steht riesig „Still.“, und eine rapsgelbe Sonne geht auf. |
| **Verrückt** | *Stillhalte-Seite* | Die Seite reagiert auf den Besucher: Jede Bewegung macht „Lärm“, und erst wer still hält, bekommt das volle Bild. Als ganze Mechanik zu anstrengend für Gäste, die einfach ein Zimmer wollen. **Übernommen als verstecktes Detail:** Wer 6 Sekunden nichts tut, sieht leise „Hören Sie das? Genau.“, und die Restwellen glätten sich. |

**Warum „Mutig“:** Der Effekt erzählt in fünf Sekunden die Geschichte, die alle 436 Bewertungen zusammenfassen: *nah an Rostock, aber ruhig.* Er braucht **keine Fotos**. Das ist wichtig, denn wir haben keine, und der Effekt bleibt auch stark, wenn später echte Bilder dazukommen. Er ist ruhig genug für eine Familien-Pension, man spürt ihn statt ihn zu bestaunen. Die Horizontlinie zieht sich als Motiv durch die ganze Seite: Wortmarke, Entfernungsskala, Footer. So wirkt alles wie aus einem Guss.

### Prototyp und Screenshots
- Prototyp (eine Datei, ohne Build, Schriften lokal): `material/prototyp-edel-minimal/index.html`
- Hero in drei Scroll-Positionen:
  - Desktop: `screenshot-desktop-1-hero-laut.png`, `-2-hero-uebergang.png`, `-3-hero-still.png`
  - Handy: `screenshot-handy-1-hero-laut.png`, `-2-hero-uebergang.png`, `-3-hero-still.png`
- Restliche Abschnitte: `screenshot-{desktop|handy}-4-haus` bis `-10-footer.png`
- Ruhige Variante (prefers-reduced-motion): `screenshot-handy-reduced-motion.png`
- Geprüft: keine Überbreite (scrollWidth = Viewport bei 390 und 1440 px), keine JS-Fehler.

---

### Identität (VORSCHLAG, vom Inhaber freigeben lassen)
Es gibt kein Logo, keine Hausfarben und keine einsehbaren Fotos. Die Farben und Schriften unten habe ich aus dem Ort abgeleitet (Kalkputz der Dorfhäuser, Kiefern und Nacht, Feldsteine, Rapsfelder im Mai). Bei echten Fotos oder einem vorhandenen Logo wird das angepasst.

**Farben (Design-Tokens)**
| Token | Hex | Herkunft / Einsatz |
|---|---|---|
| `--kalk` | `#F2EEE6` | Kalkputz · Haupthintergrund |
| `--papier` | `#FAF8F3` | Formularfläche |
| `--nebel` | `#DAD4C8` | Haarlinien, Trenner |
| `--feldstein` | `#8C867B` | Feldsteinmauer · Kleintext, Etiketten |
| `--tinte` | `#1D2320` | Kiefernnacht · Text, Buttons |
| `--tinte-2` | `#3A423D` | Fließtext |
| `--abend` | `#20271F` | einziger dunkler Abschnitt (Lage) |
| `--raps` | `#D6AF2A` | **einziger Akzent**: Sonne, Punkte in Buttons, Live-Status. Nie als Textfarbe auf Hell (Kontrast zu schwach) |

**Schriften** (lokal eingebunden, OFL, liegen in `material/prototyp-edel-minimal/fonts/`)
- Überschriften: **Cormorant Garamond** 300/400/500, Kursive für die Betonung des einen Worts (*laut*, *weiter*, *ausschläft*, *zur Ruhe*)
- Text und UI: **Manrope** 400/500/600. Etiketten in Versalien, Laufweite .2em, 10–12 px
- Größen: Hero-Wort `clamp(120px, 27vw, 420px)` (Handy 38vw) · h2 `clamp(46px, 7.6vw, 124px)` · Fließtext 16–20 px

**Wortmarke (Vorschlag):** Klein darüber „HOTEL-PENSION“ (Versalien, gesperrt), darunter „Pastow“ in Cormorant 500. Unter dem Wort liegt eine Haarlinie als Horizont, an deren Ende ein rapsgelber Halbkreis steht: die aufgehende Sonne. Umgesetzt als HTML/CSS (`.mark`). Für Druck und Favicon als SVG nachbauen. Schreibweise mit Bindestrich wie im Eintrag auf mvp.de.

---

### Abschnitte mit Effekt
| # | Abschnitt | Inhalt (nur belegte Fakten) | Effekt (höchstens zwei) |
|---|---|---|---|
| 0 | **Hero: „Die Linie wird still“** | h1 als echtes HTML: „Hotel-Pension Pastow – Ruhige Pension mit Frühstück · bei Rostock“. Kilometerzähler „Rostock-Zentrum · Luftlinie 0,0 → 6,0 km“. Am Ende die Buttons „Zimmer anfragen“ und „Die Zimmer“ | Canvas-Wellen → Horizont, gekoppelt an den Scroll (Sticky, 270vh, Handy 200vh). Dazu 3 Sätze aus Masken: „Die Stadt ist *laut*.“ → „Sechs Kilometer *weiter* …“ → „Stil*l*.“ (das letzte l kursiv, wie ein Neigen). Die Sonne geht auf |
| 1 | Das Haus | „Fünfzehn Zimmer und ein Familienapartment … Ein Garten mit Terrasse. Ein Frühstück, das unsere Gäste immer wieder loben. Und abends: *nichts als Stille.*“ | Die Wörter werden beim Scrollen nacheinander dunkel (Opacity .14 → 1) |
| 2 | Was Gäste sagen | Riesige kursive „8,9“, „von 10 Punkten auf Booking.com, 436 Bewertungen, Stand Dezember 2026“. Liste der häufigsten Lobpunkte: Frühstück, Freundlichkeit, Sauberkeit, Ruhe, Nähe zu Rostock. Das ist eine Zusammenfassung, **keine Zitate** | Maskenreveal der Zahl · Liste mit aktivem Punkt in Bildmitte (rückt ein, wird dunkel) |
| 3 | Zimmer | I Doppelzimmer 15 m², bis 2 Pers. · II Familienzimmer 60 m², bis 4 Pers., Küchenzeile. Preise `[FEHLT]` | Zeilenreveal der Namen · Bildvorhang (clip-path von unten, Bild zoomt 1.14 → 1) |
| 4 | Der Morgen | Frühstück (mit/ohne buchbar), Garten, Terrasse, Bar, WLAN, Parkplatz. Buffet/Zeiten/Preis `[PRÜFEN]` | Geteilter Bildschirm: Foto links sticky, Text rechts scrollt (Handy: untereinander) |
| 5 | Garten | Vollbreites Bild „Garten & Terrasse“, „Hier hört man den *Morgen.*“ | Bildvorhang |
| 6 | Lage (dunkel) | „Still. Aber nie *weit weg.*“ Skala: Pastow 0 · Rostock-Zentrum 6 km · Strand Markgrafenheide 13 km · Warnemünde 14 km · Graal-Müritz 18 km (alles ca., Luftlinie, aus 01-recherche). Adresse, Parkplatz, Bus 123 `[PRÜFEN Fahrplan]` | **Der Horizont kommt zurück**: Die Linie zeichnet sich (scaleX), die Orte erscheinen gestaffelt. Desktop maßstabsgetreu waagerecht, Handy senkrecht mit gleichen Abständen |
| 7 | Ankommen + Anfrage | Live-Status aus den Hausregeln (Europe/Berlin): „Check-in läuft gerade · noch X Min.“ / „ab 14 Uhr“ / „wieder morgen“. Telefon `[PRÜFEN]`, E-Mail `[FEHLT]`, Check-in 14–18 Uhr, Check-out 11 Uhr, keine Haustiere, nur Treppen. Buttons „Anrufen“ und „Route planen“. Anfrageformular (Anreise, Abreise, Zimmer, Gäste, Name, Kontakt) | Pulsierender Rapspunkt (3,2 s, sehr langsam) |
| 8 | Footer | Riesige „Pastow“-Wortmarke auf der Horizontlinie mit Sonne, Adresse, Impressum/Datenschutz `[FEHLT]` | keiner, steht einfach da |

### Bewegungssprache
- **Langsam und ohne Federn.** Easing immer `cubic-bezier(.22,1,.36,1)`, Dauer 1,2–1,8 s (Bildvorhang 1,8 s, Bildzoom 2,2 s). Nichts hüpft, nichts schwingt nach.
- **Alles kommt aus einer Kante:** Text gleitet aus einer Maske nach oben, Bilder öffnen sich wie ein Vorhang von unten. Es gibt kein seitliches Einfliegen.
- **Ruhiger Cursor (nur Maus):** ein 34-px-Ring, der träge folgt (Lerp 0,09). Über Links wird er zu einem 70-px-Rapsschimmer.
- **Links:** Unterstrich zeichnet sich von links ein und verschwindet nach rechts. Buttons füllen sich in 0,6 s.
- **Das zweite Hinsehen:** Das kursive „l“ in „Still.“. Im Hero läuft die Zeit selbst langsamer (die Animationsgeschwindigkeit fällt mit dem Scroll auf 15 %). Wer still hält, sieht „Hören Sie das? Genau.“. Und die Sonne der Wortmarke kehrt im Hero und im Footer wieder.

### Handy-Regeln
- 13 statt 23 Linien, Abtastung 7 px statt 5 px, devicePixelRatio höchstens 1,5. Der Canvas zeichnet nur, solange der Hero sichtbar ist (IntersectionObserver).
- Hero 200vh statt 270vh. „Still.“ in 38vw, Sonne rechtsbündig.
- Fixe Daumenleiste unten: **Anrufen · Route · Anfragen** (48 px hoch). In der Navigation steht oben nur „Anfragen“.
- Sticky-Frühstück wird zu „Bild über Text“, die Lage-Skala wird senkrecht, das Formular einspaltig.
- Cursor und Hover-Effekte nur bei `(hover:hover) and (pointer:fine)`.

### Ruhige Variante (prefers-reduced-motion)
Der Hero ist nur 100vh hoch und steht direkt im Endbild: eine gerade Linie, „Still.“, die Sonne halb aufgegangen, die Buttons sichtbar. Keine Lärmwörter, keine Reveals (alles sofort sichtbar), kein Puls, kein Cursor. Das ist **dieselbe Aussage, nur ohne Weg dorthin**.

### Technik für den Webentwickler
- Vanilla-JS, keine Bibliothek nötig (rAF-Loop mit gedämpftem Scroll-Fortschritt, Lerp ×5/s). Wer Lenis dazunimmt: fest versioniert und lokal ausliefern.
- Animiert werden nur `transform`, `opacity` und `clip-path`. Die Canvas-Linien sind reine Deko (`aria-hidden`), alle Inhalte stehen als echtes HTML im DOM.
- **Stolperfalle:** Elemente mit `clip-path: inset(100%…)` meldet der IntersectionObserver nie als sichtbar. Deshalb wird bei Bildflächen der Elternrahmen beobachtet (im Prototyp umgesetzt).
- Startzustände nur mit Klasse `.js` auf `<html>`, ohne JS ist alles sichtbar.
- Schriften als woff2 (Latin-Subset, zusammen ca. 200 KB). Echte Fotos später als WebP, höchstens 1600 px Breite, mit `loading="lazy"` (außer dem ersten).

### Bildbedarf (alles „Foto folgt“-Platzhalter, Originale vom Inhaber)
1. Doppelzimmer, 4:3, Tageslicht, ruhig (keine Weitwinkel-Verzerrung)
2. Familienzimmer mit Küchenzeile, 4:3
3. Frühstück, Hochformat 4:5 (für den sticky Split): Details vom Tisch statt Totale
4. Garten/Terrasse, Querformat 16:9 bis 21:9, **mit sichtbarem Horizont** (greift das Motiv auf), gern Morgenlicht
5. Optional: Haus von außen, Feldweg/Landschaft um Pastow

Bildstil-Wunsch: viel Himmel, wenig Menschen, gedämpfte Farben (passt zu Kalk/Feldstein). Rapsgelb nur, wo es echt vorkommt.

## Quellen
- `00-briefing.md`, `01-recherche.md` (Booking-Connector 20.12.2026: 8,9/436, Zimmergrößen, Ausstattung, Hausregeln, Check-in/out; Luftlinien-Entfernungen; Bus 123 aus hotel.de-Ausschnitt), `02-social-media.md` (Tonfall „Sie“, warm, schlicht; kein Logo/keine Farben)
- Skills `tims-effekte` (Masken-Reveal Nr. 2, Wortliste Nr. 6, Split Nr. 8, Bild-Reveal Nr. 11, Cursor Nr. 14, Riesen-Wortmarke Nr. 24) und `tims-webseiten-stil` (Pflichtbausteine, Prüfregeln)
- Schriften: Fontsource-Pakete `@fontsource/cormorant-garamond`, `@fontsource/manrope` (SIL Open Font License)

## Unsicher / Platzhalter
- **Farben, Schriften, Wortmarke sind ein Vorschlag**, nicht vom Kunden. Auf der Seite im Footer so gekennzeichnet.
- Telefon 038204 14310 nur aus Fremdportal → im Prototyp mit `PRÜFEN` markiert und trotzdem als `tel:`-Link eingebaut.
- `[FEHLT]`: Preise, E-Mail, Gästezitate (Freigabe), Frühstück (Buffet? Zeiten? Preis?), Vorteil bei Direktbuchung, Impressum/Datenschutz, alle Fotos.
- „15 Zimmer + Familienapartment“ stammt von mvp.de/hotel.de. Der Satz im Abschnitt „Das Haus“ hängt daran und muss vom Inhaber bestätigt werden.
- „Ein Frühstück, das unsere Gäste immer wieder loben“ ist eine sinngemäße Zusammenfassung des wiederkehrenden Lobs (Booking-Zusammenfassung, Wanderlog, hotel.de) und kein Zitat.
- Der Live-Status nutzt die Check-in-Zeiten von Booking. Eine Rezeption mit Öffnungszeiten ist nicht belegt, deshalb heißt es bewusst „Check-in“ und nicht „geöffnet“.
- Der Kilometerzähler im Hero zeigt Luftlinie (ca. 6 km), keine Fahrstrecke (laut Booking 7,7 km zum Rathaus über die Straße).

## Für Kollegen
- **Webentwickler:** Den Prototyp kannst du direkt als Basis nehmen. Hero-Logik steht im Block `SIGNATURE` im Script, Schwellen der drei Sätze in `phrase(...)`-Aufrufen. Lärmwörter sind reine Deko (`aria-hidden`). Das Formular hat noch kein Ziel. Beim Bau anbinden, sobald eine E-Mail-Adresse da ist (kein Fremd-Formulardienst ohne Datenschutz-Hinweis).
- **Texter:** Der Hero-Dreischritt („Die Stadt ist laut.“ → „Sechs Kilometer weiter …“ → „Still.“) trägt das Konzept, bitte im Kern lassen. Alle h2 folgen dem Muster *ein kursives Schlusswort*. Wenn du Gästezitate bekommst, passen sie als ruhige Ergänzung in Abschnitt 2 unter die Lobliste.
- **SEO:** Das h1 ist echtes HTML und steht von Anfang an im Hero unten links: „Hotel-Pension Pastow – Ruhige Pension mit Frühstück · bei Rostock“. Das „Still.“ ist nur Deko.
- **Angebot/Vertrieb:** Die Farb- und Schriftwelt kann direkt fürs Angebots-PDF genutzt werden (Kalk-Hintergrund, Cormorant-Überschriften, ein Rapspunkt als Akzent). Pitch-Satz, der zum Effekt passt: „Ihre Gäste loben die Ruhe. Die neue Website lässt sie das spüren, bevor sie buchen.“
- **Andere Designer:** Hinweis, das Scratchpad wird geteilt. Meine Screenshot-Skripte liegen in einem eigenen Unterordner (`edelminimal/`), weil `shot/shot.js` überschrieben wurde.

## Nachtrag Chef 2026-12-20
Signature geändert auf Tims Wunsch: statt Lärm→„Still.“-Scrollszene jetzt „Gegensatz in einem Bild“ – eine Horizontlinie, links bei „Rostock“ unruhig, rechts glatt mit Rapssonne bei „Pastow“. Details: 05-website.md, Abschnitt „Hero-Umbau“.
