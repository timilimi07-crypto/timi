# 21 – Launch-Check Shop (Tester, 02.01.2027)

Geprüft wie ein Kunde, **nur lesend**: Am Theme, an den Produkten und an den Einstellungen wurde nichts geändert. Es wurde nichts bestellt und in der Kasse nichts eingegeben. Der Test-Warenkorb ist am Ende wieder leer (`/cart.js`: 0 Artikel).

- **GOLD-Vorschau:** `https://1m2xbk-0k.myshopify.com/?preview_theme_id=213761950026`, auf 390×844 (Handy), 1440×900 (Desktop) und stichprobenartig 768 (Tablet)
- **ROT live:** Stichprobe auf 390 mit Start, Shop, Protein, 2 Produkten, Warenkorb, Kontakt und Datenschutzvorlage
- **Screenshots:** `screenshots/launch-*.jpg`

## Ergebnis

**Mit Fehlern. So noch nicht freischalten.**

Die Technik läuft sauber:
- keine kaputten Links, kein Querscrollen (eine Ausnahme siehe M5), keine Theme-Fehler in der Konsole
- Sortenwechsel, Warenkorb, Suche, Menü, Öffnungszeiten und Scroll-Effekte funktionieren

Vor dem Launch fehlen aber Einstellungen und Inhalte:
- Der Shop heißt überall noch **„Mein Shop“**.
- Die Shopify-Datenschutzvorlage mit privater Gmail-Adresse wird vom **Cookie-Banner** und von der **Kasse** verlinkt.
- In den Cookie-Einstellungen sind **alle Kategorien vorausgewählt**.
- In der Kasse ist der **Newsletter vorausgewählt** und es gibt **nur PayPal**.
- Bei **GN EAA Xtreme** steht eine falsche Nährwerttabelle.
- Auf der Shop-Übersicht und bei „Aktuelle Angebote“ **fehlt der Grundpreis**.

ROT (live) zeigt dieselben Fehler wie GOLD. Alle Punkte unten gelten für beide Themes, wenn nicht anders angegeben.

### Stand der bekannten offenen Punkte
| Punkt (aus 09-golive-checkliste.md) | Stand heute |
|---|---|
| Versand 5,99/9,99 € in der Kasse statt 4,90 €/gratis ab 55 € | **Nicht erneut geprüft.** Die Versandarten erscheinen erst nach Eingabe einer Adresse, und laut Auftrag wurden keine Daten eingegeben. Die Kasse zeigt „Gib deine Lieferadresse ein, um verfügbare Versandarten anzuzeigen.“ Der Warenkorb-Balken rechnet richtig (26,90 € → „Noch 28,10 €“, 53,80 € → „Noch 1,20 €“). |
| Nur PayPal | **Bestätigt** (Handy und Desktop). |
| 107 Produkte mit Bestand 0 | **Bestätigt:** 107 von 474 Produkten komplett nicht kaufbar, 41 teilweise (Storefront `/products.json`, heute). |
| Newsletter-Haken in der Kasse vorausgewählt | **Bestätigt** („Neuigkeiten und Angebote via E-Mail erhalten“ = angehakt). |
| Cookie-Banner nicht gesehen | **Aktualisiert:** Das Banner erscheint jetzt auf Handy und Desktop. „Ablehnen“ wird gespeichert, und der Footer-Link „Cookie-Einstellungen“ öffnet jetzt den Einstellungsdialog. Neue Probleme siehe M6. |

---

## Muss vor Launch

