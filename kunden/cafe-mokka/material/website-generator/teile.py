# -*- coding: utf-8 -*-
"""Gemeinsame Bausteine (Kopf, Menü, Fuß, Anfragezettel, Zeichnungen) für die Café-Mokka-Demo.
Die Seiten selbst stehen in bauen.py. Ausgabe: ../../website/ (statisches HTML, kein Build nötig)."""

TEL = "tel:+491784080619"
TEL_TXT = "0178 4080619"
MAIL = "kontakt.cafemokka@mail.de"
ROUTE = "https://www.google.com/maps/dir/?api=1&amp;destination=Caf%C3%A9%20Mokka%2C%20Ernst-Haeckel-Stra%C3%9Fe%201%2C%2018059%20Rostock"

def F(t):   # Platzhalter [FEHLT]/[PRÜFEN] sichtbar
    return f'<span class="fehlt">{t}</span>'

def VS(t):  # Textvorschlag, braucht Freigabe der Inhaberin
    return f'<mark class="vs">{t}</mark>'

ICON_TEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>'
ICON_ORT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'
ICON_STIFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>'

# ---------- Zeichnungen (eine Linie pro Bild; aria-hidden, Bedeutung steht im Text) ----------
ILL = {
 "zweig": ("0 0 400 420", "M245,35 C250,70 225,100 200,110 C202,140 200,160 199,188 C190,150 150,118 105,120 C120,170 170,185 200,190 C198,220 199,240 201,262 C215,225 255,195 300,200 C280,250 230,262 200,270 C205,310 198,350 200,400 C150,398 110,402 70,404 M200,400 C240,401 290,398 330,402",
           '<i style="inset:18% 10% 22% 22%;background:var(--salbei)"></i><i style="inset:55% 30% 6% 8%;background:var(--senf);opacity:.4"></i>'),
 "moehre": ("0 0 400 400", "M175,30 C165,60 158,90 165,122 C140,100 118,80 100,62 C115,95 135,112 160,124 C178,96 205,72 238,60 C220,90 195,110 168,126 C200,128 222,148 214,178 C195,250 160,318 118,372 C112,300 118,232 124,176 C128,146 142,128 168,126 M150,190 C160,192 170,192 180,188 M140,250 C150,252 160,252 168,248",
           '<i style="inset:22% 30% 12% 18%;background:var(--kuerbis)"></i><i style="inset:4% 30% 62% 26%;background:var(--salbei)"></i>'),
 "schuessel": ("0 0 400 400", "M190,40 C168,70 214,92 196,122 C184,142 204,156 200,176 C130,178 72,188 72,204 C76,222 328,222 328,202 C326,186 272,176 200,176 C130,176 74,190 72,204 C78,290 150,330 200,330 C180,335 150,340 148,350 C180,357 222,357 252,350 C250,340 222,335 200,330 C250,330 322,290 328,204",
           '<i style="inset:40% 12% 14% 12%;background:var(--kuerbis);opacity:.45"></i><i style="inset:46% 30% 26% 30%;background:var(--bete);opacity:.35"></i>'),
 "leer": ("0 0 400 400", "M200,176 C130,178 72,188 72,204 C76,222 328,222 328,202 C326,186 272,176 200,176 C130,176 74,190 72,204 C78,290 150,330 200,330 C180,335 150,340 148,350 C180,357 222,357 252,350 C250,340 222,335 200,330 C250,330 322,290 328,204",
           '<i style="inset:44% 18% 16% 18%;background:var(--karton);opacity:.9"></i>'),
 "tasse": ("0 0 400 400", "M190,40 C170,70 210,96 190,126 C180,140 192,152 190,160 C140,160 100,164 100,172 C100,182 280,182 280,172 C280,162 240,160 190,160 M100,172 C105,240 130,292 190,292 C250,292 275,240 280,172 C320,170 336,200 322,224 C312,240 292,246 274,232 M240,300 C320,300 332,312 302,318 C250,330 130,330 80,318 C50,310 62,300 110,298 L240,300",
           '<i style="inset:38% 22% 22% 20%;background:#9C6B43;opacity:.4"></i><i style="inset:10% 40% 58% 34%;background:var(--senf);opacity:.35"></i>'),
 "sonne": ("0 0 400 400", "M200.0,50.0 L223.8,111.1 L275.0,70.1 L265.1,134.9 L329.9,125.0 L288.9,176.2 L350.0,200.0 L288.9,223.8 L329.9,275.0 L265.1,265.1 L275.0,329.9 L223.8,288.9 L200.0,350.0 L176.2,288.9 L125.0,329.9 L134.9,265.1 L70.1,275.0 L111.1,223.8 L50.0,200.0 L111.1,176.2 L70.1,125.0 L134.9,134.9 L125.0,70.1 L176.2,111.1 L200.0,50.0 L211.7,116.2 L222.8,119.9 L233.1,125.0 L242.4,131.5 L250.6,139.0 L257.5,147.5 L263.1,156.7 L267.2,166.4 L269.9,176.4 L271.2,186.6 L271.0,196.6 L269.4,206.3 L266.6,215.5 L262.5,224.1 L257.4,231.8 L251.4,238.6 L244.6,244.4 L237.3,249.0 L229.5,252.5 L221.4,254.8 L213.4,256.0 L205.4,255.9 L197.7,254.8 L190.4,252.6 L183.6,249.5 L177.6,245.5 L172.3,240.9 L167.8,235.6 L164.2,230.0 L161.6,224.0 L159.9,218.0 L159.1,211.9 L159.2,205.9 L160.1,200.2 L161.8,194.9 L164.2,190.0 L167.1,185.7 L170.6,182.0 L174.4,179.0 L178.5,176.7 L182.7,175.0 L186.9,174.1 L191.0,173.8 L195.0,174.1 L198.7,175.1 L202.0,176.5 L204.9,178.3 L207.4,180.4 L209.4,182.8 L210.9,185.4 L211.8,188.0 L212.3,190.6 L212.3,193.0 L211.9,195.3 L211.1,197.3 L210.0,199.0 L208.7,200.3 L207.2,201.3 L205.7,201.9",
           '<i style="inset:16% 16% 16% 16%;background:var(--senf);opacity:.6"></i><i style="inset:36% 36% 36% 36%;background:var(--kuerbis);opacity:.5"></i>'),
 "wimpel": ("0 0 400 260", "M20.0,70.0 L28.0,74.9 L50.0,183.1 L72.0,100.7 L88.0,109.1 L110.0,214.5 L132.0,128.0 L148.0,132.9 L170.0,232.6 L192.0,139.8 L208.0,139.8 L230.0,232.6 L252.0,132.9 L268.0,128.0 L290.0,214.5 L312.0,109.1 L328.0,100.7 L350.0,183.1 L372.0,74.9 L380.0,70.0",
           '<i style="inset:20% 6% 30% 6%;background:var(--bete);opacity:.35"></i><i style="inset:30% 40% 34% 30%;background:var(--senf);opacity:.5"></i>'),
 "korb": ("0 0 400 360", "M110,190 C110,60 290,60 290,190 L330,190 L300,330 L100,330 L70,190 L290,190 L316,250 L84,250 L96,300 L304,300",
           '<i style="inset:40% 14% 14% 14%;background:#C79A5B;opacity:.45"></i><i style="inset:14% 30% 56% 30%;background:var(--salbei);opacity:.4"></i>'),
 "ort": ("0 0 400 400", "M200,100 C240,100 280,130 280,180 C280,240 240,280 200,340 C160,280 120,240 120,180 C120,130 160,100 200,100 M200,215 C176,215 168,190 175,172 C184,152 216,152 225,172 C232,192 222,215 200,215 M140,372 C180,366 230,368 270,374",
           '<i style="inset:16% 22% 20% 22%;background:var(--bete);opacity:.4"></i>'),
 "herz": ("0 0 400 300", "M200,90 C190,50 120,40 110,90 C105,135 160,170 200,210 C240,170 295,135 290,90 C280,40 210,50 200,90 C215,60 260,30 320,40 C360,48 380,70 385,92",
           '<i style="inset:18% 30% 26% 26%;background:var(--bete);opacity:.3"></i>'),
}

