# 03 – Design „Spielerisch“: Dreh den Spieß
Stand: 2026-12-21 · von: Webdesigner (Variante spielerisch) · Design-Wettbewerb 1 von 3

## Ergebnis

### Drei Ideen
1. **Sicher: „Bau deinen Döner“.** Man zieht Brot, Fleisch oder Seitan, Salat und Soße per Drag & Drop in einen Fladen, und am Ende steht der Preis. Das versteht jeder sofort. Es ist aber ein bekanntes Muster, die Bedienung ist auf dem Handy fummelig, und das Besondere des Ladens (Grill, Spieß, Brot) kommt darin nicht vor.
2. **Mutig: „Mach die Glut an“.** Ein Holzkohlegrill füllt den Bildschirm. Wer über die Kohlen wischt, facht sie an, Funken steigen auf, die Lammspieße werden braun, und erst bei voller Glut erscheint die Grillkarte. Das erzählt genau den Umbau 2025 (vom Bistro zum Grillhaus), ist als Hero aber dunkel und ohne „Döner“-Wiedererkennung.
3. **Verrückt: „Dreh den Spieß“.** Ein gezeichneter Dönerspieß dreht sich im Hero. Wischt man zur Seite, dreht er sich schneller, das elektrische Dönermesser springt an und schabt Fleischstücke ab, die mit Schwerkraft in einen Fladen fallen. Bei 100 % kommen Salat und Soße drauf, und es erscheint „Sieht gut aus! Den echten gibt es am Barnstorfer Weg 29“ mit den Buttons Anrufen und Route. Ein Schalter macht aus dem Spieß den Seitan-Spieß.

### Gewählt: Idee 3 als Signature, Idee 2 als zweites Spiel
**Begründung:** Die Geste, mit der man den Spieß dreht, kennt jeder in Rostock vom Tresen. Auf der Seite macht man sie selbst, das ist albern genug, dass man es Freunden zeigt, und es passt zu einem KTV-Imbiss, den Musiker auf Instagram empfehlen. Der Seitan-Schalter zeigt nebenbei das veganste Verkaufsargument des Ladens. Die Glut-Idee erzählt im zweiten Abschnitt den Umbau zum Grillhaus und führt zu den teuren Gerichten (Spieße, Grillplatte 46 €), also zum höheren Bon. Danach folgen drei kleinere Spielzeuge: Teig drücken, Bestellzettel schreiben, Sticker verschieben. Jeder Abschnitt hat **eine** Sache zum Anfassen.

**Abgrenzung:**
- **Pastow spielerisch** (Frühstück fällt mit Physik auf die Überschrift): Hier gibt es keine fallende Physik in der Überschrift. Das Spiel ist eine Drehung mit Schwung, die Physik dient nur als Folge.
- **Pastow Kino/Linie:** Hier gibt es keinen Scroll-Pin und keine Kamerafahrt.
- **To Steki** (gleiche Straße, griechisch): Ich verwende kein Blau/Weiß, keine Ägäis und keine Retro-Schilder. Diyar ist Holzkohle-Schwarz und Glut-Orange, mit fetter, runder Schrift und Handschrift.
- Aus dem Baukasten stammen nur Nebenrollen (Laufband, Live-Status, Riesen-Wortmarke im Footer). Spieß, Glut, Teig und Zettel sind neu gebaut.

### Identität: VORSCHLAG (kein Logo, keine Farben, keine Fotos vorhanden)
Abgeleitet aus Holzkohlegrill, Döner und Brot. **Inhaber muss bestätigen.** Bringt er Logo oder Schild mit, ersetzt das diese Werte.

