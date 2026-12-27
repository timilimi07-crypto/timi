# 04 – Texte: Restaurant Kogan
Stand: 27.12.2026 · von: Texter · Basis: `03-design.md` („Ein Licht“) und `material/prototyp-kino/`

**So lesen:** Alles hinter einem fett gesetzten Feldnamen ist fertiger Seitentext. Zeilen mit „Intern:“ gehören nicht auf die Seite. Titel und Meta-Beschreibungen stehen in `04-seo.md`. Überschriften und Links hier sind damit abgestimmt.
**Ton:** Sie, warm, kurz. Keine Gedankenstriche, auch bei Zeiten „17 bis 22 Uhr“. `02-social-media.md` gibt es für diesen Kunden nicht.
**Georgische Wörter:** immer mit `lang="ka"`. Alle stehen in der Liste am Ende und müssen **vom Restaurant gegengelesen** werden.

# Ergebnis

## Alle Seiten

### Kopf
- **sprunglink:** Zum Inhalt springen
- **marke:** Restaurant Kogan
- **menü:** Speisekarte (`/speisekarte/`) · Georgische Küche (`/georgische-kueche/`) · Kontakt (`/kontakt/`)
- **button:** Tisch reservieren (`/kontakt/#reservieren`)
- **menüknopf zu:** Menü
- **menüknopf offen:** Schließen
- **aria-label menü:** Hauptmenü

### Leiste unten (Handy)
- **links:** Anrufen · Tisch reservieren · Route
- **aria-label Anrufen:** Restaurant Kogan anrufen
- **aria-label Route:** Route zum Restaurant Kogan in Google Maps öffnen

### Fuß
- **adresse:** Restaurant Kogan, Warnowufer 59, 18057 Rostock
- **telefon:** 0163 255 24 96 (`tel:+491632552496`)
- **e-mail:** info@restaurant-kogan.de
- **links:** Impressum (`/impressum/`) · Datenschutz (`/datenschutz/`)
- **demo-hinweis:** Unverbindlicher Entwurf, keine offizielle Website des Restaurants. Alle Bilder sind Illustrationen und zeigen weder das Restaurant noch Originalgerichte.

Intern: Der Demo-Hinweis entfällt zum Livegang. Bleiben die Illustrationen, dann nur den zweiten Satz behalten.

---

## Seite: Start (`/`)

### `film` · Kapitel 0, Logo
- **aria-label film:** Georgische Küche in fünf Bildern
- **h1 (drei Zeilen):** Georgisch / essen am / Stadthafen
- **zeile unter der h1:** Restaurant Kogan, Rostock
- **text:** Moderne georgische Küche am Warnowufer in Rostock, mit Kchatschapuri, Chinkali und Wein aus Kachetien.
- **button:** Tisch reservieren
- **link:** Speisekarte ansehen
- **link (immer sichtbar):** Film überspringen

Intern: „Seit 2025“ steht bewusst nicht hier, das Jahr stützt sich nur auf einen Suchauszug. Vorschlag nach Bestätigung unter „Erst nach Freigabe“.

### `film` · Kapitel 1, Berge
- **h2:** Es beginnt im Kaukasus
- **georgisch:** ხინკალი
- **text:** Aus den georgischen Bergen kommen die Chinkali, gefaltete Teigtaschen mit einem Knoten obendrauf. Vom Schwarzen Meer kommt ein Brot, das aussieht wie ein Schiffchen.

### `film` · Kapitel 2, Brot
- **h2:** Die Sonne liegt im Brot
- **georgisch:** ხაჭაპური
- **text 1:** Kchatschapuri ist Brot mit Käse. Das Adjaruli ist ein offenes Schiffchen, in der Mitte liegen Eigelb und Butter.
- **text 2:** Bei uns gibt es auch das Kchatschapuri Kogan, überbacken mit Gorgonzola und Feigen.

