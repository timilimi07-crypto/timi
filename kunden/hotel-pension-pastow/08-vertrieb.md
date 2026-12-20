# 08 – Vertrieb: Hotel-Pension Pastow
Stand: 2026-12-20 · von: Vertrieb
Grundlage: 00-briefing, 01-recherche, 05-website, 07-angebot, angebot/angebot.json, brauche-vom-kunden

> **Alles hier sind Entwürfe.** Nichts davon ist gesendet. Senden, anrufen und hinfahren entscheidet Tim.

## Ergebnis

### 0. Wann Kontakt aufnehmen? (Empfehlung)

Heute ist Sonntag, 20.12.2026. Laut einem einzigen Suchausschnitt hat die Pension **Betriebsferien vom 23.12.2026 bis 10.01.2027** `[PRÜFEN]`.

**Empfehlung: nicht vor den Ferien schreiben, sondern direkt danach.**
- Montag/Dienstag 21./22.12. sind die letzten Tage vor den Ferien und vor Weihnachten. Eine Werbe-Mail geht da unter oder liegt drei Wochen ungelesen im Postfach. Danach ist sie ganz unten.
- In der ersten Woche nach den Ferien (ab 11.01.2027) wird ohnehin das Jahr geplant: Saisonpreise, Fotos, Buchungen für Frühjahr und Sommer. Eine eigene Website passt da gut rein, und bis zur Saison (Ostern, Sommer) ist sie fertig (Ablauf im Angebot: ca. 3 Wochen).
- **Vorschlag:**
  - **Di, 12.01.2027, vormittags:** erste E-Mail mit PDF (Abschnitt 1). Nicht am 11.01. – am ersten Tag nach den Ferien ist das Postfach am vollsten.
  - **Fr, 15.01.2027:** Nachfassen nach 3 Tagen (Abschnitt 5a) – oder, wenn Tim lieber spricht, an diesem Tag anrufen (Abschnitt 3).
  - **Di, 19.01.2027:** Nachfassen nach 7 Tagen (Abschnitt 5b).
  - Besuch vor Ort (Abschnitt 4) jederzeit dazwischen, wenn ein Anruf gut lief oder keine E-Mail-Adresse zu finden ist.
- **Uhrzeit für Anruf oder Besuch:** werktags ca. 10:30–12:00 Uhr. Annahme, nicht geprüft: Frühstück ist dann vorbei, Check-in beginnt erst um 14 Uhr (Check-in 14–18 Uhr laut Booking). Nicht zwischen 14 und 18 Uhr – da kommen die Gäste an.
- **Falls die Betriebsferien nicht stimmen** (z. B. Anruf am 21.12. zeigt, dass offen ist): trotzdem nicht vor Weihnachten pitchen. Gleicher Plan ab 12.01.
- **Angebot anpassen, bevor es rausgeht:** Im PDF steht „Datum 20.12.2026, gültig bis 19.01.2027“. Bei Versand am 12.01. wäre das Angebot nach einer Woche abgelaufen. → In `angebot/angebot.json` `datum` auf **12.01.2027** und `gueltigBis` auf z. B. **12.02.2027** setzen und das PDF neu erzeugen (siehe „Für Kollegen“).

**Kanal:** Eine E-Mail-Adresse der Pension ist **nicht bekannt** `[FEHLT: E-Mail der Pension]`. Tim sollte sie selbst im Browser suchen (alte Seite `pension-pastow.m-vp.de`, Impressum, mvp.de-Eintrag). Findet er keine, ist die Reihenfolge: **Anruf → Besuch → PDF danach per E-Mail** (Text in Abschnitt 6).

---

### 1. Erste E-Mail (mit PDF im Anhang)

**An:** `[FEHLT: E-Mail der Pension]`
**Von:** timmartens07@outlook.de
**Anhang:** `Angebot_Hotel-Pension-Pastow_2026-001.pdf` (vorher Datum/Gültigkeit aktualisieren, siehe oben)

**Betreff (eine wählen):**
- A) `Eine Vorschau für die Hotel-Pension Pastow`
- B) `Ihre 8,9 auf Booking – und eine Idee dazu`
- C) `Frage aus der Nachbarschaft zur Hotel-Pension Pastow`  *(nur nehmen, wenn Tim wirklich aus der Gegend kommt)*

Empfehlung: **A** – ruhig, klingt nicht nach Werbung, verspricht nichts.

