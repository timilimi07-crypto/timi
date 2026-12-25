# 09 – Go-live-Checkliste Eiweissdealer24
Stand: 25.12.2026 · von: tester · Store 1m2xbk-0k.myshopify.com, Live-Theme „Rot“
PDF-Fassung: `golive-checkliste.pdf` · Screenshots: `screenshots/golive-*.png`

## Ergebnis

**Mit Fehlern.** Der Shop selbst läuft sauber: Suche, Filter, Geschmacksraster, Umschalten der Nährwerttabelle, Warenkorb und Abholung funktionieren auf Handy (390 px) und Desktop (1280 px). Freischalten sollte man ihn so aber noch nicht. Die Kasse bietet **nur PayPal** an, berechnet **andere Versandkosten** als der Shop verspricht, verlinkt **keine Rechtstexte außer einer Shopify-Standardvorlage** und läuft noch unter dem Namen **„Mein Shop“** mit privater Absenderadresse. 107 Produkte lassen sich gar nicht kaufen, weil ihr Bestand auf 0 steht.

So wurde getestet: Playwright/Chromium, Handy-Ansicht 390 × 844 und Desktop 1280 × 800, eingeloggt über das Storefront-Passwort. Im Checkout habe ich nur die Testadresse eingegeben (Max Mustermann, Musterstraße 1, 18057 Rostock, max.mustermann@example.com) und bei der Zahlung aufgehört. **Es wurde nichts bestellt oder bezahlt, nichts in Shopify geändert, keine Mail ausgelöst. Das Passwort ist weiter aktiv.** Die Einstellungen habe ich nur lesend per Admin-API abgefragt.

---

### A) Gefundene Fehler und Probleme

#### Kritisch (vor dem Freischalten beheben)