### `film` · Kapitel 3, Wein
- **h2:** Der Wein gärt unter der Erde
- **georgisch:** ქვევრი
- **text 1:** Ein Qvevri ist ein Tongefäß, das in der Erde vergraben wird. Darin gärt der Wein.
- **text 2:** Unser Rkatsiteli Qvevri ist ein trockener Amberwein aus Kachetien. Er schmeckt nach Trockenfrüchten, Honig und Gewürzen.

### `film` · Kapitel 4, Tafel
- **h2:** Ein Platz ist noch frei
- **georgisch:** სუფრა
- **text:** Supra heißt die georgische Festtafel. Setzen Sie sich dazu, stellen Sie die Teller in die Mitte und probieren Sie voneinander.
- **button:** Tisch reservieren

### `karte` · Gerichte
- **h2:** Was in die Mitte kommt
- **text:** Bestellen Sie mehrere Gerichte und teilen Sie. So lernen Sie die georgische Küche am schnellsten kennen.
- **gericht 1:** Kchatschapuri Kogan
  - **text:** Runde Teigtasche mit georgischem Käse, überbacken mit Gorgonzola und Feigen.
- **gericht 2:** Chinkali
  - **text:** Gefaltete Teigtaschen, mit Käse oder mit Fleisch von Rind und Schwein.
- **gericht 3:** Badridjani · **marke:** vegan
  - **text:** Auberginenröllchen mit Walnusspaste, Koriander und Granatapfelkernen.
- **gericht 4:** Mzwadi
  - **text:** Kaukasischer Spieß, mit Hähnchen oder Schwein.
- **gericht 5:** Adscharuli · **marke:** vegan
  - **text:** Schmorgericht aus Aubergine, Kartoffel, Tomate und Paprika.
- **button:** Zur Speisekarte (`/speisekarte/`)

### `biss` · Chinkali
- **h2:** So isst man Chinkali
- **schritt 1:** Am Knoten nehmen
  - **text:** Nehmen Sie die Teigtasche in die Hand. Der Knoten oben ist der Griff.
- **schritt 2:** Anbeißen und trinken
  - **text:** In der Fleischtasche steckt Brühe. Beißen Sie ein kleines Stück ab und trinken Sie die Brühe zuerst.
- **schritt 3:** Knoten liegen lassen
  - **text:** Der Knoten bleibt auf dem Teller. Am Ende zählen Sie nach, wie viele es waren.
- **button, vier Zustände:** Am Knoten nehmen · Anbeißen · Knoten ablegen · Noch einen
- **zähler, 1:** Ein Knoten auf dem Teller.
- **zähler, ab 2:** {Zahl} Knoten auf dem Teller.
- **link (neu):** Georgische Küche erklärt (`/georgische-kueche/`)

### `reservieren` · Ihr Platz am Tisch
Gleicher Baustein wie auf `/kontakt/`, Texte siehe dort.

---

## Seite: Speisekarte (`/speisekarte/`)

### `dia` · Kopfbild
- **h1:** Georgische Speisekarte
- **text:** Brot mit Käse, Teigtaschen, Geschmortes und Wein aus Kachetien. Hier sehen Sie eine Auswahl unserer Gerichte.

### `hinweis`
- **text:** Die aktuellen Preise finden Sie auf der Karte im Restaurant.
- **marke:** vegan

### `vorspeisen`
- **h2:** Vorspeisen

| Gericht | Text | Marke |
|---|---|---|
| Pkhali Bohnen | Grüne Bohnen mit Walnusspaste, Koriander und Granatapfelkernen | vegan |
| Pkhali Spinat | Spinat mit Walnusspaste, Koriander und Granatapfelkernen | vegan |
| Pkhali Rote Bete | Rote Bete mit Walnusspaste, Koriander und Granatapfelkernen | vegan |
| Badridjani | Auberginenröllchen mit Walnusspaste, Koriander und Granatapfelkernen | vegan |
| Saziwi | Hähnchen in Walnusssoße | |

### `suppen`
- **h2:** Suppen

| Gericht | Text |
|---|---|
| Khartscho | Suppe auf Rindfleischbasis mit Reis und frischen Kräutern |
| Tschichirtma | Suppe mit Hähnchen, Ei und frischem Koriander |

