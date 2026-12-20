# 06 – Recht-Check: Hotel-Pension Pastow (Demo-Website)
Stand: 2026-12-20 · von: Rechts-Checker
Grundlage: 00-briefing, status, 01-recherche, 04-seo, 04-texte, 05-website, brauche-vom-kunden, Code in `website/` (index.html, impressum.html, datenschutz.html, js/main.js, css/style.css, fonts/, bilder/)

> Kurz: Technisch ist die Seite sehr datenschutzfreundlich gebaut (keine externen Dienste, keine Cookies, Schriften lokal, Maps nur als Link). **Rot** sind die Punkte, die nur der Inhaber liefern kann: Impressum-Angaben, E-Mail, bestätigte Telefonnummer, Datenschutzerklärung und Foto-Rechte. Für die **Demo beim Pitch** ist der Stand in Ordnung. **Online gehen** darf die Seite erst, wenn alle roten Punkte erledigt sind.

## Ergebnis

### Ampel-Übersicht

| # | Punkt | Ampel | Was zu tun ist | Wer liefert |
|---|---|---|---|---|
| 1 | Impressum vorhanden, erreichbar | grün | Link im Footer auf jeder Seite, 1 Klick, eigene Seite. Passt. | – |
| 2 | Impressum Pflichtangaben | **rot** | Inhaber/in bzw. Firma + Rechtsform, E-Mail, bestätigte Telefonnummer fehlen. Ggf. Register und USt-IdNr. | Kunde (Angaben) → Generator → Webentwickler |
| 3 | Datenschutzerklärung | **rot** | Bisher nur ein Gerüst. Muss Verantwortlichen, Hosting, Anfrage (mailto), Kontakt per Telefon/E-Mail, Maps-Link, lokale Schriften und Betroffenenrechte abdecken. | Generator (nach Angaben von Kunde + Tim) → Webentwickler |
| 4 | Externe Dienste / Cookie-Banner | grün | Keine CDNs, keine Google Fonts, kein Tracking, kein Cookie, kein localStorage. Maps nur als Link. **Kein Cookie-Banner nötig**, solange das so bleibt. | Webentwickler (beibehalten) |
| 5 | Schriften | gelb | Lokal gehostet, SIL Open Font License: Nutzung erlaubt. Lizenzdatei fehlt im Ordner `fonts/`. | Webentwickler |
| 6 | Anfrageformular / Einwilligungstext | gelb | Checkbox „Ich bin einverstanden …“ ist für eine Zimmeranfrage nicht nötig und eher irreführend. Besser: Hinweistext ohne Checkbox. Details unten. | Webentwickler (Text aus 04-texte anpassen) |
| 7 | HTTPS / Hosting | gelb | HTTPS ist bei Netlify Standard. Hoster in der Datenschutzerklärung nennen, AVV abschließen. | Tim (Hoster + AVV), Generator |
| 8 | Bewertung Booking 8,9 (§ 5b Abs. 3 UWG) | gelb | Quelle und Datum stehen schon da. Es fehlt der Satz, **ob und wie** geprüft wird, dass die Bewertungen von echten Gästen stammen, plus der Link. Details unten. | Webentwickler (nach Prüfung des Booking-Satzes), Kunde (Link + Freigabe) |
| 9 | Bildrechte | **rot** (vor Livegang) | Derzeit keine Fotos (nur „Foto folgt“) = kein Risiko. Booking-Fotos **nur mit schriftlicher Erlaubnis** des Inhabers verwenden, und nur, wenn er selbst die Rechte hat (Fotograf?). Personen auf Fotos: Einwilligung. | Kunde |
| 10 | Eigene Gestaltung (Wortmarke, Favicon, OG-Bild, Texte) | grün | Selbst erstellt, keine fremden Logos. Booking-Logo **nicht** einbauen, nur den Namen im Text. Nutzungsrechte an der Gestaltung im Vertrag mit dem Kunden regeln. | Tim (Vertrag) |
| 11 | Preise (PAngV) | grau / gelb, sobald Preise kommen | Aktuell keine Preise auf der Seite. Wenn sie kommen: Gesamtpreise inkl. MwSt., klar was enthalten ist. Details unten. | Kunde (Preise, Steuer/Abgabe) → Texter → Webentwickler |
| 12 | Shop-Pflichten (AGB, Widerruf, „zahlungspflichtig bestellen“) | grün (nicht nötig) | Kein Online-Abschluss, nur unverbindliche Anfrage. Kein Bestell-Button nötig. Für Übernachtungen besteht ohnehin **kein Widerrufsrecht** (§ 312g Abs. 2 Nr. 9 BGB). Storno-Bedingungen gehören ins Angebot des Gastgebers. | Kunde (Storno-Regeln für Angebote) |
| 13 | Verbraucherstreitbeilegung (§ 36 VSBG) | gelb | Hinweis nur Pflicht, wenn am 31.12. des Vorjahres **mehr als 10 Beschäftigte**. Den alten Link zur EU-OS-Plattform **nicht** mehr einbauen (Plattform ist seit Juli 2025 abgeschaltet). | Kunde (Mitarbeiterzahl) → Generator |
| 14 | Barrierefreiheit (BFSG) | gelb | Kleinstunternehmen (unter 10 Beschäftigte **und** max. 2 Mio. € Umsatz/Bilanz) sind ausgenommen. Die Seite ist ohnehin gut zugänglich gebaut (05-website). | Kunde (Mitarbeiterzahl) |
| 15 | Angaben zum Betrieb (keine Sterne, „Luftlinie“, keine Garantien) | grün | Keine Sterne, kein `aggregateRating`, Entfernungen als Luftlinie gekennzeichnet. So lassen. | – |
| 16 | Demo-Kennzeichnungen | gelb (vor Livegang) | Alle „Fehlt/Prüfen“-Etiketten, der Footer-Satz „Entwurf · Farben …“, der Demo-Hinweis im Formular und der Impressum-Hinweis „Gerüst“ müssen vor dem Livegang raus. | Webentwickler |
| 17 | Telefonnummer | **rot** | 038204 14310 stammt nur aus einem Fremdportal, steht aber als aktiver `tel:`-Link und im Impressum. Für die Demo ok (markiert), live nur nach Bestätigung. | Kunde |

