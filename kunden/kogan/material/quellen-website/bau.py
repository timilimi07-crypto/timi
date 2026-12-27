#!/usr/bin/env python3
"""Baut website/*.html. Aufruf: python3 bau.py            (Demo)
Texte aus 04-texte.md, Titel/Schema aus 04-seo.md. Optional: DEMO_URL=https://xyz.netlify.app python3 bau.py setzt volle og-Adressen."""
import json,os,re,html
from laternen import laterne,kreis,g,po,w,l,blatt,ring,HEX
HIER=os.path.dirname(os.path.abspath(__file__));K=os.path.join(HIER,'../..');W=K+'/website/'
URL=os.environ.get('DEMO_URL','').rstrip('/');V='2'
ROUTE='https://www.google.com/maps/dir/?api=1&amp;destination=Restaurant+Kogan,+Warnowufer+59,+18057+Rostock'
TEL='tel:+491632552496';NR='0163 255 24 96';MAIL='info@restaurant-kogan.de'
e=html.escape
def ka(t,k='ka'): return f'<span class="{k}" lang="ka">{t}</span>'
def bild(name,p,kl='',lazy=True,prio=False):
    a=' loading="lazy" decoding="async"' if lazy else ''
    a+=' fetchpriority="high"' if prio else ''
    return f'<picture class="platte {kl}"><source media="(max-width:600px)" srcset="{p}bilder/film-{name}-hoch.webp" width="816" height="986"><img src="{p}bilder/film-{name}-breit.webp" width="1804" height="1100" alt=""{a}></picture>'
def seite(pfad,titel,besch,koerper,akt='',ld=None,skripte=(),dunkel=True,vor='',kontakt=False):
    p='/' if pfad=='404.html' else '../'*pfad.count('/')
    basis=p
    nav=''.join(f'<a href="{p}{u}/"'+(' aria-current="page"' if akt==u else '')+f'>{t}</a>' for u,t in(('speisekarte','Speisekarte'),('georgische-kueche','Georgische Küche'),('kontakt','Kontakt')))
    start=p or './'
    og=(URL+'/' if URL else p)+'bilder/og-restaurant-kogan-rostock.jpg'
    b=besch or 'Restaurant Kogan, Warnowufer 59, 18057 Rostock.'
    kopfknopf=f'<a class="knopf" href="{p}kontakt/#reservieren">Tisch reservieren</a>' if not kontakt else f'<a class="knopf" href="{TEL}">{NR} anrufen</a>'
    mitte=f'<a href="{p}kontakt/#reservieren">Tisch reservieren</a>' if not kontakt else f'<a href="{p}speisekarte/">Speisekarte</a>'
    t=f'''<!DOCTYPE html>
<html lang="de" data-basis="{basis}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(titel)}</title>
{f'<meta name="description" content="{e(besch)}">' if besch else ''}
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#1E0208">
<meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:site_name" content="Restaurant Kogan">
<meta property="og:title" content="{e(titel)}"><meta property="og:description" content="{e(b)}">
{f'<meta property="og:url" content="{URL}/{pfad.replace("index.html","")}">' if URL else ''}<meta property="og:image" content="{og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Rotes Sechseck-Logo des Restaurants Kogan"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{p}favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="{p}apple-touch-icon.png">
<link rel="preload" href="{p}fonts/noto-serif-display.woff2" as="font" type="font/woff2" crossorigin>
{vor}<script src="{p}js/start.js?v={V}"></script>
<link rel="stylesheet" href="{p}css/style.css?v={V}">
{''.join(f'<script type="application/ld+json">{json.dumps(x,ensure_ascii=False,separators=(",",":"))}</script>' for x in (ld or []))}
</head>
<body>
<a class="weg" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf{'' if pfad=='index.html' else ' voll'}">
<a class="marke" href="{start}"><img src="{p}bilder/logo-kogan.png" width="370" height="413" alt="">Restaurant Kogan</a>
<button class="menue" type="button" aria-expanded="false" aria-controls="nav">Menü</button>
<nav id="nav" aria-label="Hauptmenü">{nav}</nav>
{kopfknopf}
</header>
<main id="inhalt" tabindex="-1">
{koerper}
</main>
<footer class="fuss"><img src="{p}bilder/logo-kogan.png" width="370" height="413" alt="Logo Restaurant Kogan" loading="lazy">
<address>Restaurant Kogan<br>Warnowufer 59<br>18057 Rostock</address>
<p class="kon"><a href="{TEL}">{NR}</a><a href="mailto:{MAIL}">{MAIL}</a></p>
<p class="recht"><a href="{p}impressum/">Impressum</a><a href="{p}datenschutz/">Datenschutz</a></p>
<p class="demo">Unverbindlicher Entwurf, keine offizielle Website des Restaurants. Alle Bilder sind Illustrationen und zeigen weder das Restaurant noch Originalgerichte. Karte und Zeiten aus öffentlichen Quellen, noch nicht bestätigt.</p></footer>
<div class="leiste"><a href="{TEL}" aria-label="Restaurant Kogan anrufen">Anrufen</a>{mitte}<a href="{ROUTE}" target="_blank" rel="noopener" aria-label="Route zum Restaurant Kogan in Google Maps öffnen">Route</a></div>
{''.join(f'<script defer src="{p}js/{s}?v={V}"></script>' for s in skripte)}<script defer src="{p}js/site.js?v={V}"></script>
</body></html>
'''
    t=re.sub(r'\n+','\n',t)
    if os.path.dirname(pfad): os.makedirs(W+os.path.dirname(pfad),exist_ok=True)
    open(W+pfad,'w').write(t)