### `salate`
- **h2:** Salate

| Gericht | Text | Marke |
|---|---|---|
| Kartuli mit Walnüssen | Tomate und Gurke mit Walnüssen | vegan |
| Kartuli mit Essig und Öl | Tomate und Gurke | vegan |
| Tomatensalat | Mit roten marinierten Zwiebeln, rotem Basilikum, Pinienkernen und Sonnenblumenöl | |
| Auberginensalat | Mit Käse und Pinienkernen | |

### `teiggerichte`
- **h2:** Teiggerichte
- **text:** Kchatschapuri ist georgisches Brot mit Käse. Bei uns finden Sie auch Sorten mit Bohnen oder Fleisch.

| Gericht | Text |
|---|---|
| Kchatschapuri Kogan | Runde Teigtasche mit georgischem Käse, überbacken mit Gorgonzola und Feigen |
| Imeruli Kchatschapuri | Runde Teigtasche mit georgischem Käse |
| Megruli Kchatschapuri | Käse im Teig und Käse obendrauf |
| Adjaruli Kchatschapuri | Offenes Schiffchen mit Käse, Eigelb und Butter |
| Kchatschapuri Lobiani | Gefüllt mit Bohnen |
| Kchatschapuri Chabizgina | Gefüllt mit Kartoffelpüree und Käse |
| Kubdari-Kchatschapuri | Gefüllt mit Hackfleisch von Schwein und Rind |
| Kchatschapuri mit Rübenblättern | Gefüllt mit Rübenblättern und Käse |
| Chinkali mit Fleisch | Gefaltete Teigtaschen mit Fleisch von Rind und Schwein |
| Chinkali mit Käse | Gefaltete Teigtaschen mit Käse |

- **link 1:** Was ist Kchatschapuri? (`/georgische-kueche/#kchatschapuri`)
- **link 2:** So isst man Chinkali (`/georgische-kueche/#chinkali`)

Intern: Megruli und Adjaruli sind nach der allgemeinen Bauart beschrieben, die eigene Rezeptur bestätigt das Haus.

### `hauptgerichte`
- **h2:** Hauptgerichte

| Gericht | Text | Marke |
|---|---|---|
| Odschauri | Schmorfleisch vom Schwein mit Kartoffeln, Zwiebeln und Knoblauch | |
| Ostri | Pikantes Rinderragout in Tomatensoße | |
| Tschkmeruli | Maishähnchen in Milch-Knoblauch-Soße | |
| Tabaka | Gewürztes Maishähnchen, im Ganzen gebraten | |
| Mzwadi | Kaukasischer Spieß, mit Hähnchen oder Schwein | |
| Adscharuli | Schmorgericht aus Aubergine, Kartoffel, Tomate und Paprika | vegan |

- **kleiner hinweis:** Fast gleich geschrieben: Adjaruli ist das Brot mit Käse und Ei. Adscharuli ist der vegane Schmortopf.

### `kinder-dessert`
- **h2:** Für Kinder und danach

| Gericht | Text |
|---|---|
| Chicken Nuggets | Mit Pommes |
| Fischstäbchen | Mit Pommes |
| Dessert | Was es gibt, erfahren Sie im Restaurant |

### `weine`
- **h2:** Georgische Weine
- **text:** Alle drei Weine kommen aus Kachetien in Georgien. Einer davon trägt den Qvevri im Namen, das Tongefäß in der Erde.

| Wein | Art | Text |
|---|---|---|
| Saperavi | Rot, trocken | Schmeckt nach dunklen Beeren. Passt zu Lamm, Gegrilltem und gereiftem Käse. 16 bis 18 °C. |
| Kindzmarauli | Rot, halbsüß | Schmeckt nach Kirsche und Granatapfel. Passt zu Weichkäse und orientalischen Gerichten. 14 bis 16 °C. |
| Rkatsiteli Qvevri | Amberwein, trocken | Schmeckt nach Trockenfrüchten, Honig und Gewürzen. 14 bis 16 °C. |