---

### Details zu den Punkten

#### 2 · Impressum (§ 5 DDG) – was rein muss
Für eine Pension (Beherbergungsbetrieb) ohne Sonderzulassung sind das typischerweise:
- **Name** des Inhabers/der Inhaberin bzw. Firma **mit Rechtsform** (z. B. „Max Muster, Einzelunternehmer“, „… e. K.“, „… GbR (Gesellschafter: …)“, „… GmbH, vertreten durch Geschäftsführer …“). „Hotel-Pension Pastow“ allein reicht nicht.
- **Ladungsfähige Anschrift:** Alte Schulstraße 36a, 18184 Broderstorf (OT Pastow) – kein Postfach. Nur übernehmen, wenn das auch die Anschrift des Betreibers ist.
- **Schnelle Kontaktaufnahme:** E-Mail-Adresse **Pflicht**, dazu Telefon (bestätigt).
- **Handelsregister** + Registergericht + Nummer – nur falls eingetragen (e. K., GmbH, OHG/KG usw.).
- **USt-IdNr.** – nur falls vorhanden. Die Steuernummer gehört **nicht** ins Impressum.
- **Aufsichtsbehörde** – nur nötig, wenn die Tätigkeit eine behördliche Erlaubnis braucht. Reine Beherbergung mit Frühstück: meist nur Gewerbeanmeldung, also nicht nötig. **Klären:** Die „Bar“ (laut Booking) – wird Alkohol auch an Nicht-Hausgäste ausgeschenkt? Dann ggf. Gaststättenerlaubnis und Behörde angeben. Kammer: IHK-Zugehörigkeit muss nicht ins Impressum.
- **Verbraucherstreitbeilegung** (siehe Punkt 13): Satz nur, wenn > 10 Beschäftigte; viele Generatoren fügen freiwillig „Wir nehmen nicht an Streitbeilegungsverfahren teil“ ein – das ist unschädlich.
- **Nicht nötig:** „Verantwortlich nach § 18 Abs. 2 MStV“ (keine journalistischen Inhalte), Haftungsausschluss-Textblöcke (bringen rechtlich nichts, schaden aber auch nicht).
- Optional, mit Zustimmung von Tim: „Website: Tim Martens“ – **ohne** Tims Anschrift oder private Telefonnummer.

