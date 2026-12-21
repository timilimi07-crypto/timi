# 04 – Texte: Café Mokka – Bistro | Events | Catering
Stand: 2026-12-21 · von: Texter

**Grundlage:** `00-briefing.md` (inkl. Nachtrag), `01-recherche.md` (alle Fakten), `03-design.md` (HANDGEMACHT inkl. Chef-Entscheidung), Prototyp `material/prototyp-handgemacht/index.html` (Abschnitte, IDs und Zeichnungs-Stationen übernommen).
**SEO:** `04-seo.md` kam während der Arbeit dazu und ist eingearbeitet (Title/Meta, H1 mit Kicker, `#wochenkarte`, Unterseiten `/catering/` und `/events/`, URLs mit Schrägstrich). Wo ich aus Faktengründen abweiche, steht es dabei und unter „Für Kollegen“. `02-social-media.md` gibt es für diesen Kunden nicht; den Ton habe ich aus Recherche und Design abgeleitet (siehe unten).

**Ton:** Sie-Form, warm, kurz, ein bisschen verschmitzt, wie die Inhaberin, die gerade zwischen zwei Tellern kurz an den Tisch kommt. Kein Agentur-Deutsch. Sichtbar **„pflanzlich“**, das Wort „vegan“ kommt im sichtbaren Text nicht vor (unbestätigt, Wunsch der Inhaberin laut Nordkurier). Kein „Moin“ und kein Plattdeutsch, weil nichts darauf hindeutet, dass die Inhaberin so spricht.

**Markierungen:**
- `[FEHLT: …]` = Angabe fehlt, muss vom Kunden kommen.
- `[PRÜFEN: …]` = Angabe ist da, aber unsicher (Quellen widersprechen sich oder nur Suchauszug).
- `[FREIGABE INHABERIN]` = Formulierung ist nicht belegt, nur Ton/Vorschlag. Darf erst nach Okay der Inhaberin live gehen.

---

## Ergebnis

### Seitenübersicht
| Datei | Inhalt |
|---|---|
| `/` | Startseite (Prototyp-Abschnitte + Daumenleiste; Events & Catering als Teaser) |
| `/catering/` | Catering-Seite mit Anfragezettel („Catering“ vorausgewählt) |
| `/events/` | Events-Seite mit Anfragezettel („Event im Café“ vorausgewählt) |
| `/impressum/` | Impressum (Gerüst mit Platzhaltern) |
| `/datenschutz/` | Datenschutzerklärung (Gerüst mit Platzhaltern) |
| `/404.html` | Fehlerseite |

Hauptmenü (alle Seiten, laut SEO): Wochenkarte (`/#wochenkarte`) · Café (`/#cafe`) · Catering (`/catering/`) · Events (`/events/`) · Besuch (`/#besuch`)

---

## Seite: Startseite (`/`)

### Kopf
- **title** (55 Zeichen, von SEO): `Café Mokka Rostock – pflanzlicher Mittagstisch Südstadt`
- **meta description** (141 Zeichen, von SEO): `Mittagscafé im Beginenhof, Südstadt Rostock: jede Woche ein neues pflanzliches Gericht, Kaffee, hausgemachter Kuchen, Crêpes. Di–Fr ab 11:30.` `[PRÜFEN: Öffnungszeit]`
- Variante, **nur wenn die Inhaberin „vegan“ bestätigt** `[PRÜFEN]` (Chef-Regel: „vegan“ nur dezent in Meta/SEO): `Pflanzlich, also komplett vegan: Mittagstisch im Beginenhof, Südstadt Rostock. Jede Woche ein neues Gericht, Kuchen, Events und Catering.` (137 Zeichen)
- **og:title / og:description:** wie in `04-seo.md`.

### Abschnitt `top` (Kopfleiste, sticky)
- **wortmarke:** Café Mokka
- **unterzeile (Handschrift):** Bistro · Events · Catering
- **menü:** Wochenkarte · Café · Catering · Events · Besuch
- **status (Live, kurz):** siehe „Live-Status“ unten
- **button:** Anrufen → `tel:+491784080619` `[PRÜFEN: Nummer]`
- **aria-label Wortmarke:** Café Mokka – zum Anfang

### Abschnitt `start` / Hero (Station: Unterstrich → Kräuterzweig)
- **h1, Teil 1 (Kicker-Optik, steht laut SEO IN der h1):** Mittagstisch im Beginenhof · Südstadt Rostock
- **h1, Teil 2 (groß):** Pflanzlich *gekocht.* `[FREIGABE INHABERIN]` (Textvorschlag des Designers)
- **text (Hero-Satz: was, woher, seit wann):**
  Seit Mai 2026 kocht Café Mokka im Beginenhof in der Rostocker Südstadt pflanzlich: jede Woche ein neues warmes Mittagsgericht, dazu Kaffee, hausgemachter Kuchen, Crêpes und Waffeln. Kleine Events feiern Sie bei uns, mit dem Catering kommen wir zu Ihnen.
- **button 1:** Wochenkarte ansehen → `#wochenkarte`
- **button 2:** Event oder Catering anfragen → `#anfrage`
- **notiz an der Zeichnung (Handschrift):** frische Kräuter ↘

### Abschnitt `feld` – Vom Feld nebenan (Station: Möhre)
- **eyebrow:** vom Feld nebenan
- **überschrift (h2):** Gemüse mit *Herkunft.*
- **text:**
  Gemüse und Kräuter für unsere Küche kommen von einer Bäuerin aus der Umgebung. Gekocht wird hier im Café, von Hand. Und weil das Mittagessen jede Woche wechselt, lohnt sich der zweite Besuch.
  > Hinweis Webentwickler: Der Prototyp-Satz „Was gerade wächst, landet auf dem Teller, darum ändert sich das Mittagessen jede Woche“ stellt einen Zusammenhang her, der nicht belegt ist. Bitte durch den Text oben ersetzen. „Gekocht wird hier im Café, von Hand“ ist abgeleitet aus „hausgemacht“ + Inhaberin ist Köchin – falls zu weit gefasst: `[PRÜFEN]`.
