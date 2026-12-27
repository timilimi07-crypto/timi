#!/usr/bin/env python3
"""Erzeugt alle HTML-Seiten, _headers und robots.txt in website/. Texte: 04-texte.md, Meta: 04-seo.md."""
import os, math, hashlib, base64, json
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'website', '')
TELNR, TEL = '+4938170079949', '0381 700 799 49'
ROUTE = 'https://www.google.com/maps/dir/?api=1&amp;destination=Am+Golfplatz+1%2C+18119+Rostock'
MAIL = 'albatros@golf-warnemuende.de'
ANL = ['Hochzeit', 'Geburtstag', 'Jubiläum', 'Firmenfeier', 'Einfach so']
VOR = "document.documentElement.classList.add('js');if(location.protocol!='file:'){var l=document.createElement('link');l.rel='preload';l.as='font';l.type='font/woff2';l.crossOrigin='';l.href=document.querySelector('link[rel=icon]').href.replace('bilder/favicon.svg','fonts/anybody.woff2');document.head.append(l)}"
fehlt = lambda t, k='': f'<span class="fehlt{" " + k if k else ""}">{t}</span>'
telb = f'<a href="tel:{TELNR}"><b>{TEL}</b></a>'
v = lambda p: hashlib.md5(open(W + p, 'rb').read()).hexdigest()[:8]

SYM = '<svg class="sym" aria-hidden="true"><symbol id="gabel" viewBox="0 0 62 112"><path fill="#fff" stroke="#0b3a2b" stroke-width="2.5" stroke-linejoin="round" d="M7 112V48C1 44 0 39 0 34L1 2h4v20h3V2h5v20h3V2h4l1 32c0 5-1 10-8 14v64z"/><path fill="#d2321a" stroke="#0b3a2b" stroke-width="2.5" stroke-linejoin="round" d="M13 52l47 13-47 15z"/></symbol><radialGradient id="k" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1f5f2"/><stop offset="1" stop-color="#b4c4bb"/></radialGradient></svg>'

def page(pfad, title, desc, body, ogt=None, ogd=None, extra='', klasse='', js=True):
    fehler = pfad == '404'
    r = '/' if fehler else '../' if pfad else ''
    start = '/' if fehler else r or './'
    L = lambda p, t: f'<a href="{r}{p}/"{" aria-current=page" if p == pfad else ""}>{t}</a>'
    nav = L('speisekarte', 'Speisekarte') + L('feiern', 'Feiern') + L('kontakt', 'Kontakt')
    og = f'''<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="Restaurant Albatros Warnemünde">
<meta property="og:title" content="{ogt}">
<meta property="og:description" content="{ogd}">
<meta name="twitter:card" content="summary_large_image">
<!-- Beim Livegang mit voller Adresse ergänzen: og:url und og:image (bilder/{"feiern-golfplatz-warnemuende" if pfad == "feiern" else "restaurant-albatros-golfplatz-warnemuende"}.jpg, 1200 x 630) -->
''' if ogt else ''
    d = f'<meta name="description" content="{desc}">\n' if desc else ''
    skripte = f'<script src="{r}js/konfig.js" defer></script>\n<script src="{r}js/seite.js?v={v("js/seite.js")}" defer></script>' if js else ''
    html = f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>{title}</title>
{d}{og}<meta name="theme-color" content="{"#101f42" if pfad == "feiern" else "#15603f"}">
<link rel="icon" href="{r}bilder/favicon.svg" type="image/svg+xml">
<script>{VOR}</script>
<link rel="stylesheet" href="{r}css/stil.css?v={v("css/stil.css")}">
{extra}</head>
<body{f' class="{klasse}"' if klasse else ''}>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
{SYM}
<header class="kopf"><a class="name" href="{start}">Albatros</a><nav aria-label="Hauptmenü">{nav}</nav><a class="tel" href="tel:{TELNR}" aria-label="Restaurant Albatros anrufen, {TEL}">{TEL}</a></header>
<main id="inhalt">
{body.replace("{r}", r)}
</main>
<footer class="fuss-seite"><div class="riese" aria-hidden="true">Albatros</div>
<ul><li><a href="{start}">Start</a></li><li>{L("speisekarte", "Speisekarte")}</li><li>{L("feiern", "Feiern")}</li><li>{L("kontakt", "Kontakt")}</li><li>{L("impressum", "Impressum")}</li><li>{L("datenschutz", "Datenschutz")}</li></ul>
<p>Restaurant Albatros, Am Golfplatz 1, 18119 Rostock-Warnemünde. Mi–So geöffnet, 12 bis 20 Uhr. {telb}</p>
<p>Unverbindlicher Entwurf, keine offizielle Website. Alle Bilder sind gezeichnet. Gestrichelt umrandete Stellen warten auf Angaben vom Restaurant.</p></footer>
<nav class="leiste" aria-label="Schnellkontakt"><a href="tel:{TELNR}">Anrufen</a><a href="{r}kontakt/?art=tisch#anfrage">Tisch</a><a href="{ROUTE}" rel="noopener">Route</a></nav>
{skripte}
</body>
</html>
'''
    ziel = W + ('404.html' if fehler else (pfad + '/' if pfad else '') + 'index.html')
    os.makedirs(os.path.dirname(ziel), exist_ok=True); open(ziel, 'w').write(html)

# ---------- Bausteine ----------
def zeile(i, id, lab, feld, err, seite, extra='', hinw=''):
    return f'<div class="zeile {seite}"{extra}><i aria-hidden="true">{i}</i><div><label for="{id}">{lab}</label>{feld}{hinw}<em id="{id}-f">{err}</em></div><svg viewBox="0 0 42 42" aria-hidden="true"><path d="M30 6C18 1 5 9 5 21s10 17 19 15 15-11 13-20S25 3 15 8"/></svg></div>'

def karte(h2, text, art='feier'):
    ck = lambda a: ' checked' if a == art else ''
    opt = lambda l: '<option value="">Bitte wählen</option>' + ''.join(f'<option>{a}</option>' for a in l)
    return f'''<section class="karte-raum" id="anfrage"><div class="kopfzeile"><h2>{h2}</h2><p>{text}</p></div>
