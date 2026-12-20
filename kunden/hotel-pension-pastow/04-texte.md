# 04 – Texte: Hotel-Pension Pastow (One-Page, Design EDEL-MINIMAL)
Stand: 2026-12-20 · von: Texter
Grundlage: 00-briefing, 01-recherche, 02-social-media, 03-design (edel-minimal), 04-seo, Prototyp `material/prototyp-edel-minimal/index.html`

**Lesehilfe für den Webentwickler**
- Gegliedert nach Seite → Abschnitt (ID/Anker wie im Prototyp, neue Anker aus 04-seo) → Textfeld.
- `*kursiv*` = das eine kursive Schlusswort (`<em>`) im Design. `/` = Zeilenumbruch in der Maske (`<span class="m">`).
- `[FEHLT: …]` = Angabe fehlt, darf so nicht live. `[PRÜFEN: …]` = steht in Quellen, aber nicht vom Gastgeber bestätigt.
- Ton: Sie-Form, ruhig, sachlich-freundlich, aus Sicht des Gastgebers („wir“, „unsere Gäste“). Keine Ausrufezeichen außer im Danke-Satz (stammt von der alten Seite).
- Alles, was nicht in dieser Datei steht (z. B. Lärmwörter im Hero), bleibt wie im Prototyp.

---

## Ergebnis

### SEITE: Start `/`

#### `<head>`
| Feld | Text |
|---|---|
| `<title>` (56 Z.) | Hotel-Pension Pastow – Pension mit Frühstück bei Rostock |
| Meta-Beschreibung (153 Z.) | Ruhige Pension mit Frühstück in Pastow bei Rostock: Doppel- und Familienzimmer, Garten, Terrasse, kostenfreier Parkplatz. Direkt beim Gastgeber anfragen. |
| `og:title` | Hotel-Pension Pastow – Pension mit Frühstück bei Rostock |
| `og:description` | Ruhige Hotel-Pension mit Frühstück in Pastow bei Rostock: Doppel- und Familienzimmer, Garten und kostenfreier Parkplatz. |
| `og:site_name` | Hotel-Pension Pastow |
| `og:image:alt` | Hotel-Pension Pastow – Wortmarke auf einer ruhigen Horizontlinie |

Hinweis: Den Prototyp-Zusatz „(Prototyp edel-minimal)“ im Title und die alte Meta (km ohne „Luftlinie“) ersetzen. In Title/Meta/OG bewusst keine km-Zahlen (04-seo, Abschnitt 9).

#### Navigation `header.nav`
| Feld | Text |
|---|---|
| Wortmarke, `aria-label` | Hotel-Pension Pastow – zum Seitenanfang |
| Wortmarke oben / unten | HOTEL-PENSION / Pastow |
| Link 1 | Zimmer → `#zimmer` |
| Link 2 | Frühstück → `#fruehstueck` |
| Link 3 | Lage → `#lage` |
| Button (nur Handy) | Anrufen · `aria-label`: „Anrufen: 038204 14310“ `[PRÜFEN: Telefonnummer]` |
| Button | Anfragen → `#anfrage` |

#### HERO `#hero` (in `main#top`)
| Feld | Text |
|---|---|
| Section `aria-label` | Willkommen in der Hotel-Pension Pastow |
| Satz 1 (`.ph-a`) | Die Stadt / ist *laut.* |
| Satz 2 (`.ph-b`) | Sechs Kilometer / Luftlinie *weiter …* |
| Satz 3 (`.ph-c`, Deko, `aria-hidden`) | Stil*l*. |
| Scroll-Hinweis (`#hint`) | Scrollen – und leiser werden |
| Zähler-Kicker (`.meter`) | Rostock-Zentrum · Luftlinie |
| Zähler-Einheit | km (Wert läuft 0,0 → 6,0) |
| **H1** | Hotel-Pension Pastow `<span>`Ruhige Pension mit Frühstück · bei Rostock`</span>` |
| Button 1 | Zimmer anfragen → `#anfrage` |
| Button 2 | Die Zimmer ansehen → `#zimmer` |
| Stillhalte-Detail (`#hush`) | Hören Sie das? Genau. |
| Lärmwörter | unverändert (Deko, `aria-hidden`) |

