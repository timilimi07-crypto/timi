> **Chef, 27.12.2026: Tim hat diesen Entwurf gewählt („Ein Licht“).** Basis: material/prototyp-kino/.
> Beim Bau: echte Unterseiten /speisekarte/, /georgische-kueche/, /kontakt/, /impressum/, /datenschutz/ und 404. Links im Menü führen auf diese Seiten. Keine Lieferpreise. „Film überspringen“ bleibt. Weitere Gerichte und Weine nur aus 01-recherche.md.

# 03 – Design „KINO“: Ein Licht
Stand: 27.12.2026 · von: Webdesigner (Design-Wettbewerb, Richtung KINO)

## Ergebnis

### Die Idee in einem Satz
Die Startseite ist ein Scherenschnitt-Film aus rotem Papier: Beim Scrollen öffnet sich das fehlende Viertel im Logo-Sechseck, die Kamera fliegt hindurch, und **ein einziges Licht** führt durch die Geschichte. Es ist erst die Sonne über dem Kaukasus, dann das Eigelb im Brot, dann der Wein im Qvevri und zuletzt die Kerze auf dem Tisch am Hafen, an dem ein Platz frei ist.

### Drei Ideen
1. **Sicher, „Die Tafel füllt sich“:** Ein Tisch von oben, beim Scrollen kommen Gerichte dazu. Das passt zur Supra, ist aber der Mokka-Entwurf „Die Tafel wächst“ und deshalb raus.
2. **Mutig, „Ein Licht“ (gewählt):** Kamerafahrt in die Tiefe durch hinterleuchtete Papierschichten. Die Szenen wechseln ohne Schnitt, weil das Licht immer stehen bleibt und nur seine Bedeutung ändert.
3. **Verrückt, „Der Tamada spricht“:** Die Seite läuft als Trinkspruch-Ritual, jede Runde wird angestoßen und erst dann geht es weiter. Eigen, aber langsam, alkohollastig und auf dem Handy ein Hindernis vor der Reservierung.

**Warum Nr. 2:** Der Film erklärt in fünf Bildern Berge, Brot, Wein und Tafel, also genau das, was in Rostock kaum jemand kennt. Er endet bei „Tisch reservieren“, braucht kein Foto und leitet alles aus dem Logo ab: das Rot, das Sechseck und das offene Viertel. Die Deutung „offenes Viertel = Tür und freier Platz“ ist **unsere Inszenierung**, keine Aussage des Hauses.

**Abgrenzung:** Pastow fuhr seitlich durch ein Panorama im Tagesverlauf. Hier geht die Fahrt nach vorn, durch Löcher im Papier, ohne Tageszeit. Kein Plakat-Riss, keine gezeichnete Linie, keine Physik, kein Schnitt-Effekt.

### Signature-Effekt: so funktioniert er
- WebGL2 ohne Bibliothek (`assets/film.js`). 20 Papierschichten liegen als Distanzfelder vor, zusammen rund 200 KB. Kanten bleiben beim Vergrößern glatt.
- Jede Schicht hat eine Tiefe. Schichten vorn sind dunkel, hinten leuchtend rot. Der Shader rechnet weiche Schatten, helle Schnittkanten und durchscheinendes Papier.
- Lichtstrahlen: Eine kleine Maske zeigt, wo Licht durchkommt. Sie wird vom Licht aus radial verwischt. Dadurch werfen Logo, Berge und Tisch echte Strahlen.
- Fahrt: Je Szene kurzes Verweilen mit leichtem Schub, dann Flug ins Licht. Rückwärts scrollen läuft sauber zurück.
- Ende „Saallicht“: Die Kerze wird größer, bis der Bildschirm Leinenweiß ist. Daraus wird ohne Kante der nächste Abschnitt.
- Der zweite Blick: Masten hinter dem Fenster (Stadthafen), Chinkali und Brot auf dem Tisch, Staub im Lichtkegel, ein kleines Licht als Fortschrittsanzeige.

