> Vom Chef gewählt am 2026-12-21 (Tim unterwegs, automatisch): Variante STREET („Plakat-Abriss“). Begründung: passt zum Kiez-Laden mit Musiker-Fans, klar unterscheidbar von To Steki in derselben Straße (dort dunkles Neon – Feuer wäre zu ähnlich), starke Wortmarke mit Spieß-I, Anrufen/Route/Bestellen sofort sichtbar. Seitan-Döner nur „fleischlos“, bis „vegan“ bestätigt ist. Anrede: Texter entscheidet einheitlich. Prototyp: material/prototyp-street/index.html

# Design „STREET“ – Diyar Grill House
Stand: 2026-12-21 · von: Webdesigner (Design-Wettbewerb, Richtung Street/Experimentell)

## Ergebnis

### Drei Ideen
| | Idee | Kurz |
|---|---|---|
| Sicher | **„Setlist“** | Ein Siebdruck-Tourplakat als Hero. Die Speisekarte steht als Konzert-Setlist darunter, Sticker kleben sich beim Hovern drauf. Sauber und schnell gebaut, aber im Kern nur ein schöner Look ohne eigenes Erlebnis. |
| **Mutig (gewählt)** | **„Plakat-Abriss“** | Der Bildschirm ist eine KTV-Plakatwand. Beim Scrollen wird das oberste Tourplakat entlang einer gezackten Risskante abgerissen, ein Fetzen bleibt an der Wand, und darunter klebt das nächste Plakat: Titel → Holzkohle → Line-up mit Preisen → „Geht hier essen!“ → Tourdaten mit Live-Status. Die Fetzen sammeln sich an den Rändern wie an einer echten Litfaßsäule. |
| Verrückt | **„Glut frisst Plakat“** | Der Cursor ist ein Stück Holzkohle. Wo er hinkommt, brennt das Plakat in einem Canvas mit Glutrand durch, und darunter erscheint die Karte. Das ist spektakulär, aber auf dem Handy kaum bedienbar (kein Hover), schwer auf Mittelklasse-Handys und schwer verständlich. |

**Warum „Plakat-Abriss“:** Das Besondere am Diyar ist nicht der Döner allein, sondern **der Kiez drumherum**: KTV, Musiker, die vor dem Laden posieren, ein Inhaber, der seit fast 20 Jahren dort steht. Die Plakatwand ist *das* Straßenbild der KTV, und Musiker kennt man von Tourplakaten. Das Abreißen kann man **körperlich fühlen**, es braucht kein Foto (es gibt noch keine) und funktioniert per Daumen genauso wie mit der Maus. Jedes Plakat erzählt einen belegten Fakt (Umbau 2025, Holzkohlegrill, Preise, K.I.Z.-Post), sodass der Effekt die Geschichte trägt und nicht nur Deko ist. Technisch läuft er nur über `transform`/`opacity` und statische `clip-path`, also flüssig auf dem Handy.

**Abgrenzung:** Bisherige Heros bei Tim (Pastow) waren „Die Linie wird still“ (Canvas-Wellen), „Kamerafahrt“ (Panorama) und „Frühstückstisch“ (Matter.js-Physik). Der Plakat-Abriss ist neu und kommt nicht aus dem Baukasten. Zu **To Steki** (griechisch, gleiche Straße): Das Diyar arbeitet ohne Ägäis-, Sonnen- oder Mittelmeerbezug, ohne Serifen und ohne Blau-Weiß-Idylle. Hier herrscht rohe Straße: Plakatpapier, Siebdruck-Versatz, Marker, Sticker, Riso-Blau und Glut-Orange auf Beton.