Zu Satz 2: Im Prototyp steht „Sechs Kilometer / *weiter …*“. Ich habe „Luftlinie“ ergänzt, weil Entfernungen nur mit diesem Zusatz stehen sollen. Falls die Zeile zu lang wirkt, siehe „Für Kollegen“.

#### 01 Das Haus `#haus` *(neuer Anker)*
| Feld | Text |
|---|---|
| Kicker links | 01 — Das Haus |
| Kicker rechts | Pastow · Gemeinde Broderstorf |
| H2 (sr-only) | Das Haus: privat geführte Pension in Pastow bei Rostock |
| Fließtext (`#words`, Wörter leuchten nacheinander auf) | Eine kleine, privat geführte Pension mit Frühstück bei Rostock. Fünfzehn Zimmer und ein Familienapartment in Pastow. Ein Garten mit Terrasse. Ein Frühstück, das unsere Gäste immer wieder loben. Und abends: *nichts als Stille.* |

- `[PRÜFEN: „Fünfzehn Zimmer und ein Familienapartment“]` – nur mvp.de/hotel.de, Booking zeigt 2 Zimmertypen.
- „privat geführt“ = Booking („Von einem privaten Gastgeber geführt“). „familiengeführt“ (04-seo) nur, wenn der Inhaber das bestätigt – hotel.de sagt „Familien-Pension“ → `[PRÜFEN: familiengeführt?]`.
- „am Rand von Pastow“ aus dem Prototyp gestrichen: nicht belegt.

#### 02 Was Gäste sagen `#bewertungen` *(neuer Anker)*
| Feld | Text |
|---|---|
| Kicker links | 02 — Was Gäste sagen |
| Kicker rechts | Booking.com · Stand 20.12.2026 |
| Riesenzahl (Deko, `aria-hidden`) | 8,9 |
| H2 (sr-only) | Gästebewertung: 8,9 von 10 auf Booking.com |
| Lead | von 10 Punkten auf Booking.com, vergeben in **436 Bewertungen** (Stand 20.12.2026). Am häufigsten loben unsere Gäste: |
| Liste (`#praise`) | Das Frühstück · Die Freundlichkeit · Die Sauberkeit · Die Ruhe · Die schnelle Anbindung an Rostock |
| Etikett je Zeile | häufig genannt |
| Herkunftshinweis (klein, unter der Liste) | Die Note stammt von Booking.com. Die Lobpunkte sind unsere Zusammenfassung der Gästebewertungen, keine wörtlichen Zitate. `[PRÜFEN: Satz zur Prüfung durch Booking – z. B. „Bei Booking.com können nur Gäste bewerten, die dort gebucht und übernachtet haben.“ – vor Livegang auf booking.com gegenprüfen]` |
| Link | Bewertungen auf Booking.com ansehen → `[FEHLT: Booking-Link ohne Partnerkennung]`, `target="_blank" rel="noopener"` |
| Platz für Zitate | `[FEHLT: wörtliche Gästestimmen mit Quelle und Freigabe]` – bis dahin Feld ausblenden |

- Zahl 8,9 und 436 vor Livegang neu abfragen. Kein `aggregateRating`, keine Sterne.
- Etikett „Gästelob“ aus dem Prototyp → „häufig genannt“ (ehrlicher, weil Zusammenfassung).

#### 03 Zimmer `#zimmer`
| Feld | Text |
|---|---|
| Kicker links | 03 — Zimmer |
| Kicker rechts | 15 Zimmer + Familienapartment `[PRÜFEN]` |
| H2 | `<span class="kicker">`Zimmer in Pastow bei Rostock`</span>` Zimmer, in denen / man *ausschläft.* |
| Lead (neu, unter H2) | Zwei Zimmerarten, alle Nichtraucherzimmer mit eigenem Bad. Die oberen Etagen erreichen Sie über die Treppe, einen Aufzug gibt es nicht. |

**I – Doppelzimmer** (H3: „Doppelzimmer“)
| dt | dd |
|---|---|
| Größe | 15 m² |
| Gäste | bis 2 Personen |
| Bad | Dusche, WC, Föhn, Pflegeprodukte |
| Dazu | Flachbild-TV, Schreibtisch, Schalldämmung, WLAN |
| Preis | `[FEHLT: Preis pro Nacht vom Gastgeber]` |
| Link | Frühstück dazubuchen → `#fruehstueck` |

