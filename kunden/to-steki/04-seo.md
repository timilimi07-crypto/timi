# 04 – SEO (lokal): To Steki – Griechisches Imbisslokal
Stand: 2026-12-21 · von: SEO-Spezialist
Grundlage: `00-briefing.md`, `01-recherche.md`, `03-design.md` (RETRO), Prototyp `material/prototyp-retro/index.html`, eigene Websuche vom 2026-12-21.

## Ergebnis

### Kurz gesagt
Die Seite muss nicht „deutschlandweit“ gewinnen. Es reichen drei Dinge:
1. Wer **„To Steki“** sucht (z. B. nach dem Nordkurier-Artikel), landet auf der eigenen Seite mit aktuellen Preisen und Zeiten statt auf speisekarte.de, wo „Geschlossen“ steht.
2. Wer **„Gyros Rostock“** oder **„griechischer Imbiss Rostock“** sucht, findet To Steki neben den Portalen. Laut Websuche ranken dafür heute vor allem Listen (freizeitmonster.de, speisekarte.de) und die Wolt-Seite von To Steki selbst. Eine eigene Seite hat To Steki dort nicht sichtbar.
3. Bei **„… in der Nähe“** entscheidet fast nur das **Google-Unternehmensprofil**, nicht die Website. Website und Profil müssen dieselben Daten zeigen.

**Wichtigste Regel beim Umstieg:** Die alte Domain `tosteki-rostock.de` bleibt, und die E-Mail `info@tosteki-rostock.de` darf nicht kaputtgehen (siehe Abschnitt „Umstellung“).

---

### 1. Suchbegriffe (priorisiert)

Suchvolumen: **Kein Keyword-Tool verfügbar. Alle Einstufungen sind begründete Schätzungen**, gestützt auf die Websuche (wer rankt) und darauf, wie man in Rostock nach einem Imbiss sucht.

| Prio | Suchbegriff | Absicht | Geschätzte Nachfrage | Wo auf der Seite | Begründung |
|---|---|---|---|---|---|
| **1** | **To Steki Rostock** / To Steki / tosteki | Marke, „wann offen, was kostet’s“ | mittel, steigt durch Award und Presse | Title, H1-Umfeld, Footer, JSON-LD `name` | Diese Suche hat die höchste Kaufabsicht. Heute landen Suchende oft bei veralteten Portalen (speisekarte.de zeigt „Geschlossen“). Die eigene Seite muss Treffer 1 sein. |
| **1** | **Gyros Rostock** (Hauptbegriff der Startseite) | essen gehen / bestellen | hoch (Schätzung) | Title, Meta, H2 Karte, Leuchtkästen | Das Gyros ist laut allen Portalen das meistgelobte Gericht. Laut Websuche ranken dafür Listen und die Wolt-Seite von To Steki. Eine eigene, schnelle Seite mit dem Wort im Title hat hier echte Chancen. |
| **1** | **griechischer Imbiss Rostock** | Imbiss statt Restaurant | mittel | Title, H1 („griechische Imbisslokal“), JSON-LD | Das ist die Eigenbezeichnung des Ladens. Konkurrenz (Der Grieche, Syrtaki, Hellas, Sorbas) sind Restaurants, kein Imbiss. Die Nische ist frei. |
| 2 | Grieche KTV / griechisch essen KTV / Imbiss KTV | Viertel-Suche | klein, aber sehr passend | H1 („im Herzen der KTV“), H2 „Stammimbiss in der KTV“, Adresse | Die KTV ist Studenten- und Szeneviertel, Suchende tippen das Viertel. Hinweis: Auch „Der Grieche“ (Warnowufer 60) liegt in der Kröpeliner-Tor-Vorstadt, ist aber ein Restaurant. |
| 2 | Gyros Pita Rostock | Gericht | mittel | Menütafel, Leuchtkasten 1 | Laut Bewertungen wird die Pita gezielt mit Döner verglichen. Sie ist das Aushängeschild. |
| 2 | Gyros zum Mitnehmen / Gyros abholen Rostock | Abholung | klein bis mittel | Abschnitt „Anrufen. Abholen. Reinbeißen.“ | Das ist der Kern des Pitches: Abholung ohne Plattform-Provision. Nur wenn der Inhaber die telefonische Vorbestellung bestätigt, sonst „zum Mitnehmen“. |
| 2 | Imbiss Barnstorfer Weg / Barnstorfer Weg 3 Rostock | Adresse | klein | Adresse im Text, JSON-LD | Leute suchen nach der Adresse, wenn sie den Laden vom Vorbeigehen kennen. Kostet nichts, steht ohnehin da. |
| 3 | griechisch essen Rostock / griechisches Restaurant Rostock | Restaurant | hoch, aber andere Absicht | nur im Fließtext, nicht erzwingen | Hier ranken Restaurant-Verzeichnisse (speisekarte.de, golocal, Cylex, prinz.de). To Steki ist ein Imbiss. Mitnehmen ja, als Hauptbegriff nein. |
| 3 | Gyros Lieferung Rostock / Gyros bestellen Rostock | Lieferung | hoch | Abholen-Abschnitt (Links zu Uber Eats/Wolt) | Diese Suche gewinnen die Plattformen. Die eigene Seite verlinkt sauber darauf, das reicht. |
| 3 | vegetarisch griechisch Rostock (Pita Veggie, Gigantes, Pita Knoblauch) | Vegetarier | klein | Menü-Hinweis, später eigene Tafelzeilen | Die Gerichte sind belegt, Preise fehlen. Sobald Preise da sind, als echte Zeilen aufnehmen. |
| 3 | Mittagstisch KTV Rostock | Mittag | klein | Faktenkarte „Mittagstisch“ | Nur aus Verzeichnissen, **nicht bestätigt**. Erst nach Bestätigung stärker nutzen. |
| 3 | Uber Eats City Winner Rostock / bestes Restaurant Rostock Uber Eats | Presse-Neugier | klein, zeitlich begrenzt | LED-Laufband, Faktenkarte | Belegt durch Nordkurier (Juli 2026). Nur „City Winner 2026“ schreiben, nie „Restaurant des Jahres“ (Ergebnis unbekannt). |
| – | Gyros in der Nähe / Grieche in der Nähe / Imbiss in der Nähe | Karte | sehr hoch | **Google-Profil**, nicht die Website | Diese Suchen zeigen das Karten-Paket. Entscheidend sind Profil, Kategorie, Bewertungen und Entfernung. → `google-profil-manager` |

