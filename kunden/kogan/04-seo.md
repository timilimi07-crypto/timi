# 04 – SEO: Restaurant Kogan
Stand: 27.12.2026 · für den Webentwickler

**Kurz:** Hauptbegriff ist „georgisches Restaurant Rostock“. Die Demo bleibt noindex. Beim Livegang zählen vor allem die Weiterleitungen: Die Sitemap der alten Website nennt **acht Adressen**, alle zeigen „Coming soon“.

# Ergebnis

## 1. Suchbegriffe je Seite
Auswahl ist eine **begründete Schätzung**. Suchvolumen und Google-Autovervollständigung lagen nicht vor, deshalb stehen hier keine Zahlen.

| Seite | Hauptbegriff | Nebenbegriffe |
|---|---|---|
| Start | georgisches Restaurant Rostock | georgisch essen Rostock, Restaurant Stadthafen Rostock, Restaurant Warnowufer, Restaurant Kogan |
| `/speisekarte/` | georgische Speisekarte Rostock | Chinkali Rostock, Kchatschapuri Rostock, georgischer Wein Rostock, Kogan Speisekarte |
| `/georgische-kueche/` | georgische Küche | was ist Kchatschapuri, wie isst man Chinkali, Qvevri Wein, Supra |
| `/kontakt/` | Restaurant Kogan reservieren | Tisch reservieren Rostock Stadthafen, Kogan Öffnungszeiten, Kogan Telefon |

- **Schreibweisen:** Im ganzen Text gilt die Schreibweise des Hauses. Auf `/georgische-kueche/` je einmal die anderen nennen: „auch Chatschapuri oder Khachapuri geschrieben“, „auch Khinkali“. Sonst nirgends häufen.
- **Erst nach Bestätigung verwenden:** Terrasse am Wasser, Mittagstisch/Business Lunch, Feiern, Lieferung.
- **Konkurrenz:** Bei der Websuche nach georgischem Essen in Rostock erschien Kogan mit dem Wolt-Eintrag, nicht mit der eigenen Startseite. Dazu kamen vor allem Otto's, Borwin und Portale (keine echte Google-Rangliste aus Rostock). Details zu den Nachbarn: 01-recherche.md, Abschnitt 9.

## 2. Titel und Meta-Beschreibung
Zeichenzahl in Klammern, gehört nicht in den Text.

| Seite | Title | Meta-Beschreibung |
|---|---|---|
| Start `/` | Georgisches Restaurant Rostock, Stadthafen – Kogan (50) | Moderne georgische Küche am Stadthafen Rostock: Kchatschapuri, Chinkali und Wein aus Kachetien. Restaurant Kogan, Warnowufer 59. Jetzt Tisch reservieren. (153) |
| `/speisekarte/` | Georgische Speisekarte – Restaurant Kogan Rostock (49) | Chinkali, Kchatschapuri, Pkhali, Mzwadi und georgische Weine: ein Blick in die Speisekarte vom Restaurant Kogan am Stadthafen Rostock. (134) |
| `/georgische-kueche/` | Georgische Küche erklärt – Restaurant Kogan Rostock (51) | Was ist Kchatschapuri, wie isst man Chinkali und was bedeutet Supra? Die georgische Küche kurz erklärt, vom Restaurant Kogan in Rostock. (136) |
| `/kontakt/` | Tisch reservieren und Anfahrt – Restaurant Kogan Rostock (56) | Tisch im Restaurant Kogan reservieren: Warnowufer 59, 18057 Rostock, am Stadthafen. Mit Öffnungszeiten, Kontakt und Route. (122) |
| `/impressum/` | Impressum – Restaurant Kogan Rostock (36) | – |
| `/datenschutz/` | Datenschutz – Restaurant Kogan Rostock (38) | – |
| 404 | Seite nicht gefunden – Restaurant Kogan (39) | – |

## 3. H1, H2 und interne Links
Genau eine H1 je Seite. Film-Überschriften als echtes HTML lassen.

