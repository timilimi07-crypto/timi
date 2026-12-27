# 12 – Testseiten der drei Wettbewerbs-Prototypen im Gold-Theme

Stand: 27.12.2026 · shopify-spezialist

## Ergebnis

Die drei Prototypen liegen als eigene Testseiten im **Gold-Theme** (unveröffentlicht, ID 213761950026). Das rote Live-Theme ist unverändert. Das Gold-Theme ist nicht veröffentlicht, die Seiten sind nur committet.

### Vorschau-Links (auf dem iPhone in Safari öffnen)

| Prototyp | Link |
|---|---|
| Echtes 3D, schlank (WebGL-Hero) | https://1m2xbk-0k.myshopify.com/?view=test-3d&preview_theme_id=213761950026 |
| Fake-3D „Drehteller“ (ohne WebGL) | https://1m2xbk-0k.myshopify.com/?view=test-fake3d&preview_theme_id=213761950026 |
| Scroll-Kino (ganze Startseite) | https://1m2xbk-0k.myshopify.com/?view=test-kino&preview_theme_id=213761950026 |

Vorher einmal das Shop-Passwort eingeben (der Shop ist noch passwortgeschützt). Danach merkt sich Safari die Gold-Vorschau. Um wieder den normalen Shop zu sehen: `https://1m2xbk-0k.myshopify.com/?preview_theme_id=` aufrufen oder ein privates Fenster nehmen.

### Was Tim auf dem iPhone testen soll

Für alle drei:
- Seite lädt zügig, kein weißer Blitz, Schriften (Righteous/Barlow) erscheinen.
- Scrollen mit dem Daumen schnell rauf und runter: ruckelt es, bleibt etwas hängen?
- Einmal im WLAN und einmal im Mobilfunk testen.
- iPhone-Modell und iOS-Version notieren (Einstellungen → Allgemein → Info). Wichtig fürs Scroll-Kino, siehe unten.

**test-3d (Echtes 3D):**
- Nach ca. 1–2 s fangen die Dosen oben an, sich leicht zu drehen und zu schweben.
- Waagerecht über den Hero wischen: Die Dosen drehen mit und schwingen nach („Wischen = drehen“ blendet kurz ein).
- Beim Runterscrollen gleiten die Dosen weg (Parallaxe).
- Akku/Hitze: 1 Minute auf dem Hero liegen lassen. Wird das Handy warm?

**test-fake3d (Drehteller):**
- Die große Dose dreht sich alle ca. 4 s zum nächsten Classic-Produkt (Whey → Creatin → EAA → Glutamin), Name und Punkte darunter wechseln mit.
- Auf der Bühne nach links/rechts wischen: dreht zum nächsten/vorigen Produkt. Senkrecht scrollen muss trotzdem normal gehen.
- Auf die Punkte tippen: springt zum Produkt.
- Weiter unten (Creatin, Glutamin): Die Dosen drehen sich beim Erscheinen ins Bild.
- Auf feine Streifen/Spalten an den Dosenkanten achten.

**test-kino (Scroll-Kino):**
- Roter Fortschrittsbalken ganz oben wächst beim Scrollen.
- Showcase: Jede Dose steigt beim Scrollen auf, die große Umriss-Nummer läuft gegen, Lichtschein in der Produktfarbe.
- **Wow-Moment „Seit 2007 in Rostock → Seit 2016 auf der Bühne“:** Die Bühne bleibt stehen, die Dose fährt von unten rechts rein, dann gehen Scheinwerfer an. Läuft das flüssig und bleibt der Text lesbar?
- Angebote, Athleten, Bewertungen: seitlich wischen, Karte rastet ein, die mittlere ist größer.
- Marken: drei Laufbänder in Gegenrichtung.
- Auf iOS unter 26 gibt es absichtlich die einfache Variante (Einblenden statt Kino, keine stehende Bühne). Das ist kein Fehler, aber bitte die iOS-Version mitteilen.

## Technik (kurz)

- Alternative Templates mit `{% layout none %}`, nur über `?view=…` erreichbar, keine neue Shopify-Seite:
  - `templates/index.test-3d.liquid`
  - `templates/index.test-fake3d.liquid`
  - `templates/index.test-kino.liquid`
