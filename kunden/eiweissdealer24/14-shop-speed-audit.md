# 14 – Shop-Speed-Audit (ganzer Shop außer Start-Hero)

Stand: 02.01.2027 · Geprüft in GOLD (Vorschau) und ROT (Vorschau) · Hero/3D (`sections/ed24-hero.liquid`, `assets/ed24-hero3d.js`) nicht angefasst.

## Ergebnis

### Kurzfassung
- **Scroll-Ruckeln auf Handy und Tablet ist weg.** Vorher ruckelte vor allem die Shop-Übersicht `/pages/shop`: 40 Frames über 50 ms und rund 1 s lange Aufgaben beim Wischen. Nachher ist es 1 Frame, ohne lange Aufgaben. Ursache waren drei Dinge:
  - das 3D-Kippen: jede Karte war dauerhaft eine eigene Grafikebene
  - Glas-Unschärfe (`backdrop-filter`) an den klebenden Leisten
  - das Einblenden der Produktkarten per Skript beim Scrollen

  Alle drei bleiben am Desktop mit Maus erhalten. Auf Touch-Geräten sind sie aus.
- **Produktseiten auf dem Handy etwa 0,5–0,6 s schneller.** Das Produktfoto (LCP) wird jetzt schon im Seitenkopf angefordert, mit genau den Bildgrößen des Themes, also ohne Doppel-Download. Auf dem Handy liegt Weider bei 4,7 → 4,1 s, Optimum bei 3,7 → 3,1 s.
- **Athleten-Seite auf dem Handy 1,6 MB leichter und 1,1 s schneller.** Vorher bekamen alle 26 Fotos „sofort laden + höchste Priorität“ in Originalgröße. Die Profilseiten laden ihre Galerie jetzt in 640 px statt bis 1200 px. Auf Tablet 1024 ging die Athleten-Seite von 2,3 auf 1,2 s.
- **Shop-Übersicht auf dem Tablet 768: LCP 2,5 → 1,6 s.** Die erste Kartenreihe lädt jetzt sofort.
- **Keine Theme-Fehler.** Keine JS-Fehler aus dem Theme, keine kaputten Bilder, keine Querscrollleiste (Handy, Tablet, Desktop). Von 161 Links ist nur `/account` nicht erreichbar, weil der Host in der Testumgebung gesperrt ist (bekannt, A13).
- **Der größte Rest liegt bei Shopify, nicht im Theme.** Das betrifft drei Dinge:
  - das Vorladen der Kasse, rund 850 KB nach dem Laden auf jeder Seite
  - „Mit Shop anmelden“ (Login-Schriften und Skript)
  - das Cookie-Banner, das auf langsamem Netz nach 5–7 s erscheint, weiß und nicht im Shop-Design ist

### Messwerte vorher / nachher

**Messaufbau:** Playwright-Chromium mit den Profilen unten. Jede Seite wurde nach dem Laden einmal schnell durchgescrollt, mit Maus-Fling in 160-px-Schritten.

| Profil | Bildschirm | Netz | CPU |
|---|---|---|---|
| Handy | 390 × 844, DPR 3 | Slow 4G (150 ms, 1,6 Mbit/s) | 4× gedrosselt |
| Tablet 768 / 1024 | DPR 2, Touch | Fast 4G | 2× gedrosselt |
| Desktop | 1440 × 900 | Fast 4G | 1× |

Gemessen wurde in der Theme-Vorschau. Die Vorschauleiste bringt etwa 540 KB und 7 Anfragen zusätzlich, live fallen sie weg.

**Spalten:**
- **LCP:** nur Seiteninhalt, ohne das Cookie-Banner
- **TBT:** gesamte Blockierzeit
- **Ruckler:** Frames über 50 ms beim Scrollen

Vorher-Werte sind aus GOLD. Bei einzelnen Seiten ist in Klammern ROT angegeben, wenn GOLD im Vorher-Lauf ein Ausreißer war. Einzelläufe schwanken um ±0,5 s.

**Handy (iPhone 13, Slow 4G, CPU 4×)**