> Moin,
>
> ich bin Tim und baue Websites für kleine Betriebe hier in der Region Rostock. Mir ist aufgefallen, dass Ihre Gäste Ihnen auf Booking.com 8,9 von 10 geben, man Sie online aber fast nur über Portale findet und nicht unter einer eigenen Adresse.
>
> Deshalb habe ich Ihnen unverbindlich gezeigt, wie das aussehen könnte: [DEMO-LINK] – am besten einmal auf dem Handy öffnen. Fotos und Preise sind dort noch Platzhalter, die würden durch Ihre echten ersetzt.
>
> Was so etwas kosten würde, steht im PDF im Anhang. Darf ich Ihnen die Seite in den nächsten Tagen kurz bei Ihnen in Pastow zeigen? Dauert etwa zehn Minuten.
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

*(6 Sätze im Text. Keine Anschrift, keine Telefonnummer – Tim kann seine Nummer selbst ergänzen, aber nicht im Repo speichern.)*

**Warum so:** Der Aufhänger (8,9, aber keine eigene Adresse) ist belegt (01-recherche). Kein Preis im Text, kein „Angebot“-Druck, nur eine kleine Frage am Ende. Die Note vor dem Senden auf Booking neu prüfen.

---

### 2. Kurzfassung (falls Tim doch WhatsApp/SMS nutzt)
Nur, wenn eine Handynummer **vom Betrieb selbst** veröffentlicht ist – sonst nicht. Aktuell ist keine bekannt.

> Moin, hier ist Tim aus der Region Rostock. Ich habe für die Hotel-Pension Pastow unverbindlich eine Vorschau für eine eigene Website gebaut: [DEMO-LINK]. Ihre 8,9 auf Booking sieht man da direkt, Fotos sind noch Platzhalter. Darf ich sie Ihnen mal kurz bei Ihnen zeigen? Viele Grüße, Tim

---

### 3. Telefon-Leitfaden

**Nummer:** 038204 14310 – **unbestätigt** (nur auf einem Fremdportal, Momondo, gefunden). Wenn sich jemand anderes meldet: freundlich entschuldigen, auflegen, Nummer in `brauche-vom-kunden.md` als falsch markieren.
**Wann:** werktags ca. 10:30–12:00 Uhr, nicht während Check-in (14–18 Uhr). Ansprechpartner unbekannt → nach „der Inhaberin oder dem Inhaber“ fragen.
**Vorher bereit haben:** Demo auf dem Handy offen, PDF als Datei, Kalender.

**Einstieg (2 Sätze):**
> „Moin, hier ist Tim, ich baue Websites für Betriebe hier in der Region Rostock. Ich habe mir die Hotel-Pension Pastow angeschaut und Ihnen unverbindlich eine Vorschau für eine eigene Website gebaut – haben Sie zwei Minuten, oder passt es später besser?“

Wenn es nicht passt: „Kein Problem – wann ist es bei Ihnen ruhiger?“ Uhrzeit notieren, auflegen.

**Wer ist dran?** Wenn nicht die Inhaberin/der Inhaber: „Mit wem spreche ich am besten über die Website der Pension?“ Namen notieren (fehlt uns bisher).

**3 Fragen zum Bedarf** (zuhören, nicht verkaufen):
1. „Wie kommen Ihre Gäste heute meistens zu Ihnen – eher über Booking und andere Portale oder direkt per Telefon und E-Mail?“
2. „Wenn jemand direkt bei Ihnen bucht statt über ein Portal – macht das für Sie einen Unterschied?“ *(Hier nicht selbst Provisionssätze nennen – den eigenen kennt nur der Inhaber.)*
3. „Was fragen Gäste Sie am Telefon immer wieder? Anreisezeit, Haustiere, Familienzimmer, Frühstück …?“ *(Genau diese Punkte stehen in der Demo schon klar drin – Überleitung.)*

**Demo zeigen / Überleitung:**
> „Genau dafür habe ich die Seite gebaut. Darf ich Ihnen den Link per E-Mail schicken? Dann sehen Sie sie in Ruhe – oder ich komme kurz vorbei und zeige sie Ihnen auf dem Handy, das dauert zehn Minuten.“

- E-Mail-Adresse erfragen und **buchstabieren lassen** (fehlt uns).
- Telefonnummer bestätigen lassen: „Ist das hier auch die Nummer, die auf die Website soll?“
- Betriebsferien klären (beiläufig, wenn es passt): „Machen Sie über den Jahreswechsel eigentlich zu?“

**Abschluss:** Konkreten nächsten Schritt festmachen (Termin vor Ort oder E-Mail heute). Danach Notiz: Name, E-Mail, Nummer bestätigt ja/nein, Betriebsferien, was gefragt wurde.