# ---------------------------------------------------------------- Bausteine
def tisch():
    """Sechseck-Tisch von oben: jede Person macht einen Platz hell."""
    s='<svg class="tisch" viewBox="-150 -150 300 300" aria-hidden="true"><defs><radialGradient id="tg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="150"><stop offset="0" stop-color="#ffe6a6"/><stop offset=".45" stop-color="#ffb648"/><stop offset="1" stop-color="#f2411a"/></radialGradient><filter id="ts" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#12010" flood-opacity=".6"/></filter></defs><circle class="schein" r="148" fill="url(#tg)"/>'.replace('#12010','#120104')
    for i,a in enumerate((90,270,30,210,330,150)):
        s+=f'<g transform="rotate({a-90}) translate(0 104)"><g class="sitz"><path d="M-30,-14H30V12C30,34 -30,34 -30,12Z" fill="#7a0b13"/><path class="hell" d="M-30,-14H30V12C30,34 -30,34 -30,12Z" fill="url(#tg)"/><path d="M-22,-8H22M-20,16C-8,24 8,24 20,16" stroke="#30040b" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/></g></g>'
    h=' '.join('%.1f,%.1f'%po(86,60*i) for i in range(6));h2=' '.join('%.1f,%.1f'%po(74,60*i) for i in range(6))
    s+=f'<g filter="url(#ts)"><polygon points="{h}" fill="#a50d14"/></g><polygon points="{h2}" fill="none" stroke="#5e0710" stroke-width="2.5" stroke-dasharray="1.5 7" stroke-linecap="round"/>'
    for i,a in enumerate((90,270,30,210,330,150)): s+=f'<g transform="rotate({a-90}) translate(0 52)"><g class="gedeck"><circle r="13" fill="#5e0710"/><circle class="hell" r="13" fill="#ffe6a6"/><circle r="8.5" fill="none" stroke="#a50d14" stroke-width="1.6"/></g></g>'
    return s+'<circle r="17" fill="#30040b"/><circle r="11" fill="#ffd27a"/><circle r="5" fill="#fff6dc"/></svg>'
