# 04 – Texte: To Steki (One-Page, Design RETRO)
Stand: 2026-12-21 · von: Texter

Grundlage: `01-recherche.md` (Fakten, Preise, Links), `03-design.md` (RETRO + Abhol-Bon aus SPIELERISCH), Prototyp `material/prototyp-retro/index.html`. `04-seo.md` lag beim Schreiben noch nicht vor. Title, Meta, H1 und Überschriften sind deshalb mit **[SEO-ABGLEICH]** markiert.

**Ton:** ein herzlicher Stammimbiss in der KTV. Die Sätze sind kurz und direkt, mit einem Augenzwinkern, ohne Werbesprech. Angeredet wird mit **Sie**. Die Slogans sprechen niemanden direkt an. Deshalb ist „Dein Stammimbiss in der KTV.“ aus dem Prototyp ersetzt (siehe Abschnitt 3).

**Markierungen:**
- `[FEHLT: …]`: Material vom Kunden fehlt.
- `[PRÜFEN]`: steht in einer Quelle, der Inhaber muss es aber bestätigen.
- `[SEO-ABGLEICH]`: mit `04-seo.md` abgleichen.

Alles in eckigen Klammern kommt vor dem Livegang weg und ist **kein Text für Besucher**.

**Schreibweise:** Die Plattformen schreiben teils „Tsatsiki“, die alte Website „Tzatziki“. Hier steht einheitlich **Tzatziki** `[PRÜFEN: Schreibweise des Kunden]`.

---

## Ergebnis

### Seite: index.html (One-Page)

#### `<head>`
| Feld | Text |
|---|---|
| title (57 Zeichen) | To Steki Rostock – Gyros & griechischer Imbiss in der KTV `[SEO-ABGLEICH]` |
| meta description (148 Zeichen) | Griechischer Imbiss im Barnstorfer Weg 3, Rostock-KTV: Gyros Pita, Gyros Teller, Salate. City Winner der Uber Eats Awards 2026. Anrufen und abholen. `[SEO-ABGLEICH]` |
| og:title | To Steki – Griechisches Imbisslokal in der KTV |
| og:description | Gyros Pita, Gyros Teller und Salate im Barnstorfer Weg 3. City Winner Rostock bei den Uber Eats Awards 2026. |
| Hinweis | Das „(Prototyp RETRO)“ im bisherigen Title fällt weg. |

---

#### 0a · `header.top` (Kopfleiste)
| Feld | Text |
|---|---|
| Wortmarke | TO STEKI · klein: Το Στέκι `[PRÜFEN: griechische Schreibweise vom Kunden gegenlesen]` |
| aria-label Wortmarke | To Steki – zum Seitenanfang |
| Live-Pille: geöffnet | Geöffnet |
| Live-Pille: geschlossen | Gerade zu |
| Live-Pille: ohne JS / beim Laden | Öffnungszeiten |
| Live-Pille: letzte 30 Min. *(neu, optional)* | Gleich zu |

#### 0b · `nav.thumb` (Daumenleiste Handy)
| Feld | Text |
|---|---|
| aria-label | Schnellzugriff |
| Button 1 | Anrufen → `tel:+4938151088900` |
| Button 2 | Route → Google-Maps-Suchlink |
| Button 3 | Bestellen → `#abholen` |

---

#### 1 · `section.hero` (Rolltor), H1 `#h1`
| Feld | Text |
|---|---|
| Neon-Schild (dekorativ) | TO STEKI · Το Στέκι |
| Neon-Unterzeile | GYROS · PITA · TELLER · KTV |
| Kicker *(neu, über der H1)* | Griechischer Imbiss · Rostock |
| Überschrift (H1) | Das griechische Imbisslokal im Herzen der *KTV*. `[SEO-ABGLEICH: Die Formulierung stammt von der eigenen Website. Falls SEO „Gyros Rostock“ in der H1 will: „Gyros & mehr – das griechische Imbisslokal im Herzen der KTV.“]` |
| Text | Gyros Pita, Gyros Teller, Salate und Vegetarisches. Seit Februar 2019 im Barnstorfer Weg 3 – und City Winner Rostock bei den Uber Eats Awards 2026. |
| Button 1 (Neon) | Jetzt anrufen: 0381 510 88 900 → `tel:+4938151088900` *(auf dem Handy reicht „Jetzt anrufen“)* |
| Button 2 (Ghost) | Karte ansehen → `#karte` |
| Sticker am Rolltor | CITY WINNER 2026 |
| Zettel am Tor: offen | Moment –<br>wir schließen auf! |
| Zettel am Tor: zu (heute) | Gerade zu<br>heute ab 11:00 |
| Zettel am Tor: zu (anderer Tag) | Gerade zu<br>Mo ab 11:00 *(Wochentag und Uhrzeit dynamisch)* |