| # | Problem | Wo gesehen / Screenshot | Vorschlag | Wer |
|---|---|---|---|---|
| A1 | **Kasse zeigt nur PayPal.** Footer, Seite „Versand & Zahlung“ und AGB versprechen außerdem Vorkasse, PayPal-Rechnungskauf und Barzahlung bei Abholung. Auch bei „Abholung“ kann man nur mit PayPal zahlen, obwohl der Abholhinweis „Bezahlung bar oder vorab online“ sagt. Per API ist keine Wallet aktiv (`supportedDigitalWallets` leer). | Checkout Handy + Desktop: `golive-390-15-checkout-adresse.png`, `golive-1280-14-checkout-adresse.png`, Abholung: `golive-390-16-…`, `golive-1280-15-…` | Mario entscheidet, welche Zahlarten es geben soll. Danach einrichten: manuelle Zahlarten „Vorkasse/Überweisung“ und „Barzahlung bei Abholung“, eventuell Shopify Payments (Karte, Apple/Google Pay, Klarna). Danach Footer-Text, Versand-&-Zahlungsseite und AGB angleichen. Einschränkung: Der Host für das Kartenfeld war in der Testumgebung gesperrt. Deshalb bitte im Admin gegenprüfen, ob wirklich nur PayPal aktiv ist. | Mario entscheidet, Tim richtet ein |
| A2 | **Versandkosten in der Kasse passen nicht zur Einstellung.** In Shopify sind „DHL Paket 4,90 € (bis 54,99 €)“ und „versandkostenfrei ab 55 €“ eingestellt (API). Die Kasse zeigt aber **„Standard 5,99 €“** und zusätzlich **„Express 9,99 €“**. Ab 55 € ist Standard kostenlos, Express kostet weiter 9,99 €. Die Lieferdaten in der Kasse (Standard 4.–6. Jan., Express 30.–31. Dez.) passen nicht zu „ca. 1–3 Werktage“ auf der Produktseite. Der Warenkorb-Balken rechnet richtig („Noch 5,10 € bis zum kostenlosen Versand“). | `golive-1280-14-checkout-adresse.png` (49,90 € + 5,99 € = 55,89 €), `golive-390-15-…` (99,80 €: Standard kostenlos, Express 9,99 €) | Unter Einstellungen > Versand und Zustellung prüfen, woher „Standard/Express“ kommen (zweites Profil, Markt-Versand, App oder berechnete Tarife). Danach muss die Kasse genau 4,90 € und ab 55 € kostenlos zeigen. Nur wenn Mario Express wirklich anbieten will: Preis und Lieferzeit festlegen. | Tim, Preise bestätigt Mario |
| A3 | **Rechtstexte in der Kasse fehlen.** Die Kasse verlinkt nur „Datenschutzerklärung“. Der Link führt auf die Shopify-Standardvorlage (`/policies/privacy-policy`) mit „Mein Shop“, Du-Form und privater Gmail-Adresse, nicht auf Marios eigene Seite `/pages/datenschutz`. Bei den Shopify-Richtlinien fehlen Widerruf (Rückerstattung), AGB, Versand und Impressum (Kontaktinformationen) ganz (`/policies/refund-policy`, `terms-of-service`, `shipping-policy`, `contact-information` → 404). Diese Texte erscheinen deshalb weder in der Kasse noch in den Bestellmails. | `golive-1280-15-checkout-abholung.png` (unten nur „Datenschutzerklärung“) | Unter Einstellungen > Richtlinien alle fünf Felder mit den finalen Texten füllen, gleichlautend mit den Seiten. Die Standard-Datenschutzvorlage ersetzen. Die Texte vorher fachlich prüfen lassen (siehe B). | Tim trägt ein, Mario lässt prüfen |
| A4 | **Shopname „Mein Shop“.** Er steht im Browser-Tab der Startseite, oben in der Kasse, im Footer (Link „Mein Shop“) und in der Datenschutzvorlage. Später wird er auch Absendername der Bestellmails. | `golive-390-15-…`, `golive-1280-15-…` (Kopf „Mein Shop“) | Unter Einstellungen > Allgemein den Shopnamen ändern, z. B. „Eiweissdealer24“ (genaue Schreibweise bestimmt Mario). | Tim, Name bestätigt Mario |
| A5 | **Private Kontaktdaten im Shop.** Shop-E-Mail und Absender sind eine private Gmail-Adresse. Als Shop-Adresse ist eine Privatadresse hinterlegt, nicht der Laden in der Doberaner Straße (API `shop.email`, `shopAddress`). Die Gmail-Adresse steht öffentlich in der Datenschutzvorlage. Kontakt- und Widerrufsformular landen ebenfalls dort. | API; `/policies/privacy-policy` | Unter Einstellungen > Allgemein Shop-E-Mail und Absender auf info@eiweissdealer24.de setzen und die Ladenadresse eintragen. Unter Einstellungen > Benachrichtigungen die Absender-Domain bestätigen (DNS-Einträge). | Tim |
| A6 | **107 Produkte gar nicht kaufbar, 41 nur teilweise.** 349 von 1.253 Varianten sind nicht kaufbar. Bei ihnen wird der Bestand verfolgt, er steht aber auf 0, und „Weiter verkaufen“ ist aus. Beispiele: Barebells Protein Bar, Scitec Omega 3, alle Shaker, Classic Amino Liquid, Weider Yippie! Bar. | `golive-390-17-ausverkauft-barebells.png`; Liste per Storefront-Abfrage `/products.json` | Mario entscheidet je Produkt: echten Bestand eintragen (Produkte > Inventar) oder Bestandsverfolgung aus bzw. „Weiter verkaufen, wenn nicht vorrätig“ an. Was es nicht mehr gibt, auf Entwurf stellen. | Mario, Tim hilft bei Massenänderung |
| A7 | **Newsletter-Häkchen in der Kasse ist vorausgewählt** („Neuigkeiten und Angebote via E-Mail erhalten“). Eine vorausgewählte Einwilligung gilt in Deutschland nicht als Einwilligung und ist abmahnfähig. | `golive-390-15-…`, `golive-1280-15-…` | Unter Einstellungen > Checkout > Marketing-Optionen „Vorauswahl“ ausschalten. | Tim |
| A8 | **Keine MwSt.-Zeile in der Kasse.** Der Kostenüberblick zeigt nur Zwischensumme, Versand und Gesamt, kein „inkl. … MwSt.“. Das deutet darauf hin, dass für Deutschland keine Steuererhebung eingerichtet ist (per API sind nur „Preise inkl. Steuern: ja“ und „Steuer auf Versand: nein“ lesbar). Das Impressum nennt eine USt-IdNr. Ob und mit welchen Sätzen Mario Umsatzsteuer abführt (7 % oder 19 % je nach Produkt), muss er mit seinem Steuerberater klären. **Achtung: Tim ist Kleinunternehmer, Mario nicht unbedingt. Tims Einstellung nicht übertragen.** | `golive-1280-14-…` (Kostenüberblick) | Unter Einstellungen > Steuern und Zölle Deutschland einrichten, und zwar wie Marios Steuerberater es vorgibt. Produktabhängige Sätze (Lebensmittel und Nahrungsergänzung) einzeln klären. „Steuer auf Versand“ ebenfalls klären. | Mario klärt, Tim stellt ein |

