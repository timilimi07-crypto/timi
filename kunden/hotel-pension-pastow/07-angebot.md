# 07 – Angebot: Hotel-Pension Pastow
Stand: 2026-12-20 · von: Angebot (Skill website-angebot)

## Ergebnis
- PDF (2 Seiten, im Look der Demo): `angebot/Angebot_Hotel-Pension-Pastow_2026-001.pdf`
- Quelle: `angebot/angebot.json` (+ `angebot/Angebot_Hotel-Pension-Pastow_2026-001.html`), Analyse der Demo: `angebot/analyse/`
- Design: `"design": "analyse/analyse.json"` (Analyse der Demo per lokalem Server) + `designAnpassung`: Kalk #F2EEE6, Kiefernnacht #1D2320 (Kopfband, Preise), Rapsgelb #D6AF2A (Rahmen, Badge, Ablauf-Nummern), Cormorant Garamond/Manrope aus `website/fonts/` (relativ eingebunden, im PDF eingebettet), Wortmarke „Pastow“ mit Horizontlinie und Rapssonne als SVG. Vorschaubild: `website/screenshots/desktop-03-hero-still.png`. Gegen Demo-Screenshots (Desktop-Hero, iPhone-13-Hero) geprüft.

### Preiseinschätzung
- Aufwand: Onepager-Gerüst 12 h, Texte 4 h, Wortmarke/Favicon/OG 3 h, Signature-Hero (Canvas) 10 h, Scroll-Effekte 6 h, Formular mit Prüfung 3 h, Live-Status/Route 1,5 h, Note 1 h, Rechtliches 1,5 h, SEO 3 h, Go-live 2 h = 47 h, +17 % Test/Korrektur ≈ 55 h × 40 €/h ≈ 2.200 €.
- Faktor Kleinbetrieb 1,0, aber: Onepager, Demo bereits gebaut, keine Referenz in der Branche → auf Marktspanne (Onepager mit Wow-Effekt) gezogen.
- **Start 990 € · Komplett 1.590 € (empfohlen) · Premium 2.390 €** (Endpreise, § 19 UStG)
- Optionen: Fotos vor Ort 290 €, Google-Unternehmensprofil 149 €, Betreuung 49 €/Monat (Domain ca. 1–2 €/Monat extra). Premium = Komplett + Fotos + Google-Profil + englische Version + 3 Monate Betreuung (Einzelwert ca. 2.470 €).
- Agentur zum Vergleich: ca. 3.500–5.000 € + MwSt.

## Quellen
- 00-briefing, 01-recherche (Note 8,9/436, Nachbarn 8,1/8,0/7,7/8,4, Portal-Unterseite), 05-website (Leistungen), 06-speed, Skill-Preismodell `references/preise.md`.

## Unsicher / Platzhalter
- Kein Demo-Link im PDF (Demo noch nicht online) – Einleitung verweist auf „Link in meiner E-Mail“. Nach Netlify-Upload ggf. `demoUrl` setzen und neu erzeugen.
- Absender nur „Tim“ + E-Mail (keine Anschrift/Telefon im Repo). Für ein Angebot an eine Firma gehört Tims Anschrift dazu → Version mit Anschrift nur außerhalb des Repos erzeugen.
- Kein Ansprechpartner bekannt → Anrede „Moin,“.
- „Fotos vor Ort“ und „englische Version“ nur anbieten, wenn Tim das selbst leisten will.
- „Beste Booking-Note im Umkreis“ bezieht sich nur auf die in 01-recherche verglichenen Häuser (so formuliert); Note vor Versand neu prüfen.

## Für Kollegen
- Vertrieb: Kernargumente – eigene Domain statt Portal-Unterseite, Direktanfragen ohne Provision, 8,9 sichtbar machen.
- Wenn Logo/Farben vom Kunden kommen: `designAnpassung.logo` und Farben in `angebot/angebot.json` tauschen und PDF neu bauen.