### Signature-Effekt „Plakat-Abriss“ (technisch)
- `section.wand` (Höhe 100svh + 4 × 95svh, Handy 4 × 72svh) mit `div.stage` `position:sticky`. Darin 5 `article.poster`, absolut übereinander (z-index 5 → 1).
- Das JS zerlegt jedes Plakat 1–4 in **4 Ebenen**: `.keep` (Klon, `aria-hidden` + `inert`, bleibt als Fetzen), `.fiber` (weiße Papierfaser an der Risskante), `.shade` (harter Versatzschatten) und `.rip` (das Original mit echtem HTML, das abfliegt).
- Die Risslinie ist ein gezacktes Polygon (Zufall mit festem Seed 29, damit sie immer gleich aussieht), mit gelegentlich tieferen Kerben. Am Desktop liegt alle 2,6 % ein Punkt, am Handy alle 4 %. Das `clip-path` bleibt statisch, animiert wird **nur `transform`** und beim Schatten `opacity`.
- Ablauf pro Plakat (Scroll-Abschnitt 0–1): 0–0,12 Ruhe · 0,12–0,30 **Anriss** (Plakat hebt sich um 5 %, zittert, Schatten erscheint) · 0,30–1 **Wegreißen** mit Ease-In (erst zäh, dann ratsch). Danach `visibility:hidden` + `inert`.
- Richtungen: Plakat 1 bleibt als Streifen rechts hängen und fliegt nach links weg · Plakat 2 lässt die Ecke unten links stehen und fliegt nach oben weg · Plakat 3 behält einen Streifen oben und fällt nach unten · Plakat 4 behält einen Streifen links und fliegt nach rechts weg. Die Konfiguration steht in `TEARS[]` im Script.
- Die letzten 10 % des Scrolls bleibt Plakat 5 (Tourdaten + Buttons) stehen, dann löst sich der Pin.
- Einladung: ein **Eselsohr** unten links auf Plakat 1 wippt, dazu der Aufkleber „Scroll = Plakat abreißen ↓“. Der Zähler „PLAKAT 1/5“ läuft mit.

### Design-Tokens (Vorschlag – keine Kundenfarben vorhanden)
| Token | Wert | Einsatz |
|---|---|---|
| `--papier` | `#EFE7D6` | Plakatpapier, Setlist |
| `--kreide` | `#F8F4EA` | Text auf dunkel, Zettel |
| `--tinte` | `#16130F` | Schrift, Kopf, Holzkohle-Plakat |
| `--beton` | `#2A2724` | Wand, Backstage |
| `--glut` | `#FF5B1F` | Hauptakzent, Buttons, Zitat-Plakat |
| `--glut-dunkel` | `#C8400E` | Stempel, Fleisch in der Illustration |
| `--riso` | `#2E3FD1` | Siebdruck-Zweitfarbe, Line-up-Plakat, Button-Schatten |
| `--gelb` | `#FFD93B` | Sticker, Absperrband, Platzhalter-Markierung |

- **Schriften (lokal in `fonts/`, OFL):** *Archivo* Variable (Breite 62–125 %, Stärke 100–900) für alles Große, **gestaucht auf 62 % / 900** wie Plakat-Grotesk, Fließtext auf 100 %. *Space Mono* für Etiketten, Preise und Quellen. *Permanent Marker* nur für das Zitat und „kleb was dran!“. Latin-Ext ist mit eingebunden (Ş, İ, Ç für Kuzu Şiş, Ekmek İçi).
- **Größen:** Riesentitel per JS auf Plakatbreite gesetzt (max. 36 % der Plakathöhe, Handy 30 %), Abschnittstitel `clamp(76px, 15vw, 240px)`, Fließtext 17 px.
- **Druck-Sprache:** Siebdruck-Versatz als `text-shadow` (0,02–0,03 em in Glut oder Riso), Raster-Punkte (`radial-gradient`, 9–11 px), Papierkorn (SVG-feTurbulence als Data-URI, `multiply`), harte Versatzschatten statt Weichzeichner.
- **Wortmarke (VORSCHLAG, als solcher auf der Seite gekennzeichnet):** „DIYAR“ in Archivo 62 %/900. Das **I ist ein Grillspieß** in Glut-Orange mit Ring oben, drei Fleischstücken und Spitze. Das funktioniert von 28 px (Kopf) bis zur Footer-Breite. Gebaut als CSS (`.wm .spiess`), der Screenreader liest „Diyar“.