#### Wichtig

| # | Problem | Wo / Screenshot | Vorschlag | Wer |
|---|---|---|---|---|
| A9 | Die Seite „Vertrag widerrufen“ verspricht eine **sofortige Eingangsbestätigung per E-Mail**. Das Formular ist ein Shopify-Kontaktformular, und das schickt dem Kunden keine automatische Bestätigung. Nicht abgeschickt, um keine Mail auszulösen. | `/pages/vertrag-widerrufen` | Festlegen, wie die Bestätigung rausgeht (App oder fester Ablauf, wer antwortet wie schnell). Fachlich prüfen lassen, ob diese Lösung ausreicht. | Mario + Tim |
| A10 | **Die Seite „Versand und Zahlung“ widerspricht sich und der Kasse:** „X-Press Lieferung Rostock 4,90 €“, „Lieferung ans Terminal 5,90 €“ und „PayPal oder Barzahlung bei Lieferung“ stehen neben der Liste „Vorkasse / PayPal / Rechnung / Bar bei Abholung“. In der Kasse gibt es nichts davon. | `/pages/versand-und-zahlung` | Text erst schreiben, wenn A1 und A2 entschieden sind, dann genau das beschreiben, was die Kasse anbietet. Alte Sonderfälle streichen oder in der Kasse anlegen. | Mario entscheidet, Tim schreibt |
| A11 | **Kasse ohne Logo und Farben:** Standard-Blau, Schriftzug „Mein Shop“, nicht im Rot/Schwarz des Shops. | `golive-390-14-checkout-leer.png` | Unter Einstellungen > Checkout > Anpassen Logo, Shop-Rot #e30613 (wie im Theme) und Schrift einstellen. | Tim |
| A12 | **Cookie-Banner nicht gesehen.** Das Shopify-Banner-Skript (`privacy-banner.js`) lädt, angezeigt wurde es aus dem Testnetz nicht, vermutlich wegen des Standorts. „Cookie-Einstellungen“ im Footer führt nur zur Datenschutzseite und öffnet das Banner nicht wieder. | `golive-390-01-start.png` | Von einem deutschen Anschluss im privaten Fenster prüfen. Unter Einstellungen > Kundendatenschutz Banner für Deutschland/EU an. Footer-Link soll das Banner öffnen. Später Google/Meta erst nach Zustimmung laden. | Tim |
| A13 | **Kundenkonto nicht testbar:** `/account` leitet auf shopify.com weiter (neue Kundenkonten), das war in der Testumgebung gesperrt. In der Kasse ist „Anmelden“ sichtbar. | – | Einmal von einem normalen Rechner Login mit Code per Mail testen (eigene Testadresse, keine Kundenadresse). | Tim |
| A14 | **„Überraschung ab 100 € Einkaufswert“** (Leiste oben) ist im Shop nicht hinterlegt (0 Rabatte, kein Geschenk). | `golive-390-01-start.png` | Mario sagt, was die Überraschung ist. Dann als automatischen Rabatt bzw. Gratisartikel anlegen oder die Leiste ändern. | Mario + Tim |
| A15 | **Trusted-Shops-Siegel** im Footer verlinkt das bestehende Zertifikat. Ob es für den neuen Shop gilt und ob die Trusted-Shops-App eingebunden ist, ist per API nicht lesbar. Die Datenschutzseite beschreibt eine gemeinsame Verantwortung mit Trusted Shops. | Footer | Mario fragt bei Trusted Shops nach Umzug/Shopify-Integration. Bis das bestätigt ist, Siegel nur zeigen, wenn es gültig ist. | Mario |
| A16 | **Ausverkaufte Produkte zeigen trotzdem „Lieferzeit ca. 1–3 Werktage (DE)“.** | `golive-390-17-ausverkauft-barebells.png` | Lieferzeit-Zeile bei „Ausverkauft“ ausblenden oder in „derzeit nicht lieferbar“ ändern (Theme). | Tim |
| A17 | **Express-Checkout-Feld oben in der Kasse ist leer und grau.** Der PayPal-Button lädt in der Testumgebung nicht (Host gesperrt). Hier nicht beurteilbar. | `golive-390-15-…` | Bei der echten Testbestellung (B) mitprüfen. | Tim |