| Token | Wert | Rolle |
|---|---|---|
| `--kohle` | `#15100D` | Grundfläche dunkel, Text auf hellen Flächen |
| `--asche` | `#2A211C` | Flächen und Linien im Dunkeln |
| `--glut` | `#FF5B1A` | Hauptfarbe: Buttons, Akzentwort, Laufband, Laden-Abschnitt |
| `--feuer` | `#E8341C` | Akzent auf hellen Flächen, „heute“ in der Tabelle |
| `--funke` | `#FFC14D` | Handschrift-Hinweise, Preise im Dunkeln, Entwurf-Plakette |
| `--fladen` | `#EED3A0` | Teig-Abschnitt |
| `--ayran` | `#FFF7E8` | Text im Dunkeln, Karten, Karte-Abschnitt |
| `--petersilie` | `#3E8E41` | nur vegan/Seitan |

**Schriften** (alle lokal in `fonts/`, OFL, mit latin-ext für ş, İ, ç, ğ):
- **Bagel Fat One** für Überschriften und Preise: fett, rund und satt wie ein voller Fladen. h1-Wort `clamp(64px,19vw,176px)`, am Desktop `clamp(80px,9.4vw,140px)`. h2 `clamp(48px,11vw,118px)`, Zeilenhöhe .84–.88.
- **Figtree** 400/700/800 für Text und Buttons, Fließtext 17 px.
- **Caveat** 700 für handgeschriebene Hinweise („wisch zur Seite“, Kicker), wie mit Edding auf den Zettel am Tresen geschrieben.

Weitere Tokens: Radius 18–28 px, Buttons Pillenform mit 52 px Höhe und einem „harten“ Schatten (`0 5px 0 #0006`), der beim Tippen eingedrückt wird. Easing `--spring: cubic-bezier(.34,1.56,.64,1)`.

### Abschnitte
| # | Abschnitt | Inhalt (echtes HTML) | Effekt |
|---|---|---|---|
| 0 | Kopfleiste (fix) | Wortmarke „Diyar / Grill House“, Live-Status („Jetzt offen · bis 23 Uhr“), am Desktop „Anrufen“ | Status-Punkt pulsiert, wenn geöffnet |
| 1 | **Hero „Dreh den Spieß.“** | Unsichtbares h1 „Diyar Grill House – Döner, Seitan-Döner und Spieße vom Holzkohlegrill in der KTV Rostock“, Satz zu Angebot und Adresse, Buttons „Anrufen & abholen“ und „Zur Karte“ | **SIGNATURE** (s. u.). Titelwörter springen einzeln aus der Grundlinie |
| – | Laufband | Döner · Seitan-Döner · Lahmacun · Kuzu Şiş · Pide · Grillplatte für 2 · Ayran | schräg (-2°), läuft endlos |
| 2 | **„Mach die Glut an.“** | Umbau 2025 vom Bistro zum Grillhaus. Grillkarte mit 3 Gerichten und Preisen | Kohlen-Canvas: Wischen heizt die Kohlen unter dem Finger auf, Funken steigen, Spieße bräunen, Thermometer-Leiste. Ab 80 % leuchten die Karten auf („Jetzt ist der Grill heiß. Das kommt drauf:“). Button „Fächeln“ als Alternative |
| 3 | **„Drück mal rein.“** | Brot und Soßen hausgemacht (Quelle Nordkurier) | SVG-Teig mit Gesicht. Jeder Tipp drückt eine Delle (Feder-Physik), der Teig wächst, nach 4× ist er gebacken: braun, mit Sesam |
| 4 | **„Stell dir was zusammen.“** (Karte) | 8 Gerichte mit Preis, vegan-Kennzeichen, Quellenhinweis | „+“ schreibt einen Kassenzettel (Monospace, Zackenrand). Summe, „Anrufen & abholen“, „Liefern lassen (Uber Eats)“. Der Zettel ist nur eine Merkhilfe, keine Bestellung |
| 5 | **„Die Scheibe ist voll.“** | Sticker: K.I.Z. „Geht hier essen!“ (laut Nordkurier), 4,6 ★ bei 409 Stimmen, Seitan-Döner, 100–150 Döner/Tag, fast 20 Jahre in der KTV | Sticker auf einer Glasscheibe lassen sich ziehen (Pointer-Capture) und federn beim Loslassen in eine neue Schräglage |
| 6 | **„Barnstorfer Weg 29.“** (Laden) | Live-Status groß, Wochentabelle (heute rot), Adresse, Telefon, Route, Bewertung, Uber Eats, Facebook | Karten federn herein. Fläche ganz in Glut-Orange |
| 7 | Footer | Riesen-Wortmarke „Diyar“, Kontakt, Impressum/Datenschutz-Platzhalter | – |
| Handy | Daumenleiste unten | Anrufen (orange) · Route · Karte | fix, ab 900 px ausgeblendet |

