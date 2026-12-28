# Das Team

## Inhalt
1. Alle Mitarbeiter
2. Wer baut auf wem auf
3. Fertige Abläufe für typische Projekte

## 1. Alle Mitarbeiter

| Name (subagent_type) | Rolle | Liest vorher | Liefert |
|---|---|---|---|
| **Recherche & Analyse** | | | |
| `recherche` | Fakten über den Kunden: Angebot, Geschichte, Kontakt, Zeiten, Bewertungen, alte Website, Konkurrenz | 00-briefing | 01-recherche.md |
| `social-media-analyst` | Instagram, Facebook, TikTok des Kunden: was läuft, Tonfall, Bilder, Lücken | 00-briefing | 02-social-media.md |
| `kunden-finder` | Sucht neue Kunden in der Region mit schlechter/ohne Website | (Region, Branche von Tim) | kunden/_kunden-finder/leads-<datum>.md |
| `website-scout` | Findet Firmen mit überarbeitungsbedürftigen Websites: Prüf-Skript + eigenes Auge, Dringlichkeits-Score, Beweis-Screenshots, Rangliste | urls.txt vom kunden-finder oder eigene Suche | kunden/_scout/<datum>/scout-bericht.md + screens/ |
| **Marke & Design** | | | |
| `branding-designer` | Logo-Ideen, Farbwelt, Mini-Styleguide, wenn der Kunde keine richtige Marke hat | 01, 02 | 03-branding.md (+ Logo-Entwürfe) |
| `bild-bearbeiter` | Fotos/Logos zuschneiden, verkleinern, WebP, Hintergrund weg, einheitlicher Look | 01, 02, 03 | bilder/ + 03-bilder.md |
| `designer` | Weltklasse-Designer: erfindet je Kunde ein neues, zum Thema passendes Design mit eigenem Signature-Effekt, Effekt-Drehbuch für die ganze Seite + Prototyp; läuft im Design-Wettbewerb mehrfach parallel | 01, 02, 03-branding, andere kunden/*/03-design*.md | 03-design(-<richtung>).md + material/prototyp-*/ |
| `texter` | Alle Texte der Seite im Ton des Kunden | 01, 02, 03-design, 04-seo | 04-texte.md |
| **Bauen** | | | |
| `webentwickler` | Baut die Website mit Effekten nach Design und Texten | 03-design, 04-texte, 04-seo, bilder/ | website/ + 05-website.md |
| `shopify-spezialist` | Online-Shops: Theme, Produkte, Zahlung, Versand, Rechtstexte im Shop | 01, 03-design, 04-texte | shop/ + 05-shop.md |
| `recruiting-spezialist` | Karriere-/Azubi-Bereich, Kurzbewerbung, Stellenanzeigen, Reichweite | 01, 02, 03-design | 05-recruiting.md (+ Bausteine für website/) |
| `chatbot-bauer` | Chatbot für Website/WhatsApp (Reservierung, Termine, FAQ) über Landbot | 01, 04-texte | 05-chatbot.md |
| **Prüfen** | | | |
| `tester` | Testet wie ein Kunde: Handy, Desktop, Links, Formulare, Fehler | website/ | 06-test.md |
| `speed-barrierefreiheit` | Ladezeit, Bilder, PageSpeed, Kontraste, Bedienbarkeit | website/ | 06-speed-barrierefreiheit.md |
| `rechts-checker` | Impressum, Datenschutz, Cookies, Bildrechte – typische Lücken | website/, 01 | 06-recht.md |
| **Sichtbarkeit** | | | |
| `seo-spezialist` | Lokale Suchbegriffe, Titel, Beschreibungen, Struktur, Schema-Daten | 01, 02 | 04-seo.md |
| `google-profil-manager` | Google-Unternehmensprofil optimieren: Kategorien, Fotos, Beiträge, Antworten | 01, 04-seo | 07-google-profil.md |
| `content-creator` | Posts, Reels-Ideen, Captions, Redaktionsplan für den Kunden | 02, 03-design, 04-texte | 07-content.md |
| `werbeanzeigen-profi` | Meta-/Google-Ads planen: Zielgruppe, Budget, Texte, Messung | 01, 02, 04-seo | 07-werbung.md |
| **Verkaufen** | | | |
| `angebot-pdf` | Preis einschätzen und Angebot als PDF im Kundendesign | website/ (Link), 01, 03-design | angebot/ |
| `pitch-deck-bauer` | Kurze Präsentation für das Gespräch mit dem Inhaber | 01, 02, website/, angebot/ | pitch/ |
| `vertrieb` | Erste Nachricht, Pitch-Mail, Nachfassen, Einwände | 01, angebot/ | 08-vertrieb.md |
| `email-schreiber` | Professionelle E-Mails für jeden Anlass (Akquise, Angebot, Nachfassen, Termine, Material, Zahlung, Ämter, Lieferanten), als Entwurf | je nach Anlass: 01, scout-bericht, angebot/, 08-vertrieb | mails/<datum>-<anlass>.md |
| **Nach dem Verkauf** | | | |
| `vertrags-ersteller` | Auftragsbestätigung, Wartungsvertrag als PDF im Kundendesign | angebot/, 00 | vertraege/ |
| `uebergabe-guide` | Persönlicher Guide als PDF: Website übernehmen, Domain, Pflege, Zugänge | website/, 05-*, 03-design | guide/ |
| `buchhalter` | Rechnungen, Einnahmen-Übersicht, Kleinunternehmer-Grenze, offene Posten | angebot/, vertraege/ | Rechnungs-PDF (Scratchpad) + ~/tims-agentur-buchhaltung/einnahmen.csv |
| `kundenbetreuer` | Follow-ups, Änderungswünsche, Bewertung/Empfehlung einholen | alles, status.md | 09-betreuung.md |