---

#### 2 · `div.band` (LED-Laufband)
| Feld | Text |
|---|---|
| Laufband (Großbuchstaben) | UBER EATS AWARDS 2026 ★ CITY WINNER ROSTOCK ★ LANDESSIEGER MV ★ FINALE 2024 ★ 4,8 BEI UBER EATS · ÜBER 480 BEWERTUNGEN ★ |
| aria-label | Uber Eats Awards 2026: City Winner Rostock, Landessieger Mecklenburg-Vorpommern. Finale 2024. 4,8 von 5 bei Uber Eats, über 480 Bewertungen. |
| Hinweis | Die Bewertungszahl vor dem Livegang auf Uber Eats nachsehen `[PRÜFEN]`. Die deutsche Seite zeigte 4,6 bei über 500 Bewertungen. Gilt dann der neue Wert, an allen Stellen ändern (Laufband und Abschnitt 5). **Nicht** „Restaurant des Jahres“ schreiben, denn das Ergebnis des Votings ist unbekannt. |

---

#### 3 · `section.steki` (Papier), H2 `#h-steki`
| Feld | Text |
|---|---|
| Kicker / Lexikonzeile | **στέκι** [stéki], griechisch – Treffpunkt, Stammlokal. |
| Überschrift (H2, Riesensatz) | Treffpunkt KTV. Seit 2019. *(ersetzt „Dein Stammimbiss in der KTV.“, damit nicht geduzt wird. Wörter einzeln als `.w`: Treffpunkt / KTV. / Seit / 2019.; rot: „Seit 2019.“)* |
| Text *(neu, unter der H2, optional)* | Der Name ist Programm: Hier holt man sich mittags die Pita, abends den Teller oder bleibt einfach sitzen. Barnstorfer Weg 3, mitten in der Kröpeliner-Tor-Vorstadt. `[PRÜFEN: „bleibt sitzen“ stützt sich auf Sitzplätze/Terrasse laut Verzeichnissen]` |
| Faktenkarte 1 (rot) | **City Winner 2026** · Uber Eats Awards: bestes Restaurant Rostocks und Landessieger MV · *Quelle: Nordkurier, Juli 2026* |
| Faktenkarte 2 | **Finale 2024** · Schon 2024 im Finale der Uber Eats Awards · *Quelle: Nordkurier* |
| Faktenkarte 3 | **Seit 02/2019** · im Barnstorfer Weg 3, mitten in der KTV |
| Faktenkarte 4 | **Terrasse** · Mittagstisch, zum Mitnehmen, Kartenzahlung `[PRÜFEN: laut Verzeichnissen]` |
| Hinweis | „Bestes Restaurant Rostocks“ ist eine sinngemäße Formulierung des Nordkurier. Wer vorsichtiger sein will, schreibt nur „City Winner Rostock“. |

---

#### 4 · `section#karte` (SIGNATURE Stecktafel), H2 `#h-karte`
| Feld | Text |
|---|---|
| Kicker *(neu)* | Speisekarte |
| Überschrift (H2) | Die Karte.<br>Frisch gesteckt. `[SEO-ABGLEICH: ggf. als Unterzeile „Gyros, Pita & Teller“]` |
| Text (Anleitung) | Einfach weiterscrollen – die Buchstaben stecken sich von selbst an die Tafel. |
| Text bei `prefers-reduced-motion` | Unsere Klassiker auf einen Blick. |
| Tafel-Kopfzeile | TO STEKI · GYROS & CO |
| Tafel-Fußzeile | ALLE PREISE IN EURO |
| Zettel (Pita-Gelb) | Preise wie bei Uber Eats, Stand 2026.<br>Ladenpreise folgen! `[PRÜFEN]` *(Sobald die Ladenpreise da sind: „Preise im Laden, Stand [Monat/Jahr]“)* |
| Button 1 (Neon) | Zum Abholen anrufen → `tel:+4938151088900` |
| Button 2 (Ghost) | Ganze Karte bei Uber Eats → Uber-Eats-Link |
| Kleintext (Plattformpreis-Hinweis) | Auszug aus der Karte. Preise laut Uber Eats (Gyros Metaxasoße laut Wolt), Stand 2026. Im Laden können die Preise abweichen. Außerdem vegetarisch: Pita Veggie, Gigantes, Pita Knoblauch `[FEHLT: Preise]`. |

