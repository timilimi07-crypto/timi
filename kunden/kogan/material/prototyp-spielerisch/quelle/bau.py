import os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
TEL='+491632552496'; TELT='0163 255 24 96'; MAIL='info@restaurant-kogan.de'
BR=[('kogan','Kchatschapuri Kogan','Die runde Teigtasche des Hauses: georgischer Käse, überbacken mit Gorgonzola und Feigen.'),
('imeruli','Imeruli','Rund und geschlossen. Der georgische Käse steckt im Teig.'),
('megruli','Megruli','Wie Imeruli, traditionell mit einer zweiten Schicht Käse obendrauf.'),
('adjaruli','Adjaruli','Das offene Schiffchen vom Schwarzen Meer, traditionell mit Eigelb und Butter.'),
('lobiani','Lobiani','Gefüllt mit Bohnen.'),('chabizgina','Chabizgina','Gefüllt mit Kartoffelpüree und Käse.'),
('kubdari','Kubdari','Gefüllt mit Hackfleisch von Schwein und Rind.'),('rueben','Mit Rübenblättern','Rübenblätter und Käse im Teig.')]
W=[('saperavi','Saperavi','Rot, trocken, aus Kachetien. Dunkle Beeren.'),('kindzmarauli','Kindzmarauli','Rot, halbsüß, aus Kachetien. Kirsche und Granatapfel.'),('rkatsiteli','Rkatsiteli Qvevri','Amberwein, trocken, aus Kachetien. Trockenfrüchte, Honig, Gewürze.')]
K=[('Vorspeisen',[('Pkhali Bohnen','Grüne Bohnen, Walnusspaste, Koriander, Granatapfelkerne. Vegan.'),('Pkhali Spinat','Walnusspaste, Koriander, Granatapfelkerne. Vegan.'),('Pkhali Rote Bete','Walnusspaste, Koriander, Granatapfelkerne. Vegan.'),('Badridjani','Auberginenröllchen, Walnusspaste, Koriander, Granatapfelkerne. Vegan.'),('Saziwi','Hähnchen in Walnusssoße.')]),
('Suppen',[('Khartscho','Rindfleischbasis, Reis, frische Kräuter.'),('Tschichirtma','Hähnchen, Ei, frischer Koriander.')]),
('Salate',[('Kartuli mit Walnüssen','Tomate, Gurke. Vegan.'),('Kartuli mit Essig und Öl','Tomate, Gurke. Vegan.'),('Tomatensalat','Rote marinierte Zwiebeln, rotes Basilikum, Pinienkerne, Sonnenblumenöl.'),('Auberginensalat','Käse, Pinienkerne.')]),
('Kchatschapuri',[(n,t) for _,n,t in BR]),('Chinkali',[('Chinkali mit Käse','Teigtaschen, Käse.'),('Chinkali mit Fleisch','Teigtaschen, Rind und Schwein.')]),
('Hauptgerichte',[('Odschauri','Schmorfleisch vom Schwein, Kartoffeln, Zwiebeln, Knoblauch.'),('Ostri','Pikantes Rinderragout, Tomatensoße.'),('Tschkmeruli','Maishähnchen, Milch-Knoblauch-Soße.'),('Tabaka','Gewürztes Maishähnchen, im Ganzen gebraten.'),('Mzwadi','Kaukasischer Spieß, Hähnchen oder Schwein.'),('Adscharuli','Schmorgericht aus Aubergine, Kartoffel, Tomate, Paprika. Vegan.')]),
('Weine',[(n,t) for _,n,t in W])]
def nav(u,akt):
    S=[('speisekarte','Speisekarte'),('georgische-kueche','Georgische Küche'),('kontakt','Kontakt')]
    return ''.join(f'<a href="{u}{s}/index.html"{" aria-current=page" if s==akt else ""}>{t}</a>' for s,t in S)