#### 3 · Datenschutzerklärung – was sie abdecken muss (Stand des Codes)
Geprüft im Code: Beim Laden entsteht keine Anfrage an fremde Server (auch laut Test in 05-website). Daraus folgt für den Generator (z. B. e-recht24 Premium oder IT-Recht-Kanzlei), welche Bausteine anzukreuzen sind:
1. **Verantwortlicher:** Name, Anschrift, E-Mail, Telefon (wie Impressum).
2. **Hosting:** Anbieter (z. B. Netlify, Sitz USA → Drittlandübermittlung, Grundlage z. B. EU-US Data Privacy Framework – **vor Auswahl prüfen, ob der Hoster dort gelistet ist**) oder ein Hoster mit Servern in der EU. Server-Logfiles (IP, Zeit, Browser), Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO, Speicherdauer.
3. **Anfrage über das Formular:** Technisch erzeugt das Formular **nur eine E-Mail im Mailprogramm des Gastes** (mailto), die Website speichert und überträgt nichts selbst. Dann: Verarbeitung der Anfrage per E-Mail, Rechtsgrundlage **Art. 6 Abs. 1 lit. b DSGVO** (Anbahnung des Beherbergungsvertrags), Speicherdauer, E-Mail-Anbieter des Gastgebers.
   - **Wichtig:** Wird später ein Formulardienst (z. B. Netlify Forms) genutzt, muss das zusätzlich hinein (Auftragsverarbeitung, ggf. USA).
4. **Kontakt per Telefon/E-Mail:** eigener kurzer Baustein.
5. **Link zu Google Maps:** Daten gehen erst nach Klick an Google. Kurzer Hinweis genügt; kein Einbettungs-Baustein nötig.
6. **Schriften:** lokal eingebunden, keine Verbindung zu Google.
7. **Keine Cookies, keine Analyse, kein Tracking, keine Social-Media-Plugins.** Nur schreiben, solange es stimmt.
8. **Betroffenenrechte** (Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit, Beschwerde bei der Aufsichtsbehörde – für MV: Landesbeauftragter für Datenschutz und Informationsfreiheit Mecklenburg-Vorpommern).
9. **Nicht in die Website-Erklärung:** Gästedaten vor Ort (Meldeschein nach Bundesmeldegesetz, Buchungsdaten von Booking) – das ist ein eigenes Thema des Betriebs, nicht der Website. Kann der Inhaber separat regeln.

#### 6 · Formular – Einwilligungstext
Aktuell (index.html, Formular): Pflicht-Checkbox „Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr in der Datenschutzerklärung.“
- Für eine Zimmeranfrage ist die Rechtsgrundlage die **Vertragsanbahnung** (Art. 6 Abs. 1 lit. b DSGVO), keine Einwilligung. Eine Einwilligung kann der Gast jederzeit widerrufen – das passt nicht zu einer Anfrage, die bearbeitet werden muss. Viele Generatoren und Datenschützer raten deshalb: **Checkbox weglassen, Hinweistext stehen lassen.**
- **Vorschlag für den Webentwickler** (Text bitte mit dem Texter abstimmen):
  > Ihre Angaben verwenden wir nur, um Ihre Anfrage zu beantworten. Mehr dazu in der [Datenschutzerklärung](datenschutz.html).
  - Checkbox `datenschutz` entfernen, ebenso die Prüfung und die Fehlermeldung „Bitte bestätigen Sie …“ in `js/main.js`.
  - Wenn Tim/Kunde die Checkbox **trotzdem** behalten wollen, ist das kein Abmahnrisiko – dann aber Text „zur Kenntnis genommen“ statt „einverstanden“, z. B. „Ich habe die Datenschutzerklärung gelesen.“ und in der DSE lit. b als Grundlage nennen.