### `getraenke`
- **h2:** Limonade, Wasser und Bier
- **eintrag 1:** Zedazeni-Limonade
  - **text:** Estragon, Saperavi-Traube, Birne oder Feijoa
- **eintrag 2:** Cream Soda
- **eintrag 3:** Sairme
  - **text:** Wasser aus Georgien, still oder sprudelnd
- **eintrag 4:** Staatlich Fachingen
  - **text:** Still oder medium
- **eintrag 5:** Bier
  - **text:** Unter anderem König Ludwig Dunkel

### `allergene`
- **h2:** Allergien und Unverträglichkeiten
- **text:** Bitte sprechen Sie uns vor der Bestellung an, wenn Sie etwas nicht vertragen.
- **liste:** [FEHLT: Allergene und Zusatzstoffe je Gericht]

Intern: Das Feld „liste“ in der Demo nicht anzeigen. Vor dem Livegang ausfüllen.

### `abschluss`
- **h2:** Hunger bekommen?
- **button:** Tisch reservieren
- **link:** 0163 255 24 96 anrufen

---

## Seite: Georgische Küche (`/georgische-kueche/`)

### `dia` · Kopfbild
- **h1:** Georgische Küche, einfach erklärt
- **text:** Fünf Wörter für Ihren ersten Abend bei uns.

### `kchatschapuri`
- **h2:** Was ist Kchatschapuri?
- **georgisch:** ხაჭაპური
- **text:** Im Namen stecken die georgischen Wörter für Käse und Brot, und genau das ist es auch. Je nach Region sieht es anders aus. Sie lesen es auch als Chatschapuri oder Khachapuri.
- **form 1:** Imeruli
  - **text:** Rund, der Käse steckt innen.
- **form 2:** Megruli
  - **text:** Mit Käse innen und noch einmal Käse obendrauf.
- **form 3:** Adjaruli
  - **text:** Ein offenes Schiffchen vom Schwarzen Meer, mit Eigelb und Butter.
- **form 4:** Kchatschapuri Kogan
  - **text:** Unsere Variante: rund und überbacken mit Gorgonzola und Feigen.
- **link:** Kchatschapuri auf unserer Karte (`/speisekarte/#teiggerichte`)

### `chinkali`
- **h2:** Wie isst man Chinkali?
- **georgisch:** ხინკალი
- **text 1:** Chinkali, auch Khinkali geschrieben, sind gefaltete Teigtaschen aus den Bergen.
- **text 2:** Man hält sie am Knoten, beißt an und trinkt die Brühe. Der Knoten bleibt auf dem Teller, so zählt man mit.
- **link:** Schritt für Schritt ausprobieren (`/#biss`)

Intern: `biss` als ID an den Startabschnitt setzen.

### `qvevri`
- **h2:** Was ist ein Qvevri?
- **georgisch:** ქვევრი
- **text 1:** Ein Qvevri ist ein Tongefäß. Es wird vergraben, und darin gärt der Wein. Diese Methode gehört seit 2013 zum Kulturerbe der UNESCO.
- **text 2:** Wein aus Georgien hat eine lange Geschichte. Die ältesten Spuren sind rund 8.000 Jahre alt.
- **text 3:** Bei uns probieren Sie den Rkatsiteli Qvevri, einen trockenen Amberwein aus Kachetien.
- **link:** Unsere georgischen Weine (`/speisekarte/#weine`)

Intern: Beide Aussagen in text 1 und text 2 getrennt lassen. Dass Qvevri schon vor 8.000 Jahren vergraben wurden, ist nicht belegt.

### `supra`
- **h2:** Was bedeutet Supra?
- **georgisch:** სუფრა
- **text:** Das Wort meint das Tischtuch und zugleich das Festmahl darauf. Für einen Abend bei uns heißt das: Bestellen Sie ruhig verschiedene Gerichte und teilen Sie.

### `tamada`
- **h2:** Wer ist der Tamada?
- **georgisch:** თამადა
- **text:** Der Tamada ist der Tischmeister. Er führt die Runde durch die Trinksprüche.

