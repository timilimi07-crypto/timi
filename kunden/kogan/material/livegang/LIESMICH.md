# Livegang Kogan (diese Dateien gehören NICHT in die Demo)
1. Inhaber bestätigt Zeiten, Telefon, Mail, Karte, georgische Wörter. Rechtstexte in `material/quellen-website/bau.py` einsetzen.
2. `website/js/konfig.js`: `anfrage:'mailto'`.
3. In `bau.py` das robots-Meta entfernen (404 behält es) und die Canonicals aus `canonicals.html` setzen, Demo-Hinweis im Fuß kürzen, `schema-nach-bestaetigung.json` in `LD_A` ergänzen. Dann `DEMO_URL=https://restaurant-kogan.de python3 bau.py`.
4. In `website/_headers` die Zeile `X-Robots-Tag` löschen.
5. `_redirects`, `robots.txt` und `sitemap.xml` aus diesem Ordner nach `website/` kopieren.
6. Acht alte Adressen einzeln testen, danach Checkliste in `04-seo.md`, Abschnitt 7.

**Fußzeile beim Livegang:** Den Satz „Karte und Zeiten aus öffentlichen Quellen, noch nicht bestätigt.“ und „Unverbindlicher Entwurf, keine offizielle Website des Restaurants.“ in `bau.py` entfernen, sobald der Inhaber alles bestätigt hat. Der Satz zu den Illustrationen bleibt, solange keine echten Fotos da sind.