## 2. Wer baut auf wem auf

```
recherche ─┬─► branding-designer ─► designer ─┬─► texter ─► webentwickler ─┬─► tester ──────────┐
social-media┘       bild-bearbeiter ──────────┘   seo ──┘   (shopify/recruiting/chatbot)        ├─► angebot-pdf ─► vertrieb
                                                                         speed, rechts-checker ─┘    pitch-deck
                                          nach Auftrag: vertrags-ersteller, uebergabe-guide, buchhalter,
                                                        google-profil, content-creator, werbeanzeigen, kundenbetreuer
```

Mails: Sobald irgendwo eine E-Mail rausgehen soll, schreibt sie der `email-schreiber` (Vertrieb liefert Strategie und Einwände, der E-Mail-Schreiber die fertige Mail).

Gleichzeitig laufen können: recherche + social-media-analyst · texter + seo-spezialist (Texter bekommt die SEO-Begriffe dann nachträglich eingearbeitet, oder SEO läuft vorher, wenn Zeit ist) · tester + speed-barrierefreiheit + rechts-checker · angebot-pdf + pitch-deck-bauer · google-profil + content-creator + werbeanzeigen.

## 3. Fertige Abläufe

**A. Neue Website (Demo zum Pitchen)** – der Standard:
1. recherche + social-media-analyst
2. branding-designer (nur wenn keine brauchbare Marke) und/oder bild-bearbeiter (wenn Fotos aufbereitet werden müssen)
3. **Design-Wettbewerb:** 3× designer parallel mit verschiedenen Richtungen (siehe SKILL.md), Tim wählt
4. seo-spezialist → texter (oder parallel)
5. webentwickler (+ recruiting-spezialist, wenn der Betrieb Leute sucht; + chatbot-bauer nur auf Wunsch)
6. tester + speed-barrierefreiheit + rechts-checker → Fehler zurück an webentwickler → tester kurz nachprüfen
7. angebot-pdf (+ pitch-deck-bauer, wenn Tim einen Termin vor Ort hat) → vertrieb

**B. Online-Shop:** wie A, aber `shopify-spezialist` statt (oder mit) webentwickler; rechts-checker ist hier Pflicht (AGB, Widerruf, Grundpreise).

**C. Kunde hat zugesagt:** vertrags-ersteller → buchhalter (Anzahlungsrechnung) → fertigstellen → uebergabe-guide → buchhalter (Schlussrechnung) → kundenbetreuer. Optional als Zusatzleistung: google-profil-manager, content-creator, werbeanzeigen-profi.

**D. Neue Kunden finden:** kunden-finder (Firmenliste + urls.txt) → website-scout (prüft alle Seiten, Rangliste mit Beweisen) → für die Top 3–5: email-schreiber (erste Mail mit dem Aufhänger aus dem Scout-Bericht) und vertrieb (Gesprächsleitfaden). Erst wenn Tim einen auswählt, Ablauf A. Für eine schnelle Runde reicht auch website-scout allein.

**E. Mitarbeiter gesucht (Recruiting-Projekt):** recherche + social-media-analyst → recruiting-spezialist → designer/texter für die Karriere-Seite → webentwickler → werbeanzeigen-profi (Stellen-Anzeigen) + content-creator (Azubi-Posts).

**F. Nur Sichtbarkeit für bestehende Seite:** recherche → seo-spezialist + google-profil-manager → content-creator → angebot-pdf (Betreuungs-Paket).

**G. Einzelauftrag:** genau der eine Mitarbeiter, kein Plan nötig (z. B. „Rechnung für Xanthi“ → buchhalter).