### `schrift`
- **h2:** Und diese runden Buchstaben?
- **text:** Das ist die georgische Schrift. Sie hat 33 Buchstaben und kommt normalerweise ohne Großbuchstaben aus. Gelesen wird von links nach rechts.

### `abschluss`
- **h2:** Genug gelesen, jetzt probieren
- **button:** Tisch reservieren
- **link:** Speisekarte ansehen

---

## Seite: Kontakt (`/kontakt/`)

### `dia` · Kopfbild
- **h1:** Tisch reservieren am Stadthafen
- **text:** Restaurant Kogan, Warnowufer 59, 18057 Rostock.
- **link:** Vorher in die Karte schauen (`/speisekarte/`)

### `reservieren`
- **h2:** Ihr Platz am Tisch
- **frage 1:** Wie viele Personen?
  - **auswahl:** 1 · 2 · 3 · 4 · 5 · 6 · 7+
  - **aria-label für 7+:** Sieben oder mehr Personen
- **frage 2:** An welchem Tag?
  - **auswahl:** Heute · Morgen · danach Wochentag kurz (Mo, Di, Mi, Do, Fr, Sa, So), darunter das Datum
- **frage 3:** Um wie viel Uhr?
- **satz vor der Auswahl / ohne JavaScript:** Rufen Sie uns an oder schreiben Sie uns.
- **satz, fertig:** Ein Tisch für {2 Personen} am {Freitag}, {8.1.}, um {19:00} Uhr.
- **satz, Einzelperson:** Ein Tisch für eine Person am …
- **satz, ab 7:** Ein Tisch für mehr als sechs Personen am …
- **zusatz ab 7:** Mit einer größeren Runde rufen Sie uns am besten kurz an.
- **button:** Anfrage per E-Mail
- **link:** 0163 255 24 96 anrufen
- **kleiner hinweis:** Der Knopf öffnet Ihr E-Mail-Programm mit einem fertigen Text. Ihr Tisch ist erst reserviert, wenn wir Ihnen zusagen.

**Fertige E-Mail**
- **betreff:** Tischanfrage: {Freitag, 8.1., um 19:00 Uhr}
- **text:**
```
Guten Tag,

ich möchte einen Tisch für {2 Personen} am {Freitag, 8.1., um 19:00 Uhr} anfragen.

Name:
Telefon:
Wünsche:

Viele Grüße
```

### `zeiten`
- **h2:** Öffnungszeiten
- **tabelle:**
  - Montag bis Donnerstag: 17 bis 22 Uhr
  - Freitag: 17 bis 24 Uhr
  - Samstag: 14 bis 24 Uhr
  - Sonntag: 14 bis 22 Uhr
- **status offen:** Jetzt geöffnet, heute bis {22} Uhr
- **status vorher:** Heute ab {17} Uhr geöffnet
- **status nachher:** Jetzt geschlossen, morgen ab {17} Uhr geöffnet
- **hinweis:** An Feiertagen rufen Sie bitte vorher an.

### `anfahrt`
- **h2:** So finden Sie uns
- **adresse:** Restaurant Kogan / Warnowufer 59 / 18057 Rostock
- **link:** Route planen
- **aria-label:** Route in Google Maps planen, öffnet eine neue Seite
- **telefon:** 0163 255 24 96
- **e-mail:** info@restaurant-kogan.de

---

## Formular- und Fehlermeldungen

### Für die Demo (E-Mail-Anfrage)
- **kein Tag gewählt:** Bitte wählen Sie einen Tag.
- **keine Uhrzeit gewählt:** Bitte wählen Sie eine Uhrzeit.
- **heute zu spät:** Für heute können Sie hier nichts mehr anfragen. Rufen Sie uns bitte an oder wählen Sie einen anderen Tag.
- **e-mail-programm öffnet sich nicht:** Es hat sich nichts geöffnet? Schreiben Sie an info@restaurant-kogan.de oder rufen Sie an: 0163 255 24 96.
- **ohne JavaScript:** Die Auswahl funktioniert in Ihrem Browser gerade nicht. Rufen Sie uns an oder schreiben Sie an info@restaurant-kogan.de.