---

### 4. Besuch vor Ort (Demo auf dem Handy zeigen)

**Adresse:** Alte Schulstraße 36a, 18184 Broderstorf, OT Pastow.
**Wann:** werktags ca. 10:30–12:00 Uhr, frühestens ab 12.01.2027. Nicht während Check-in (14–18 Uhr), nicht unangemeldet zu Stoßzeiten. Wenn viel los ist: Visitenkarte/Zettel mit Demo-Link dalassen und sofort wieder gehen.

**Mitbringen:** Handy (voll geladen, Helligkeit hoch, „Nicht stören“ an), Demo **offline gespeichert** oder vorher einmal komplett geladen (Netz auf dem Land kann schwach sein), 1 ausgedrucktes PDF, Zettel mit Demo-Link/QR-Code und Tims E-Mail.

**Einstieg an der Rezeption (2 Sätze):**
> „Moin, ich bin Tim, ich mache Websites für Betriebe hier in der Gegend. Ich habe für Ihr Haus unverbindlich eine Vorschau gebaut – darf ich sie der Inhaberin oder dem Inhaber kurz auf dem Handy zeigen, oder wann passt es besser?“

**Demo zeigen – Reihenfolge (ca. 3 Minuten, Handy dem Inhaber in die Hand geben):**
1. **Start langsam runterscrollen:** Die unruhigen Linien werden zu einem Horizont, „Still.“ erscheint. Dazu ein Satz: „Das soll zeigen, was Ihre Gäste loben: ruhig auf dem Land, aber schnell in Rostock.“
2. **Die große 8,9:** „Ihre Note von Booking – im Moment sieht die nur, wer auf Booking ist. Unter den Häusern, die ich hier im Umkreis verglichen habe, ist das die beste.“
3. **Zimmer und Familienzimmer:** Knopf „Familienzimmer anfragen“ tippen → Formular ist vorausgefüllt. „Der Gast fragt direkt bei Ihnen an, nicht über ein Portal.“
4. **Leiste unten (Anrufen, Route, Anfragen):** „Die bleibt am Handy immer im Daumenbereich.“
5. **Anreise-Bereich:** Check-in 14–18 Uhr, keine Haustiere, Treppen – „Das steht klar drauf, damit weniger Rückfragen kommen.“

**Dann fragen, nicht reden:** „Was denken Sie? Was würden Sie anders haben wollen?“ Die drei Bedarfsfragen aus Abschnitt 3 passen hier genauso.

**Ehrlich sagen:** Fotos sind Platzhalter, Farben und Schriftzug sind ein Vorschlag – „Wenn Sie ein Logo haben, nehmen wir Ihres.“

**Am Ende:** PDF dalassen. „Ich schicke Ihnen den Link auch per E-Mail – an welche Adresse?“ Nichts unterschreiben lassen, keinen Druck. Danach am selben Tag Abschnitt 6 senden.

---

### 5. Nachfassen

#### 5a. Nach 3 Tagen (z. B. Fr, 15.01.2027) – neuer Mehrwert: Handy-Ansicht + „das fragen Gäste“

**Betreff:** `Re: Eine Vorschau für die Hotel-Pension Pastow`

> Moin,
>
> noch eine kurze Ergänzung zu meiner Mail vom Dienstag: Die meisten Gäste schauen sich Unterkünfte heute auf dem Handy an. Deshalb habe ich in die Vorschau unten eine feste Leiste mit „Anrufen“, „Route“ und „Anfragen“ eingebaut, und Check-in-Zeit, Haustiere und Treppen stehen klar sichtbar drin – Dinge, die Gäste sonst oft am Telefon erfragen.
>
> Hier noch einmal der Link: [DEMO-LINK]
>
> Wenn Sie mögen, zeige ich Ihnen das kurz bei Ihnen vor Ort – ganz unverbindlich.
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

*(Optional: einen Screenshot `website/screenshots/handy-01…` bzw. die Handy-Leiste als Bild anhängen – nur Screenshots der Demo, keine Booking-Fotos.)*

#### 5b. Nach 7 Tagen (z. B. Di, 19.01.2027) – neuer Mehrwert: kleiner Einstieg + offen bleiben

**Betreff:** `Hotel-Pension Pastow – ein kleinerer Einstieg`