#### Kleinigkeiten

| # | Problem | Screenshot | Vorschlag |
|---|---|---|---|
| A18 | Handy-Startseite: Eine 3D-Dose läuft kurz über den Untertitel und die Buttons (Momentaufnahme der Animation). | `golive-390-01-start.png` | Mit dem 3D-Kollegen anschauen, ggf. Dose unten kleiner/weiter außen. |
| A19 | Im Warenkorb zeigt das Vorschaubild bei Sorte „Vanille“ die Haselnuss-Dose (gleiches Bild für alle Sorten). | `golive-390-11-drawer.png` | Variantenbilder zuordnen, wenn Fotos je Sorte da sind. |
| A20 | Grundpreis gleich Preis bei „Biotech Whey Shake“ (32,90 € / 32,90 €/kg) und „Nano Supps Whey Protein“ (39,90 € / 39,90 €/kg): stimmt nur, wenn die Packung genau 1 kg wiegt. | `golive-1280-03-kategorie.png` | Mario prüft Packungsgröße, sonst Grundpreis-Angabe der Variante korrigieren. |
| A21 | Konsole in der Kasse: `401 private_access_tokens` und „ViewTransition aborted“. Beides kommt von Shopify und hat keine sichtbare Wirkung. Weitere Fehler kamen nur von gesperrten Analyse-Hosts der Testumgebung. | – | Nichts tun. |

