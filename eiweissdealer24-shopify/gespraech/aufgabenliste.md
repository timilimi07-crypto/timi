# Aufgabenliste Eiweissdealer24 (Stand 3.12.2026)

Wer: **[Tim]** machst du selbst · **[Claude]** kann ich für dich erledigen · **[Mario]** brauchst du von Mario oder dem Team

## 1. Gefunden beim Check – unbedingt vor dem Go-live ändern

- [ ] **Shopname:** Der Shop heißt intern noch „Mein Shop“. Das steht im Browser-Tab, in Bestellmails und in der Datenschutzerklärung. Ändern auf „Eiweissdealer24“ (Einstellungen → Allgemein). [Tim/Claude]
- [ ] **Shop-E-Mail:** Als Kontakt- und Absenderadresse ist noch eine private Gmail-Adresse eingetragen. Sie steht sogar öffentlich in der Datenschutzerklärung, und Kontaktformular und Bestellungen landen dort. Umstellen auf info@eiweissdealer24.de (Einstellungen → Allgemein + Benachrichtigungen). [Tim]
- [ ] **Standort:** Als Lager/Versandort ist noch eine Privatadresse eingetragen. Ändern auf Doberaner Straße 110–112, 18057 Rostock. Das zählt für Versand, Abholung im Laden und Rechnungen. [Tim]
- [ ] **Rechtstexte in Shopify:** Hinterlegt ist nur eine Datenschutzerklärung aus der Shopify-Vorlage. Es fehlen Impressum, AGB, Widerrufsbelehrung mit Muster-Widerrufsformular und Versandbedingungen. Die gehören unter Einstellungen → Richtlinien, sonst stehen sie nicht im Checkout. [Mario liefert Texte, Tim trägt ein]
- [ ] **Google Fonts lokal einbinden:** Die Schriften (Righteous, Barlow) werden von Google-Servern geladen. In Deutschland ist das ohne Einwilligung ein bekannter Abmahngrund (DSGVO). Die Schriftdateien gehören direkt ins Theme. Das macht die Seite auch etwas schneller. [Claude]

## 2. Recht & Pflichtangaben (die Dinge, die später am meisten nerven)

- [ ] **Impressum** mit Firmenname, Inhaber, Anschrift, Telefon, E-Mail und USt-IdNr. (ggf. Handelsregister). Daten von Mario. [Mario]
- [ ] **Cookie-Banner** aktivieren (Shopify „Datenschutz der Kunden“ / Consent-Banner für EU). [Tim/Claude]
- [ ] **Datenschutzerklärung** an Mario anpassen: Name, Adresse, Trusted Shops, Newsletter, Instagram-Links, Zahlungsanbieter. [Mario/Tim]
- [ ] **Grundpreis (€/kg bzw. €/l)** bei allen Produkten mit Gewicht oder Füllmenge. Das ist Pflicht nach der Preisangabenverordnung und ein Abmahn-Klassiker. Shopify kann das pro Variante („Stückpreis“). Prüfen, ob es überall gesetzt ist. [Claude]
- [ ] **Steuersätze:** Lebensmittel und Supplements meist 7 %, Fightwear und Zubehör 19 %. In Shopify per Steuer-Überschreibung für die Kategorien einstellen. Welche Produkte genau 7 % haben, klärt Mario mit seinem Steuerberater. [Mario fragen, Tim/Claude einstellen]
- [ ] **Preisangabe** überall „inkl. MwSt., zzgl. Versand“ mit Link zu den Versandkosten. [Claude prüft]
- [ ] **Lebensmittel-Pflichtangaben** auf jeder Produktseite vor dem Kauf sichtbar: Zutaten mit hervorgehobenen Allergenen, Nährwerte, Füllmenge, Verzehrempfehlung, Hersteller/Inverkehrbringer mit Anschrift. Bei Nahrungsergänzungsmitteln außerdem die Pflichthinweise („Empfohlene tägliche Verzehrmenge nicht überschreiten“, „Kein Ersatz für eine ausgewogene Ernährung“, „Außerhalb der Reichweite von Kindern aufbewahren“). Die Aufklapp-Buttons sind schon da, aber den Inhalt pro Produkt durchgehen. [Claude prüft, Liste der Lücken an Tim]
- [ ] **Werbeaussagen (Health Claims)** in Produkttexten: Herstellertexte enthalten oft nicht erlaubte Versprechen („verbrennt Fett“, „steigert Testosteron“). Kritische Sätze entschärfen. [Claude markiert, Mario entscheidet]
- [ ] **Verpackungsregister LUCID:** Online-Händler müssen registriert sein. Mario hat das wahrscheinlich schon (alter Shop), kurz bestätigen lassen. [Mario]

