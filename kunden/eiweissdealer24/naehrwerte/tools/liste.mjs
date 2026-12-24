// Fotoliste für Mario als HTML + PDF. Aufruf: node liste.mjs <fehlt.json> <ausgabe-ohne-endung>
import fs from 'fs'; import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const d=JSON.parse(fs.readFileSync(process.argv[2]));
const grund={'Weider Germany':'Herstellerseite sperrt automatische Abrufe, Händler ohne Tabelle oder mit widersprüchlichen Werten','Optimum Nutrition':'Herstellerseite sperrt Abrufe, Händlerwerte widersprüchlich','Nano Supps':'Herstellerseite sperrt automatische Abrufe','Vast':'Herstellerseite sperrt automatische Abrufe','GN Genetic Nutrition':'Vertriebsseite sperrt automatische Abrufe','Best Body':'Herstellerwerte nur mit Händler-Login, Händlerwerte widersprüchlich oder fehlend','Eiweissdealer24':'Eigenmarke Classic – keine Herstellerseite','Atlas Smart Snacks':'keine offizielle Online-Quelle','BADASSNutrition':'keine offizielle Online-Quelle','Best Joy':'keine offizielle Online-Quelle',"Lenny & Larry's":'online nur US-Angaben bzw. fehlerhafte Tabelle','Warrior Crunch':'Sorte beim Hersteller nicht mehr gelistet oder Name unklar','HBN Supplements':'Produkt beim Hersteller nicht gefunden'};
const def='Sorte beim Hersteller nicht (mehr) gelistet, Händlerwerte widersprüchlich oder nicht eindeutig zuzuordnen';
const by={};d.forEach(x=>(by[x.marke]=by[x.marke]||[]).push(x));
const sum=a=>a.reduce((s,x)=>s+x.miss.length,0);
const marken=Object.keys(by).sort((a,b)=>sum(by[b])-sum(by[a]));
const tot=sum(d);const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
let h=`<!DOCTYPE html><html lang="de"><meta charset="utf-8"><style>
@page{size:A4;margin:14mm 13mm}body{font-family:Arial,Helvetica,sans-serif;color:#111;font-size:10.5pt}
h1{font-size:20pt;margin:0;color:#e30613}.sub{color:#555;margin:4px 0 12px}
.box{border:2px solid #e30613;border-radius:6px;padding:8px 12px;margin-bottom:14px;font-size:10pt}
h2{font-size:12.5pt;background:#111;color:#fff;padding:5px 9px;margin:16px 0 6px;border-radius:4px;break-after:avoid}
h2 span{float:right;font-weight:normal;color:#ffb3b8;font-size:10pt}.gr{color:#666;font-size:9pt;margin:-2px 0 6px 2px}
.p{break-inside:avoid;margin:0 0 7px 2px}.t{font-weight:bold}.f{display:flex;flex-wrap:wrap;gap:3px 14px;margin-top:3px}
.f div{min-width:30%}.f div:before{content:"☐ ";font-size:12pt}.q li{margin-bottom:4px}</style><body>
<h1>Eiweissdealer24 – Fotoliste Nährwerte</h1>
<div class="sub">Stand 24.12.2026 · ${tot} Sorten in ${d.length} Produkten fehlen noch</div>
<div class="box"><b>So geht's:</b> Pro Sorte ein scharfes Foto der Dosen-/Packungsrückseite, auf dem die <b>ganze Nährwerttabelle</b> lesbar ist (pro 100 g und pro Portion). Eine Größe pro Sorte reicht. Abhaken, Fotos an Tim schicken – den Rest tragen wir ein.<br>Die anderen ${671-tot} Sorten sind schon im Shop (Hersteller- oder geprüfte Händlerwerte).</div>`;
for(const m of marken){const n=sum(by[m]);
h+=`<h2>${esc(m==='Eiweissdealer24'?'Eiweissdealer24 (Eigenmarke Classic)':m)}<span>${n} Sorte${n>1?'n':''}</span></h2><div class="gr">Warum: ${esc(grund[m]||def)}</div>`;
for(const p of by[m].sort((a,b)=>b.miss.length-a.miss.length))h+=`<div class="p"><div class="t">${esc(p.titel)}</div><div class="f">${p.miss.map(g=>`<div>${esc(g)}</div>`).join('')}</div></div>`;}
h+=`<h2>Kurz bestätigen (kein Foto nötig, nur Ja/Nein)</h2><ul class="q">
<li>Classic Mineral Liquid: Ist das ein Best Body Vital Drink mit eigenem Etikett? (Wenn ja, sind 18 der 22 Sorten auf einen Schlag erledigt.)</li>
<li>Warrior Crunch: „Banane Toffee“ = Banoffee Pie? „Toffee Brownie“ = Fudge Brownie? „dunkle Schokolade Erdnussbutter“ = Dark Chocolate Peanut?</li>
<li>Optimum Nutrition „dunkle Schokolade“ = Double Rich Chocolate?</li>
<li>Vast „Erdbeere“ = Strawberry Joghurt? „Apfelstrudel“ = Apple Pie?</li>
<li>Nano Supps „Popcorn“ = Caramel Popcorn? (schon eingetragen)</li>
<li>Weider 60 % Protein Bar (Kokos, Erdbeere-Joghurt): neue Rezeptur im Laden? (Werte der neuen sind eingetragen)</li>
<li>BioTech Iso Whey Zero Clear: Welche Dosengröße steht im Laden? (Werte gibt es für 1 kg)</li>
<li>Big Zone Vitafuse „Kirsche“ = Kirschlolli? Shelter „rote Früchte“ = Red Berrys?</li>
<li>Sinob Honest Whey „Schokolade“ = Schokolade Sahne?</li>
<li>Callowfit „American Mayo Style“ = Mayo Style? „Garlic Style“ = Fancy Garlic?</li>
<li>Nutrend Magneslife: Pulver (300-g-Dose) oder Shots (25 ml)?</li>
<li>BioTech 100 % Pure Whey „neutral“ = 100 % Pure Whey Natural?</li>
<li>All Stars Hy-Pro: 400-g-Beutel oder auch 2000-g-Dose im Laden?</li>
<li>Davina Oatsnack: Reichen die Werte aus dem Body-Attack-Shop als Quelle?</li></ul>
<h2>Sonstiges</h2><ul class="q">
<li>☐ Scitec Hot Blood Hardcore: Wert „Ingwerextrakt je Portion“ vom Etikett (beim Hersteller steht 50 g – Tippfehler)</li>
<li>☐ Body Attack Power Weight Gainer <b>4750 g</b>: Foto der Nährwerttabelle (weicht von 1500 g ab)</li>
<li>☐ Body Attack Iso Whey Drink: 1–2 Sätze Produktbeschreibung (sonst wird die Tabelle nicht angezeigt)</li></ul></body></html>`;
fs.writeFileSync(process.argv[3]+'.html',h);
const b=await chromium.launch();const pg=await b.newPage();await pg.setContent(h);await pg.pdf({path:process.argv[3]+'.pdf',format:'A4',printBackground:true});await b.close();
