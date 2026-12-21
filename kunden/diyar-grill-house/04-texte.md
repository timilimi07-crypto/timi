# Texte – Diyar Grill House (One-Page, Design STREET „Plakat-Abriss“)
Stand: 2026-12-21 · von: Texter

Grundlage: `01-recherche.md` (Fakten, Preise, Links), `03-design.md` (gewählt: STREET), Prototyp `material/prototyp-street/index.html` (Abschnitte, IDs, Klassen). `04-seo.md` gab es beim Schreiben noch nicht → Title, Meta und H1 sind mit **[SEO-ABGLEICH]** markiert.

**Lesehilfe:** Gegliedert in der Reihenfolge des Prototyps. In Klammern steht der Selektor im HTML, damit der Webentwickler direkt tauschen kann. `[FEHLT: …]` = Material vom Kunden nötig · `[PRÜFEN: …]` = steht so in Quellen, muss der Inhaber bestätigen · **(neu)** = Text weicht vom Prototyp ab.

---

## Ergebnis

### Anrede: durchgehend **Du** (Laden spricht als **„wir“**)

**Begründung:** Der Laden ist ein Kiez-Grillhaus in der KTV, das Publikum laut Recherche: Studierende, Anwohner, Szene- und Musikpublikum. Der einzige belegte Satz von außen, „Geht hier essen!“, ist selbst geduzt (bzw. geihrzt). Der Prototyp duzt schon („sie gehört dir“). „Sie“ würde auf einer Plakatwand steif wirken. Ihr-Form (Plural) nur im K.I.Z.-Zitat, weil es wörtlich ist.
**Regel für alle Texte:** „du/dir/dein“ klein, „wir“ = Diyar-Team. Keine Sie-Form, auch nicht in Mikrotexten. Ausnahme: Impressum und Datenschutz sind neutral formuliert (keine Anrede).
**Vorbehalt:** Die Freigabe „Duzen ok?“ steht schon in `brauche-vom-kunden.md` (von Webdesign „spielerisch“). Sagt der Inhaber nein, sind nur rund 15 Stellen zu tauschen (alle mit „du/dir/dein“).

### Grundsätze für den Ton
- Kurz, selbstbewusst, warm. Wie Bahri Oktan am Tresen an einem guten Tag, nicht wie eine Agentur.
- Konzert-Metapher bleibt (Setlist, Tourdaten, Backstage, Headliner), aber immer mit klarer Unterzeile, damit niemand rätselt.
- Nur belegte Fakten. Steigerungen wie „bester“, „frischester“, „legendär“ kommen nicht vor.
- Seitan-Döner heißt überall **fleischlos**, nie „vegan“ (bis der Inhaber Soßen und Brot bestätigt).
- K.I.Z. nur mit „Geht hier essen!“ und Zuschreibung „auf Instagram, laut Nordkurier“. Monchi kommt nicht vor.

---

## 0 · Seitenkopf / `<head>`

| Feld | Text | Zeichen |
|---|---|---|
| `<title>` **[SEO-ABGLEICH]** | Diyar Grill House · Döner & Holzkohlegrill, KTV Rostock | 55 |
| Meta-Beschreibung **[SEO-ABGLEICH]** | Döner, Lammspieße vom Holzkohlegrill und fleischloser Seitan-Döner im Barnstorfer Weg 29, Rostock-KTV. Anrufen, Route planen oder liefern lassen. | 145 |
| `og:title` | Diyar Grill House – Döner & Holzkohlegrill in der KTV | – |
| `og:description` | Barnstorfer Weg 29, Rostock. Döner, Lammspieße vom Holzkohlegrill, Brot und Soßen selbst gemacht. | – |
| `lang` | de | – |

Hinweis: Der Prototyp-Title hat 61 Zeichen (eins zu viel) und die Meta nennt „Pide, Lahmacun“, aber nicht „fleischlos“ → **(neu)** ersetzen.

**Sprunglink** (`a.sr`): Zur Speisekarte springen

---

## 0 · Kopfleiste (`header.kopf`, fix)