def ill(name, box_style="", note="", note_style="", extra_cls=""):
    vb, d, wash = ILL[name]
    st = f' style="{box_style}"' if box_style else ""
    n = f'<span class="ill-note" aria-hidden="true"{(" style=%s" % chr(34) + note_style + chr(34)) if note_style else ""}>{note}</span>' if note else ""
    return (f'<div class="ill-box {extra_cls}"{st}><div class="wash" aria-hidden="true">{wash}</div>'
            f'<svg class="ill" data-ill viewBox="{vb}" aria-hidden="true" focusable="false"><path class="ink" d="{d}"/></svg>{n}</div>')

# ---------- <head> ----------
def head(r, title, desc, og_title, og_desc, jsonld="", noindex=True, abs_assets=False):
    a = "/" if abs_assets else r
    return f'''<!DOCTYPE html>
<html lang="de" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<!-- DEMO: nicht in den Index. Vor dem Livegang diese Zeile UND die Datei _headers entfernen. -->
<meta name="robots" content="noindex, nofollow">
<!-- Livegang: <link rel="canonical" href="https://cafe-mokka-hro.de/..."> ergänzen (in der Demo bewusst ohne canonical, siehe 04-seo.md) -->
<meta name="theme-color" content="#F6EFE2">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="Café Mokka">
<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{og_desc}">
<!-- Livegang: og:url + og:image als absolute URL https://cafe-mokka-hro.de/bilder/og-cafe-mokka-rostock.jpg -->
<meta property="og:image" content="https://cafe-mokka-demo.netlify.app/bilder/og-cafe-mokka-rostock.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Café Mokka im Beginenhof, Südstadt Rostock">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{a}favicon.svg" type="image/svg+xml">
<link rel="icon" href="{a}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="{a}apple-touch-icon.png">
<link rel="stylesheet" href="{a}css/style.css">
{jsonld}</head>'''