**II – Familienzimmer** (H3 sichtbar: „Familien&shy;zimmer“, sr-only-Zusatz: „ für bis zu 4 Personen, 60 m²“)
| dt | dd |
|---|---|
| Größe | 60 m² |
| Gäste | bis 4 Personen |
| Küche | Küchenzeile mit Kühlschrank, Herdplatte, Toaster, Kaffeemaschine, Wasserkocher |
| Dazu | Schlafsofa, Essbereich, Dusche/WC, Flachbild-TV |
| Preis | `[FEHLT: Preis pro Nacht vom Gastgeber]` |
| Satz darunter (optional) | Viel Platz für Familien bei Rostock – mit eigener Küchenzeile für das Abendbrot. |
| Link | Familienzimmer anfragen → `#anfrage` (Formular mit „Familienzimmer“ vorauswählen) |

Bild-Platzhalter: „Doppelzimmer · Foto folgt“, „Familienzimmer · Foto folgt“.
- `[FEHLT: Einzelzimmer ja/nein]` – alte Seite nennt „Einzel- und Doppelzimmer“ (Suchausschnitt), Booking nicht. Erst nach Bestätigung als III ergänzen.
- `[PRÜFEN: Familienzimmer = Familienapartment?]` – Booking „Familienzimmer 60 m², bis 4“, alte Seite „Familien-Apartment für 4 Erwachsene“, ein Portal „bis 7 Personen“.

#### 04 Der Morgen `#fruehstueck`
| Feld | Text |
|---|---|
| Kicker links | 04 — Der Morgen |
| Kicker rechts | Garni · Zimmer mit Frühstück, ohne Restaurant |
| H2 | `<span class="kicker">`Frühstück in der Pension`</span>` Der Tag fängt / *langsam* an. |
| Lead | Das Frühstück ist das, was unsere Gäste in ihren Bewertungen am häufigsten hervorheben. Sie können Ihr Zimmer mit oder ohne Frühstück buchen. |
| Detailzeile | `[PRÜFEN: Frühstücksbuffet?]` · `[FEHLT: Frühstückszeiten]` · `[FEHLT: Preis pro Person]` |
| H3 | Danach: Garten, / Terrasse, *Zeit.* |
| Text | Kostenfreies WLAN im ganzen Haus, ein kostenfreier Parkplatz am Haus und eine Bar für den Abend. Die Zimmer werden täglich gereinigt. |

- Die Detailzeile wird nach Bestätigung z. B.: „Frühstücksbuffet täglich von [Zeit] bis [Zeit] · [Preis] € pro Person“. Die in Suchtreffern genannten „7:00–9:30 Uhr“ sind unbelegt, nicht verwenden.
- „im ganzen Haus“ → `[PRÜFEN]`, Booking sagt nur „kostenloses WLAN“. Notfalls streichen.

#### 05 Garten `#garten` *(neuer Anker)*
| Feld | Text |
|---|---|
| Kicker (neu, über H2) | Garten & Terrasse |
| H2 | Hier hört man / den *Morgen.* |
| Lead | Ländlich und ruhig in Mecklenburg. Und trotzdem schnell in Rostock, in Warnemünde oder am Strand von Markgrafenheide. |
| Bild-Platzhalter | Garten & Terrasse · Foto folgt |

„am Meer“ aus dem Prototyp ersetzt: Ostsee nur als Ausflugsziel nennen (04-seo).