| Feld | Text |
|---|---|
| Wortmarke `aria-label` | Diyar Grill House – zurück nach oben |
| Unterzeile Wortmarke (`small`) | Grill House / KTV Rostock |
| Nav 1 → `#setlist` | Speisekarte **(neu)** – *Alternative, falls die Metapher bleiben soll:* „Setlist“ mit `title="Speisekarte"` |
| Nav 2 → `#tourdaten` | Öffnungszeiten **(neu)** – *Alternative:* „Tourdaten“ |
| Nav 3 → `#backstage` | Kontakt **(neu)** – *Alternative:* „Backstage“ |
| Button (Desktop) | Jetzt anrufen |
| `nav aria-label` | Hauptnavigation |

**Begründung (neu):** In der Navigation sucht man in zwei Sekunden „Speisekarte“ und „Öffnungszeiten“. Die Plakatsprache steht groß in den Abschnittstiteln, dort darf sie spielen. Wenn der Chef die Metapher auch im Menü will: Alternative nehmen, Inhalt bleibt gleich.

### Live-Status-Pille (`[data-status-kurz]`)
Rechnet mit 11–23 Uhr (Nordkurier) **[PRÜFEN: Öffnungszeiten]**.

| Zustand | Text |
|---|---|
| ohne JS / Startwert | Öffnungszeiten |
| offen | Jetzt offen · bis 23 Uhr |
| vor 11 Uhr | Noch zu · ab 11 Uhr am Grill |
| nach 23 Uhr | Feierabend · morgen ab 11 |

---

## 1 · Plakat 1 – Titel (`article.poster.p1`, Teil von `section#start.wand`)

| Feld | Text |
|---|---|
| `section aria-label` | Plakatwand |
| Kicker links | Kiez-Tour · täglich **[PRÜFEN: wirklich 7 Tage?]** |
| Kicker rechts | KTV · Rostock |
| H1 groß (Wortmarke, Screenreader) | Diyar |
| H1 Zeile 2 (`.gh`) | Grill House |
| H1 Zeile 3 (`.unter`) **[SEO-ABGLEICH]** = **Hero-Satz** | Döner und Lammspieße vom Holzkohlegrill, Barnstorfer Weg 29 in der KTV – seit fast 20 Jahren derselbe Chef. **(neu)** |
| Aufkleber (gelb) | Seit fast 20 Jahren derselbe Chef / klein: laut Nordkurier |
| Angebotsleiste (`.fuss`) | Döner · Seitan-Döner · Lammspieße · Pide · Lahmacun · Ayran |
| Auflagennummer | SIEBDRUCK 1/5 |
| Reißhinweis (Sticker) | Scroll = Plakat abreißen ↓ |
| Zähler (`.zaehler`) | PLAKAT 1/5 |

**Hinweis zum Hero-Satz:** was (Döner, Lammspieße vom Holzkohlegrill), woher (Barnstorfer Weg 29, KTV), seit wann (seit fast 20 Jahren, Nordkurier). Keine Jahreszahl, weil keine belegt ist. Falls der Satz für die H1 zu lang wirkt, Kurzform: „Döner & Holzkohlegrill in der KTV – Barnstorfer Weg 29, Rostock.“ (= Prototyp) und das „seit fast 20 Jahren“ bleibt im Aufkleber.

**Alt-/Bildtext:** keiner (reine Typo). Optionales Fotoplakat „Laden von außen“: *Alt:* „Ladenfront des Diyar Grill House im Barnstorfer Weg 29 in Rostock“ `[FEHLT: Foto]`.

---

## 2 · Plakat 2 – Holzkohle (`article.poster.p2`)

| Feld | Text |
|---|---|
| Kicker links | Seit dem Umbau 2025 |
| Kicker rechts | Live am Grill |
| H2 | Holz**kohle.** |
| Text (`p.text`) | 2025 haben wir umgebaut: Aus dem Döner-Bistro wurde ein Grillhaus. Jetzt liegen Lammspieße über echter Holzkohle. Soßen und Döner-Brot machen wir selbst. **(neu)** |
| Quelle (`.quelle`) | Quelle: Nordkurier |
| Auflagennummer | SIEBDRUCK 2/5 |