def entwurf_band():
    return f'''<div class="entwurf" role="region" aria-label="Hinweis zum Entwurf"><div class="wrap"><span><b>Entwurf zur Ansicht</b> – nicht veröffentlicht, Formular sendet nichts.</span><span><mark class="vs">Gelb markiert</mark> = Textvorschlag, braucht Ihre Freigabe</span><span>{F("[FEHLT]")} / {F("[PRÜFEN]")} = Angabe fehlt oder ist unsicher</span></div></div>'''

SVG_DEFS = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <filter id="aquarell" x="-30%" y="-30%" width="160%" height="160%">
    <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="7" result="t"/>
    <feDisplacementMap in="SourceGraphic" in2="t" scale="38" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="5"/>
  </filter>
</svg>
<div class="linien-ebene" aria-hidden="true">
  <svg id="strich" focusable="false"><path id="strich-pfad"/></svg>
  <svg id="feder" viewBox="0 0 40 40" focusable="false"><g transform="rotate(35 20 20)"><path d="M20 38 L13 20 C13 10 16 3 20 1 C24 3 27 10 27 20 Z" fill="#FFFCF6" stroke="#33241B" stroke-width="2" stroke-linejoin="round"/><path d="M20 38 L20 22" stroke="#33241B" stroke-width="1.6"/><circle cx="20" cy="19" r="2.2" fill="#33241B"/><path d="M13.5 13 H26.5" stroke="#A8365A" stroke-width="3"/></g></svg>
</div>'''

def nav_items(r, aktiv):
    h = lambda frag: (frag if r == "" else r + frag)
    return [
        ("wochenkarte", h("#wochenkarte"), "Wochenkarte", "was diese Woche im Topf ist"),
        ("cafe", h("#cafe"), "Café", "Kaffee &amp; Kuchen"),
        ("catering", r + "catering/", "Catering", "wir kommen zu Ihnen"),
        ("events", r + "events/", "Events", "feiern im Mokka"),
        ("besuch", h("#besuch"), "Besuch", "Zeiten &amp; Anfahrt"),
    ]

def kopf(r, aktiv=""):
    items = nav_items(r, aktiv)
    cur = lambda k: ' aria-current="page"' if k == aktiv else ""
    nav = "\n      ".join(f'<a class="krit" href="{h}"{cur(k)}>{t}</a>' for k, h, t, _ in items)
    mnav = "\n      ".join(f'<li><a href="{h}"{cur(k)}>{t} <small>{s}</small></a></li>' for k, h, t, s in items)
    start = "#start" if r == "" else r
    return f'''<a class="skip" href="#inhalt">Zum Inhalt springen</a>
{entwurf_band()}
<header class="top">
  <div class="wrap">
    <a class="marke" href="{start}"><b>Café Mokka</b><span>Bistro · Events · Catering</span></a>
    <nav class="nav" aria-label="Hauptmenü">
      {nav}
      <span class="status" data-status><i aria-hidden="true"></i><span>Öffnungszeiten</span></span>
      <a class="btn" href="{TEL}">{ICON_TEL}Anrufen</a>
    </nav>
    <div class="top-rechts">
      <span class="status menue-status" data-status><i aria-hidden="true"></i><span>Öffnungszeiten</span></span>
      <button class="menue-knopf" type="button" aria-expanded="false" aria-controls="menue"><span class="sr">Menü öffnen</span><svg viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M3 7 C9 5.5 16 8 23 6.5"/><path d="M3 13.5 C10 12.5 15 14.5 23 13"/><path d="M3 20 C8 19 17 21 23 19.5"/></svg></button>
    </div>
  </div>
