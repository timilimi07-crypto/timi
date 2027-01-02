# 19 – Typografie und Texte für den Launch

Stand: 02.01.2027. Geprüft wurde in der Vorschau von GOLD (`?preview_theme_id=213761950026`) und in ROT über `theme_screenshot`. **Nichts wurde veröffentlicht.** Produktdaten sind unverändert. Hero, 3D-Modul und Marken-Abschnitt wurden nicht angefasst.

## Ergebnis

### Kurzfassung
- **Überall nur noch die zwei Markenschriften.** Righteous wird für Titel, Buttons und Labels genutzt, Barlow für den Text. Vorher standen an zwei Stellen andere Schriften:
  - „Mein Konto“ in der Kopfzeile lief in einer Systemschrift (Arial bzw. Liberation Sans), an 14 Stellen.
  - Die Passwortseite „Bald geht es los“ war komplett in Inter, der Horizon-Standardschrift.
- **Eine Typo-Skala für den ganzen Shop**, zentral in `snippets/ed24-design-fixes.liquid` (Block „ED24 Typo-Skala“). Sie wächst fließend mit der Bildschirmbreite (clamp). Die Abschnitte bekommen dadurch keine neue Struktur.
- **Fließtext größer:** vorher 14 px auf allen Geräten, jetzt 15 px auf dem Handy und 16 px am Desktop. Barlow ist schmal, 14 px war auf dem Handy zu klein.
- **Kleingedrucktes mindestens 12 px.** Der Grundpreis (€/kg) war nur 10,2 px groß, an 44 Stellen je Bildschirmbreite. Er ist jetzt 12 px. Die Kopfzeile der Nährwerttabelle auf dem Handy ging von 10,5 auf 12 px, die Markennamen bei „Aktuelle Angebote“ von 11 auf 12 px.
- **Buttons einheitlich.** Vorher gab es zwei Stile: Die Horizon-Buttons („In den Warenkorb legen“, „Weiter einkaufen“, „Mehr laden“, „Jetzt zum Checkout“) waren Barlow 14 px in normaler Schreibweise, die ED24-Buttons Righteous in Großbuchstaben. Jetzt sind alle Righteous in Großbuchstaben mit leichtem Sperrsatz.
- **Seitentitel einheitlich.** Vorher war „Datenschutzerklärung“ 48–56 px groß und in Großbuchstaben, „Produkte“, „Rezepte“ und „Impressum“ dagegen 36–48 px in normaler Schreibweise. Jetzt haben alle Seitentitel dieselbe Größe (34–52 px) und stehen in Großbuchstaben, wie die Markenabschnitte.
- **Keine künstlich fetten Buchstaben mehr.** Righteous hat nur einen Schnitt. Wo „fett“ verlangt war, etwa bei „24“ in SHOP24 und im Hero, bei „steller“ in HERSTELLER oder bei „Käuferschutz“ im Footer, hat der Browser die Buchstaben verschmiert verdickt. Das ist jetzt abgeschaltet (`font-synthesis-weight: none`). Die Umriss-Schrift sieht dadurch sauberer aus. Die Breite bleibt gleich, es springt nichts.
- **Ruhige Umbrüche.** Überschriften werden gleichmäßig auf die Zeilen verteilt (`text-wrap: balance`), Fließtext bekommt keine einzelnen Wörter in der letzten Zeile (`pretty`). Das gilt nur für Fließtext-Bereiche, nicht für Hero und Kurzzeilen (Grund siehe unten). Die Textglättung ist für den dunklen Hintergrund eingestellt (`antialiased`), und auf dem iPhone vergrößert sich Text im Querformat nicht mehr von selbst.
- **Englische Reste entfernt:**
  - Passwortseite: „Sign up for our newsletter to be the first to know when we launch.“ heißt jetzt „Melde dich für unseren Newsletter an – dann erfährst du als Erstes, wann es losgeht.“
  - Das Sale-Abzeichen heißt jetzt „Angebot“.
  - Der kaputte Satz im Passwortseiten-Footer „Dieser Shop wird unterstützt werden von Shopify“ heißt jetzt „Dieser Shop läuft mit Shopify“.