### Signature: „Dreh den Spieß“ (Canvas 2D, ohne Bibliothek)
- **Zeichnung:** Ein konischer Spieß aus 34 Fleischlagen. Jede Lage ist etwas anders breit, und die Kanten wandern mit der Drehung, deshalb wirkt er unregelmäßig wie echt. 44 Schnittkanten-Streifen und 70 Kruste- und Fettflecken laufen mit dem Drehwinkel um, die Helligkeit folgt `cos(Winkel)`, dazu Lagenfugen. Links glüht ein Heizstab mit pulsierenden Feldern, rechts sitzt das elektrische Dönermesser mit drehender Scheibe, darunter ein Fladen in Papier mit „DIYAR“.
- **Eingabe:** Zur Seite wischen oder ziehen gibt Drehimpuls (`vel += dx·0.045`, gedeckelt). Die Reibung führt zurück auf die Grunddrehung von 0,7 rad/s, denn ein echter Spieß dreht sich immer. Die Bühne hat `touch-action: pan-y`, **Hochscrollen auf dem Handy bleibt also frei**, nur seitliche Gesten gehören dem Spiel. Alternativen: Taste „⟳ Drehen“ und die Pfeiltasten.
- **Schaben:** Ab 2,2 rad/s fährt das Messer auf und ab und erzeugt Stücke proportional zum Tempo. Die Flugbahn wird so berechnet, dass jedes Stück im Fladen landet. 34 Stücke ergeben 100 %, ein Zähler „Portion“ zeigt den Stand.
- **Ende:** Salat (grün, Tomate, rote Zwiebel), eine Soßen-Zickzacklinie und die Karte „Sieht gut aus!“ mit Anrufen, Route und „Noch einen“. Auf dem Handy sitzt die Karte oben, damit man den vollen Fladen sieht.
- **Seitan-Schalter:** wechselt die Farbpalette des Spießes und der Stücke ins Goldbraune und setzt die Portion zurück.
- **Vorführung:** 1,1 s nach dem Laden bekommt der Spieß einmal von selbst Schwung, damit man sofort sieht, was passiert. Der Hinweis „← wisch zur Seite →“ verschwindet beim ersten Kontakt.
- Der Spieß zeichnet nur, solange er sichtbar ist (IntersectionObserver), `devicePixelRatio` höchstens 1,5.