</header>'''

def menue(r, aktiv=""):
    items = nav_items(r, aktiv)
    cur = lambda k: ' aria-current="page"' if k == aktiv else ""
    mnav = "\n      ".join(f'<li><a href="{h}"{cur(k)}>{t} <small>{s}</small></a></li>' for k, h, t, s in items)
    anfrage = "#anfrage" if aktiv in ("", "start", "catering", "events") else r + "#anfrage"
    return f'''<div class="menue" id="menue" role="dialog" aria-modal="true" aria-label="Menü" hidden>
  <div class="menue-kopf">
    <span class="marke" aria-hidden="true"><b>Café Mokka</b><span>Bistro · Events · Catering</span></span>
    <button class="zu-knopf" type="button"><span class="sr">Menü schließen</span><svg viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M5 5 C10 10 15 15 21 21"/><path d="M21 5 C15 11 11 15 5 21"/></svg></button>
  </div>
  <nav aria-label="Hauptmenü (mobil)">
    <ul>
      {mnav}
    </ul>
  </nav>
  <span class="status" data-status><i aria-hidden="true"></i><span>Öffnungszeiten</span></span>
  <div class="menue-fuss">
    <a class="btn" href="{anfrage}">{ICON_STIFT}Event oder Catering anfragen</a>
    <a class="btn hell" href="{TEL}">{ICON_TEL}Anrufen: {TEL_TXT}</a>
    <address>Ernst-Haeckel-Straße 1, 18059 Rostock · im Beginenhof</address>
  </div>
</div>'''

def fuss(r, anfrage_href="#anfrage"):
    return f'''<footer>
  <div class="wrap">
    <div class="fuss-grid">
      <div>
        <span class="bisbald" aria-hidden="true">bis bald im Beginenhof</span>
        <p class="riesig" aria-hidden="true">Mok<span>ka</span></p>
        <p class="sr">Café Mokka – bis bald im Beginenhof</p>
      </div>
      {ill("herz")}
    </div>
    <div class="fuss-nap">
      <div><h2>Adresse</h2><address><p>Café Mokka · im Beginenhof<br>Ernst-Haeckel-Straße 1<br>18059 Rostock (Südstadt)</p></address></div>
      <div><h2>Kontakt</h2><p><a class="krit" href="{TEL}">{TEL_TXT}</a><br><a class="krit" href="mailto:{MAIL}">{MAIL}</a></p></div>
      <div><h2>Geöffnet</h2><p>Di–Fr 11:30–17:30 · Sa 12:30–17:30<br>So &amp; Mo geschlossen {F("[PRÜFEN]")}</p></div>
    </div>
    <div class="fuss-links">
      <a class="krit" href="{r}impressum/">Impressum</a>
      <a class="krit" href="{r}datenschutz/">Datenschutz</a>
      <a class="krit" href="{anfrage_href}">Event &amp; Catering anfragen</a>
      <button class="ruhe-knopf" type="button" aria-pressed="false"><i aria-hidden="true"></i>Bewegung reduzieren</button>
    </div>
    <p class="fuss-klein">Café Mokka – Bistro | Events | Catering · Inhaberin Julia Wunderlich · Ernst-Haeckel-Straße 1, 18059 Rostock</p>
    <p class="fuss-klein">Entwurf: Farben, Schriften und Zeichnungen sind ein Vorschlag und noch nicht mit Café Mokka abgestimmt.</p>
  </div>