#### 06 Lage `#lage` (dunkler Abschnitt)
| Feld | Text |
|---|---|
| Kicker links | 06 — Lage |
| Kicker rechts | Entfernungen ca., Luftlinie |
| H2 | `<span class="kicker">`Lage: Pastow bei Rostock`</span>` Still. Aber nie / *weit weg.* |
| Lead (neu) | Pastow gehört zur Gemeinde Broderstorf und liegt östlich von Rostock. Von hier aus sind Sie schnell in der Hansestadt und machen Ausflüge an die Ostsee. |
| Skala `aria-label` | Entfernungen ab der Pension, ca., Luftlinie |
| Stopp 0 | 0 · Pastow · die Pension |
| Stopp 1 | ca. 6 km · Rostock-Zentrum |
| Stopp 2 | ca. 13 km · Strand Markgrafenheide |
| Stopp 3 | ca. 14 km · Warnemünde |
| Stopp 4 | ca. 18 km · Graal-Müritz |
| Fußnote unter Skala | Alle Angaben gerundet und in Luftlinie. Über die Straße ist der Weg länger. `[FEHLT: Fahrzeiten mit dem Auto, z. B. „ca. X Minuten bis Rostock-Zentrum“]` |
| H3 (statt h4) | Adresse |
| Text | Hotel-Pension Pastow · Alte Schulstraße 36a · 18184 Broderstorf, OT Pastow |
| H3 | Mit dem Auto |
| Text | Kostenfreier Privatparkplatz am Haus. Route planen → Google-Maps-Link (`target="_blank" rel="noopener"`) |
| H3 | Mit dem Bus |
| Text | Linie 123 ab Rostock Hauptbahnhof Richtung Broderstorf, Haltestelle „Pastow, Alte Schulstraße“. `[PRÜFEN: Linie, Haltestelle und Fahrzeit (ca. 15 Min.) im aktuellen Fahrplan]` |
| Link | Jetzt anfragen → `#anfrage` |

- „ca.“ vor den km-Werten: Der Kicker sagt es schon; wenn es optisch stört, nur im Kicker lassen. „Luftlinie“ muss in Kicker + Fußnote + aria-label stehen bleiben.

#### 07 Ankommen + Anfrage `#anfrage`
**Kontaktblock**
| Feld | Text |
|---|---|
| Kicker links | 07 — Ankommen |
| Kicker rechts | Direkt beim Gastgeber anfragen |
| H2 | `<span class="kicker">`Zimmer direkt anfragen`</span>` Kommen Sie / *zur Ruhe.* |
| dt Telefon | 038204 14310 `[PRÜFEN]` (`tel:`-Link erst nach Bestätigung scharf) |
| dt E-Mail | `[FEHLT: E-Mail-Adresse]` |
| dt Check-in | 14:00 – 18:00 Uhr · bitte Ankunftszeit vorher mitteilen |
| dt Check-out | bis 11:00 Uhr |
| dt Gut zu wissen | Keine Haustiere · Zimmer nur über Treppen erreichbar, nicht barrierefrei · keine Klimaanlage · Check-in ab 18 Jahren |
| Button 1 | Anrufen |
| Button 2 | Route planen |

„Keine Junggesellenabschiede oder ähnliche Feiern“ (Booking-Hausregel) bewusst nicht auf der Seite – wirkt abweisend; bei Bedarf in die Bestätigungsmail.

**Live-Status (`#status`, Europe/Berlin)**
| Zustand | `stTxt` (fett) | `stSub` (klein) |
|---|---|---|
| vor 14 Uhr | Check-in heute ab 14 Uhr | in {X Std. Y Min.} · bis 18 Uhr |
| 14–18 Uhr | Check-in läuft gerade | noch {X Std. Y Min.} · bitte Ankunftszeit vorher mitteilen |
| nach 18 Uhr | Check-in wieder morgen ab 14 Uhr | Check-in täglich 14–18 Uhr · Check-out bis 11 Uhr |
| ohne JS (Startwert im HTML) | Check-in täglich 14–18 Uhr | Bitte Ankunftszeit vorher mitteilen |
| Betriebsferien `[PRÜFEN]` | Wir machen gerade Betriebsferien | Ab {Datum} sind wir wieder für Sie da. Anfragen beantworten wir danach. |

Betriebsferien: Nur einbauen, wenn der Inhaber Zeitraum und Wortlaut bestätigt. Laut einem einzigen Suchausschnitt 23.12.2026–10.01.2027 `[PRÜFEN]` – also ab übermorgen. Bis zur Bestätigung den Zustand im Code deaktiviert lassen.