| Nr | Was genau | URL | Gerät | Screenshot | Vorschlag |
|---|---|---|---|---|---|
| M1 | **Shopname „Mein Shop“ überall:** im Browser-Titel jeder Seite (z. B. „Nutrend Whey Core – Mein Shop“, Startseite nur „Mein Shop“ – so erscheint es auch bei Google und in Tabs), als versteckte Überschrift H1 „MEIN SHOP“ auf der Startseite, im Kopf der Kasse, in der Shopify-Datenschutzvorlage. | alle Seiten, `/checkouts/…` | beide | `launch-checkout-390.jpg`, `launch-checkout-1440.jpg` | Einstellungen > Allgemein > Shopname, z. B. „Eiweissdealer24“ (genaue Schreibweise von Mario, steht schon in brauche-vom-kunden.md). |
| M2 | **Newsletter in der Kasse vorausgewählt.** | Kasse | beide | `launch-checkout-390.jpg` | Einstellungen > Checkout > Marketing-Optionen: Vorauswahl aus. |
| M3 | **Nur PayPal in der Kasse**, aber Footer („Zahlarten: PayPal · Vorkasse · Kauf auf Rechnung (PayPal) · Bar bei Abholung“), Versandseite und AGB versprechen mehr. | Kasse, Footer aller Seiten | beide | `launch-checkout-390.jpg`, Footer in `launch-1440-pages_contact.jpg` | Mario entscheidet die Zahlarten. Danach Kasse, Footer, Versandseite und AGB angleichen. |
| M4 | **Seite „Versand und Zahlung“ widerspricht sich:** Sie nennt „X-Press Lieferung Rostock 4,90 €“, „Lieferung ans Terminal 5,90 €“ und „Mögliche Zahlarten sind PayPal oder Barzahlung bei Lieferung“, direkt daneben aber „Vorkasse / PayPal / PayPal Kauf auf Rechnung / Barzahlung bei Abholung“. Teile sind zweisprachig Deutsch/Englisch („Delivery directly to the terminal …“). Der Rest der Seite duzt, der letzte Satz siezt („sehen Sie“). | `/pages/versand-und-zahlung` | beide | `launch-390-pages_versand-und-zahlung.jpg`, `launch-1440-pages_versand-und-zahlung.jpg` | Neu schreiben, sobald M3 und der Versand entschieden sind: nur das, was die Kasse wirklich anbietet, nur Deutsch, nur „du“. |
| M5 | **Shopify-Datenschutzvorlage** `/policies/privacy-policy`: Sie nennt „Mein Shop“ als Betreiber und eine **private Gmail-Adresse** als Kontakt. Sie ist der Link „Datenschutzerklärung“ **im Cookie-Banner und in der Kasse**, nicht Marios Seite `/pages/datenschutz`. Auf dem Handy ist der Text **rechts abgeschnitten**, die Seite scrollt quer (Breite 478 statt 390 px). | `/policies/privacy-policy` | Handy (abgeschnitten), beide (Inhalt) | `launch-390-policies_privacy-policy.jpg`, `launch-cookie-banner-390.jpg` | Einstellungen > Richtlinien: Datenschutz durch Marios geprüften Text ersetzen. Die anderen Richtlinien (Widerruf, AGB, Versand, Impressum) ebenfalls füllen. Das Querscrollen kommt vom Theme-Layout der Richtlinienseite (`.shopify-policy__container`) und gehört vom Shopify-Spezialisten angepasst. |
| M6 | **Cookie-Banner:** Unter „Einstellungen verwalten“ sind **alle Kategorien vorausgewählt** (Personalisierung, Marketing, Analysen). Wer dort „Meine Auswahl speichern“ tippt, stimmt allem zu. Der Dialog mischt Sie und du („Sie haben die Kontrolle über Ihre Daten“, aber „dir Werbung … anzuzeigen“). Die Buttons auf dem Handy sind nur 34–36 px hoch. | jede Seite beim ersten Besuch | beide | `launch-cookie-banner-390.jpg`, `launch-cookie-einstellungen-390.jpg`, `launch-cookie-einstellungen-390-unten.jpg`, `launch-cookie-banner-1440.jpg` | Unter Einstellungen > Kundendatenschutz prüfen, ob sich die Vorauswahl abschalten lässt. Sonst rechtlich bewerten lassen, ob der Shopify-Standard reicht. Keine Rechtsberatung durch uns. Der Link im Banner muss auf die richtige Datenschutzerklärung zeigen (M5). |
| M7 | **GN EAA Xtreme: falsche Nährwerttabelle.** Bei jeder Sorte (geprüft: Pina Colada, Eistee-Pfirsich) steht „Nährwerte **Cola** pro Portion 20g Pulver“, eine Sorte, die es im Shop nicht gibt. Fett, Eiweiß, Salz und Ballaststoffe zeigen nur „g“ ohne Zahl, die zweite Spalte nur „–“. Dazu englische Zeilen (Sodium, Potassium, Taurine, Coconut Water, Electrolyte Complex) und der Tippfehler „L-Phenylanalin“. | `/products/gn-eaa-xtreme` | beide | `launch-prod-390-gn-eaa-xtreme-naehrwerte.jpg`, `launch-nw-gn-eaa-xtreme-EisteePfirsi.jpg` | Alte Tabelle aus der Beschreibung entfernen oder ausblenden, bis echte Werte je Sorte da sind. Bis dahin den Hinweis „Für diese Sorte liegen die Nährwerte noch nicht vor …“ zeigen. Das Produkt steht schon in brauche-vom-kunden.md unter „Tabellen nicht eindeutig lesbar“. |
| M8 | **Grundpreis fehlt** auf den Produktkarten der Seite „Shop“ (alle 15 Kategorien, z. B. „SRS Vegan Protein 29,90 €“ ohne €/kg) und bei „Aktuelle Angebote“ auf der Startseite (z. B. Nutrend Whey Core 29,90 €). Kategorieseiten, Suche, Produktseite und der Abschnitt „Unsere Eigenmarke“ zeigen ihn. | `/pages/shop`, `/` (Aktuelle Angebote) | beide | `launch-390-pages_shop.jpg`, `launch-390-start.jpg` (Abschnitt Angebote), `launch-1440-pages_shop.jpg` | Grundpreis in die ED24-Karten der Shop-Seite und des Angebots-Sliders einbauen (wie auf den Kategorieseiten). Die Preisangabenverordnung verlangt ihn nach meinem Stand überall, wo ein Preis für Ware nach Gewicht oder Volumen steht. Bitte fachlich bestätigen lassen. |
| M9 | **Ausverkauft, aber „Lieferzeit ca. 1–3 Werktage“.** Ausverkaufte Produkte zeigen neben „AUSVERKAUFT“ weiter die Lieferzeit. Dazu kommen die 107 nicht kaufbaren Produkte, die bekannt und bestätigt sind. | z. B. `/products/barebells-protein-bar` | beide | `launch-prod-390-barebells-protein-bar.jpg` | Erst die Bestandsfrage klären (Mario). Dann die Lieferzeit-Zeile bei „ausverkauft“ ausblenden (bekannt als A16). |
| M10 | **Lebensmittel ohne Nährwertangaben:** Die Eigenmarke **„Eiweissdealer24 Classic Premium Protein“** hat gar kein Nährwert-Akkordeon (auch kein Zutaten-Akkordeon). Dasselbe gilt für „Body Attack Iso Whey Drink“. Bei vielen Sorten steht „Für diese Sorte liegen die Nährwerte noch nicht vor“ (geprüft: Warrior Crunch Toffee Brownie, Yava Labs Pure Iso Whey Vanille). | `/products/eiweissdealer24-classic-premium-protein`, `/products/body-attack-iso-whey-drink` | beide | `launch-prod-390-eiweissdealer24-classic-prem.jpg`, `launch-prod-390-body-attack-iso-whey-dri.jpg` | Nach meinem Stand müssen die Pflichtangaben für Lebensmittel (LMIV) im Onlinehandel vor dem Kauf sichtbar sein. Bitte von einem Fachmann bestätigen lassen. Die Werte für Classic Premium Protein hat nur Mario (siehe brauche-vom-kunden.md). |