</footer>'''

def daumen(anfrage_href="#anfrage"):
    return f'''<nav class="daumen" aria-label="Schnellzugriff">
  <a href="{TEL}">{ICON_TEL}Anrufen</a>
  <a href="{ROUTE}" target="_blank" rel="noopener">{ICON_ORT}Route</a>
  <a class="haupt" href="{anfrage_href}">{ICON_STIFT}Anfragen</a>
</nav>'''

def ende(r, abs_assets=False):
    a = "/" if abs_assets else r
    return f'<script src="{a}js/main.js" defer></script>\n</body>\n</html>\n'

# ---------- Anfragezettel ----------
HAKEN = '<svg viewBox="0 0 34 34" aria-hidden="true" focusable="false"><path pathLength="1" d="M4,18 C8,21 11,25 13,29 C18,18 24,9 32,3"/></svg>'
KRINGEL = ['M6,22 C4,8 40,3 70,5 C96,7 99,22 90,31 C76,40 20,40 8,30 C2,24 8,14 20,10',
           'M94,20 C97,6 60,2 30,4 C5,7 1,22 10,31 C24,40 80,39 92,29 C98,23 92,13 78,9',
           'M8,18 C6,6 50,2 76,6 C98,10 98,26 86,33 C68,40 22,38 9,30 C3,25 6,16 18,12',
           'M90,16 C94,4 44,1 20,7 C0,12 2,30 16,35 C40,41 86,38 94,26 C97,20 90,13 80,10']

def fehler(n):
    return f'<p class="fehler" id="err-{n}" data-fehler="{n}" hidden><span></span></p>'

def anfragezettel(r, variante="start"):
    titel = {"start": "Ihr <em>Anfragezettel</em>", "catering": "Ihr <em>Catering-Zettel</em>", "events": "Ihr <em>Event-Zettel</em>"}[variante]
    htag = "h3" if variante == "start" else "h2"
    vor = {"start": "", "catering": "Catering außer Haus", "events": "Event im Café"}[variante]
    def art(wert, text):
        chk = " checked" if wert == vor else ""
        return f'<label><input type="radio" name="art" value="{wert}"{chk} required><span class="box">{HAKEN}</span>{text}</label>'
    anlaesse = ["Geburtstag", "Familienfeier", "Firmenfeier / Teamessen", "Seminar / Tagung", "Sonstiges"]
    chips = "\n            ".join(
        f'<label class="chip"><input type="radio" name="anlass" value="{a}" required><span>{a}<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="{KRINGEL[i % 4]}"/></svg></span></label>'
        for i, a in enumerate(anlaesse))
    return f'''<div class="zettel" id="anfrage">
        <{htag} id="h-anfrage">{titel}</{htag}>
        <p class="einleitung">Ein paar Angaben genügen. Wir melden uns, sobald der Mittagstisch durch ist, und Ihr Telefon bleibt ruhig. {F("[PRÜFEN: Antwortweg/-zeit mit Inhaberin klären]")}</p>
        <p class="demo">Demo: In dieser Vorschau wird nichts verschickt.</p>
        <!-- LIVEGANG (Netlify Forms) – in der Demo absichtlich deaktiviert:
             <form class="anfrage-form" name="anfrage" method="POST" action="/danke/" data-netlify="true" netlify-honeypot="bot-field" novalidate>
             <input type="hidden" name="form-name" value="anfrage">
             <p hidden><label>Bitte nicht ausfüllen: <input name="bot-field"></label></p>
             Empfänger-Adresse [FEHLT: mit Inhaberin klären]; Demo-Hinweise und mailto-Knopf entfernen. -->
        <form class="anfrage-form" novalidate aria-labelledby="h-anfrage">
          <div class="fehler-sammel voll" role="alert" hidden>Da fehlt noch etwas. Bitte schauen Sie auf die markierten Felder.</div>
          <fieldset class="voll" aria-describedby="err-art">
            <legend>Wo soll es stattfinden? <span class="pflicht">Pflicht</span></legend>
            <div class="wahl">
              {art("Event im Café", "Feier bei Ihnen im Café")}
              {art("Catering außer Haus", "Catering – das Essen kommt zu mir")}
            </div>
            {fehler("art")}
          </fieldset>
          <fieldset class="voll" aria-describedby="h-anlass err-anlass">
            <legend>Was ist der Anlass? <span class="pflicht">Pflicht</span></legend>
            <div class="chips">
            {chips}
            </div>
            <span class="hilfe" id="h-anlass">{VS("Auswahl der Anlässe ist ein Vorschlag")}</span>
            {fehler("anlass")}
            <label class="feld nur-sonstiges" hidden style="margin-top:14px"><span class="feld-titel">Erzählen Sie kurz, was Sie vorhaben.</span><input type="text" name="anlass_text" autocomplete="off"></label>
          </fieldset>
          <div class="feld">
            <label class="feld-titel" for="f-gaeste">Wie viele Gäste ungefähr? <span class="pflicht">Pflicht</span></label>
            <div class="gaeste">
              <p class="gaeste-anzeige" aria-hidden="true">– Gäste</p>
              <input class="regler leer" type="range" min="0" max="100" step="1" value="0" aria-label="Gästezahl mit dem Regler einstellen" aria-describedby="h-gaeste">
              <input type="number" id="f-gaeste" name="gaeste" inputmode="numeric" min="1" step="1" required aria-describedby="h-gaeste err-gaeste" placeholder="z. B. 25">
            </div>
            <span class="hilfe" id="h-gaeste">Eine Schätzung reicht, genau wird's später.</span>
            {fehler("gaeste")}
          </div>
          <div class="feld">
            <label class="feld-titel" for="f-datum">An welchem Tag? <span class="pflicht">Pflicht</span></label>
            <input type="date" id="f-datum" name="datum" required aria-describedby="h-datum err-datum">
            <span class="hilfe" id="h-datum">Noch unsicher? Tragen Sie Ihren Wunschtermin ein, den Rest klären wir.</span>
            {fehler("datum")}
          </div>
          <div class="feld voll nur-catering" hidden>
            <label class="feld-titel" for="f-ort">Wohin soll das Essen?</label>
            <input type="text" id="f-ort" name="ort" placeholder="Ort oder Adresse" autocomplete="street-address">
          </div>
          <div class="feld voll">
            <label class="feld-titel" for="f-wuensche">Was schwebt Ihnen vor?</label>
            <textarea id="f-wuensche" name="wuensche" placeholder="z. B. Buffet, Fingerfood, Kuchen, Unverträglichkeiten, Budget"></textarea>
          </div>
          <div class="feld">
            <label class="feld-titel" for="f-name">Ihr Name <span class="pflicht">Pflicht</span></label>
            <input type="text" id="f-name" name="name" autocomplete="name" required aria-describedby="err-name">
            {fehler("name")}
          </div>
          <div class="feld">
            <label class="feld-titel" for="f-kontakt">Telefon oder E-Mail <span class="pflicht">Pflicht</span></label>
            <input type="text" id="f-kontakt" name="kontakt" autocomplete="email" required aria-describedby="h-kontakt err-kontakt">
            <span class="hilfe" id="h-kontakt">Wie sollen wir Sie erreichen?</span>
            {fehler("kontakt")}
          </div>
          <div class="voll">
            <label class="einwilligung"><input type="checkbox" name="ds" required aria-describedby="err-ds"><span>Ich bin einverstanden, dass Café Mokka meine Angaben nutzt, um meine Anfrage zu bearbeiten. Mehr dazu in der <a href="{r}datenschutz/">Datenschutzerklärung</a>. <span class="pflicht">Pflicht</span></span></label>
            {fehler("ds")}
          </div>
          <div class="abschicken voll">
            <button class="btn" type="submit">Zettel abgeben</button>
            <span class="hand">oder einfach anrufen: <a href="{TEL}">{TEL_TXT}</a></span>
          </div>
        </form>
        <div class="danke" role="status" tabindex="-1">
          <div class="stempel" aria-hidden="true">Danke!</div>
          <p class="hand">Ihr Zettel ist angekommen.</p>
          <p class="klein">Demo-Modus: Es wurde nichts verschickt. In der fertigen Seite landet Ihre Anfrage direkt im Postfach von Café Mokka. Hier können Sie sie testweise als E-Mail öffnen:</p>
          <a class="btn hell mailto" href="mailto:{MAIL}">Als E-Mail öffnen</a><br>
          <button class="nochmal" type="button">Noch einen Zettel ausfüllen</button>
        </div>
      </div>'''