- **handschrift-satz:** Pflanzlich, regional und so lecker, dass niemand etwas vermisst. `[FREIGABE INHABERIN]` (Textvorschlag des Designers)

### Abschnitt `wochenkarte` (bisher `woche`) – Wochenkarte (Station: dampfende Schüssel)
- **eyebrow:** Mittagstisch · Di bis Fr ab 11:30 `[PRÜFEN: Nordkurier nennt Di–Sa]`
- **überschrift (h2):** Diese *Woche* im Topf.
- **karte-kopf (h3):** Wochenkarte KW `[automatisch]` (laut SEO steht die KW in der h3)
- **zeile 1 – tag:** warm · **was:** `[FEHLT: Gericht der Woche]` · **klein:** `[FEHLT: kurze Beschreibung, Allergene]` · **preis:** `[FEHLT: Preis]`
- **zeile 2 – tag:** dazu · **was:** Sandwiches, Salate oder Wraps · **klein:** je nach Woche · **preis:** `[FEHLT: Preis]`
- **zeile 3 – tag:** süß · **was:** Kuchen, Crêpes & Waffeln · **klein:** hausgemacht · **preis:** `[FEHLT: Preis]`
- **karten-fuß links:** Alles pflanzlich zubereitet.
- **karten-fuß rechts (Link):** Tisch reservieren: 0178 4080619 → `tel:+491784080619`
- **pflege-hinweis (nur Demo, vor Livegang löschen):** **Für Sie, Frau Wunderlich:** Diese Karte ändern Sie montags in zwei Minuten, nur drei Zeilen. Später geht das auch per Formular oder Google-Tabelle.

### Abschnitt `cafe` – Café (Station: Tasse)
- **eyebrow:** Kaffee & Kuchen · Di bis Sa
- **überschrift (h2):** Zeit für *Mokka.*
- **text:**
  Nach dem Mittag noch sitzen bleiben? Gern. Es gibt duftenden Kaffee, Mokka, hausgemachten Kuchen und frische Crêpes und Waffeln.
- Karteikarten-Titel als `<h3>` (SEO).
- **karteikarte 1:** Kaffee & Mokka · `[FEHLT: Preis]`
- **karteikarte 2:** Hausgemachter Kuchen · wechselnd `[PRÜFEN: wechselt die Auswahl?]` · `[FEHLT: Preis]`
- **karteikarte 3:** Frische Crêpes · `[FEHLT: Preis]`
- **karteikarte 4:** Waffeln · `[FEHLT: Preis]`
- **polaroid:** `[FEHLT: Foto vom Kuchentresen]` · **bildunterschrift (Handschrift):** unser Tresen
- **alt-text (sobald Foto da):** Kuchentresen im Café Mokka im Beginenhof

### Abschnitt `wohnzimmer` – Wohnzimmer fürs Viertel (Station: Sonne)
- **eyebrow:** ein Wohnzimmer fürs Viertel
- **überschrift (h2):** Kommen Sie zum
- **eingekringelte Wörter:** Genießen · Austauschen · Arbeiten · Feiern
- **text (neu, unter den Wörtern):** Ob Mittagspause, Laptop-Nachmittag oder Kaffee mit der Nachbarin: Im Mokka ist Platz für alles davon.
- **fakt 1:** 70 m² · Gastraum
- **fakt 2:** 50 m² · Sonnenterrasse
- **notiz an der Sonne (Handschrift):** 50 m² Sonne
- **zitat:** „Seit der Eröffnung rennen mir die Leute die Bude ein.“
- **quelle:** Julia Wunderlich, Inhaberin, im Nordkurier (2026) `[PRÜFEN: genaues Artikeldatum; Inhaberin fragen, ob sie das Zitat auf ihrer Seite möchte]`

### Abschnitt `events` – Events & Catering (Stationen: Wimpelkette, Picknickkorb)
Laut SEO wird dieser Abschnitt zum Teaser für `/events/` und `/catering/`. Der Anfragezettel bleibt trotzdem auch auf der Startseite (`#anfrage`): Er ist der Kern des Pitches und das Ziel der Daumenleiste.
- **eyebrow:** Bistro · Events · Catering
- **überschrift (h2):** Feiern Sie bei uns – *oder wir kommen zu Ihnen.*

**Karte „Events im Café“**
- **überschrift (h3):** Events im Café
- **text:** Kleine Veranstaltungen im Café sind auf Anfrage möglich. Sie erzählen uns, was Sie feiern, wir kümmern uns um das pflanzliche Essen.
- **haken 1:** Beispiele: Geburtstag, Teamessen, Familienfeier `[FREIGABE INHABERIN: Beispiel-Anlässe]`
- **haken 2:** Termine früh anfragen, die Nachfrage ist groß. `[FREIGABE INHABERIN]` (Textvorschlag des Designers, abgeleitet aus 6 Vorbuchungen vor Eröffnung lt. Nordkurier)
- **haken 3:** Terrasse mitnutzen `[PRÜFEN: für Events buchbar?]`
- **haken 4:** Platz für `[FEHLT: max. Personen drinnen / mit Terrasse]` · Kosten `[FEHLT: Raummiete oder Pauschale?]`
- **link:** Mehr zu Events → `/events/`
- **hinweis Webentwickler:** „Lesung oder Kurs“ aus dem Prototyp streichen. Kurse und Kulturabende sind laut Recherche nur *geplant* und als Angebot des Cafés gedacht, nicht als buchbarer Anlass.