def seite(pfad,titel,haupt,akt='',beschr=''):
    u='' if not pfad else '../'
    res=f'{u}index.html#reservieren'
    html=f'''<!doctype html>
<html lang="de" class="nojs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>{titel}</title><meta name="description" content="{beschr or titel}"><meta name="theme-color" content="#e00008"><link rel="icon" href="{u}img/logo-kogan.svg">
<link rel="preload" href="{u}fonts/caprasimo-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="{u}stil.css"><script>document.documentElement.className='js'</script></head><body>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf"><a class="marke" href="{u}index.html" aria-label="Restaurant Kogan, Startseite"><span><img src="{u}img/logo-kogan.svg" alt="" width="370" height="413"></span>Kogan</a>
<nav aria-label="Hauptmenü" class="nurgross">{nav(u,akt)}<a class="knopf hell" href="{res}">Tisch reservieren</a></nav>
<details class="menue"><summary>Menü</summary><div>{nav(u,akt)}<a href="{res}">Tisch reservieren</a></div></details></header>
<main id="inhalt">{haupt.replace('@@',u)}</main>
<footer class="fuss dunkel"><div><p>Restaurant Kogan<br>Warnowufer 59, 18057 Rostock</p><p><a href="tel:{TEL}">{TELT}</a><br><a href="mailto:{MAIL}">{MAIL}</a></p><p>{nav(u,akt).replace('</a>','</a> &ensp;')}<br><a href="{u}impressum/index.html">Impressum</a> &ensp;<a href="{u}datenschutz/index.html">Datenschutz</a></p></div>
<p class="klein">Unverbindlicher Entwurf. Speisen sind Illustrationen, keine Fotos aus dem Restaurant.</p><p class="gross" aria-hidden="true">Kogan</p></footer>
<div class="leiste"><a class="knopf" href="tel:{TEL}">Anrufen</a><a class="knopf" href="{res}"><img src="{u}img/stueck-klein.webp" alt="" width="70" height="70">Tisch reservieren</a></div>
<script src="{u}spiel.js"></script></body></html>'''
    d=os.path.join(P,pfad); os.makedirs(d,exist_ok=True); open(os.path.join(d,'index.html'),'w').write(html)