- **Du/Sie:** Der Shop duzt durchgehend, auch in Theme-Texten, Datenschutz, Newsletter und 404. Das „Sie“ kommt nur in Inhaltstexten vor („Sie wissen, was sie vertreiben“, „erfahrt Ihr“ als Plural). Theme-Texte waren schon einheitlich, deshalb musste nichts umgestellt werden.
- **„Eiweißdealer“ mit ß:** kommt nirgends vor.
- **Kontrast-Fehler behoben (WCAG AA):**
  - „Anrufen“ in der Laden-Karte auf der Startseite war unsichtbar, dunkle Schrift auf dunklem Grund (Kontrast 1,0). Die Schrift ist jetzt hell.
  - Die Schrift-Fixes vom Dezember haben das Label „Google-Bewertungen“ und die Kapitel-Labels im Produkt-Showcase hellgold auf hellem Grund eingefärbt (1,45). Die Ausnahme dafür ist jetzt eingebaut.
  - Gold auf hellem Grund ist etwas dunkler, auf 3,5–4,7 statt 1,8–3,3. Das betrifft „EIN LADEN.“ (nur GOLD), „Wo kommt dein Eiweiß her?“ (nur GOLD, ROT hatte schon ein dunkleres Rot) und die Showcase-Texte auf hellem Grund, wenn kein 3D läuft.
  - Das Grau „02 · 5 Produkte“ bei „Was ist dein Ziel?“ ist eine Spur heller (4,4 → 4,9).
- **„In den Warenkorb“ statt „In den Warenkorb legen“.** Nur mit dem kürzeren Text passt der Button in Großbuchstaben auf dem Handy neben das Mengenfeld, in einer Zeile wie vorher.

### Inventar-Befund (vorher → nachher, GOLD, 14 Seitentypen × 390/768/1440)
Gemessen per Playwright `getComputedStyle` und der tatsächlich gerenderten Schrift (CDP `getPlatformFontsForNode`).

| Prüfpunkt | vorher | nachher |
|---|---|---|
| Fremdschrift (Arial/Liberation, Inter) | 14 Stellen + Passwortseite komplett Inter | 0 |
| Text unter 12 px oder Fließtext unter 14 px (Handy 390) | 59 | 3 (12–13 px Hinweise, zulässig) |
| Englische Theme-Texte („Sale“, „Sign up …“) | 6 + Passwortseite | 0 |
| Kontrast unter AA (Rohliste, inkl. Fehlalarme bei Bildern/Verläufen) | 84 | 41 vor den Kontrast-Fixes, danach die echten Fälle oben behoben |
| Fließtext | 14 px (alle Breiten) | 15 px (390), 16 px (1440) |
| Seitentitel | 36/48 px gemischt, teils groß, teils klein geschrieben | 34–52 px, immer Großbuchstaben |
| Querscrollleiste | 0 | 0 |
| Abgeschnittene Texte (Überlauf) | 0 | 0 |
| JS-Fehler aus dem Theme | 0 | 0 (nur Shopify-Vorschauleiste/Telemetrie, gesperrt in der Testumgebung) |

Seiten: Start, `/pages/shop`, `/collections/all`, Produkt `weider-protein-80` (inkl. Nährwerte), `/cart`, Suche „whey“, Hersteller, Athleten, Rezepte, Über uns, Kontakt, Impressum, Datenschutz, 404. Die Passwortseite ist zusätzlich als Screenshot erfasst.

### Typo-Skala (Rollen)

| Rolle | Schrift | Größe (Handy → Desktop) | Zeilenhöhe | Sonstiges |
|---|---|---|---|---|
| Display (Hero, SHOP24, HERSTELLER, Showcase) | Righteous 400 | bleibt wie gestaltet | bleibt | Großbuchstaben, nicht angefasst |
| Seitentitel H1/H2 (Horizon: Kollektion, Blog, Suche, Rechtsseiten, Cart-Drawer) | Righteous 400 | 34 → 52 px (`clamp(2.125rem,1.6rem+2.2vw,3.25rem)`) | 1,04 | Großbuchstaben, +0,01 em |
| Produkttitel, Zwischentitel H3 | Righteous 400 | 26 → 36 px | 1,12 | normale Schreibweise (Produktnamen wie „Protein 80+“) |
| Kleine Titel H4 („Dein Warenkorb ist leer“, Empfehlungen) | Righteous 400 | 21 → 24 px | 1,15 | normal |
| H5 / H6 | Barlow 600 | 15 / 13 px | – | – |
| Fließtext | Barlow 400/500 | 15 → 16 px | 1,6 | `pretty` in Fließtext-Bereichen |
| Buttons (alle) | Righteous 400 | 15 px (Warenkorb-Button 14 px) | 1,2 | Großbuchstaben, +0,05 em |
| Preis Karte / Produktseite | Barlow 600/700 | 15 px / 22 px | – | schon im Dezember festgelegt, unverändert |
| Grundpreis, Steuerhinweis | Barlow 500 / 400 | 12 px / 13 px | – | – |
| Labels, Eyebrows (ED24) | Righteous 400 | 12–13 px | – | Großbuchstaben, +0,12–0,16 em, unverändert |
| Nährwerttabelle | Barlow 13–14 px, Kopf Righteous 12 px | – | 1,35 | nur die Kopfgröße auf dem Handy geändert |