#### Was funktioniert (festgestellt)
- Kein waagerechtes Scrollen auf 390 px und 1280 px in allen getesteten Schritten.
- **Suche:** Vorschläge beim Tippen, „iso whey“ → 52 Ergebnisse (`golive-390-02/03`, `golive-1280-02/02b`).
- **Kategorie + Filter:** Wheyprotein 16 Artikel, Filter „Auf Lager“ → 14 (`golive-390-04…06`, `golive-1280-03/04/04b`).
- **Geschmacksraster + Nährwerte:** Klick auf „Vanille“ schaltet Tabelle („Geschmack: Vanille“), URL und Variante um, ohne die Seite neu zu laden (`golive-390-09/10`, `golive-1280-07/08`).
- Grundpreis (54,96 €/kg bei 908 g für 49,90 €, rechnerisch richtig), „inkl. MwSt., zzgl. Versandkosten“ und Lieferzeit stehen auf Produkt-, Kategorie- und Warenkorbseite.
- **Drawer:** öffnet nach ca. 2,5 s, Menge +/− funktioniert, Gratisversand-Balken rechnet richtig, Abholhinweis sichtbar (`golive-390-11/12`, `golive-1280-09…11`).
- **Warenkorbseite:** Rabattcode-Feld vorhanden („Rabatt“), „Versand wird an der Kasse berechnet“ (`golive-390-13`, `golive-1280-12`).
- **Abholung in der Kasse:** „Fitness- und Diätshop Rostock, Doberaner Straße 110-112, kostenlos, gewöhnlich fertig in 24 Stunden“. Bei der Rechnungsadresse ist Deutschland vorausgewählt.
- Lieferland nur Deutschland (passt zu „Lieferung nur innerhalb von Deutschland“).
- Alle Footer-Links laden (Status 200): Impressum, AGB, Widerruf, Vertrag widerrufen, Versand & Zahlung, Datenschutz, Gewährleistung, Kontakt, Blogs, Kategorien.
- Öffnungszeiten-Status auf der Kontaktseite richtig: So 12 Uhr und Mo 9 Uhr „Gerade geschlossen“, Mo 12 Uhr und 18:45 Uhr „Jetzt geöffnet · bis 19 Uhr“.
- Ladezeiten in der Cloud, ungedrosselt: Seiten 2,2–3,3 s bis „load“, Kasse ca. 5 s (Werte mit Drosselung siehe 07-speed-bugs.md).
- Alle 474 Produkte haben ein Bild und einen Preis über 0 €. Keine Entwürfe, nichts archiviert.
- 918 URL-Weiterleitungen sind schon angelegt. Passwortschutz ist aktiv. Markt „Deutschland“ ist aktiv. Standort Doberaner Str. mit lokaler Abholung ist eingerichtet.
- Altersfreigabe: Für Sportnahrung ist keine Altersabfrage nötig. Warnhinweise (z. B. Koffein, „nicht für Kinder/Schwangere“) gehören in „Hinweise & Allergene“ je Produkt. Der Abschnitt ist vorhanden, die Vollständigkeit habe ich nicht geprüft.

---

### B) Checkliste vor dem Freischalten

Admin-Basis: https://admin.shopify.com/store/1m2xbk-0k – Pfade unten hängen daran an.
Status: **erledigt** = von mir festgestellt · **prüfen** = offen.

