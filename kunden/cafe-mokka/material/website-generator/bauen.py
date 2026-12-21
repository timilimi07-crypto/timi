# -*- coding: utf-8 -*-
"""Erzeugt die statische Demo-Website von Café Mokka nach ../../website/.
Aufruf:  python3 bauen.py
Texte: 04-texte.md (wörtlich) · SEO: 04-seo.md · Design: 03-design.md (HANDGEMACHT)."""
import datetime, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from teile import *

ZIEL = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "..", "website"))
heute = datetime.date.today()
KW = heute.isocalendar()[1]   # statischer Startwert; die Seite rechnet die KW live nach

def schreibe(pfad, html):
    p = os.path.join(ZIEL, pfad)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(html)
    print("geschrieben:", p)

def ld(obj):
    return '<script type="application/ld+json">\n' + json.dumps(obj, ensure_ascii=False, indent=2) + '\n</script>\n'

LD_CAFE = {
  "@context": "https://schema.org",
  "@type": ["CafeOrCoffeeShop", "Restaurant"],
  "@id": "https://cafe-mokka-hro.de/#cafe",
  "name": "Café Mokka",
  "alternateName": "Café Mokka – Bistro | Events | Catering",
  "description": "Mittagscafé im Beginenhof in der Südstadt Rostock: wöchentlich wechselnder pflanzlicher Mittagstisch, Kaffee, hausgemachter Kuchen, Crêpes und Waffeln. Kleine Events im Café und Catering außer Haus.",
  "url": "https://cafe-mokka-hro.de/",
  "telephone": "+49 178 4080619",
  "email": "kontakt.cafemokka@mail.de",
  "address": {"@type": "PostalAddress", "streetAddress": "Ernst-Haeckel-Straße 1", "postalCode": "18059", "addressLocality": "Rostock", "addressRegion": "Mecklenburg-Vorpommern", "addressCountry": "DE"},
  "areaServed": {"@type": "City", "name": "Rostock"},
  "servesCuisine": ["Pflanzliche Küche", "Café", "Kuchen"],
  "hasMenu": "https://cafe-mokka-hro.de/#wochenkarte",
  "acceptsReservations": True,
  "openingHoursSpecification": [
    {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "11:30", "closes": "17:30"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "12:30", "closes": "17:30"}
  ],
  "amenityFeature": {"@type": "LocationFeatureSpecification", "name": "Sonnenterrasse", "value": True},
  "makesOffer": [
    {"@type": "Offer", "itemOffered": {"@type": "Service", "@id": "https://cafe-mokka-hro.de/catering/#service", "name": "Pflanzliches Catering außer Haus", "url": "https://cafe-mokka-hro.de/catering/"}},
    {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Kleine Veranstaltungen im Café", "url": "https://cafe-mokka-hro.de/events/"}}
  ]
}
LD_CATERING = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://cafe-mokka-hro.de/catering/#service",
  "name": "Pflanzliches Catering außer Haus",
  "serviceType": "Catering",
  "description": "Pflanzliches Catering mit individueller Auswahl der Speisen, zum Beispiel als Buffet oder mit Grillgemüse.",
  "url": "https://cafe-mokka-hro.de/catering/",
  "provider": {"@id": "https://cafe-mokka-hro.de/#cafe"},
  "areaServed": {"@type": "City", "name": "Rostock"}
}
OG_T = "Café Mokka – pflanzlich gekocht im Beginenhof"
OG_D = "Wöchentlich wechselnder pflanzlicher Mittagstisch, Kuchen, Events und Catering in der Südstadt Rostock."

ZEITEN_TABELLE = '''<table class="zeiten" data-zeiten>
          <caption class="sr">Öffnungszeiten Café Mokka</caption>
          <tbody>
          <tr data-tag="1" class="zu"><th scope="row">Montag</th><td>geschlossen</td></tr>
          <tr data-tag="2"><th scope="row">Dienstag</th><td>11:30 – 17:30</td></tr>
          <tr data-tag="3"><th scope="row">Mittwoch</th><td>11:30 – 17:30</td></tr>
          <tr data-tag="4"><th scope="row">Donnerstag</th><td>11:30 – 17:30</td></tr>
          <tr data-tag="5"><th scope="row">Freitag</th><td>11:30 – 17:30</td></tr>
          <tr data-tag="6"><th scope="row">Samstag</th><td>12:30 – 17:30</td></tr>
          <tr data-tag="0" class="zu"><th scope="row">Sonntag</th><td>geschlossen</td></tr>
          </tbody>
        </table>'''