## Sollte (kurz nach dem Launch, besser vorher)

| Nr | Was genau | URL | Gerät | Screenshot | Vorschlag |
|---|---|---|---|---|---|
| S1 | **Classic Whey Protein** (das Produkt im Hero und an erster Stelle im Showcase) zeigt die Nährwerte als Textliste statt als Tabelle wie bei den anderen Produkten. Bei „Niacin (Vitamin B3): (300 % NRV*)“ fehlt der mg-Wert, bei „Vitamin B6: 4,2 mg“ fehlt die NRV-Angabe. Die Fußnoten „³“ (Vitamin B2, Folsäure, B12) werden nirgends erklärt. | `/products/eiweissdealer-24-classic-whey-protein` | beide | `launch-prod-390-eiweissdealer-24-classic-whe-naehrwerte.jpg`, `launch-nw-eiweissdealer-24-classic-Vanille.jpg` | Mario um das Etikett bitten und die Werte ins Metafeld eintragen, dann erscheint die einheitliche Tabelle. |
| S2 | **Kasse ohne Markenauftritt:** Shopify-Standard in Blau und Weiß, kein Logo, „Mein Shop“ als Textlogo. | Kasse | beide | `launch-checkout-390.jpg` | Im Checkout-Editor Logo, Farben und Schrift setzen (Righteous/Barlow, Gold auf Schwarz). |
| S3 | **Empfehlungen zeigen Zufallsware:** „Das könnte dir auch gefallen“ im Warenkorb und „Vielleicht suchst du das hier“ auf der 404-Seite zeigen immer die ersten Produkte alphabetisch: 5 % Nutrition DIM, ZMA, das **ausverkaufte** All Nutrition Cooking Spray und All Stars Hy-Pro. | `/cart`, jede 404-Seite | beide | `launch-warenkorb-390-leer.jpg`, `launch-390-seite-gibt-es-nicht.jpg` | Dort eine gepflegte Kollektion (Bestseller, Eigenmarke) einstellen, ohne ausverkaufte Artikel. |
| S4 | **Links in den Rechtstexten zeigen auf die alte Domain:** `https://eiweissdealer24.de/pages/gewaehrleistung` und `…/pages/vertrag-widerrufen` (u. a. in der Widerrufsbelehrung). Bis zum Domain-Umzug landet man damit im alten Shop. | `/pages/widerruf` u. a. | beide | `launch-390-pages_widerruf.jpg` | Relative Links setzen (`/pages/gewaehrleistung`). |
| S5 | **Kontaktformular:** „E-Mail-Adresse*“ ist als Pflichtfeld markiert, hat aber kein Pflicht-Attribut. Leeres Absenden zeigte in der Testumgebung keine Fehlermeldung. Der Captcha-Dienst (hCaptcha) war hier gesperrt, deshalb ist das nicht sicher bewertbar. Echt abgeschickt wurde nichts. | `/pages/contact` | Desktop | `launch-kontakt-1440-leer-absenden.jpg` | Von einem normalen Anschluss einmal leer und einmal mit Testnachricht an info@ prüfen (Tim). E-Mail-Feld als Pflicht setzen. |
| S6 | **Du/Sie gemischt:** Der Shop duzt, aber AGB, Widerrufsbelehrung, Vertrag widerrufen, Gesetzliche Gewährleistung und `/pages/datenschutz` siezen („Wir freuen uns über Ihr Interesse …“). Die Shopify-Datenschutzvorlage duzt. Der Cookie-Dialog mischt beides (M6). Blogtexte sprechen im Plural „Euch/Ihr“ an, das ist in Ordnung. | Rechtsseiten | beide | `launch-390-pages_agb.jpg`, `launch-390-pages_datenschutz.jpg` | Bei Rechtstexten ist „Sie“ üblich und unkritisch. Entscheiden, ob es so bleibt, dann aber einheitlich in allen Rechtstexten. Die Versandseite (M4) auf „du“ bringen. |
| S7 | **Kleine Tippflächen auf dem Handy:** Footer-Links, Telefon und E-Mail im Footer sind nur etwa 18 px hoch, die Sprungmarken A–Z auf „Hersteller“ 30×30 px, die Kategorie-Chips auf „Shop“ 36 px hoch. | Footer aller Seiten, `/pages/hersteller`, `/pages/shop` | Handy | `launch-390-pages_hersteller.jpg`, `launch-390-pages_contact.jpg` | Zeilenabstand bzw. Padding im Footer auf ≥ 44 px Tippfläche, A–Z-Buttons auf 44 px. |
| S8 | **Konto-Seite nicht prüfbar:** `/account` leitet zu den neuen Shopify-Kundenkonten auf `shopify.com` weiter, und dieser Host ist in der Testumgebung gesperrt. | `/account`, „Mein Konto“ | beide | – | Tim bitte einmal selbst prüfen: Login per Code, Sprache Deutsch, Logo und Shopname (M1). |