**Schriftladen:** Es werden keine neuen Schriften geladen. Alle Dateien sind weiter lokal bei Shopify, `font-display: swap`. Die Ersatzschriften mit `size-adjust` (`ED24 Righteous Ersatz`, `ED24 Barlow Ersatz`) stehen in allen neuen Variablen. Die Passwortseite lädt jetzt Righteous/Barlow statt Inter, also kein zusätzliches Gewicht.

### Änderungen (Dateien)
Alle in GOLD und ROT gleich, außer den zwei Gold-Farbregeln. In ROT fehlen sie absichtlich, weil das Rot dort den Kontrast schon erfüllt.

| Datei | Änderung |
|---|---|
| `snippets/ed24-design-fixes.liquid` | Block „ED24 Typo-Skala 01/2027“ angehängt: Variablen für Größen, Zeilenhöhen und Schreibweise, Buttons, Grundpreis, Mindestgrößen, Umbruch-Regeln, Kontrast-Fixes, Passwortseiten-Schriften. Die Eyebrow-Regel vom Dezember nimmt jetzt `.ed24-chap__eye` und `.ed24-grv__eye` aus. |
| `layout/password.liquid` | `render 'fonts'` (Inter) ersetzt durch `render 'ed24-fonts'` + `render 'ed24-design-fixes'`. |
| `templates/password.json` | Newsletter-Text auf Deutsch, Logo 24 → 40 px hoch. |
| `locales/de.json` | `add_to_cart`: „In den Warenkorb“ · `product_badge_sale`: „Angebot“ · `powered_by`: „Dieser Shop läuft mit“. |

### Commits
- **GOLD 213761950026:**
  - `82708bfd` Typo-Skala, Locale, Passwortlayout
  - `e2f81ec2` Passwort-Template
  - `635e5517` Warenkorb-Button und Passwort-Titel
  - `dc23ea4c` Seitentitel in Großbuchstaben
  - `aeb5138d` Kontrast-Fixes
  - `d6525d33` Umbruch-Regel eingegrenzt
- **ROT 213546697034 (live):** `80f6643b` und `dcc0beb2`, nur committet und **nicht veröffentlicht**.
  - Die wartenden Hero-, Marken- und Fonts-Commits der Kollegen sind unverändert dabei.
  - Zur Veröffentlichung warten jetzt 9 Dateien: `ed24-hero3d.js`, `ed24-hero.liquid`, `ed24-marken.liquid`, `ed24-fonts.liquid`, `index.json`, `password.liquid`, `de.json`, `ed24-design-fixes.liquid` und `password.json`.

### Messwerte Speed (GOLD)
Die Messung lief mit Playwright-Chromium, ohne Cache. Handy 390 mit 4× CPU-Drosselung und ca. 6,4 Mbit/150 ms, Desktop 1440 ohne Drosselung. Pro Seite 2 Läufe.

| Seite | Handy LCP vorher → nachher | Handy CLS | Desktop LCP vorher → nachher | Desktop CLS |
|---|---|---|---|---|
| Start | 1,41–1,46 s → 1,10–1,13 s | 0 → 0 | 0,78–0,84 s → 0,76–0,77 s | 0,003 → 0,003 |
| Produkt (Weider) | 1,17–1,43 s → 1,39–1,50 s | 0 → 0 | 0,82 s → 0,85–0,96 s | 0,005 → 0,005 |
| Shop-Übersicht | 3,69–4,38 s → 3,72–3,97 s | 0 → 0 | 0,62–0,88 s → 0,88–0,99 s | 0,001 → 0,001 |

Keine Verschlechterung: Die Unterschiede liegen in der normalen Streuung zwischen zwei Läufen. Der Layout-Sprung (CLS) ist unverändert. Das LCP-Element ist gleich geblieben: Hero-Schriftzug, Produktfoto, SHOP24-Titel.