# =====================================================================
# STARTSEITE
# =====================================================================
def startseite():
    r = ""
    h = head(r, "Café Mokka Rostock – pflanzlicher Mittagstisch Südstadt",
             "Mittagscafé im Beginenhof, Südstadt Rostock: jede Woche ein neues pflanzliches Gericht, Kaffee, hausgemachter Kuchen, Crêpes. Di–Fr ab 11:30.",
             OG_T, OG_D, ld(LD_CAFE))
    body = f'''
<body>
{SVG_DEFS}
{kopf(r, "start")}

<main id="start">
  <span id="inhalt"></span>
  <!-- HERO · Station: Unterstrich → Kräuterzweig -->
  <section class="hero" aria-labelledby="h1">
    <div class="wrap">
      <div>
        <h1 id="h1"><span class="kicker">Mittagstisch im Beginenhof · Südstadt Rostock</span><span class="zeile">Pflanzlich</span><span class="zeile"><em class="anker" data-anker>gekocht.</em></span></h1>
        <p class="vs-tag">Überschrift = Textvorschlag</p>
        <p class="lead">Seit Mai 2026 kocht Café Mokka im Beginenhof in der Rostocker Südstadt pflanzlich: jede Woche ein neues warmes Mittagsgericht, dazu Kaffee, hausgemachter Kuchen, Crêpes und Waffeln. Kleine Events feiern Sie bei uns, mit dem Catering kommen wir zu Ihnen.</p>
        <div class="ctas">
          <a class="btn" href="#wochenkarte">Wochenkarte ansehen</a>
          <a class="btn hell" href="#anfrage">Event oder Catering anfragen</a>
        </div>
      </div>
      {ill("zweig", note="frische Kräuter <svg class=\"pfeil-hand\" viewBox=\"0 0 20 20\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 4 C8 8 12 11 16 16 M8 16.5 C11 16.3 14 16.2 16.4 16.2 C16.3 13 16.4 10.5 16.6 8\"/></svg>")}
    </div>
  </section>

  <!-- VOM FELD · Station: Möhre -->
  <section class="sec feld" id="feld" aria-labelledby="h-feld">
    <div class="wrap zwei dreh">
      {ill("moehre")}
      <div>
        <p class="eyebrow">vom Feld nebenan</p>
        <h2 id="h-feld">Gemüse mit <em>Herkunft.</em></h2>
        <p class="text-m">Gemüse und Kräuter für unsere Küche kommen von einer Bäuerin aus der Umgebung. Gekocht wird hier im Café, von Hand. {F("[PRÜFEN]")} Und weil das Mittagessen jede Woche wechselt, lohnt sich der zweite Besuch.</p>
        <p class="zitat-hand">{VS("Pflanzlich, regional und so lecker, dass niemand etwas vermisst.")}</p>
      </div>
    </div>
  </section>

  <!-- WOCHENKARTE · Station: dampfende Schüssel -->
  <section class="sec woche" id="wochenkarte" aria-labelledby="h-woche">
    <div class="wrap zwei">
      <div>
        <p class="eyebrow">Mittagstisch · Di bis Fr ab 11:30 {F("[PRÜFEN: Nordkurier nennt Di–Sa]")}</p>
        <h2 id="h-woche">Diese <em>Woche</em> im Topf.</h2>
        <div class="karte" data-karte>
          <h3>Wochenkarte <span class="kw" data-kw>KW {KW}</span></h3>
          <!-- ======= HIER PFLEGEN: jede Woche nur diese drei Zeilen ändern ======= -->
          <ul class="posten">
            <li><span class="tag schreib">warm</span><span class="was schreib">{F("[FEHLT: Gericht der Woche]")}<small>{F("[FEHLT: kurze Beschreibung, Allergene]")}</small></span><span class="preis schreib">{F("[FEHLT: Preis]")}</span></li>
            <li><span class="tag schreib">dazu</span><span class="was schreib">Sandwiches, Salate oder Wraps<small>je nach Woche</small></span><span class="preis schreib">{F("[FEHLT: Preis]")}</span></li>
            <li><span class="tag schreib">süß</span><span class="was schreib">Kuchen, Crêpes &amp; Waffeln<small>hausgemacht</small></span><span class="preis schreib">{F("[FEHLT: Preis]")}</span></li>
          </ul>
          <!-- ======= ENDE PFLEGEN ======= -->
          <div class="karte-fuss"><span>Alles pflanzlich zubereitet.</span><a class="krit" href="{TEL}">Tisch reservieren: {TEL_TXT}</a></div>
          <div class="ring" aria-hidden="true"></div>
        </div>
        <!-- Pflege-Hinweis: nur Demo, vor Livegang löschen -->
        <p class="pflege"><b>Für Sie, Frau Wunderlich:</b> Diese Karte ändern Sie montags in zwei Minuten, nur drei Zeilen. Später geht das auch per Formular oder Google-Tabelle.</p>
      </div>
      {ill("schuessel")}
    </div>
  </section>

  <!-- CAFÉ · Station: Tasse -->
  <section class="sec cafe" id="cafe" aria-labelledby="h-cafe">
    <div class="wrap zwei dreh">
      {ill("tasse")}
      <div>
        <p class="eyebrow">Kaffee &amp; Kuchen · Di bis Sa</p>
        <h2 id="h-cafe">Zeit für <em>Mokka.</em></h2>
        <p class="text-m">Nach dem Mittag noch sitzen bleiben? Gern. Es gibt duftenden Kaffee, Mokka, hausgemachten Kuchen und frische Crêpes und Waffeln.</p>
        <ul class="kacheln">
          <li class="kachel"><h3>Kaffee &amp; Mokka</h3><p>{F("[FEHLT: Preis]")}</p></li>
          <li class="kachel"><h3>Hausgemachter Kuchen</h3><p>wechselnd {F("[PRÜFEN: wechselt die Auswahl?]")} {F("[FEHLT: Preis]")}</p></li>
          <li class="kachel"><h3>Frische Crêpes</h3><p>{F("[FEHLT: Preis]")}</p></li>
          <li class="kachel"><h3>Waffeln</h3><p>{F("[FEHLT: Preis]")}</p></li>
        </ul>
        <figure class="polaroid"><div>{F("[FEHLT: Foto vom Kuchentresen]")}</div><figcaption>unser Tresen</figcaption></figure>
      </div>
    </div>
  </section>

  <!-- WOHNZIMMER · Station: Sonne -->
  <section class="sec wohnzimmer" id="wohnzimmer" aria-labelledby="h-wohn">
    <div class="wrap zwei">
      <div>
        <p class="eyebrow">ein Wohnzimmer fürs Viertel</p>
        <h2 id="h-wohn">Kommen Sie zum</h2>
        <ul class="verben" data-verben>
          <li>Genießen<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="{KRINGEL[0]}"/></svg></li>
          <li>Austauschen<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="{KRINGEL[1]}"/></svg></li>
          <li>Arbeiten<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="{KRINGEL[2]}"/></svg></li>
          <li>Feiern<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="{KRINGEL[3]}"/></svg></li>
        </ul>
        <p class="text-m">Ob Mittagspause, Laptop-Nachmittag oder Kaffee mit der Nachbarin: Im Mokka ist Platz für alles davon.</p>
        <div class="fakten">
          <div class="fakt"><b>70&nbsp;m²</b><span>Gastraum</span></div>
          <div class="fakt"><b>50&nbsp;m²</b><span>Sonnenterrasse</span></div>
        </div>
        <blockquote><p>„Seit der Eröffnung rennen mir die Leute die Bude ein.“</p><cite>Julia Wunderlich, Inhaberin, im Nordkurier (2026) {F("[PRÜFEN: genaues Artikeldatum; Inhaberin fragen, ob sie das Zitat auf ihrer Seite möchte]")}</cite></blockquote>
      </div>
      {ill("sonne", note="50 m² Sonne", note_style="right:-2%;bottom:-2%;left:auto")}
    </div>
  </section>

  <!-- EVENTS & CATERING · Stationen: Wimpelkette, Picknickkorb -->
  <section class="sec events" id="events" aria-labelledby="h-ev">
    <div class="wrap">
      <p class="eyebrow">Bistro | Events | Catering</p>
      <h2 id="h-ev">Feiern Sie bei uns – <em>oder wir kommen zu Ihnen.</em></h2>
      <div class="ev-grid">
        <div class="ev-karte">
          {ill("wimpel")}
          <h3>Events im Café</h3>
          <p>Kleine Veranstaltungen im Café sind auf Anfrage möglich. Sie erzählen uns, was Sie feiern, wir kümmern uns um das pflanzliche Essen.</p>
          <ul class="haken">
            <li>Beispiele: {VS("Geburtstag, Teamessen, Familienfeier")}</li>
            <li>{VS("Termine früh anfragen, die Nachfrage ist groß.")}</li>
            <li>Terrasse mitnutzen {F("[PRÜFEN: für Events buchbar?]")}</li>
            <li>Platz für {F("[FEHLT: max. Personen drinnen / mit Terrasse]")} · Kosten {F("[FEHLT: Raummiete oder Pauschale?]")}</li>
          </ul>
          <a class="mehr-link krit" href="events/">Mehr zu Events</a>
        </div>
        <div class="ev-karte">
          {ill("korb")}
          <h3>Catering außer Haus</h3>
          <p>Pflanzliches Catering mit Speisen nach Ihrer Wahl, zum Beispiel als Buffet oder mit Grillgemüse. Sie sagen, was Sie vorhaben, wir machen Ihnen ein Angebot.</p>
          <ul class="haken">
            <li>Beispiele: {VS("Firmenfeier, Familienfest, Seminar")}</li>
            <li>Abholung oder Lieferung {F("[PRÜFEN]")} · Liefergebiet {F("[FEHLT]")}</li>
            <li>Mindestmenge, Vorlaufzeit, Preise {F("[FEHLT]")}</li>
          </ul>
          <a class="mehr-link krit" href="catering/">Mehr zum Catering</a>
        </div>
      </div>

      {anfragezettel(r, "start")}
    </div>
  </section>

  <!-- BESUCH · Station: Ortsmarke -->
  <section class="sec besuch" id="besuch" aria-labelledby="h-besuch">
    <div class="wrap besuch-grid">
      <div>
        <p class="eyebrow">so finden Sie uns</p>
        <h2 id="h-besuch">Im <em>Beginenhof.</em></h2>
        <p class="live" data-live aria-live="polite">Öffnungszeiten</p>
        {ZEITEN_TABELLE}
        <p class="kleingedruckt">{F("[PRÜFEN: Zeiten laut bestehender Website, Quellen widersprechen sich]")}<br>Mittagstisch Di bis Fr ab 11:30. Feiertage und Betriebsferien: {F("[FEHLT]")}</p>
      </div>
      <div>
        <ul class="kontakt">
          <li><address>Café Mokka, Ernst-Haeckel-Straße 1, 18059 Rostock (Südstadt), im Beginenhof</address></li>
          <li><a class="krit" href="{TEL}">{TEL_TXT}</a> {F("[PRÜFEN]")}</li>
          <li><a class="krit" href="mailto:{MAIL}">{MAIL}</a></li>
          <!-- Instagram: [FEHLT: Handle] – Zeile erst einblenden, wenn es ein Konto gibt -->
        </ul>
        <div class="ctas">
          <a class="btn" href="{ROUTE}" target="_blank" rel="noopener">{ICON_ORT}Route planen<span class="sr"> (öffnet Google Maps in neuem Fenster)</span></a>
          <a class="btn hell" href="{TEL}">{ICON_TEL}Jetzt anrufen</a>
        </div>
        {ill("ort", box_style="width:min(250px,60%);margin:30px 14px 0 auto")}
      </div>
    </div>
  </section>
</main>

{fuss(r)}
{daumen()}
{menue(r, "start")}
'''
    schreibe("index.html", h + body + ende(r))

