# Aufgabenliste Eiweissdealer24 (Stand 6.12.2026)

Wer: **[Tim]** machst du selbst · **[Claude]** kann ich für dich erledigen · **[Mario]** brauchst du von Mario oder dem Team

## 0. Stand 6.12.2026 – was eingerichtet ist und was du noch tun musst

**Neu eingerichtet**
- Versand: DHL 4,90 € bis 54,99 €, ab 55 € kostenlos, nur Deutschland. Express und Auslandszonen entfernt.
- Abholung im Laden aktiv (kostenlos, Doberaner Straße 110–112, Hinweis mit Öffnungszeiten).
- Lagerstandort heißt jetzt „Fitness- und Diätshop Rostock“ mit Ladenadresse statt Privatadresse.
- Steuer: interne Sammlungen `intern-steuer-7` (Lebensmittel, NEM) und `intern-steuer-19` (Zubehör, Fightwear, Coaching, Fertiggetränke mit Tag `steuer-19`). Beide sind nicht im Shop sichtbar.
- Produkttexte: Heilversprechen und Dosierungen über der Herstellerangabe bei 14 Produkten entschärft (unter anderem NAC, Arginin, Vitamin C, OPC, Mönchspfeffer, Water Cut, Mental Focus, Taurin, Tribooster, Chlorella). Pflichthinweise für Nahrungsergänzungsmittel ergänzt.
- Variante „1380“ bei Oat n Whey → „1380g“.
- Theme (Rot live, Gold gespeichert): Fortschrittsbalken „Noch X € bis zum kostenlosen Versand“ im Warenkorb, mitlaufender Kaufen-Button auf Produktseiten, Favicon, Teilen-Bild für WhatsApp und Instagram.
- 3D-Startseite geprüft: Auf Handys startet sie in niedriger Qualität und regelt bei Ruckeln automatisch weiter herunter. Sie pausiert außerhalb des Bildes und respektiert „Bewegung reduzieren“.