| Scroll | Bild | Licht ist | Überschrift |
|---|---|---|---|
| 0 | Logo als Ausschnitt im Papier, Strahlen | Logo-Rot | Georgisch essen am Stadthafen (h1 im offenen Viertel) |
| 1 | Bergketten, Wehrtürme, Tannen | Sonne | Es beginnt im Kaukasus · კავკასია |
| 2 | Adjaruli-Schiffchen, Teller, Ähren | Eigelb | Die Sonne liegt im Brot · ხაჭაპური |
| 3 | Qvevri im Erdschnitt, Reben | Wein | Der Wein gärt unter der Erde · ქვევრი |
| 4 | Tafel, Kronleuchter, Fenster zum Hafen | Kerze | Ein Platz ist noch frei · სუფრა |

### Design-Tokens
| Name | Wert | Einsatz |
|---|---|---|
| Logo-Rot | `#FD0202` | Logo, Licht, große Flächen ohne Text |
| Text-Rot | `#C40009` | Überschriften auf Leinen, Chinkali-Fläche, Reservieren-Knopf |
| Samt | `#30040B` | Kopfzeile, Reservierung |
| Nacht | `#1E0208` | Film, Fuß |
| Wein | `#5E0710` | Felder, mittlere Papierschicht |
| Leinen | `#FAF1EE` | helle Abschnitte, Text auf Dunkel |
| Kerze | `#FFD27A` | aktive Zustände, georgische Wörter |

- **Display:** Noto Serif Display, schmal (62,5 %), Gewicht 560–600. Hoher Kontrast, festlich.
- **Text:** Noto Sans, 17 px, Zeilenhöhe 1,6.
- **Georgisch:** Noto Serif Georgian. Alle 33 Buchstaben sind in der lokalen Datei. Immer mit `lang="ka"`.
- Größen: h1 bis 176 px (Handy 11,1vw), h2 48–138 px, Film-h2 42–90 px.
- **Form:** Sechseck. Knöpfe mit spitzen Enden, Personenwahl als Waben, Gerichtefenster als Wabe. Keine runden Ecken, keine Kartenraster.

### Abschnitte
| # | Abschnitt | Effekt |
|---|---|---|
| 1 | Film (760vh, Handy 620vh), „Film überspringen“ immer sichtbar | Signature |
| 2 | „Was in die Mitte kommt“: fünf Gerichte ohne Preis, Link zur Karte | Wabenfenster bleibt stehen, Teller dreht sich beim Weiterscrollen oder Überfahren herein |
| 3 | „So isst man Chinkali“ | Knopf in vier Zuständen: anheben, anbeißen, Knoten ablegen, noch einen. Die Knoten zählen auf dem Teller mit |
| 4 | „Ihr Platz am Tisch“ | Personen, Tag, Uhrzeit werden zu einem Satz und einer fertigen E-Mail. Live-Status, Zeiten, Route, Anruf |
| 5 | Fuß | ruhig |

### Bewegungssprache
Alles kommt **aus der Tiefe oder aus dem Licht**. Nach dem Film bewegt sich nur, was der Gast auslöst. Kein allgemeines Einblenden von unten. Kurve `cubic-bezier(.2,.85,.2,1)`, 0,35 bis 0,75 s. Maus verschiebt die Papierschichten leicht gegeneinander.

### Unterseiten (als Gerüst schon im Prototyp)
Das Menü verlinkt auf echte Seiten, nicht auf Scrollmarken. Jede Seite beginnt mit **einem stehenden, lebenden Bild** aus dem Film (74 % Höhe, `data-szene`):
```
/speisekarte/       Bild 2 Brot    Kategorien, Gerichte, vegan-Hinweis, Weine; Preise/Allergene erst mit echter Karte
/georgische-kueche/ Bild 1 Berge   Kchatschapuri, Chinkali, Qvevri, Supra; hier die Wabe mit Illustrationen ausbauen
/kontakt/           Bild 4 Tafel   Reservierung, Zeiten, Route, Rechtliches (später eigene Seiten)
```
Im Prototyp enden Links auf `/index.html`, damit sie per Doppelklick laufen. Live auf `/speisekarte/` usw. umstellen.

