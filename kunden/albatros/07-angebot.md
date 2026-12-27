# 07 – Angebot: Restaurant Albatros
Stand: 27.12.2026 · von: Angebot (Skill website-angebot) · **interner Teil, nicht an den Kunden**

> **Zuerst klären: Entscheidet die Pächterin Janett Stranz oder die Golfanlage?** Die jetzige Seite, die Mail-Adresse und die Domain gehören zur Anlage. Vor dem Angebot fragen, wer beauftragt, wer bezahlt und ob eine eigene Website erlaubt ist. Beauftragt die Anlage, Empfänger und Anrede ändern.

# Ergebnis
- PDF (2 Seiten): `angebot/Angebot_Albatros_2026-006.pdf`, Quelle `angebot/angebot.json` (dazu die HTML-Fassung).
- Nr. 2026-006 · Datum 12.01.2027 wie bei den anderen Angeboten · gültig bis 11.02.2027 (30 Tage). **Bei anderem Versandtag beide Daten anpassen.**
- Look der Demo: Kopf als Minigolfbahn mit weißer Bande, Rasengrün und Gelb, Anybody und Familjen Grotesk eingebettet. Der Name steht als reine Schrift, weil das echte Logo fehlt.

## Preise
| Paket | Preis | Inhalt |
|---|---|---|
| Start | 990 € | Startseite und Speisekarte im Look der Demo, ohne 3D (59 % von Komplett) |
| **Komplett (Empfehlung)** | **1.690 €** | die gezeigte Demo mit geprüften Angaben |
| Premium | 2.190 € | dazu Direktversand, Veranstaltungsseite, Google-Profil, 3 Monate Betreuung (einzeln 2.325 €) |

Optionen: Direktversand 149 € · Veranstaltungsseite 190 € · Google-Profil 149 € · Fotos 290 € · Betreuung 49 €/Monat.

## Rechnung
| Baustein | Std. (geschätzt) |
|---|---|
| Startseite, Aufbau, Handy | 12 |
| Speisekarte, Feiern, Kontakt | 9 |
| Texte | 6 |
| Logo, Farben, Vorschaubilder | 2 |
| 3D-Minigolf mit eigener Physik | 15 |
| Tischplaner und Festtafel (3D) | 9 |
| Scorekarte (Feier und Tisch) | 3 |
| Telleruhr, Öffnungsstatus, Lageskizze | 3 |
| Rechtliches einbauen | 1,5 |
| SEO-Grundlagen | 3 |
| Livegang | 1,5 |
| **Summe** | **65** |
| mit 17 % für Test und Korrekturen | **rund 76** |

76 Std. × 40 € = 3.040 €, Faktor 1,0 (kleines Restaurant; die Betriebsgröße ist geschätzt).

**Warum trotzdem 1.690 €:** Tim ist 19 und hat noch keine lange Referenzliste. Die Demo war nicht bestellt, das Restaurant hat erst im Juni 2026 eröffnet, und das Geschäft am Golfplatz ist laut Presse stark saisonabhängig. Der Preis liegt in der Marktspanne für größere Seiten mit Effekt (1.400–2.500 €).
**Warum so viel wie bei Kogan:** Ebenfalls vier Hauptseiten. Der Effekt ist etwas aufwendiger, dafür ist der Betrieb jünger. Gleicher Preis ist leicht zu erklären, falls sich die beiden kennen.
**Warum Premium 100 € unter Kogan (2.290 €):** Fotos sind hier nicht enthalten, weil offen ist, ob Tim fotografiert.
**Rechnung für Tim:** Auf alle 76 Stunden sind das rund 22 € je Stunde, vor Steuern und Kosten. Die Demo ist aber schon gebaut.
**Zum Vergleich:** Agenturen nehmen dafür grob 4.000–6.000 € plus MwSt. (Schätzung nach dem Skill, kein eingeholtes Angebot, nicht dem Kunden nennen).

## Verhandeln
- Untergrenze Komplett: **1.490 €**. Darunter lieber Start anbieten.
- Statt Rabatt besser etwas dazugeben, zum Beispiel den Direktversand der Scorekarte.
- Ist die Summe auf einmal zu viel: Zahlung in drei Raten bei gleichem Preis anbieten.
- Keine Zusagen zu Google-Plätzen oder zur Zahl der Feiern.

# Quellen
`00-briefing.md`, `01-recherche.md`, `03-design.md`, `05-website.md`, `brauche-vom-kunden.md`, Screenshots der Demo, Preismodell des Skills, Angebot 2026-005 (Kogan). Das Analyse-Skript lief nicht, weil Aufbau und Funktionen in `05-website.md` stehen.

# Unsicher / Platzhalter
- **Demo-Link:** https://albatros-demo.netlify.app steht im PDF, ist aber nur geplant und noch nicht online. Tim prüft nach dem Hochladen die echte Adresse. Weicht sie ab: `demoUrl` ändern und das PDF neu bauen.
- **Anschrift:** Im PDF steht sichtbar `[FEHLT: Anschrift vor dem Versand ergänzen]`. Erst in einer Kopie außerhalb des Repos einsetzen, dann verschicken.
- **Fotos (290 €):** Vor dem Versand entscheiden. Fotografiert Tim nicht, die Option aus `angebot.json` streichen und neu bauen.
- Janett Stranz als Pächterin stammt aus einem Presse-Auszug. Firma und Rechtsform fehlen, deshalb „z. Hd.“.
- „Keine eigene Website gefunden“ ist Stand 27.12.2026. Am Versandtag noch einmal prüfen.
- In Komplett öffnet die Scorekarte das Mailprogramm des Gastes. Sie ist keine feste Buchung.
- Die Stunden für Direktversand (149 €) und Veranstaltungsseite (190 €) sind geschätzt. Beides ist noch nicht gebaut.
- Die Platzzahlen aus der Presse stehen bewusst nicht im Angebot.
- 3D auf einem echten Handy ist noch nicht getestet. Vor dem Termin nachholen.

# Für Kollegen
- **Vertrieb:** Das Angebot siezt, die Demo sagt „Ihr“. Duzt Janett Stranz im Gespräch, das Anschreiben anpassen. Preis erst nach dem Spielen am Handy nennen. Als Anlass für den Start im Frühjahr passt die Minigolfanlage, laut Presse Eröffnung am 1. April 2027.
- **Neu bauen:** `make-angebot.js` aus dem Skill mit `angebot/angebot.json`, danach prüfen, dass es 2 Seiten bleiben.