**Deine To-dos im Shopify-Admin**
1. **Steuer 7 %:** Einstellungen → Steuern und Abgaben → Deutschland → Überschreibung hinzufügen → Sammlung „Steuer 7 % (intern – Lebensmittel)“ → 7 %. Die Einteilung von Mario oder seinem Steuerberater bestätigen lassen. Unklar sind vor allem Sirup-Konzentrate (Classic Mineral Liquid, Vital Drink Zerop), die nach meiner Einschätzung bei 7 % liegen.
2. **Rostock-Lieferung (X-Press 4,90 €) und Terminlieferung (5,90 €)** stehen im Versandtext. Einstellungen → Versand und Zustellung → Lokale Zustellung aktivieren (PLZ Rostock, 4,90 €). Für die Terminlieferung gibt es keine Standardfunktion: entweder als zweite Rate anlegen oder aus dem Versandtext streichen.
3. **Gutschein:** Das Produkt „Gutschein“ ist ein normales Produkt mit 19 % MwSt. Ein Mehrzweckgutschein darf beim Verkauf nicht versteuert werden. Shopify-Geschenkgutscheine aktivieren (Produkte → Geschenkgutscheine). Danach lege ich den neuen Gutschein an, und der alte wird archiviert.
4. **Checkout-Design:** Einstellungen → Checkout → Anpassen: Logo, Farbe Rot (#ee2838) oder Gold (#d4ad57), dunkler Kopfbereich. Das geht nicht per Schnittstelle.
5. **Richtlinien einfügen** (Impressum, AGB, Widerruf, Versand, Datenschutz) aus `rechtstexte/` unter Einstellungen → Richtlinien.
6. **Shopname und Shop-E-Mail** ändern (Einstellungen → Allgemein).
7. **Cookie-Banner** aktivieren (Einstellungen → Datenschutz der Kunden).
8. **Newsletter:** Double-Opt-in einschalten (Einstellungen → Kundenkonten / Marketing).
9. **Zahlungsarten** genau wie im Versandtext: Vorkasse, PayPal, PayPal Rechnungskauf, Barzahlung bei Abholung.
10. **Widerrufs-Bestätigung:** Die Bestellbestätigungs-Mail muss die Widerrufsbelehrung samt Formular enthalten oder darauf verlinken.
11. **Trusted Shops** mit der echten Domain verbinden.
12. **Testbestellung** komplett durchspielen.
13. **Suche:** In der App „Search & Discovery“ Synonyme anlegen: Kreatin = Creatin = Creatine, Eiweiß = Protein = Whey.
14. **Big Zone Buffered Vitamin C:** Nährwerte und Zutaten fehlen („siehe Download“). Nachtragen oder das Produkt bis dahin auf Entwurf setzen.
15. **Mario:** Bei vielen Produkten empfiehlt „Unsere Einnahmeempfehlung“ mehr als der Hersteller. Das ist bei Nahrungsergänzungsmitteln riskant. Entweder streicht Mario diese Abschnitte, oder ich stelle sie auf Wunsch überall auf „Wie die vom Hersteller“ um.

## 1. Gefunden beim Check – unbedingt vor dem Go-live ändern

- [ ] **Shopname:** Der Shop heißt intern noch „Mein Shop“. Das steht im Browser-Tab, in Bestellmails und in der Datenschutzerklärung. Ändern auf „Eiweissdealer24“ (Einstellungen → Allgemein). [Tim/Claude]
- [ ] **Shop-E-Mail:** Als Kontakt- und Absenderadresse ist noch eine private Gmail-Adresse eingetragen. Sie steht sogar öffentlich in der Datenschutzerklärung, und Kontaktformular und Bestellungen landen dort. Umstellen auf info@eiweissdealer24.de (Einstellungen → Allgemein + Benachrichtigungen). [Tim]
- [x] **Standort:** Als Lager/Versandort ist noch eine Privatadresse eingetragen. Ändern auf Doberaner Straße 110–112, 18057 Rostock. Das zählt für Versand, Abholung im Laden und Rechnungen. [Tim] ✅ Erledigt 6.12.: Ladenadresse eingetragen, Privatadresse entfernt.
- [ ] **Rechtstexte in Shopify:** Hinterlegt ist nur eine Datenschutzerklärung aus der Shopify-Vorlage. Es fehlen Impressum, AGB, Widerrufsbelehrung mit Muster-Widerrufsformular und Versandbedingungen. Die gehören unter Einstellungen → Richtlinien, sonst stehen sie nicht im Checkout. [Mario liefert Texte, Tim trägt ein]
- [x] **Google Fonts lokal einbinden:** Die Schriften (Righteous, Barlow) werden von Google-Servern geladen. In Deutschland ist das ohne Einwilligung ein bekannter Abmahngrund (DSGVO). Die Schriftdateien gehören direkt ins Theme. Das macht die Seite auch etwas schneller. [Claude] ✅ Erledigt: Schriften liegen im Theme.

## 2. Recht & Pflichtangaben (die Dinge, die später am meisten nerven)

- [ ] **Impressum** mit Firmenname, Inhaber, Anschrift, Telefon, E-Mail und USt-IdNr. (ggf. Handelsregister). Daten von Mario. [Mario]
- [ ] **Cookie-Banner** aktivieren (Shopify „Datenschutz der Kunden“ / Consent-Banner für EU). [Tim/Claude]
- [ ] **Datenschutzerklärung** an Mario anpassen: Name, Adresse, Trusted Shops, Newsletter, Instagram-Links, Zahlungsanbieter. [Mario/Tim]
- [x] **Grundpreis (€/kg bzw. €/l)** bei allen Produkten mit Gewicht oder Füllmenge. Das ist Pflicht nach der Preisangabenverordnung und ein Abmahn-Klassiker. Shopify kann das pro Variante („Stückpreis“). Prüfen, ob es überall gesetzt ist. [Claude] ✅ Erledigt: an allen Varianten gesetzt, im Shop sichtbar (z. B. 45,80 €/kg).
- [x] **Steuersätze:** Lebensmittel und Supplements meist 7 %, Fightwear und Zubehör 19 %. In Shopify per Steuer-Überschreibung für die Kategorien einstellen. Welche Produkte genau 7 % haben, klärt Mario mit seinem Steuerberater. [Mario fragen, Tim/Claude einstellen] ✅ Vorbereitet 6.12.: interne Sammlungen „Steuer 7 %“ (388 Produkte) und „Steuer 19 %“ (84 Produkte). Fertiggetränke haben den Tag steuer-19. Override setzt du im Admin (siehe Abschnitt 0).
- [x] **Preisangabe** überall „inkl. MwSt., zzgl. Versand“ mit Link zu den Versandkosten. [Claude prüft] ✅ Erledigt.
- [x] **Lebensmittel-Pflichtangaben** auf jeder Produktseite vor dem Kauf sichtbar: Zutaten mit hervorgehobenen Allergenen, Nährwerte, Füllmenge, Verzehrempfehlung, Hersteller/Inverkehrbringer mit Anschrift. Bei Nahrungsergänzungsmitteln außerdem die Pflichthinweise („Empfohlene tägliche Verzehrmenge nicht überschreiten“, „Kein Ersatz für eine ausgewogene Ernährung“, „Außerhalb der Reichweite von Kindern aufbewahren“). Die Aufklapp-Buttons sind schon da, aber den Inhalt pro Produkt durchgehen. [Claude prüft, Liste der Lücken an Tim] ✅ Teilweise: Texte geprüft, Pflichthinweise ergänzt. Offene Punkte siehe Abschnitt 0.
- [x] **Werbeaussagen (Health Claims)** in Produkttexten: Herstellertexte enthalten oft nicht erlaubte Versprechen („verbrennt Fett“, „steigert Testosteron“). Kritische Sätze entschärfen. [Claude markiert, Mario entscheidet] ✅ Erledigt 6.12. bei 14 Produkten (Heilversprechen raus, Dosierung auf Herstellerangabe). Rest: Mario sollte „Unsere Einnahmeempfehlung“ durchsehen.
- [ ] **Verpackungsregister LUCID:** Online-Händler müssen registriert sein. Mario hat das wahrscheinlich schon (alter Shop), kurz bestätigen lassen. [Mario]

## 3. Shop-Technik für den Verkauf

- [ ] **Zahlungsarten:** Shopify Payments (Karte, Apple Pay, Google Pay, Klarna) und PayPal (Marios bestehendes Konto verbinden). Zahlungen gehen auf Marios Konto, also muss er die Daten eintragen. [Mario + Tim]
- [x] **Versand:** Zonen (Deutschland, Österreich, EU), Preise, kostenloser Versand ab X € (passt das zur Topbar „Überraschung ab 100 €“?), Versanddienstleister (DHL-Geschäftskunde?). [Mario fragen, Tim einstellen] ✅ Erledigt 6.12.: DHL 4,90 €, ab 55 € kostenlos, nur Deutschland (passt zu den Versandbedingungen).
- [x] **Gewichte** an allen Produkten hinterlegen, falls die Versandkosten nach Gewicht gehen. [Claude] ✅ Nicht nötig: Versand ist pauschal, nicht nach Gewicht.
- [x] **Abholung im Laden** aktivieren (Local Pickup Doberaner Straße), mit Öffnungszeiten. [Tim] ✅ Erledigt 6.12.: aktiv, Hinweis mit Adresse und Öffnungszeiten.
- [ ] **Lagerbestand:** Wie pflegt Mario den Bestand heute (Kasse, Warenwirtschaft)? Wenn der Shop nicht verbunden ist, wird Ausverkauftes verkauft. Entweder Bestand nicht tracken oder Shopify POS bzw. eine Schnittstelle. [Mario fragen]
- [ ] **Rechnungen:** Shopify erstellt keine deutschen Rechnungen mit fortlaufender Nummer. Dafür eine Rechnungs-App einrichten. [Tim/Claude]
- [ ] **Bestell-E-Mails** (Bestätigung, Versand, Erstattung) auf Deutsch, mit Logo, Farben und Eiweissdealer mit ss. [Claude]
- [ ] **Testbestellung** komplett durchspielen: Warenkorb, Gutscheincode, Checkout, Zahlung im Testmodus, Mails, Stornierung und Erstattung. [Tim]

## 4. Domain & Umzug vom alten Shop

- [ ] **Domain-Zugang:** Bei welchem Anbieter liegt eiweissdealer24.de, und wer hat die Zugangsdaten? [Mario]
- [ ] **E-Mail-Postfächer nicht kaputt machen:** Beim Umstellen der Domain nur die Einträge für die Webseite ändern (A-Record/CNAME), die Mail-Einträge (MX) unbedingt so lassen. Sonst kommen bei Mario keine Mails mehr an. Vorher Screenshot aller DNS-Einträge machen. [Tim]
- [x] **Weiterleitungen (301):** Die alten Shop-Adressen (Produkte, Kategorien, Blog) müssen auf die neuen Shopify-Adressen zeigen. Sonst verliert Mario seine Google-Platzierungen, und alte Links und Lesezeichen landen auf einer Fehlerseite. Die alten URLs habe ich vom Crawl noch, die Weiterleitungsliste kann ich als Import-Datei bauen. [Claude] ✅ Erledigt: rund 970 Weiterleitungen angelegt.
- [x] **Interne Links** in Rezepten und Blogtexten, die noch auf alte Adressen zeigen, umbiegen. [Claude] ✅ Erledigt.
- [ ] **Daten aus dem alten Shop:** Kundenkonten, Bestellhistorie, Newsletter-Abonnenten (nur mit Nachweis der Einwilligung), offene Gutscheine. Was soll mit? [Mario fragen]
- [ ] **Go-live-Zeitpunkt:** Mitten im Weihnachtsgeschäft umzustellen ist riskant. Entweder bewusst noch vor Mitte Dezember oder ruhig im Januar. [mit Mario abstimmen]
- [ ] **Am Go-live-Tag:** Passwortschutz raus, Domain verbinden, SSL abwarten, Testbestellung live, Trusted-Shops-Siegel prüfen (funktioniert erst mit der echten Domain), alter Shop in den Wartungsmodus. [Tim]

## 5. Design & Inhalte

- [ ] **3D-Dosen:** Entscheiden, ob echte Fotos als schwebende Bilder oder neue Fotos von Mario (gerade von vorne, heller Hintergrund, gutes Licht, zusätzlich schräg von oben für den Deckel). [Tim entscheidet]
- [ ] **Rot oder Gold:** Entscheidung von Mario. Bei Gold die Farben der Eigenmarken-Kapitel noch anpassen. [Mario, dann Claude]
- [ ] **Foto von Manu** für die Team-Seite. [Mario]
- [ ] **Original-Schriftdatei** von der Visitenkarte, falls vorhanden. [Mario]
- [ ] **Body Attack Iso Whey Drink:** echtes Produktbild statt Platzhalter. [Claude sucht oder Mario fotografiert]
- [ ] **Produkte mit sehr kurzer Beschreibung** ausbauen. [Claude]
- [ ] **Bildqualität:** Manche Produktbilder aus dem alten Shop sind klein (zum Beispiel 400 px breit). Die wichtigsten Bestseller in hoher Auflösung besorgen. [Claude sucht, Mario liefert eventuell Fotos]
- [x] **Favicon** (kleines Logo im Browser-Tab) und Teilen-Bild für WhatsApp und Instagram (Vorschau beim Link verschicken). [Claude] ✅ Erledigt 6.12.: Favicon und Teilen-Bild (Rot und Gold).
- [ ] **SEO:** Seitentitel und Beschreibungen für Startseite, Kategorien und Top-Produkte, dazu Alt-Texte für Bilder. [Claude]
- [ ] **Suche testen:** Findet „Kreatin“ auch „Creatin“, „Whey“ auch „Protein“? Wenn nicht, Suchbegriffe ergänzen. [Tim testet, Claude ergänzt]
- [ ] **Footer:** Öffnungszeiten, Zahlungs-Icons, Instagram, Telefon und Adresse vollständig. [Claude]
- [ ] **Kontaktformular und Newsletter** testen: Wo kommt die Mail an? Funktioniert die Newsletter-Bestätigung (Double-Opt-in)? [Tim]
- [ ] **Preise und Varianten** stichprobenartig mit dem alten Shop abgleichen (Geschmäcker, Größen, Angebote). [Tim]
- [ ] **Echte Geräte testen:** iPhone (Safari), Android, ein älteres Handy und ein Laptop. Ruckelt das 3D? Ist alles lesbar? Ladezeit mit PageSpeed Insights prüfen. [Tim]
  - Checkliste pro Gerät (iPhone Safari, Android Chrome, iPad hochkant und quer, älteres Handy):
    1. Startseite langsam ganz nach unten scrollen. Bleibt das 3D flüssig? Tauchen die Produkt-Kapitel nacheinander auf, ohne lange schwarze Lücke?
    2. Menü öffnen, Unterkategorie antippen, Suche nach „whey“.
    3. Kategorie öffnen, Filter benutzen, ein Produkt antippen.
    4. Produktseite: Geschmack und Größe wählen. Läuft der Kaufen-Button beim Scrollen unten mit? Öffnen sich die Nährwerte?
    5. In den Warenkorb legen: Erscheint der Balken „Noch X € bis kostenlos“, und stimmt er nach dem Ändern der Menge?
    6. Bis zur Kasse gehen (Testmodus), Cookie-Banner und Newsletter-Formular prüfen.
    7. PageSpeed Insights (pagespeed.web.dev) nach dem Go-live für Startseite und eine Produktseite laufen lassen.
  - ✅ **Automatischer Test 10.12.2026** (Claude, Browser-Simulation iPhone 13, iPhone SE, Pixel 7, iPad hochkant und quer): Startseite, Kategorie, Produkt, Suche, Warenkorb, Kontakt und 404 laden fehlerfrei. Variantenwahl, mitlaufender Kaufen-Button, Warenkorb und Versandbalken funktionieren. Gleich behoben: Warenkorb öffnet sich jetzt nach „In den Warenkorb“ automatisch, „Inkl. Zollgebühren und Steuern“ heißt jetzt „Inkl. MwSt.“, auf dem iPhone SE ließ sich die Startseite 2 px seitlich verschieben. Offen bleiben nur Kleinigkeiten: einige kleine Tipp-Ziele (Bild-Punkte am Produktfoto, Link „Versandkosten“). Der Test ersetzt keinen echten Gerätetest, weil das 3D-Ruckeln und Safari-Eigenheiten nur auf echter Hardware sichtbar sind.
- ✅ **Design-Check mit Impeccable 10.12.2026** (Bewertung 26 von 40, „solide, aber ungleichmäßig“). Gleich umgesetzt und live (Gold-Theme nur gespeichert):
  - Bessere Lesbarkeit: rote Überschriften-Zeilen, graue Texte und Preis-Buttons der Produkt-Szenen haben jetzt genug Kontrast. Tastatur-Fokus ist deutlich sichtbar.
  - Preise größer: 15 px auf Produktkarten, 22 px fett auf der Produktseite. Hinweis „inkl. MwSt.“ 13 px statt 12 px.
  - „Jetzt zum Checkout“ ist jetzt ein umrandeter Zweitbutton, damit er nicht mit „In den Warenkorb“ konkurriert. Im Warenkorb steht „Zur Kasse“ statt „Auschecken“, „an der Kasse“ statt „beim Checkout“.
  - Größere Tipp-Flächen: Bild-Punkte am Produktfoto, Link „Versandkosten“, Button „Filtern“.
  - „Jetzt geöffnet / geschlossen“ rechnet immer mit deutscher Zeit, auch wenn die Uhr des Besuchers anders eingestellt ist.
  - Coaching-Kacheln auf kleinen Handys ohne hässliche Silbentrennung.
  - Oat'n Whey: Erdbeer-Bild und „Erdbeere“ entfernt (nicht lieferbar), Foto wechselt jetzt mit der Geschmacksauswahl.
- [ ] **Shopname ändern** (wichtigster Punkt aus dem Design-Check): In jedem Browser-Tab und bei Google steht noch „Mein Shop“. Admin → Einstellungen → Allgemein → Shopname „Eiweissdealer24“. [Tim]
- [x] **Varianten-Fotos zuordnen:** Erledigt (10.12.2026) bei rund 70 Produkten, wo das Foto eindeutig zum Geschmack/zur Farbe passte (Shaker, Handschuhe, Whey, BCAA, Riegel, Saucen usw.). Bei Oat'n Whey das falsche Erdbeer-Foto entfernt. Ausgelassen, weil nicht eindeutig: Atlas-Riegel, Low-Sugar-Cookies, Smart Shake Reforce, Battle Whey, GN Base, Hot Blood, Protein Block, Wristguard, ON Gold Standard, Clear Water, Hydration, V8, Pre-Workout, Epic Juice, Protein Cream, HBN, Classic Premium (WhatsApp-Fotos), Classic Amino Liquid, Eiweissdealer-Shaker weiß. Diese bei Bedarf von Hand im Admin zuordnen. [Mario/Tim]
- [ ] **Filter in Kategorien:** Bisher nur „Verfügbarkeit“ und „Preis“. Hersteller, Produktart (Whey, Isolat, Vegan) und Geschmack als Filter in der App „Search & Discovery“ einschalten. [Tim, 5 Minuten]
- [x] **Sortierung in Kategorien:** Erledigt (10.12.2026): alle 76 Kategorien auf „Bestseller“. Hinweis: Solange es keine Verkäufe gibt, ist die Reihenfolge noch zufällig; sie wird mit den ersten Bestellungen sinnvoll.
- [x] **Design-Ideen umgesetzt (10.12.2026, bitte von Mario ansehen):** Einzeiler im Hero über den Buttons (im Theme-Editor unter „Satz über den Buttons“ änderbar); auf jeder Produktseite „Auch im Laden: Doberaner Str. 110–112, Rostock · Beratung 0381 – 203 38 71“; Kontaktseite mit Karte „Komm vorbei“ (Live-Öffnungsstatus, Adresse, Zeiten, Route planen, Anrufen) über dem Formular; Startseite kürzer: Produkt-Showcase auf dem Handy rund 1,4 Bildschirme kürzer, „Was ist dein Ziel?“ direkt nach dem Coaching statt nach der Eigenmarke.
- [ ] **Noch offene Design-Ideen:** Hauptmenü von 10 auf ca. 5 Punkte bündeln, „Überraschung ab 100 €“ konkret benennen. Hinweis: Echte „Abholung im Laden“ im Checkout muss Tim unter Einstellungen → Versand und Zustellung → Abholung vor Ort aktivieren. [Mario/Tim]
- [x] **404-Seite** und leere Kategorien prüfen. [Claude] ✅ Erledigt: mit Button und Produktempfehlungen.

## 6. Mit Mario klären (Fragen gesammelt für ein Gespräch)

1. Rot oder Gold?
2. Foto von Manu, Schriftdatei, Rechtstexte und Impressum-Daten (inkl. USt-IdNr.)
3. Domain-Anbieter und Zugang, wer betreut die E-Mail-Postfächer?
4. Zahlungsarten und PayPal-Konto, Versanddienstleister, Versandkosten, Grenze für kostenlosen Versand
5. Bestand: Wie wird er heute gepflegt, und wer pflegt künftig die Produkte?
6. Steuersätze: welche Produkte 7 %, welche 19 %?
7. Was aus dem alten Shop mit soll (Kunden, Newsletter, Gutscheine)?
8. Wunschtermin für den Go-live
9. Shopify-Konto: Wer wird Inhaber, und wer zahlt das Abo? Der Shop sollte am Ende auf Mario laufen, du bekommst einen Mitarbeiter-Zugang.

## 7. Geschäftliches (für dich)

- [ ] **Angebot/Vertrag** schreiben: Leistungsumfang, Preis, Zahlungsplan (zum Beispiel 50 % bei Auftrag, 50 % bei Go-live), Anzahl der Änderungsrunden, Abnahme, Stundensatz für Extras. [Tim, Claude hilft]
- [ ] **Wichtig im Vertrag:** Für die Richtigkeit der Rechtstexte, Preise und Produktangaben ist Mario verantwortlich, nicht du. Das schützt dich vor Abmahnungs-Ärger.
- [ ] **Laufende Betreuung** als Monatspaket anbieten (Updates, neue Produkte, kleine Änderungen, Saison-Aktionen).
- [ ] **Gewerbe und Steuer:** Für Rechnungen brauchst du ein angemeldetes Gewerbe (oder eine freiberufliche Tätigkeit). Die Kleinunternehmerregelung prüfen. [Tim]
- [ ] **Übergabe:** Kurze Anleitung fürs Team (Produkt anlegen, Bild tauschen, Bestellung bearbeiten, Angebot einstellen), am besten mit Screenshots. [Claude]
- [ ] **Shop-Inhaberschaft** an Mario übertragen, sobald der Vertrag steht. Erst danach, damit deine Arbeit gesichert ist.
- [ ] **Portfolio:** Vorher/Nachher-Screenshots, und fragen, ob du das Projekt als Referenz zeigen darfst.

## 8. Nach dem Go-live (erste 2 Wochen)

- [ ] Google Search Console einrichten, Sitemap einreichen, 404-Fehler beobachten und Weiterleitungen nachziehen
- [ ] Google-Unternehmensprofil, Instagram-Bio und Trusted Shops auf den neuen Shop verlinken
- [ ] Erste echte Bestellungen mit Mario zusammen anschauen (Mails, Versand, Rechnung)
- [ ] Optional: Google Shopping / Merchant Center, Instagram-Shop, Bewertungsmails nach dem Kauf