# =====================================================================
# CATERING
# =====================================================================
def catering():
    r = "../"
    h = head(r, "Catering Rostock pflanzlich – Café Mokka, Südstadt",
             "Pflanzliches Catering aus der Südstadt Rostock: Buffet oder Grillgemüse, Speisen nach Ihren Wünschen. Jetzt per Anfragezettel unverbindlich anfragen.",
             "Pflanzliches Catering – Café Mokka Rostock", "Buffet oder Grillgemüse, alles pflanzlich, aus dem Beginenhof in der Südstadt Rostock. Unverbindlich anfragen.",
             ld(LD_CATERING))
    body = f'''
<body>
{SVG_DEFS}
{kopf(r, "catering")}

<main id="start">
  <span id="inhalt"></span>
  <section class="hero unter-hero" id="catering-hero" aria-labelledby="h1">
    <div class="wrap">
      <div>
        <h1 id="h1"><span class="kicker">Catering · Rostock und Umgebung {F("[PRÜFEN: Liefergebiet]")}</span><span class="zeile">Pflanzlich</span><span class="zeile"><em class="anker" data-anker>aufgetischt.</em></span></h1>
        <p class="vs-tag">Überschrift = Textvorschlag</p>
        <p class="lead">Seit Mai 2026 kocht Café Mokka im Beginenhof in der Rostocker Südstadt pflanzlich. Mit dem Catering kommt diese Küche zu Ihnen: {VS("zur Firmenfeier, zum Familienfest, ins Seminar.")}</p>
        <div class="ctas">
          <a class="btn" href="#anfrage">Catering anfragen</a>
          <a class="btn hell" href="{TEL}">{ICON_TEL}Jetzt anrufen</a>
        </div>
      </div>
      {ill("korb")}
    </div>
  </section>

  <section class="sec" id="catering-was" aria-labelledby="h-was">
    <div class="wrap zwei dreh">
      {ill("schuessel", note="alles pflanzlich", note_style="left:4%;bottom:0")}
      <div>
        <h2 id="h-was">Was auf den <em>Tisch</em> kommt</h2>
        <p class="text-m">Sie suchen aus, was es geben soll. Das kann ein Buffet sein oder Grillgemüse, alles pflanzlich zubereitet. Was genau passt, besprechen wir mit Ihnen.</p>
        <p class="text-m">Gemüse und Kräuter für unsere Küche kommen von einer Bäuerin aus der Umgebung.</p>
        <ul class="kacheln" aria-label="Mögliche Bausteine (Vorschlag)">
          <li class="kachel"><h3>Buffet</h3></li>
          <li class="kachel"><h3>Grillgemüse</h3></li>
          <li class="kachel"><h3>{VS("Sandwiches, Salate, Wraps")}</h3></li>
          <li class="kachel"><h3>{VS("Kuchen, Crêpes, Waffeln")}</h3></li>
          <li class="kachel"><h3>{VS("Kaffee &amp; Mokka")}</h3></li>
        </ul>
        <p class="kleingedruckt" style="margin-top:12px">{F("[FREIGABE INHABERIN: fürs Catering belegt sind nur Buffet und Grillgemüse; der Rest stammt aus dem Café-Angebot]")}</p>
      </div>
    </div>
  </section>

  <section class="sec" id="catering-ablauf" aria-labelledby="h-ablauf">
    <div class="wrap">
      <h2 id="h-ablauf">So <em>läuft's</em></h2>
      <ol class="schritte">
        <li><h3>Zettel ausfüllen</h3><p>Anlass, Gästezahl, Datum und Ort, mehr braucht es nicht.</p></li>
        <li><h3>Angebot bekommen</h3><p>Wir melden uns mit einem Vorschlag. {F("[PRÜFEN: Antwortzeit]")}</p></li>
        <li><h3>Genießen</h3><p>Sie sagen zu, wir kochen. {F("[PRÜFEN: Abholung oder Lieferung]")}</p></li>
      </ol>
      <h2 class="klein" id="h-wissen" style="margin-top:clamp(60px,9vh,100px)">Gut zu <em>wissen</em></h2>
      <!-- Zeilen ohne Antwort vor Livegang ausblenden, nicht mit „auf Anfrage“ füllen -->
      <ul class="wissen" aria-labelledby="h-wissen">
        <li><b>Mindestmenge</b>{F("[FEHLT]")}</li>
        <li><b>Vorlaufzeit</b>{F("[FEHLT]")}</li>
        <li><b>Liefergebiet</b>{F("[FEHLT]")}</li>
        <li><b>Preisrahmen</b>{F("[FEHLT]")}</li>
        <li><b>Geschirr und Besteck</b>{F("[FEHLT]")}</li>
        <li><b>Unverträglichkeiten</b><span>Schreiben Sie sie einfach auf den Zettel.</span></li>
      </ul>
      {anfragezettel(r, "catering")}
    </div>
  </section>

  <section class="mehr" id="mehr" aria-labelledby="h-mehr">
    <div class="wrap zwei">
      <div>
        <p class="eyebrow" id="h-mehr">noch mehr Mokka</p>
        <ul>
          <li><a class="btn hell" href="../events/">Lieber bei uns feiern? Events im Café ansehen</a></li>
          <li><a class="btn hell" href="../#wochenkarte">Was diese Woche im Topf ist: Wochenkarte ansehen</a></li>
          <li><a class="btn hell" href="../#besuch">Anfahrt: Route planen</a></li>
        </ul>
      </div>
      {ill("ort")}
    </div>
  </section>
</main>

{fuss(r)}
{daumen()}
{menue(r, "catering")}
'''
    schreibe("catering/index.html", h + body + ende(r))