def platz(p,h,kontakt):
    pers=''.join(f'<label><input type="radio" name="personen" value="{n}"{" checked" if n==2 else ""}{" aria-label=%sSieben oder mehr Personen%s"%(chr(34),chr(34)) if n==7 else ""}><span>{n if n<7 else "7+"}</span></label>' for n in range(1,8))
    zeilen=''.join(f'<tr data-t="{t}"><th scope="row">{a}</th><td>{z}</td></tr>' for t,a,z in(('1,2,3,4','Montag bis Donnerstag','17 bis 22 Uhr'),('5','Freitag','17 bis 24 Uhr'),('6','Samstag','14 bis 24 Uhr'),('0','Sonntag','14 bis 22 Uhr')))
    return f'''<section class="platz" id="reservieren"><div class="platz-kopf"><h2>Ihr Platz am Tisch</h2>{tisch()}</div><div class="raster">
<div><form class="anfrage" novalidate hidden>
<fieldset><legend>Wie viele Personen?</legend><div class="wahl sechs">{pers}</div></fieldset>
<fieldset><legend>An welchem Tag?</legend><div class="wahl tage"></div><p class="hinweis tag-hinweis" role="status"></p></fieldset>
<fieldset><legend>Um wie viel Uhr?</legend><div class="wahl zeiten"></div></fieldset>
<p class="satz" aria-live="polite">Rufen Sie uns an oder schreiben Sie uns.</p>
<p class="hinweis zusatz" hidden>Mit einer größeren Runde rufen Sie uns am besten kurz an.</p>
<p class="fehler" role="alert"></p>
<div class="reihe"><button class="knopf senden" type="submit">Anfrage per E-Mail</button><a class="leise" href="{TEL}">{NR} anrufen</a></div>
<p class="klein mail-hinweis"></p>
<div class="fertig" hidden><h3 tabindex="-1">So sieht Ihre Anfrage aus</h3><p class="demo-marke"></p>
<p class="an-wen"><strong>An:</strong> <span></span></p><p class="betreff"><strong>Betreff:</strong> <span></span></p><textarea readonly rows="11" aria-label="Fertiger Text der Anfrage"></textarea>
<button class="knopf kopie" type="button">Text kopieren</button><span class="kopiert" role="status"></span></div>
</form>
<p class="ohne-js">Die Auswahl funktioniert in Ihrem Browser gerade nicht. Rufen Sie uns an oder schreiben Sie an {MAIL}. <a class="leise" href="{TEL}">{NR} anrufen</a></p></div>
<div class="daten"><div class="zeitblock"><{h} class="unterzeile">Öffnungszeiten</{h}><p class="status" hidden><i></i><span></span></p>
<table>{zeilen}</table><p class="klein ft-hinweis">An Feiertagen rufen Sie bitte vorher an.</p></div>
<div><{h} class="unterzeile">So finden Sie uns</{h}><address>Restaurant Kogan<br>Warnowufer 59<br>18057 Rostock</address>
<p class="wege"><a class="leise" href="{ROUTE}" target="_blank" rel="noopener" aria-label="Route in Google Maps planen, öffnet eine neue Seite">Route planen</a>{f'<a class="leise" href="{TEL}">{NR}</a><a class="leise" href="mailto:{MAIL}">{MAIL}</a>' if kontakt else ''}</p></div></div>
</div></section>'''
def dia(p,name,n,h1,text,extra='',kl=''):
    return f'<section class="dia {kl}" data-bild="{n}">{bild(name,p,lazy=False,prio=True)}<canvas aria-hidden="true"></canvas><div class="dia-text"><h1>{h1}</h1><p>{text}</p>{extra}</div></section>'
def reihe(p,rot=True): return f'<div class="reihe"><a class="knopf" href="{p}kontakt/#reservieren">Tisch reservieren</a>'

# ---------------------------------------------------------------- Schema
R='https://restaurant-kogan.de/'
LD_A={"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":R+"#website","url":R,"name":"Restaurant Kogan","inLanguage":"de"},
 {"@type":"Restaurant","@id":R+"#restaurant","name":"Restaurant Kogan","url":R,"logo":R+"bilder/logo-kogan.png","image":R+"bilder/og-restaurant-kogan-rostock.jpg","servesCuisine":"Georgisch","address":{"@type":"PostalAddress","streetAddress":"Warnowufer 59","postalCode":"18057","addressLocality":"Rostock","addressRegion":"Mecklenburg-Vorpommern","addressCountry":"DE"},"hasMenu":R+"speisekarte/","sameAs":["https://www.instagram.com/kogan.restaurant/"]}]}