| Seite | H1 | H2 | Links im Text (Linktext → Ziel) |
|---|---|---|---|
| Start | Georgisch essen am Stadthafen (bleibt); direkt darunter sichtbar „Restaurant Kogan, Rostock“ | Film-H2 bleiben · Was in die Mitte kommt · So isst man Chinkali · Ihr Platz am Tisch | „Zur Speisekarte“ → `/speisekarte/` · „Georgische Küche erklärt“ → `/georgische-kueche/` · „Tisch reservieren“ → `/kontakt/#reservieren` |
| `/speisekarte/` | Georgische Speisekarte | Vorspeisen · Suppen · Teiggerichte · Hauptgerichte · Georgische Weine (`id="weine"`) | „Was ist Kchatschapuri?“ → `/georgische-kueche/#kchatschapuri` · „So isst man Chinkali“ → `/georgische-kueche/#chinkali` · „Tisch reservieren“ |
| `/georgische-kueche/` | Georgische Küche, einfach erklärt | Was ist Kchatschapuri? · Wie isst man Chinkali? · Was ist ein Qvevri? · Was bedeutet Supra? (mit `id`) | „Kchatschapuri auf unserer Karte“ → `/speisekarte/#teiggerichte` · „Unsere georgischen Weine“ → `/speisekarte/#weine` · „Tisch reservieren“ |
| `/kontakt/` | Tisch reservieren am Stadthafen | Ihr Platz am Tisch · Öffnungszeiten · So finden Sie uns | „Vorher in die Karte schauen“ → `/speisekarte/` · Telefon-, Mail- und Routenlink |

- Menü: Start, Speisekarte, Georgische Küche, Kontakt. Fuß: dazu Impressum und Datenschutz, Adresse in gleicher Schreibweise.
- Alle Links auf Ordner-Adressen mit Schrägstrich am Ende, nie auf `index.html`.
- Bilder: sprechende Dateinamen (`chinkali-teller.webp`). Zeichnungen, die nur schmücken, behalten `alt=""`. Echte Fotos bekommen einen Satz, der sagt, was zu sehen ist.

## 4. Kopfbereich
**Demo (jede Seite):**
```html
<meta name="robots" content="noindex,nofollow">
<!-- kein canonical in der Demo -->
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="Restaurant Kogan">
<meta property="og:title" content="[Title der Seite]">
<meta property="og:description" content="[Meta-Beschreibung der Seite]">
<meta property="og:url" content="[DEMO-ADRESSE]/[Pfad]/">
<meta property="og:image" content="[DEMO-ADRESSE]/assets/og-restaurant-kogan-rostock.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Rotes Sechseck-Logo des Restaurants Kogan">
<meta name="twitter:card" content="summary_large_image">
```
- `og:image` und `og:url` brauchen die volle Adresse. Vor dem ersten Hochladen `og:url` weglassen, nach dem Hochladen nachtragen.
- **Bild fehlt noch:** 1200 × 630 px, JPG unter 300 KB, aus der ersten Filmszene: Logo mittig auf `#1E0208`, dazu „Georgisch essen am Stadthafen Rostock“. Muss dem `alt`-Text entsprechen.

**Livegang, zusätzlich je Seite:**
```html
<link rel="canonical" href="https://restaurant-kogan.de/[Pfad]/">
```

