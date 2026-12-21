# 08 – Vertrieb: Café Mokka (Bistro | Events | Catering)
Stand: 2026-12-21 · von: Vertrieb
Grundlage: 00-briefing, status, 01-recherche, 03-design (HANDGEMACHT), 04-seo, 04-texte (Freigaben), 05-website, brauche-vom-kunden. **07-angebot.md gibt es noch nicht → alle Preise als `[PREIS]`.**

> **Alles hier sind Entwürfe.** Nichts ist gesendet, niemand ist angerufen. Ob, wann und wie Kontakt aufgenommen wird, entscheidet Tim.

## Ergebnis

### 0. Vor dem ersten Kontakt (Checkliste für Tim)

1. **Alte Seite selbst ansehen:** cafe-mokka-hro.de auf dem Handy öffnen (in der Cloud gesperrt). Stimmt es, dass es **keine Wochenkarte, kein Formular, keine Unterseiten** gibt? Screenshots nach `material/alte-website-*.png`. **Falls doch eine Wochenkarte oder ein Formular drauf ist, Satz 2 der E-Mail und Einwand 1 anpassen.** Sonst kostet das sofort Vertrauen.
2. **Demo hochladen** (Netlify Drop, vorher `website/screenshots/` herausnehmen, siehe 05-website.md) → Link für `[DEMO-LINK]`. Das Entwurfs-Band oben **drin lassen**: Es erklärt die gelben und rosa Markierungen.
3. **Preis festlegen** (Angebot fehlt) → `[PREIS]`, `[PREIS-EINSTIEG]`.
4. **Wochenkarten-Pflege klären:** Der Pitch verspricht „selbst in etwa einer Minute ändern“. **Das kann die Demo heute noch nicht.** Die Karte steht im HTML bzw. in `bauen.py`. Vor dem Gespräch entscheiden, wie sie pflegen soll (kleine Pflegeseite/CMS, die Webentwickler baut, oder vorerst: sie schickt Tim Montag ein Foto der Tafel und er trägt es ein). Bis das steht, die vorsichtige Formulierung in Klammern benutzen (siehe Abschnitt 2 und 3).
5. **Nordkurier-Zitat prüfen:** „Seit der Eröffnung rennen mir die Leute die Bude ein“ ist nur aus Suchauszügen belegt (01-recherche, Abschnitt 7). Wenn möglich, den Artikel einmal selbst öffnen.
6. **Öffnungszeiten zwischen den Jahren:** `[FEHLT]`. Vor dem Besuch auf der Seite, an der Tür oder per kurzem Blick vorbeigehend prüfen.

### 0b. Wann und wie? (Empfehlung)

Heute ist Montag, 21.12.2026. **Nicht mehr vor Weihnachten pitchen.** Zwischen den Jahren ist offen, ob das Café geöffnet hat, und eine Website-Idee ist dann das Letzte, was eine Inhaberin hören will, die selbst kocht.

**Reihenfolge: zuerst Besuch, dann E-Mail (mit ihrem Okay).**
- Ein Café kann man ganz normal als Gast betreten. Das passt zu „junger Mensch aus der Region“ besser als jede Mail.
- Unaufgeforderte Werbe-Mails und WhatsApp-Nachrichten sind in Deutschland auch an Firmen heikel (§ 7 UWG, keine Rechtsberatung). Wenn sie im Café sagt „Schicken Sie mir das mal“, ist die Mail kein Problem.
- Die E-Mail in Abschnitt 2 funktioniert in beiden Fällen. Als **Erstkontakt** sendet Tim sie nur auf eigene Entscheidung.

**Vorschlag Zeitplan** (Betriebsferien `[PRÜFEN]`):
| Tag | Was |
|---|---|
| **Di, 05.01. oder Mi, 06.01.2027, ca. 14:30–16:00** | Besuch (Abschnitt 1). Erst als Gast etwas bestellen. |
| am selben Abend | E-Mail mit Demo-Link (Abschnitt 2), wenn sie zugestimmt hat. Angebots-PDF nur dann dazu, wenn sie nach dem Preis gefragt hat, sonst mit Abschnitt 6 später. |
| **+3 Tage** (z. B. Fr, 08.01.) | Nachfassen 1 (Abschnitt 4a) |
| **+10 Tage** (z. B. Fr, 15.01.) | Nachfassen 2 (Abschnitt 4b), danach Ruhe |