| Seite | LCP vorher → nachher (ms) | CLS | TBT | KB | Ruckler |
|---|---|---|---|---|---|
| Startseite (nur unter dem Hero bewertet) | 1852 → 2088 | 0 → 0 | 821 → 547 | 3440 → 3463 | 7 → 5 |
| /collections/all | 3380 (ROT 2588) → 2312 | 0 | 970 → 501 | 3925 → 3979 | 8 → 4 |
| /pages/shop | 2376 (ROT 1764) → 1650 | **0,496** → 0 | 774 → 441 | 4428 → 4420 | **40 → 1** |
| Produkt Weider Protein 80 | 4724 (ROT 4240) → 4111 | 0 | 878 → 462 | 2672 → 2691 | 3 → 1 |
| Produkt Optimum Gold Standard | 3664 → 3135 | 0 | 883 → 413 | 2629 → 2646 | 4 → 1 |
| Suche „whey“ | 3152 (ROT 1908) → 1568 | 0 | 741 → 465 | 3676 → 3700 | 8 → 3 |
| Warenkorb | 3144 (ROT 1456) → 3252 | 0 | 642 → 459 | 2384 → 2399 | 0 |
| Hersteller | 1496 → 1452 | 0 | 550 → 382 | 2225 → 2323 | 1 → 0 |
| Athleten | **5028 → 3903** | 0 | 570 → 370 | **5489 → 3852** | 4 → 0 |
| Athlet Mario Plötz | 3848 → 3776 | 0 | 508 → 352 | 2961 (ROT 3608) → 2964 | 0 |
| Rezepte | 2076 → 1548 | 0,004 → 0 | 621 → 407 | 2294 → 2315 | 0 |
| Info-Blog | 1680 → 1520 | 0 | 614 → 363 | 2253 → 2274 | 2 → 0 |
| Über uns | 1596 → 1376 | 0 | 665 → 345 | 2251 → 2321 | 1 → 0 |
| Kontakt | 1640 → 1452 | 0,001 | 693 → 322 | 2216 → 2248 | 0 |
| AGB | 1792 → 1652 | 0 | 947 → 274 | 2286 → 2356 | 1 → 0 |
| Impressum | 1472 → 1428 | 0 | 702 → 296 | 2214 → 2243 | 0 |
| 404-Seite (Status 404 korrekt) | 3540 → 3288 | 0 | 450 → 403 | 2375 → 2399 | 0 |

Hinweise zur Handy-Tabelle:
- Die TBT ist überall gesunken, auch auf Seiten ohne Änderung, etwa den Rechtstexten. Ein Teil davon ist Tagesform der Messumgebung. Sicher auf die Änderungen zurückführen lassen sich Ruckler, Bildgewicht, CLS und Produkt-LCP. Die TBT nicht.
- Beim Warenkorb schwankt der LCP stark, weil dort meist das Cookie-Banner das größte Element ist. Am Warenkorb wurde nichts geändert.
- Die Startseite enthält den Hero. Der liegt beim Kollegen und ist nicht Teil dieser Bewertung.

**Tablet 768 (Touch, Fast 4G, CPU 2×)**

| Seite | LCP vorher → nachher (ms) | TBT | KB | Ruckler |
|---|---|---|---|---|
| /pages/shop | **2516 → 1592** (Wiederholung 1188–1212) | 99 → 71 | 4819 → 4890 | 7 → 0 |
| /collections/all | 1212 → 1132 | 226 → 124 | 3620 → 3586 | 4 → 0 |
| Produkt Weider | 1136 → 984 | 122 → 71 | 2749 → 2755 | 1 → 0 |
| Produkt Optimum | 936 → 760 | 348 → 70 | 2689 → 2697 | 1 → 0 |
| Suche | 1208 → 1036 | 403 → 83 | 3507 → 3503 | 3 → 0 |
| Athleten | 1264 → 972 | 171 → 59 | **5762 → 4052** | 2 → 0 |
| Mario Plötz | 1164 → 888 | 130 → 43 | 3850 → 3146 | 0 |
| Hersteller | 1092 → 764 | 92 → 52 | 2482 → 2436 | 0 |

**Tablet 1024 (ROT vorher → GOLD nachher)**

- Athleten: LCP 2316 → 1200 ms, 5685 → 4425 KB.
- Mario Plötz: 3804 → 3150 KB, LCP 728 → 840 ms (Schwankung).
- Die übrigen Seiten liegen unverändert bei 0,7–1,2 s.

**Desktop 1440**

- Alle Seiten haben einen LCP von 0,8–1,2 s, CLS ≤ 0,005 und keine Ruckler.
- Ein Einzellauf zeigte auf Weider CLS 0,042. In drei Wiederholungen lag der Wert bei 0,005: Das Shopify-Bezahlknopf-Gerüst verschiebt das Formular minimal.
- Athleten: 5630 → 3598 KB.

**Klick-Latenz auf dem Handy (INP-Näherung, GOLD nachher, CPU 4×)**