<form class="score nur-js" id="scorekarte" novalidate data-art="{art}"><div class="reiter" role="radiogroup" aria-label="Was möchtet Ihr anfragen?"><label><input type="radio" name="art" value="feier"{ck("feier")}><span>Feier anfragen</span></label><label><input type="radio" name="art" value="tisch"{ck("tisch")}><span>Tisch reservieren</span></label></div>
<div class="zeilen">
{zeile(1, 'anlass', 'Was feiert Ihr?', f'<select id="anlass" name="anlass" required aria-describedby="anlass-f">{opt(ANL + ["Etwas anderes"])}</select>', 'Wählt bitte einen Anlass.', 'links', ' id="z-anlass"')}
{zeile(2 if art == 'feier' else 1, 'datum', 'Wann?', '<input id="datum" name="datum" type="date" required aria-describedby="datum-f datum-h">', 'Bitte ein Datum ab heute.', 'rechts' if art == 'feier' else 'links', ' id="z-datum"', '<small id="datum-h" role="status"></small>')}
{zeile(2, 'zeit', 'Um wie viel Uhr?', '<input id="zeit" name="zeit" type="time" min="12:00" max="19:30" aria-describedby="zeit-f zeit-h">', 'Bitte eine Zeit zwischen 12 und 19:30 Uhr.', 'rechts', ' id="z-zeit" hidden', '<small id="zeit-h">Später essen oder früher kommen? Ruft uns kurz an.</small>')}
{zeile(3, 'personen', 'Wie viele seid Ihr?', '<input id="personen" name="personen" type="number" inputmode="numeric" min="1" step="1" required placeholder="Anzahl" aria-describedby="personen-f personen-h">', 'Tragt bitte eine ganze Zahl ab 1 ein.', 'links', '', '<small id="personen-h" role="status"></small>')}
{zeile(4, 'ort', 'Drinnen oder Terrasse?', f'<select id="ort" name="ort" required aria-describedby="ort-f">{opt(["Drinnen", "Terrasse", "Beides ist recht"])}</select>', 'Wählt bitte einen Ort.', 'rechts')}
{zeile(5, 'wer', 'Euer Name', '<input id="wer" name="wer" autocomplete="name" required placeholder="Vor- und Nachname" aria-describedby="wer-f">', 'Wie heißt Ihr?', 'links')}
{zeile(6, 'kontakt', 'Telefon oder E-Mail', '<input id="kontakt" name="kontakt" required placeholder="Für unsere Antwort" aria-describedby="kontakt-f">', 'Bitte Telefon oder E-Mail, damit wir antworten können.', 'rechts')}
</div><div class="unten"><button class="knopf" id="senden">Feier anfragen</button><p id="meldung" role="status"></p></div>
<div class="fertig" id="fertig" hidden><p class="demo" id="demo"></p><p><b>Betreff:</b> <span id="betreff"></span></p><div class="reihe"><button class="knopf" type="button" id="kopieren">Text kopieren</button><p id="kopiert" role="status"></p></div><pre id="nachricht" tabindex="0" aria-label="Fertige Nachricht"></pre></div></form>
<noscript><p class="ohnejs">Die Scorekarte braucht JavaScript. Ruft uns einfach an: {telb}</p></noscript></section>'''

ZEITEN = f'''<div><p class="status"><span>Mi–So geöffnet, 12 bis 20 Uhr</span></p><table class="zeiten"><caption class="sr">Öffnungszeiten</caption><tr><th scope="row">Mi–So geöffnet</th><td>12 bis 20 Uhr</td></tr><tr><th scope="row">Warme Küche</th><td>12 bis 19:30 Uhr</td></tr><tr><th scope="row">An Turniertagen</th><td>ab einer Stunde vor dem Start</td></tr></table><p class="hin">Ihr braucht eine andere Zeit? Ruft uns an. Reservierungen sind auch nach Absprache möglich.</p></div>'''
ADRESSE = f'''<address>Restaurant Albatros<br>Am Golfplatz 1<br>18119 Rostock-Warnemünde</address><a class="knopf" href="tel:{TELNR}">{TEL}</a><a class="knopf weiss" href="{ROUTE}" rel="noopener">Route planen</a><p class="hin"><a href="mailto:{MAIL}">{MAIL}</a></p>'''

def dimples(frei=True):
    return ''.join(f'<ellipse cx="{100+88*math.sin(a)*math.cos(b):.0f}" cy="{100+88*math.sin(b):.0f}" rx="{max(1.2,5.4*math.cos(a)):.1f}" ry="{max(1.6,5.4*math.cos(b)):.1f}"/>' for j in range(-5,6) for b in [j*.27] for i in range(-6,7) for a in [(i+(j%2)*.5)*.25/max(.4,math.cos(b))] if abs(a)<1.45 and not (frei and abs(j)<=1 and abs(math.sin(a)*math.cos(b))<.78))
def ball(n, rot):
    return f'<li><svg viewBox="-4 -4 208 216" role="img" aria-label="Golfball mit der Aufschrift {n}"><ellipse cx="112" cy="196" rx="74" ry="10" fill="#0b3a2b" opacity=".18"/><g transform="rotate({rot} 100 100)"><circle cx="100" cy="100" r="98" fill="url(#k)"/><g fill="#b9c8c0">{dimples()}</g><text x="100" y="114">{n}</text><path d="M52 131c30 7 66 5 98-2" stroke="#d2321a" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg></li>'
KUGEL = f'<circle cx="100" cy="100" r="98" fill="url(#k)"/><g fill="#b9c8c0">{dimples(False)}</g>'
chips = lambda name, opts, chk: ''.join(f'<label><input type="radio" name="{name}" value="{a}"{" checked" if a == chk else ""}><span>{t}</span></label>' for a, t in opts)

def planer(h2, text, n, form, weiter, link=''):
    return f'''<div class="planer nur-js" id="planer"><svg class="plan2d" id="plan2d" role="img" aria-label="Gezeichnete Festwiese am Abend. Golfbälle sitzen als Gäste an gelben Tischen."></svg><div class="tafel"><h2>{h2}</h2><p>{text}</p><div class="zahl"><button type="button" id="minus" aria-label="Ein Gast weniger">−</button><output id="zahl" for="gaeste">{n}</output><button type="button" id="plus" aria-label="Ein Gast mehr">+</button><span>Gäste</span></div><label class="sr" for="gaeste">Anzahl der Gäste</label><input type="range" id="gaeste" min="2" max="100" value="{n}"><p id="mehr" class="mehr" role="status"></p><fieldset class="wahl"><legend class="sr">Tischform</legend>{chips('form', [('rund', 'Runde Tische'), ('lang', 'Lange Tafel')], form)}</fieldset><fieldset class="wahl anl"><legend>Was gibt es zu feiern?</legend>{chips('anlassP', [(a, a) for a in ANL], '')}</fieldset>{weiter}{link}<small>Das Bild ist eine Spielerei. Wie viele Gäste passen und welche Tische stehen, besprechen wir mit Euch.</small><span class="sr" id="ansage" role="status"></span></div></div>'''

def szene(name, alt):
    return f'<div class="szene"><picture><source media="(min-width: 560px) and (max-height: 500px)" srcset="{{r}}bilder/{name}-flach.webp" width="1688" height="780"><source media="(max-aspect-ratio: 95/100)" srcset="{{r}}bilder/{name}-hoch.webp" width="780" height="1688"><img src="{{r}}bilder/{name}-quer.webp" width="1440" height="900" alt="{alt}" fetchpriority="high"></picture><canvas id="feld" aria-hidden="true"></canvas></div>'

def unter(gross, rest, p, mehr='', h1=None):
    r = f' <span>{rest}</span>' if rest else ''
    lang = ' lang' if len(gross) > 8 else ''
    return f'<section class="unter{lang}"><h1>{h1 or f"<b>{gross}</b>{r}"}</h1>{p}{mehr}<div class="bande" aria-hidden="true"><span class="loch"><svg><use href="#gabel"/></svg></span><span class="kugel"></span></div></section>'

def kette(n=17):
    pts = [(i / (n - 1) * 1440, 12 + 70 * (1 - (2 * ((i / (n - 1) * 3) % 1) - 1) ** 2)) for i in range(n)]
    d = ''.join(f'M{a*480} 12Q{a*480+240} 152 {a*480+480} 12' for a in range(3))
    return f'<svg class="kette" viewBox="0 0 1440 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="{d}"/>' + ''.join(f'<circle cx="{x:.0f}" cy="{y+7:.0f}" r="7" style="--i:{i % 5}"/>' for i, (x, y) in enumerate(pts)) + '</svg>'

# ---------- Start ----------
strich = ['M0 58C20 44 60 62 100 46', 'M0 48C30 60 66 40 100 54', 'M0 55C34 42 70 58 100 45', 'M0 46C26 58 72 44 100 56']
ohne = '<section class="ohne"><h2>Was Ihr für einen Tisch auf der Golfanlage braucht</h2><ul>' + ''.join(f'<li><span class="sr">Nicht nötig: </span>{w}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="{s}"/></svg></li>' for w, s in zip(['Platzreife', 'Mitgliedschaft', 'Schläger', 'Polohemd'], strich)) + '<li><span class="sr">Nötig: </span>Hunger<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M70 6C30 -4 -3 20 0 55S40 104 72 97 104 60 99 34 66 0 34 7"/></svg></li></ul><p>Das Albatros ist für alle da. Kommt nach dem Spaziergang, mit den Kindern oder mit der ganzen Verwandtschaft. Golfen dürft Ihr natürlich auch.</p></section>'
def bahn(l, m, h, t): return f'<div class="bahn" style="--l:{l};--m:{m}"><div><h3>{h}</h3><p>{t}</p></div><span class="loch" aria-hidden="true"><svg><use href="#gabel"/></svg></span><span class="kugel" aria-hidden="true"></span></div>'
bahnen = f'<section class="bahnen"><div class="kopfzeile"><h2>Wie weit reicht der Hunger?</h2></div>{bahn("52%","84%","Kurze Bahn","Ein Snack für den kleinen Hunger")}{bahn("74%","92%","Mittlere Bahn","Irgendwo dazwischen")}{bahn("100%","100%","Lange Bahn","Ein vollständiges Menü")}<div class="fuss"><a class="knopf" href="{{r}}speisekarte/">Zur Speisekarte</a>{fehlt("Gerichte und Preise folgen vom Restaurant")}</div></section>'
team = f'<section class="team"><div><h2>Janett, Maria und Fabi</h2><blockquote>„Wir vom Restaurant-Team Albatros, das sind Janett, Maria und Fabi, freuen uns darauf, Euch mit unseren abwechslungsreichen und leckeren Speisen und Getränken im Restaurant oder unserer großen Terrasse begrüßen zu dürfen.“</blockquote><p>Das Albatros gibt es seit dem 1. Juni 2026.</p><p>Golfer zeichnen auf ihren Ball, damit ihn keiner verwechselt. Das hier sind unsere drei.</p><p class="abstand">{fehlt("Teamfoto folgt")}</p></div><ul class="baelle">{ball("Janett", -9)}{ball("Maria", 6)}{ball("Fabi", -4)}</ul></section>'
buehne = f'''<section class="buehne" id="buehne" data-szene="spiel">{szene("start", "Gezeichnete Minigolfbahn. Der Name Albatros steht als gelbe Buchstaben auf dem Rasen, das O ist ein Teller, die Fahnenstange eine Gabel.")}<div class="held"><div class="held-text"><h1><span class="sr">Albatros. </span>Das Restaurant am Golfplatz Warnemünde. Schläger braucht Ihr nicht.</h1><div class="taten"><a class="knopf" href="{{r}}kontakt/?art=tisch#anfrage">Tisch reservieren</a><a class="knopf weiss" href="{{r}}feiern/">Feier planen</a></div></div>
<button id="ball" class="neu" type="button" aria-label="Golfball. Ziehen und loslassen, oder mit den Pfeiltasten zielen und mit der Eingabetaste schlagen. Das Spiel ist freiwillig."><span aria-hidden="true">Zieh mich zurück</span></button>
<div class="spielstand nur-js"><span id="stand" role="status">Par 5. Mit zwei Schlägen ist es ein Albatros.</span><div id="ergebnis" role="status"></div><button class="klein" id="zeigs" type="button">Vormachen</button><button class="klein" id="nochmal" type="button" hidden>Nochmal</button></div></div>
<p class="zwischen nur-js"><span id="zwischen">Genug gespielt.</span> Jetzt wird gefeiert.</p>
{planer("Jeder Gast ein Ball. Wie viele seid Ihr?", "Schiebt den Regler. Die Bälle suchen sich ihren Platz.", 24, "rund", '<a class="knopf" id="weiter" href="{r}feiern/?gaeste=24&amp;form=rund#anfrage">Weiter mit 24 Gästen</a>', '<a class="textlink" href="{r}feiern/">Feiern am Golfplatz Warnemünde</a>')}</section>'''
kontakt_start = f'<section class="kontakt"><div class="raster"><div><h2>So findet Ihr uns am Golfplatz Warnemünde</h2><p class="gross-text">Von der Terrasse schaut Ihr auf die Bahnen 9 und 18. Dort gehen die Runden zu Ende.</p>{ADRESSE}</div><div>{ZEITEN}<p><a class="textlink hell" href="{{r}}kontakt/">Öffnungszeiten und Anfahrt</a></p></div></div></section>'
ld = {"@context": "https://schema.org", "@type": "Restaurant", "name": "Restaurant Albatros", "alternateName": "Albatros", "description": "Restaurant auf der Golfanlage Warnemünde in Rostock", "telephone": "+49 381 70079949", "email": MAIL, "address": {"@type": "PostalAddress", "streetAddress": "Am Golfplatz 1", "postalCode": "18119", "addressLocality": "Rostock-Warnemünde", "addressCountry": "DE"}, "containedInPlace": {"@type": "GolfCourse", "name": "Golfanlage Warnemünde", "url": "https://www.golf-warnemuende.com/"}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "12:00", "closes": "20:00"}]}
page('', 'Restaurant Albatros am Golfplatz Warnemünde, Rostock', 'Essen und feiern am Golfplatz Warnemünde, auch ohne Golf. Terrasse mit Blick auf Bahn 9 und 18. Mi bis So 12 bis 20 Uhr. Jetzt Tisch anfragen.',
     buehne + karte('Eure Scorekarte für die Anfrage', f'Sechs kurze Felder, dann ist alles Wichtige drauf. Lieber reden? {telb}') + ohne + bahnen + team + kontakt_start,
     'Restaurant Albatros am Golfplatz Warnemünde', 'Schläger braucht Ihr nicht. Essen und feiern mit Blick auf Bahn 9 und 18.',
     '<script type="application/ld+json">\n' + json.dumps(ld, ensure_ascii=False, indent=1) + '\n</script>\n')

# ---------- Speisekarte ----------
def gruppe(h, u, was='Gericht', zwei='Beschreibung'):
    z = f'<li><span class="was"><b>{was} folgt</b><span>{zwei} folgt</span></span><i aria-hidden="true"></i><span class="preis">Preis folgt</span></li>'
    return f'<section class="gang"><h2>{h}</h2>{f"<p>{u}</p>" if u else ""}<ul class="posten">{z * 3}</ul></section>'
page('speisekarte', 'Speisekarte | Restaurant Albatros Warnemünde', 'Die Speisekarte vom Restaurant Albatros am Golfplatz Warnemünde: vom Snack bis zum Menü. Warme Küche Mi bis So von 12 bis 19:30 Uhr.',
     unter('Speisekarte', '', '<p>Im Restaurant Albatros am Golfplatz Warnemünde reicht die Karte vom Snack für den kleinen Hunger bis zum vollständigen Menü.</p><p class="klein-text">Warme Küche Mittwoch bis Sonntag von 12 bis 19:30 Uhr.</p>')
     + f'''<div class="speisen" id="speisen"><div class="spur" aria-hidden="true"><svg id="spur"></svg><span class="spurball" id="spurball"></span></div><div class="speisen-inhalt"><p class="einleitung">{fehlt("Hier kommt die echte Karte hin. Gerichte, Preise und Allergene folgen vom Restaurant.")}</p>
{gruppe("Kurze Bahn", "Für den kleinen Hunger")}{gruppe("Mittlere Bahn", "Irgendwo dazwischen")}{gruppe("Lange Bahn", "Für ein vollständiges Menü")}{gruppe("Getränke", "", "Getränk", "Größe")}
<p>{fehlt("Stand der Karte folgt")}</p>
<section class="gang"><h2>Allergene und Zusatzstoffe</h2><p>Ihr vertragt etwas nicht? Sagt uns bitte vor dem Bestellen Bescheid.</p><p class="abstand">{fehlt("Kennzeichnung und vegetarische Gerichte folgen")}</p></section></div></div>
<section class="schluss gelb"><div><h2>Hunger bekommen?</h2><p>Reserviert Euch einen Tisch, drinnen oder auf der Terrasse.</p><div class="reihe"><a class="knopf dunkel" href="{{r}}kontakt/?art=tisch#anfrage">Tisch reservieren</a><a class="knopf weiss" href="tel:{TELNR}">Jetzt anrufen</a></div><p><a class="textlink" href="{{r}}feiern/">Mit vielen Gästen feiern</a></p></div><span class="teller" aria-hidden="true"><svg><use href="#gabel"/></svg></span></section>''',
     'Speisekarte vom Restaurant Albatros', 'Vom Snack bis zum Menü, am Golfplatz Warnemünde.')

# ---------- Feiern ----------
def gast(zier, extra=''): return f'<svg viewBox="-20 -90 240 306" aria-hidden="true" class="gast"{extra}><ellipse cx="108" cy="200" rx="74" ry="9" fill="#050f1c" opacity=".35"/>{KUGEL}{zier}</svg>'
Z = {
 'veil': '<path d="M100 -34C44 -34 10 14 -2 70 -14 130 -6 178 8 204 26 150 34 84 60 34 86 22 122 22 142 36 168 84 176 150 192 204 206 178 214 130 202 70 190 14 156 -34 100 -34z" fill="#fff" opacity=".86"/><path d="M52 20c30-18 66-18 96 0" fill="none" stroke="#f39ab0" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 17"/>',
 'hut': '<path d="M52 2V-76c30-10 66-10 96 0V2z" fill="#141a20"/><path d="M52 -18c30 9 66 9 96 0v18c-30 9-66 9-96 0z" fill="#d2321a"/><path d="M22 2c40 20 116 20 156 0 6 16-30 26-78 26S16 18 22 2z" fill="#141a20"/><path d="M70 176l30 12 30-12v32l-30-12-30 12z" fill="#141a20"/>',
 'party': '<path d="M100 -82L52 24c30 12 66 12 96 0z" fill="#d2321a"/><path d="M84 -46l36 26M70 -16l68 34" stroke="#ffd02e" stroke-width="9"/><circle cx="100" cy="-80" r="13" fill="#ffd02e"/>',
 'kranz': '<path d="M36 30L26 -34l34 26 40-44 40 44 34-26-10 64c-40 16-88 16-128 0z" fill="#ffd02e" stroke="#e8890c" stroke-width="5" stroke-linejoin="round"/>',
 'schlips': '<path d="M84 96h32l-8 22 14 58-22 26-22-26 14-58z" fill="#1c5fa0" stroke="#123f6c" stroke-width="4" stroke-linejoin="round"/>',
 'einfach': '<path d="M58 112c18 34 66 34 84 0" fill="none" stroke="#d2321a" stroke-width="9" stroke-linecap="round"/>'}
def anlass(id, h, t, l, wert, bild): return f'<li class="anlass"{f" id={id}" if id else ""}><div class="figur">{bild}</div><div><h3>{h}</h3><p>{t}</p><a class="textlink hell" href="{{r}}kontakt/?art=feier&amp;anlass={wert.replace(" ", "+")}#anfrage">{l}</a></div></li>'
anl = '<section class="anlaesse">' + kette() + '<h2>Was gibt es zu feiern?</h2><ul>' + \
 anlass('hochzeit', 'Hochzeit feiern in Warnemünde', 'Ihr habt Ja gesagt. Jetzt fehlt noch die Tafel, an der alle zusammensitzen. Erzählt uns, wie Euer Tag aussehen soll.', 'Hochzeit anfragen', 'Hochzeit', gast(Z['veil']) + gast(Z['hut'])) + \
 anlass('geburtstag', 'Geburtstag', 'Ob 18 oder 80. Ihr pustet die Kerzen aus, wir kümmern uns um die Tische.', 'Geburtstag anfragen', 'Geburtstag', gast(Z['party'])) + \
 anlass('', 'Jubiläum', 'So viele gemeinsame Jahre verdienen einen schönen Tag. Sagt uns, wer dabei sein soll.', 'Jubiläum anfragen', 'Jubiläum', gast(Z['kranz'])) + \
 anlass('firmenfeier', 'Firmenfeier in Rostock-Warnemünde', 'Kollegen einmal ohne Bildschirm dazwischen. Golfen muss dafür keiner können.', 'Firmenfeier anfragen', 'Firmenfeier', gast(Z['schlips'])) + \
 anlass('', 'Einfach so', 'Ihr habt Euch lange nicht gesehen? Das reicht als Grund.', 'Einfach so anfragen', 'Einfach so', gast(Z['einfach'])) + \
 '</ul><p class="nachsatz">Euer Anlass ist nicht dabei? Auch für Konfirmation und Sommerfest seid Ihr hier richtig.</p></section>'
fragen = [('Wie viele Gäste passen hinein?', 'Personenzahl für drinnen und draußen folgt'), ('Haben wir das Restaurant für uns allein?', 'Angabe zur geschlossenen Gesellschaft folgt'), ('Was kommt auf den Tisch?', 'Menüs, Buffets und Preise folgen'), ('Können wir auch hier heiraten?', 'Angabe zur Trauung vor Ort folgt'), ('Bis wann dürfen wir feiern, und wo wird getanzt?', 'Angaben zu Ende, Musik und Tanzfläche folgen')]
schritt = lambda i, h, t: f'<li><span class="nr" aria-hidden="true">{i}</span><h3>{h}</h3><p>{t}</p></li>'
page('feiern', 'Hochzeit, Geburtstag &amp; Firmenfeier in Warnemünde | Albatros', 'Feiern am Golfplatz Warnemünde in Rostock: Hochzeit, Geburtstag, Jubiläum oder Firmenfeier. Anlass, Datum und Gästezahl angeben und direkt anfragen.',
     f'''<section class="buehne fest" id="buehne" data-szene="fest">{szene("feiern", "Gezeichnete Festtafel im Abendlicht mit Lichterketten")}<div class="held"><div class="held-text"><div><h1><b>Feiern</b> <span>am Golfplatz Warnemünde</span></h1><p>Ob Hochzeit, Geburtstag, Jubiläum oder Firmenfeier: Ihr bringt Eure Lieblingsmenschen mit. Wir richten das Fest für Euch aus.</p></div><div class="taten"><a class="knopf" href="{{r}}kontakt/?art=feier#anfrage">Feier anfragen</a><a class="knopf weiss" href="tel:{TELNR}">Jetzt anrufen</a></div></div></div>
{planer("Wer sitzt an Eurem Tisch?", "Stellt ein, wie viele Ihr seid. Jeder Gast ist ein Ball und rollt an seinen Platz.", 36, "lang", '<button class="knopf" id="weiter" type="button">Weiter mit 36 Gästen</button>')}</section>'''
     + karte('Eure Scorekarte fürs Fest', f'Sechs kurze Felder für den ersten Schritt. Lieber reden? {telb}') + anl
     + f'''<section class="raeume" id="raeume"><div><h2>Drinnen im Clubhaus oder draußen auf der Terrasse</h2><p>Die große Terrasse schaut auf die Bahnen 9 und 18. Drinnen sitzt Ihr im Clubhaus der Golfanlage. Sagt uns einfach, was Euch lieber ist.</p><p class="klein-text">Licht und Tische sind gezeichnet. Fotos folgen vom Restaurant.</p></div>