**Karte „Catering außer Haus“**
- **überschrift (h3):** Catering außer Haus
- **text:** Pflanzliches Catering mit Speisen nach Ihrer Wahl, zum Beispiel als Buffet oder mit Grillgemüse. Sie sagen, was Sie vorhaben, wir machen Ihnen ein Angebot.
- **haken 1:** Beispiele: Firmenfeier, Familienfest, Seminar `[FREIGABE INHABERIN: Beispiel-Anlässe]`
- **haken 2:** Abholung oder Lieferung `[PRÜFEN]` · Liefergebiet `[FEHLT]`
- **haken 3:** Mindestmenge, Vorlaufzeit, Preise `[FEHLT]`
- **link:** Mehr zum Catering → `/catering/`

### Abschnitt `anfrage` – Anfragezettel (Formular)
- **überschrift (h3):** Ihr *Anfragezettel*
- **einleitung:** Ein paar Angaben genügen. Wir melden uns, sobald der Mittagstisch durch ist, und Ihr Telefon bleibt ruhig. `[PRÜFEN: Antwortweg/-zeit mit Inhaberin klären; Satz ggf. kürzen auf „Ein paar Angaben genügen, wir melden uns.“]`
- **demo-hinweis (nur Pitch):** Demo: In dieser Vorschau wird nichts verschickt.

**Feld 1 – Café oder Catering** (Pflicht, Häkchen-Auswahl)
- **legend:** Wo soll es stattfinden?
- **option a:** Feier bei Ihnen im Café
- **option b:** Catering – das Essen kommt zu mir
  > Formulierung aus Sicht der Gäste (Zettel = Gast schreibt ans Café). Werte im Formular: `Event im Café` / `Catering außer Haus` (für die Mail an die Inhaberin eindeutig).

**Feld 2 – Anlass** (Pflicht, Auswahl-Chips, eins wählbar)
- **legend:** Was ist der Anlass?
- **chips:** Geburtstag · Familienfeier · Firmenfeier / Teamessen · Seminar / Tagung · Sonstiges `[FREIGABE INHABERIN: welche Anlässe sie annimmt]`
- **bei „Sonstiges“ Zusatzfeld:** Erzählen Sie kurz, was Sie vorhaben.

**Feld 3 – Gästezahl** (Pflicht, Regler + Zahlenfeld)
- **label:** Wie viele Gäste ungefähr?
- **anzeige am Regler:** `[Zahl]` Gäste
- **spanne:** `[PRÜFEN: von … bis … Personen – Spanne von der Inhaberin; im Café begrenzt durch Platz, Catering ggf. Mindestmenge]`. Bis dahin Regler ohne festes Maximum kommunizieren, also keine Zahl als „Kapazität“ anzeigen.
- **hilfetext:** Eine Schätzung reicht, genau wird's später.
- **hinweis bei Café + hoher Zahl (optional, sobald Kapazität bekannt):** Für so viele Gäste wird es im Café eng. Wir finden gemeinsam eine Lösung, oder Sie nehmen das Catering. `[FEHLT: Kapazität]`

**Feld 4 – Datum** (Pflicht)
- **label:** An welchem Tag?
- **hilfetext:** Noch unsicher? Tragen Sie Ihren Wunschtermin ein, den Rest klären wir.

**Feld 5 – Ort** (nur bei Catering sichtbar)
- **label:** Wohin soll das Essen?
- **platzhalter:** Ort oder Adresse

**Feld 6 – Wünsche** (freiwillig)
- **label:** Was schwebt Ihnen vor?
- **platzhalter:** z. B. Buffet, Fingerfood, Kuchen, Unverträglichkeiten, Budget

**Feld 7 – Name** (Pflicht) · **label:** Ihr Name
**Feld 8 – Kontakt** (Pflicht) · **label:** Telefon oder E-Mail · **hilfetext:** Wie sollen wir Sie erreichen?

**Einwilligung** (Pflicht)
- Ich bin einverstanden, dass Café Mokka meine Angaben nutzt, um meine Anfrage zu bearbeiten. Mehr dazu in der [Datenschutzerklärung](/datenschutz/).

**Buttons und Rückmeldungen**
- **button:** Zettel abgeben
- **daneben (Handschrift):** oder einfach anrufen: 0178 4080619
- **fehler (allgemein):** Da fehlt noch etwas. Bitte schauen Sie auf die markierten Felder.
- **fehler Anlass:** Bitte wählen Sie einen Anlass.
- **fehler Gäste:** Bitte geben Sie ungefähr an, wie viele Gäste kommen.
- **fehler Datum:** Bitte wählen Sie einen Tag.
- **fehler Name:** Wie dürfen wir Sie ansprechen?
- **fehler Kontakt:** Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse an.
- **fehler Einwilligung:** Bitte setzen Sie noch das Häkchen beim Datenschutz.
- **danke-stempel:** Danke!
- **danke-satz (Handschrift):** Ihr Zettel ist angekommen.
  > Prototyp schreibt „Ihr Zettel liegt jetzt bei Julia.“ – Vorname-Duzton ist nicht abgestimmt. Ersetzen. Nur mit `[FREIGABE INHABERIN]` „… liegt jetzt bei Julia“ behalten.
- **danke-text (live):** Wir melden uns so schnell wie möglich, meistens nach dem Mittagstisch. `[PRÜFEN: Antwortzeit]`
- **danke-text (nur Demo):** Demo-Modus: Es wurde nichts verschickt. In der fertigen Seite landet Ihre Anfrage direkt im Postfach von Café Mokka. Hier können Sie sie testweise als E-Mail öffnen:
- **danke-button (nur Demo):** Als E-Mail öffnen
- **mail-betreff (mailto):** `Anfrage über die Website: [Anlass], [Datum], [Zahl] Gäste`