# ---------------------------------------------------------------- Start
alt=open(K+'/material/prototyp-kino/index.html').read()
svg=re.search(r'<svg viewBox="0 0 600 470".*?</svg>',alt,re.S).group(0)
szenen=[('berge','Es beginnt im Kaukasus','ხინკალი',['Aus den georgischen Bergen kommen die Chinkali, gefaltete Teigtaschen mit einem Knoten obendrauf. Vom Schwarzen Meer kommt ein Brot, das aussieht wie ein Schiffchen.']),
('brot','Die Sonne liegt im Brot','ხაჭაპური',['Kchatschapuri ist Brot mit Käse. Das Adjaruli ist ein offenes Schiffchen, in der Mitte liegen Eigelb und Butter.','Bei uns gibt es auch das Kchatschapuri Kogan, überbacken mit Gorgonzola und Feigen.']),
('wein','Der Wein gärt unter der Erde','ქვევრი',['Ein Qvevri ist ein Tongefäß, das in der Erde vergraben wird. Darin gärt der Wein.','Unser Rkatsiteli Qvevri ist ein trockener Amberwein aus Kachetien. Er schmeckt nach Trockenfrüchten, Honig und Gewürzen.']),
('tafel','Ein Platz ist noch frei','სუფრა',['Supra heißt die georgische Festtafel. Setzen Sie sich dazu, stellen Sie die Teller in die Mitte und probieren Sie voneinander.'])]
# Kürzere Fassungen für kleine Handys
KURZ={1:'Bei uns gibt es auch das Kchatschapuri Kogan mit Gorgonzola und Feigen.',2:'Unser Rkatsiteli Qvevri ist ein trockener Amberwein aus Kachetien.'}
sz=''.join(f'<div class="bild b{i+1}">{bild(n,"")}<div class="szene"><h2>{h}</h2>{ka(k)}{"".join(f"<p>{t}</p>" if j==0 else f'<p class="lang">{t}</p><p class="kurz">{KURZ[i]}</p>' for j,t in enumerate(ts))}'+('<a class="knopf" href="kontakt/#reservieren">Tisch reservieren</a>' if i==3 else '')+'</div></div>\n' for i,(n,h,k,ts) in enumerate(szenen))
VEG=' <span class="vegan">vegan</span>'
ger=[('Kchatschapuri Kogan','','Runde Teigtasche mit georgischem Käse, überbacken mit Gorgonzola und Feigen.','kchatschapuri-kogan'),('Chinkali','','Gefaltete Teigtaschen, mit Käse oder mit Fleisch von Rind und Schwein.','chinkali'),('Badridjani',VEG,'Auberginenröllchen mit Walnusspaste, Koriander und Granatapfelkernen.','badridjani'),('Mzwadi','','Kaukasischer Spieß, mit Hähnchen oder Schwein.','mzwadi'),('Adscharuli',VEG,'Schmorgericht aus Aubergine, Kartoffel, Tomate und Paprika.','adscharuli')]
start=f'''<section class="film" aria-label="Georgische Küche in fünf Bildern"><div class="buehne">
{bild('logo','','p0',lazy=False,prio=True)}
<canvas aria-hidden="true"></canvas>
<div class="bild b0"><div class="titel"><h1><span>Georgisch</span> <span>essen am</span> <span>Stadthafen</span></h1></div>
<div class="unter"><p class="wo">Restaurant Kogan, Rostock</p><p class="lang">Moderne georgische Küche am Warnowufer in Rostock, mit Kchatschapuri, Chinkali und Wein aus Kachetien.</p><p class="kurz">Moderne georgische Küche am Warnowufer in Rostock.</p><div class="reihe"><a class="knopf" href="kontakt/#reservieren">Tisch reservieren</a><a class="leise" href="speisekarte/">Speisekarte ansehen</a></div></div></div>
{sz}<div class="docht" aria-hidden="true"><i></i></div><a class="ueber leise" href="#karte">Film überspringen</a>
</div></section>
<section class="karte hell" id="karte" tabindex="-1"><h2>Was in die Mitte kommt</h2><p class="lead">Bestellen Sie mehrere Gerichte und teilen Sie. So lernen Sie die georgische Küche am schnellsten kennen.</p>
<div class="gerichte"><ul>{''.join(f'<li><h3>{n}{v}</h3><p>{t}</p></li>' for n,v,t,_ in ger)}</ul>
<div class="wabe" aria-hidden="true"><div class="loch">{''.join(f'<img src="bilder/{b}.svg" alt="" width="600" height="600" loading="lazy" decoding="async"{" class=an" if i==0 else ""}>' for i,(*_,b) in enumerate(ger))}</div></div></div>
<a class="knopf rot" href="speisekarte/">Zur Speisekarte</a></section>
<section class="biss" id="biss"><h2>So isst man Chinkali</h2><div class="raster">
<ol><li><h3>Am Knoten nehmen</h3><p>Nehmen Sie die Teigtasche in die Hand. Der Knoten oben ist der Griff.</p></li><li><h3>Anbeißen und trinken</h3><p>In der Fleischtasche steckt Brühe. Beißen Sie ein kleines Stück ab und trinken Sie die Brühe zuerst.</p></li><li><h3>Knoten liegen lassen</h3><p>Der Knoten bleibt auf dem Teller. Am Ende zählen Sie nach, wie viele es waren.</p></li></ol>
<div class="biss-feld" data-stufe="0">{svg}<button class="knopf" type="button">Am Knoten nehmen</button><output aria-live="polite"></output></div></div>
<a class="leise weiter" href="georgische-kueche/">Georgische Küche erklärt</a></section>
{platz('','h3',False)}'''
seite('index.html','Georgisches Restaurant Rostock, Stadthafen – Kogan','Moderne georgische Küche am Stadthafen Rostock: Kchatschapuri, Chinkali und Wein aus Kachetien. Restaurant Kogan, Warnowufer 59. Jetzt Tisch reservieren.',start,ld=[LD_A],skripte=('konfig.js','film.js','platz.js'),
 vor='<link rel="preload" as="image" href="bilder/film-logo-hoch.webp" media="(max-width:600px)" fetchpriority="high"><link rel="preload" as="image" href="bilder/film-logo-breit.webp" media="(min-width:600.1px)" fetchpriority="high">\n')