<div class="fotos"><div class="fotoplatz innen"><svg viewBox="0 0 300 220" aria-hidden="true"><path d="M150 0v52M118 84c0-18 14-32 32-32s32 14 32 32z"/><ellipse cx="150" cy="150" rx="92" ry="22"/><path d="M150 172v34M112 210h76"/><circle cx="96" cy="126" r="15"/><circle cx="204" cy="126" r="15"/><circle cx="150" cy="116" r="15"/></svg>{fehlt("Foto vom Clubhaus folgt")}</div><div class="fotoplatz aussen"><svg viewBox="0 0 300 220" aria-hidden="true"><path d="M0 24q75 56 150 0q75 56 150 0"/><circle cx="38" cy="45" r="6"/><circle cx="75" cy="52" r="6"/><circle cx="112" cy="45" r="6"/><circle cx="188" cy="45" r="6"/><circle cx="225" cy="52" r="6"/><circle cx="262" cy="45" r="6"/><path d="M0 190q90-46 170-22t130-16M214 158V84l38 12-38 14"/><ellipse cx="80" cy="176" rx="44" ry="11"/><circle cx="50" cy="154" r="12"/><circle cx="110" cy="154" r="12"/></svg>{fehlt("Foto von der Terrasse folgt")}</div></div></section>
<section class="ablauf"><h2>So wird ein Fest daraus</h2><ol>{schritt(1, "Ihr fragt an", "Anlass, Datum und Personenzahl reichen für den Anfang.")}{schritt(2, "Wir sprechen darüber", "Essen, Tische, Ablauf. Sagt uns, was Euch wichtig ist.")}{schritt(3, "Ihr feiert", "Mit unserer Zusage steht der Termin.")}</ol></section>
<section class="wissen" id="fragen"><h2>Gut zu wissen</h2><div class="fragen">{"".join(f"<div><h3>{q}</h3><p>{fehlt(a)}</p></div>" for q, a in fragen)}</div><p class="gross-text">Ihr wollt es jetzt schon wissen? Ruft uns an: {telb}</p></section>
<section class="nacht"><svg class="mond" viewBox="0 0 200 200" aria-hidden="true">{KUGEL}</svg><div><h2>Und danach ins Bett</h2><p>An der Golfanlage gibt es Appartements, rund 600 Meter entfernt. So muss nach dem Fest keiner weit.</p><p class="abstand">{fehlt("Kontakt zur Buchung folgt")}</p></div></section>
<section class="schluss gelb"><div><h2>Habt Ihr schon ein Datum?</h2><p>Dann schreibt es auf die Scorekarte. Wenn noch nicht alles feststeht, ist das nicht schlimm.</p><div class="reihe"><a class="knopf dunkel" href="{{r}}kontakt/?art=feier#anfrage">Feier anfragen</a></div><p class="reihe"><a class="textlink" href="{{r}}speisekarte/">Speisekarte ansehen</a><a class="textlink" href="{{r}}kontakt/">Anfahrt zum Restaurant</a></p></div><span class="teller" aria-hidden="true"><svg><use href="#gabel"/></svg></span></section>''',
     'Feiern am Golfplatz Warnemünde', 'Hochzeit, Geburtstag oder Firmenfeier: Schickt uns Eure Scorekarte.', klasse='abendseite')

# ---------- Kontakt ----------
ziffern = ''.join(f'<text x="{100+62*math.sin(i*math.pi/6):.1f}" y="{100-62*math.cos(i*math.pi/6)+5.5:.1f}">{i or 12}</text>' for i in (0, 3, 6, 9)) + ''.join(f'<path d="M100 24v{5}" transform="rotate({i*30} 100 100)"/>' for i in range(12) if i % 3)
uhr = f'<svg class="uhr nur-js" id="uhr" viewBox="-6 -6 212 212" role="img" aria-label="Tellerförmige Uhr mit der Zeit in Warnemünde"><circle cx="100" cy="100" r="104" fill="#a9c7b5"/><circle cx="100" cy="100" r="102" fill="#fff"/><path d="M100 11A89 89 0 1 1 22.9 144.5" fill="none" stroke="#1c7a4a" stroke-width="9"/><circle cx="100" cy="100" r="74" fill="#f3f8f4" stroke="#d2321a" stroke-width="1.5"/><g class="ziffern">{ziffern}</g><g id="std"><path d="M97.6 108V74C92 71 91 66 91.5 60L92.300 48h2l.3 13h2.200L97 48h2.300l.3 13h2.200l.3-13h2.300l.3 13h2.200L107 48h1.500L109 60c.5 6-1 11-6.500 14v34z" fill="#0b3a2b"/></g><g id="min"><path d="M97.500 112V64c-1-12 .5-26 5-38 1 12 1 26 0 38v48z" fill="#e8890c" stroke="#0b3a2b" stroke-width="1"/></g><circle cx="100" cy="100" r="5" fill="#0b3a2b"/></svg>'
baum = lambda x, y, r: f'<circle cx="{x}" cy="{y}" r="{r}"/>'
import random; random.seed(9)
wald = ''.join(baum(int(20+i*21+random.random()*10), int(92+random.random()*34), int(15+random.random()*9)) for i in range(28))
WEG = 'M566 214C500 170 470 262 396 250S330 296 262 288'
lage = f'''<svg class="lage" viewBox="0 0 600 420" role="img" aria-label="Gezeichnete Skizze: Die Golfanlage liegt zwischen Elmenhorst im Westen und Diedrichshagen im Osten, weiter östlich liegt Warnemünde. Nördlich davon der Küstenwald."><rect width="600" height="420" fill="#8fd08d"/><path d="M0 0h600v64Q520 80 420 70T230 76T0 60z" fill="#bfe3ee"/><path d="M0 56Q120 78 230 72T420 66T600 60V78Q520 94 420 82T230 88T0 76z" fill="#f6e6b8"/><g fill="#1c7a4a">{wald}</g><path d="{WEG}" class="strasse"/><path d="M262 288C190 280 150 330 70 330" class="strasse duenn"/><path d="{WEG}" class="mitte" id="weg"/><ellipse cx="236" cy="288" rx="44" ry="26" fill="#57b85f" stroke="#fff" stroke-width="6"/><ellipse cx="236" cy="288" rx="9" ry="5.500" fill="#0b2a22"/><use href="#gabel" x="231" y="186" width="57" height="103"/><g class="orte"><text x="300" y="34" class="fein" text-anchor="middle">Ostsee</text><text x="586" y="184" text-anchor="end">Warnemünde</text><text x="418" y="300" text-anchor="middle">Diedrichshagen</text><text x="22" y="376">Elmenhorst</text><text x="258" y="354" class="wir" text-anchor="middle">Albatros</text></g><g id="wegball" transform="translate(262 288)"><circle r="13" fill="url(#k)" stroke="#0b3a2b" stroke-width="2"/></g></svg>'''
page('kontakt', 'Kontakt &amp; Öffnungszeiten | Restaurant Albatros Warnemünde', 'Restaurant Albatros, Am Golfplatz 1, 18119 Rostock-Warnemünde. Telefon 0381 700 799 49. Geöffnet Mi bis So 12 bis 20 Uhr. Route und Kontakt.',
     unter('Kontakt', 'und Anfahrt', '<p>Anrufen, schreiben oder vorbeikommen. Das Albatros findet Ihr auf der Golfanlage Warnemünde.</p>')
     + f'''<section class="kontakt"><div class="raster"><div><h2>Anrufen oder schreiben</h2>{ADRESSE}</div><div><div class="mit-uhr"><h2>Öffnungszeiten</h2>{uhr}</div>{ZEITEN}</div></div></section>'''
     + karte('Tisch oder Feier?', 'Mit der Scorekarte habt Ihr alles Wichtige schnell beisammen.', 'tisch')
     + f'''<section class="anfahrt" id="anfahrt"><div><h2>So kommt Ihr zum Golfplatz Warnemünde</h2><p class="gross-text">Die Golfanlage liegt zwischen Diedrichshagen und Elmenhorst. Von Warnemünde sind es mit dem Auto nur wenige Minuten.</p><a class="knopf" href="{ROUTE}" rel="noopener">Route planen</a><p class="klein-text">Öffnet Google Maps.</p><p class="abstand">{fehlt("Parken für Gäste, Bushaltestelle und Zugang ohne Stufen folgen")}</p></div><figure>{lage}<figcaption>Skizze, nicht maßstabsgetreu</figcaption></figure></section>''',
     'So findet Ihr das Restaurant Albatros', 'Am Golfplatz 1, Rostock-Warnemünde. Mi bis So 12 bis 20 Uhr.')

# ---------- Rechtliches ----------
def recht(h, inhalt): return f'<h2>{h}</h2>' + ''.join(f'<p>{x}</p>' for x in inhalt)
page('impressum', 'Impressum | Restaurant Albatros Warnemünde', '', unter('Impressum', '', f'<p>{fehlt("Angaben der Betreiberin folgen")}</p>') + '<section class="inhalt">' +
     recht('Angaben nach § 5 DDG', [fehlt('Vollständiger Name der Betreiberin oder Firma mit Rechtsform folgt'), fehlt('Ladungsfähige Anschrift folgt')]) + recht('Vertreten durch', [fehlt('Nur bei einer Gesellschaft, Angabe folgt')]) +
     recht('Kontakt', [f'Telefon: <a href="tel:{TELNR}">{TEL}</a>', f'E-Mail: <a href="mailto:{MAIL}">{MAIL}</a>']) + recht('Registereintrag', [fehlt('Gericht und Nummer folgen, falls vorhanden')]) +
     recht('Umsatzsteuer-ID', [fehlt('Folgt, falls vorhanden')]) + recht('Verbraucherstreitbeilegung', [fehlt('Angabe der Betreiberin folgt')]) + recht('Bildnachweise', [fehlt('Folgen, sobald echte Fotos da sind')]) + '</section>')
page('datenschutz', 'Datenschutz | Restaurant Albatros Warnemünde', '', unter('Datenschutz', '', f'<p>{fehlt("Der vollständige Text folgt vor der Veröffentlichung")}</p>') + '<section class="inhalt">' +
     recht('Verantwortlich für diese Seite', [fehlt('Angaben wie im Impressum folgen')]) + recht('Aufruf der Website und Hosting', [fehlt('Anbieter, Serverdaten, Speicherdauer und Rechtsgrundlage folgen')]) + recht('Anfrage per E-Mail', [fehlt('Zweck, Speicherdauer, Rechtsgrundlage und Mail-Anbieter folgen')]) +
     recht('Anruf', [fehlt('Text folgt')]) + recht('Route über Google Maps', [fehlt('Hinweis zum externen Link folgt')]) + recht('Cookies und Schriften', [fehlt('Text folgt')]) + recht('Eure Rechte', [fehlt('Text folgt')]) + recht('Beschwerde bei der Aufsichtsbehörde', [fehlt('Text folgt')]) + recht('Stand', [fehlt('Datum folgt')]) + '</section>')

# ---------- 404 ----------
aus = f'<svg class="aus" viewBox="0 0 900 380" role="img" aria-label="Gezeichneter Golfball, der neben der Bahn liegt"><path d="M-20 -20H560a60 60 0 0 1 60 60V210a60 60 0 0 1-60 60H-20z" fill="#5fbd66" stroke="#fff" stroke-width="16"/><g fill="#56b35e"><path d="M60 -12h90v274H60zM240 -12h90v274h-90zM420 -12h90v274h-90z"/></g><path d="M-20 -20H560a60 60 0 0 1 60 60V210a60 60 0 0 1-60 60H-20z" fill="none" stroke="#fff" stroke-width="16"/><circle cx="470" cy="150" r="62" fill="#fff"/><circle cx="470" cy="150" r="42" fill="none" stroke="#d2321a" stroke-width="3"/><circle cx="470" cy="150" r="22" fill="#0b2a22"/><use href="#gabel" x="462" y="6" width="80" height="145"/><path d="M70 220C220 60 560 330 760 292" class="flug"/><g class="ausball"><g transform="translate(724 250) scale(.42)">{KUGEL}</g></g></svg>'
page('404', 'Seite nicht gefunden | Restaurant Albatros', '', f'<section class="unter verloren"><h1>Dieser Ball ist im Aus.</h1><p>Die Seite gibt es nicht oder nicht mehr. Nehmt einfach einen neuen Ball.</p><div class="reihe"><a class="knopf" href="/">Zur Startseite</a><a class="knopf weiss" href="/speisekarte/">Zur Speisekarte</a></div><p class="klein-text">Ihr wolltet reservieren? {telb}</p>{aus}</section>')

# ---------- Netlify ----------
h = base64.b64encode(hashlib.sha256(VOR.encode()).digest()).decode()
open(W + '_headers', 'w').write(f'''/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-{h}'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'
  Cache-Control: public, max-age=0, must-revalidate

/fonts/*
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable

/bilder/*
  ! Cache-Control
  Cache-Control: public, max-age=604800
''')
open(W + 'robots.txt', 'w').write('User-agent: *\nAllow: /\n')