# =====================================================================
# EVENTS
# =====================================================================
def events():
    r = "../"
    h = head(r, "Feiern im Café Mokka – Events in der Südstadt Rostock",
             "Geburtstag, Teamessen oder Familienfeier im Café Mokka im Beginenhof, Südstadt Rostock: 70 m² Gastraum, 50 m² Sonnenterrasse, pflanzliches Essen. Anfragen.",
             "Feiern im Café Mokka – Beginenhof, Rostock", "Kleine Veranstaltungen im Café auf Anfrage: 70 m² Gastraum, 50 m² Sonnenterrasse, pflanzliches Essen.")
    body = f'''
<body>
{SVG_DEFS}
{kopf(r, "events")}

<main id="start">
  <span id="inhalt"></span>
  <section class="hero unter-hero" id="events-hero" aria-labelledby="h1">
    <div class="wrap">
      <div>
        <h1 id="h1"><span class="kicker">Feiern in der Südstadt Rostock</span><span class="zeile">Ihr Fest im</span><span class="zeile"><em class="anker" data-anker>Mokka.</em></span></h1>
        <p class="vs-tag">Überschrift = Textvorschlag</p>
        <p class="lead">Kleine Veranstaltungen im Café sind bei uns auf Anfrage möglich, mitten im Beginenhof. Sie bringen die Gäste mit, wir sorgen für pflanzliches Essen.</p>
        <div class="ctas">
          <a class="btn" href="#anfrage">Termin anfragen</a>
          <a class="btn hell" href="{TEL}">{ICON_TEL}Jetzt anrufen</a>
        </div>
      </div>
      {ill("wimpel")}
    </div>
  </section>

  <section class="sec" id="events-raum" aria-labelledby="h-raum">
    <div class="wrap zwei">
      <div>
        <h2 id="h-raum">Der <em>Raum</em></h2>
        <div class="fakten">
          <div class="fakt"><b>70&nbsp;m²</b><span>Gastraum</span></div>
          <div class="fakt"><b>50&nbsp;m²</b><span>Sonnenterrasse</span></div>
        </div>
        <p class="fakt-notiz">Terrasse: {F("[PRÜFEN: für Events mitbuchbar?]")}</p>
        <p>Plätze: {F("[FEHLT: Personen sitzend/stehend, drinnen und mit Terrasse]")}</p>
        <figure class="polaroid" style="margin-left:0"><div>{F("[FEHLT: Foto Gastraum / Terrasse]")}</div><figcaption>Gastraum &amp; Terrasse</figcaption></figure>
      </div>
      {ill("sonne", note="50 m² Sonne", note_style="right:-2%;bottom:-2%;left:auto")}
    </div>
  </section>

  <section class="sec" id="events-mehr-infos" aria-label="Anlässe, Essen und Kosten">
    <div class="wrap">
      <div class="drei">
        <div id="events-anlaesse">
          <h2>Wofür <em>Platz</em> ist</h2>
          <p>Zum Beispiel {VS("ein Geburtstag, ein Teamessen oder eine Familienfeier.")} Sie haben etwas anderes vor? Schreiben Sie es auf den Zettel.</p>
          <p>{VS("Termine früh anfragen, die Nachfrage ist groß.")}</p>
        </div>
        <div id="events-essen">
          <h2>Essen &amp; <em>Getränke</em></h2>
          <p>Pflanzlich, nach Absprache. Gemüse und Kräuter kommen von einer Bäuerin aus der Umgebung. Was auf den Tisch kommt, besprechen wir mit Ihnen.</p>
          <p>Getränke: {F("[FEHLT: was es gibt, eigene Getränke erlaubt?]")}</p>
        </div>
        <div id="events-kosten">
          <h2>Was es <em>kostet</em></h2>
          <p>{F("[FEHLT: Raummiete, Pauschale oder Mindestverzehr]")}</p>
          <p>{VS("Das hängt vom Anlass ab. Schicken Sie uns den Zettel, Sie bekommen ein Angebot.")}</p>
        </div>
      </div>
      {anfragezettel(r, "events")}
    </div>
  </section>

  <section class="mehr" id="mehr" aria-labelledby="h-mehr">
    <div class="wrap zwei">
      <div>
        <p class="eyebrow" id="h-mehr">noch mehr Mokka</p>
        <ul>
          <li><a class="btn hell" href="../catering/">Lieber bei Ihnen feiern? Catering ansehen</a></li>
          <li><a class="btn hell" href="../#besuch">Anfahrt: Route planen</a></li>
        </ul>
      </div>
      {ill("ort")}
    </div>
  </section>
</main>

{fuss(r)}
{daumen()}
{menue(r, "events")}
'''
    schreibe("events/index.html", h + body + ende(r))