## 5. JSON-LD
**A – Startseite und `/kontakt/`.** Nur Angaben, die nicht unter Vorbehalt stehen. Die Adressen gelten für den Livegang.
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://restaurant-kogan.de/#website",
      "url": "https://restaurant-kogan.de/",
      "name": "Restaurant Kogan",
      "inLanguage": "de"
    },
    {
      "@type": "Restaurant",
      "@id": "https://restaurant-kogan.de/#restaurant",
      "name": "Restaurant Kogan",
      "url": "https://restaurant-kogan.de/",
      "logo": "https://restaurant-kogan.de/assets/logo-kogan.png",
      "image": "https://restaurant-kogan.de/assets/og-restaurant-kogan-rostock.jpg",
      "servesCuisine": "Georgisch",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Warnowufer 59",
        "postalCode": "18057",
        "addressLocality": "Rostock",
        "addressRegion": "Mecklenburg-Vorpommern",
        "addressCountry": "DE"
      },
      "hasMenu": "https://restaurant-kogan.de/speisekarte/",
      "sameAs": [
        "https://www.instagram.com/kogan.restaurant/"
      ]
    }
  ]
}
</script>
```

**B – erst nach Bestätigung durch den Inhaber** in das `Restaurant`-Objekt aus A einfügen. **[PRÜFEN]**: Telefon, Mail, Reservierung und Zeiten stammen nur aus Suchauszügen.
```json
{
  "telephone": "+491632552496",
  "email": "info@restaurant-kogan.de",
  "acceptsReservations": true,
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": [ "Monday", "Tuesday", "Wednesday", "Thursday" ], "opens": "17:00", "closes": "22:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "17:00", "closes": "23:59" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "14:00", "closes": "23:59" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "14:00", "closes": "22:00" }
  ]
}
```
„23:59“ steht für „bis 24 Uhr“. Auf der Seite selbst bleibt „24 Uhr“.

**C – nur `/speisekarte/`.** Gerichte aus 01-recherche.md, **[PRÜFEN]** an der echten Karte. Der Block muss der sichtbaren Seite entsprechen: Was dort nicht steht, hier löschen. Ergänzt der Texter Gerichte, hier nachziehen.
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": "https://restaurant-kogan.de/speisekarte/#menu",
  "name": "Speisekarte Restaurant Kogan",
  "url": "https://restaurant-kogan.de/speisekarte/",
  "inLanguage": "de",
  "hasMenuSection": [
    {
      "@type": "MenuSection",
      "name": "Vorspeisen",
      "hasMenuItem": [
        { "@type": "MenuItem", "name": "Pkhali Bohnen", "description": "Grüne Bohnen, Walnusspaste, Koriander, Granatapfelkerne" },
        { "@type": "MenuItem", "name": "Pkhali Spinat", "description": "Spinat, Walnusspaste, Koriander, Granatapfelkerne" },
        { "@type": "MenuItem", "name": "Pkhali Rote Bete", "description": "Rote Bete, Walnusspaste, Koriander, Granatapfelkerne" },
        { "@type": "MenuItem", "name": "Badridjani", "description": "Auberginenröllchen mit Walnusspaste, Koriander und Granatapfelkernen" },
        { "@type": "MenuItem", "name": "Saziwi", "description": "Hähnchen in Walnusssoße" }
      ]
    },
    {
      "@type": "MenuSection",
      "name": "Suppen",
      "hasMenuItem": [
        { "@type": "MenuItem", "name": "Khartscho", "description": "Suppe auf Rindfleischbasis mit Reis und frischen Kräutern" },
        { "@type": "MenuItem", "name": "Tschichirtma", "description": "Suppe mit Hähnchen, Ei und frischem Koriander" }
      ]
    },
    {
      "@type": "MenuSection",
      "name": "Teiggerichte",
      "hasMenuItem": [
        { "@type": "MenuItem", "name": "Kchatschapuri Kogan", "description": "Runde Teigtasche mit georgischem Käse, überbacken mit Gorgonzola und Feigen" },
        { "@type": "MenuItem", "name": "Imeruli Kchatschapuri", "description": "Mit georgischem Käse" },
        { "@type": "MenuItem", "name": "Kchatschapuri Lobiani", "description": "Mit Bohnen" },
        { "@type": "MenuItem", "name": "Kchatschapuri Chabizgina", "description": "Mit Kartoffelpüree und Käse" },
        { "@type": "MenuItem", "name": "Kubdari-Kchatschapuri", "description": "Mit Hackfleisch von Schwein und Rind" },
        { "@type": "MenuItem", "name": "Chinkali mit Käse" },
        { "@type": "MenuItem", "name": "Chinkali mit Fleisch", "description": "Mit Rind und Schwein" }
      ]
    },
    {
      "@type": "MenuSection",
      "name": "Hauptgerichte",
      "hasMenuItem": [
        { "@type": "MenuItem", "name": "Odschauri", "description": "Schmorfleisch vom Schwein mit Kartoffeln, Zwiebeln und Knoblauch" },
        { "@type": "MenuItem", "name": "Ostri", "description": "Pikantes Rinderragout in Tomatensoße" },
        { "@type": "MenuItem", "name": "Tschkmeruli", "description": "Maishähnchen in Milch-Knoblauch-Soße" },
        { "@type": "MenuItem", "name": "Tabaka", "description": "Gewürztes Maishähnchen, im Ganzen gebraten" },
        { "@type": "MenuItem", "name": "Mzwadi", "description": "Kaukasischer Spieß, mit Hähnchen oder Schwein" },
        { "@type": "MenuItem", "name": "Adscharuli", "description": "Gemüse-Schmorgericht mit Aubergine, Kartoffel, Tomate und Paprika" }
      ]
    },
    {
      "@type": "MenuSection",
      "name": "Weine",
      "hasMenuItem": [
        { "@type": "MenuItem", "name": "Saperavi", "description": "Rot, trocken, Kachetien" },
        { "@type": "MenuItem", "name": "Kindzmarauli", "description": "Rot, halbsüß, Kachetien" },
        { "@type": "MenuItem", "name": "Rkatsiteli Qvevri", "description": "Amberwein, trocken, Kachetien" }
      ]
    }
  ]
}
</script>
```