# ---------------------------------------------------------------- Speisekarte
v=True
KARTE=[('vorspeisen','Vorspeisen','',[('Pkhali Bohnen','Grüne Bohnen mit Walnusspaste, Koriander und Granatapfelkernen',v),('Pkhali Spinat','Spinat mit Walnusspaste, Koriander und Granatapfelkernen',v),('Pkhali Rote Bete','Rote Bete mit Walnusspaste, Koriander und Granatapfelkernen',v),('Badridjani','Auberginenröllchen mit Walnusspaste, Koriander und Granatapfelkernen',v),('Saziwi','Hähnchen in Walnusssoße')]),
('suppen','Suppen','',[('Khartscho','Suppe auf Rindfleischbasis mit Reis und frischen Kräutern'),('Tschichirtma','Suppe mit Hähnchen, Ei und frischem Koriander')]),
('salate','Salate','',[('Kartuli mit Walnüssen','Tomate und Gurke mit Walnüssen',v),('Kartuli mit Essig und Öl','Tomate und Gurke',v),('Tomatensalat','Mit roten marinierten Zwiebeln, rotem Basilikum, Pinienkernen und Sonnenblumenöl'),('Auberginensalat','Mit Käse und Pinienkernen')]),
('teiggerichte','Teiggerichte','Kchatschapuri ist georgisches Brot mit Käse. Bei uns finden Sie auch Sorten mit Bohnen oder Fleisch.',[('Kchatschapuri Kogan','Runde Teigtasche mit georgischem Käse, überbacken mit Gorgonzola und Feigen'),('Imeruli Kchatschapuri','Runde Teigtasche mit georgischem Käse'),('Megruli Kchatschapuri','Käse im Teig und Käse obendrauf'),('Adjaruli Kchatschapuri','Offenes Schiffchen mit Käse, Eigelb und Butter'),('Kchatschapuri Lobiani','Gefüllt mit Bohnen'),('Kchatschapuri Chabizgina','Gefüllt mit Kartoffelpüree und Käse'),('Kubdari-Kchatschapuri','Gefüllt mit Hackfleisch von Schwein und Rind'),('Kchatschapuri mit Rübenblättern','Gefüllt mit Rübenblättern und Käse'),('Chinkali mit Fleisch','Gefaltete Teigtaschen mit Fleisch von Rind und Schwein'),('Chinkali mit Käse','Gefaltete Teigtaschen mit Käse')]),
('hauptgerichte','Hauptgerichte','',[('Odschauri','Schmorfleisch vom Schwein mit Kartoffeln, Zwiebeln und Knoblauch'),('Ostri','Pikantes Rinderragout in Tomatensoße'),('Tschkmeruli','Maishähnchen in Milch-Knoblauch-Soße'),('Tabaka','Gewürztes Maishähnchen, im Ganzen gebraten'),('Mzwadi','Kaukasischer Spieß, mit Hähnchen oder Schwein'),('Adscharuli','Schmorgericht aus Aubergine, Kartoffel, Tomate und Paprika',v)]),
('kinder','Für Kinder und danach','',[('Chicken Nuggets','Mit Pommes'),('Fischstäbchen','Mit Pommes'),('Dessert','Was es gibt, erfahren Sie im Restaurant')])]
WEINE=[('Saperavi','Rot, trocken','Schmeckt nach dunklen Beeren. Passt zu Lamm, Gegrilltem und gereiftem Käse. 16 bis 18 °C.'),('Kindzmarauli','Rot, halbsüß','Schmeckt nach Kirsche und Granatapfel. Passt zu Weichkäse und orientalischen Gerichten. 14 bis 16 °C.'),('Rkatsiteli Qvevri','Amberwein, trocken','Schmeckt nach Trockenfrüchten, Honig und Gewürzen. 14 bis 16 °C.')]
TRINK=[('Zedazeni-Limonade','Estragon, Saperavi-Traube, Birne oder Feijoa'),('Cream Soda',''),('Sairme','Wasser aus Georgien, still oder sprudelnd'),('Staatlich Fachingen','Still oder medium'),('Bier','Unter anderem König Ludwig Dunkel')]
nach={'teiggerichte':'<p class="reihe links"><a class="leise" href="../georgische-kueche/#kchatschapuri">Was ist Kchatschapuri?</a><a class="leise" href="../georgische-kueche/#chinkali">So isst man Chinkali</a></p>',
'hauptgerichte':'<p class="merke">Fast gleich geschrieben: Adjaruli ist das Brot mit Käse und Ei. Adscharuli ist der vegane Schmortopf.</p>'}
def gruppe(i,h,t,pos):
    li=''.join(f'<li><h3>{x[0]}{VEG if len(x)>2 else ""}</h3>'+(f'<p>{x[1]}</p>' if x[1] else '')+'</li>' for x in pos)
    return f'<section class="gang" id="{i}"><div class="gang-kopf">{laterne(i)}<h2>{h}</h2></div><div>{f"<p class=einleitung>{t}</p>" if t else ""}<ul>{li}</ul>{nach.get(i,"")}</div></section>'