> Moin,
>
> ich melde mich ein letztes Mal zur Website-Vorschau, dann lasse ich Sie in Ruhe. Falls Ihnen die ganze Seite zu viel ist: Es gibt im Angebot auch eine schlichte Variante ab 990 €, mit Zimmern, Anfrageformular und Ihrer Booking-Note – und Ihre eigene Adresse im Netz hätten Sie damit trotzdem.
>
> Gern prüfe ich vorab kostenlos, ob eine passende Adresse wie „pension-pastow.de“ noch frei ist.
>
> Wenn das Thema gerade nicht passt, ist das völlig in Ordnung – sagen Sie mir gern einfach kurz Bescheid oder melden Sie sich, wann es besser passt.
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

*(Ob „pension-pastow.de“ frei ist, wurde **nicht** geprüft – deshalb nur als Angebot formuliert. Nach dieser Mail nicht weiter schreiben; frühestens im Frühjahr einmal freundlich nachhaken, wenn Tim neue Referenzen hat.)*

---

### 6. Begleittext zum PDF (wenn der erste Kontakt per Telefon oder Besuch war)

**Betreff:** `Ihre Website-Vorschau und das Angebot`

> Moin [Name, falls bekannt – sonst nur „Moin“],
>
> danke für das nette Gespräch [heute/gestern]. Wie versprochen hier der Link zur Vorschau: [DEMO-LINK] – und im Anhang das Angebot mit drei Varianten.
>
> Ich empfehle Ihnen „Komplett“ für 1.590 €: Das ist genau die Seite, die Sie gesehen haben, fertig mit Ihren eigenen Fotos und Angaben. Alle Preise sind Endpreise, als Kleinunternehmer berechne ich keine Umsatzsteuer.
>
> [Optional, nur wenn im Gespräch gefallen: „Sie hatten nach … gefragt – dazu: …“]
>
> Wenn Sie Fragen haben, schreiben Sie mir einfach. Und wenn Sie loslegen möchten, reicht eine kurze Antwort auf diese Mail.
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

---

### 7. Einwände und Antworten

**„Wir haben doch Booking.“** / „Wir haben schon eine Seite.“
> „Das ist auch gut so – über Booking kommen bestimmt viele Gäste, das soll auch bleiben. Die eigene Seite ist für die Gäste, die Sie schon gefunden haben oder wiederkommen wollen: Die können dann direkt bei Ihnen anfragen, ohne Portal dazwischen. Und Ihre bisherige Seite liegt unter einer Portal-Adresse – mit einer eigenen Adresse werden Sie unter Ihrem Namen leichter gefunden.“
*(Die alte Seite selbst wurde nicht geprüft – also nicht schlechtreden, nur sachlich „Portal-Adresse“ sagen.)*

**„Zu teuer.“**
> „Verstehe ich. Es gibt auch die schlichte Variante für 990 €, ohne die großen Effekte. Und rechnen Sie gern einmal selbst: Wie viele Buchungen im Jahr müssten statt über ein Portal direkt bei Ihnen landen, damit sich das trägt? Die Seite bezahlen Sie einmal, eine Provision fällt bei jeder Portalbuchung an.“
*(Keine eigene Provisionszahl nennen – den Satz kennt nur der Inhaber. Bezahlung in zwei Raten: 50 % bei Auftrag, 50 % bei Veröffentlichung.)*

**„Keine Zeit.“**
> „Genau deshalb habe ich die Seite schon gebaut. Von Ihnen brauche ich nur ein paar Fotos und Angaben wie Preise und Frühstückszeiten – oder ich komme vorbei und mache die Fotos selbst. Das Erste, was ich brauche, sind zehn Minuten, um Ihnen die Vorschau zu zeigen.“

**„Brauchen wir nicht, wir sind gut ausgebucht.“**
> „Das glaube ich – bei einer 8,9 auf Booking ist das kein Wunder. Dann geht es auch weniger um mehr Gäste, sondern um weniger Arbeit: Anreisezeit, Haustiere, Familienzimmer, Anfahrt stehen klar drauf, dadurch gibt es weniger Rückfragen am Telefon. Und jede Buchung, die direkt statt über ein Portal kommt, bleibt ganz bei Ihnen.“
*(Wenn der Betrieb Personal sucht – nur falls er das selbst erwähnt: „Die Seite kann auch eine kleine Rubrik ‚Wir suchen Verstärkung‘ bekommen.“ Nicht ungefragt unterstellen.)*