**Bewusst weggelassen:** Preise und `priceRange`, Bewertungen, Koordinaten, Gründungsdatum, Terrasse, Business Lunch. Vegan-Angaben (`suitableForDiet`) erst mit bestätigter Karte.

## 6. robots.txt und sitemap.xml
**Demo:** `robots.txt` sperrt nichts, denn Google muss die Seite lesen dürfen, um das noindex zu sehen. Keine Sitemap ausliefern.
```
User-agent: *
Allow: /
```
Dazu in der Netlify-Datei `_headers`:
```
/*
  X-Robots-Tag: noindex, nofollow
```

**Livegang, `robots.txt`:**
```
User-agent: *
Allow: /

Sitemap: https://restaurant-kogan.de/sitemap.xml
```
**Livegang, `sitemap.xml`** (Impressum, Datenschutz und 404 bleiben draußen):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://restaurant-kogan.de/</loc></url>
  <url><loc>https://restaurant-kogan.de/speisekarte/</loc></url>
  <url><loc>https://restaurant-kogan.de/georgische-kueche/</loc></url>
  <url><loc>https://restaurant-kogan.de/kontakt/</loc></url>
</urlset>
```

## 7. Livegang

### Weiterleitungen der alten Adressen
Die acht Adressen stehen in der alten `page-sitemap.xml`, abgerufen am 27.12.2026.

| Alt | Neu |
|---|---|
| `/` | bleibt |
| `/speisekarte-georgische-kueche-in-rostock/` | `/speisekarte/` |
| `/weinkarte-georgische-wein-in-rostock/` | `/speisekarte/#weine` |
| `/galerie-restaurant-kogan-in-rostock/` | `/` (bis es eine Galerie gibt) |
| `/events-rostock/` | `/kontakt/` (Inhalt unbekannt, Inhaber fragen) **[PRÜFEN]** |
| `/impressum/` | bleibt, gleiche Adresse |
| `/datenschutzerklaerung/` | `/datenschutz/` |
| `/cookie-richtlinie-eu/` | `/datenschutz/` |