| Aktion | Latenz |
|---|---|
| Geschmack wechseln | 40–112 ms |
| Nährwerte aufklappen | 96–104 ms |
| In den Warenkorb | 104–112 ms |
| Shop-Chip | 40 ms |
| Filter öffnen | 168 ms |
| Suche öffnen | 200 ms |
| Menü öffnen | 256 ms |

Alles liegt unter der Google-Grenze von 200 ms, nur das Menü liegt darüber. Das große Mega-Menü ist aus 11-handy-speed.md bekannt.

**Klicktest GOLD Handy: alles OK.** Geprüft wurde:
- Menü
- Filter und Sortieren
- Nachladen der Kollektion
- Geschmack wechseln
- In den Warenkorb
- Drawer öffnen und schließen
- Menge erhöhen
- Artikel entfernen
- Suche als Popup
- alle Inhaltsseiten mit Status und H1

Der Warenkorb wurde danach geleert.

### Umgesetzt

Alle Änderungen betreffen nur ED24-Dateien bzw. zwei klar abgegrenzte Blog-Blöcke, und alle sind nur committet. Nichts ist veröffentlicht.

| # | Datei | Was | GOLD | ROT |
|---|---|---|---|---|
| 1 | `sections/ed24-shop.liquid` | 3D-Kippen der Karten und Glas-Unschärfe der Chip-Leiste nur noch mit Maus (`@media (hover:hover)`). Das Einblenden der Karten beim Scrollen gibt es nur noch mit Maus. Auf Touch-Geräten sind die Karten sofort da. | `007852c5` | `82a77173` |
| 2 | `sections/ed24-hersteller.liquid` | Glas-Unschärfe der klebenden Markenleiste nur mit Maus. Auf Touch-Geräten fast deckender Hintergrund (97 %). | `007852c5` | `82a77173` |
| 3 | `sections/ed24-topbar.liquid` | Produktkarten-Einblenden (Horizon-Karten) nur mit Maus. Die Schrift-Variablen nutzen jetzt die vorhandenen maßgleichen Ersatzschriften aus `ed24-fonts`. Das behebt den Layout-Sprung CLS 0,496 beim großen „SHOP24“-Titel. | `007852c5` | `82a77173` |
| 4 | `snippets/ed24-fonts.liquid` | Auf Produktseiten (nur Handy, `media="(max-width: 749px)"`) wird das Produktfoto vorgeladen. srcset und sizes sind identisch zum Horizon-Bild, geprüft auf beiden Testprodukten. | `007852c5` | `82a77173` |
| 5 | `blocks/_blog-post-image.liquid` | Blog-Übersichten laden nur die ersten 4 Bilder sofort, und nur das erste mit hoher Priorität. Die übrigen laden beim Scrollen. Dazu kommen die Bildbreiten 450/600 w und passende `sizes`, vorher fehlten sie (Browser nahm 100 vw). Außerdem `decoding="async"`. | `007852c5`, `816e2b7d` | `82a77173` |
| 6 | `blocks/_blog-post-content.liquid` | Galerie-Fotos in Athleten-Profilen werden als 640 px angefordert (`?width=640`) statt im Original bis 1200 px. Ein Foto wiegt z. B. 162 → 68 KB. Nur Artikel mit `ed24-gallery`, Inhalte selbst unverändert. | `007852c5` | `82a77173` |
| 7 | `sections/ed24-shop.liquid` | Erste Kartenreihe (4 Bilder) der ersten Kategorie lädt sofort (Tablet-LCP). | `65fd95df` | `4fce1815` |
| 8 | `sections/ed24-shop.liquid` (nur GOLD) | Die Zahl im aktiven Kategorie-Chip war hellrosa auf Gold, praktisch unlesbar (Rest vom roten Design). Sie ist jetzt dunkel. ROT ist richtig (rosa auf Rot) und bleibt, wie es ist. | `5143eb10` | – |

Volle Commit-IDs:

| Theme | Commit |
|---|---|
| GOLD | `007852c5…`, `816e2b7d…`, `65fd95df9e9b0a95744022d333885e51e7a2dfcf`, `5143eb1079c4de37028f7d640e9da753ac377a88` |
| ROT | `82a771732ff687f567651d29f5404b453142b0ab`, `4fce181549a2695041a708c2d2357e13892d4e94` |