### Abschnitte
| # | Abschnitt | Inhalt (nur Belegtes) | Effekt |
|---|---|---|---|
| 0 | Kopfleiste (fix) | Wortmarke, **Live-Status-Pille** („Jetzt offen · bis 23 Uhr“), Setlist/Tourdaten/Backstage, Button „Anrufen“ | Status jede Minute neu (Europe/Berlin) |
| 1 | Plakat 1 – Titel | H1 „Diyar Grill House – Döner & Holzkohlegrill in der KTV – Barnstorfer Weg 29, Rostock“. Gelber Sticker „Seit fast 20 Jahren derselbe Chef – laut Nordkurier“, Angebotsleiste | Raster-Glut, Siebdruck-Versatz, Eselsohr |
| 2 | Plakat 2 – „Holzkohle.“ | Umbau 2025 vom Döner-Bistro zum Grillhaus, Lammspieße, Soßen + Brot selbst gemacht (Quelle Nordkurier) | SVG-Grill: Glut flackert, Funken steigen (nur solange sichtbar) |
| 3 | Plakat 3 – Line-up | Headliner Döner Kebab 8,00 €, Support: alle 9 Uber-Eats-Preise; „Lieferpreise Uber Eats, Stand 12/2026 · im Laden laut Nordkurier 7 €“ | Festival-Typo-Hierarchie |
| 4 | Plakat 4 – Zitat | „Die Berliner Band K.I.Z. hat auf Instagram ein Foto vor dem Laden gepostet. Die Bildunterschrift: **Geht hier essen!** – K.I.Z. auf Instagram, laut Nordkurier ↗“ | Marker-Schrift, Klebeband |
| 5 | Plakat 5 – Tourdaten | „Jeden Tag live.“, Adresse, **Status-Stempel** („Jetzt offen – noch 4 Std. 20 Min.“), Buttons Anrufen / Route / Bestellen, Hinweis auf widersprüchliche Zeiten | Riesen-„29“ als Raster-Outline |
| – | Absperrband | Döner · Holzkohle · KTV · Barnstorfer Weg 29 · Brot hausgemacht … | läuft mit der Scrollrichtung |
| 6 | Setlist (Speisekarte) | 9 Gerichte mit Preis + Quelle, Seitan-Döner mit Tag VEGAN, Zettel „Auch auf der Karte“ (Pide, Burger, Suppen, Ayran, 2 Tagesgerichte) + `[FEHLT]` | Titel „klebt sich an“ (Clip-Wipe), Zeilen-Hover invertiert + schief |
| 7 | Tourdaten (Öffnungszeiten) | Mo–So 11–23 (Nordkurier) als Tourdaten-Liste, **heute orange markiert**, Adresse, Route, Telefon, Hinweis Uber Eats 11:30–21:30 | Paste-Reveal |
| 8 | Kritiken | Siegel 4,6 / 409 (Google-Daten via Wanderlog) und 4,5 / 110+ (Uber Eats), Presse-Ausschnitt Nordkurier mit Link, 3 Platzhalter für wörtliche Google-Bewertungen | Siegel mit Riso-Schatten, Klebeband |
| 9 | Backstage (Kontakt) | Karten: Anrufen & abholen, Adresse/Route, Uber Eats, Facebook (Instagram `[FEHLT]`) | **Stickerwand:** Antippen klebt einen Sticker (KTV, Holzkohle, Hausgemacht, Seitan-Döner …), max. 40 |
| 10 | Footer | Wortmarke über die volle Breite, Vorschlag-Hinweis, Impressum/Datenschutz `[Platzhalter]` | – |
| – | Handy-Aktionsleiste (fix unten) | **Anrufen & abholen** (Glut) · Route · Bestellen (Uber Eats) | Daumenzone, 52 px hoch |

