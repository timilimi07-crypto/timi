import math
D='/home/user/timi/kunden/kogan/material/prototyp-kino/'
import os
def kopf(t,b,akt,r,film):
    n=[('speisekarte','Speisekarte'),('georgische-kueche','Georgische Küche'),('kontakt','Kontakt')]
    nav=''.join(f'<a href="{r}{s}/index.html"{" aria-current=page" if s==akt else ""}>{l}</a>' for s,l in n)
    return f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#1E0208">
<title>{t}</title><meta name="description" content="{b}">
<link rel="icon" href="{r}assets/logo-kogan.png">
<link rel="stylesheet" href="{r}assets/style.css">
</head>
<body>
<a class="weg" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf">
<a class="marke" href="{r}index.html"><img src="{r}assets/logo-kogan.png" width="370" height="413" alt="">Restaurant Kogan</a>
<nav id="nav" aria-label="Hauptmenü">{nav}</nav>
<a class="knopf" href="{r}kontakt/index.html#reservieren">Tisch reservieren</a>
<button class="menue" type="button" aria-expanded="false" aria-controls="nav">Menü</button>
</header>
<main id="inhalt">'''
ROUTE='https://www.google.com/maps/dir/?api=1&amp;destination=Warnowufer+59,+18057+Rostock'
def fuss(r): return f'''</main>
<footer class="fuss"><img src="{r}assets/logo-kogan.png" width="370" height="413" alt="Logo Restaurant Kogan" loading="lazy">
<p>Unverbindliche Demo. Alle Bilder sind Illustrationen und zeigen weder das Restaurant noch Originalgerichte.</p>
<a href="{r}kontakt/index.html#impressum">Impressum</a><a href="{r}kontakt/index.html#datenschutz">Datenschutz</a></footer>
<div class="leiste"><a href="tel:+491632552496">Anrufen</a><a href="{r}kontakt/index.html#reservieren">Tisch reservieren</a><a href="{ROUTE}">Route</a></div>
<script src="{r}assets/schichten.js"></script><script src="{r}assets/film.js"></script><script src="{r}assets/site.js"></script>
</body></html>'''
pers=''.join(f'<label><input type="radio" name="personen" value="{i}"{" checked" if i==2 else ""}><span>{i if i<7 else "7+"}</span></label>' for i in range(1,8))
def platz(h='h2'): return f'''<section class="platz" id="reservieren"><h2>Ihr Platz am Tisch</h2><div class="raster">
<form class="anfrage" onsubmit="return false">
<fieldset><legend>Wie viele Personen?</legend><div class="wahl sechs">{pers}</div></fieldset>
<fieldset><legend>An welchem Tag?</legend><div class="wahl tage"></div></fieldset>
<fieldset><legend>Um wie viel Uhr?</legend><div class="wahl zeiten"></div></fieldset>
<p class="satz" aria-live="polite">Rufen Sie uns an oder schreiben Sie uns.</p>
<div class="reihe"><a class="knopf mail" href="mailto:info@restaurant-kogan.de">Anfrage per E-Mail</a><a class="leise" href="tel:+491632552496">0163 255 24 96 anrufen</a></div>
<p class="klein">Die Anfrage öffnet Ihr E-Mail-Programm. Fest ist der Tisch erst, wenn das Restaurant zusagt.</p>
</form>
<div><p class="status"><i></i><span>Öffnungszeiten</span></p>
<table><tr data-t="1,2,3,4"><th scope="row">Montag bis Donnerstag</th><td>17–22 Uhr</td></tr><tr data-t="5"><th scope="row">Freitag</th><td>17–24 Uhr</td></tr><tr data-t="6"><th scope="row">Samstag</th><td>14–24 Uhr</td></tr><tr data-t="0"><th scope="row">Sonntag</th><td>14–22 Uhr</td></tr></table>
<address>Warnowufer 59<br>18057 Rostock, Stadthafen</address>
<a class="leise" href="{ROUTE}">Route planen</a></div>
</div></section>'''
# Chinkali von der Seite
def pl():
    s=''
    for i in range(-5,6):
        x=300+i*7;X=300+i*37;s+=f'<path d="M{x},142C{x+i*3},176 {X},196 {X+i*3},{300-abs(i)*7}" fill="none" stroke="#c98f52" stroke-width="{6-abs(i)*.35:.1f}" stroke-linecap="round"/>'
    return s
rand=''.join(f'<path transform="translate({300+262*math.cos(a):.1f} {372+68*math.sin(a):.1f}) scale(1 .5) rotate({math.degrees(a):.0f})" d="M-10,0C-4,-7 6,-7 12,0C6,7 -4,7 -10,0Z" fill="#56050f"/>' for a in [2*math.pi*i/44 for i in range(44)])
chin=f'''<svg viewBox="0 0 600 470" role="img" aria-label="Illustration: eine Chinkali-Teigtasche auf einem Teller"><defs>
<filter id="fs" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#22030a" flood-opacity=".5"/></filter>
<clipPath id="bissform"><path d="M0,0H372A34,34 0 0 0 392,214A36,36 0 0 0 402,270A34,34 0 0 0 440,330H0Z"/></clipPath>
<g id="knoten"><path d="M268,146C262,120 270,92 284,84C296,76 312,78 320,88C334,98 336,124 332,146C316,156 284,156 268,146Z" fill="#fff1d8"/><path d="M284,140C280,120 284,104 292,96M301,142C300,120 302,106 304,96M317,140C320,122 318,108 314,100" fill="none" stroke="#c98f52" stroke-width="4" stroke-linecap="round"/></g></defs>
<g filter="url(#fs)"><ellipse cx="300" cy="372" rx="290" ry="84" fill="#7a0711"/></g>{rand}<g filter="url(#fs)"><ellipse cx="300" cy="366" rx="226" ry="56" fill="#99101a"/></g>
<g class="abgelegt"></g>
<g class="tasche" filter="url(#fs)"><g class="rumpf">
<path class="fuell" d="M330,190C400,180 470,220 474,280C476,330 420,350 340,346Z" fill="#8a3a18"/><g class="fuell" fill="#c9622a"><circle cx="398" cy="238" r="11"/><circle cx="424" cy="284" r="13"/><circle cx="392" cy="308" r="10"/><circle cx="440" cy="314" r="8"/></g>
<g class="teig"><path d="M270,140C250,176 118,204 102,290C92,346 190,362 300,362C410,362 508,346 498,290C482,204 350,176 330,140Z" fill="#f6e0bd"/>{pl()}</g>
<g class="bruehe" fill="#ffd27a"><path d="M452,330c12,18 14,30 0,34c-14,-4 -12,-16 0,-34Z"/><path d="M418,344c9,14 10,22 0,26c-10,-4 -9,-12 0,-26Z"/></g></g>
<use class="knoten" href="#knoten"/></g></svg>'''
ger=[('kchatschapuri-kogan','Kchatschapuri Kogan','Runde Teigtasche mit georgischem Käse, überbacken mit Gorgonzola und Feigen.',0),
('chinkali','Chinkali','Gefaltete Teigtaschen, mit Käse oder mit Fleisch von Rind und Schwein.',0),
('badridjani','Badridjani','Auberginenröllchen mit Walnusspaste, Koriander und Granatapfelkernen.',1),
('mzwadi','Mzwadi','Kaukasischer Spieß, mit Hähnchen oder Schwein.',0),
('adscharuli','Adscharuli','Gemüse-Schmorgericht mit Aubergine, Kartoffel, Tomate und Paprika.',1)]
gl=''.join(f'<li><h3>{n}{"<span class=vegan>vegan</span>" if v else ""}</h3><p>{t}</p></li>' for _,n,t,v in ger)
gi=''.join(f'<img src="assets/illu/{f}.svg" alt="" width="600" height="600">' for f,*_ in ger)
index=kopf('Restaurant Kogan: georgische Küche am Stadthafen Rostock','Moderne georgische Küche am Warnowufer 59 in Rostock. Kchatschapuri, Chinkali und Wein aus Kachetien. Tisch reservieren.','','',1)+f'''
<section class="film" aria-label="Georgische Küche in fünf Bildern"><div class="buehne">
<canvas aria-hidden="true"></canvas><img class="ersatz" src="assets/logo-kogan.png" alt="" aria-hidden="true">
<div class="hero-text">
<div class="titel"><h1><span>Georgisch</span><span>essen am</span><span>Stadthafen</span></h1></div>
<div class="unter"><p>Moderne georgische Küche am Warnowufer in Rostock, mit Kchatschapuri, Chinkali und Wein aus Kachetien.</p><div class="reihe"><a class="knopf" href="kontakt/index.html#reservieren">Tisch reservieren</a><a class="leise" href="speisekarte/index.html">Speisekarte ansehen</a></div></div>
</div>
<div class="szene"><h2>Es beginnt im Kaukasus</h2><span class="ka" lang="ka">კავკასია</span><p>Georgien liegt zwischen dem Schwarzen Meer und dem hohen Kaukasus. Aus den Bergen kommen die Chinkali, von der Küste kommt ein Brot, das aussieht wie ein Schiff.</p></div>
<div class="szene"><h2>Die Sonne liegt im Brot</h2><span class="ka" lang="ka">ხაჭაპური</span><p>Kchatschapuri ist Brot mit Käse. Beim Adjaruli ist es ein offenes Schiffchen mit Eigelb und Butter in der Mitte.</p><p>Bei uns gibt es auch das Kchatschapuri Kogan, überbacken mit Gorgonzola und Feigen.</p></div>
<div class="szene"><h2>Der Wein gärt unter der Erde</h2><span class="ka" lang="ka">ქვევრი</span><p>Ein Qvevri ist ein Tongefäß, das in der Erde vergraben wird. Darin entsteht der Wein.</p><p>Unser Rkatsiteli Qvevri ist ein trockener Amberwein aus Kachetien mit Noten von Trockenfrüchten, Honig und Gewürzen.</p></div>
<div class="szene"><h2>Ein Platz ist noch frei</h2><span class="ka" lang="ka">სუფრა</span><p>Supra heißt die georgische Festtafel. Die Gerichte stehen in der Mitte, und jeder kostet von allem.</p><a class="knopf" href="kontakt/index.html#reservieren">Tisch reservieren</a></div>
<div class="docht" aria-hidden="true"><i></i></div><a class="ueber leise" href="#karte">Film überspringen</a>
</div></section>
<section class="karte hell" id="karte"><h2>Was in die Mitte kommt</h2><p class="lead">Bestellen Sie mehrere Gerichte und teilen Sie. So wird in Georgien gegessen, und so lernen Sie die Küche am schnellsten kennen.</p>
<div class="gerichte"><ul>{gl}</ul><div class="wabe" aria-hidden="true"><div class="loch">{gi}</div></div></div>
<a class="knopf rot" href="speisekarte/index.html">Ganze Speisekarte ansehen</a></section>
<section class="biss"><div class="b-kopf"><h2>So isst man Chinkali</h2></div><div class="raster">
<ol><li><h3>Am Knoten nehmen</h3><p>Mit der Hand, ganz ohne Besteck. Der Teigknoten oben ist der Griff.</p></li><li><h3>Anbeißen und trinken</h3><p>In der Fleischtasche steckt heiße Brühe. Kleiner Biss, Brühe trinken, dann essen.</p></li><li><h3>Knoten liegen lassen</h3><p>Der Knoten bleibt auf dem Teller. So sieht am Ende jeder, wie viele es waren.</p></li></ol>
<div class="biss-feld" data-stufe="0">{chin}<button class="knopf" type="button">Am Knoten nehmen</button><output aria-live="polite"></output></div></div></section>
{platz()}'''+fuss('')
open(D+'index.html','w').write(index)
def seite(slug,titel,b,szene,h1,p,inh):
    os.makedirs(D+slug,exist_ok=True)
    open(D+slug+'/index.html','w').write(kopf(titel,b,slug,'../',0)+f'<section class="dia" data-szene="{szene}"><canvas aria-hidden="true"></canvas><div><h1>{h1}</h1><p>{p}</p></div></section>{inh}'+fuss('../'))
def dl(x): return '<dl>'+''.join(f'<div><dt>{a}</dt><dd>{c}</dd></div>' for a,c in x)+'</dl>'
seite('speisekarte','Speisekarte: Restaurant Kogan Rostock','Vorspeisen, Teiggerichte, Hauptgerichte und georgische Weine im Restaurant Kogan.',2,'Speisekarte','Eine Auswahl unserer Gerichte. Preise und Allergene folgen mit der aktuellen Karte des Hauses.',
'<div class="inhalt hell"><h2>Teiggerichte</h2>'+dl([('Kchatschapuri Kogan','Georgischer Käse, überbacken mit Gorgonzola und Feigen'),('Imeruli Kchatschapuri','Georgischer Käse'),('Kchatschapuri Lobiani','Bohnen'),('Chinkali','Mit Käse oder mit Fleisch von Rind und Schwein')])+'<h2>Hauptgerichte</h2>'+dl([('Tschkmeruli','Maishähnchen in Milch-Knoblauch-Soße'),('Ostri','Pikantes Rinderragout in Tomatensoße'),('Mzwadi','Kaukasischer Spieß, Hähnchen oder Schwein'),('Adscharuli','Vegan: Aubergine, Kartoffel, Tomate, Paprika')])+'<h2>Weine</h2>'+dl([('Saperavi','Rot, trocken, Kachetien'),('Kindzmarauli','Rot, halbsüß, Kachetien'),('Rkatsiteli Qvevri','Amberwein, trocken, Kachetien')])+'</div>')
seite('georgische-kueche','Georgische Küche erklärt: Restaurant Kogan Rostock','Was sind Kchatschapuri, Chinkali, Qvevri und Supra?',1,'Georgische Küche','Vier Wörter, mit denen Sie die Karte verstehen.',
'<div class="inhalt hell">'+dl([('Kchatschapuri','Brot mit Käse. Je nach Region rund oder als offenes Schiffchen.'),('Chinkali','Gefaltete Teigtaschen mit Käse oder Fleisch. Man isst sie mit der Hand.'),('Qvevri','Tongefäß, das vergraben wird und in dem Wein gärt.'),('Supra','Die georgische Festtafel mit vielen Gerichten in der Mitte.')])+'</div>')
seite('kontakt','Kontakt und Reservierung: Restaurant Kogan Rostock','Tisch reservieren, Öffnungszeiten und Anfahrt zum Warnowufer 59 in Rostock.',4,'Kontakt','Warnowufer 59, 18057 Rostock, am Stadthafen.',platz()+'<div class="inhalt hell"><h2 id="impressum">Impressum</h2><p>[FEHLT: Angaben liefert das Restaurant]</p><h2 id="datenschutz">Datenschutz</h2><p>[FEHLT: Text folgt vor der Veröffentlichung]</p></div>')