**Bewusst nicht:** eigene Unterseiten für Stadtteile wie „Gyros Hansaviertel“ oder „Gyros Warnemünde“. Das wären Brückenseiten ohne eigenen Inhalt, Google wertet sie ab. Der Laden ist ein Standort, also eine starke Seite.

---

### 2. Seiten-Plan

Domain-Annahme: `https://www.tosteki-rostock.de/` (mit www, wie in der Websuche). `[PRÜFEN]`: Welche Variante die alte Seite nutzt, beim Umzug übernehmen.

| Seite | URL | Title (≤ 60) | Meta-Beschreibung (≤ 155) | H1 | Index |
|---|---|---|---|---|---|
| Startseite (One-Page) | `/` | `Gyros in Rostock: To Steki – griechischer Imbiss in der KTV` (59) | `Das griechische Imbisslokal im Herzen der KTV von Rostock: Gyros Pita, Teller, Salate. Uber Eats City Winner 2026. Zum Abholen anrufen: 0381 510 88 900.` (152) | `Das griechische Imbisslokal im Herzen der KTV von Rostock.` | ja |
| Impressum | `/impressum.html` (**gleiche URL wie bisher**) | `Impressum – To Steki, griechischer Imbiss Rostock` (49) | `Impressum von To Steki – Griechisches Imbisslokal, Barnstorfer Weg 3, 18057 Rostock.` (84) | `Impressum` | ja (stört nicht) |
| Datenschutz | `/datenschutz.html` | `Datenschutz – To Steki, griechischer Imbiss Rostock` (51) | `Datenschutzerklärung von To Steki – Griechisches Imbisslokal, Barnstorfer Weg 3, 18057 Rostock.` (95) | `Datenschutzerklärung` | ja |

**Ersatz-Meta, falls telefonische Vorbestellung NICHT bestätigt wird** (141 Zeichen):
`Gyros Pita, Teller und Salate im Barnstorfer Weg 3, Rostock-KTV. City Winner der Uber Eats Awards 2026. Vor Ort essen, mitnehmen oder liefern lassen.` → vor Einbau neu zählen, Ziel ≤ 155.

**Title im Prototyp:** Dort steht noch „(Prototyp RETRO)“. Für die Demo ist das richtig, für die Live-Seite raus.

#### H1/H2-Struktur der Startseite (passend zu den Abschnitten des RETRO-Prototyps)

Der Ton der Überschriften soll bleiben. Ich ergänze nur dort Suchbegriffe, wo es den Witz nicht zerstört. Wo die Überschrift kurz bleiben soll, steht der Begriff in einer Unterzeile direkt darunter (sichtbarer Text, kein verstecktes Keyword).