## Kann (Feinschliff)

| Nr | Was genau | URL | Gerät | Screenshot | Vorschlag |
|---|---|---|---|---|---|
| K1 | **Namen der Eigenmarke uneinheitlich:** „Eiweissdealer 24 Classic Whey Protein“ (mit Leerzeichen), „Eiweissdealer Classic Liver Support“, „Eiweissdealer24 Classic Premium Protein“, „Classic EAA Pulver“. Das „ss“ ist überall richtig. „Eiweißdealer“ mit ß kommt nirgends vor (alle geprüften Seiten, Handy und Desktop). | Eigenmarke | beide | `launch-390-collections_eigenmarke.jpg` | Einheitlich benennen, z. B. „Eiweissdealer24 Classic …“. Die Adressen (Handles) dabei nicht ändern oder mit Weiterleitung. |
| K2 | **Sortennamen gemischt:** englisch und klein geschrieben, z. B. „glazed Cinnamonroll“, „Salty Peanut white“, „neutral“, „saurer Apfel“, „Blue Raspberry“. | z. B. `/products/nano-supps-whey-protein`, `/products/barebells-protein-bar` | beide | `launch-prod-390-barebells-protein-bar.jpg` | Herstellernamen dürfen bleiben. Nur die Großschreibung vereinheitlichen. |
| K3 | **Telefonnummer verschieden geschrieben:** Impressum „0381-20 33 871“, überall sonst „0381 – 203 38 71“. Gleiche Nummer, die `tel:`-Links sind richtig. Das Impressum endet mit „Aktualisiert: 24/09/2025 14:26:09“ (englisches Datumsformat). | `/pages/impressum` | beide | `launch-390-pages_impressum.jpg` | Angleichen, Zeitstempel weglassen oder „24.09.2025“ schreiben. |
| K4 | **Classic Whey:** Die Größen stehen als „1000g“ vor „750g“. | `/products/eiweissdealer-24-classic-whey-protein` | beide | `launch-prod-390-eiweissdealer-24-classic-whe-naehrwerte.jpg` | Reihenfolge der Optionswerte tauschen. |
| K5 | **Scitec Whey Infusion:** Bei 2000 g bleibt das Bild der 500-g-Erdbeer-Packung stehen. Es gibt keine Sorten- oder Größenbilder. | `/products/scitec-nutrition-whey-infusion` | Handy | `launch-prod-390-scitec-nutrition-whey-infusi.jpg` | Optional Bild der 2-kg-Dose ergänzen. |
| K6 | „SALE“-Abzeichen im Handy-Menü beim Punkt „Angebote“ ist Englisch (schon in 19-typografie.md erwähnt). | Menü | Handy | `launch-menu-390-offen.jpg` | „%“ oder „Angebot“. |