**Formular `form.ask`**
| Feld | Label | Platzhalter / Optionen | Pflicht |
|---|---|---|---|
| `an` | Anreise | (Datumsfeld) | ja |
| `ab` | Abreise | (Datumsfeld) | ja |
| `zi` | Zimmer | Doppelzimmer · Familienzimmer | ja |
| `pe` | Gäste | 1 · 2 · 3 · 4 | ja |
| `fr` *(neu)* | Frühstück | Mit Frühstück · Ohne Frühstück · Weiß ich noch nicht | nein |
| `name` | Name | Vor- und Nachname | ja |
| `kontakt` | E-Mail oder Telefon | So erreichen wir Sie | ja |
| `nachricht` *(neu)* | Nachricht (optional) | z. B. ungefähre Ankunftszeit | nein |
| `datenschutz` *(neu, Checkbox)* | Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr in der Datenschutzerklärung (Link `/datenschutz/`). | – | ja |
| Button | Unverbindlich anfragen | | |
| Hinweis unter Button | Ohne Portal, direkt beim Gastgeber. Die Anfrage ist noch keine Buchung – wir melden uns mit einem Angebot. `[FEHLT: Vorteil bei Direktbuchung? Nur nennen, wenn es ihn gibt]` |

`[PRÜFEN: Checkbox-Text mit Rechtstexte-Kollegen abstimmen]` – Formulierung ist ein Vorschlag, kein Rechtstext.

**Fehlermeldungen (unter dem jeweiligen Feld, `aria-describedby`)**
| Fall | Text |
|---|---|
| Anreise leer | Bitte wählen Sie Ihren Anreisetag. |
| Abreise leer | Bitte wählen Sie Ihren Abreisetag. |
| Anreise in der Vergangenheit | Der Anreisetag liegt in der Vergangenheit. Bitte wählen Sie ein späteres Datum. |
| Abreise ≤ Anreise | Die Abreise muss mindestens einen Tag nach der Anreise liegen. |
| Doppelzimmer + 3 oder 4 Gäste | Ein Doppelzimmer ist für höchstens 2 Personen. Für 3 oder 4 Personen passt das Familienzimmer. |
| Name leer | Bitte geben Sie Ihren Namen an. |
| Kontakt leer | Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an, damit wir antworten können. |
| Kontakt ungültig | Das sieht noch nicht nach einer E-Mail-Adresse oder Telefonnummer aus. Bitte prüfen Sie die Angabe. |
| Datenschutz nicht angehakt | Bitte bestätigen Sie, dass wir Ihre Angaben für die Anfrage verwenden dürfen. |
| Sammelmeldung oben (bei mehreren Fehlern) | Bitte prüfen Sie die markierten Felder. |
| Versand fehlgeschlagen | Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es noch einmal oder rufen Sie uns an: 038204 14310 `[PRÜFEN]`. |

**Danke-Meldung (ersetzt das Formular, Fokus darauf setzen, `role="status"`)**
| Feld | Text |
|---|---|
| Überschrift | Vielen Dank für Ihre Anfrage! |
| Text | Wir haben sie erhalten und melden uns bei Ihnen `[FEHLT: Antwortzeit, z. B. „in der Regel innerhalb eines Tages“ – nur wenn der Gastgeber das zusagt]`. Bis dahin ist noch nichts gebucht. |
| Link | Zurück zum Seitenanfang → `#top` |

(„Vielen Dank für Ihre Anfrage!“ ist der Titel der Danke-Seite der alten Website – laut Suchausschnitt.)

#### Footer
| Feld | Text |
|---|---|
| Riesen-Wortmarke (Deko, `aria-hidden`) | Pastow |
| Adresszeile (NAP, genau so wie im Google-Profil) | Hotel-Pension Pastow · Alte Schulstraße 36a · 18184 Broderstorf (OT Pastow) · Telefon 038204 14310 `[PRÜFEN]` |
| Links | Impressum → `/impressum/` · Datenschutz → `/datenschutz/` |
| Prototyp-Hinweis | **entfernen**, sobald Farben/Wortmarke freigegeben sind. Bis dahin (Demo): „Entwurf · Farben, Schriften und Wortmarke sind ein Vorschlag und noch nicht mit dem Gastgeber abgestimmt.“ |

#### Handy-Daumenleiste `nav.mbar`
| Feld | Text |
|---|---|
| `aria-label` | Schnellzugriff |
| Links | Anrufen · Route · Anfragen |