| ✓ | Aufgabe | Wo im Admin | Wer | Status |
|---|---|---|---|---|
| ☐ | **Shopname, Shop-E-Mail, Absender, Ladenadresse** korrigieren (A4, A5) | Einstellungen > Allgemein (`/settings/general`) | Tim, Name von Mario | prüfen |
| ☐ | **Steuern / Umsatzsteuer:** Mario klärt mit Steuerberater, ob und welche Sätze (7 %/19 %) gelten. Danach einstellen. Mario ist nicht Tim: keine Kleinunternehmer-Einstellung übernehmen (A8) | Einstellungen > Steuern und Zölle (`/settings/taxes`) | Mario klärt, Tim stellt ein | prüfen |
| ☐ | **Rechnungen:** Shopify erstellt keine Rechnungen nach deutschem Recht. Rechnungs-App oder Warenwirtschaft festlegen | Einstellungen > Apps (`/settings/apps`) | Mario + Tim | prüfen |
| ☐ | **Zahlungsarten aktivieren** wie von Mario entschieden (A1): PayPal (aktiv), ggf. Shopify Payments, manuell „Vorkasse“, „Barzahlung bei Abholung“ | Einstellungen > Zahlungen (`/settings/payments`) | Mario entscheidet, Tim richtet ein | prüfen |
| ☐ | **Testzahlung (nur beschreiben, keine echten Karten):** Bei Shopify Payments unter Zahlungen > Shopify Payments > Verwalten den **Testmodus** einschalten und mit den offiziellen Shopify-Testkarten bestellen. Ohne Shopify Payments geht es über „(zu Testzwecken) Bogus Gateway“ als Anbieter. Danach Testmodus bzw. Bogus wieder aus | Einstellungen > Zahlungen | Tim | prüfen |
| ☐ | **Echte Testbestellung** (kleiner Artikel, PayPal, eigene Adresse von Tim/Mario – keine Kundendaten). Dann **stornieren und erstatten**, prüfen ob Geld zurückkommt und Storno-Mail stimmt | Bestellungen > Bestellung > Erstatten | beide | prüfen |
| ☐ | **Versandraten** in der Kasse = 4,90 € DHL, ab 55 € kostenlos; „Standard 5,99 €/Express 9,99 €“ klären (A2) | Einstellungen > Versand und Zustellung (`/settings/shipping`) | Tim | prüfen |
| ☐ | **Abholung im Laden** | Einstellungen > Versand und Zustellung > Lokale Abholung | Tim | erledigt (Kasse zeigt Abholung kostenlos, 24 h). Offen: Zahlung bar bei Abholung (A1) |
| ☐ | **Bestellbestätigungs-Mail**: Absender info@eiweissdealer24.de mit bestätigter Domain, Logo, Inhalt (Rechtstexte, Widerrufsbelehrung, Zahlungsinfos Vorkasse) per Testbestellung ansehen | Einstellungen > Benachrichtigungen | Tim, Mario liest Inhalt | prüfen |
| ☐ | **Newsletter-Vorauswahl** in der Kasse aus (A7) | Einstellungen > Checkout > Marketing-Optionen | Tim | prüfen |
| ☐ | **Checkout-Design** mit Logo und Farben (A11) | Einstellungen > Checkout > Anpassen | Tim | prüfen |
| ☐ | **Rechtstexte final:** Impressum, AGB, Widerruf + Muster-Formular, Versand & Zahlung, Datenschutz von Profi prüfen lassen (z. B. Händlerbund, IT-Recht Kanzlei, Anwalt – **keine Rechtsberatung durch uns**). Danach in **Seiten und Richtlinien** eintragen (A3, A9, A10) | Onlineshop > Seiten; Einstellungen > Richtlinien (`/settings/legal`) | Mario beauftragt, Tim trägt ein | prüfen |
| ☐ | **Widerrufs-Button**: Ablauf für Eingangsbestätigung festlegen (A9) | – | Mario + Tim | prüfen |
| ☐ | **Bestand** der 107 bzw. 41 Produkte (A6) | Produkte > Inventar (`/products/inventory`) | Mario | prüfen |
| ☐ | **Trusted Shops** Umzug/Integration klären (A15) | Einstellungen > Apps | Mario | prüfen |
| ☐ | **Cookie-Banner** an und aus DE prüfen. Footer-Link öffnet Banner (A12) | Einstellungen > Kundendatenschutz | Tim | prüfen |
| ☐ | **Google/Meta-Tracking** (Google & YouTube-, Facebook & Instagram-Kanal) erst einbinden, wenn Banner läuft. Mario entscheidet, ob es überhaupt nötig ist | Einstellungen > Apps und Vertriebskanäle | Tim, Mario entscheidet | prüfen |
| ☐ | **„Überraschung ab 100 €“** umsetzen oder Leiste ändern (A14) | Rabatte | Mario + Tim | prüfen |
| ☐ | **Kundenkonto-Login** einmal testen (A13) | Einstellungen > Kundenkonten | Tim | prüfen |
| ☐ | **Domain verbinden:** eiweissdealer24.de (und www) verbinden, als primäre Domain setzen, SSL-Zertifikat aktiv abwarten. Derzeit ist nur 1m2xbk-0k.myshopify.com primär | Einstellungen > Domains (`/settings/domains`) | Tim, DNS-Zugang von Mario | prüfen |
| ☐ | **301-Weiterleitungen alter Shop:** Es sind 918 angelegt. Stichprobe der wichtigsten alten URLs (Startseite, Top-Produkte, Kategorien, Rechtstexte) nach Domain-Umzug | Onlineshop > Navigation > URL-Weiterleitungen | Tim | prüfen (angelegt: erledigt) |
| ☐ | **Alter Shop erst abschalten, wenn** Domain, SSL, Weiterleitungen und eine echte Bestellung im neuen Shop laufen. Alte Bestellungen/Kundendaten vorher sichern | alter Shop | Mario + Tim | prüfen |
| ☐ | **Passwortschutz entfernen – als LETZTER Schritt** | Onlineshop > Einstellungen (`/online_store/preferences`) | Tim nach Freigabe durch Mario | prüfen (derzeit aktiv) |
| ☐ | **Live-Kontrolle danach:** Handy + Desktop, Bestellung bis Zahlungsseite, Rechtstexte-Links, Cookie-Banner, Google-Suche nach „eiweissdealer24“, Kontaktformular an info@ | – | beide | prüfen |