### Abschnitt `besuch` – Besuch (Station: Ortsmarke)
- **eyebrow:** so finden Sie uns
- **überschrift (h2):** Im *Beginenhof.*
- **live-text:** siehe „Live-Status“ unten
- **öffnungszeiten:** Montag geschlossen · Dienstag bis Freitag 11:30 – 17:30 · Samstag 12:30 – 17:30 · Sonntag geschlossen `[PRÜFEN: Zeiten laut bestehender Website, Quellen widersprechen sich]`
- **kleingedrucktes:** Mittagstisch Di bis Fr ab 11:30. Feiertage und Betriebsferien: `[FEHLT]`
- **adresse (als `<address>`, laut SEO):** Café Mokka, Ernst-Haeckel-Straße 1, 18059 Rostock (Südstadt), im Beginenhof
- **telefon:** 0178 4080619 `[PRÜFEN]`
- **mail:** kontakt.cafemokka@mail.de
- **instagram:** `[FEHLT: Handle]` – Zeile ausblenden, wenn es kein Konto gibt.
- **button 1:** Route planen → Google-Maps-Link (wie Prototyp)
- **button 2:** Jetzt anrufen → `tel:+491784080619`

### Live-Status (Kopf kurz / Besuch lang) – Texte im Skript
| Lage | kurz (Kopf) | lang (Besuch) |
|---|---|---|
| geöffnet | Geöffnet · bis 17:30 | Jetzt geöffnet, noch bis 17:30 Uhr. Kommen Sie vorbei. |
| vor Öffnung | Heute ab 11:30 | Heute öffnen wir um 11:30 Uhr. |
| geschlossen | Geschlossen · morgen ab 11:30 | Gerade geschlossen. Wieder da: morgen ab 11:30 Uhr. |
| geschlossen (Wochenende) | Geschlossen · Di ab 11:30 | Gerade geschlossen. Wieder da: Dienstag ab 11:30 Uhr. |
| ohne JS | Öffnungszeiten | Öffnungszeiten |
| Ausnahme (Feiertag/Urlaub, später pflegbar) | Heute geschlossen | Heute haben wir geschlossen. `[FEHLT: Feiertage/Betriebsferien]` |

### Abschnitt Footer (Station: Herz)
- **handschrift:** bis bald im Beginenhof
- **riesen-wortmarke:** Mok*ka*
- **links:** Impressum → `/impressum/` · Datenschutz → `/datenschutz/` · Event & Catering anfragen → `#anfrage`
- **kleingedrucktes:** Café Mokka – Bistro | Events | Catering · Inhaberin Julia Wunderlich · Ernst-Haeckel-Straße 1, 18059 Rostock
- **entwurfs-hinweis (nur Demo):** Entwurf: Farben, Schriften und Zeichnungen sind ein Vorschlag und noch nicht mit Café Mokka abgestimmt.

### Daumenleiste (Handy)
- Anrufen · Route · Anfragen

### Alt-Texte / aria (Zeichnungen sind Deko)
- Alle Strichzeichnungen `aria-hidden="true"`; die Bedeutung steht im Text. Ausnahme: keine.
- Feder und Aquarell: `aria-hidden="true"`.

---

## Seite: Catering (`/catering/`)
Gleicher Kopf, Footer, Daumenleiste. Stationen der Linie: Picknickkorb oben, Schüssel in der Mitte, Ortsmarke unten (Zeichnungen aus dem Prototyp wiederverwenden).
- **title** (50, von SEO): `Catering Rostock pflanzlich – Café Mokka, Südstadt`
- **meta description** (149, angepasst): `Pflanzliches Catering aus der Südstadt Rostock: Buffet oder Grillgemüse, Speisen nach Ihren Wünschen. Jetzt per Anfragezettel unverbindlich anfragen.`
  > Abweichung von SEO: Deren Fassung nennt „Kuchen“ als Catering-Baustein. Das ist nur fürs Café belegt, nicht fürs Catering. Sobald die Inhaberin Kuchen fürs Catering bestätigt, gilt die SEO-Fassung.

**Abschnitt `catering-hero`** (Station: Picknickkorb)
- **h1, Teil 1 (Kicker-Optik):** Catering · Rostock und Umgebung `[PRÜFEN: Liefergebiet – bis dahin ggf. nur „Catering · Rostock“]`
- **h1, Teil 2:** Pflanzlich *aufgetischt.* `[FREIGABE INHABERIN]` (Vorschlag von SEO)
- **text:**
  Seit Mai 2026 kocht Café Mokka im Beginenhof in der Rostocker Südstadt pflanzlich. Mit dem Catering kommt diese Küche zu Ihnen: zur Firmenfeier, zum Familienfest, ins Seminar. `[FREIGABE INHABERIN: Beispiel-Anlässe]`
- **button 1:** Catering anfragen → `#anfrage`
- **button 2:** Jetzt anrufen → `tel:+491784080619`

**Abschnitt `catering-was`** (Station: Schüssel)
- **überschrift (h2):** Was auf den *Tisch* kommt
- **text:**
  Sie suchen aus, was es geben soll. Das kann ein Buffet sein oder Grillgemüse, alles pflanzlich zubereitet. Was genau passt, besprechen wir mit Ihnen.
- **text 2:** Gemüse und Kräuter für unsere Küche kommen von einer Bäuerin aus der Umgebung.
- **bausteine (Karteikarten, nur nach Freigabe):** Buffet · Grillgemüse · Sandwiches · Salate · Wraps · Kuchen · Crêpes · Waffeln · Kaffee & Mokka `[FREIGABE INHABERIN: belegt sind fürs Catering nur „individuelle Auswahl, z. B. Buffet, Grillgemüse“; der Rest stammt aus dem Café-Angebot]`
- **notiz (Handschrift):** alles pflanzlich