**Tafelzeilen** (Array `KARTE`, Tafel in Großbuchstaben. Das `aria-label` hat die Form „Name, Beschreibung: Preis Euro“):

| Tafel (Name) | Preis | Beschreibung (für aria-label / Bon) |
|---|---|---|
| Gyros Pita | 9,90 | Gyros im Brot mit frischem Salat und würziger Sauce |
| Suzukaki Pita | 9,30 | Hacksteak im Brot mit Salat und Soße |
| Gyros Teller 1 | 15,00 | Gyros, Tzatziki, Krautsalat |
| Gyros Teller 2 | 18,10 | Gyros, Tzatziki, Krautsalat, Pommes frites |
| Gyros Metaxasoße *(Tafel: METAXASOSSE)* | 16,20 | Gyros mit Metaxasoße, Preis laut Wolt |
| Hackfleischbällchen | 16,20 | mit Metaxasauce und Pommes |
| Salat Choriatiki | 10,60 | griechischer Bauernsalat |
| Feta Fournou | 10,60 | gebackener griechischer Schafskäse |
| Gef. Weinblätter | 7,80 | Gefüllte Weinblätter mit Reis und Tzatziki |

Bei der Gyros Pita gibt es einen unklaren Suchauszug, der bei Wolt 9,30 € nennt. Hier steht der Preis von Uber Eats `[PRÜFEN]`.

**Abhol-Bon je Gericht** (übernommen aus SPIELERISCH, eine Bon-Lasche an jeder Tafelzeile):

| Feld | Text |
|---|---|
| Bon-Lasche (Button) | Anrufen & abholen |
| aria-label Lasche | {Gericht} zum Abholen bestellen – ruft 0381 510 88 900 an |
| Bon-Kopf | to steki · Barnstorfer Weg 3 · Tel. 0381 510 88 900 |
| Bon-Zeile | 1 × {Gericht} ……… {Preis} € |
| Bon-Text | Anrufen, „{Gericht}“ sagen, abholen. So einfach. |
| Bon-Fuß (Plattformpreis-Hinweis) | Beispielpreis laut Uber Eats, Stand 2026. Im Laden kann es abweichen. `[PRÜFEN: Ladenpreise]` |
| Bon-Button | Jetzt anrufen → `tel:+4938151088900` |
| Bon schließen | Zurück zur Karte |
| Bon außerhalb der Öffnungszeiten | Gerade zu – ab {Tag} {Uhrzeit} nehmen wir Ihre Bestellung gern an. |
| Gesamthinweis | `[PRÜFEN: Nimmt der Laden telefonische Vorbestellungen zur Abholung an? Bezahlt wird dann im Laden?]` Lehnt der Inhaber ab, werden die Laschen zu „Bei Uber Eats bestellen“. |

---

#### 5 · `section.kasten-sec` (Leuchtkästen), H2 `#h-kasten`
| Feld | Text |
|---|---|
| Kicker *(neu)* | Die Klassiker |
| Überschrift (H2) | Am meisten gelobt: <span>das Gyros.</span> `[SEO-ABGLEICH]` |
| Text (lead) | Das sagen die Bewertungsportale, und zwar ziemlich einstimmig. Deshalb leuchtet es hier über dem Tresen ganz vorn. |
| Kasten 1 | Gyros Pita · 9,90 € |
| Kasten 2 | Gyros Teller 1 · 15,00 € |
| Kasten 3 | Salat Choriatiki · 10,60 € |
| Kasten 4 | Feta Fournou · 10,60 € |
| Platzhalter im Kasten (bis Fotos da sind) | Foto vom Kunden folgt |
| Bewertung 1 | **4,8 / 5** bei Uber Eats, über 480 Bewertungen · *Stand 2026 laut Plattform* `[PRÜFEN vor Livegang]` |
| Bewertung 2 | **4,7 / 5** bei Restaurant Guru, 446 Bewertungen · *Stand laut Portal* `[PRÜFEN]` |
| Bewertung 3 | **Google** · `[FEHLT: Google-Durchschnitt und Anzahl, Freigabe vom Kunden]` *(Laufband mit Google-Zitaten nur mit echten Auszügen und Freigabe)* |
| Kleintext *(neu)* | Durchschnittswerte der Portale. Die Preise in den Kästen sind Plattformpreise, Stand 2026. |