| # | Abschnitt | Jetzt im Prototyp | Vorschlag SEO | Hinweis |
|---|---|---|---|---|
| 1 | Hero | H1 „Das griechische Imbisslokal im Herzen der KTV.“ | **H1 „Das griechische Imbisslokal im Herzen der KTV von Rostock.“** | Das ist wörtlich die Formulierung der eigenen alten Website (laut Suchauszug). Belegt und mit Ort. Die Neon-Wortmarke ist `aria-hidden`, deshalb muss „Rostock“ im echten Text stehen. |
| 3 | Steki = Treffpunkt | H2 „Dein Stammimbiss in der KTV.“ | bleibt | „KTV“ ist drin. Duzen vs. Siezen entscheidet der Texter. |
| 4 | Stecktafel | H2 „Die Karte. Frisch gesteckt.“ | **H2 „Die Karte. Frisch gesteckt.“** + Unterzeile als `<p>`: „Gyros Pita, Gyros Teller, Salate und Vegetarisches – unsere Speisekarte in Rostock.“ | Den Satz „Scrollen Sie – die Buchstaben sortieren sich …“ hat für Google keinen Wert. Er kann bleiben, aber die Unterzeile mit Gerichten muss dazu. |
| 5 | Leuchtkästen | H2 „Am meisten gelobt: das Gyros.“ | bleibt, ggf. „Am meisten gelobt: das Gyros aus der KTV.“ | Gut, weil „Gyros“ drin ist. |
| 6 | Abholen | H2 „Anrufen. Abholen. Reinbeißen.“ | bleibt + Unterzeile: „Gyros zum Mitnehmen im Barnstorfer Weg 3 – oder liefern lassen über Uber Eats und Wolt.“ | „zum Mitnehmen“ ist belegt. „Vorbestellen“ erst nach Bestätigung. |
| 7 | Laden | H2 „Vorbeikommen.“ | **H2 „Vorbeikommen: Barnstorfer Weg 3, Rostock-KTV“** | Adresse und Zeiten als echter Text (ist schon so). |
| 8 | Footer | H3 „To Steki“, „Rechtliches“ | bleibt | Name, Adresse und Telefon im Footer genau wie im JSON-LD schreiben. |

Nur **eine** H1. Keine Überschrift-Tags nur für die Optik (die Neon-Schrift ist richtigerweise kein `<h1>`).

#### Speisekarte muss als Text im HTML stehen (wichtig)
Im Prototyp entsteht die Stecktafel **nur per JavaScript** aus dem Array `KARTE`. Das `<ul id="zeilen">` ist im HTML leer. Google rendert JavaScript meistens, aber nicht verlässlich und oft verzögert. Und „Gyros Pita 9,90“ ist genau der Inhalt, für den die Seite gefunden werden soll.
**Für den Webentwickler:** Die Karte als normale Liste ins HTML schreiben, z. B. `<li data-name="Gyros Pita" data-preis="9,90"><span class="gericht">Gyros Pita</span> <span class="beschreibung">Gyros im Brot mit Salat und Sauce</span> <span class="preis">9,90 €</span></li>`. Das Script liest diese Liste und baut daraus die Buchstaben (Text bleibt im DOM, z. B. per `aria-label` oder visuell verstecktem Text). Ohne JavaScript ist die Karte dann trotzdem lesbar. Das passt auch zur Regel aus `03-design.md` „Ohne JS ist alles sichtbar“, die für die Tafel derzeit nicht gilt.

#### Interne Links
- Kopf-Wortmarke → `#start`. Live-Pille → `#laden`. Daumenleiste: Anrufen (`tel:`), Route (Google Maps), Bestellen → `#abholen`. Hero-Button → `#karte`.
- Footer → `/impressum.html` und `/datenschutz.html` (im Prototyp noch `#`).
- Impressum und Datenschutz verlinken zurück auf `/`.
- Externe Links zu Uber Eats und Wolt mit `rel="noopener"` (wie im Prototyp). `nofollow` ist nicht nötig.

---

### 3. Schema.org (JSON-LD) – fertiger Block für den Webentwickler