**Alt-Texte:**
- SVG-Illustration (jetzt): `aria-label="Illustration: Spieße über glühender Holzkohle"` (bleibt). Der Text im SVG „ILLUSTRATION · PLATZHALTER FÜR EIGENES GRILL-FOTO“ bleibt bis zum Foto.
- Foto (später): „Lammspieße auf dem Holzkohlegrill im Diyar Grill House, Rostock“ `[FEHLT: Grill-Foto]`

---

## 3 · Plakat 3 – Line-up / Preise (`article.poster.p3`)

| Feld | Text |
|---|---|
| Präsentiert-Zeile (`.praes`) | Diyar Grill House präsentiert · Barnstorfer Weg 29 |
| Headliner (H2) | Döner Kebab |
| Headliner-Unterzeile | Headliner · 8,00 € |
| Reihe 1 | Käsedöner 8,50 ✶ Döner XXL 9,50 ✶ Seitan-Döner 8,00 |
| Reihe 2 | Lahmacun 6,00 ✶ Ekmek İçi Köfte 10,00 ✶ Kuzu Şiş Dürüm 14,00 |
| Reihe 3 | Scharfer Lammhackspieß 19,00 ✶ Grillplatte für 2 46,00 |
| **Preis-Hinweis (`p.quelle`)** | Lieferpreise bei Uber Eats, Stand 12/2026. Im Laden war's günstiger: Döner laut Nordkurier 7 €. `[FEHLT: aktuelle Ladenpreise]` **(neu)** |
| Auflagennummer | SIEBDRUCK 3/5 |

Alle Preise: Uber Eats (Suchauszug, Stand 12/2026) bzw. Nordkurier – siehe `01-recherche.md`, Abschnitt 2. Keine weiteren Preise ergänzen.

---

## 4 · Plakat 4 – Zitat (`article.poster.p4`)

| Feld | Text |
|---|---|
| Vorzeile (`p.vor`) | Die Berliner Band K.I.Z. hat auf Instagram ein Foto vor unserem Laden gepostet. Darunter stand: **(neu: „unserem“ statt „dem“)** |
| Zitat (`blockquote`) | Geht hier essen! |
| Zuschreibung (`p.wer`) | — K.I.Z. auf Instagram, laut Nordkurier ↗ (Link: Nordkurier-Artikel) |
| Link-`aria-label` | Artikel im Nordkurier lesen (öffnet neues Fenster) |
| Auflagennummer | SIEBDRUCK 4/5 |

**Nicht verwenden:** „bester Döner der Stadt/Rostocks“ (Nordkurier-Überschrift, kein K.I.Z.-Zitat), Monchi, Bandlogo, Foto des Posts. Alles erst nach Freigabe durch Inhaber (und bei Foto: Band) – steht in `brauche-vom-kunden.md`.
**Alt (nur falls später Screenshot freigegeben):** „Instagram-Post von K.I.Z. vor dem Diyar Grill House mit der Bildunterschrift ‚Geht hier essen!‘“ `[FEHLT: Freigabe]`

---

## 5 · Plakat 5 – Tourdaten (`article.poster.p5`)

| Feld | Text |
|---|---|
| Kicker links | Tourdaten |
| Kicker rechts | Mo – So **[PRÜFEN]** |
| H2 | Jeden Tag **live.** |
| Adresse (`p.adr`) | Barnstorfer Weg 29 · 18057 Rostock (KTV) |
| Button 1 (Glut) | Jetzt anrufen · 0381 4582854 |
| Button 2 (hell) | Route planen ↗ |
| Button 3 (dunkel) | Liefern lassen (Uber Eats) ↗ **(neu, statt „Bestellen (Uber Eats)“)** |
| Hinweis (`p.hinweis`) | Zeiten laut Nordkurier: täglich 11–23 Uhr. Andere Portale nennen 11–22 Uhr. `[PRÜFEN: Öffnungszeiten]` · Telefonnummer aus Branchenverzeichnissen `[PRÜFEN]` |
| Auflagennummer | SIEBDRUCK 5/5 |

### Status-Stempel (`[data-status-gross]`)

| Zustand | Hauptzeile | Kleine Zeile |
|---|---|---|
| ohne JS / Startwert | Heute geöffnet | Zeiten bitte bestätigen |
| offen | Jetzt offen | noch {h} Std. {m} Min. · bis 23 Uhr* |
| vor 11 Uhr | Gleich geht's los | heute ab 11 Uhr am Grill* |
| nach 23 Uhr | Feierabend | morgen ab 11 Uhr wieder am Grill* |