# =====================================================================
# RECHTLICHES
# =====================================================================
def rechtsseite(pfad, titel, desc, h1, inhalt):
    r = "../"
    h = head(r, titel, desc, titel, desc)
    body = f'''
<body data-ohne-linie>
{SVG_DEFS}
{kopf(r, "recht")}

<main id="start">
  <span id="inhalt"></span>
  <section class="sec recht-sec" aria-labelledby="h1" style="padding-top:clamp(30px,6vh,70px)">
    <div class="wrap recht">
      <h1 id="h1">{h1}</h1>
{inhalt}
    </div>
  </section>
</main>

{fuss(r, "../#anfrage")}
{daumen("../#anfrage")}
{menue(r, "recht")}
'''
    schreibe(pfad, h + body + ende(r))

def impressum():
    inhalt = f'''      <p class="hinweis-box"><b>Gerüst, keine Rechtsberatung.</b> Vor Livegang von der Inhaberin prüfen lassen; Angaben aus dem bestehenden Impressum auf cafe-mokka-hro.de übernehmen.</p>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>Café Mokka – Bistro | Events | Catering<br>Inhaberin: Julia Wunderlich<br>Rechtsform: {F("[FEHLT: Rechtsform, z. B. Einzelunternehmen]")}<br>Ernst-Haeckel-Straße 1<br>18059 Rostock</p>
      <h2>Kontakt</h2>
      <p>Telefon: <a href="{TEL}">{TEL_TXT}</a> {F("[PRÜFEN]")}<br>E-Mail: <a href="mailto:{MAIL}">{MAIL}</a></p>
      <h2>Umsatzsteuer</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {F("[FEHLT: USt-ID, falls vorhanden – sonst Absatz streichen]")}</p>
      <h2>Register</h2>
      <p>{F("[FEHLT: Registereintrag, nur falls vorhanden – sonst Absatz streichen]")}</p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>Julia Wunderlich, Anschrift wie oben {F("[PRÜFEN]")}</p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. {F("[PRÜFEN: Haltung der Inhaberin]")}</p>
      <h2>Website</h2>
      <p>Gestaltung und Umsetzung: {F("[FEHLT: Angabe Tim / Agenturname, falls gewünscht – keine Privatanschrift]")}<br>Zeichnungen: eigene Illustrationen. Schriften: Fraunces, Nanum Pen Script, Bricolage Grotesque (SIL Open Font License), lokal eingebunden.</p>'''
    rechtsseite("impressum/index.html", "Impressum – Café Mokka Rostock",
                "Impressum von Café Mokka – Bistro | Events | Catering, Ernst-Haeckel-Straße 1, 18059 Rostock.", "Impressum", inhalt)