Einbau im `<head>` der Startseite. Nur Daten, die in `01-recherche.md` belegt sind. Öffnungszeiten laut alter Website: Sie stehen im Block, weil die Seite sie auch zeigt. Sie müssen aber **vor dem Livegang vom Kunden bestätigt** werden, und Seite, JSON-LD und Google-Profil müssen identisch sein.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://www.tosteki-rostock.de/#restaurant",
  "name": "To Steki – Griechisches Imbisslokal",
  "alternateName": ["To Steki", "Το Στέκι"],
  "description": "Das griechische Imbisslokal im Herzen der KTV von Rostock: Gyros Pita, Gyros Teller, Salate und Vegetarisches – vor Ort, zum Mitnehmen oder per Lieferung über Uber Eats und Wolt.",
  "url": "https://www.tosteki-rostock.de/",
  "telephone": "+49 381 51088900",
  "email": "info@tosteki-rostock.de",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Barnstorfer Weg 3",
    "postalCode": "18057",
    "addressLocality": "Rostock",
    "addressRegion": "Mecklenburg-Vorpommern",
    "addressCountry": "DE"
  },
  "servesCuisine": ["Griechisch", "Gyros"],
  "hasMenu": "https://www.tosteki-rostock.de/#karte",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "11:00",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "12:00",
      "closes": "22:00"
    }
  ],
  "award": "Uber Eats Awards 2026: City Winner Rostock",
  "sameAs": [
    "https://www.ubereats.com/de/store/to-steki-griechisches-imbisslokal/-P-lYZWbXDeTVWzyg9jcWw",
    "https://wolt.com/de/deu/rostock/restaurant/to-steki-griechisches-imbisslokal"
  ]
}
</script>
```
(JSON geprüft: gültig.)

**Bewusst weggelassen, mit Grund:**

| Feld | Warum nicht (jetzt) | Wann nachtragen |
|---|---|---|
| `aggregateRating` / `review` | 1. Google zeigt seit 2019 keine Sterne mehr für Bewertungen, die ein Unternehmen über sich selbst auszeichnet (LocalBusiness/Organization, „self-serving reviews“). 2. Bewertungen von Uber Eats, Restaurant Guru usw. dürfen nicht als eigene Bewertungen ausgezeichnet werden. Die Richtlinien verlangen, dass die Bewertungen auf der Seite selbst gesammelt wurden. Ein Verstoß kann eine manuelle Maßnahme auslösen. 3. Die Zahlen ändern sich ständig (Uber Eats 4,8 vs. 4,6 je nach Seite), im Code würden sie schnell falsch. **Die Durchschnitte dürfen sichtbar im Text bleiben**, mit Quelle und Stand, wie im Prototyp. | nie (Sterne kommen über das Google-Profil) |
| `hasMenu` als vollständiges `Menu` mit `MenuItem` und Preisen | Die Preise sind Plattformpreise. Laut Websuche vom 21.12.2026 zeigt Wolt inzwischen andere Preise als Uber Eats (Gyros Pita 9,00 €, Teller 1 14,40 €). Falsche Preise im strukturierten Datensatz würden genau das Problem der alten Seite wiederholen. | sobald der Inhaber die Ladenpreise bestätigt hat |
| `image` | Es gibt noch keine Fotos vom Kunden. Ein Platzhalter- oder Stockbild wäre irreführend. Google empfiehlt `image` für Restaurants, Pflicht ist es nicht. | sobald Fotos da sind: `"image": ["https://www.tosteki-rostock.de/bilder/to-steki-gyros-pita-rostock.webp"]` (3 Formate: 1:1, 4:3, 16:9) |
| `geo` (Koordinaten) | Nicht selbst geprüft (Maps gesperrt). Geschätzte Koordinaten wären erfunden. | Koordinaten aus dem Google-Profil übernehmen |
| `priceRange` | Nur Portal-Schätzungen („ca. 15 € pro Person“, „10–20 €“). | Mit Inhaber festlegen, z. B. „€“ oder „10–20 €“ |
| `paymentAccepted`, `acceptsReservations`, Terrasse | Nur aus Verzeichnissen bzw. unbekannt. | nach Bestätigung |
| `founder`, `foundingDate` | Nicht belegt. „Seit Februar 2019 an der Adresse“ ist kein Gründungsdatum. | nur mit Angabe des Inhabers |
| `potentialAction` (OrderAction) | Eine eigene Online-Bestellung gibt es noch nicht. | wenn eine eigene Abhol-Bestellung kommt |
| `sameAs` Instagram/Facebook | Keine Profile gefunden. | wenn vorhanden |

`sameAs` mit Uber Eats und Wolt: Das sind Plattform-Seiten, keine eigenen Profile. Das ist vertretbar, weil sie eindeutig dieselbe Firma zeigen. Vor dem Livegang `[PRÜFEN]`, ob beide Links noch funktionieren (siehe `03-design.md`).

Testen nach Einbau: Google Rich Results Test und validator.schema.org.

---

### 4. Open Graph (Vorschau bei WhatsApp, Facebook, Messenger)

WhatsApp ist für einen Imbiss in einem Studentenviertel der wichtigste Kanal („Gehen wir zu To Steki?“ plus Link).

```html
<link rel="canonical" href="https://www.tosteki-rostock.de/">
<meta property="og:type" content="restaurant">
<meta property="og:site_name" content="To Steki">
<meta property="og:locale" content="de_DE">
<meta property="og:url" content="https://www.tosteki-rostock.de/">
<meta property="og:title" content="To Steki – Gyros aus der KTV Rostock">
<meta property="og:description" content="Das griechische Imbisslokal im Barnstorfer Weg 3. City Winner Rostock, Uber Eats Awards 2026.">
<meta property="og:image" content="https://www.tosteki-rostock.de/bilder/og-to-steki-ktv-rostock.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Leuchtschrift „TO STEKI“ – griechisches Imbisslokal in der KTV Rostock">
<meta name="twitter:card" content="summary_large_image">
```
- **OG-Bild:** `[FEHLT]`. Bis Fotos da sind: ein Bild 1200 × 630 aus der Neon-Wortmarke des Prototyps (Screenshot des Hero, ohne halbes Rolltor). Das ist eine Grafik, kein Essensfoto, also ehrlich. Später ein echtes Foto der Gyros Pita.
- `og:type` „restaurant“ ist für Facebook erlaubt. Falls ein Validator meckert, „website“ nehmen.
- Impressum und Datenschutz: eigene `og:title`/`og:url`, gleiches Bild.

---

### 5. Bilder: Dateinamen und Alt-Texte

**Dateinamen:** klein, Bindestriche, Gericht + Ort, keine Umlaute, WebP mit 800 px Breite (Leuchtkästen 4:5):
`to-steki-gyros-pita-rostock.webp`, `to-steki-gyros-teller-rostock.webp`, `to-steki-salat-choriatiki.webp`, `to-steki-feta-fournou.webp`, `to-steki-laden-barnstorfer-weg-ktv.webp`. **Nicht:** `IMG_4711.jpg`, `foto1.webp`.

**Alt-Text-Regeln:**
1. Beschreiben, was **wirklich** auf dem Foto ist, in einem Satz, ≤ 125 Zeichen: „Gyros Pita mit Tzatziki, Tomate und Zwiebeln, in Papier gewickelt, auf dem Tresen von To Steki“.
2. Den Ort höchstens einmal nennen, und nur, wo er passt (Ladenfoto: „Eingang von To Steki im Barnstorfer Weg 3, Rostock-KTV“). Kein Keyword-Stopfen wie „Gyros Rostock bester Gyros Rostock KTV“.
3. Zutaten nur nennen, wenn sie sichtbar **und** belegt sind. Nichts dazudichten („hausgemacht“, „frisch vom Spieß“ nur, wenn der Inhaber es bestätigt).
4. Rein dekorative Elemente (Rolltor, Markise, Neon, Kiste, Cursor, LED) bekommen `alt=""` bzw. `aria-hidden="true"`. Das macht der Prototyp schon richtig.
5. Platzhalter-Kästen („Foto vom Kunden folgt“) sind keine `<img>` und bekommen keinen Alt-Text, der ein echtes Foto vortäuscht.
6. Ein Award-Logo (falls die Freigabe kommt): „Uber Eats Awards 2026 – City Winner Rostock“.
7. Immer `width` und `height` setzen und unterhalb des Hero `loading="lazy"` verwenden. Das hilft gegen Layout-Sprünge, die Google misst.

---

### 6. robots.txt und sitemap.xml

**Live-Seite** – `/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://www.tosteki-rostock.de/sitemap.xml
```

`/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.tosteki-rostock.de/</loc><lastmod>2026-12-21</lastmod></url>
  <url><loc>https://www.tosteki-rostock.de/impressum.html</loc><lastmod>2026-12-21</lastmod></url>
  <url><loc>https://www.tosteki-rostock.de/datenschutz.html</loc><lastmod>2026-12-21</lastmod></url>
