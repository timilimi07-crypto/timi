---
name: website-angebot
description: Schätzt den realistischen Preis einer Website, die Tim (19, Kleingewerbe, Kleinunternehmer) gebaut hat, und erstellt daraus ein fertiges Angebot als PDF für das jeweilige Unternehmen. Nutze diesen Skill immer, wenn Tim einen Link zu einer seiner Websites oder Demo-Seiten schickt (z. B. netlify.app, vercel.app, Shopify-Vorschau) und wissen will, was er dafür verlangen kann, oder wenn er „Angebot", „Preis", „was kann ich dafür nehmen", „Kostenvoranschlag", „Rechnung vorbereiten" oder „PDF für den Kunden" sagt, auch wenn er den Skill nicht beim Namen nennt und nur einen nackten Link schickt.
---

# Website-Angebot

Tim baut Websites für kleine lokale Unternehmen (Restaurants, Handwerker, Läden, Gyms, meist Raum Rostock). Er schickt einen Link zu einer Seite, die er gebaut hat. Daraus machst du zwei Dinge:

1. eine **realistische Preiseinschätzung** für ihn (kurz, im Chat),
2. ein **Angebot als PDF**, das er dem Unternehmen direkt schicken kann.

Tim ist 19 und hat ein Kleingewerbe als Kleinunternehmer (§ 19 UStG, keine Umsatzsteuer). Er ist kein Agentur-Profi, aber auch kein Billiganbieter. Der Preis soll so sein, dass der Inhaber sagt „Das ist fair" und Tim trotzdem gut an seiner Arbeit verdient.

## Mit Tim reden

Auf Deutsch, locker und kurz. Tim schreibt oft schnell und mit Tippfehlern, lies wohlwollend. Er will Ergebnisse, keine Technik-Erklärungen. Frag nur, was du wirklich nicht selbst herausfinden kannst.

## Ablauf

### 1. Link und Kunde klären