**Abschnitt `catering-ablauf`**
- **überschrift (h2):** So *läuft's*
- **schritt 1 (h3):** Zettel ausfüllen · Anlass, Gästezahl, Datum und Ort, mehr braucht es nicht.
- **schritt 2 (h3):** Angebot bekommen · Wir melden uns mit einem Vorschlag. `[PRÜFEN: Antwortzeit]`
- **schritt 3 (h3):** Genießen · Sie sagen zu, wir kochen. `[PRÜFEN: Abholung oder Lieferung]`
- **gut zu wissen (h2):** Gut zu *wissen*
  - Mindestmenge: `[FEHLT]`
  - Vorlaufzeit: `[FEHLT]`
  - Liefergebiet: `[FEHLT]`
  - Preisrahmen: `[FEHLT]`
  - Geschirr und Besteck: `[FEHLT]`
  - Unverträglichkeiten: Schreiben Sie sie einfach auf den Zettel.
  > Zeilen ohne Antwort vor Livegang ausblenden, nicht mit „auf Anfrage“ füllen.

**Abschnitt `anfrage`** – derselbe Anfragezettel wie auf der Startseite, „Catering – das Essen kommt zu mir“ vorausgewählt.
- **überschrift:** Ihr *Catering-Zettel*

**Abschnitt `mehr`** (vor dem Footer, interne Links laut SEO)
- **text:** Lieber bei uns feiern? → `/events/` „Events im Café ansehen“ · Was diese Woche im Topf ist → `/#wochenkarte` „Wochenkarte ansehen“ · Anfahrt → `/#besuch` „Route planen“

---

## Seite: Events (`/events/`)
Gleicher Kopf, Footer, Daumenleiste. Stationen: Wimpelkette oben, Sonne in der Mitte, Ortsmarke unten.
- **title** (53, von SEO): `Feiern im Café Mokka – Events in der Südstadt Rostock`
- **meta description** (155, angepasst): `Geburtstag, Teamessen oder Familienfeier im Café Mokka im Beginenhof, Südstadt Rostock: 70 m² Gastraum, 50 m² Sonnenterrasse, pflanzliches Essen. Anfragen.`
  > Abweichung von SEO: „Kurs“ als Anlass gestrichen. Kurse sind laut Recherche nur geplant und ein Angebot des Cafés, kein buchbarer Anlass. Beispiel-Anlässe `[FREIGABE INHABERIN]`.

**Abschnitt `events-hero`** (Station: Wimpelkette)
- **h1, Teil 1 (Kicker-Optik):** Feiern in der Südstadt Rostock
- **h1, Teil 2:** Ihr Fest im *Mokka.* `[FREIGABE INHABERIN]` (Vorschlag von SEO)
- **text:**
  Kleine Veranstaltungen im Café sind bei uns auf Anfrage möglich, mitten im Beginenhof. Sie bringen die Gäste mit, wir sorgen für pflanzliches Essen.
- **button 1:** Termin anfragen → `#anfrage`
- **button 2:** Jetzt anrufen → `tel:+491784080619`

**Abschnitt `events-raum`** (Station: Sonne)
- **überschrift (h2):** Der *Raum*
- **fakt 1:** 70 m² · Gastraum
- **fakt 2:** 50 m² · Sonnenterrasse `[PRÜFEN: für Events mitbuchbar?]`
- **plätze:** `[FEHLT: Personen sitzend/stehend, drinnen und mit Terrasse]`
- **foto:** `[FEHLT: Foto Gastraum / Terrasse]`

**Abschnitt `events-anlaesse`**
- **überschrift (h2):** Wofür *Platz* ist
- **text:** Zum Beispiel ein Geburtstag, ein Teamessen oder eine Familienfeier. `[FREIGABE INHABERIN: Beispiel-Anlässe]` Sie haben etwas anderes vor? Schreiben Sie es auf den Zettel.
- **hinweis:** Termine früh anfragen, die Nachfrage ist groß. `[FREIGABE INHABERIN]` (Designer-Vorschlag)

**Abschnitt `events-essen`**
- **überschrift (h2):** Essen & *Getränke*
- **text:** Pflanzlich, nach Absprache. Gemüse und Kräuter kommen von einer Bäuerin aus der Umgebung. Was auf den Tisch kommt, besprechen wir mit Ihnen.
- **getränke:** `[FEHLT: was es gibt, eigene Getränke erlaubt?]`

**Abschnitt `events-kosten`**
- **überschrift (h2):** Was es *kostet*
- **text:** `[FEHLT: Raummiete, Pauschale oder Mindestverzehr]`. Bis die Angabe da ist: „Das hängt vom Anlass ab. Schicken Sie uns den Zettel, Sie bekommen ein Angebot.“ `[FREIGABE INHABERIN]`

**Abschnitt `anfrage`** – derselbe Anfragezettel, „Feier bei Ihnen im Café“ vorausgewählt.
- **überschrift:** Ihr *Event-Zettel*

**Abschnitt `mehr`**
- **text:** Lieber bei Ihnen feiern? → `/catering/` „Catering ansehen“ · Anfahrt → `/#besuch` „Route planen“

---

## Seite: Impressum (`/impressum/`)
- **title** (30, von SEO): `Impressum – Café Mokka Rostock`
- **meta description** (91, von SEO): `Impressum von Café Mokka – Bistro, Events, Catering, Ernst-Haeckel-Straße 1, 18059 Rostock.`

> **Hinweis:** Gerüst, keine Rechtsberatung. Vor Livegang von der Inhaberin prüfen lassen; Angaben aus dem bestehenden Impressum auf cafe-mokka-hro.de übernehmen (für uns gesperrt).

**überschrift (h1):** Impressum

**Angaben gemäß § 5 DDG**
Café Mokka – Bistro | Events | Catering
Inhaberin: Julia Wunderlich
Rechtsform: `[FEHLT: Rechtsform, z. B. Einzelunternehmen]`
Ernst-Haeckel-Straße 1
18059 Rostock