### Vorrat, falls später ein echtes Formular kommt
- **felder:** Ihr Name · Ihre Telefonnummer · Ihre E-Mail-Adresse · Ihre Wünsche (freiwillig)
- **name leer:** Bitte tragen Sie Ihren Namen ein.
- **telefon leer:** Bitte tragen Sie Ihre Telefonnummer ein.
- **telefon falsch:** Diese Telefonnummer sieht unvollständig aus. Bitte prüfen Sie sie.
- **e-mail falsch:** Bitte prüfen Sie Ihre E-Mail-Adresse. Sie braucht ein @ und eine Endung wie .de.
- **button:** Tisch anfragen
- **button beim Senden:** Wird gesendet …
- **gesendet:** Danke, Ihre Anfrage ist da. Ihr Tisch ist reserviert, sobald wir Ihnen zusagen.
- **senden fehlgeschlagen:** Das hat leider nicht geklappt. Bitte versuchen Sie es noch einmal oder rufen Sie an: 0163 255 24 96.

---

## Seite: 404

- **h1:** Dieser Platz ist leer
- **text:** Die Seite gibt es nicht oder nicht mehr. Hier geht es weiter:
- **button:** Zur Startseite (`/`)
- **links:** Speisekarte ansehen (`/speisekarte/`) · Tisch reservieren (`/kontakt/#reservieren`)

---

## Seite: Impressum (`/impressum/`) · nur Gerüst

- **h1:** Impressum
- **h2:** Angaben gemäß § 5 DDG
  - Restaurant Kogan
  - [FEHLT: Inhaber und Rechtsform, bitte bestätigen]
  - Warnowufer 59
  - 18057 Rostock
- **h2:** Kontakt
  - Telefon: 0163 255 24 96
  - E-Mail: info@restaurant-kogan.de
- **h2:** Umsatzsteuer
  - [FEHLT: Umsatzsteuer-Identifikationsnummer, falls vorhanden]
- **h2:** Registereintrag
  - [FEHLT: nur falls eingetragen, sonst Abschnitt streichen]
- **h2:** Zuständige Behörde
  - [FEHLT: nur falls erforderlich, sonst Abschnitt streichen]
- **h2:** Verbraucherstreitbeilegung
  - [FEHLT: Erklärung des Betriebs]

Intern: Laut Suchauszügen ist Vitali Kogan Inhaber, ein Einzelunternehmen ist wahrscheinlich. Beides erst nach Bestätigung eintragen.

## Seite: Datenschutz (`/datenschutz/`) · nur Gerüst

- **h1:** Datenschutz
- **h2:** Verantwortlich
  - [FEHLT: Name und Anschrift wie im Impressum]
- **h2:** Hosting und Server-Protokolle
  - [FEHLT: Anbieter und Rechtstext]
- **h2:** Kontakt per E-Mail und Telefon
  - [FEHLT: Rechtstext]
- **h2:** Tischanfragen
  - [FEHLT: Rechtstext, abhängig vom Reservierungsweg]
- **h2:** Link zu Google Maps
  - [FEHLT: Rechtstext]
- **h2:** Cookies und Schriften
  - [FEHLT: Text nach der technischen Endprüfung]
- **h2:** Ihre Rechte
  - [FEHLT: Rechtstext mit zuständiger Aufsichtsbehörde]

Intern: Laut Design keine externen Anfragen und Schriften lokal. Rechtstexte nicht selbst formulieren, sondern vor dem Livegang prüfen lassen.

---

## Alt-Texte

| Bild | alt / aria-label |
|---|---|
| Logo in der Kopfzeile | leer (`alt=""`), der Name steht daneben |
| Logo im Fuß | Logo Restaurant Kogan |
| Film und Kopfbilder (canvas) | leer (`aria-hidden="true"`), der Text daneben erzählt dasselbe |
| Gerichte in der Wabe auf der Startseite | leer (`alt=""`), Name und Beschreibung stehen daneben |
| Chinkali-Grafik in `biss` | Illustration: eine Chinkali-Teigtasche auf einem Teller |