### Links (alle echt)
- Anrufen: `tel:+493814582854` – Nummer aus Verzeichnissen **[PRÜFEN]**
- Route: `https://www.google.com/maps/search/?api=1&query=Diyar+Grill+House+Barnstorfer+Weg+29+18057+Rostock`
- Bestellen/Karte: `https://www.ubereats.com/de/store/diyar-grill-house/cn9j3htlW52Bg8k6rMaF7g` **[PRÜFEN: Lieferung war zeitweise „unavailable“]**
- Facebook: `https://www.facebook.com/DiyarBistro/`
- Presse: Nordkurier-Artikel (Link aus 01-recherche)
- Speisekarte: Anker `#setlist` + Uber-Eats-Link

### Bewegungssprache: „kleben · reißen · stempeln“
- **Reißen:** nur der Signature-Effekt, nirgends sonst.
- **Kleben:** Abschnittstitel erscheinen wie frisch angeklebt (`clip-path` wischt von oben nach unten auf, dazu kurz −2° und ein Nachfedern). Sticker landen mit „Slap“ (Größe 1,9 → 1, Federkurve).
- **Stempeln:** Live-Status als schräger Stempel mit `multiply`.
- **Siebdruck-Register:** Buttons haben einen Riso-Schatten, der bei Hover auf null springt (Druck „passt“).
- **Cursor (nur Maus):** Glutpunkt mit Etikett, das je nach Ort wechselt: „Scroll = abreißen“, „Lecker“, „Kleben“, „Los“.
- **Details für den zweiten Blick:** das I als Spieß, die Fetzen alter Plakate bleiben die ganze Zeit am Rand hängen, die weiße Papierfaser an jeder Risskante, „SIEBDRUCK 2/5“ als Auflagennummer, die Hausnummer 29 als Riesenraster, das Absperrband dreht mit der Scrollrichtung.

### Handy-Regeln (390 px)
- Gleicher Abriss, kürzerer Weg (72svh pro Plakat), gröbere Risskante (weniger Polygonpunkte). Zähler oben rechts, Auflagennummern aus.
- Aktionsleiste fest unten, alle Plakate halten unten Abstand zur Leiste.
- Grill-Illustration läuft im Fluss statt absolut, das Line-up bricht zwischen den Acts um.
- Kein Cursor, keine Hover-Effekte. Glut und Funken pausieren außerhalb des Bildes.
- Geprüft: `scrollWidth` = 390 (Handy) bzw. 1440 (Desktop), keine Überbreite.

### Reduzierte Bewegung / ohne JS
Kein Pin und kein Abriss. Die 5 Plakate stehen untereinander als Plakatwand, jedes mit statisch gerissener Unterkante. Kein Eselsohr, keine Reveals, kein Laufband-Tempo, Glut steht still. Der Inhalt ist identisch, Sticker kann man weiter antippen (ohne Animation). Screenshots: `screenshot-handy-ruhig-reduced-motion*.png`.

### Bildbedarf (später gegen Illustration tauschen)
1. Holzkohlegrill mit Lammspießen in Aktion (Querformat) → Plakat 2, ersetzt die SVG-Illustration
2. Döner im Schnitt / Seitan-Döner (Hochformat) → Setlist-Zettel
3. Laden von außen nach dem Umbau → optional als „Fotoplakat“ zwischen Plakat 1 und 2
4. Team am Grill (nur mit Einverständnis) → Backstage
5. Optional: Screenshot des K.I.Z.-Posts **nur mit Erlaubnis von Inhaber und Band** → sonst bleibt Plakat 4 reine Typo
Fotos im Siebdruck-Look (Duotone Tinte/Glut per CSS `mix-blend-mode` oder vorab bearbeitet), WebP, max. 1600 px breit, `loading="lazy"` außer Plakat 1.