**Uhrzeit:** Mittagstisch ab 11:30 Uhr (Website). Ruhig ist es vermutlich **nach dem Mittagsgeschäft, ca. 14:30–16:00, Di–Do** `[ANNAHME, nicht geprüft]`. Nicht vor 11:30 (sie kocht), nicht mittags, lieber nicht Samstag (Kaffee und Kuchen, kurze Öffnung ab 12:30). **Ist es voll: nichts pitchen**, Kuchen essen, bezahlen, freundlich gehen und an einem anderen Tag wiederkommen.

---

### 1. Besuchs-Leitfaden (im Café, nach dem Mittag)

**Mitnehmen:**
- Handy, Demo im Browser offen (Startseite oben). Der Empfang im Beginenhof ist unbekannt. Darum zusätzlich 4–5 Screenshots **offline** auf dem Handy (aus `website/screenshots/`: `handy-start-01`, Wochenkarte, Anfragezettel, `handy-catering`).
- Kein Ausdruck, kein Flyer, kein Laptop. Das wirkt wie ein Vertreter.
- Notizzettel für ihre Antworten.

**Vorher als Gast (5 Minuten Augen auf):**
- Wie zeigt sie die Wochenkarte heute? Kreidetafel, Aushang, Zettel? (Fotos nur mit Erlaubnis.)
- Liegen Catering-Flyer oder ein Hinweis auf Feiern aus?
- Gibt es einen Instagram-Aushang oder QR-Code?
→ Was du siehst, ist ein echter Aufhänger. Alles Neue in `brauche-vom-kunden.md` nachtragen.

**Einstieg (2 Sätze), wenn sie kassiert oder kurz Luft hat:**
> „Moin, ich bin Tim, ich baue Websites für kleine Betriebe hier in Rostock. Ich hab im Nordkurier über Ihr Café gelesen und Ihnen unverbindlich eine Website skizziert, ganz von Hand gezeichnet, so wie Ihre Küche. Haben Sie zwei Minuten, oder passt es an einem anderen Tag besser?“

*(Das sind drei kurze Sätze und eine Frage. Wenn sie „anderer Tag“ sagt: Tag und Uhrzeit notieren, bedanken, gehen.)*

**3 Fragen zum Bedarf** (zuhören, nicht verkaufen, Antworten notieren):
1. „Wie kommen Anfragen für Catering oder Feiern heute bei Ihnen an, und wann klingelt das Handy meistens?“ *(Ziel: Telefon während der Mittagszeit, fehlende Angaben wie Datum oder Personenzahl.)*
2. „Wie erfahren Ihre Gäste, was es diese Woche gibt, und wer kümmert sich darum?“ *(Ziel: Wochenkarte. Wie pflegt sie heute, am Handy oder am PC?)*
3. „Was möchten Sie im neuen Jahr mehr machen: Feiern hier im Café, Catering außer Haus oder Kurse?“ *(Ziel: Schwerpunkt fürs Angebot. Kurse/Kochkurse sind nur angekündigt, nicht belegt, also nicht behaupten, nur fragen.)*

Zusatzfrage, falls es passt: „Wer hat Ihre jetzige Seite gebaut, und kommen Sie da selbst ran?“ *(Für Einwand 6 und für Domain/Zugang.)*

**Demo zeigen (max. 3 Minuten, Handy in ihre Hand geben):**
1. **Startseite, langsam runterscrollen:** „Die Linie zeichnet sich beim Scrollen, vom Kräuterzweig bis zum Teller. Ihre Küche ist von Hand gemacht, Ihre Website auch.“ Sofort dazusagen: „Gelb sind meine Textvorschläge, rosa fehlt noch. Da kommen Ihre echten Sachen rein.“
2. **Wochenkarte:** „Hier steht das Gericht der Woche, die Kalenderwoche rechnet die Seite selbst aus.“ Danach je nach Stand von Checkliste Punkt 4: *„Ändern sollen Sie das in einer Minute am Handy.“* **oder** *„Sie schicken mir montags ein Foto der Tafel, und ich trage es ein.“*
3. **Anfragezettel ausfüllen lassen:** Sie wählt Anlass, Gästezahl und Datum, dann „Zettel abgeben“. Der Stempel kommt. „So kommt die Anfrage bei Ihnen an: mit Datum, Personen und Wünschen, statt eines Anrufs mitten im Mittagstisch.“ *(Demo sendet nichts, nur Vorschau. Das ehrlich sagen.)*
4. **/catering/ öffnen:** „Catering bekommt eine eigene Seite. Wer ‚Catering Rostock pflanzlich‘ oder ‚Mittagstisch Südstadt‘ sucht, landet dann eher bei Ihnen. Versprechen kann das niemand, aber mit nur einer Seite ist es schwerer.“
5. Unten die Daumenleiste zeigen: Anrufen · Route · Anfragen.