### Handy-Regeln
- Bild oben, Text unten auf Dunkel. Logo vollständig, h1 im offenen Viertel.
- Leiste unten: Anrufen, Tisch reservieren, Route (58 px hoch).
- Pixelverhältnis höchstens 1,6. Ist ein Gerät zu langsam, senkt der Film seine Auflösung selbst. Außerhalb des Films wird nicht gerechnet.
- Randmotive rücken im Hochformat zur Mitte (`zug`), damit nichts Wichtiges abgeschnitten ist.
- `prefers-reduced-motion`: fünf Standbilder untereinander mit demselben Text. Ohne WebGL: Logo auf dunklem Verlauf, Texte und Knöpfe bleiben.

### Prototyp und Screenshots
- `material/prototyp-kino/index.html`, läuft per Doppelklick und auf jedem Webserver, keine externen Anfragen. Unterseiten in `speisekarte/`, `georgische-kueche/`, `kontakt/`.
- `material/prototyp-kino/screenshots/`: je `desktop-1440-…` und `handy-390-…` von `1-hero` bis `10-reservieren`, Mitte des Effekts ist `4-effekt-mitte-brot`.
- `…-ganze-seite-ruhige-variante.jpg` zeigt die ganze Seite. Aufgenommen in der ruhigen Variante, weil ein stehender Scroll-Film im Vollbild-Screenshot leer wäre.
- `material/prototyp-kino/quellen/`: Skripte für Papierschichten, Illustrationen und HTML.
- Geprüft im Browser: kein Querscrollen bei 320, 390, 768, 1440 und 1920 px, keine JS-Fehler, Tippflächen auf der Startseite mindestens 44 px.

### Bildbedarf
Der Film braucht keine Fotos. Für den Livegang: 5 Gerichte von oben (ersetzen die Teller in der Wabe), 2–3 Bilder vom Gastraum (Kronleuchter, Samt) für `/kontakt/` oder einen eigenen Abschnitt, Logo als Vektor.

## Quellen
`00-briefing.md`, `01-recherche.md`, `material/logo-kogan-website.png`; Skills `tims-effekte`, `tims-webseiten-stil`, `frontend-design`; Entwürfe unter `kunden/*/03-design*.md`. Schriften: Noto über Fontsource (SIL OFL, Lizenz liegt bei). Alle Bilder selbst gezeichnet.

## Unsicher / Platzhalter
- Öffnungszeiten nach der Empfehlung der Recherche (Mo–Do 17–22, Fr 17–24, Sa 14–24, So 14–22), Telefon und E-Mail aus dem Impressum-Auszug: vom Inhaber bestätigen lassen.
- Gerichte und Weine stammen aus Suchauszügen. Preise fehlen absichtlich, weil es vermutlich Lieferpreise sind.
- Das WIRO-Zitat ist nicht verwendet, weil der Wortlaut ungeprüft ist. Nach Freigabe passt es in Szene 4.
- Der Uhrzeit-Wähler endet 90 Minuten vor Schluss. Das ist eine Annahme.
- Die Türme in Szene 1 sind frei nach kaukasischen Wehrtürmen gezeichnet, Reben, Fenster und Kronleuchter ebenso. Sie bilden nicht das Lokal ab.
- Impressum und Datenschutz: [FEHLT].
- Flüssigkeit nur in einem Browser ohne Grafikkarte geprüft. **Vor dem Pitch auf einem echten Mittelklasse-Handy testen.**

## Für Kollegen
- **Webentwickler:** Prototyp direkt weiterverwenden. Szenen, Farben und Tiefen stehen oben in `film.js` (`SZENEN`), der Bildausschnitt in `rahmen()` in `site.js`. `window.__sofort` und `window.__bereit` sind nur Testhaken. Prüfen: iPhone-Safari, Adressleiste beim Scrollen, Akku.
- **Texter:** Georgische Wörter bitte nicht ohne Gegenprüfung ergänzen. Kein „bestes“, kein „einziges“, Vitali Kogan nicht als Georgier bezeichnen.
- **SEO:** h1 ist echtes HTML, sichtbar ab Sekunde 1. „Rostock“ steht im Satz darunter und im Seitentitel.
- **Vertrieb:** Satz für den Pitch: „In Ihrem Logo ist ein Viertel offen. Wir haben daraus die Tür zu Ihrem Restaurant gemacht.“
- **Chef:** Ist der Film zu lang, zuerst Szene 1 streichen. Die Brücke Brot, Wein, Tisch bleibt dann erhalten.