### Prototyp und Screenshots
- Prototyp: `kunden/diyar-grill-house/material/prototyp-street/index.html` (eine Datei, keine Bibliotheken, kein CDN, Schriften in `fonts/`). Test-Parameter `?zeit=09:30` für den Live-Status.
- Desktop 1440 × 900: `screenshot-desktop-1-plakat-titel.png`, `-2-abriss-titel.png`, `-3-holzkohle.png`, `-4-abriss-holzkohle.png`, `-5-lineup.png`, `-6-zitat.png`, `-7-anriss-zitat.png`, `-8-tourplakat.png`, `-z-setlist.png`, `-z-tourdaten.png`, `-z-stimmen.png`, `-z-backstage.png`, `-z-footer.png`
- Handy 390 × 844: gleiche Namen mit `screenshot-handy-…`, dazu `screenshot-handy-ruhig-reduced-motion.png` und `-2.png`

## Quellen
- Alle Fakten, Preise und Links: `01-recherche.md` (Nordkurier, Uber Eats Stand 12/2026, Wanderlog/Google-Daten, Facebook).
- Schriften: Archivo, Space Mono, Permanent Marker (SIL Open Font License, über npm/@fontsource, lokal eingebunden).

## Unsicher / Platzhalter
- Öffnungszeiten: Der Live-Status rechnet mit **11–23 Uhr (Nordkurier)**. Auf der Seite steht der Hinweis „[bitte bestätigen]“, weil andere Portale 11–22 Uhr nennen.
- Telefonnummer und Uber-Eats-Bestellung **[PRÜFEN]**.
- Preise sind Uber-Eats-Lieferpreise. Ladenpreise und vollständige Karte `[FEHLT]`.
- Wörtliche Google-Bewertungen `[FEHLT]` (3 gestrichelte Platzhalter).
- **Monchi bewusst weggelassen**, weil die Recherche nur eine sinngemäße Aussage hat und erst der Inhaber gefragt werden soll. Nach Freigabe passt ein Satz auf Plakat 4 („Zu den Stammgästen zählt laut Nordkurier …“).
- K.I.Z.: Auf der Seite steht nur „Geht hier essen!“ mit Zuschreibung „laut Nordkurier“. Kein Bandlogo, kein Foto. Einverständnis des Inhabers einholen (steht schon in `brauche-vom-kunden.md`).
- „Seit fast 20 Jahren derselbe Chef“ beruht auf dem Nordkurier („betreibt den Laden seit fast 20 Jahren“), keine Jahreszahl.
- Wortmarke, Farben und Illustrationen sind ein Vorschlag, auf der Seite gekennzeichnet. Logo des Kunden `[FEHLT]`.
- Impressum/Datenschutz nur als Platzhalter.

## Für Kollegen
- **Webentwickler:** Den Prototyp direkt als Basis nehmen. Signature-Logik steht im Script-Block `SIGNATURE „PLAKAT-ABRISS“` (`TEARS[]` = Risslinie, Fetzen, Flugrichtung). Die H1 steht im echten `.rip` von Plakat 1, die Klone sind `aria-hidden` + `inert`. Wenn Fotos kommen: in `.sheet` als `<img>` einsetzen, sie werden automatisch mitgerissen. Für Netlify reicht der Ordner `material/prototyp-street/` so, wie er ist.
- **Texter:** Die Plakat-Überschriften („Holzkohle.“, „Jeden Tag live.“, „Setlist“, „Tourdaten“, „Backstage“) tragen das Konzept, bitte die Konzert-Metapher behalten. Keine neuen Promi-Aussagen ohne Quelle.
- **Vertrieb:** Beim Termin am Handy des Inhabers Plakat für Plakat abreißen lassen. Danach die Frage: „Haben Sie Fotos vom Grill?“ Damit sind die Platzhalter direkt Thema.
- **Chef:** Gegenüber To Steki (gleiche Straße) ist das Design klar abgegrenzt. Wer beide an einem Termin zeigt, hat zwei völlig verschiedene Welten.