`*` verweist auf den Hinweis darunter (Zeiten unbestätigt). Wenn die Zeiten bestätigt sind: Sternchen und Hinweis löschen.

---

## – · Absperrband (`div.band`, dekorativ, `aria-hidden`)
Döner · Holzkohle · KTV · Barnstorfer Weg 29 · Brot hausgemacht · Seitan-Döner · Ayran · Lammspieße
(unverändert, alles belegt)

---

## 6 · Setlist / Speisekarte (`section#setlist`)

| Feld | Text |
|---|---|
| Kicker (`.kl`) | Speisekarte · Auszug |
| H2 **[SEO-ABGLEICH]** | Setlist |
| H2 unsichtbarer Zusatz für Suchmaschinen/Screenreader **(neu)** | `<span class="sr">: Döner-Speisekarte Diyar Grill House</span>` |
| Info-Text (`p.info`) | Unsere Gerichte mit Preis – mehr kommt bald. **Preise = Lieferpreise bei Uber Eats**, Stand 12/2026. Im Laden kostete der Döner laut Nordkurier 7 €. **(neu)** |

### Liste (`ol.liste`)

| Gericht | Unterzeile | Tag | Preis |
|---|---|---|---|
| Döner Kebab | Normal | – | 8,00 € |
| Seitan-Döner | Döner mit Seitan statt Fleisch | **FLEISCHLOS** (statt „VEGAN“ im Prototyp!) | 8,00 € |
| Käsedöner | Fleisch, Salat, Weißkäse | – | 8,50 € |
| Döner XXL | viel Fleisch und Salat | – | 9,50 € |
| Lahmacun | klassisch | – | 6,00 € |
| Ekmek İçi Köfte | Köfte im Brot **[PRÜFEN: Beschreibung vom Inhaber]** | – | 10,00 € |
| Kuzu Şiş Dürüm | Lammspieß im Dürüm **[PRÜFEN]** | – | 14,00 € |
| Scharfer Lammhackspieß | mit Reis oder Pommes frites | – | 19,00 € |
| Grillplatte für 2 Personen | `[FEHLT: was liegt drauf?]` | – | 46,00 € |

Anmerkung: Die Unterzeilen bei Ekmek İçi Köfte und Kuzu Şiş Dürüm sind reine Übersetzungen der Gerichtnamen, keine Inhaltsangabe. Wer sicher gehen will, lässt sie leer (wie im Prototyp).

### Zettel

| Zettel | Überschrift | Text |
|---|---|---|
| 1 | Auch auf der Karte | Pide, Burger, Suppen, frischer Ayran und zwei Tagesgerichte. `[FEHLT: Preise]` |
| 2 | Ganze Karte | `[FEHLT: vollständige Speisekarte mit Ladenpreisen]` Bis dahin: Karte bei Uber Eats ansehen ↗ |

**Alt (später):** „Döner im Anschnitt mit hausgemachtem Brot, Diyar Grill House“ · „Fleischloser Seitan-Döner vom Diyar Grill House“ `[FEHLT: Fotos]`

---

## 7 · Tourdaten / Öffnungszeiten (`section#tourdaten`)

| Feld | Text |
|---|---|
| Kicker | Öffnungszeiten · {Live-Status kurz, siehe Kopfleiste} |
| H2 **[SEO-ABGLEICH]** | Tour**daten** |
| H2 unsichtbarer Zusatz **(neu)** | `<span class="sr">: Öffnungszeiten</span>` |
| Tagesliste (JS) | Mo … So · Barnstorfer Weg 29 · Rostock · 11:00 – 23:00 `[PRÜFEN]`; heutiger Tag orange |
| Adresse (`address`) | Barnstorfer Weg 29 / 18057 Rostock · KTV |
| Button 1 | Route planen ↗ |
| Button 2 | Anrufen · 0381 4582854 **(neu, statt nur Nummer – Verb vorn)** |
| Hinweis | Laut Nordkurier täglich 11–23 Uhr. Andere Portale nennen 11–22 Uhr, geliefert wird über Uber Eats von 11:30 bis 21:30 Uhr. `[PRÜFEN: Öffnungszeiten vom Inhaber]` |