### Bewegungssprache
- **Alles federt:** Überschriften, Karten, Buttons und Sticker kommen mit leichtem Überschwingen (`--spring`) und 1,5° Schräglage herein. Gedrückte Buttons sinken 3 px ein, wie eine echte Taste.
- **Wärme als roter Faden:** Heizstab, Glut, Funken und Live-Punkt. Die Flächen gehen vom dunklen Grill über das Teig-Beige und das Zettel-Weiß bis zur Glut-orangen Laden-Fläche.
- **Handschrift sagt, was zu tun ist** („wisch drüber!“, „probier's!“), Fettschrift sagt, was es gibt.
- **Cursor (nur Maus):** ein glühender Funke. Über einem Spielzeug wird er zum gelben Kreis mit dem Verb („← drehen →“, „fächeln“, „drücken“, „ziehen“).
- **Fürs zweite Hinsehen:** Der Teig hat ein Gesicht und verzieht beim Drücken den Mund. Das „Spieß.“ steht schief. Das Messer dreht im Leerlauf langsam und beim Schaben schnell.

### Handy-Regeln
- Reihenfolge im Hero: Titel, dann Spieß, dann Text und Buttons. Der Spieß ist im ersten Bildschirm zu sehen (Screenshot handy-1).
- Alle Spiele mit `touch-action: pan-y` oder `manipulation`. Nur die Sticker haben `touch-action: none`, und die sind klein. Jedes Spiel hat zusätzlich einen Knopf (Drehen, Fächeln, Tippen auf den Teig, „+“).
- Glut: Kohlen-Größe 26 statt 32 px, höchstens 120 Funken, auf dem Handy 6 statt 9 Stücke pro Spieß.
- Schaufenster: Auf dem Handy 1000 px hoch, die Sticker stehen versetzt untereinander statt übereinander.
- Tippflächen mindestens 44 px (Chips 44, Buttons 52, „+“ 52). Daumenleiste unten mit Anrufen als größter Fläche.
- Geprüft: `scrollWidth` = Viewport (390 und 1440), keine Konsolenfehler.

### Ruhige Variante (`prefers-reduced-motion`)
Keine Einblendungen, kein Laufband, keine Funken, kein Vorführ-Schubs. Der Spieß dreht sehr langsam, die Taste „Drehen“ legt pro Tipp sofort 8 Stücke in den Fladen (5× tippen = fertig). Ohne Schaben bleibt das Ergebnis gleich. Die Glut ist von Anfang an „heiß“ und die Grillkarte sichtbar. Screenshot: `handy-8-ruhig-reduced-motion.png`.

### Technik
- Eine Datei, keine Bibliothek (kein GSAP nötig), keine Cookies, keine externen Aufrufe. Schriften lokal (10 woff2, zusammen ca. 170 KB).
- Ohne JavaScript sind alle Texte, Preise und Links sichtbar (Startzustände nur mit Klasse `js`). Canvas-Inhalte sind `aria-hidden`, der Inhalt steht als HTML daneben.
- Für Screenshots und Tests gibt es Testhaken: `window.__spiess.fuellen()`, `window.__glut.heiss()`, `window.__teig.backen()`, `window.__zettel(name)`. **Vor dem Livegang entfernen.**

### Links (alle echt, aus 01-recherche)
- Anrufen: `tel:+493814582854` [PRÜFEN, Nummer aus Verzeichnissen]
- Route: `https://www.google.com/maps/search/?api=1&query=Diyar+Grill+House+Barnstorfer+Weg+29+18057+Rostock`
- Bestellen/Liefern: `https://www.ubereats.com/de/store/diyar-grill-house/cn9j3htlW52Bg8k6rMaF7g` [PRÜFEN, Lieferstatus schwankte]
- Facebook: `https://www.facebook.com/DiyarBistro/`
- Speisekarte: Anker `#karte`. **Kein Instagram-Link**, weil keiner gefunden wurde.

### Bildbedarf
Die Demo braucht keine Fotos, alles ist gezeichnet. Für die echte Seite:
1. Foto vom Holzkohlegrill mit Spießen (Abschnitt 2, hinter oder neben dem Kohlen-Canvas).
2. Foto vom Brot aus dem Ofen (Abschnitt 3, neben dem Teig).
3. Ladenfront nach dem Umbau (Abschnitt 6).
4. Optional: Screenshot des K.I.Z.-Posts, nur mit Freigabe.
Format WebP, höchstens 1600 px Breite, lazy laden.

### Prototyp und Screenshots
- Prototyp: `/home/user/timi/kunden/diyar-grill-house/material/prototyp-spielerisch/index.html`
- Screenshots: `/home/user/timi/kunden/diyar-grill-house/material/prototyp-spielerisch/screenshots/`
  - Desktop 1440: `desktop-1-hero-schaben.png`, `desktop-2-hero-fertig.png`, `desktop-3-glut-heiss.png`, `desktop-4-teig-gebacken.png`, `desktop-5-karte-zettel.png`, `desktop-6-schaufenster.png`, `desktop-7-laden.png`
  - Handy 390: `handy-1-…` bis `handy-7-…` (gleiche Namen), dazu `handy-8-ruhig-reduced-motion.png`

## Quellen
- `01-recherche.md` (alle Fakten, Preise, Links). Daraus übernommen: Adresse, Telefon, Umbau 2025, Holzkohlegrill, Brot und Soßen hausgemacht, 100–150 Döner/Tag, fast 20 Jahre, K.I.Z. „Geht hier essen!“ (laut Nordkurier), 4,6 bei 409 (Wanderlog), Öffnungszeiten 11–23 (Nordkurier).
- Preise: Uber Eats, Stand 12/2026 (Lieferpreise), auf der Seite so gekennzeichnet. Der Döner im Laden kostet laut Nordkurier 7 €, auch das steht als Hinweis auf der Seite.
- Schriften: Fontsource (npm) Bagel Fat One, Figtree, Caveat, alle SIL OFL 1.1.

## Unsicher / Platzhalter
- Farben, Schriften und Wortmarke sind **mein Vorschlag**, kein Kunden-CI. Die Plakette „Entwurf · Farben & Fotos folgen“ ist sichtbar.
- Öffnungszeiten 11–23 täglich nach Nordkurier, auf der Seite mit [bitte bestätigen]. Der Live-Status rechnet damit.
- Telefonnummer [PRÜFEN]. Uber-Eats-Preise können vom Ladenpreis abweichen.
- K.I.Z.-Sticker mit [Freigabe Inhaber]. **Monchi habe ich bewusst weggelassen**, wie in der Recherche empfohlen (nur sinngemäß belegt).
- „Seitan-Döner, oft empfohlen“ stützt sich auf zusammengefasstes Lob aus der Recherche (plantspack und Zusammenfassungen), nicht auf ein Zitat.
- Inhalt der Grillplatte [FEHLT], vollständige Karte [FEHLT], wörtliche Bewertungen [FEHLT], Impressum und Datenschutz [FEHLT].
- Die Website-Texte duzen („Dreh den Spieß“, „Stell dir was zusammen“). Das passt zum KTV-Imbiss, ist aber eine Entscheidung für den Inhaber. Der Zettel-Hinweis siezt schon. Bei Wunsch nach „Sie“ lassen sich die Überschriften auf neutrale Formen umstellen („Spieß drehen!“).

## Für Kollegen
- **Webentwicklung:** Der Prototyp ist die komplette Startseite und kann als Basis dienen. Die Signature steht im Script-Block `SIGNATURE`, die Ziel-Portion in `ZIEL=34`, die Öffnungszeiten im Objekt `ZEITEN`, die Gerichte im Array `G` (Abschnitt KARTE). Testhaken `window.__*` entfernen. Den Footer-Hinweis „Entwurf von Tim Martens“ vor dem Livegang anpassen.
- **Texte:** Muster der Überschriften: ein Verb im Imperativ und ein orange markiertes Wort („Dreh den *Spieß*.“, „Mach die *Glut* an.“, „Drück mal *rein*.“). Kommen echte Google-Bewertungen dazu, passen sie als weitere Sticker in die Scheibe.
- **SEO:** Das h1 ist echtes HTML (visuell versteckt), der sichtbare Titel ist Deko (`aria-hidden`). Name auf der Seite durchgehend „Diyar Grill House“, nie „Bistro“.
- **Vertrieb:** Beim Termin den Inhaber selbst am Handy den Spieß drehen lassen. Danach den Seitan-Schalter zeigen und zum Schluss den Zettel mit dem Anrufen-Button: „So kommen Bestellungen ohne Uber-Provision.“
