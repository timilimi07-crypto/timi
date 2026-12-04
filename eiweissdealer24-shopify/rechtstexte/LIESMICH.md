# Rechtstexte zum Einfügen in Shopify

Die Rechtstexte stehen bereits als Seiten im Shop (`/pages/agb`, `/pages/widerruf`, `/pages/datenschutz`,
`/pages/impressum`, `/pages/versand-und-zahlung`, `/pages/gewaehrleistung`) und sind im Footer verlinkt.

Shopify zeigt im **Checkout** aber zusätzlich die Texte aus *Einstellungen → Richtlinien* an.
Dort steht im Moment noch ein automatisch erzeugter Shopify-Text mit „Mein Shop“ und einer privaten
E-Mail-Adresse. Diese Felder lassen sich über die Schnittstelle nicht beschreiben, deshalb bitte einmal von Hand:

| Feld in Einstellungen → Richtlinien | Datei hier im Ordner |
|---|---|
| Rückerstattungsrichtlinie / Widerrufsbelehrung | `widerrufsbelehrung.html` |
| Datenschutzerklärung | `datenschutz.html` |
| Allgemeine Geschäftsbedingungen | `agb.html` |
| Versandrichtlinie | `versand-und-zahlung.html` |
| Impressum (Rechtlicher Hinweis) | `impressum.html` |
| Kontaktinformationen | Daten aus `impressum.html` |

So geht es am einfachsten: die passende Seite im Shop im Browser öffnen, den Text markieren, kopieren und
in das Richtlinien-Feld einfügen. Oder im Richtlinien-Editor auf „HTML anzeigen“ (`<>`) gehen und den
Inhalt der Datei einfügen.

Wichtig:
- Die Texte stammen aus dem Rechtstexte-Paket von Trusted Shops (alter Shop) und wurden für Shopify,
  die Widerrufsfunktion (seit 19.06.2026) und das Gewährleistungslabel angepasst. Am sichersten ist es,
  im Trusted-Shops-Rechtstexter einmal neu für „Shopify“ zu erzeugen und die Texte dort aktuell zu halten.
- Die Zahlarten in AGB und Versandseite müssen zu den in Shopify wirklich aktivierten Zahlarten passen.