**Abschluss: eine kleine Frage, kein Abschluss-Druck:**
> „Soll ich Ihnen den Link per Mail schicken, damit Sie in Ruhe draufschauen können?“

Wenn ja: Mail-Adresse bestätigen lassen (kontakt.cafemokka@mail.de?). Wenn sie nach dem Preis fragt: `[PREIS]` nennen oder „Schicke ich Ihnen heute Abend mit, schriftlich“.

**Nicht sagen:**
- Nicht das Wort „vegan“. Sie benutzt es ungern (Nordkurier). Immer „pflanzlich“.
- Kein „Ihre jetzige Seite ist schlecht“. Besser: „Ihre Seite zeigt, dass es Sie gibt. Die neue nimmt Ihnen Arbeit ab.“
- Keine Zahlen zu Google, Umsatz oder Gästen. Keine Bewertungen oder Sterne zitieren (nicht geprüft).
- Nicht anbieten, dass sie Gäste dazubekommt. Laut Presse ist der Laden voll. Es geht um **Entlastung und planbare Feiern/Catering**.

**Direkt danach notieren:** ihre Antworten auf die 3 Fragen, Kapazität, wie sie Anfragen bekommen möchte, Einwände, was sie gut fand. Nach `brauche-vom-kunden.md` bzw. an den Chef.

---

### 2. E-Mail (nach dem Besuch oder, auf Tims Entscheidung, als Erstkontakt)

**An:** kontakt.cafemokka@mail.de
**Von:** timmartens07@outlook.de
**Anhang:** keiner (Angebot erst mit Abschnitt 6, außer sie hat nach dem Preis gefragt)

**Betreff (eine wählen):**
- A) `Eine Skizze fürs Café Mokka` ← **Empfehlung**: klingt nicht nach Werbung und passt zum gezeichneten Design
- B) `Wochenkarte und Anfragezettel fürs Mokka`
- C) nach dem Besuch: `Der Link von vorhin – Café Mokka`

**Fassung A: Erstkontakt (6 Sätze)**
> Moin Frau Wunderlich,
>
> ich bin Tim und baue Websites für kleine Betriebe hier in Rostock. Im Nordkurier habe ich gelesen, dass Ihnen seit der Eröffnung „die Leute die Bude einrennen“, und auf Ihrer Seite gesehen, dass Anfragen für Catering und Feiern bisher nur per Telefon oder Mail gehen `[PRÜFEN: Checkliste 1]`. Deshalb habe ich Ihnen unverbindlich skizziert, wie Ihre Seite aussehen könnte: [DEMO-LINK], mit einer Wochenkarte, die Sie selbst in etwa einer Minute ändern `[PRÜFEN: Checkliste 4, sonst „die ich jede Woche für Sie aktualisiere“]`, und einem Anfragezettel, auf dem Gäste Datum, Personenzahl und Anlass gleich mitschicken. Ihre Küche ist von Hand gemacht, Ihre Website auch: alles gezeichnet, keine Vorlage. Gelbe Stellen sind nur Textvorschläge, rosa Stellen fehlen noch. Darf ich Ihnen das an einem Nachmittag nach dem Mittagstisch kurz im Café zeigen?
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

**Fassung C: nach dem Besuch (kürzer)**
> Moin Frau Wunderlich,
>
> danke, dass Sie sich vorhin Zeit genommen haben, und danke für den `[was sie hatte, z. B. Kuchen]`. Hier ist der Link zur Skizze: [DEMO-LINK]. Am besten einmal auf dem Handy durchscrollen und den Anfragezettel ausprobieren. Gelb sind meine Textvorschläge, rosa fehlt noch, da kommen Ihre echten Angaben rein. `[Einen Satz zu dem, was sie im Gespräch gesagt hat, z. B. „Den Punkt mit den Anrufen in der Mittagszeit habe ich mir notiert.“]` Wenn Sie mögen, schicke ich Ihnen auch ein Angebot. Sagen Sie einfach Bescheid.
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

