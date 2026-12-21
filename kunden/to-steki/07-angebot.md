# 07 – Angebot: To Steki
Stand: 2026-12-21 · von: Angebot (Skill website-angebot)

## Ergebnis
- PDF (2 Seiten, im RETRO-Look der Demo): `angebot/Angebot_To-Steki_2026-003.pdf`
- Quelle: `angebot/angebot.json` (+ `angebot/Angebot_To-Steki_2026-003.html`), Analyse der Demo (lokaler Server): `angebot/analyse/`
- Nr. 2026-003 (Vorgabe Chef: Pastow 001, Diyar 002) · Datum 12.01.2027 · gültig bis 09.02.2027 (4 Wochen) · demoUrl leer, die Einleitung verweist auf „Link in meiner E-Mail“.
- Empfänger: To Steki – Griechisches Imbisslokal, z. Hd. Herrn Dimitrios Ismailidis, Barnstorfer Weg 3, 18057 Rostock. Anrede „Moin Herr Ismailidis,“.
- Design: `"design": "analyse/analyse.json"` plus `designAnpassung`. Kopfband Nacht #120D0B mit rot-weißer Markisenkante, Wortmarke als SVG („TO STEKI“ in Bungee Hairline als Neon-Rot #FF2E3B, „Το Στέκι“ in Oliv #C9F24E, Zeile „GYROS · PITA · TELLER · KTV“ in Pita-Gelb). Überschriften in Bungee, Fließtext in Archivo, Preise Rot #B81D17, Badge/Ablauf #D91E2B, empfohlenes Paket auf Papier #F1E6D2. Die Schriften kommen aus `website/fonts/` und sind eingebettet. Vorschaubild: `website/screenshots/desktop-1440-1-hero.png` (Neon an). Gegen die Demo-Screenshots geprüft.

### Preiseinschätzung
- Aufwand: Onepager-Gerüst 12 h, Texte 3 h, Wortmarke/Favicon/OG 3 h, Rolltor + Neon 6 h, Stecktafel (GSAP, Pin, Buchstaben) 8 h, Bon-Dialog 3 h, LED-Laufband/Leuchtkästen/Abholnummer 4 h, Speisekarte 3 h, Live-Status/Route 2 h, Bewertungswerte 1 h, Rechtliches 1,5 h, SEO 3 h, Go-live 2 h = 51,5 h, dazu 17 % Test/Korrektur ≈ 60 h × 40 €/h ≈ 2.400 €, mit Faktor 0,85 (Imbiss, Kleinstbetrieb) ≈ 2.050 €.
- Auf die Marktspanne „Onepager mit Wow-Effekt“ gezogen: Die Demo ist schon gebaut, es ist ein Onepager und ein kleiner Imbiss. Deshalb **100 € unter Pastow**. Nicht tiefer, weil der Betrieb erfolgreich ist (City Winner, viel Bestellvolumen) und die Abhol-Funktion direkt Provision spart.
- **Start 790 € · Komplett 1.490 € (empfohlen) · Premium 2.090 €** (Endpreise, § 19 UStG)
- Start ist nach Hinweis des Vertriebs die kleine Einstiegsvariante: eine Seite, keine Effekte, 53 % von Komplett (Skill-Regel 55–65 %, bewusst etwas darunter).
- Optionen: Fotos der Gerichte 249 €, Google-Profil 149 €, Domain-Umzug inkl. Sicherung der Mail-Einstellungen für info@tosteki-rostock.de 129 € (eigener Posten), Betreuung 49 €/Monat.
- Premium = Komplett + Fotos + Google-Profil + Domain-Umzug + 3 Monate Betreuung. Einzeln wären das 2.164 €.
- Eine Agentur würde dafür ca. 3.500–5.000 € + MwSt. nehmen.
- Untergrenze für Verhandlungen: Komplett 1.290 €. Wenn er weniger zahlen will, lieber auf Start ausweichen, als Komplett weiter zu senken.

## Quellen
- 00-briefing, 01-recherche (City Winner/Landessieger MV 2026, Finale 2024, alte Preise laut Suchauszug, widersprüchliche Zeiten, „Gyros Rostock“ → Portale), 03-design (Tokens, Schriften), 05-website (Leistungen), brauche-vom-kunden, Skill `references/preise.md`, Pastow-Angebot als Vergleich.

## Unsicher / Platzhalter
- Ob die alte Website wirklich alte Preise zeigt und die Auszeichnung fehlt, stammt nur aus Suchauszügen. Im PDF steht deshalb „soweit ich es über die Suche sehen konnte“. Tim sollte die Seite vor dem Versand selbst öffnen.
- Ansprechpartner und Anrede „Herr Ismailidis“ stehen so im Impressum („Betreiber der Website“). Ob er auch der Inhaber ist, ist nicht bestätigt.
- Absender im Repo-PDF: nur „Tim“ und die E-Mail. Die Fassung mit Anschrift-Platzhalter `[FEHLT: …]` liegt nur im Scratchpad (`/tmp/claude-0/s/227766356676/scratchpad/to-steki-angebot-voll/`). Tims Anschrift muss vor dem Versand eingesetzt werden.
- „Fotos Ihrer Gerichte“ nur anbieten, wenn Tim selbst fotografieren will.
- Der Domain-Umzug setzt den Zugang zur Domain voraus (Anbieter unbekannt). Der Preis von 129 € gilt für einen normalen Umzug ohne Sonderfälle.
- Die Plattform-Provision ist im PDF nicht beziffert, weil die Höhe für diesen Kunden nicht bekannt ist.

## Für Kollegen
- Vertrieb: Die Kernargumente sind Abholung per Anruf ohne Provision, die Auszeichnung sichtbar machen und eine Stelle mit den richtigen Preisen und Zeiten. Im Termin die Stecktafel auf dem Handy zeigen und dann auf den Bon tippen.
- Wenn Logo oder Farben vom Kunden kommen: `designAnpassung.logo` und die Farben in `angebot/angebot.json` tauschen und mit `make-angebot.js` neu bauen.
- Sobald die Netlify-Demo online ist: `demoUrl` setzen und neu bauen. Die Seitenzahl prüfen, es müssen 2 Seiten bleiben.