---

## Was geprüft wurde und in Ordnung ist
- **Links:** Alle **556 internen Links** aus 33 Seiten (Kopf, Mega-Menü, Footer, Inhalte, Produktkarten) antworten mit Status 200. Die Ausnahme ist `/account` (siehe S8). `tel:03812033871`, `tel:+493812033871` und `mailto:info@eiweissdealer24.de` stimmen mit Impressum und Footer überein. „Route planen“ führt zu Google Maps (Doberaner Straße 110–112). Externe Links (Instagram, Facebook, Trusted Shops, EU-Seiten) sind nur aufgelistet und nicht aufgerufen.
- **404:** eigene deutsche Seite „Seite nicht gefunden“, Status 404, auch für `/products/gibt-es-nicht`.
- **Querscrollen:** scrollWidth = Bildschirmbreite auf allen Seiten in 390, 768 und 1440, außer M5.
- **Produktseiten (25 Produkte, 20 Marken):**
  - Geprüft: Eiweissdealer24 (Classic Premium, Classic Whey), Optimum Nutrition, Weider (Protein 80+, Isolate Whey), Scitec, BioTech, Sinob, Nano Supps, Yava Labs, Vast, Best Body, Big Zone, Warrior, Body Attack, Gods Rage, GN, Lenny & Larry's, Callowfit, SRS, Olimp, Atlas, Davina, QNT, Grenade, Nutrend (2). Dazu 5 Produkte zusätzlich auf 1440.
  - **Sortenwechsel** wechselt die Nährwerttabelle auf die gewählte Sorte („Geschmack: …“), setzt `?variant=` in der Adresse und wechselt das Bild, wo es ein Sortenbild gibt (GN EAA, Grenade, Nutrend Pump).
  - **Größenwechsel** ändert Preis und Grundpreis richtig. Nachgerechnet: 34,90 €/750 g = 46,53 €/kg · 64,90 €/2 kg = 32,45 €/kg · 84,90 €/1,9 kg = 44,68 €/kg · 24,90 €/300 g = 83,00 €/kg · 44,90 €/780 g = 57,56 €/kg.
  - **Nährwerttabellen einheitlich:** Barlow 13 px (Handy) bzw. 14 px (Desktop), Kopf Righteous, 3 Spalten „Nährwerte | pro 100 g | pro Portion (… g)“. Auf dem Handy passt keine Tabelle nicht in die Breite. Ausnahmen: M7 und S1.
  - Quellenzeilen („Angaben laut Hersteller/Händler …, Stand …“) sind sichtbar. **Keine internen Notizen**, kein „[FEHLT“, „TODO“ oder Platzhalter gefunden.
- **Warenkorb (Handy und Desktop):** „In den Warenkorb“ öffnet den Drawer. Menge + funktioniert (2 × 26,90 = 53,80 €), Entfernen funktioniert. Der Gratisversand-Balken rechnet richtig, Abholhinweis und „Inkl. MwSt.“ stehen da. `launch-warenkorb-390-drawer.jpg`, `launch-warenkorb-390-drawer-menge2.jpg`, `launch-warenkorb-390-seite.jpg`, `launch-warenkorb-390-leer.jpg`, dazu dieselben Dateien für 1440.
- **Kasse:** „Zur Kasse“ öffnet die Shopify-Kasse auf Deutsch, mit Versand und Abholung zur Auswahl. Weiter als bis dahin wurde nicht getestet.
- **Suche:** Vorschläge beim Tippen (Handy „whey“: 12 Treffer, Desktop „creatin“: 10), ein deutscher Leer-Hinweis bei „xyzqq“, und der Tippfehler „protien“ findet trotzdem Proteine. `launch-suche-390-vorschlaege.jpg`, `launch-suche-390-nichts.jpg`, `launch-suche-390-tippfehler.jpg`, `launch-suche-1440-vorschlaege.jpg`.
- **Menü:** Das Handy-Menü öffnet, das Untermenü „Shop“ öffnet, es gibt kein Querscrollen. Das Mega-Menü am Desktop (Shop, Hersteller, Über uns, Fightwear) öffnet beim Überfahren, ist vollständig und nichts überlappt. `launch-menu-390-offen.jpg`, `launch-menu-390-shop.jpg`, `launch-megamenu-1440-*.jpg`.
- **Öffnungszeiten-Status** (Browserzeit gesetzt, Kontaktseite): Mo 9:30 geschlossen · Mo 10:05 geöffnet · Mo 18:55 geöffnet · Mo 19:05 geschlossen · Sa 14:50 geöffnet · Sa 15:10 geschlossen · So 12:00 geschlossen. Alle Fälle stimmen mit Mo–Fr 10–19 und Sa 10–15 überein. Die Startseite zeigt Mo 10:05 „Jetzt geöffnet · bis 19 Uhr“. `launch-oeffnungszeiten-1440-Mo1005.jpg`, `launch-oeffnungszeiten-1440-So1200.jpg`.
- **Effekte:** Die Startseite lädt die Abschnitte beim Reinscrollen (Showcase, Story, Coaching, Ziele, Eigenmarke, Marken, Laden, Bewertungen). Beim schnellen Durchscrollen lagen 95 % der Frames bei 16,8 ms, es gab keine Frames über 50 ms (Handy und Desktop). Mit `prefers-reduced-motion` keine Fehler. `launch-scroll-390-00…13.jpg`, `launch-scroll-rm-390-*.jpg`, `launch-scroll-1440-*.jpg`.
- **Konsole:** Vom Theme kamen keine Fehler. Einmal erschien „InvalidStateError: Transition was aborted …“ (View Transition) nach dem Warenkorb, ohne sichtbare Folge. Die übrigen Meldungen stammen von Shopify-Telemetrie und der Vorschauleiste, die in der Testumgebung gesperrt sind.
- **Kontrolliert und ok:** Über uns, Blog Athleten und Artikel Mario Plötz, Rezepte, Info-Blog, Impressum (Adresse und Telefon wie im Briefing), Hersteller A–Z, Coaching, Angebote (16), Fightwear, Zubehör, Low Carb, Booster, Marke Weider.

## Quellen
- Eigene Tests mit Playwright/Chromium in der GOLD-Vorschau und im live ROT-Theme, 02.01.2027. Die Rohdaten liegen im Scratchpad unter `lc/out/` (flüchtig, nicht im Repo).
- Bestandszahlen aus der Storefront `/products.json` (474 Produkte).
- Vergleich mit `09-golive-checkliste.md`, `19-typografie.md`, `18-bilder-check.md` und `brauche-vom-kunden.md`.

## Unsicher / Platzhalter
- **Versandkosten in der Kasse** sind nicht neu geprüft (keine Adresse eingegeben, siehe oben). Bitte bei der echten Testbestellung von Tim prüfen.
- **Bot-Schutz:** Zwei Testläufe gleichzeitig lösten kurz HTTP 429 aus (Cloudflare-Prüfseite). Danach lief der Test langsamer und der Reihe nach, umgangen wurde nichts. Die Screenshots der Prüfseite habe ich gelöscht. Nicht auf 1440 fotografiert sind deshalb: Whey-, Low-Carb-, Booster-, Fightwear-, Zubehör- und Weider-Kollektion, Suche „eiweiss“, Athlet Mario, Coaching, Gewährleistung, Vertrag widerrufen und Produkt-404. Auf 390 sind alle Seiten vorhanden.
- **Cookie-Banner auf manchen Screenshots:** Das Banner liegt auf einigen Testbildern (z. B. Mega-Menü, Kontakt 1440), weil es dort vor dem „Ablehnen“ erschien. Das ist kein Shopfehler, „Ablehnen“ wird gespeichert.
- **Gesperrt in der Testumgebung:** Der PayPal-Button (Express-Feld in der Kasse bleibt grau), hCaptcha (Kontaktformular) und shopify.com (Kundenkonto). Diese drei bitte von einem normalen Anschluss prüfen.
- **M6, M8, M10 (Recht):** Das ist meine Einschätzung als Tester, keine Rechtsberatung. Bitte von dem Fachmann prüfen lassen, der auch die Rechtstexte prüft.
- **Echtes iPhone:** nicht getestet, nur Chromium mit iPhone-Kennung. Die Umriss-Schrift bei SHOP24 und HERSTELLER (Hinweis aus 19-typografie.md) bitte einmal am Gerät ansehen.

## Für Kollegen
- **Shopify-Spezialist:**
  - Das Querscrollen der Richtlinienseite gehört ins Theme (M5).
  - Der Grundpreis fehlt in den ED24-Karten von `/pages/shop` und im Angebots-Slider der Startseite (M8).
  - Die Lieferzeit bei „ausverkauft“ ausblenden (M9).
  - Für GN EAA Xtreme die Tabelle aus der Beschreibung nicht mehr anzeigen (M7).
  - Die Empfehlungs-Kollektion im Warenkorb und auf der 404-Seite einstellen (S3).
  - Das E-Mail-Pflichtfeld im Kontaktformular setzen (S5).
  - Footer-Tippflächen vergrößern (S7).
- **Tim (Admin):**
  - Shopname setzen (M1).
  - Newsletter-Vorauswahl aus (M2).
  - Richtlinien füllen (M5).
  - Cookie-Einstellungen prüfen (M6).
  - Checkout-Branding (S2).
  - Konto-Login und Kontaktformular einmal selbst testen (S5, S8).
- **Texter/Recht:**
  - Die Versandseite neu schreiben, wenn Zahlarten und Versand feststehen (M4).
  - Du/Sie in den Rechtstexten entscheiden (S6).
  - Absolute Links auf eiweissdealer24.de ersetzen (S4).
- **Recherche:** GN EAA Xtreme und Classic Whey Protein fehlen weiter, die Fragen an Mario stehen in brauche-vom-kunden.md.