- Felder: Anreise, Abreise, Zimmer, Gäste, Frühstück, Name, E-Mail oder Telefon, Nachricht – alles für eine Anfrage nötig. Gut so. Keine Geburtsdaten, keine Adresse abfragen.
- Der Satz „Die Anfrage ist noch keine Buchung“ ist gut und sollte bleiben.

#### 8 · Booking-Bewertung (§ 5b Abs. 3 UWG und Irreführung)
Steht schon: „8,9 von 10 Punkten auf Booking.com, vergeben in 436 Bewertungen (Stand 20.12.2026)“ + „Die Note stammt von Booking.com. Die Lobpunkte sind unsere Zusammenfassung …, keine wörtlichen Zitate.“ Das ist schon sehr ordentlich.
Für den Livegang:
1. **Prüfsatz ergänzen:** Wer Bewertungen zugänglich macht, muss angeben, ob und wie sichergestellt ist, dass sie von echten Gästen stammen. Formulierungsvorschlag, wenn die Pension selbst nichts prüft:
   > Wir selbst prüfen die Bewertungen nicht. Bei Booking.com können nach Angaben von Booking.com nur Gäste bewerten, die über Booking.com gebucht und übernachtet haben.
   Den zweiten Satz **vor Livegang auf booking.com gegenprüfen** (Booking-Hilfeseite zu Gästebewertungen). Kann er nicht bestätigt werden: nur den ersten Satz + Link.
2. **Link** zur Booking-Seite ohne Partnerkennung, `rel="noopener"` (fehlt noch, Kunde).
3. **Zahl und Datum** vor Livegang neu abfragen und regelmäßig aktualisieren (04-seo: vierteljährlich). Veraltete, bessere Werte stehen lassen wäre irreführend.
4. **Lob-Liste** („häufig genannt“): nur Themen, die in den Booking-Bewertungen wirklich häufig vorkommen. Basis heute ist eine Booking-Zusammenfassung und Portaltexte (01-recherche). Vom Inhaber/aus dem Extranet bestätigen lassen, sonst kürzen.
5. **Keine** wörtlichen Gästezitate ohne Quelle, Datum und Freigabe; nichts umformulieren und als Zitat ausgeben; keine Bewertungen anderer Portale vermischen. Das Zitatfeld ist ausgeblendet – richtig so.
6. Booking-**Logo** nicht verwenden (Markenrecht), Name im Fließtext ist ok.

#### 9 · Bildrechte
- Heute: keine Fotos → kein Risiko.
- Booking-Fotos (bstatic.com) wurden vom Betrieb hochgeladen. Das heißt **nicht**, dass Tim sie nutzen darf. Nötig: schriftliche Erlaubnis des Inhabers (E-Mail genügt) **und** die Auskunft, wer die Fotos gemacht hat. Hat ein Fotograf sie gemacht, braucht es dessen Nutzungsrecht für die Website (manchmal nur für Portale lizenziert), ggf. Namensnennung.
- **Personen** (Gäste, Personal) auf Fotos: nur mit Einwilligung; im Zweifel Fotos ohne erkennbare Personen.
- **Stockfotos** (z. B. Ostsee, Rostock): nur mit Lizenz, Lizenznachweis im Kundenordner ablegen (`material/bild-lizenzen.md`). Stockbilder nicht so einsetzen, dass sie wie die Pension aussehen (Irreführung).
- KI-generierte Bilder: nicht als Fotos der Pension ausgeben.

