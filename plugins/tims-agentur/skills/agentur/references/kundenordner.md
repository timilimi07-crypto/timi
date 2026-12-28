# Der Kundenordner

Der Ordner ist das Gedächtnis des Teams. Jeder Mitarbeiter liest, was die anderen geschrieben haben, und schreibt sein Ergebnis in seine eigene Datei. Kein Mitarbeiter überschreibt die Datei eines anderen; Korrekturwünsche an einen Kollegen schreibt er in seine eigene Datei unter „Für Kollegen“.

```
kunden/<kunde-kurzname>/
├── 00-briefing.md          # Chef: Kunde, Ziel, Wünsche, was Tim weiß, Links
├── status.md               # Chef: wer hat was wann geliefert, was ist offen
├── brauche-vom-kunden.md   # alle: fehlendes Material (jeder hängt seine Punkte an)
├── 01-recherche.md
├── 02-social-media.md
├── 03-branding.md  03-design.md  03-bilder.md
├── 04-seo.md  04-texte.md
├── 05-website.md  05-shop.md  05-recruiting.md  05-chatbot.md
├── 06-test.md  06-speed-barrierefreiheit.md  06-recht.md
├── 07-google-profil.md  07-content.md  07-werbung.md
├── 08-vertrieb.md
├── 09-betreuung.md
├── material/               # vom Kunden/Tim: Logo, Fotos, Screenshots
├── bilder/                 # aufbereitete Bilder (bild-bearbeiter)
├── website/  shop/         # der Code
├── angebot/  pitch/  vertraege/  guide/   # PDFs + ihre JSON/HTML-Quellen
```

## Aufbau jeder Ergebnis-Datei

```markdown
# <Rolle> – <Kunde>
Stand: <Datum> · von: <subagent-name>

## Ergebnis
<das eigentliche Ergebnis>

## Quellen
<Links, Dateien, „von Tim im Briefing“>

## Unsicher / Platzhalter
<was geschätzt oder nicht prüfbar war>

## Für Kollegen
<Hinweise an bestimmte Rollen, z. B. „texter: Inhaber duzt seine Kunden auf Instagram“>
```

## Datenschutz

- Private Daten von Tim (Anschrift, Telefon) nie in diesen Ordner. PDFs mit Anschrift nur im Scratchpad erzeugen und direkt an Tim schicken.
- Über den Kunden nur geschäftliche, öffentlich zugängliche Infos. Keine privaten Infos über Inhaber oder Mitarbeiter (Familie, Wohnort, Privatkonten).