*(Keine Anschrift, keine Telefonnummer von Tim im Repo. Tim kann seine Nummer beim Senden selbst ergänzen.)*

---

### 3. Kurznachricht (WhatsApp/SMS)

0178 4080619 ist laut ihrer Website die Geschäftsnummer, aber ein **Handy**. Nur benutzen, wenn sie beim Besuch sagt „Schreiben Sie mir lieber per WhatsApp“, oder auf Tims ausdrückliche Entscheidung. **Nicht am selben Tag wie die Mail.**

> Moin Frau Wunderlich, hier ist Tim aus Rostock, ich baue Websites für kleine Betriebe. Ich habe fürs Café Mokka unverbindlich eine Seite skizziert, mit Wochenkarte und einem Anfragezettel für Catering und Feiern: [DEMO-LINK]. Ihre Küche ist von Hand gemacht, die Seite auch. Darf ich sie Ihnen mal nach dem Mittag kurz im Café zeigen? Viele Grüße, Tim

Nach dem Besuch:
> Moin Frau Wunderlich, hier ist der Link von vorhin: [DEMO-LINK]. Am besten einmal den Anfragezettel ausprobieren. Viele Grüße, Tim

---

### 4. Nachfassen

#### 4a. Nach 3 Tagen: neuer Mehrwert „gefunden werden für mehr als den Namen“
**Betreff:** `Noch ein Gedanke zur Skizze`
> Moin Frau Wunderlich,
>
> mir ist noch etwas aufgefallen: Wenn man „Mittagstisch Südstadt Rostock“ sucht, kommen im Moment vor allem Zeitungsartikel über Ihr Café `[PRÜFEN am Sendetag im privaten Browserfenster]`. Wer „Catering Rostock pflanzlich“ sucht, findet vor allem Verzeichnisse. Darum hat die Skizze eigene Seiten für Catering und für Feiern, damit Ihre Seite auch für diese Suchen eine Chance hat. Garantieren kann das niemand, aber mit nur einer Seite ist es deutlich schwerer. Die Catering-Seite ist hier: [DEMO-LINK]/catering/
>
> Wenn Sie mögen, komme ich Dienstag bis Donnerstag nach dem Mittag kurz vorbei.
>
> Viele Grüße
> Tim

#### 4b. Nach 10 Tagen: kostenloser Tipp, kleiner Einstieg, freundlicher Ausstieg
**Betreff:** `Ein Tipp fürs Mokka, auch ohne neue Website`
> Moin Frau Wunderlich,
>
> ich melde mich ein letztes Mal zur Skizze, mit einem Tipp, der nichts kostet: Falls Sie ein Google-Unternehmensprofil haben `[PRÜFEN]`, können Sie dort jede Woche das Gericht der Woche als Beitrag mit Foto einstellen. Das sehen Leute, die Ihr Café bei Google oder in Maps finden.
>
> Und falls eine ganze neue Seite gerade zu viel ist: Man kann auch klein anfangen, nur mit der Catering-Seite und dem Anfragezettel `[PRÜFEN: technisch mit jetziger Seite verknüpfbar? Preis: PREIS-EINSTIEG]`.
>
> Wenn es gerade nicht passt, ist das völlig in Ordnung, dann melde ich mich nicht weiter. Die Skizze bleibt bis `[DATUM]` online: [DEMO-LINK]
>
> Viele Grüße
> Tim

*Danach nicht mehr schreiben. Ein freundlicher Abschied ist im Viertel mehr wert als eine dritte Erinnerung.*

---

### 5. Einwände und Antworten

**1. „Wir haben doch schon eine Website.“**
> „Stimmt, darüber findet man Sie und Ihre Öffnungszeiten. Meine Idee ist kein Ersatz um jeden Preis, sondern das, was noch fehlt: die Wochenkarte, ein Zettel für Catering und Feiern und eine eigene Catering-Seite. Ihre Adresse cafe-mokka-hro.de bleibt natürlich Ihre.“
*(Domain-Umzug/Zugang klären: wer hostet? → brauche-vom-kunden.md.)*

