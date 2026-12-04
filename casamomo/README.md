# Casa Momo – Redesign (Demo für die Präsentation)

Neuaufbau von casamomo.at als statische Website für Netlify. Alle Texte, Bilder, Apartments,
Bewertungen und Rechtstexte sind vom Original übernommen. Die Adressen bleiben gleich
(`/apartments/boutique-n1`, `/about`, `/book` …), damit bei Google nichts verloren geht.

## Online stellen (Netlify)

**Am schnellsten:** Den Ordner `casamomo/site` auf <https://app.netlify.com/drop> ziehen. Fertig.

**Mit GitHub:** In Netlify „Add new site → Import from Git“ wählen, dieses Repo verbinden und als
*Base directory* `casamomo` eintragen. `netlify.toml` erledigt den Rest (kein Build nötig).

## Seiten

| Seite | Pfad |
|---|---|
| Startseite | `/` |
| Alle Apartments (mit Filter) | `/apartments/` |
| 9 Apartment-Detailseiten | `/apartments/boutique-n1/` … `/apartments/urban-n1/` |
| Über uns | `/about/` |
| Kontakt | `/contact/` |
| Buchen | `/book/` |
| Impressum, AGB, Datenschutz | `/imprint/`, `/terms/`, `/privacy/` |

## Effekte

- Ladebildschirm „CASA MOMO“ mit Zähler (nur beim ersten Besuch)
- Hero mit Original-Video, Buchstaben steigen auf, Bild folgt der Maus
- Sanftes Scrollen (Lenis), Fortschrittsbalken oben, Header wird beim Scrollen fest
- Überschriften steigen Wort für Wort aus einer Maske auf
- Statement-Satz: Wörter leuchten beim Scrollen nacheinander auf
- Großes Foto zieht beim Scrollen auf volle Breite auf
- Apartment-Karten kippen 3D zur Maus, mit Lichtreflex
- Schwebende Möbel/Deko-Objekte mit Parallax („Feel at Home. Beautifully.“)
- Philosophie als fixierte „Bühne“: Design → Warmth → Vintage wechseln beim Scrollen
- Zahlen zählen hoch (1,221 Bewertungen · 9.8 · 4.91), Laufband „Recent Reviews“
- Gegenläufige Schriftzeilen, Buchstaben-Rollen beim Hover (wie im Original)
- Galerie mit Wischen, Vorschaubildern und Vollbild-Ansicht
- Handy: Menü als Vollbild-Kreis, feste Leiste „Book Now / Call“

Wer in den Systemeinstellungen „Bewegung reduzieren“ aktiviert hat, bekommt alles ohne Animation.
Ohne JavaScript ist ebenfalls alles sichtbar.

## Lesbarkeit (Zielgruppe & Inhaber)

- Grundschrift 18–20 px statt ca. 14 px, deutlich mehr Kontrast
- Große Buttons (mindestens 48–56 px hoch), Telefonnummer immer sichtbar im Header
- Ausstattung als klare Liste mit Symbolen statt winziger Chips
- Neue Hilfen: Filter (Typ, Gäste, Parkplatz, Haustiere), „passt für eure Gruppe“-Anzeige
  beim Buchen, Kontaktformular, „Good to know“-Block mit den wichtigsten AGB-Punkten

## Vor dem Livegang ändern

1. **Demo-Kennzeichnung entfernen**: Balken `demo-bar` in `_build/build.py`, `noindex` im `<head>`
   und in `site/_headers`, sowie die zwei „Demo-Hinweis“-Kästen auf der Buchungsseite.
2. **Buchung**: Smoobu-Buchungsmaske bzw. die bestehende Cloudflare/Stripe-Schnittstelle
   anbinden (aktuell erzeugt die Demo eine Buchungsanfrage per E-Mail).
3. **Datenschutz**: Abschnitt „Visiting the website“ nennt noch Framer als Hoster → auf Netlify ändern.
4. **Impressum/Footer**: „Design & development“ bzw. „Made with love by“ mit dem richtigen Namen füllen.

## Bearbeiten

Texte und Seitenaufbau stehen in `_build/build.py`, die Apartment-Daten in `_build/apartments.json`.
Nach Änderungen neu erzeugen:

```bash
python3 casamomo/_build/build.py
```

Design: `site/css/style.css` · Effekte: `site/js/main.js`
