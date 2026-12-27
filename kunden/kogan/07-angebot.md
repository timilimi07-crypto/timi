# 07 – Angebot: Restaurant Kogan
Stand: 27.12.2026 · von: Angebot (Skill website-angebot) · **interner Teil, nicht an den Kunden**

> **Zuerst klären: Arbeitet schon jemand an restaurant-kogan.de?** Die Seite zeigt „Coming soon“, früher gab es dort Karte, Weine und Galerie. Erst fragen, dann das Angebot geben. Wenn ja: nicht dagegen anbieten, sondern nur das, was dort fehlt.

# Ergebnis
- PDF (2 Seiten): `angebot/Angebot_Restaurant-Kogan_2026-005.pdf`, Quelle `angebot/angebot.json` (dazu die HTML-Fassung).
- Nr. 2026-005 · Datum 12.01.2027 wie bei den anderen Angeboten · gültig bis 11.02.2027 (30 Tage). **Bei anderem Versandtag beide Daten anpassen.**
- Look: echtes Logo, Nacht, Samt, Text-Rot und Kerzengelb der Demo, Noto Serif Display und Noto Sans eingebettet, Sechseck-Formen.

## Preise
| Paket | Preis | Inhalt |
|---|---|---|
| Start | 990 € | Startseite und Speisekarte im Kogan-Look, ohne Film (59 % von Komplett) |
| **Komplett (Empfehlung)** | **1.690 €** | die gezeigte Demo mit geprüften Angaben |
| Premium | 2.290 € | dazu Fotos, Buchungssystem, Google-Profil, 3 Monate Betreuung (einzeln 2.425 €) |

Optionen: Fotos 290 € · Buchungssystem 149 € · Google-Profil 149 € · Betreuung 49 €/Monat.

## Rechnung
| Baustein | Std. (geschätzt) |
|---|---|
| Startseite, Aufbau, Handy | 12 |
| Speisekarte, Georgische Küche, Kontakt | 9 |
| Texte | 6 |
| Logo, Farben, Vorschaubild | 2 |
| Scroll-Film (WebGL) mit ruhiger Fassung | 14 |
| Laternen und Illustrationen | 4 |
| Chinkali zum Mitmachen | 3 |
| Tischanfrage | 3 |
| Öffnungszeiten live, Route | 2 |
| Rechtliches einbauen | 1,5 |
| SEO-Grundlagen | 3 |
| Livegang, Umleitungen | 2 |
| **Summe** | **61,5** |
| mit 17 % für Test und Korrekturen | **rund 72** |

72 Std. × 40 € = 2.880 €, Faktor 1,0 (kleines Restaurant; die Betriebsgröße ist geschätzt).

**Warum trotzdem 1.690 €:** Tim ist 19 und hat noch keine lange Referenzliste. Die Demo war nicht bestellt, das Restaurant ist jung, und nach dem Ja kommen noch echte Inhalte dazu. Der Preis liegt in der Marktspanne für größere Seiten mit Effekt (1.400–2.500 €).
**Warum mehr als bei den anderen:** Vier Hauptseiten und der aufwendigste Effekt bisher. Pastow 1.590 €, To Steki und Café Mokka je 1.490 €.
**Rechnung für Tim:** Auf alle 72 Stunden sind das rund 23 € je Stunde, vor Steuern und Kosten. Die Demo ist aber schon gebaut.
**Zum Vergleich:** Agenturen nehmen dafür grob 4.000–6.000 € plus MwSt. (Schätzung nach dem Skill, kein eingeholtes Angebot, nicht dem Kunden nennen).

## Verhandeln
- Untergrenze Komplett: **1.490 €**. Darunter lieber Start anbieten.
- Statt Rabatt besser etwas dazugeben, zum Beispiel das Google-Profil.
- Sein Hauptnutzen sind Tischanfragen und eine sichtbare Karte. Keine Zusagen zu Google-Plätzen oder zur Zahl der Gäste.

# Quellen
`00-briefing.md`, `01-recherche.md`, `03-design.md`, `05-website.md`, `brauche-vom-kunden.md`, `material/livegang/`, Preismodell des Skills, Angebote 2026-001 bis 2026-004. Die Demo wurde lokal analysiert.

# Unsicher / Platzhalter
- **Demo-Link:** https://kogan-demo.netlify.app steht im PDF, ist aber nur geplant und noch nicht online. Tim prüft nach dem Hochladen die echte Adresse. Weicht sie ab: `demoUrl` ändern und das PDF neu bauen.
- **Anschrift:** Im PDF steht sichtbar `[FEHLT: Anschrift vor dem Versand ergänzen]`. Erst in einer Kopie außerhalb des Repos einsetzen, dann verschicken.
- „Coming soon“ ist Stand 27.12.2026. Am Versandtag noch einmal öffnen.
- Vitali Kogan als Inhaber stammt aus Suchauszügen.
- Die Tischanfrage öffnet beim Livegang das Mailprogramm des Gastes. Sie ist keine feste Buchung.
- Welches Buchungssystem er nutzt, ist offen. 149 € gelten für ein fertiges Einbett-Modul, sonst neu schätzen.
- Fotos nur anbieten, wenn Tim selbst fotografieren will und kann.
- Domain und Hosting: Anbieter und Zugang unbekannt. Ein Umzug der Domain oder der E-Mails ist nicht im Preis.

# Für Kollegen
- **Vertrieb:** Einstieg „Ihre Seite zeigt gerade nur die Adresse“, dann die Frage, ob schon jemand daran baut. Preis erst nach der Demo nennen.
- **Neu bauen:** `make-angebot.js` aus dem Skill mit `angebot/angebot.json`, danach prüfen, dass es 2 Seiten bleiben.