---

## 8 · Kritiken / Bewertungen (`section#stimmen`)

| Feld | Text |
|---|---|
| Kicker | Bewertungen · Presse |
| H2 | Kritiken |
| Siegel 1 | **4,6** / bei 409 Stimmen / Google-Daten (über Wanderlog) / Stand 12/2026 |
| Siegel 2 | **4,5** / bei 110+ Bewertungen / Uber Eats / Stand 12/2026 |
| Presse-Kicker | Presse · Nordkurier |
| Presse-Text | Umbau 2025 vom Döner-Bistro zum Grillhaus, 100 bis 150 Döner am Tag – und Besuch von K.I.Z. |
| Presse-Link | Artikel lesen ↗ |
| Bewertung 1–3 | `[FEHLT: Google-Bewertung 1 – wörtlich, Vorname + Initial, Datum]` · `[FEHLT: Google-Bewertung 2]` · `[FEHLT: Google-Bewertung 3]` |
| Unterzeile unter den Platzhaltern **(neu, optional)** | Echte Stimmen von Google folgen – nichts erfunden, nichts geschönt. *(Nur in der Demo, auf der Live-Seite löschen.)* |

**Hinweis:** Die Bewertungszahlen ändern sich. Vor Livegang neu von Google abschreiben und „Stand“ anpassen.

---

## 9 · Backstage / Kontakt (`section#backstage`)

| Feld | Text |
|---|---|
| Kicker | Kontakt · Anfahrt · Social |
| H2 | Backstage |
| Marker-Zusatz (`em`) | kleb was dran! |
| Sticker-Hinweis | Tipp auf die Wand – sie gehört dir. |

### Karten

| Karte | Überschrift | Link-Text | Kleingedrucktes |
|---|---|---|---|
| 1 | Anrufen & abholen | 0381 4582854 | Ruf an, sag was du willst, hol's ab. `[PRÜFEN: nimmt der Laden telefonische Vorbestellungen an?]` · Nummer aus Branchenverzeichnissen `[PRÜFEN]` |
| 2 | Hier findest du uns **(neu, statt „Adresse“)** | Barnstorfer Weg 29, Rostock ↗ | Kröpeliner-Tor-Vorstadt · zum Mitnehmen oder vor Ort `[PRÜFEN: Sitzplätze drinnen/draußen]` |
| 3 | Liefern lassen | Uber Eats ↗ | Lieferzeiten laut Uber Eats 11:30–21:30 Uhr. Lieferpreise liegen über den Ladenpreisen. |
| 4 | Social | Facebook ↗ | Instagram `[FEHLT]` |

**Hinweis Karte 3:** „Lieferpreise liegen über den Ladenpreisen“ stützt sich nur auf den Döner (8 € Uber Eats vs. 7 € Nordkurier). Wenn der Inhaber das nicht so sagen will: Satz streichen.

### Sticker der Stickerwand (dekorativ)
KTV · Holzkohle · Hausgemacht · Seitan-Döner · Barnstorfer Weg 29 · Diyar · Ayran · Grill House (unverändert)

---

## 10 · Footer (`footer.fuss-ende`)

| Feld | Text |
|---|---|
| Vorschlag-Hinweis | Wortmarke, Farben & Illustrationen: Entwurf – kein offizielles Logo |
| Riesen-Wortmarke `aria-label` | Diyar |
| Zeile 1 | Diyar Grill House · Barnstorfer Weg 29 · 18057 Rostock |
| Zeile 2 | Impressum · Datenschutz |
| Zeile 3 | Demo-Entwurf · Stand 12/2026 |
| Zeile 4 (optional, Live-Seite) | Diyar Grill House – Döner und Holzkohlegrill in der KTV Rostock. **[SEO-ABGLEICH]** |

---

## – · Handy-Aktionsleiste (`div.leiste`, fix unten)