menu=dia('../','brot',2,'Georgische Speisekarte','Brot mit Käse, Teigtaschen, Geschmortes und Wein aus Kachetien. Hier sehen Sie eine Auswahl unserer Gerichte.')
menu+='<div class="speisen hell"><p class="preise">Die aktuellen Preise finden Sie auf der Karte im Restaurant.</p>'+''.join(gruppe(*x) for x in KARTE)+'</div>'
menu+=f'''<section class="weine" id="weine">{bild('wein','../')}<div class="weine-text"><h2>Georgische Weine</h2><p class="einleitung">Alle drei Weine kommen aus Kachetien in Georgien. Einer davon trägt den Qvevri im Namen, das Tongefäß in der Erde.</p>
<ul>{''.join(f'<li><h3>{a}</h3><p class="art">{b}</p><p>{c}</p></li>' for a,b,c in WEINE)}</ul></div></section>'''
menu+='<div class="speisen hell">'+gruppe('getraenke','Limonade, Wasser und Bier','',TRINK)+'<section class="allergie"><h2>Allergien und Unverträglichkeiten</h2><p>Bitte sprechen Sie uns vor der Bestellung an, wenn Sie etwas nicht vertragen.</p></section></div>'
menu+=f'<section class="schluss"><h2>Hunger bekommen?</h2><div class="reihe"><a class="knopf" href="../kontakt/#reservieren">Tisch reservieren</a><a class="leise" href="{TEL}">{NR} anrufen</a></div></section>'
def mi(n,d): return {"@type":"MenuItem","name":n,**({"description":d} if d else {})}
LD_C={"@context":"https://schema.org","@type":"Menu","@id":R+"speisekarte/#menu","name":"Speisekarte Restaurant Kogan","url":R+"speisekarte/","inLanguage":"de","hasMenuSection":
 [{"@type":"MenuSection","name":h,"hasMenuItem":[mi(x[0],x[1]) for x in pos]} for _,h,_,pos in KARTE]+[{"@type":"MenuSection","name":"Georgische Weine","hasMenuItem":[mi(a,f'{b}. {c}') for a,b,c in WEINE]},{"@type":"MenuSection","name":"Limonade, Wasser und Bier","hasMenuItem":[mi(a,b) for a,b in TRINK]}]}
seite('speisekarte/index.html','Georgische Speisekarte – Restaurant Kogan Rostock','Chinkali, Kchatschapuri, Pkhali, Mzwadi und georgische Weine: ein Blick in die Speisekarte vom Restaurant Kogan am Stadthafen Rostock.',menu,'speisekarte',[LD_C],('film.js',))