def datenschutz():
    inhalt = f'''      <p class="hinweis-box"><b>Gerüst, keine Rechtsberatung.</b> Geschrieben für eine statische Seite ohne Tracking, ohne Cookies, mit lokal eingebundenen Schriften, Google Maps nur als Link und Formular über Netlify Forms. Ändert sich davon etwas, muss der Text angepasst werden. Vor Livegang prüfen lassen.</p>
      <h2>1. Wer ist verantwortlich?</h2>
      <p>Julia Wunderlich, Café Mokka – Bistro | Events | Catering, Ernst-Haeckel-Straße 1, 18059 Rostock. Telefon <a href="{TEL}">{TEL_TXT}</a>, E-Mail <a href="mailto:{MAIL}">{MAIL}</a>.</p>
      <h2>2. Kurz vorweg</h2>
      <p>Diese Website setzt keine Cookies, verwendet keine Analyse-Werkzeuge und lädt keine Schriften oder Karten von fremden Servern. Daten erheben wir nur, wenn Sie uns schreiben oder den Anfragezettel abgeben. {F("[PRÜFEN: stimmt für die fertige Seite]")}</p>
      <p>Wenn Sie unten auf der Seite „Bewegung reduzieren“ wählen, merkt sich Ihr Browser diese Einstellung lokal (im sogenannten localStorage, Eintrag „mokka-ruhig“), damit sie beim nächsten Besuch erhalten bleibt. An uns oder an Dritte wird dabei nichts übertragen. Sie können den Eintrag jederzeit über die Einstellungen Ihres Browsers löschen.</p>
      <h2>3. Hosting</h2>
      <p>Die Website liegt bei {F("[FEHLT: Hoster, z. B. Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA – Angaben beim Livegang prüfen]")}. Beim Aufruf der Seite verarbeitet der Hoster technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser), damit die Seite ausgeliefert werden kann und sicher läuft. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). {F("[FEHLT: Auftragsverarbeitungsvertrag geschlossen? Übermittlung in die USA: Grundlage (z. B. EU-US Data Privacy Framework / Standardvertragsklauseln) prüfen]")} · Speicherdauer der Server-Logs: {F("[FEHLT]")}</p>
      <h2>4. Anfragezettel (Event- und Catering-Anfragen)</h2>
      <p>Wenn Sie den Anfragezettel abgeben, verarbeiten wir Ihre Angaben: Ort (Café oder Catering), Anlass, Gästezahl, Datum, bei Catering den Lieferort, Ihre Wünsche, Ihren Namen und Ihre Telefonnummer oder E-Mail-Adresse. Wir nutzen sie nur, um Ihre Anfrage zu beantworten und ein Angebot zu machen (Art. 6 Abs. 1 lit. b DSGVO, Anbahnung eines Vertrags) sowie auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit widerrufen können. Die Formulardaten werden über {F("[FEHLT: Netlify Forms o. Ä.]")} an uns übermittelt und dort {F("[FEHLT: Speicherdauer beim Dienst]")} gespeichert. Wir löschen Ihre Anfrage, wenn sie erledigt ist und keine gesetzlichen Aufbewahrungsfristen entgegenstehen. {F("[PRÜFEN: konkrete Frist, z. B. 6 Monate nach letzter Nachricht]")}</p>
      <h2>5. Kontakt per Telefon oder E-Mail</h2>
      <p>Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben nur, um Ihr Anliegen zu bearbeiten (Art. 6 Abs. 1 lit. b bzw. f DSGVO). E-Mails erreichen uns über den Anbieter {F("[FEHLT: Mail-Anbieter, laut Adresse mail.de – prüfen]")}.</p>
      <h2>6. Links zu anderen Seiten</h2>
      <p>Der Button „Route planen“ öffnet Google Maps (Google Ireland Limited). Erst wenn Sie ihn antippen, werden Daten an Google übertragen; dafür gelten die Datenschutzhinweise von Google. {F("[FEHLT: Instagram-Link, falls vorhanden – gleicher Hinweis für Meta Platforms Ireland Ltd.]")}</p>
      <h2>7. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Eine Einwilligung können Sie jederzeit für die Zukunft widerrufen. Eine kurze Nachricht an <a href="mailto:{MAIL}">{MAIL}</a> genügt.</p>
      <h2>8. Beschwerde</h2>
      <p>Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für Datenschutz und Informationsfreiheit Mecklenburg-Vorpommern. {F("[PRÜFEN: aktuelle Anschrift/Website der Behörde einsetzen]")}</p>
      <p><b>Stand:</b> {F("[FEHLT: Datum beim Livegang]")}</p>'''
    rechtsseite("datenschutz/index.html", "Datenschutz – Café Mokka Rostock",
                "So geht Café Mokka mit Ihren Daten um: Anfragezettel, Kontakt per Telefon oder E-Mail, Hosting. Kurz und verständlich erklärt.", "Datenschutz", inhalt)