| Button | Hauptwort | Kleine Zeile | `aria-label` |
|---|---|---|---|
| 1 (Glut, `.haupt`) | Anrufen | & abholen | Jetzt anrufen und zum Abholen bestellen: 0381 4582854 |
| 2 | Route | Barnstorfer W. 29 | Route zum Barnstorfer Weg 29 planen (Google Maps) |
| 3 | Liefern | Uber Eats | Bei Uber Eats bestellen (öffnet neues Fenster) |

**(neu)** Button 3 „Liefern“ statt „Bestellen“: So ist klar, dass hier Lieferung über Uber Eats gemeint ist und nicht Abholen im Laden.

---

## – · Cursor-Etiketten (nur Maus, dekorativ)
Abreißen (Start) · Scroll = abreißen (auf der Plakatwand) · Lecker (über der Speisekarte) · Kleben (Backstage) · Los (über Links/Buttons) – unverändert.

---

## 11 · Impressum (`#impressum`, Gerüst)

> **Impressum**
> Angaben gemäß § 5 DDG
>
> Diyar Grill House
> Inhaber: Bahri Oktan `[PRÜFEN: vollständiger Name laut Gewerbeanmeldung]`
> Barnstorfer Weg 29
> 18057 Rostock
>
> Telefon: 0381 4582854 `[PRÜFEN]`
> E-Mail: `[FEHLT: geschäftliche E-Mail]`
>
> Umsatzsteuer-ID: `[FEHLT: falls vorhanden, sonst Zeile löschen]`
>
> Verantwortlich für den Inhalt: `[FEHLT: Name, Anschrift – i. d. R. Inhaber]`
>
> Verbraucherstreitbeilegung: `[FEHLT: Formulierung vom Inhaber / Rechtsberatung prüfen lassen]`

Hinweis: Text ist nur ein Gerüst. Tim liefert keine Rechtsberatung – der Inhaber muss die Angaben prüfen bzw. einen Impressum-Generator oder Rechtsberatung nutzen.

## 12 · Datenschutz (`#datenschutz`, Gerüst)

> **Datenschutzerklärung**
>
> **1. Verantwortlicher** – `[FEHLT: Name, Anschrift, E-Mail wie im Impressum]`
>
> **2. Hosting** – `[FEHLT: Anbieter (z. B. Netlify), Sitz, Auftragsverarbeitung, Server-Logfiles – vom Webentwickler zu bestätigen]`
>
> **3. Schriften** – `[PRÜFEN: Schriften liegen lokal auf dem Server, keine Verbindung zu Google Fonts – vom Webentwickler bestätigen]`
>
> **4. Cookies / Statistik** – `[PRÜFEN: keine Cookies, kein Tracking – vom Webentwickler bestätigen]`
>
> **5. Links zu anderen Diensten** – Die Seite verlinkt auf Google Maps, Uber Eats, Facebook und den Nordkurier. Erst beim Klick verlässt du diese Seite; dann gilt der Datenschutz des jeweiligen Anbieters. `[PRÜFEN: keine Einbettungen vorhanden]`
>
> **6. Kontakt per Telefon/E-Mail** – `[FEHLT]`
>
> **7. Deine Rechte** – `[FEHLT: Auskunft, Berichtigung, Löschung, Beschwerde bei der Aufsichtsbehörde – Textbaustein aus Generator]`
>
> Stand: `[FEHLT: Datum]`

---

## Quellen
- Alle Fakten, Preise, Bewertungen, Links: `01-recherche.md` (Nordkurier – Umbau 2025, Holzkohlegrill, Lammspieße, Soßen/Brot selbst gemacht, 100–150 Döner/Tag, Döner 7 €, „seit fast 20 Jahren“, K.I.Z. „Geht hier essen!“, täglich 11–23 Uhr · Uber Eats – alle Gerichte mit Preis, Stand 12/2026, Lieferzeit 11:30–21:30, 4,5/110+ · Wanderlog – 4,6/409 · Facebook-Link · Telefon aus meinestadt/rostock-branchenbuch).
- Abschnitte, IDs, Mikrotexte: Prototyp `material/prototyp-street/index.html`, `03-design.md`.
- Nichts aus eigener Recherche ergänzt.

## Unsicher / Platzhalter (Liste aller Platzhalter)