#### 11 · Preise (Preisangabenverordnung), sobald welche kommen
- Gegenüber Gästen immer **Gesamtpreise** inkl. MwSt. und aller sonstigen Preisbestandteile („pro Zimmer und Nacht“ oder „pro Person und Nacht“ klar dazuschreiben).
- „ab … €“ ist zulässig, wenn der Preis tatsächlich buchbar ist und klar ist, wofür (z. B. „Doppelzimmer ab 80 € pro Nacht, ohne Frühstück“).
- Frühstück: Preis pro Person separat, wenn optional.
- **Übernachtungssteuer / Kurabgabe:** Booking weist eine Übernachtungssteuer aus. **Klären**, ob und in welcher Höhe sie in Broderstorf anfällt und wie der Gastgeber sie berechnet. Hinweis bei Preisen dann z. B. „zzgl. Übernachtungssteuer von … € pro Person und Nacht“ – genaue Formulierung im Generator/mit Steuerberater des Kunden abstimmen.
- Keine Kleinunternehmer-Formel übernehmen (gilt für Tim, nicht für die Pension – es sei denn, der Inhaber sagt es).
- Ein „Direktbuchungs-Vorteil“ nur nennen, wenn es ihn wirklich gibt (sonst Irreführung). Achtung: Booking-Verträge enthielten früher Bestpreisklauseln; der BGH hat die enge Klausel 2021 für unzulässig erklärt – das ist Sache des Inhabers, nur falls er fragt.

#### 5 · Schriften
- Cormorant Garamond und Manrope stehen unter der **SIL Open Font License 1.1**: Einbetten in Websites ist erlaubt, auch kommerziell.
- Lizenzbedingung: Lizenztext soll mitgegeben werden. **Webentwickler:** `website/fonts/OFL.txt` (je Schriftfamilie, Copyright-Zeile aus dem Original-Paket) ablegen. Kein Abmahnrisiko, aber sauber.

---

### Aufgabenliste für den Webentwickler (vor Livegang)
1. Impressum mit den Angaben des Kunden füllen (Text aus Generator), Hinweis „Gerüst …“ entfernen. Impressum-Link im Footer jeder Seite lassen.
2. Datenschutzerklärung aus dem Generator einsetzen; Bausteine wie in Abschnitt 3 (Hosting, mailto-Anfrage, Telefon/E-Mail, Maps-Link, lokale Schriften, keine Cookies, Betroffenenrechte).
3. Einwilligungs-Checkbox durch Hinweistext ersetzen (Abschnitt 6) – JS-Prüfung und Fehlermeldung mit anpassen.
4. Bewertungsblock: Prüfsatz einsetzen, Booking-Link ohne Partnerkennung, Zahl/Datum aktualisieren.
5. `tel:`-Links und Telefonangaben erst nach Bestätigung live lassen; `CONFIG.anfrageMail` und E-Mail im Kontaktblock/Impressum eintragen.
6. Alle Etiketten „Fehlt/Prüfen“, Footer-Satz „Entwurf · …“ und den Demo-Hinweis im Formular entfernen.
7. `fonts/OFL.txt` ergänzen.
8. Keine externen Einbindungen nachrüsten (keine eingebettete Karte, kein YouTube, kein Analytics, keine Google Fonts). Falls doch gewünscht: Zwei-Klick-Lösung bzw. Consent-Tool **und** Datenschutzerklärung anpassen – vorher mit mir/dem Chef klären.
9. Fotos erst einbauen, wenn Nutzungsrecht schriftlich vorliegt; Alt-Texte nach 04-seo.
10. HTTPS erzwingen (bei Netlify Standard, beim eigenen Hoster prüfen), auch für die neue Domain.
11. Preise (falls sie kommen) nur nach Abschnitt 11.