</urlset>
```
`lastmod` beim Livegang auf das echte Datum setzen und bei jeder Preisänderung aktualisieren. `priority`/`changefreq` ignoriert Google, deshalb weggelassen.

**Demo auf Netlify (`*.netlify.app`) – darf NICHT in Google landen.** Grund: unbestätigte Preise und Zeiten, und sie würde mit der echten Domain konkurrieren. Für die Demo:
- im `<head>`: `<meta name="robots" content="noindex, nofollow">`
- zusätzlich die Netlify-Datei `_headers`:
  ```
  /*
    X-Robots-Tag: noindex, nofollow
  ```
- In der Demo **kein** `Disallow: /` in die robots.txt schreiben, sonst kann Google das `noindex` gar nicht lesen.
- Kein JSON-LD mit `url` auf die echte Domain in der Demo, oder die Demo ist ohnehin `noindex`. Beides ist in Ordnung, Hauptsache `noindex`.
- Beim Livegang: `noindex` und `_headers` entfernen. **Checkliste-Punkt für den Tester.**

---

### 7. Umstellung von tosteki-rostock.de (nichts kaputtmachen)

Die alte Seite ist indexiert (Startseite, `impressum.html`). Der Name im Suchergebnis lautet „To Steki Rostock“. Alles, was schon bei Google steht, soll ohne Fehlerseite weiterführen.

**Vorher (Tim, vor jedem DNS-Eingriff):**
1. **Zugang klären:** Wer hat Domain und Hosting (Registrar, Hoster, Zugangsdaten)? Steht schon in `brauche-vom-kunden.md`.
2. **E-Mail sichern:** `info@tosteki-rostock.de` läuft über die Domain. Vor jeder Änderung alle DNS-Einträge abfotografieren bzw. exportieren, besonders **MX, SPF (TXT), DKIM, DMARC, Autodiscover**. Für Netlify werden **nur** der A-Eintrag (Hauptdomain) und der CNAME für `www` geändert. **Nameserver nicht** zu Netlify umziehen, solange nicht alle Mail-Einträge 1:1 übernommen sind. Danach eine Testmail an und von `info@` schicken.
3. **Alle alten URLs sammeln:** Bekannt sind nur `/` und `/impressum.html`. Vermutlich gibt es mehr (z. B. eine eigene Speisekarten-Seite, `.html`-Endung). Quellen: Dateiliste beim Hoster, Google-Suche `site:tosteki-rostock.de`, ggf. Google Search Console. `[FEHLT]`: vollständige URL-Liste (aus der Cloud-Sitzung nicht abrufbar, Seite gesperrt).
4. **Alte Seite sichern** (Dateien herunterladen bzw. Screenshots), auch die alte Datenschutzerklärung und das Impressum als Vergleich.

**Beim Umzug:**
5. **Gleiche URLs behalten, wo möglich:** Impressum bleibt `/impressum.html`. Dann ist dafür gar keine Weiterleitung nötig.
6. **Jede andere alte URL per 301 umleiten** auf die passende Stelle. Netlify-Datei `_redirects` (Beispiel, echte Pfade erst nach Schritt 3 eintragen):
   ```
   # Alte Seiten von tosteki-rostock.de -> neue One-Page (301 = dauerhaft)
   /speisekarte.html   /#karte      301
   /kontakt.html       /#laden      301
   /index.html         /            301
   ```
   Die Pfade oben sind **Beispiele, nicht belegt**. Keine Weiterleitung auf gut Glück, und nicht alles pauschal auf die Startseite schicken, wenn es eine passende Stelle gibt. (Anker `#…` werden von Google ignoriert, für Besucher ist der Sprung aber praktisch.)
7. **Eine Adresse als Hauptadresse:** `http://` → `https://` und ohne `www` → mit `www` (oder umgekehrt, je nachdem, was die alte Seite nutzte). Netlify macht HTTPS automatisch (Let’s Encrypt). Die Hauptdomain in Netlify als „Primary domain“ setzen, dann leitet Netlify die andere Variante per 301 weiter.
8. **Netlify „Pretty URLs“:** Netlify kann `/impressum.html` auf `/impressum` umbiegen. Dann muss der `canonical`-Link auf die Endadresse zeigen und die Sitemap dieselbe Form nutzen. Einfachste Lösung: die Option aus lassen, dann bleibt `.html`.

**Danach:**
9. **Google Search Console** für die Domain einrichten (Tim mit Inhaber, Konto gehört dem Inhaber). Sitemap einreichen, Startseite zur Indexierung anfordern, 2–4 Wochen auf 404-Fehler achten.
10. **Google-Profil:** Website-Link auf `https://www.tosteki-rostock.de/` setzen (nicht auf Uber Eats).
11. Prüfen: Titel im Suchergebnis aktualisiert, `info@` funktioniert, alte Links landen auf der neuen Seite, keine 404.

---

### 8. Außerhalb der Seite (Maßnahmen für später)

**An `google-profil-manager`:**
- Profil suchen bzw. beanspruchen (Maps hier gesperrt, Zustand unbekannt). Hauptkategorie „Griechisches Restaurant“ oder „Imbiss“ prüfen (Google bietet beides). Zusatzkategorien z. B. „Gyros-Restaurant“, falls angeboten. Name **genau** wie auf dem Schild, **ohne** Keyword-Zusätze, sonst droht eine Sperre.
- Öffnungszeiten identisch mit Website und JSON-LD. Website-Link auf die eigene Domain. Menü-Link auf `/#karte`. Bestell-Links (Uber Eats/Wolt) in den dafür vorgesehenen Feldern.
- Fotos vom Kunden (Gyros, Laden, Terrasse) zuerst ins Profil, das bringt bei „in der Nähe“ am meisten.

**Einheitliche Firmendaten (NAP) – gefundene Fehler, die korrigiert werden sollten:**
| Verzeichnis | Problem (laut `01-recherche.md`) |
|---|---|
| speisekarte.de | zeigt „Geschlossen“, Menü Stand 09/2025 |
| Tripadvisor | fälschlich unter „Warnemünde“ einsortiert |
| Restaurant Guru | URL-Name „Bensel and Gretel“ passt nicht zum Betrieb |
| Yably, finde-offen, Cylex | abweichende Öffnungszeiten (10–22 Uhr, Mi 10:15) |
| Uber Eats / Wolt | Liefer-/Abholzeiten weichen ab (normal, aber im Profil klar trennen) |

Einheitliche Schreibweise überall: **To Steki – Griechisches Imbisslokal · Barnstorfer Weg 3 · 18057 Rostock · 0381 510 88 900 · www.tosteki-rostock.de**. Telefonnummer immer gleich schreiben. Änderungen kann der Inhaber meist selbst über „Eintrag ändern“ beantragen. Das ist eine Aufgabe für Tim mit Inhaber, Konten legt niemand ohne Tims Entscheidung an.

**Bewertungen (Google):**
- Aufsteller oder Aufkleber mit QR-Code zum Google-Bewertungslink am Tresen bzw. auf der Tüte.
- Nicht erlaubt: Bewertungen gegen Rabatt oder Gratis-Getränk („Review Gating“/Anreize, verstößt gegen Google-Richtlinien und UWG). Nur fragen.
- Auf Bewertungen antworten, auch auf die kritischen (Tzatziki, Portionen, Lieferung laut Portalen).

**Erwähnungen/Links:** Der Nordkurier-Artikel verlinkt vermutlich nicht auf die eigene Seite. Fragen kostet nichts, ist aber Sache des Inhabers. Sinnvoll sind lokale Seiten (z. B. KTV-Initiativen, Studentenportale), aber nur echte Einträge, keine gekauften Links.

**Pflege:** Bei jeder Preis- oder Zeitänderung zuerst die Website ändern (Array/Liste), dann Google-Profil und Plattformen. Die Website ist die Quelle, auf die alle verweisen.

---

### 9. Technik-Kurzcheck am Prototyp

| Punkt | Stand Prototyp | To-do |
|---|---|---|
| `lang="de"`, Viewport, `theme-color` | vorhanden (Viewport/theme-color geprüft) | `lang="de"` im `<html>` bestätigen |
| Title/Meta | vorhanden, Title mit „(Prototyp RETRO)“ | ersetzen gemäß Seiten-Plan |
| Canonical, OG, JSON-LD | fehlen | aus diesem Dokument einbauen |
| Speisekarte als HTML-Text | **nur per JS** | als statische Liste ins HTML (siehe oben) |
| Schriften lokal, GSAP lokal, kein CDN | ja | gut für Tempo und Datenschutz. Schriften mit `<link rel="preload">` für Bungee/Archivo |
| Bilder | noch keine | Regeln aus Abschnitt 5 |
| Impressum/Datenschutz | Links `#` | Unterseiten `/impressum.html`, `/datenschutz.html` |
| Barrierefreiheit (hilft auch SEO) | `aria-label`s, `prefers-reduced-motion`, Ohne-JS-Zustand | Tafel-Inhalt ohne JS ergänzen |

## Quellen
- `01-recherche.md` (alle Firmendaten, Preise, Zeiten, Award, Portale, Konkurrenz, NAP-Fehler)
- `03-design.md` und `material/prototyp-retro/index.html` (Abschnitte, Überschriften, Links, Script `KARTE`)
- Eigene Websuche 2026-12-21:
  - „Gyros Rostock“: Treffer u. a. freizeitmonster.de/blog/gyros-essen-rostock, speisekarte.de/restaurantsuche/Gyros_in_rostock, wolt.com (To Steki), reviewhero.io. Keine eigene To-Steki-Seite unter den Treffern. Wolt-Preise laut Suchauszug: Gyros Pita 9,00 €, Gyros Teller 1 14,40 €.
  - „griechischer Imbiss Rostock KTV“: Nordkurier-Artikel 4722835, Cylex, Wolt, speisekarte.de, Das Örtliche, prinz.de, golocal.
  - „griechisch essen Rostock Restaurant“: speisekarte.de (Hellas, Syrtaki, Sorbas, To Steki), golocal, werkenntdenbesten, Restaurant Guru (Der Grieche, Syrtaki), Cylex. Weitere Namen: Mykonos, Samos, Philoxenia, Athos.
  - „tosteki-rostock.de“: kein Treffer im Suchdienst (anders als in der Recherche, Suchdienst unterschiedlich).
- Google-Richtlinien (aus Fachwissen, nicht live abgerufen, Netz eingeschränkt): Review-Snippets / self-serving reviews für LocalBusiness (Google Search Central, 2019), Strukturierte Daten „LocalBusiness/Restaurant“, Richtlinien für Unternehmensprofile (Name ohne Keywords).
- **Netz:** tosteki-rostock.de ist in dieser Cloud-Sitzung gesperrt (Proxy 403). Die alte Seite (URLs, Domainvariante, Datenschutz) konnte ich deshalb nicht prüfen.

## Unsicher / Platzhalter
- **Suchvolumen:** alles Schätzung, kein Keyword-Tool. Nach dem Livegang in der Search Console nachsehen, welche Suchen wirklich kommen, und die Begriffe nachschärfen.
- **Öffnungszeiten** im JSON-LD: laut alter Website, nicht bestätigt (fünf Quellen widersprechen sich, Wolt laut neuer Suche Mo–Sa 11–21:30, So 11:30–21:30).
- **Preise:** Uber Eats und Wolt zeigen inzwischen unterschiedliche Preise (Gyros Pita 9,90 € vs. 9,00 €, Teller 1 15,00 € vs. 14,40 €). Deshalb keine Preise im JSON-LD.
- **Domainvariante** (www oder ohne) und **vollständige Liste alter URLs**: `[FEHLT]`.
- **Telefonische Vorbestellung:** nicht bestätigt. Davon hängen Meta-Beschreibung und H2-Unterzeile „Abholen“ ab.
- **Google-Profil:** Existenz und Zustand unbekannt (Maps gesperrt).
- `og:image`: `[FEHLT]`, Interimslösung beschrieben.
- Elaya Hotels nennt To Steki laut Suchauszug „Rostocks erste Gyros-Imbissbude“. **Nicht belegt, nicht verwenden**, höchstens den Inhaber fragen.

## Für Kollegen
- **Webentwickler:** JSON-LD (Abschnitt 3), Head-Tags (Abschnitt 4), robots/sitemap (Abschnitt 6) einbauen. **Die Speisekarte muss als HTML-Text im Markup stehen**, das Script soll daraus die Steckbuchstaben bauen, nicht umgekehrt. H1 auf „… im Herzen der KTV von Rostock.“ ergänzen. Footer-Links auf `/impressum.html` und `/datenschutz.html`. Die **Demo auf Netlify mit `noindex`** (Meta-Tag + `_headers`) ausliefern.
- **Texter:** Die H2-Vorschläge in Abschnitt 2 sind Angebote, der Ton hat Vorrang. Wichtig ist nur, dass „Gyros“, „Rostock“/„KTV“ und „zum Mitnehmen“ irgendwo sichtbar im Text stehen. Bitte nichts über die Wolt-Preise schreiben, solange unklar ist, welche gelten.
- **Tester:** Vor dem Livegang prüfen, dass `noindex` raus ist, der Canonical stimmt, das JSON-LD im Rich Results Test grün ist, `info@` nach der DNS-Änderung noch Mails empfängt und alle alten URLs per 301 weiterleiten.
- **google-profil-manager:** siehe Abschnitt 8. Daten **identisch** zu Website und JSON-LD halten.
- **Vertrieb/Chef:** Gutes Pitch-Argument mit Beleg: Bei „Gyros Rostock“ tauchen laut Suche nur Portale und die Wolt-Seite auf, nicht To Steki selbst. Und speisekarte.de zeigt den City Winner als „Geschlossen“. Achtung: Der Award ist eine Plattform-Auszeichnung, deshalb immer „Uber Eats Awards 2026: City Winner Rostock“ schreiben, nie „bestes Restaurant Rostocks“ als eigene Aussage.
- **Widerspruch zur Recherche (zur Info):** Laut neuer Websuche zeigt Wolt Gyros Pita 9,00 € und Teller 1 14,40 €, die Recherche nennt 9,90 € und 15,00 € (Uber Eats). Die Tafel im Prototyp nutzt die Uber-Eats-Preise. Das ist kein Fehler, unterstreicht aber, dass vor dem Pitch die Ladenpreise vom Inhaber kommen müssen.