**Alt-Texte** (sobald echte Fotos da sind):
- Kasten 1: Gyros Pita von To Steki, frisch gefüllt mit Gyros, Salat und Sauce
- Kasten 2: Gyros Teller 1 mit Tzatziki und Krautsalat
- Kasten 3: Griechischer Bauernsalat Choriatiki
- Kasten 4: Feta Fournou – gebackener griechischer Schafskäse

Ein Alt-Text muss zum echten Bild passen. Zeigt das Foto etwas anderes, wird er angepasst.

---

#### 6 · `section#abholen`, H2 `#h-abhol`
| Feld | Text |
|---|---|
| LED oben | Abholung · Nummer |
| LED-Zahl | 000 → 001 |
| LED unten | Ihre Bestellung ist fertig |
| Kicker *(neu)* | Bestellen |
| Überschrift (H2) | Anrufen. Abholen. Reinbeißen. |
| Text | Rufen Sie an, sagen Sie, was es sein darf, und holen Sie es im Barnstorfer Weg 3 ab. Lieber liefern lassen? Dann geht's über Uber Eats oder Wolt. `[PRÜFEN: telefonische Vorbestellung]` |
| Button 1 (Neon) | Jetzt anrufen → `tel:+4938151088900` |
| Button 2 (Ghost) | Bei Uber Eats bestellen → Uber-Eats-Link `[PRÜFEN: Link testen]` |
| Button 3 (Ghost) | Bei Wolt bestellen → Wolt-Link `[PRÜFEN: Link testen]` |
| Kleintext | Auf den Lieferplattformen gelten deren Preise und Lieferzeiten. |

---

#### 7 · `section#laden` (Laden-Karte, Papier), H2 `#h-laden`
| Feld | Text |
|---|---|
| Neon-Schild: offen | OFFEN |
| Neon-Schild: zu | ZU |
| Info: offen | Jetzt geöffnet · noch {h} Std. {m} Min. |
| Info: offen, unter 1 Std. *(neu)* | Jetzt geöffnet · noch {m} Min. |
| Info: zu, öffnet heute | Gerade zu · heute ab {11:00} |
| Info: zu, öffnet am nächsten Tag | Gerade zu · {Mo} ab {11:00} |
| Info: Startzustand / ohne JS | Öffnungszeiten siehe Tabelle. |
| Kicker *(neu)* | So finden Sie uns |
| Überschrift (H2) | Vorbeikommen. `[SEO-ABGLEICH: ggf. „Vorbeikommen in der KTV.“]` |
| Adresse | To Steki – Griechisches Imbisslokal<br>Barnstorfer Weg 3, 18057 Rostock |
| aria-label Tabelle | Öffnungszeiten |
| Zeiten | Mo–Sa 11:00 – 22:00 · So 12:00 – 22:00 `[PRÜFEN: Fünf Quellen nennen unterschiedliche Zeiten. Ruhetage und Betriebsferien fehlen.]` |
| Kennzeichnung „heute“ *(Screenreader)* | heute |
| Hinweis unter Tabelle (bis zur Bestätigung) | Zeiten laut bisheriger Website. `[PRÜFEN]` |
| Hinweis unter Tabelle (nach Bestätigung) | An Feiertagen können die Zeiten abweichen. Im Zweifel kurz anrufen. |
| Button 1 (dunkel) | Route planen → Google-Maps-Suchlink |
| Button 2 (Linie) | 0381 510 88 900 → `tel:+4938151088900` |
| Button 3 (Linie) | E-Mail schreiben → `mailto:info@tosteki-rostock.de` |

---