## Quellen
- Code geprüft: `website/index.html` (Links, Formular, Bewertungsblock, Footer), `website/impressum.html`, `website/datenschutz.html`, `website/js/main.js` (mailto, kein fetch/XHR, kein localStorage/Cookie), `website/css/style.css` (keine externen URLs), `website/fonts/` (9 woff2, keine Lizenzdatei), `website/bilder/LIESMICH.txt` (keine Fotos).
- 01-recherche (Booking-Daten, Bar, „privater Gastgeber“, Übernachtungssteuer, Foto-Herkunft), 04-seo (Bewertungen, kein aggregateRating, Maps-Link), 04-texte (Einwilligungstext, Impressum/DSE-Gerüst), 05-website (Test: keine externen Requests).
- Rechtliche Grundlagen aus Fachwissen, in dieser Sitzung nicht neu abgerufen: § 5 DDG, Art. 6/13 DSGVO, § 25 TDDDG, § 5b Abs. 3 UWG und Anhang zu § 3 Abs. 3 UWG, PAngV, § 312g Abs. 2 Nr. 9 BGB, § 36 VSBG, Abschaltung der EU-OS-Plattform (Juli 2025), BFSG (Kleinstunternehmen-Ausnahme), SIL OFL 1.1.

## Unsicher / Platzhalter
- Ob eine **Gaststättenerlaubnis** für die Bar besteht bzw. nötig ist (dann Aufsichtsbehörde ins Impressum) – nur der Kunde weiß das.
- Ob in Broderstorf eine **Übernachtungssteuer/Kurabgabe** gilt (Booking zeigt eine Steuer, Rechtsgrundlage unbekannt).
- Ob der gewählte Hoster unter dem EU-US Data Privacy Framework zertifiziert ist – vor der Auswahl prüfen.
- Booking-Satz „nur Gäste, die gebucht und übernachtet haben“: auf booking.com gegenprüfen.
- Mitarbeiterzahl (VSBG, BFSG) unbekannt.
- Rechtsform/Register/USt-IdNr. unbekannt.

## Für Kollegen
- **Texter:** Abweichung zu 04-texte: Ich empfehle, die Einwilligungs-Checkbox durch einen reinen Hinweistext zu ersetzen (Grund: Vertragsanbahnung statt Einwilligung). Bitte Formulierung im Ton der Seite anpassen und die Fehlermeldung „Datenschutz nicht angehakt“ streichen.
- **SEO:** Einverstanden mit „kein aggregateRating, keine Sterne“ – deckt sich mit meiner Einschätzung.
- **Webentwickler:** Aufgabenliste oben. Die Technik (keine Drittanbieter, lokale Schriften, Maps nur als Link) ist genau richtig – bitte beim Einbau von Fotos/Formulardienst nichts Externes nachladen.
- **Verträge/Angebot:** Im Vertrag mit der Pension regeln: Nutzungsrechte an Gestaltung/Wortmarke für den Kunden; Kunde liefert Impressum-/Datenschutzangaben und garantiert die Rechte an gelieferten Fotos; Rechtstext-Generator-Abo (z. B. e-recht24 / IT-Recht-Kanzlei) läuft auf den Kunden, damit Updates automatisch kommen.
- **Chef:** Für die Demo beim Pitch ist nichts zu tun – die Platzhalter sind sichtbar markiert. Vor dem Livegang müssen alle roten Punkte erledigt sein.

---

**Hinweis:** Dies ist keine Rechtsberatung, sondern eine Checkliste typischer Fehlerquellen. Bei Unsicherheit (z. B. Gaststättenerlaubnis, Übernachtungssteuer, Bewertungsdarstellung) sollte der Inhaber einen Anwalt, die IHK zu Rostock oder den DEHOGA Mecklenburg-Vorpommern fragen.