**Kontakt**
Telefon: 0178 4080619 `[PRÜFEN]`
E-Mail: kontakt.cafemokka@mail.de

**Umsatzsteuer**
Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: `[FEHLT: USt-ID, falls vorhanden – sonst Absatz streichen]`

**Register**
`[FEHLT: Registereintrag, nur falls vorhanden – sonst Absatz streichen]`

**Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV**
Julia Wunderlich, Anschrift wie oben `[PRÜFEN]`

**Verbraucherstreitbeilegung**
Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. `[PRÜFEN: Haltung der Inhaberin]`

**Website**
Gestaltung und Umsetzung: `[FEHLT: Angabe Tim / Agenturname, falls gewünscht – keine Privatanschrift]`
Zeichnungen: eigene Illustrationen. Schriften: Fraunces, Nanum Pen Script, Bricolage Grotesque (SIL Open Font License), lokal eingebunden.

---

## Seite: Datenschutz (`/datenschutz/`)
- **title** (32, von SEO): `Datenschutz – Café Mokka Rostock`
- **meta description:** laut SEO nicht nötig. Falls doch (126): `So geht Café Mokka mit Ihren Daten um: Anfragezettel, Kontakt per Telefon oder E-Mail, Hosting. Kurz und verständlich erklärt.`

> **Hinweis:** Gerüst für eine statische Seite ohne Tracking, ohne Cookies, mit lokal eingebundenen Schriften, Google Maps nur als Link (kein eingebettetes Kartenfenster) und Formular über Netlify Forms. Ändert sich davon etwas (z. B. Instagram-Einbettung, Analyse-Tool, anderer Hoster), muss der Text angepasst werden. Keine Rechtsberatung; vor Livegang prüfen lassen.

**überschrift (h1):** Datenschutz

**1. Wer ist verantwortlich?**
Julia Wunderlich, Café Mokka – Bistro | Events | Catering, Ernst-Haeckel-Straße 1, 18059 Rostock. Telefon 0178 4080619, E-Mail kontakt.cafemokka@mail.de.

**2. Kurz vorweg**
Diese Website setzt keine Cookies, verwendet keine Analyse-Werkzeuge und lädt keine Schriften oder Karten von fremden Servern. Daten erheben wir nur, wenn Sie uns schreiben oder den Anfragezettel abgeben. `[PRÜFEN: stimmt für die fertige Seite]`

**3. Hosting**
Die Website liegt bei `[FEHLT: Hoster, z. B. Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA – Angaben beim Livegang prüfen]`. Beim Aufruf der Seite verarbeitet der Hoster technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser), damit die Seite ausgeliefert werden kann und sicher läuft. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). `[FEHLT: Auftragsverarbeitungsvertrag geschlossen? Übermittlung in die USA: Grundlage (z. B. EU-US Data Privacy Framework / Standardvertragsklauseln) prüfen]` · Speicherdauer der Server-Logs: `[FEHLT]`

**4. Anfragezettel (Event- und Catering-Anfragen)**
Wenn Sie den Anfragezettel abgeben, verarbeiten wir Ihre Angaben: Ort (Café oder Catering), Anlass, Gästezahl, Datum, bei Catering den Lieferort, Ihre Wünsche, Ihren Namen und Ihre Telefonnummer oder E-Mail-Adresse. Wir nutzen sie nur, um Ihre Anfrage zu beantworten und ein Angebot zu machen (Art. 6 Abs. 1 lit. b DSGVO, Anbahnung eines Vertrags) sowie auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit widerrufen können. Die Formulardaten werden über `[FEHLT: Netlify Forms o. Ä.]` an uns übermittelt und dort `[FEHLT: Speicherdauer beim Dienst]` gespeichert. Wir löschen Ihre Anfrage, wenn sie erledigt ist und keine gesetzlichen Aufbewahrungsfristen entgegenstehen. `[PRÜFEN: konkrete Frist, z. B. 6 Monate nach letzter Nachricht]`

**5. Kontakt per Telefon oder E-Mail**
Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben nur, um Ihr Anliegen zu bearbeiten (Art. 6 Abs. 1 lit. b bzw. f DSGVO). E-Mails erreichen uns über den Anbieter `[FEHLT: Mail-Anbieter, laut Adresse mail.de – prüfen]`.

**6. Links zu anderen Seiten**
Der Button „Route planen“ öffnet Google Maps (Google Ireland Limited). Erst wenn Sie ihn antippen, werden Daten an Google übertragen; dafür gelten die Datenschutzhinweise von Google. `[FEHLT: Instagram-Link, falls vorhanden – gleicher Hinweis für Meta Platforms Ireland Ltd.]`

**7. Ihre Rechte**
Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Eine Einwilligung können Sie jederzeit für die Zukunft widerrufen. Eine kurze Nachricht an kontakt.cafemokka@mail.de genügt.

**8. Beschwerde**
Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für Datenschutz und Informationsfreiheit Mecklenburg-Vorpommern. `[PRÜFEN: aktuelle Anschrift/Website der Behörde einsetzen]`

**Stand:** `[FEHLT: Datum beim Livegang]`

---

## Seite: 404 (`/404.html`)
- **title** (41): `Seite nicht gefunden – Café Mokka Rostock`
- **meta description** (131): `Diese Seite gibt es bei Café Mokka nicht. Hier geht es zurück zur Wochenkarte, zum Anfragezettel und zur Anfahrt in den Beginenhof.`
- **robots:** `noindex`
- **zeichnung (Vorschlag):** die leere Schüssel aus der Wochenkarte, ohne Dampf
- **kicker (Handschrift):** Fehler 404
- **überschrift (h1):** Hier ist der *Teller leer.*
- **text:** Diese Seite gibt es nicht, vielleicht wurde sie verschoben oder der Link hat einen Tippfehler. Das Mittagessen gibt es trotzdem.
- **button 1:** Zur Startseite → `/`
- **button 2:** Wochenkarte ansehen → `/#woche`
- **link:** Event oder Catering anfragen → `/#anfrage`