#### 8 · `footer.fuss`
| Feld | Text |
|---|---|
| Riesen-Wortmarke (dekorativ) | TO STEKI |
| Spalte 1, Überschrift | To Steki |
| Spalte 1, Text | Griechisches Imbisslokal<br>Barnstorfer Weg 3, 18057 Rostock<br>0381 510 88 900 · info@tosteki-rostock.de |
| Spalte 2, Überschrift | Öffnungszeiten |
| Spalte 2, Text | Mo–Sa 11–22 Uhr · So 12–22 Uhr `[PRÜFEN]` |
| Spalte 3, Überschrift | Rechtliches |
| Spalte 3, Links | Impressum · Datenschutz |
| Schlusszeile | © 2026 To Steki · Καλή όρεξη! `[PRÜFEN: griechischer Gruß vom Kunden gegenlesen. Er ist nicht belegt, aber auch keine Tatsachenbehauptung.]` |
| Entfällt | Spalte „Prototyp“ und Inhaber-Hinweis im Footer (der gehört ins Impressum) |

---

### Seite: impressum.html (nur Gerüst)
| Feld | Text |
|---|---|
| title | Impressum – To Steki Rostock |
| meta description | Impressum von To Steki – Griechisches Imbisslokal, Barnstorfer Weg 3, 18057 Rostock. |
| H1 | Impressum |
| Angaben gemäß § 5 DDG | To Steki – Griechisches Imbisslokal<br>Inhaber: Dimitrios Ismailidis `[PRÜFEN: steht im alten Impressum als Betreiber der Website]`<br>Rechtsform: `[FEHLT]`<br>Barnstorfer Weg 3<br>18057 Rostock |
| Kontakt | Telefon: 0381 510 88 900<br>E-Mail: info@tosteki-rostock.de |
| Umsatzsteuer-ID | `[FEHLT: USt-IdNr. nach § 27a UStG, falls vorhanden]` |
| Verantwortlich für den Inhalt | `[FEHLT: Name und Anschrift, meist der Inhaber]` |
| Verbraucherstreitbeilegung | `[FEHLT: Standardsatz nach VSBG, rechtlich prüfen lassen]` |
| Gestaltung und Umsetzung | `[FEHLT: Nennung von Tims Firma ja/nein, entscheidet Tim]` |
| Hinweis | Das Gerüst ersetzt keine Rechtsberatung. Den endgültigen Text mit einem Generator (z. B. e-recht24) oder anwaltlich erstellen. |

### Seite: datenschutz.html (nur Gerüst)
| Feld | Text |
|---|---|
| title | Datenschutz – To Steki Rostock |
| meta description | Datenschutzerklärung von To Steki – Griechisches Imbisslokal, Barnstorfer Weg 3, 18057 Rostock. |
| H1 | Datenschutzerklärung |
| 1. Verantwortlicher | `[FEHLT: wie Impressum, nach Bestätigung]` |
| 2. Hosting | `[FEHLT: Hoster (z. B. Netlify) + Server-Logfiles + Auftragsverarbeitung]` |
| 3. Kontakt per Telefon/E-Mail | `[FEHLT: Standardtext]` |
| 4. Externe Links (Google Maps, Uber Eats, Wolt) | `[FEHLT: Hinweis, dass erst beim Klick Daten an den Anbieter gehen. Es gibt keine eingebettete Karte.]` |
| 5. Schriften | `[FEHLT: Schriften liegen lokal auf dem Server, keine Verbindung zu Google Fonts – vom Webentwickler bestätigen]` |
| 6. Cookies / Statistik | `[FEHLT: Laut Prototyp keine Cookies und keine Statistik – vor Livegang bestätigen]` |
| 7. Ihre Rechte | `[FEHLT: Auskunft, Berichtigung, Löschung, Beschwerde bei der Aufsichtsbehörde MV]` |
| Stand | `[FEHLT: Datum]` |

---