- Neues Asset: `assets/ed24-test-hero3d.js` (WebGL-Modul des 3D-Prototyps, per `asset_url` geladen).
- Bilder kommen direkt vom Shop-CDN (dieselben Dateien wie auf der Live-Startseite: `ed24-classic-*.png`, `ed24-float-*.png`, Produktbilder, Athletenbilder aus dem Blog, Team-Fotos). Schriften über `file_url` aus den Shop-Dateien (`ed24-righteous-400.woff2`, `ed24-barlow-*.woff2`). Deshalb mussten keine Bild- oder Schriftdateien hochgeladen werden.
- Alle drei Seiten haben `noindex,nofollow`.
- Keine bestehende ED24-Datei im Gold-Theme geändert (Commits: d85b2c0, 2b3fb51; gespeichert wurden nur die 4 neuen Dateien).

## Prüfung (Playwright, Chromium, iPhone-13-Emulation und Desktop 1440)

| Seite | Lädt | JS-Fehler | Animation |
|---|---|---|---|
| test-3d | ja (200) | keine | WebGL-Zustand `live`, ca. 220 Bilder in 4 s gerendert, mobil und Desktop |
| test-fake3d | ja (200) | keine | Hauptdose im 3D-Modus, Autoplay hat gedreht (`rotateY(-180deg)`), 25 CSS-Animationen laufen |
| test-kino | ja (200) | keine | scroll-gekoppelte Animationen laufen mit dem Scroll (Fortschrittsbalken, Dose, Nummer, Zeilen-Reveal); Story-Bühne zeigt „Seit 2016 auf der Bühne“ mit Scheinwerfern |

Alle Bilder laden. Einzige Ausnahme in der Messung: das letzte Angebotsbild (Kniebandagen) liegt rechts außerhalb der Wisch-Leiste und lädt erst beim Hinwischen (lazy). Die Datei selbst ist da (HTTP 200).

Screenshots:
- `screenshots/testseite-3d-390.png`, `screenshots/testseite-3d-1440.png`
- `screenshots/testseite-fake3d-390.png`, `screenshots/testseite-fake3d-1440.png`
- `screenshots/testseite-kino-390.png`, `screenshots/testseite-kino-1440.png`
- `screenshots/testseite-kino-390-story.png` (Wow-Moment mitten im Scroll)

## Quellen
- Prototypen: `prototypen/wettbewerb-3d-schlank/`, `prototypen/wettbewerb-fake-3d/`, `prototypen/wettbewerb-scroll-kino/`
- Design-Dokus: `03-design-3d-schlank.md`, `03-design-fake-3d.md`, `03-design-scroll-kino.md`
- Bild-Adressen: aus der Live-Startseite (Rot) per Alt-Text zugeordnet

## Unsicher / Platzhalter
- **Geprüft nur in Chromium**, nicht in echtem Safari/WebKit. Ob WebGL2 (test-3d) und die CSS-Scroll-Animationen (test-kino) auf Tims iPhone genauso laufen, zeigt erst der Gerätetest.
- Die WebGL-Messung lief mit Software-Grafik (SwiftShader). Bildraten sind deshalb nicht aussagekräftig.
- Die Fehlerprüfung ignoriert Shopify-Tracking-Aufrufe (shop.app, monorail, otlp), die in der Cloud-Sitzung vom Netz gesperrt sind. Die kommen von Shopify, nicht von den Prototypen.
- Bilder im Scroll-Kino kommen jetzt als Shopify-CDN-Bilder (`?width=…`, Shopify liefert automatisch WebP) statt der lokal verkleinerten WebP-Dateien. Größe und Schärfe können leicht abweichen.
- Live-Öffnungsstatus im Scroll-Kino kennt keine Feiertage `[FEHLT: Feiertags-/Sonderöffnungszeiten]` (schon in `03-design-scroll-kino.md` vermerkt).
- Alle Buttons und Links in den Prototypen führen auf `#` (Attrappe), außer Telefon, Mail und Route.

## Für Kollegen
- Aufräumen nach dem Wettbewerb: Die 3 Templates und `assets/ed24-test-hero3d.js` im Gold-Theme löschen, bevor Gold live geht. Sie stören nicht, sind aber Ballast.
- Abweichung vom Auftrag: Bilder und Schriften wurden **nicht** als `ed24-test-…`-Assets hochgeladen. Sie liegen schon in den Shop-Dateien bzw. auf dem CDN, und `theme_bash` kann Binärdateien nur als Base64 im Skripttext übertragen (rund 1,4 MB, nicht machbar). Ergebnis ist dasselbe, nur ohne doppelte Dateien.