---

## Liste nötiger Prototyp-Änderungen (für den Webentwickler)
Datei: `material/prototyp-handgemacht/index.html`

1. **`<title>`** (87 Zeichen) und **Meta-Description** (191 Zeichen) ersetzen durch die SEO-Werte oben (55 / 141). Head-Tags, JSON-LD, robots/noindex für die Demo: siehe `04-seo.md`.
2. **Hero:** Kicker in die h1 holen (Markup in `04-seo.md`, Text oben). Hero-Text (`.lead`) ersetzen durch den Hero-Satz oben (mit „Seit Mai 2026“).
2a. **IDs/Links:** `#woche` → `#wochenkarte` (alle Links inkl. Hero-Button). Menü: Wochenkarte · Café · Catering (`/catering/`) · Events (`/events/`) · Besuch. Wochenkarten-Kopf als `<h3>Wochenkarte KW xx</h3>`, Café-Kacheln als `<h3>`, Adresse als `<address>`.
3. **Hero-Button 1** „Zur Wochenkarte“ → „Wochenkarte ansehen“ (Verb).
4. **Feld-Abschnitt:** Satz „Was gerade wächst, landet auf dem Teller, darum ändert sich das Mittagessen jede Woche.“ (unbelegter Zusammenhang) ersetzen durch den neuen Text. Handschrift-Satz als `[FREIGABE INHABERIN]` führen.
5. **Wochenkarte:** `<small>` „wechselnd, je nach Woche“ → „je nach Woche“. Pflege-Hinweis auf neuen Wortlaut ändern und vor Livegang entfernen.
6. **Café-Text** ersetzen („Nachmittags wird aus dem Mittagscafé ein Kaffeehaus …“ unterstellt einen Wechsel, den wir nicht kennen).
7. **Wohnzimmer:** Unter den Verben einen kurzen Satz ergänzen (siehe oben). Zitat-Quelle mit `[PRÜFEN]` versehen.
8. **Events-Karte:** Text ersetzen, „Lesung oder Kurs“ und „gern auch mit Terrasse“ streichen; Haken-Liste gemäß oben (Beispiel-Anlässe und „Termine früh anfragen …“ als `[FREIGABE INHABERIN]`, Terrasse `[PRÜFEN]`, Kapazität/Kosten `[FEHLT]`). H2 mit Gedankenstrich statt Komma. Link „Mehr zu Events“ → `/events/`.
9. **Catering-Karte:** Haken „Firmenfeier, Familienfest, Seminar“ als Beispiel mit `[FREIGABE INHABERIN]`; Liefergebiet `[FEHLT]` und Vorlaufzeit ergänzen. Link „Mehr zum Catering“ → `/catering/`.
10. **Anfragezettel umbauen** (Chef-Entscheidung, Übernahme aus SPIELERISCH):
    - Legend „Worum geht es?“ → „Wo soll es stattfinden?“, Optionen „Feier bei Ihnen im Café“ / „Catering – das Essen kommt zu mir“ (Formularwerte bleiben `Event im Café` / `Catering außer Haus`).
    - **Neu:** Anlass als Chips (Geburtstag, Familienfeier, Firmenfeier / Teamessen, Seminar / Tagung, Sonstiges) mit Zusatzfeld bei „Sonstiges“.
    - **Neu:** Gästezahl als Regler **plus** Zahlenfeld (Zahl bleibt direkt eintippbar, Feld ≥ 48 px). Min/Max als Konstante oben im Skript, Kommentar `[PRÜFEN: Spanne Inhaberin]`; **keine Kapazitätszahl im sichtbaren Text** anzeigen.
    - Labels, Hilfetexte, Fehlermeldungen, Einleitung wie oben. Reihenfolge: Ort → Anlass → Gäste → Datum → Lieferort (nur Catering) → Wünsche → Name → Kontakt → Einwilligung.
    - Einwilligung mit echtem Link auf `/datenschutz/` (Platzhalter `[FEHLT: Link]` raus).
    - Danke-Satz „Ihr Zettel liegt jetzt bei Julia.“ → „Ihr Zettel ist angekommen.“
    - `mailto`-Betreff gemäß Vorlage oben; Anlass und Gästezahl in den Mail-Text aufnehmen.
    - Formular als wiederverwendbarer Block: Startseite (`#anfrage`), `/catering/` (Catering vorausgewählt, Überschrift „Ihr Catering-Zettel“), `/events/` (Café vorausgewählt, „Ihr Event-Zettel“).
    - Für Livegang: Netlify Forms (`data-netlify="true"`, Honeypot), Empfänger-Adresse `[FEHLT: mit Inhaberin klären]`, Demo-Texte entfernen.
11. **Besuch:** Button „Anrufen“ → „Jetzt anrufen“. Kleingedrucktes neu („Mittagstisch Di bis Fr ab 11:30. Feiertage und Betriebsferien: [FEHLT]“). Instagram-Zeile ausblenden, solange kein Handle da ist.
12. **Live-Status:** Satz „Jetzt geöffnet, noch bis … Uhr.“ um „Kommen Sie vorbei.“ ergänzen; Ausnahme-Status (Feiertag/Urlaub) vorbereiten, z. B. Datums-Liste im Skript.
13. **Footer-Links:** `href="#"` → `/impressum/` und `/datenschutz/`; `[Gerüst]`/`[FEHLT]` aus den Linktexten entfernen, sobald die Seiten existieren.
14. **Neue Seiten anlegen:** `/catering/`, `/events/` (Texte oben, Zeichnungen aus dem Prototyp wiederverwenden), `/impressum/`, `/datenschutz/`, `/404.html` (im gleichen Look: Papier, Kopf, Footer, eine kleine Zeichnung; 404 mit der leeren Schüssel).
15. **Barrierefreiheit:** Alle Zeichnungen, Feder und Aquarell `aria-hidden="true"`, falls noch nicht überall gesetzt.
16. Das Wort **„vegan“** bleibt im sichtbaren Text draußen. Nur in Meta, und nur nach Bestätigung der Inhaberin.