## 3. Shop-Technik für den Verkauf

- [ ] **Zahlungsarten:** Shopify Payments (Karte, Apple Pay, Google Pay, Klarna) und PayPal (Marios bestehendes Konto verbinden). Zahlungen gehen auf Marios Konto, also muss er die Daten eintragen. [Mario + Tim]
- [ ] **Versand:** Zonen (Deutschland, Österreich, EU), Preise, kostenloser Versand ab X € (passt das zur Topbar „Überraschung ab 100 €“?), Versanddienstleister (DHL-Geschäftskunde?). [Mario fragen, Tim einstellen]
- [ ] **Gewichte** an allen Produkten hinterlegen, falls die Versandkosten nach Gewicht gehen. [Claude]
- [ ] **Abholung im Laden** aktivieren (Local Pickup Doberaner Straße), mit Öffnungszeiten. [Tim]
- [ ] **Lagerbestand:** Wie pflegt Mario den Bestand heute (Kasse, Warenwirtschaft)? Wenn der Shop nicht verbunden ist, wird Ausverkauftes verkauft. Entweder Bestand nicht tracken oder Shopify POS bzw. eine Schnittstelle. [Mario fragen]
- [ ] **Rechnungen:** Shopify erstellt keine deutschen Rechnungen mit fortlaufender Nummer. Dafür eine Rechnungs-App einrichten. [Tim/Claude]
- [ ] **Bestell-E-Mails** (Bestätigung, Versand, Erstattung) auf Deutsch, mit Logo, Farben und Eiweissdealer mit ss. [Claude]
- [ ] **Testbestellung** komplett durchspielen: Warenkorb, Gutscheincode, Checkout, Zahlung im Testmodus, Mails, Stornierung und Erstattung. [Tim]

## 4. Domain & Umzug vom alten Shop

- [ ] **Domain-Zugang:** Bei welchem Anbieter liegt eiweissdealer24.de, und wer hat die Zugangsdaten? [Mario]
- [ ] **E-Mail-Postfächer nicht kaputt machen:** Beim Umstellen der Domain nur die Einträge für die Webseite ändern (A-Record/CNAME), die Mail-Einträge (MX) unbedingt so lassen. Sonst kommen bei Mario keine Mails mehr an. Vorher Screenshot aller DNS-Einträge machen. [Tim]
- [ ] **Weiterleitungen (301):** Die alten Shop-Adressen (Produkte, Kategorien, Blog) müssen auf die neuen Shopify-Adressen zeigen. Sonst verliert Mario seine Google-Platzierungen, und alte Links und Lesezeichen landen auf einer Fehlerseite. Die alten URLs habe ich vom Crawl noch, die Weiterleitungsliste kann ich als Import-Datei bauen. [Claude]
- [ ] **Interne Links** in Rezepten und Blogtexten, die noch auf alte Adressen zeigen, umbiegen. [Claude]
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
- [ ] **Favicon** (kleines Logo im Browser-Tab) und Teilen-Bild für WhatsApp und Instagram (Vorschau beim Link verschicken). [Claude]
- [ ] **SEO:** Seitentitel und Beschreibungen für Startseite, Kategorien und Top-Produkte, dazu Alt-Texte für Bilder. [Claude]
- [ ] **Suche testen:** Findet „Kreatin“ auch „Creatin“, „Whey“ auch „Protein“? Wenn nicht, Suchbegriffe ergänzen. [Tim testet, Claude ergänzt]
- [ ] **Footer:** Öffnungszeiten, Zahlungs-Icons, Instagram, Telefon und Adresse vollständig. [Claude]
- [ ] **Kontaktformular und Newsletter** testen: Wo kommt die Mail an? Funktioniert die Newsletter-Bestätigung (Double-Opt-in)? [Tim]
- [ ] **Preise und Varianten** stichprobenartig mit dem alten Shop abgleichen (Geschmäcker, Größen, Angebote). [Tim]
- [ ] **Echte Geräte testen:** iPhone (Safari), Android, ein älteres Handy und ein Laptop. Ruckelt das 3D? Ist alles lesbar? Ladezeit mit PageSpeed Insights prüfen. [Tim]
- [ ] **404-Seite** und leere Kategorien prüfen. [Claude]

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