Meist schickt Tim nur einen Link. Was du brauchst:
- **Link zur Seite** (Pflicht).
- **Für welches Unternehmen?** Steht fast immer auf der Seite selbst (Name, Adresse, Impressum). Nur fragen, wenn es nicht erkennbar ist.
- **Ansprechpartner**, falls Tim ihn kennt. Sonst „Sehr geehrte Damen und Herren" bzw. „Moin," ohne Namen.
- **Besonderheiten aus dem Gespräch mit dem Kunden** (z. B. „der braucht eigentlich Azubis, keine Kunden"). Wenn Tim nichts sagt, nicht nachfragen: Ein Blick auf die Seite zeigt meist, worauf es dem Unternehmen ankommt.

Tims **Absenderdaten** (Name, Anschrift, Telefon) gehören auf das Angebot. Auf Dokumenten nutzt er die E-Mail **timmartens07@outlook.de**. Seine Anschrift ist privat: Frag beim ersten Angebot danach, falls sie nicht schon im Gespräch steht. Schreib sie nie ins Repo oder in Dateien, die irgendwo hochgeladen werden, nur in die angebot.json im Scratchpad und ins PDF für Tim. Fehlt sie, bau das PDF trotzdem und sag ihm, dass die Anschrift noch fehlt (ein Angebot an Firmen braucht sie).

### 2. Seite analysieren

Führe das Analyse-Skript aus. Es crawlt die Seite (bis 15 Unterseiten), erkennt Funktionen und Effekte und macht Screenshots vom Desktop und vom Handy:

```bash
NODE_PATH=$(npm root -g) node <skill-pfad>/scripts/analyze-site.js "<url>" <arbeitsordner>/analyse
```

Danach: `analyse.json` lesen und **die beiden Screenshots wirklich ansehen** (`desktop.png`, `handy.png`). Die Zahlen allein täuschen. Ein Skript erkennt „gsap", aber nur auf dem Bild siehst du, ob die Seite hochwertig wirkt oder nach Vorlage aussieht, und das bestimmt mit den Preis. Die Erkennung ist eine Schätzung: `karriere: true` kann auch ein einzelnes Wort „Jobs" im Footer sein. Prüf auffällige Treffer im `text`-Feld nach.

Wenn das Skript die Seite nicht erreicht (Netzwerk gesperrt, Passwortschutz): Sag es Tim in einem Satz und bitte ihn um Screenshots oder eine kurze Beschreibung (Seiten, Effekte, Funktionen). Weiter geht's mit dem, was du hast.

Wenn das Unternehmen schon eine **alte Website** hat (Link oft im Impressum oder per Name zu finden), schau sie kurz an. Der Unterschied alt → neu ist das stärkste Verkaufsargument im Angebot.

### 3. Preis einschätzen

Lies `references/preise.md` und rechne nach den fünf Schritten dort: Stunden je Baustein → Stundensatz → Kundenfaktor → Abgleich mit dem Markt → drei Pakete. Zeig Tim im Chat eine kurze Rechnung, damit er den Preis vor dem Kunden begründen kann:

```
Preiseinschätzung – <Unternehmen>

Was die Seite hat: <3–6 Stichpunkte: Seiten, Wow-Effekt, Funktionen>
Aufwand: ca. <X> Std. × 40 €/h = <Y> € → Faktor <Kunde> → <Z> €

Pakete:
- Start: <€>
- Komplett (empfohlen): <€>
- Premium: <€>
+ Betreuung: <€>/Monat

Zum Vergleich: Eine Agentur würde dafür ca. <€> + MwSt. nehmen.
Mein Tipp: <1–2 Sätze, z. B. wo er verhandeln kann, wo die Untergrenze liegt>
```

Erfinde nichts über das Unternehmen (Mitarbeiterzahl, Umsatz). Leite die Größe aus der Seite ab (Team-Fotos, „GmbH", Standorte) und sag, wenn du schätzt.

### 4. Angebot bauen

Lies `references/angebot-json.md` und schreib eine `angebot.json` in den Arbeitsordner (Scratchpad, nicht das Repo). Inhaltlich:

- **Empfänger** aus dem Impressum der Seite oder der alten Seite des Unternehmens. Fehlt etwas, lass die Zeile weg statt zu raten.
- **Angebotsnummer** `JJJJ-NNN`. Frag Tim nicht danach. Nimm `JJJJ-001`, es sei denn, er hat dir schon frühere Nummern genannt, dann zähl hoch.
- **Datum** heute, **gültig bis** +30 Tage, deutsches Format (TT.MM.JJJJ).
- **Einleitung** persönlich und kurz: dass er eine Vorschau gebaut hat und der Link anbei ist. Im Ton eines jungen Webdesigners aus der Region, höflich und mit „Sie". „Moin" passt in Norddeutschland.
- **Nutzen** (3–5 Punkte): was die Seite *diesem* Unternehmen bringt, in seiner Sprache. Ein Restaurant will volle Tische und weniger Telefon-Reservierungen, ein Handwerker vielleicht Azubis und Bewerbungen statt Kunden. Konkrete Funktionen der Seite nennen, keine Floskeln wie „moderner Webauftritt".
- **Pakete**: Leistungen als konkrete Punkte, die man auf der Seite wiederfindet (z. B. „Speisekarte zum Durchklicken", „Live-Anzeige ‚Jetzt geöffnet'"). Jedes höhere Paket enthält das niedrigere („Alles aus Komplett, plus …").
- **Optionen**: Betreuung pro Monat. Hosting und Domain kurz erklären.
- **Ablauf** in 3–5 Schritten mit grober Dauer.
- **Konditionen** aus `references/preise.md`. Den § 19-Hinweis setzt das Skript selbst.
- **Design des Unternehmens (Pflicht)**: Jedes Angebot muss aussehen, als käme es aus der Welt *dieses* Unternehmens: mit seinen Farben, seinen Schriften und seinem Logo. Ein Einheits-PDF wirkt wie ein Formular. Ein PDF im eigenen Look zeigt dem Inhaber sofort, dass Tim sein Geschäft verstanden hat. Setz dafür `"design": "analyse/analyse.json"`, dann übernimmt das Skript, was die Analyse gefunden hat: Kopfband mit Kundenlogo, Markenfarben, Überschriften in der Markenschrift, eingebettete Schriftdateien. Prüf den Vorschlag gegen die Screenshots und korrigier mit `designAnpassung`, was nicht stimmt. Typische Fälle:
  - Die erkannte Akzentfarbe ist ein Grau oder Weiß statt der Markenfarbe → `akzentfarbe` / `zweitfarbe` auf die Farben von Logo oder Buttons setzen.
  - Das Logo ist ein Icon statt des Logos, fehlt oder ist weiß auf Weiß → Logo-Datei aus der Seite holen und als `logo: {"typ": "bild", "src": "<url oder datei>"}` setzen (`"hellerHintergrund": true` legt ein dunkles Logo auf ein weißes Feld im Band).
  - Wenn die Demo-Seite noch kein eigenes Design hat, nimm das von der alten Website oder dem Logo des Unternehmens.
  Gibt das Skript beim PDF „Schriften geladen: keine" aus, nutzt es eine Ersatzschrift. Sag Tim das, wenn die Markenschrift wichtig ist.
- **Vorschaubild**: Setz `vorschauBild` auf den Desktop-Screenshot aus der Analyse (`analyse/desktop.png`). Der Kunde sieht dann seine Seite schon auf Seite 1, das verkauft besser als jeder Text. Wenn der Screenshot nur einen Ladebildschirm oder ein Cookie-Banner zeigt, nimm stattdessen `desktop-1.png` oder lass das Feld weg.

Dann das PDF erzeugen:

```bash
NODE_PATH=$(npm root -g) node <skill-pfad>/scripts/make-angebot.js <arbeitsordner>/angebot.json <arbeitsordner>/Angebot_<Unternehmen>_<Nummer>.pdf
```

Prüf das Ergebnis, bevor du es schickst: Mach mit Playwright einen Screenshot der erzeugten HTML-Datei (liegt neben dem PDF) oder wandle Seite 1 des PDFs in ein Bild um (`pdftoppm -png -r 60`) und schau es an. Das Skript legt Seite 1 als Anschreiben an (Text, Nutzen, Vorschaubild) und Seite 2 mit Paketen, Ablauf, Konditionen und Unterschrift. Achte darauf, dass das PDF erkennbar im Look des Unternehmens ist (Logo, Farben, Schrift), nichts abgeschnitten ist, die drei Pakete nebeneinander passen und es bei genau 2 Seiten bleibt (`pdfinfo` zeigt die Seitenzahl). Bei zu viel Text: Leistungen kürzen, nicht die Schrift verkleinern.

### 5. Übergeben

Schick Tim das PDF mit dem Datei-Tool (`SendUserFile` oder was verfügbar ist). Dazu im Chat:
- die Preiseinschätzung aus Schritt 3,
- was im PDF noch fehlt oder geprüft werden muss (z. B. Anschrift, Ansprechpartner, Hausnummer),
- optional einen 3-Zeilen-Text für die E-Mail an den Kunden, wenn Tim das brauchen könnte.

## Wichtig

- **Ehrliche Preise:** Wenn die Seite einfach ist, sag das. Tim hat mehr davon, wenn er realistisch einschätzt, als wenn er zu hoch ansetzt und der Kunde abspringt.
- **Keine erfundenen Fakten** im Angebot: keine Referenzen, Zertifikate, Garantien oder Bewertungen, die Tim nicht hat.
- **Keine Rechtsberatung:** Impressum und Datenschutz liefert der Kunde (oder ein Generator). Das steht so in den Konditionen.
- Tims private Anschrift und Telefonnummer nie ins Git-Repo committen.
