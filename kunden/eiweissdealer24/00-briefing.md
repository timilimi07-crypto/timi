# Briefing – Eiweissdealer24 (Folgeauftrag: Nährwerte je Geschmack)
Stand: 23.12.2026 · von: Chef

## Kunde
- Fitness- und Diätshop Rostock / Eiweissdealer24 (immer mit **ss**), eiweissdealer24.de
- Laden: Doberaner Straße 110–112, 18057 Rostock. Team: Mario (Inhaber), Manu, Franzi.
- Shopify-Store: 1m2xbk-0k.myshopify.com (Basic). Passwortschutz bleibt an bis zum Go-live.
- Live-Theme „Rot": gid://shopify/OnlineStoreTheme/213546697034 (veröffentlichen erlaubt)
- Theme „Gold": gid://shopify/OnlineStoreTheme/213761950026 (nur committen, nie veröffentlichen)
- Horizon/ABI-Theme und Abschnitt `abi-*` nicht anfassen. WEAX nicht anfassen.

## Wunsch von Manu (über Tim)
1. Wählt man auf einer Produktseite einen anderen Geschmack, soll die **Nährwerttabelle dieses Geschmacks** erscheinen (nicht immer dieselbe).
2. Produkte mit vielen Geschmacksrichtungen: Geschmäcker **als anklickbares Raster** (Kacheln), nicht untereinander gelistet.
3. Nährwerte je Geschmack **von den Herstellerseiten** recherchieren.

## Datenmodell (verbindlich für alle)
Varianten-Metafeld **`custom.naehrwerte`**, Typ **json**, eine Definition für ProductVariant (Name „Nährwerte (Geschmack)"), Storefront-Zugriff lesbar. Inhalt:
```json
{
  "bezug": "100 g",
  "portion": "30 g",
  "zeilen": [
    {"name": "Energie", "pro100": "1600 kJ / 380 kcal", "portion": "480 kJ / 114 kcal"},
    {"name": "Fett", "pro100": "6,5 g", "portion": "2,0 g"},
    {"name": "davon gesättigte Fettsäuren", "pro100": "3,0 g", "portion": "0,9 g", "einzug": true}
  ],
  "hinweis": "optional, z. B. Zubereitung",
  "quelle": "https://… (Herstellerseite)",
  "stand": "2026-12-23"
}
```
- Werte als Text in deutscher Schreibweise (Komma), genau wie beim Hersteller.
- `portion` darf fehlen (dann nur eine Spalte). Weitere Zeilen (Vitamine, Aminosäuren) erlaubt.
- Ist das Metafeld leer, zeigt das Theme weiter die bisherige Tabelle aus der Produktbeschreibung (`<p>Label:</p><table>`-Format).

## Regeln
- Nichts erfinden oder schätzen. Nicht gefundene Werte → `brauche-vom-kunden.md` (Mario fragen).
- Eigenmarke „Classic" (Vendor Eiweissdealer24): keine Herstellerseite → Werte von Mario.
- Storefront-Tests mit Playwright: Passwort nur aus Umgebungsvariable `SFPW`, nie in Dateien. Shopify-Botschutz kann headless blocken → Login per curl und Cookies übernehmen (hat beim letzten Mal funktioniert).
- Herstellerseiten sind im Netz der Sitzung erst nach Freigabe durch Tim erreichbar; WebSearch geht immer.