**[FEHLT]**
1. Aktuelle Ladenpreise (Plakat 3, Setlist-Info)
2. Vollständige Speisekarte mit Ladenpreisen (Setlist, Zettel 2)
3. Preise für Pide, Burger, Suppen, Ayran, Tagesgerichte (Setlist, Zettel 1)
4. Inhalt der Grillplatte für 2 (Setlist)
5. Drei wörtliche Google-Bewertungen mit Vorname + Initial + Datum (Kritiken)
6. Instagram-Account (Backstage, Karte 4)
7. Fotos: Laden außen, Grill mit Lammspießen, Döner, Seitan-Döner (Plakat 1/2, Setlist) – Alt-Texte stehen bereit
8. Freigabe K.I.Z.-Post als Screenshot (Plakat 4, optional)
9. Impressum: geschäftliche E-Mail, USt-ID, Verantwortlicher, Streitbeilegung
10. Datenschutz: Verantwortlicher, Hosting, Kontakt, Rechte, Datum

**[PRÜFEN]**
11. Öffnungszeiten (Status-Pille, Stempel, Tagesliste, Plakat 5, Tourdaten) – 11–23 / 11–22 / Lieferung 11:30–21:30
12. Wirklich täglich / Mo–So geöffnet? (Plakat 1 Kicker, Plakat 5 Kicker)
13. Telefonnummer 0381 4582854 (überall)
14. Telefonische Vorbestellung zum Abholen möglich? (Backstage Karte 1, „Anrufen & abholen“ in der Aktionsleiste)
15. Sitzplätze drinnen/draußen (Backstage Karte 2)
16. Beschreibung Ekmek İçi Köfte und Kuzu Şiş Dürüm (Setlist)
17. Inhabername für Impressum (Bahri Oktan laut Creditreform)
18. Datenschutz: lokale Schriften, keine Cookies, keine Einbettungen (Webentwickler)
19. Anrede „du“ – Freigabe Inhaber

**[SEO-ABGLEICH]**
20. `<title>`, Meta-Beschreibung, H1-Unterzeile (Plakat 1), H2-Zusätze Setlist/Tourdaten, Footer-Zeile 4 – mit `04-seo.md` abgleichen, sobald es da ist.

## Für Kollegen
- **Webentwickler – Pflichtänderungen am Prototyp:**
  1. Tag beim Seitan-Döner: `VEGAN` → `FLEISCHLOS` (Vorgabe Chef; Prototyp widerspricht).
  2. `<title>` kürzen (61 → 55 Zeichen), Meta tauschen.
  3. Status-Texte im Script (`kurz`/`gross`) nach Tabelle „Live-Status“ und „Status-Stempel“ tauschen.
  4. Buttons mit Verb: „Jetzt anrufen“, „Route planen“, „Liefern lassen“.
  5. Impressum/Datenschutz als Abschnitte `#impressum` / `#datenschutz` (oder eigene Unterseiten) anlegen – im Prototyp zeigen die Anker ins Leere.
- **Webentwickler – Wahl:** Navigation „Speisekarte / Öffnungszeiten / Kontakt“ (mein Vorschlag) oder Metapher „Setlist / Tourdaten / Backstage“ – beides steht oben.
- **Designer/Chef:** Ich weiche nur an markierten Stellen **(neu)** vom Prototyp ab. Die Konzert-Metapher habe ich in den Abschnittstiteln behalten, wie gewünscht.
- **Recherche:** Im Steckbrief steht „Seitan-Döner, vegan“ – das ist laut Chef noch nicht bestätigt. Bitte dort „fleischlos“ schreiben, damit es nicht in Angebot/Vertrieb rutscht.
- **SEO:** Ich habe „Döner“, „Holzkohlegrill“, „KTV“, „Rostock“, „Barnstorfer Weg 29“ in H1, Title und Meta gesetzt. Falls du andere Hauptbegriffe willst („Döner Rostock“, „Grillhaus Rostock“): einfach in die mit [SEO-ABGLEICH] markierten Felder tauschen.
- **Vertrieb:** Gut für den Termin: „Wie sagen Sie zu Ihren Gästen – du oder Sie?“ und „Nehmen Sie Bestellungen am Telefon an?“ – beides entscheidet Texte auf der Seite.