**2. „Das ist mir zu teuer.“**
> „Verstehe ich. Die ganze Seite kostet `[PREIS]`. Als Kleinunternehmer berechne ich keine Umsatzsteuer, das ist der Endpreis. Wenn das gerade zu viel ist, können wir klein anfangen, nur mit Catering-Seite und Anfragezettel für `[PREIS-EINSTIEG]`, und den Rest später. Wie viel Ihnen ein Catering-Auftrag bringt, wissen Sie besser als ich. Ob sich das rechnet, können Sie selbst am besten einschätzen.“
*(Laufende Kosten für Hosting/Domain ehrlich nennen: `[PREIS-LAUFEND]`. Ratenzahlung nur, wenn Tim das will: `[PRÜFEN]`.)*

**3. „Wir haben gerade erst eröffnet, da ist kein Budget.“**
> „Das kenne ich. Im ersten Jahr geht jeder Euro in die Küche. Darum gibt es den kleinen Einstieg, und wir müssen auch nicht jetzt starten. Vielleicht passt es vor dem Frühjahr, bevor die Anfragen für Sommerfeste und die Terrasse kommen? Ich kann mich gern im `[Monat]` noch mal melden, wenn Ihnen das lieber ist.“
*(Nicht behaupten, dass im Frühjahr Anfragen kommen. Es ist eine Frage. Wenn sie „später“ sagt: Termin notieren und genau dann melden.)*

**4. „Ich habe keine Zeit für so was.“**
> „Genau deshalb habe ich es schon vorbereitet. Von Ihnen brauche ich nur einmal etwa eine halbe Stunde: ein paar Fotos, die Wochenkarte und ein paar Angaben zu Catering und Feiern. Den Rest mache ich. Später soll die Seite Ihnen Zeit sparen, weil Anfragen schon mit Datum und Personenzahl kommen und nicht als Anruf mitten im Mittagstisch.“
*(„Halbe Stunde“ ist Tims Einschätzung. Anpassen, wenn er anders plant.)*

**5. „Brauchen wir nicht, wir haben genug Gäste.“**
> „Das glaube ich, ich hab ja gelesen, wie voll es bei Ihnen ist. Es geht auch nicht um mehr Gäste, sondern um weniger Hin und Her: Die Gäste sehen die Wochenkarte, ohne anzurufen, und Anfragen für Feiern kommen sortiert rein. Dann entscheiden Sie in Ruhe nach Feierabend, was Sie annehmen.“

**6. „Das macht schon jemand für uns.“ / „Mein Neffe macht das.“**
> „Super, dann ist ja jemand da, der sich kümmert. Wenn Sie mögen, schicke ich ihm die Skizze. Vielleicht kann er sich davon etwas abschauen, zum Beispiel den Anfragezettel. Und wenn ihm irgendwann die Zeit fehlt, wissen Sie, wo Sie mich finden.“
*(Nicht schlecht über die bestehende Lösung reden. Freundlich bleiben, die Tür offen lassen.)*

**7. „Steht da jetzt überall ‚vegan‘ drauf?“** *(falls sie fragt)*
> „Nein, nirgends. Ich habe gelesen, dass Sie lieber ‚pflanzlich‘ sagen, und so steht es auch auf der Seite. Was darauf steht, entscheiden am Ende Sie.“

**8. „Ich kann so was technisch nicht pflegen.“**
> „Müssen Sie auch nicht. Die Wochenkarte ändern Sie `[je nach Checkliste 4: „am Handy in etwa einer Minute“ / „gar nicht selbst: Sie schicken mir ein Foto der Tafel“]`. Alles andere bleibt einfach stehen.“

---

### 6. Begleittext zum Angebots-PDF

**Betreff:** `Angebot für die Website vom Café Mokka`
**Anhang:** `[FEHLT: Angebots-PDF, 07-angebot.md fehlt noch]`

> Moin Frau Wunderlich,
>
> wie besprochen schicke ich Ihnen das Angebot für die neue Website vom Café Mokka im Anhang. Drin ist alles, was Sie in der Skizze gesehen haben: Startseite mit Wochenkarte, eigene Seiten für Catering und Feiern, der Anfragezettel und Impressum und Datenschutz. Gesamtpreis `[PREIS]`. Als Kleinunternehmer berechne ich keine Umsatzsteuer. `[Falls vorhanden: „Auf Seite X steht auch der kleinere Einstieg mit Catering-Seite und Anfragezettel.“]`
>
> Bevor es losgeht, bräuchte ich von Ihnen ein paar Fotos (Gastraum, Terrasse, ein Gericht), Ihr Logo und ein paar Angaben zu Catering und Feiern, zum Beispiel ab wie vielen Personen. Das können wir auch gern zusammen im Café durchgehen.
>
> Die Skizze zum Nachschauen: [DEMO-LINK]
> Bei Fragen antworten Sie einfach auf diese Mail.
>
> Viele Grüße
> Tim
> timmartens07@outlook.de