## Quellen
- `01-recherche.md`: Name, Adresse, Telefon, E-Mail, „seit Februar 2019“, „im Herzen der KTV“ (eigene Website), City Winner 2026, Landessieger MV, Finale 2024 (Nordkurier Juli 2026), Preise (Uber Eats/Wolt 2026), vegetarische Gerichte (alte Website), Bewertungen (Uber Eats 4,8/480+, Restaurant Guru 4,7/446), Merkmale (Terrasse, Mittagstisch, Kartenzahlung laut Verzeichnissen), Inhaber laut Impressum, Öffnungszeiten (eigene Website).
- `03-design.md` und der Prototyp `material/prototyp-retro/index.html`: Abschnitte, IDs und vorhandene Texte. Bon-Mechanik aus `material/prototyp-spielerisch/index.html`.
- Die Bedeutung „στέκι – Treffpunkt, Stammlokal“ steht in der Recherche bzw. im Design.

## Unsicher / Platzhalter
**Alle Platzhalter im Überblick:**

| # | Ort | Platzhalter |
|---|---|---|
| 1 | head, H1, H2 in 4/5/7 | `[SEO-ABGLEICH]` mit 04-seo.md |
| 2 | Kopfleiste, Footer | `[PRÜFEN]` griechische Schreibweise „Το Στέκι“, „Καλή όρεξη!“ |
| 3 | Laufband, Abschnitt 5 | `[PRÜFEN]` Uber-Eats-Bewertung (4,8/480+ oder 4,6/500+) |
| 4 | Abschnitt 3 | `[PRÜFEN]` Terrasse, Mittagstisch, Kartenzahlung, Sitzplätze |
| 5 | Stecktafel, Kästen, Bon | `[PRÜFEN]` Plattformpreise statt Ladenpreise. Gyros Pita bei Wolt evtl. 9,30 € |
| 6 | Stecktafel | `[FEHLT]` Preise Pita Veggie, Gigantes, Pita Knoblauch |
| 7 | ganze Seite | `[PRÜFEN]` Schreibweise Tzatziki/Tsatsiki |
| 8 | Bon, Abschnitt 6 | `[PRÜFEN]` telefonische Vorbestellung zur Abholung, Bezahlung im Laden |
| 9 | Abschnitt 6 | `[PRÜFEN]` Links zu Uber Eats und Wolt testen |
| 10 | Abschnitt 5 | `[FEHLT]` 4 Gerichtfotos (Alt-Texte vorbereitet) |
| 11 | Abschnitt 5 | `[FEHLT]` Google-Bewertungen + Freigabe |
| 12 | Abschnitt 7, Footer, Statuslogik | `[PRÜFEN]` Öffnungszeiten, Ruhetage, Betriebsferien |
| 13 | Impressum | `[PRÜFEN]` Inhaber · `[FEHLT]` Rechtsform, USt-IdNr., Verantwortlicher, VSBG-Satz, Nennung der Agentur |
| 14 | Datenschutz | `[FEHLT]` alle Abschnitte 1–7 + Datum |

Nicht verwendet, weil unbelegt: „Restaurant des Jahres“, Gründungsjahr, „hausgemacht“, „Familienbetrieb“, Kundenzitate, Personal- oder Inhabernamen auf der Startseite.

## Für Kollegen
- **Webentwickler:**
  - Der Riesensatz in Abschnitt 3 ändert sich auf „Treffpunkt KTV. Seit 2019.“ (4 `.w`-Spans).
  - Die Footer-Spalte „Prototyp“ wird durch „Öffnungszeiten“ ersetzt.
  - Neue Mikrotexte: „Gleich zu“ und „noch {m} Min.“ unter 1 Stunde, ein Startzustand ohne JS, der Bon-Text bei „zu“.
  - In `KARTE` „Tsatsiki“ auf „Tzatziki“ ändern.
  - Impressum und Datenschutz als eigene Seiten anlegen, die Footer-Links zeigen bisher auf `#`.
  - Die Bon-Lasche je Tafelzeile ist neu. Das Prinzip ist: Gericht antippen, Bon erscheint, „Jetzt anrufen“. Die Lasche darf die Stecktafel-Animation nicht stören, sie sollte also erst eingeblendet werden, wenn die Tafel fertig ist.
- **SEO:** Die Vorschläge für Title, Meta und H1 stehen oben. Bitte anpassen. Die H1 ist absichtlich der Satz von der eigenen Website.
- **Chef / Vertrieb:** Das Wort „Provision“ steht absichtlich nicht auf der Seite, denn das ist ein Argument für den Inhaber und nicht für Gäste. Auf der Seite heißt es nur „Anrufen & abholen“.