# =====================================================================
# 404 (absolute Pfade, weil Netlify sie unter jeder falschen URL ausliefert)
# =====================================================================
def fehlerseite():
    r = "/"
    h = head(r, "Seite nicht gefunden – Café Mokka Rostock",
             "Diese Seite gibt es bei Café Mokka nicht. Hier geht es zurück zur Wochenkarte, zum Anfragezettel und zur Anfahrt in den Beginenhof.",
             "Seite nicht gefunden – Café Mokka Rostock", "Hier ist der Teller leer.", abs_assets=True)
    body = f'''
<body>
{SVG_DEFS}
{kopf(r, "404")}

<main id="start">
  <span id="inhalt"></span>
  <section class="hero f404" aria-labelledby="h1">
    <div class="wrap">
      <div>
        <h1 id="h1"><span class="kicker">Fehler 404</span><span class="zeile">Hier ist der</span><span class="zeile"><em class="anker" data-anker>Teller leer.</em></span></h1>
        <p class="lead">Diese Seite gibt es nicht, vielleicht wurde sie verschoben oder der Link hat einen Tippfehler. Das Mittagessen gibt es trotzdem.</p>
        <div class="ctas">
          <a class="btn" href="/">Zur Startseite</a>
          <a class="btn hell" href="/#wochenkarte">Wochenkarte ansehen</a>
        </div>
        <p style="margin-top:18px"><a class="mehr-link krit" href="/#anfrage">Event oder Catering anfragen</a></p>
      </div>
      {ill("leer")}
    </div>
  </section>
</main>

{fuss(r, "/#anfrage")}
{daumen("/#anfrage")}
{menue(r, "404")}
'''
    schreibe("404.html", h + body + ende(r, abs_assets=True))