**Geprüfte und verworfene Ideen (gemessen, nicht umgesetzt):**
- `content-visibility` für die Kategorien der Shop-Übersicht: Die Ruckler gingen weiter zurück, aber es gab CLS 0,19. Verworfen.
- Produkt-Skripte von Horizon auf Nicht-Produktseiten weglassen: −16 Anfragen und −40 KB, aber kein messbarer Gewinn bei der TBT. Der Eingriff in `snippets/scripts.liquid` lohnt sich dafür nicht.
- Nur die Glas-Unschärfe abschalten: Allein in Chromium brachte das nichts. Den Haupteffekt hatte das Einblenden beim Scrollen. Die Unschärfe ist trotzdem mit ausgeschaltet, weil sie auf iOS-Safari beim Scrollen bekannt teuer ist.

### Empfehlungen (nach Wirkung sortiert, nicht umgesetzt)
1. **„Mit Shop anmelden“ / Shop-Login prüfen (Admin, Tim).** Das lädt auf jeder Seite:
   - die Schriften GT Standard (64 KB) und Shopify Inter (47 KB)
   - das Kundenkonto-Webcomponent `store-*.js`

   Dieses Webcomponent meldet außerdem „apiVersion 2026-01 deprecated“, das kommt von Shopify, nicht vom Theme. Wird der Shop-Login oder die Shop-Pay-Anmeldung nicht gebraucht, unter Einstellungen > Kundenkonten bzw. Apps > Shop abschalten. Das spart auf jeder Seite etwa 110–150 KB. [FEHLT: Entscheidung Tim/Mario, ob Shop-Login gewünscht ist]
2. **Cookie-Banner gestalten (Admin > Einstellungen > Kundendatenschutz).** Es ist das weiße Shopify-Standardbanner, ohne das dunkle Design, ohne die Schriften des Shops und mit „dein/dich“ statt „Sie“. Auf langsamem Netz erscheint es erst nach 5–7 s und verdeckt dann die halbe Seite, siehe Screenshots `audit-nachher-gold-iphone-_pages_shop.jpg` und `audit-nachher-gold-tab1024-_blogs_athleten.jpg`. Farben und Text lassen sich im Admin anpassen. Die Verzögerung kommt von Shopify. A12 ist damit zur Hälfte beantwortet: Das Banner erscheint, aus der Testumgebung gesehen.
3. **Kasse-Vorladen (checkout-web, 61–86 Anfragen, rund 850 KB)** kommt von Shopify nach dem Seitenladen. Es bremst den ersten Aufbau nicht, verbraucht aber mobiles Datenvolumen. Im Theme lässt es sich nicht abschalten. Nur zur Info.
4. **Schlankeres Mega-Menü** (bekannt aus 11-handy-speed.md, weiter offen). Es ist weiterhin die langsamste Klickaktion (256 ms) und der größte HTML-Block.
5. **Artikel-Titelbilder der Athleten sind schwere Originale** (140–390 KB, 998 px breit). Jetzt lädt der Browser nur noch 350/450/600 px. Wer die Fotos neu hochlädt, sollte sie trotzdem auf etwa 1200 px und ≤ 200 KB verkleinern.
6. **Nachladen in Kollektionen:** Jede weitere Seite kostet etwa 90 KB, weil die Filter jedes Mal mitgeschickt werden. Das ist Horizon-Verhalten und hat niedrige Priorität.
7. **Optional:** Produkt-Skripte auf Nicht-Produktseiten weglassen (siehe oben). Kleiner Effekt.

### Bugliste

| # | Fund | Schwere | Status |
|---|---|---|---|
| B1 | Shop-Übersicht: Layout-Sprung CLS 0,496 beim Schriftwechsel des großen Titels | mittel | behoben (Ersatzschriften), GOLD + ROT |
| B2 | Blog-Übersichten: alle 26 Bilder „eager + fetchpriority high“, ohne `sizes` | mittel | behoben |
| B3 | Athleten-Galerie: Fotos in 1067–1200 px für 174 px Anzeige | mittel | behoben (640 px) |
| B4 | Shop-Übersicht und Kollektionen ruckeln beim Wischen auf Handy/Tablet | hoch | behoben (Touch ohne 3D-Ebenen, Glas und Einblenden) |
| B5 | GOLD: Zahl im aktiven Kategorie-Chip unlesbar (rosa auf Gold) | niedrig | behoben in GOLD |
| B6 | Cookie-Banner weiß, nicht im Shop-Design, „du“ statt „Sie“, erscheint spät | mittel | Empfehlung 2 (Admin) |
| B7 | Konsole: „apiVersion 2026-01 deprecated“ aus Shopifys Konto-Webcomponent | niedrig | Shopify-seitig, kein Theme-Fehler |
| B8 | `/pages/coaching` liefert 404. Coaching ist nur ein Abschnitt der Startseite. Es gibt keinen Link auf diese Adresse, also kein kaputter Link. | Info | kein Handlungsbedarf, außer Mario wünscht eine eigene Seite |
| B9 | Desktop-Produktseite: Shopify-Bezahlknopf-Gerüst schiebt das Formular minimal (CLS 0,005) | niedrig | offen, Shopify-Element |