#### Alt-Texte und Deko
| Element | Alt / ARIA |
|---|---|
| Canvas-Wellen, Lärmwörter, „Still.“, Sonne, Riesen-„8,9“, Riesen-„Pastow“, Cursor, `#hush` | `aria-hidden="true"` bzw. `alt=""` |
| Doppelzimmer (Foto folgt) | Doppelzimmer mit Doppelbett und Schreibtisch in der Hotel-Pension Pastow *(an Foto anpassen)* |
| Familienzimmer | Familienzimmer mit Küchenzeile, Schlafsofa und Essbereich *(an Foto anpassen)* |
| Frühstück | Gedeckter Frühstückstisch in der Pension *(konkret beschreiben, was zu sehen ist; „Buffet“ nur, wenn eins zu sehen ist)* |
| Garten & Terrasse | Garten und Terrasse der Pension in Pastow bei Rostock *(Tageszeit/Licht ergänzen, wenn sichtbar)* |
| Haus außen (optional) | Die Hotel-Pension Pastow von der Alten Schulstraße aus |
| Solange Platzhalter | Fläche ist Deko (`aria-hidden`), Beschriftung „Foto folgt“ sichtbar |

Dateinamen: siehe 04-seo, Abschnitt 8.

---

### SEITE: Impressum `/impressum/` (Gerüst, kein Rechtstext)
| Feld | Text |
|---|---|
| `<title>` | Impressum – Hotel-Pension Pastow |
| Meta | Pflichtangaben der Hotel-Pension Pastow, Alte Schulstraße 36a, 18184 Broderstorf. |
| robots | noindex, follow |
| H1 | Impressum |
| Block Anbieter | Hotel-Pension Pastow · `[FEHLT: Inhaber/in, Rechtsform]` · Alte Schulstraße 36a · 18184 Broderstorf |
| Block Kontakt | Telefon: `[PRÜFEN: 038204 14310]` · E-Mail: `[FEHLT]` |
| Block Register/Steuer | `[FEHLT: ggf. Handelsregister, USt-IdNr. – nur falls vorhanden]` |
| Block weitere Pflichtangaben | `[FEHLT: Rechtstext vom Rechtstexte-Kollegen bzw. Generator nach Angaben des Inhabers]` |
| Link | Zurück zur Startseite → `/` |

### SEITE: Datenschutz `/datenschutz/` (Gerüst, kein Rechtstext)
| Feld | Text |
|---|---|
| `<title>` | Datenschutz – Hotel-Pension Pastow |
| robots | noindex, follow |
| H1 | Datenschutzerklärung |
| Inhalt | `[FEHLT: Datenschutzerklärung – muss mindestens abdecken: Verantwortlicher, Hosting, Anfrageformular, Link zu Google Maps (extern), lokal eingebundene Schriften, keine Cookies/Tracking (falls so umgesetzt). Erstellt vom Rechtstexte-Kollegen nach Angaben des Inhabers.]` |
| Link | Zurück zur Startseite → `/` |

---

## Quellen
- 01-recherche.md: Name mit Bindestrich, Adresse, Zimmerdaten (Booking), Ausstattung, Hausregeln (Check-in 14–18, Check-out 11, keine Haustiere, Mindestalter 18, Treppen), nicht barrierefrei/keine Klimaanlage (hotel.de/HRS), Luftlinien, Bus 123 (Portaltext), Lobthemen, „privater Gastgeber“.
- 02-social-media.md: Sie-Form, Ton; „Vielen Dank für Ihre Anfrage!“ (Titel Danke-Seite alt, Suchausschnitt); Betriebsferien 23.12.–10.01. (nur Suchausschnitt).
- 03-design.md + Prototyp: Abschnitte, IDs, Satzmuster, Live-Status-Logik.
- 04-seo.md: Title, Meta, OG, H-Struktur mit Kicker in H2, neue Anker, Alt-Text-Regeln, Entfernungsregel, Bewertungshinweis.
- Booking-Note 8,9 / 436: Booking.com, Stand 20.12.2026 (laut 01/02/04).