# =====================================================================
# Netlify-Dateien
# =====================================================================
def netlify():
    schreibe("_headers", """# Schriften-Preload steht hier (Link-Header) statt im HTML: so bleibt die Konsole beim Öffnen per Doppelklick (file://) sauber.
# DEMO: Seite soll nicht in Suchmaschinen landen. Vor dem Livegang den X-Robots-Tag entfernen!
/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Link: </fonts/fraunces-normal-sub.woff2>; rel=preload; as=font; type=font/woff2; crossorigin, </fonts/fraunces-italic-sub.woff2>; rel=preload; as=font; type=font/woff2; crossorigin, </fonts/bricolage-sub.woff2>; rel=preload; as=font; type=font/woff2; crossorigin, </fonts/nanum-pen-sub.woff2>; rel=preload; as=font; type=font/woff2; crossorigin
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; form-action 'self' mailto:; base-uri 'self'; frame-ancestors 'none'

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
""")
    # robots.txt: bewusst OHNE Disallow, damit Google das noindex lesen kann (04-seo.md)
    schreibe("robots.txt", "User-agent: *\nAllow: /\n\n# Livegang (cafe-mokka-hro.de): Sitemap-Zeile aktivieren\n# Sitemap: https://cafe-mokka-hro.de/sitemap.xml\n")
    urls = ["", "catering/", "events/", "impressum/", "datenschutz/"]
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Für den Livegang auf cafe-mokka-hro.de. lastmod bewusst weggelassen (lieber keins als ein falsches). -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    sm += "".join(f"  <url><loc>https://cafe-mokka-hro.de/{u}</loc></url>\n" for u in urls)
    sm += "</urlset>\n"
    schreibe("sitemap.xml", sm)

if __name__ == "__main__":
    startseite(); catering(); events(); impressum(); datenschutz(); fehlerseite(); netlify()