---

## Quellen
- `01-recherche.md`: Nordkurier-Zitate (nur Suchauszug), Event-Vorbuchungen, Handynummer als Kontakt, alte Seite ohne Wochenkarte/Formular/Unterseiten (nur Suchauszug), „pflanzlich“ statt „vegan“, Öffnungszeiten der Website, Zahlungsbereitschaft eher mittel.
- `04-seo.md`: Suchbegriffe „Mittagstisch Südstadt Rostock“, „Catering Rostock pflanzlich“, SEO-Pitch-Satz und „keine Ranking-Garantie“, Lage bei den Suchergebnissen (Stand 21.12.2026).
- `05-website.md`: was die Demo kann (Wochenkarte mit automatischer KW, Anfragezettel mit Stempel, Demo sendet nichts, /catering/, /events/, Daumenleiste, Entwurfs-Band, Screenshots) und wie die Wochenkarte heute gepflegt wird (im HTML).
- `03-design.md`: Idee „Ein Strich vom Feld bis zum Teller“ (Grundlage für „von Hand gemacht“).
- § 7 UWG (Werbung per E-Mail/Nachricht nur mit Einwilligung): allgemeines Wissen, keine Rechtsberatung.

## Unsicher / Platzhalter
- `[DEMO-LINK]`: Demo ist noch nicht hochgeladen.
- `[PREIS]`, `[PREIS-EINSTIEG]`, `[PREIS-LAUFEND]`: 07-angebot.md fehlt. Einen kleinen Einstieg habe ich als **Vorschlag** in die Texte geschrieben. Gibt es ihn im Angebot nicht, die Sätze streichen.
- **„Wochenkarte selbst in einer Minute ändern“** ist ein Versprechen, das die Demo noch nicht einlöst (Checkliste 4). Ersatzformulierung steht jeweils daneben.
- Zustand der alten Seite nur aus Suchauszügen. Vor dem Senden selbst prüfen (Checkliste 1).
- Nordkurier-Zitat nur aus Suchauszug belegt. Datum des Artikels `[FEHLT]`.
- Ruhige Zeit 14:30–16:00: Annahme. Betriebsferien zwischen den Jahren `[FEHLT]`.
- Suchergebnis „Mittagstisch Südstadt Rostock“: Stand 21.12.2026, am Sendetag neu prüfen.
- Google-Unternehmensprofil vorhanden? `[FEHLT]` (Maps gesperrt).
- „Halbe Stunde“ Aufwand für die Inhaberin: Schätzung des Vertriebs.

## Für Kollegen
- **Chef:** Ich weiche bewusst vom Ablauf bei Pastow (erst Mail) ab: Hier **Besuch zuerst**, Mail/WhatsApp erst mit ihrem Okay. Gründe: Café = man kann als Gast reinkommen, und unaufgeforderte Werbe-Mails/WhatsApps an Firmen sind nach § 7 UWG riskant. Bitte für künftige Leads mitdenken.
- **Angebot (07):** Bitte zwei Pakete anlegen: (a) Upgrade komplett (Start mit Wochenkarte, /catering/, /events/, Anfragezettel, Impressum/Datenschutz), (b) **Einstieg** (Catering-Seite + Anfragezettel, ggf. Wochenkarte). Laut Recherche ist die Zahlungsbereitschaft eher mittel, sie hat gerade erst eröffnet. Laufende Kosten (Hosting, Formular-Dienst, Domain) bitte ausdrücklich ausweisen. Angebotsdatum/Gültigkeit erst auf den tatsächlichen Versandtag (frühestens Anfang Januar 2027) setzen.
- **Webentwickler:** Der Pitch-Kern „Wochenkarte in 1 Minute selbst pflegen“ braucht einen echten Pflege-Weg für die Inhaberin (am Handy, ohne HTML). Heute steht die Karte im HTML/`bauen.py`. Bitte eine einfache Lösung vorschlagen oder bestätigen, dass Tim die Karte pflegt. Dann ändere ich die Texte.
- **Tester:** Vor dem Besuch die Demo einmal auf echtem Handy mit schwachem Netz öffnen. Wenn sie lange lädt, zeigt Tim die Offline-Screenshots.