---

### C) Offene Inhalte von Mario (kurz)
Alles im Detail in `brauche-vom-kunden.md`:
- **Etikettfotos der Nährwerttabellen** für die noch offenen Sorten/Produkte (Abschnitte „Stand nach Runde 3“ und „einheitliche Tabelle: noch offen“), außerdem `fotoliste-mario.pdf`.
- **Portionsgrößen** laut Etikett (z. B. Body Attack Carb Control, Erdnussbutter, Davina Oatsnack).
- **Ja/Nein-Fragen:** GN/Davina-Quelle ausreichend? Händlerzugang Best Body? Classic Mineral Liquid = umetikettierter Vital Drink? Vast AWhey Isolate Sorte „Vanilla Ice Cream“?
- **Produktfotos:** Springseil Performance, Weider Magnesium Complex, Atlas Handmade Protein Bar (und optional weiße Dosen).
- **Neu aus diesem Test** (in `brauche-vom-kunden.md` ergänzt): Zahlarten, Versandarten/-preise, Steuer, Shopname, Bestand, „Überraschung ab 100 €“, Trusted Shops, Rechtstexte-Prüfung.

## Quellen
- Storefront-Klicktest (Playwright) 25.12.2026, Live-Theme Rot. Skripte: `/tmp/claude-0/s/705758326057/scratchpad/golive/flow.js`, `desk2.js`, `legal.js`, `misc.js`. Das Passwort kam nur aus der Umgebungsvariable.
- Admin-API nur lesend: `shop`, `deliveryProfiles`, `locations`, `markets`, `productsCount`, `pages`, `onlineStore.passwordProtection`, `urlRedirectsCount`, `ordersCount` (0), `discountNodesCount` (0), `customerAccountsV2`.
- Storefront `/products.json` (474 Produkte, 1.253 Varianten) für Verfügbarkeit, Bilder und Preise.

## Unsicher / Platzhalter
- **Zahlungsanbieter** sind per API nicht lesbar (keine Berechtigung `read_shopify_payments`). „Nur PayPal“ ist das, was die Kasse angezeigt hat. Der Kartenfeld-Host `checkout.pci.shopifyinc.com` war in der Testumgebung gesperrt.
- **Herkunft von „Standard 5,99 €/Express 9,99 €“** konnte ich nicht klären: Per API gibt es nur ein Versandprofil mit den zwei DHL-Raten.
- **Steuereinstellungen** sind per API nur teilweise lesbar. Die fehlende MwSt.-Zeile ist ein Hinweis, kein Beweis.
- Cookie-Banner, Kundenkonto-Login, PayPal-Express-Button und Benachrichtigungs-Vorlagen waren aus der Testumgebung nicht prüfbar → manuell.
- Ob Domain eiweissdealer24.de schon im Shop hinterlegt ist: Abfrage der Domainliste ging nicht (Feld veraltet). Primär ist die myshopify-Domain.

## Für Kollegen
- **shopify-spezialist:** Die Kasse weicht bei den Versandraten von `deliveryProfiles` ab, bitte im Admin nachsehen. Für A16 (Lieferzeit bei „Ausverkauft“) ist eine kleine Theme-Änderung nötig. Den Footer-Link „Mein Shop“ (© 2026) ändert man über den Shopnamen.
- **3D:** A18, Dose überdeckt auf 390 px kurz den Hero-Untertitel.
- **Texter/Recht:** Die Seite „Versand und Zahlung“ ist veraltet (X-Press, Terminal, Bar bei Lieferung). Die Datenschutzvorlage von Shopify wird in der Kasse verlinkt, nicht Marios Seite.
