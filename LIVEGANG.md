# Livegang-Checkliste – Restaurant Xanthi

Reihenfolge abarbeiten, Häkchen setzen. Gesamtdauer am Umzugstag: ca. 1 Stunde plus Wartezeit für DNS.

## A. Vorher (Inhalte vom Inhaber)

- [ ] Fotos einbauen (Gastraum, Klubraum, Partyzelt, Stimmungsbild). Als WebP speichern, ca. 1600 px breit, mit Alt-Text.
- [ ] Preise der 7 Grillplatten und aktuelle Preise der Speisekarte. Danach den Hinweis „Preise Stand 2023“ entfernen.
- [ ] Außer-Haus-Karte (PDF in den Ordner legen und verlinken), Feiertags-Öffnungszeiten, Jannis Geschichte, Facebook-Link.
- [ ] Alle gelben „prüfen“-Markierungen mit dem Inhaber bestätigen und danach entfernen (`ph-check` in `index.html`).
- [ ] Gästestimmen: Einverständnis der Verfasser einholen **oder** durch ein offizielles Google-Bewertungs-Widget ersetzen.
- [ ] `impressum.html` und `datenschutz.html` ausfüllen (gelbe Felder) und rechtlich prüfen lassen. Den gelben „Muster“-Kasten entfernen.

## B. Website auf „live“ stellen

- [ ] **Demo-Balken** oben in `index.html` entfernen (`<aside class="demo-bar">…</aside>`).
- [ ] **Google-Sperre aufheben**, an 3 Stellen:
  1. `index.html`, `impressum.html`, `datenschutz.html`: Zeile `<meta name="robots" content="noindex, nofollow">` löschen.
  2. `netlify.toml`: Zeile `X-Robots-Tag = "noindex, nofollow"` löschen.
  3. `robots.txt` ersetzen durch:
     ```
     User-agent: *
     Allow: /
     Sitemap: https://www.restaurant-xanthi.com/sitemap.xml
     ```
- [ ] In `index.html` ergänzen (Domain anpassen):
  - `<link rel="canonical" href="https://www.restaurant-xanthi.com/">`
  - `<meta property="og:url" content="https://www.restaurant-xanthi.com/">`
  - `<meta property="og:image" content="https://www.restaurant-xanthi.com/og-bild.jpg">` (1200 × 630 px, schönstes Foto)
  - Im JSON-LD (Restaurant): `"url": "https://www.restaurant-xanthi.com/"`, `"image": "…"`, `"hasMenu": "https://www.restaurant-xanthi.com/#speisekarte"`
- [ ] `sitemap.xml` anlegen:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>https://www.restaurant-xanthi.com/</loc></url>
    <url><loc>https://www.restaurant-xanthi.com/impressum.html</loc></url>
    <url><loc>https://www.restaurant-xanthi.com/datenschutz.html</loc></url>
  </urlset>
  ```
- [ ] Alte Unterseiten der bisherigen Website notieren und in `_redirects` weiterleiten (siehe Beispiele dort).

## C. Umzugstag: Domain verbinden

- [ ] Netlify: *Site configuration → Domain management → Add a domain* und `restaurant-xanthi.com` eintragen.
- [ ] Beim Domain-Anbieter des Inhabers (gemeinsam einloggen) die DNS-Einträge setzen, **genau wie Netlify sie anzeigt**:
  - A-Eintrag für `@` (Hauptdomain), Ziel: die von Netlify genannte IP-Adresse
  - CNAME für `www`, Ziel: `<deine-seite>.netlify.app`
- [ ] ⚠️ **MX-Einträge (E-Mail) NICHT anfassen und keine Nameserver ändern.** Sonst kommen die E-Mails des Restaurants nicht mehr an.
- [ ] Warten (Minuten bis 24 h). Dann in Netlify prüfen, ob das HTTPS-Zertifikat aktiv ist, und **„Force HTTPS“** einschalten.
- [ ] Testen: `https://restaurant-xanthi.com`, `https://www.restaurant-xanthi.com`, `http://…` → alles landet auf der neuen Seite mit Schloss.
- [ ] Netlify-Schutz („Site protection“) ist **aus**: Seite in einem privaten Browserfenster öffnen.

## D. Danach

- [ ] Google-Unternehmensprofil: Website-Link prüfen bzw. setzen.
- [ ] Google Search Console: Domain hinzufügen, Inhaberschaft bestätigen, `sitemap.xml` einreichen.
- [ ] Auf dem Handy testen: Anruf-Button, Route planen, Speisekarte, Ladezeit.
- [ ] Erst wenn alles läuft: altes Hosting kündigen. **Die Domain selbst niemals kündigen.**
- [ ] Netlify-Vertrag zur Auftragsverarbeitung (DPA) abschließen und in der Datenschutzerklärung eintragen.