ZEIT='''<div><p class="status" id="status" hidden></p><table><caption class="vh">Öffnungszeiten</caption>'''+''.join(f'<tr data-tag="{i}"><th scope="row">{t}</th><td>{z} Uhr</td></tr>' for i,t,z in [(1,'Montag','17–22'),(2,'Dienstag','17–22'),(3,'Mittwoch','17–22'),(4,'Donnerstag','17–22'),(5,'Freitag','17–24'),(6,'Samstag','14–24'),(0,'Sonntag','14–22')])+'</table></div>'
BESUCH=f'''<section class="teil besuch"><div><h2>Am Stadthafen, direkt am Warnowufer.</h2><address>Restaurant Kogan<br>Warnowufer 59<br>18057 Rostock</address>
<div class="reihe"><a class="knopf" href="https://www.google.com/maps/dir/?api=1&amp;destination=Warnowufer+59%2C+18057+Rostock" rel="noopener" target="_blank">Route planen</a><a class="knopf linie" href="tel:{TEL}">{TELT}</a></div></div>{ZEIT}</section>'''
sorten=''.join(f'<li><button type="button" data-brot="{k}" aria-pressed="{"true" if i==0 else "false"}"><b>{n}</b><small>{t}</small></button></li>' for i,(k,n,t) in enumerate(BR))
weine=''.join(f'<label><input type="radio" name="wein" value="{k}"{" checked" if i==0 else ""}><span><b>{n}</b>{t}</span></label>' for i,(k,n,t) in enumerate(W))
aus=[K[0][1][3],K[0][1][4],K[1][1][0],K[5][1][0],K[5][1][4],K[5][1][5]]
start=f'''
<section class="hero rot" id="hero"><div class="buehne"><div class="tuch"></div>
<div class="teller" aria-hidden="true"><svg viewBox="-100 -112 200 224"><path d="M0-108 94-54V54L0 108-94 54V-54z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="M0-101 88-50.500V50.500L0 101-88 50.500V-50.500z" fill="none" stroke="#e8e9f1" stroke-width="1.600" stroke-linejoin="round"/></svg></div>
<img class="zeichen" src="@@img/logo-kogan.svg" alt="" width="370" height="413">
<canvas id="kaese" aria-hidden="true"></canvas><noscript><img src="@@img/brot-kogan.webp" alt="" style="position:absolute;right:8vw;bottom:14vh;width:44vw"></noscript>
<button id="griff" type="button" tabindex="-1" aria-hidden="true"></button>
<div class="zieh" aria-hidden="true">Ziehen <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18 19 6M10 5h9.500v9"/></svg></div>
<div class="sagt"><h1>Georgien zum Zugreifen.</h1><div><p class="lead">Moderne georgische Küche am Rostocker Stadthafen. Mit den Händen, aus der Mitte, für alle.</p>
<div class="reihe"><a class="knopf hell" href="#reservieren">Tisch reservieren</a><a class="knopf linie" href="@@speisekarte/index.html">Speisekarte</a></div>
<div class="fund"><p id="fund" aria-live="polite">Kchatschapuri Kogan, mit Gorgonzola und Feigen.</p><button type="button" id="reiss">Stück abreißen</button></div></div></div>
</div></section>
<section class="teil brote" id="brote"><header><h2>Werfen Sie eins in die Luft.</h2><p>Kchatschapuri heißt Käsebrot: <span lang="ka">ხაჭაპური</span>, aus den Wörtern für Käse und Brot. Kogan backt es mit verschiedenen Füllungen. Welche soll landen?</p></header>
<div class="wurf"><button type="button" id="wurf" aria-label="Nächstes Brot werfen"><img id="wurfbild" src="@@img/brot-kogan.webp" alt="" width="720" height="720"></button><div class="schatten"></div><span class="ka" lang="ka">ხაჭაპური</span></div>
<ul class="sorten">{sorten}</ul></section>
<section class="teil blau" id="chinkali-teil"><div class="chin"><div class="topf" id="topf"><div class="platte"></div><div id="chinkali"><img class="ganz" src="@@img/chinkali.webp" alt="" width="720" height="720" loading="lazy"><img class="biss" src="@@img/chinkali-biss.webp" alt="" width="720" height="720" loading="lazy"><i class="tropf"></i></div></div>
<div><h2>Chinkali isst man am Knoten.</h2><ol class="schritte"><li><button type="button" data-s="1"><span><b>Fassen</b>Nehmen Sie die Teigtasche oben am Knoten. Besteck brauchen Sie nicht.</span></button></li><li><button type="button" data-s="2"><span><b>Anbeißen und schlürfen</b>Erst ein kleiner Biss, dann die Brühe trinken. Vorsicht, heiß.</span></button></li><li><button type="button" data-s="3"><span><b>Knoten liegen lassen</b>Der Knoten bleibt auf dem Teller. So zählt der Tisch mit.</span></button></li></ol>
<p class="zahl" id="zahl" aria-live="polite">Noch kein Knoten auf Ihrem Teller.</p><p>Bei Kogan gibt es Chinkali mit Käse oder mit Fleisch vom Rind und Schwein.</p></div></div></section>
<section class="teil dunkel" id="supra"><div class="tafel"><div><h2>Einer spricht, alle stoßen an.</h2><p style="margin-top:28px">Supra heißt das georgische Festmahl, und Supra heißt auch das Tischtuch. Alles steht in der Mitte, jeder kostet von jedem Gericht. Ein Tamada, der Tischmeister, führt mit Trinksprüchen durch den Abend.</p>
<fieldset class="weine"><legend>Was kommt ins Glas?</legend>{weine}</fieldset><button type="button" class="knopf hell" id="prost">Anstoßen</button></div>
<div class="trink"><canvas id="glaeser" aria-hidden="true"></canvas><p class="ruf"><span lang="ka">გაუმარჯოს!</span><small>Gaumardschos, zum Wohl</small></p></div></div></section>
<section class="teil karte"><h2>Und dann kommt noch mehr auf den Tisch.</h2><ul class="gerichte">{''.join(f"<li><h3>{n}</h3><p>{t}</p></li>" for n,t in aus)}</ul><a class="knopf" href="@@speisekarte/index.html">Ganze Speisekarte ansehen</a></section>
<section class="teil tisch rot" id="reservieren"><div class="tuch"></div><div class="innen"><div><h2>Für wie viele sollen wir teilen?</h2>
<form class="form" id="form"><div class="breit leute"><span id="lp">Personen</span><div class="zaehl" role="group" aria-labelledby="lp"><button type="button" id="minus" aria-label="Eine Person weniger">−</button><output id="n" aria-live="polite">4</output><button type="button" id="plus" aria-label="Eine Person mehr">+</button></div></div>
<label>Tag<select id="tag" name="tag"></select></label><label>Uhrzeit<select id="uhr" name="uhr"></select></label><label class="breit">Ihr Name<input id="name" name="name" autocomplete="name" required></label>
<button class="knopf hell breit" type="submit">Anfrage als E-Mail öffnen</button></form><p class="klein">Ihr Mailprogramm öffnet sich mit der fertigen Anfrage. Der Tisch steht, sobald Kogan zusagt. Schneller geht es am Telefon: <a href="tel:{TEL}"><b>{TELT}</b></a></p></div><canvas id="teilen" aria-hidden="true"></canvas></div></section>
{BESUCH}'''
seite('','Restaurant Kogan: georgische Küche am Stadthafen Rostock',start,beschr='Kchatschapuri, Chinkali und georgischer Wein am Warnowufer 59 in Rostock. Tisch reservieren und Speisekarte ansehen.')
def kopf(h,t,b): return f'<section class="unter rot"><div class="tuch"></div><img src="@@img/{b}.webp" alt="" width="900" height="900"><div class="txt"><h1>{h}</h1><p>{t}</p></div></section>'
seite('speisekarte','Speisekarte: Restaurant Kogan Rostock',kopf('Alles in die Mitte.','Bestellen Sie mehrere Gerichte und teilen Sie. Preise und Allergene ergänzt das Restaurant.','brot-megruli')+''.join(f'<section class="teil karte" style="padding-block:clamp(50px,6vw,90px);{"background:#fff" if i%2 else ""}"><h2>{g}</h2><ul class="gerichte" style="margin-bottom:0">{"".join(f"<li><h3>{n}</h3><p>{t}</p></li>" for n,t in l)}</ul></section>' for i,(g,l) in enumerate(K)),'speisekarte')
seite('georgische-kueche','Georgische Küche: Restaurant Kogan Rostock',kopf('Brot, Knoten, Trinkspruch.','Ein kleines Wörterbuch für Ihren ersten georgischen Abend.','brot-adjaruli')+'<section class="teil"><ul class="gerichte" style="margin:0">'+''.join(f'<li><h3>{n}</h3><p lang="ka" style="color:var(--tuch-tief);font-size:1.4rem">{g}</p><p>{t}</p></li>' for n,g,t in [('Kchatschapuri','ხაჭაპური','Käsebrot. Der Name setzt sich aus den Wörtern für Käse und Brot zusammen.'),('Chinkali','ხინკალი','Teigtaschen aus den Bergen. Am Knoten fassen, anbeißen, Brühe trinken.'),('Supra','სუფრა','Das Festmahl und zugleich das Tischtuch.'),('Tamada','თამადა','Tischmeister. Er führt mit Trinksprüchen durch den Abend.'),('Qvevri','ქვევრი','Tongefäß, das für die Weingärung vergraben wird. Die Methode ist seit 2013 UNESCO-Kulturerbe.'),('Wein','ღვინო','Funde aus Georgien belegen rund 8.000 Jahre Weingeschichte.')])+'</ul></section>','georgische-kueche')
seite('kontakt','Kontakt und Öffnungszeiten: Restaurant Kogan Rostock',kopf('Kommen Sie an den Tisch.','Warnowufer 59, 18057 Rostock','brot-imeruli')+BESUCH,'kontakt')
for s,t in (('impressum','Impressum'),('datenschutz','Datenschutz')): seite(s,t+': Restaurant Kogan',kopf(t,'[FEHLT: Text liefert das Restaurant]','brot-imeruli'))