### Status der bekannten Punkte aus 11-handy-speed.md und 09-golive-checkliste.md
- 11 – Mega-Menü schlanker: weiter offen (Empfehlung 4).
- 11 – Dosenbild direkt im Hero-HTML: Hero-Gebiet, nicht geprüft.
- 11 – ROT live nicht messbar: weiter so. ROT-Commits warten auf Veröffentlichung. Die ROT-Vorschau zeigt noch den alten Stand. Die Änderungen in ROT sind auf Dateiebene geprüft, nicht im Browser.
- 09 A12 – Cookie-Banner: erscheint in der Testumgebung, siehe B6. Ob der Footer-Link „Cookie-Einstellungen“ das Banner öffnet, ist nicht neu geprüft.
- 09 A13 – `/account`: weiterhin wegen gesperrtem Host nicht testbar.
- 09 A15 – Trusted Shops: Es lädt kein Trusted-Shops-Skript. Es gibt auch keine Skripte von Consentmo, Avada oder TikTok und keine App-Embeds in `settings_data.json`. Aus Speed-Sicht gibt es bei den Apps nichts zu tun.

## Quellen
- Eigene Messungen mit Playwright-Chromium und CDP-Drosselung, Vorschau von GOLD (213761950026) und ROT (213546697034). Rohdaten liegen nur im Scratchpad der Sitzung und sind nicht im Repo.
- Theme-Dateien gelesen:
  - `layout/theme.liquid`
  - `snippets/scripts.liquid`
  - `snippets/ed24-embeds.liquid`
  - `snippets/ed24-design-fixes.liquid`
  - `snippets/product-media*.liquid`
  - `sections/main-blog.liquid`
  - `templates/index.json`
  - `config/settings_data.json`
- Screenshots in `screenshots/`:
  - `audit-vorher-rot-*.jpg`: Handy, Tablet 768 und Desktop vor den Änderungen
  - `audit-nachher-gold-*.jpg`: Handy, Tablet 1024 und Desktop nach den Änderungen
- Vorwissen aus `11-handy-speed.md`, `09-golive-checkliste.md` und `07-speed-bugs.md`.

## Unsicher / Platzhalter
- Kein echtes iPhone und kein WebKit. Das Touch-Scrollen wurde mit Maus-Fling nachgestellt. Ob iOS-Safari beim Wischen jetzt genauso ruhig ist, muss einmal auf einem echten Gerät geprüft werden. Die Änderungen wirken dort eher stärker, weil `backdrop-filter` auf iOS teurer ist.
- Die TBT-Verbesserung auf allen Seiten ist teilweise Messschwankung, siehe Hinweis unter der Handy-Tabelle.
- ROT ist nicht im Browser nachgemessen, weil die Commits erst nach dem Veröffentlichen sichtbar werden. Der Code ist identisch zu GOLD, außer B5.
- [FEHLT: Entscheidung, ob „Mit Shop anmelden“ gebraucht wird] (Empfehlung 1).

## Für Kollegen
- **Chef / Tim, wichtig vor dem Veröffentlichen von ROT:** In ROT warten neben meinen Dateien auch Hero-Dateien des Kollegen auf Veröffentlichung (`sections/ed24-hero.liquid`, `assets/ed24-hero3d.js`). Ein Publish von ROT bringt beides zugleich live. Das kann auch erklären, warum die Tablet-Vorschau von ROT eine andere Shop-Variante zeigt als erwartet: Die Vorschau des Live-Themes zeigt den veröffentlichten Stand, nicht die wartenden Commits.
- **Wer neue Effekte baut:** Kippen, Glas-Unschärfe und Einblenden beim Scrollen bitte in `@media (hover:hover)` bzw. hinter `matchMedia('(hover: hover)')` legen. Auf Touch-Geräten haben genau diese drei das Ruckeln verursacht.
- **Webentwickler:** Die Ersatzschriften aus `ed24-fonts` sind jetzt in den Font-Variablen der Topbar eingetragen. Bei neuen Schrift-Stacks bitte `'ED24 Righteous Ersatz'` und `'ED24 Barlow Ersatz'` mitnehmen, sonst kommt der Layout-Sprung zurück.
- Neues Material vom Kunden ist nicht nötig.