## Unsicher / Platzhalter (vollständige Liste)
1. `[PRÜFEN: Telefon 038204 14310]` – Nav, Kontakt, Fehlermeldung, Footer, Impressum, Daumenleiste
2. `[FEHLT: E-Mail-Adresse]` – Kontakt, Impressum, Formularziel
3. `[PRÜFEN: 15 Zimmer + Familienapartment]` – Haus-Text, Zimmer-Kicker
4. `[PRÜFEN: familiengeführt?]` – bisher „privat geführt“ (Booking)
5. `[PRÜFEN: Prüfsatz zu Booking-Bewertungen]` – Bewertungsblock
6. `[FEHLT: Booking-Link ohne Partnerkennung]`
7. `[FEHLT: Gästezitate mit Freigabe]`
8. `[FEHLT: Preise DZ und Familienzimmer]`
9. `[FEHLT: Einzelzimmer ja/nein]`
10. `[PRÜFEN: Familienzimmer = Familienapartment, Belegung]`
11. `[PRÜFEN: Frühstücksbuffet]` · `[FEHLT: Frühstückszeiten]` · `[FEHLT: Frühstückspreis]`
12. `[PRÜFEN: WLAN „im ganzen Haus“]`
13. `[FEHLT: Fahrzeiten Auto]`
14. `[PRÜFEN: Bus 123, Haltestelle, ca. 15 Min.]`
15. `[PRÜFEN: Betriebsferien 23.12.2026–10.01.2027 + Wortlaut]`
16. `[FEHLT: Vorteil bei Direktbuchung]`
17. `[FEHLT: Antwortzeit auf Anfragen]`
18. `[PRÜFEN: Einwilligungstext Formular]`
19. `[FEHLT: Impressum-Angaben: Inhaber/in, Rechtsform, ggf. Register/USt-IdNr.]`
20. `[FEHLT: Datenschutzerklärung]`
21. `[FEHLT: Domain]` (für canonical/OG, siehe 04-seo)
22. `[FEHLT: alle Fotos]` – Alt-Texte erst final, wenn Bilder da sind

## Für Kollegen
- **Webentwickler:** Neue Formularfelder `fr`, `nachricht`, `datenschutz` (Checkbox) und Pflichtfeld-Logik ergänzt; Fehlertexte per `aria-describedby`, Danke-Meldung mit `role="status"` und Fokus. Formular „Familienzimmer“ vorauswählen, wenn man über „Familienzimmer anfragen“ kommt. Neuer Zustand „Betriebsferien“ im Live-Status nur hinter einem Schalter, standardmäßig aus. Startwert des Status im HTML auf „Check-in täglich 14–18 Uhr“ ändern (der jetzige „heute“ stimmt ohne JS nicht immer). H3-Zusatz beim Familienzimmer als sr-only. Lage-`h4` → `h3`.
- **Designer:** Hero-Satz 2 ist jetzt „Sechs Kilometer / Luftlinie *weiter …*“. Wenn das die Typo bricht, Alternative: „Sechs Kilometer / *weiter …*“ unverändert lassen und sich auf den Zähler-Kicker „Luftlinie“ direkt darunter stützen (04-seo hält das für vertretbar) – Entscheidung bei Tim. Neue Kurz-Leads in Zimmer (03) und Lage (06) brauchen Platz unter der H2.
- **SEO:** „familiengeführte“ in sr-only-H2 und JSON-LD-description durch „privat geführte“ ersetzt bzw. vorgeschlagen, bis bestätigt – bitte im JSON-LD gleichziehen. Hauptbegriff steht in H1, Haus-Text und Title/Meta.
- **Rechtstexte:** Einwilligungs-Checkbox und Bewertungs-Herkunftshinweis (§ 5b UWG) prüfen.
- **Vertrieb:** Gut im Gespräch abfragbar: Antwortzeit auf Anfragen und ob es einen Direktbuchungsvorteil gibt – beides würde den Formularblock deutlich stärker machen.

## Nachtrag Chef 2026-12-20: Hero geändert
Tim hat den Lärm-Hero verworfen. Neuer Hero (gebaut): „Rostock in 6 km Luftlinie. / *Ruhe ab der Haustür.*“, Buttons „Zimmer anfragen“ / „Die Zimmer“. Die alten Hero-Sätze oben gelten nicht mehr.