### Klicktest nachher (GOLD, 390 und 1440)
- Menü öffnet: ok.
- Produkt „In den Warenkorb“: 226 × 52 px auf dem Handy, in einer Zeile neben der Menge. Legt in den Warenkorb, der Drawer öffnet: ok.
- Nährwerte aufklappen: ok.
- Keine Querscrollleiste (scrollWidth = 390/1440), keine JS-Fehler. Der Warenkorb wurde danach wieder geleert.
- Screenshot: `screenshots/typo-nachher-klicktest-390.jpg`.

### Screenshots
`screenshots/typo-vorher-{390,1440}-<seite>.jpg` und `typo-nachher-…`: 14 Seitentypen plus Passwortseite, 390 und 1440, JPEG, Desktop auf 960 px verkleinert, lange Seiten bei 5000 px abgeschnitten. Die Vorher-Bilder sind aus GOLD vor der Änderung. Die Nachher-Bilder sind nach dem ersten Typo-Commit entstanden, die Kontrast-Fixes sind darauf noch nicht zu sehen. ROT wurde nachher per `theme_screenshot` geprüft (Produktseite 390, Passwortseite 1440): gleiche Skala in Rot, ok.

## Quellen
- Eigene Messungen (Playwright/Chromium, CDP) in der GOLD-Vorschau. Rohdaten liegen im Scratchpad (`t19/out/inv-gold-vorher.json`, `inv-gold-nachher.json`, `vitals-*.json`), flüchtig und nicht im Repo.
- Theme-Dateien GOLD/ROT über `theme_bash` gelesen.
- Vorgaben: `14-shop-speed-audit.md` (Ersatzschriften mitnehmen), `17-hero-realistisch.md` (Hero und Marken nicht anfassen).

## Unsicher / Platzhalter
- **„Jetzt zum Checkout“** (zweiter Button auf der Produktseite) und „Weitere Bezahlmöglichkeiten“ sind Texte von Shopify. Das Theme kann sie nicht ändern. Die Schrift ist jetzt angepasst.
- **Cookie-Banner** (weiß, Shopify-Standard) ist nicht im Theme, siehe `14-shop-speed-audit.md` Punkt 2. Die Schrift dort bleibt die von Shopify.
- **„Eintragen“ auf der Passwortseite** bleibt in normaler Schreibweise. Der Newsletter-Block setzt seine eigene Schreibweise mit höherer Priorität. Optisch passt es, die Schrift ist Righteous.
- **Showcase ohne 3D (heller Grund):** Die Kontrastwerte gelten für den Fall ohne WebGL. Mit 3D ist der Hintergrund dunkel und die Schrift hell, daran hat sich nichts geändert.
- **Der Kontrast-Check misst automatisch** über die Hintergrundfarbe der Eltern-Elemente. Texte über Fotos und Verläufen wurden per Screenshot geprüft, nicht rechnerisch.
- Im Handy-Menü steht beim Punkt „Angebote“ das Abzeichen „SALE“ (ED24-Menü, Englisch, aber im Handel üblich). Ich habe es gelassen. Falls Tim es deutsch will: „%“ oder „Angebot“.
- Die Dezember-Regel „Hauptmenü oben Barlow 700 15 px“ bleibt. Das Menü steht damit bewusst in Barlow, nicht in Righteous.

## Für Kollegen
- **Neue Abschnitte:** Bitte `var(--ed24-font-display)` und `var(--ed24-font-text)` nutzen statt `'Righteous',sans-serif`. Dort ist die Ersatzschrift gegen Layout-Sprung schon enthalten.
  - Größen bitte aus der Skala oben nehmen: Fließtext `var(--font-paragraph--size)`, Titel `var(--font-h2--size)` usw.
  - Kein `font-weight: 700` auf Righteous setzen, die Schrift hat nur einen Schnitt.
- **Eyebrow-Regel in `ed24-design-fixes`:** Sie färbt alle `p.ed24-…__eye` mit `!important` hell ein. Für ein Label auf hellem Grund bitte in der `:not(...)`-Liste ergänzen.
- **Buttons:** Jeder Horizon-Button (`.button`) ist jetzt Righteous in Großbuchstaben. Lange Button-Texte (über ca. 18 Zeichen) werden auf dem Handy eng.
- **Tester:** Bitte auf einem echten iPhone kurz prüfen, ob die Umriss-Schrift bei SHOP24 und HERSTELLER ohne künstliches Fett gut aussieht. In Chromium sieht sie sauberer aus als vorher.