**„Mein Neffe / meine Tochter macht das.“**
> „Super, dass Sie jemanden in der Familie haben. Wenn Sie mögen, schauen Sie sich die Vorschau trotzdem zusammen an – vielleicht sind ein paar Ideen dabei. Und wenn er oder sie die Seite später pflegen möchte: Nach der Bezahlung gehört die Seite komplett Ihnen, ich übergebe alles.“

**„Wir machen gerade Betriebsferien / melden Sie sich später.“**
> „Natürlich, dann erholen Sie sich gut! Wann passt es Ihnen danach am besten – lieber Anfang oder Mitte Januar?“
→ Datum notieren, Erinnerung setzen, an dem Tag freundlich anknüpfen („Wie besprochen melde ich mich nach Ihren Betriebsferien …“).

**„Woher haben Sie die Angaben?“** (falls gefragt)
> „Alles aus öffentlichen Einträgen, vor allem Booking.com. Deshalb sind manche Sachen auch noch als Platzhalter markiert – das würde ich mit Ihnen richtigstellen.“

---

## Quellen
- 01-recherche.md: Name „Hotel-Pension Pastow“, Adresse, Booking 8,9/436 (Stand 20.12.2026), Nachbarn (Uschi's Gasthof 8,1, B&B Hotel 8,0, Hotel Brinckmansdorf 7,7, Land gut Hotel Hermann 8,4), Portal-Unterseite `pension-pastow.m-vp.de`, Check-in 14–18 Uhr, keine Haustiere, Treppen, Familienzimmer 60 m², Telefon nur Momondo.
- 02-social-media.md / 04-texte.md: Betriebsferien 23.12.2026–10.01.2027 nur aus einem Suchausschnitt.
- 05-website.md: Funktionen der Demo (Handy-Leiste, „Familienzimmer anfragen“ füllt Formular vor, Live-Status, Hero „Die Linie wird still“), Betriebsferien-Schalter aus.
- 07-angebot.md / angebot/angebot.json: Pakete 990 / 1.590 / 2.390 €, Optionen, Zahlungsbedingungen, Rechteübergang, Datum 20.12.2026, gültig bis 19.01.2027.

## Unsicher / Platzhalter
- `[DEMO-LINK]` – Demo ist noch nicht online (05-website: Netlify-Upload durch Tim).
- `[FEHLT: E-Mail der Pension]` – keine Adresse gefunden; ohne sie geht nur Anruf/Besuch.
- `[PRÜFEN] Telefon 038204 14310` – nur Momondo.
- `[PRÜFEN] Betriebsferien 23.12.2026–10.01.2027` – nur Suchausschnitt; der Zeitplan oben baut darauf auf.
- Kein Ansprechpartner bekannt → überall „Moin,“ ohne Namen.
- „Beste Note“ gilt **nur** für die in 01-recherche verglichenen Häuser (Booking, Umkreis ca. 6 km) – so formuliert. Note und Anzahl vor dem Senden auf Booking neu prüfen.
- Gute Anrufzeit 10:30–12:00 Uhr ist eine Annahme (Frühstück vorbei, Check-in ab 14 Uhr), nicht beim Betrieb erfragt.
- „pension-pastow.de frei?“ – nicht geprüft, in 5b nur als Angebot formuliert.
- Ob Tim selbst aus der Gegend kommt / Fotos vor Ort machen will: Betreff C und Satz „ich mache die Fotos selbst“ nur verwenden, wenn das stimmt.

## Für Kollegen
- **Angebot (07):** Bitte vor Versand `datum` → 12.01.2027 und `gueltigBis` → z. B. 12.02.2027 in `angebot/angebot.json` setzen und PDF neu bauen; sobald die Demo online ist, `demoUrl` eintragen. Sonst ist das Angebot eine Woche nach Versand abgelaufen.
- **Hinweis zu 01-recherche:** Unter „Argument für den Vertrieb“ steht „besser als … Wellnesshotel (Trihotel 8,4)“ – in der Konkurrenztabelle hat 8,4 aber „Land gut Hotel Hermann“, ein Trihotel taucht dort nicht auf. Ich nenne im Vertrieb deshalb keine Konkurrenznamen, nur „die Häuser, die ich im Umkreis verglichen habe“.
- **Webentwickler:** Wenn der Inhaber die Betriebsferien bestätigt, kann `CONFIG.betriebsferien.aktiv` beim Zeigen nach dem 10.01. aus bleiben – zum Pitch-Zeitpunkt sind die Ferien vorbei.
- **Chef:** Keine WhatsApp-Version für eine Handynummer, weil keine vom Betrieb veröffentlichte Nummer bekannt ist (Abschnitt 2 nur als Vorrat).