---

## Quellen
- `01-recherche.md`: Name/Zusatz, Inhaberin, Adresse, Beginenhof, Eröffnung 5. Mai 2026, pflanzliches Konzept, wöchentlich wechselndes warmes Gericht, Sandwiches/Salate/Wraps, Kaffee/Mokka, Kuchen, Crêpes, Waffeln, Bäuerin aus der Umgebung, 70 m² + 50 m² Terrasse, „Genießen, Austauschen, Arbeiten, Feiern“, Events auf Anfrage, Catering mit individueller Auswahl (Buffet, Grillgemüse), Öffnungszeiten, Telefon, Mail, Nordkurier-Zitat, Platzreservierungen.
- `03-design.md`: Abschnitte, IDs, Stationen, Textvorschläge des Designers, Chef-Entscheidung (Anlass + Gästezahl, „vegan“-Regel).
- `03-design-spielerisch.md`: Formular-Idee Anlass/Gästezahl (deren Anlässe und Spanne 4–120 sind laut Designer Demo-Annahmen, darum hier nicht übernommen).
- Prototyp `material/prototyp-handgemacht/index.html`.
- Impressum/Datenschutz: allgemeine Pflichtangaben (DDG, MStV, DSGVO) als Gerüst, nicht kundenspezifisch belegt.

## Unsicher / Platzhalter
**[FREIGABE INHABERIN]** – die drei unbelegten Textvorschläge des Designers:
1. „Pflanzlich *gekocht.*“ (Hero-h1)
2. „Pflanzlich, regional und so lecker, dass niemand etwas vermisst.“ (Feld, Handschrift)
3. „Termine früh anfragen, die Nachfrage ist groß.“ (Events)

Weitere Freigaben: Beispiel-Anlässe (Events-/Catering-Karte, Formular-Chips, Unterseiten, Metas) · Catering-Bausteine (`/catering/`) · H1-Vorschläge von SEO „Pflanzlich *aufgetischt.*“ und „Ihr Fest im *Mokka.*“ · Kosten-Übergangssatz auf `/events/` · Nordkurier-Zitat auf der eigenen Seite · ggf. „… liegt jetzt bei Julia“.

**[FEHLT]**
- Gericht der Woche, Beschreibung, Allergene
- alle Preise (Mittag, Snacks, Kuchen, Crêpes, Waffeln, Kaffee)
- Foto Kuchentresen (Polaroid), weitere Fotos
- Event-Kapazität (drinnen/mit Terrasse), Raummiete/Pauschale
- Catering: Mindestmenge, Vorlaufzeit, Liefergebiet, Preisrahmen, Geschirr/Besteck
- Feiertage, Betriebsferien, Zeiten zwischen den Jahren
- Instagram-Handle (falls vorhanden)
- Impressum: Rechtsform, USt-ID, Register, Angabe Webdesign
- Datenschutz: Hoster + AV-Vertrag/US-Grundlage, Formular-Dienst + Speicherdauer, Log-Speicherdauer, Mail-Anbieter, Stand-Datum
- Empfänger-Adresse für Formular-Anfragen

**[PRÜFEN]**
- Telefonnummer 0178 4080619
- Öffnungszeiten (Website vs. Nordkurier/Südstern/neueroeffnung.info); Mittagstisch Di–Fr oder Di–Sa
- Gästezahl-Spanne im Formular
- Abholung oder Lieferung beim Catering
- Terrasse für Events nutzbar
- Antwortzeit/Antwortweg auf Anfragen
- „Hausgemachter Kuchen · wechselnd“
- „Gekocht wird hier im Café, von Hand“ (abgeleitet)
- genaues Datum des Nordkurier-Zitats
- „vegan“ in Meta nur nach Bestätigung
- Verbraucherstreitbeilegung, Anschrift Aufsichtsbehörde

## Für Kollegen
- **SEO:** Eure Titles, Metas, H1-Kicker, `#wochenkarte` und Seitenplan sind übernommen. **Zwei Abweichungen aus Faktengründen:** (1) Catering-Meta ohne „Kuchen“ (fürs Catering nicht belegt), (2) Events-Meta mit „Familienfeier“ statt „Kurs“ (Kurse sind nur geplant und kein buchbarer Anlass). Beide Längen ≤ 155. Die Catering-Seite hat ca. 200 Wörter statt 250–400: Mehr geht ohne Erfinden nicht; sobald Mindestmenge, Liefergebiet, Bausteine und Preise da sind, wächst sie von selbst. Den Anfragezettel lasse ich zusätzlich auf der Startseite (Pitch-Kern, Daumenleiste), gleiche Felder, kein Problem für doppelten Inhalt, weil es nur ein Formular ist.
- **Webentwickler:** Änderungsliste oben. Alles Sichtbare steht hier pro Abschnitt-ID zum Kopieren.
- **Anmerkung zum Designer-Text (Widerspruch, offen benannt):** Im Prototyp stehen drei Stellen, die mehr behaupten als belegt ist („Was gerade wächst …“, „Nachmittags wird … ein Kaffeehaus“, „Lesung oder Kurs“/„gern auch mit Terrasse“). Ich habe sie ersetzt bzw. markiert.
- **Chef/Vertrieb:** `brauche-vom-kunden.md` um Antwortzeit, Feiertage-Ausnahmen, Datenschutz-Angaben und Zitat-Freigabe ergänzt.