Netlify-Datei `_redirects`, **erst beim Livegang** in den Hauptordner:
```
/speisekarte-georgische-kueche-in-rostock/  /speisekarte/        301
/weinkarte-georgische-wein-in-rostock/      /speisekarte/#weine  301
/galerie-restaurant-kogan-in-rostock/       /                    301
/events-rostock/                            /kontakt/            301
/datenschutzerklaerung/                     /datenschutz/        301
/cookie-richtlinie-eu/                      /datenschutz/        301
/sitemap_index.xml                          /sitemap.xml         301
/page-sitemap.xml                           /sitemap.xml         301
```
- Anderes Hosting: dieselbe Tabelle dort als 301 einrichten, `_redirects` wirkt nur bei Netlify.
- Keine Sammelregel „alles auf Start“. Unbekannte Adressen sollen die 404-Seite mit echtem Status 404 bekommen. Heute landen geprüfte unbekannte Adressen auf der Startseite.
- Hauptadresse bleibt ohne `www`, wie heute. `www` und `http` leiten per 301 dorthin.

### Checkliste
1. Inhaber bestätigt Zeiten, Telefon, Mail, Reservierung und Karte; Block B einsetzen, C abgleichen.
2. Echtes Impressum und echte Datenschutzerklärung stehen online.
3. `noindex` aus **allen** Seiten und aus `_headers` entfernen (404-Seite behält es).
4. Canonicals setzen, alle `og:`-Adressen auf die echte Domain umstellen.
5. Live-`robots.txt`, `sitemap.xml` und `_redirects` hochladen.
6. Die acht alten Adressen einzeln aufrufen: höchstens eine Weiterleitung, Ziel mit Status 200.
7. JSON-LD im Test für Rich-Suchergebnisse und auf validator.schema.org prüfen.
8. Search Console: Domain bestätigen, Sitemap einreichen, die vier Hauptseiten prüfen lassen.
9. Die Demo auf Netlify abschalten oder auf noindex lassen.

### Danach
- **Google-Profil** (an google-profil-manager): Kategorie „Georgisches Restaurant“, falls Google sie anbietet, Links auf Website, Karte und Reservierung.
- **Einheitliche Daten:** Name, Adresse, Telefon und Zeiten überall gleich. Zuerst speisen.com (andere Zeiten) und Restaurant Guru (Altdaten des Staalrock Cafés).
- **Bewertungen:** Gäste nach dem Besuch um eine ehrliche Google-Bewertung bitten, ohne Gegenleistung.
- **Eigene Seiten später,** wenn bestätigt: Feiern, Mittagstisch, Galerie.

# Quellen
- 00-briefing.md, 01-recherche.md, 03-design.md, `material/prototyp-kino/`
- Selbst abgerufen am 27.12.2026: https://restaurant-kogan.de/page-sitemap.xml und alle acht dort genannten Adressen (alle „Coming soon“, Status 200).
- Websuche am 27.12.2026: „georgisches Restaurant Rostock Stadthafen“ und ähnliche; nur Auszüge. In den Treffern der alten Domain: Speisekarte, Galerie, Impressum.

# Unsicher / Platzhalter
- [PRÜFEN] Öffnungszeiten, Telefon, Mail, Art der Reservierung, Gerichte und Weine, Inhalt von `/events-rostock/`
- [FEHLT] Suchvolumen, Koordinaten, OG-Bild, Demo-Adresse, Zugang zu Domain, Hosting und Search Console
- Ob alle acht Adressen noch im Google-Index stehen, ist nicht geprüft. Das zeigt erst die Search Console.

# Für Kollegen
- **Webentwickler:** Titles und Beschreibungen aus dem Prototyp ersetzen. Sprungmarken `#teiggerichte`, `#weine`, `#kchatschapuri`, `#chinkali`, `#reservieren` setzen.
- **Texter:** „Rostock“ und „Stadthafen“ je Seite einmal natürlich im ersten Absatz. Weichen H1/H2 in 04-texte.md ab, entscheidet der Chef; Hauptbegriff bitte erhalten.
- **Vertrieb:** Auf den alten Seiten verweist der Canonical auf die „Coming soon“-Vorlage. Damit sagt die Website Google, dass diese Vorlage die eigentliche Seite ist. Bleibt das so, können die alten Treffer verschwinden.