# ---------------------------------------------------------------- Georgische Küche
formen=[('imeruli','Imeruli','Rund, der Käse steckt innen.'),('megruli','Megruli','Mit Käse innen und noch einmal Käse obendrauf.'),('adjaruli','Adjaruli','Ein offenes Schiffchen vom Schwarzen Meer, mit Eigelb und Butter.'),('kogan','Kchatschapuri Kogan','Unsere Variante: rund und überbacken mit Gorgonzola und Feigen.')]
KR='M-34,-150H34V-132C34,-112 104,-88 104,-14C104,74 42,134 0,172C-42,134 -104,74 -104,-14C-104,-88 -34,-112 -34,-132Z'
import random;random.seed(7)
steine=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{random.randint(5,12)}" ry="{random.randint(3,6)}" fill="{random.choice(["#5e0710","#860c14","#4a050d"])}"/>' for x,y in [(random.choice([-1,1])*random.randint(140,238),random.randint(-100,210)) for _ in range(34)])
qv=f'''<svg class="qvevri" viewBox="-240 -210 480 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: Tongefäß in der Erde, darüber Weinreben"><defs><clipPath id="qk"><path d="{KR}"/></clipPath><radialGradient id="qg" gradientUnits="userSpaceOnUse" cx="0" cy="10" r="180"><stop offset="0" stop-color="#ffe6a6"/><stop offset=".5" stop-color="#ffb648"/><stop offset="1" stop-color="#f2741a"/></radialGradient><radialGradient id="qh" gradientUnits="userSpaceOnUse" cx="0" cy="10" r="235"><stop offset="0" stop-color="#ff5a1c" stop-opacity=".85"/><stop offset="1" stop-color="#fd0202" stop-opacity="0"/></radialGradient><filter id="qs" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#12010a" flood-opacity=".7"/></filter></defs>
<path d="M-240,-138C-170,-146 -90,-134 -40,-138H40C90,-134 170,-146 240,-138V230H-240Z" fill="#6f0912"/>{steine}<circle class="schein" cy="10" r="235" fill="url(#qh)"/>
<g filter="url(#qs)"><path d="{KR}" transform="translate(0 -1) scale(1.12)" fill="#a50d14"/></g><path d="{KR}" fill="#3c050c"/>
<g clip-path="url(#qk)"><g class="fuellung"><path class="welle" d="M-330,-96q22,-9 44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0t44,0V190H-330Z" fill="url(#qg)"/></g></g>
<path d="M-240,-186C-160,-170 -90,-196 0,-184C90,-196 160,-170 240,-186" fill="none" stroke="#a50d14" stroke-width="5"/>{''.join(blatt(x,y,30,9,r,'#a50d14',False) for x,y,r in((-190,-180,60),(-176,-178,110),(-70,-186,70),(-54,-187,120),(74,-187,60),(92,-187,115),(186,-180,70),(204,-182,120)))}{''.join(kreis(cx+(j-(n-1)/2)*9,-168+i*8,4.4,'#c4121a') for cx in(-120,132) for i,n in enumerate((4,3,2,1)) for j in range(n))}</svg>'''
abc='აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ';assert len(abc)==33
P2='../'
kue=dia('../','berge',1,'Georgische Küche, einfach erklärt','Fünf Wörter für Ihren ersten Abend bei uns.')
kue+=f'''<section class="wort hell" id="kchatschapuri"><h2>Was ist Kchatschapuri?</h2>{ka('ხაჭაპური','ka gross')}<p class="einleitung">Im Namen stecken die georgischen Wörter für Käse und Brot, und genau das ist es auch. Je nach Region sieht es anders aus. Sie lesen es auch als Chatschapuri oder Khachapuri.</p>
<ul class="formen">{''.join(f'<li>{laterne(i)}<h3>{n}</h3><p>{t}</p></li>' for i,n,t in formen)}</ul><a class="leise" href="../speisekarte/#teiggerichte">Kchatschapuri auf unserer Karte</a></section>
<section class="wort rotgrund" id="chinkali"><div class="zwei"><div><h2>Wie isst man Chinkali?</h2>{ka('ხინკალი','ka gross')}<p>Chinkali, auch Khinkali geschrieben, sind gefaltete Teigtaschen aus den Bergen.</p><p>Man hält sie am Knoten, beißt an und trinkt die Brühe. Der Knoten bleibt auf dem Teller, so zählt man mit.</p><a class="leise" href="../#biss">Schritt für Schritt ausprobieren</a></div>
<img class="chinkali-bild" src="../bilder/chinkali.svg" width="600" height="600" loading="lazy" decoding="async" alt="Illustration: fünf Chinkali im Kreis auf einem roten Teller, von oben"></div></section>
<section class="wort erde" id="qvevri"><div class="zwei">{qv}<div><h2>Was ist ein Qvevri?</h2>{ka('ქვევრი','ka gross')}<p>Ein Qvevri ist ein Tongefäß. Es wird vergraben, und darin gärt der Wein. Diese Methode gehört seit 2013 zum Kulturerbe der UNESCO.</p><p>Wein aus Georgien hat eine lange Geschichte. Die ältesten Spuren sind rund 8.000 Jahre alt.</p><p>Bei uns probieren Sie den Rkatsiteli Qvevri, einen trockenen Amberwein aus Kachetien.</p><a class="leise" href="../speisekarte/#weine">Unsere georgischen Weine</a></div></div></section>
<div class="paar hell"><section class="wort" id="supra">{laterne('supra')}<h2>Was bedeutet Supra?</h2>{ka('სუფრა','ka gross')}<p>Das Wort meint das Tischtuch und zugleich das Festmahl darauf. Für einen Abend bei uns heißt das: Bestellen Sie ruhig verschiedene Gerichte und teilen Sie.</p></section>
<section class="wort" id="tamada">{laterne('tamada')}<h2>Wer ist der Tamada?</h2>{ka('თამადა','ka gross')}<p>Der Tamada ist der Tischmeister. Er führt die Runde durch die Trinksprüche.</p></section></div>
<section class="wort schrift" id="schrift"><h2>Und diese runden Buchstaben?</h2><p>Das ist die georgische Schrift. Sie hat 33 Buchstaben und kommt normalerweise ohne Großbuchstaben aus. Gelesen wird von links nach rechts.</p><div class="abc" lang="ka" aria-hidden="true">{''.join(f'<span>{c}</span>' for c in abc)}</div></section>
<section class="schluss"><h2>Genug gelesen, jetzt probieren</h2><div class="reihe"><a class="knopf" href="../kontakt/#reservieren">Tisch reservieren</a><a class="leise" href="../speisekarte/">Speisekarte ansehen</a></div></section>'''
seite('georgische-kueche/index.html','Georgische Küche erklärt – Restaurant Kogan Rostock','Was ist Kchatschapuri, wie isst man Chinkali und was bedeutet Supra? Die georgische Küche kurz erklärt, vom Restaurant Kogan in Rostock.',kue,'georgische-kueche',None,('film.js',))