**Wenn eine Illustration allein steht (z. B. auf `/georgische-kueche/`):**

| Datei | alt |
|---|---|
| `kchatschapuri-kogan.svg` | Illustration: rundes Kchatschapuri mit Käse, Gorgonzola und Feigenstücken |
| `chinkali.svg` | Illustration: fünf Chinkali im Kreis auf einem roten Teller, von oben |
| `badridjani.svg` | Illustration: vier Auberginenröllchen mit Granatapfelkernen und Kräutern |
| `mzwadi.svg` | Illustration: zwei gegrillte Fleischspieße mit Zwiebelringen |
| `adscharuli.svg` | Illustration: Topf mit geschmortem Gemüse in roter Soße |
| Bild Berge | Illustration: Sonne hinter Bergketten mit Wehrtürmen, wie aus rotem Papier geschnitten |
| Bild Brot | Illustration: schiffchenförmiges Brot mit leuchtendem Eigelb in der Mitte |
| Bild Wein | Illustration: Tongefäß in der Erde, darüber Weinreben |
| Bild Tafel | Illustration: gedeckter Tisch mit Kerze unter einem Kronleuchter, dahinter Schiffsmasten |

---

## Textänderungen gegenüber dem Prototyp

| Stelle | Vorher | Jetzt | Grund |
|---|---|---|---|
| Kapitel 1, georgisch | კავკასია | ხინკალი | Das alte Wort steht nicht in der Recherche. „Chinkali“ kommt im Text vor und ist belegt |
| Kapitel 1, Text | „Georgien liegt zwischen …“ | Chinkali aus den Bergen, Brot vom Schwarzen Meer | Nur belegte Aussagen, kürzer |
| Kapitel 2, Text 1 | „Beim Adjaruli ist es …“ | „Das Adjaruli ist …“ | Klarer |
| Kapitel 3 | „mit Noten von“ | „Er schmeckt nach“ | Einfacher |
| Kapitel 4 | „Die Gerichte stehen in der Mitte, und jeder kostet von allem“ | Einladung zum Teilen | War zu nah am nicht freigegebenen WIRO-Zitat |
| `karte`, Text | „So wird in Georgien gegessen“ | gestrichen | Gleicher Grund |
| `karte`, Knopf | Ganze Speisekarte ansehen | Zur Speisekarte | Wir zeigen nur eine Auswahl |
| Adscharuli | Gemüse-Schmorgericht mit … | Schmorgericht aus … | Kürzer |
| `biss`, Schritte | „ganz ohne Besteck“, „heiße Brühe“ | gestrichen, in Sie-Form | Nicht belegt, Anrede einheitlich |
| `biss` | kein Link | Link zu `/georgische-kueche/` | Führt weiter |
| Zeiten | 17–22 Uhr | 17 bis 22 Uhr | Ohne Strich, besser vorzulesen |
| Status nachher | Geschlossen, morgen ab … | Jetzt geschlossen, morgen ab … geöffnet | Klarer |
| Reservierung, Hinweis | „wenn das Restaurant zusagt“ | „wenn wir Ihnen zusagen“ | Wir-Form wie überall |
| E-Mail-Text | Name, Telefon | dazu Wünsche | Allergien, Kinderstuhl usw. |
| `/speisekarte/`, Kopf | „Preise und Allergene folgen …“ | Auswahl, eigener Preishinweis | Klang unfertig |
| `/speisekarte/` | 11 Einträge | alle geeigneten Einträge aus der Recherche | Auftrag |
| `/georgische-kueche/` | vier Wörter | fünf Wörter und Schrift | Tamada ergänzt |
| Überschriften der Unterseiten | Speisekarte · Georgische Küche · Kontakt | Georgische Speisekarte · Georgische Küche, einfach erklärt · Tisch reservieren am Stadthafen | Abgestimmt mit `04-seo.md` |
| Start, unter der h1 | keine Zeile | Restaurant Kogan, Rostock | Abgestimmt mit `04-seo.md` |
| Impressum, Datenschutz | Absätze auf `/kontakt/` | eigene Seiten | Vorgabe Chef |
| Fuß | „Unverbindliche Demo“ | „Unverbindlicher Entwurf, keine offizielle Website“, dazu Adresse und Kontakt | Eindeutiger |