# ---------------------------------------------------------------- Kontakt
kon=dia('../','tafel',4,'Tisch reservieren am Stadthafen','Restaurant Kogan, Warnowufer 59, 18057 Rostock.','<a class="leise" href="../speisekarte/">Vorher in die Karte schauen</a>','flach')+platz('../','h2',True)
seite('kontakt/index.html','Tisch reservieren und Anfahrt – Restaurant Kogan Rostock','Tisch im Restaurant Kogan reservieren: Warnowufer 59, 18057 Rostock, am Stadthafen. Mit Öffnungszeiten, Kontakt und Route.',kon,'kontakt',[LD_A],('konfig.js','film.js','platz.js'),kontakt=True)

# ---------------------------------------------------------------- Recht und 404
F=lambda t:f'<mark>[FEHLT: {t}]</mark>'
def recht(motiv,h1,teile): return f'<div class="recht-seite"><div class="recht-kopf">{laterne(motiv)}<h1>{h1}</h1></div><div class="recht-text hell">'+''.join(f'<section><h2>{h}</h2>{t}</section>' for h,t in teile)+'</div></div>'
seite('impressum/index.html','Impressum – Restaurant Kogan Rostock','',recht('hafen','Impressum',[('Angaben gemäß § 5 DDG',f'<p>Restaurant Kogan<br>{F("Inhaber und Rechtsform, bitte bestätigen")}<br>Warnowufer 59<br>18057 Rostock</p>'),('Kontakt',f'<p>Telefon: <a href="{TEL}">{NR}</a><br>E-Mail: <a href="mailto:{MAIL}">{MAIL}</a></p>'),('Umsatzsteuer',f'<p>{F("Umsatzsteuer-Identifikationsnummer, falls vorhanden")}</p>'),('Registereintrag',f'<p>{F("nur falls eingetragen, sonst Abschnitt streichen")}</p>'),('Zuständige Behörde',f'<p>{F("nur falls erforderlich, sonst Abschnitt streichen")}</p>'),('Verbraucher&shy;streitbeilegung',f'<p>{F("Erklärung des Betriebs")}</p>')]))
seite('datenschutz/index.html','Datenschutz – Restaurant Kogan Rostock','',recht('schloss','Datenschutz',[(h,f'<p>{F(t)}</p>') for h,t in(('Verantwortlich','Name und Anschrift wie im Impressum'),('Hosting und Server-Protokolle','Anbieter und Rechtstext'),('Kontakt per <span class=nb>E-Mail</span> und Telefon','Rechtstext'),('Tischanfragen','Rechtstext, abhängig vom Reservierungsweg'),('Link zu Google Maps','Rechtstext'),('Cookies und Schriften','Text nach der technischen Endprüfung'),('Ihre Rechte','Rechtstext mit zuständiger Aufsichtsbehörde'))]))
seite('404.html','Seite nicht gefunden – Restaurant Kogan','',f'<section class="leer">{laterne("stuhl")}<div><h1>Dieser Platz ist leer</h1><p>Die Seite gibt es nicht oder nicht mehr. Hier geht es weiter:</p><div class="reihe"><a class="knopf" href="/">Zur Startseite</a><a class="leise" href="/speisekarte/">Speisekarte ansehen</a><a class="leise" href="/kontakt/#reservieren">Tisch reservieren</a></div></div></section>')
print('gebaut')