---

## Erst nach Freigabe durch den Inhaber (nicht einbauen)

1. **Zitat für Kapitel 4** (WIRO-Magazin, 16.03.2026, Wortlaut nur aus Suchauszug):
   „In Georgien muss viel Essen auf dem Tisch stehen, am besten in der Mitte, damit jeder von jedem Gericht kosten kann.“ · Vitali Kogan
2. **Zitat für `/kontakt/`** (gleiche Quelle, über den Ausblick):
   „Da fühlt man sich hier ein bisschen wie an der Côte d’Azur.“ · Vitali Kogan
3. **Startsatz mit Jahr:** Seit 2025 gibt es bei uns am Warnowufer in Rostock moderne georgische Küche, mit Kchatschapuri, Chinkali und Wein aus Kachetien.
4. **Zum Raum für `/kontakt/`:** Sie sitzen auf Samtsesseln unter Kronleuchtern, vor feinen Stofftapeten.
5. **Zum Inhaber:** Vitali Kogan ist Berliner mit osteuropäischen Wurzeln und kocht für sein Leben gern. Rostock ist seine neue Heimat.
6. **Terrasse, Marinablick, Business Lunch:** bewusst kein Text. Erst klären, ob es sie gibt.

# Quellen
- `01-recherche.md`: Abschnitte 1, 2, 3, 5 und 11. `03-design.md`, `00-briefing.md`, Prototyp samt `site.js` und Screenshots. Keine eigene Recherche.

# Unsicher / Platzhalter

**[FEHLT]**
- `/speisekarte/`: Allergene und Zusatzstoffe je Gericht
- `/impressum/`: Inhaber und Rechtsform, USt-IdNr., Register, Behörde, Streitbeilegung
- `/datenschutz/`: alle Rechtstexte

**Steht auf der Seite, muss der Inhaber bestätigen**
- Öffnungszeiten, Telefonnummer, E-Mail
- Alle Gerichte, Beschreibungen und Schreibweisen, besonders die Marke „vegan“
- Rezeptur von Megruli und Adjaruli im Haus, eigener Name des Kchatschapuri mit Rübenblättern
- Weine, Geschmack, Speiseempfehlung, Temperatur. Getränkeauswahl

**Georgische Wörter, vom Restaurant gegenlesen**

| Wort | Bedeutung | Stand in der Recherche |
|---|---|---|
| ხაჭაპური | Kchatschapuri | belegt |
| ხინკალი | Chinkali | belegt |
| ქვევრი | Qvevri | nur Allgemeinwissen |
| სუფრა | Supra | nur Allgemeinwissen |
| თამადა | Tamada | nur Allgemeinwissen |

# Für Kollegen
- **Webentwickler:** Fehler in `site.js`: Zwischen zwei Stunden und anderthalb Stunden vor Schluss ist „Heute“ noch wählbar, aber die Liste der Uhrzeiten leer. Dann steht „um undefined Uhr“ im Satz und in der E-Mail. Bitte „Heute“ ausblenden oder die Meldung „heute zu spät“ zeigen.
- **Webentwickler:** Die Anfrage geht an die echte Adresse des Restaurants. Beim Testen nichts abschicken.
- **SEO und Webentwickler:** Das JSON-LD „Menu“ in `04-seo.md` um Salate, Megruli, Adjaruli, Rübenblätter-Kchatschapuri, Kinder und Getränke ergänzen, damit es der sichtbaren Karte entspricht. Der Menüpunkt „Start“ aus `04-seo.md` fehlt im Prototyp, dort führt das Logo zur Startseite.
- **Weggelassen:** Alkoholfreie Aperitifs, weil der Auszug dort Aperol und Campari nennt und das so nicht stimmen muss. Beilagen und Soßen fehlen in der Recherche.
