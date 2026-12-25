// Runde 2 für Beschreibungstabellen, die vereinheitlichen.mjs als „unklar“ abgelehnt hat.
// node beschreibung2.js <dump.json> <handles.json> <outdir>
const fs=require('fs');const [,,df,hf,od]=process.argv;const d=JSON.parse(fs.readFileSync(df));const hs=JSON.parse(fs.readFileSync(hf));
const clean=s=>s.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const norm=s=>String(s||'').toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[^a-z0-9]+/g,'');
const isHeadRow=r=>!r.slice(1).some(c=>/\d\s*(mg|µg|g|kj|kcal)\b/i.test(c))&&r.slice(1).some(c=>/^(pro\b|je\b|per\b)|100\s*(g|ml)|portion|nrv|\bri\b|\brm\b|referenz|^%/i.test(c))&&!r.slice(1).some(c=>/\d+\s*(kj|kcal)/i.test(c));
function classify(head){const cols={p100:-1,por:-1,nrv:-1,porLabel:null,bezug:'100 g',err:null};let nrvs=[];
 for(let i=1;i<head.length;i++){const h=head[i].toLowerCase().replace(/\*+|\(\*+\)/g,'').trim();
  if(!h)continue;
  if(/nrv|%|\bri\b|\brm\b|referenz/.test(h)){nrvs.push(i);continue}
  if(/m[äa]nner|frauen/.test(h)){cols.err='Spalten für Männer und Frauen';return cols}
  if(/(^|\D)100\s*(g|ml)/.test(h)&&!/eiwei|protein/.test(h)){if(cols.p100>=0){cols.err='zwei 100-g-Spalten';return cols}cols.p100=i;cols.bezug=/ml/.test(h)?'100 ml':'100 g';continue}
  if(/milch|zubereit|mit wasser/.test(h)){continue}
  if(/portion|kapsel|tablette|riegel|messl|tages|serving|stück|beutel|flasche|shot|dosis|päckchen|sprüh|^pro\s*\d|^\d+([.,]\d+)?\s*(g|ml|kap)/.test(h)){if(cols.por>=0){cols.weitere=(cols.weitere||0)+1;continue}cols.por=i;cols.porLabel=head[i].replace(/\*+|\(\*+\)/g,'').trim();continue}
  cols.err='unbekannte Spalte „'+head[i]+'“';return cols}
 if(nrvs.length){const after=nrvs.find(i=>i>cols.por&&cols.por>=0);cols.nrv=after!==undefined?after:(cols.por<0?nrvs[0]:-1)}
 if(cols.p100<0&&cols.por<0)cols.err='kein erkennbarer Spaltenkopf';return cols}
function portionAus(l){if(!l)return null;const s=l.replace(/^(pro|je|per)\s+/i,'').replace(/portion\s*/i,'').replace(/[()]/g,' ').trim();
 const m=s.match(/(\d+(?:[.,]\d+)?)\s*(g|ml)\b/i);if(m)return m[1]+' '+m[2].toLowerCase();const k=s.match(/(\d+)\s*(kapseln?|tabletten?|riegel|messlöffel|beutel|stück|softgels?|sticks?|päckchen)/i);if(k)return k[1]+' '+k[2];return null}
function mergeUnits(r){const o=[];for(let i=0;i<r.length;i++){const c=r[i],n=r[i+1];if(i>0&&/^[<>]?\s*[\d.,\s]+$/.test(c)&&n!==undefined&&/^(g|mg|µg|mcg|kj|kcal|ml|%)$/i.test(n.trim())){o.push(c.trim()+' '+n.trim());i++}else o.push(c)}return o}
function parseTable(rows){let t=rows.filter(r=>r.some(c=>c));if(t.some(r=>r.some((c,i)=>i>0&&/^(g|mg|µg|kJ|kcal)$/i.test(c.trim()))))t=t.map(mergeUnits);
 // Zeile ohne Namen direkt nach einer Zeile: Werte anhängen (z. B. kcal-Zeile unter kJ)
 {const t2=[];for(const r of t){if(t2.length>1&&!r[0]&&r.slice(1).some(c=>/\d/.test(c))){const pr=t2[t2.length-1];r.forEach((c,i)=>{if(i&&c)pr[i]=(pr[i]?pr[i]+' / ':'')+c})}else t2.push(r.slice())}t=t2}
 // Einzelzeile + Folgezeile mit leerer erster Zelle zusammenführen
 while(t.length>1&&t[0].length===1&&!t[1][0])t=[[t[0][0],...t[1].slice(1)],...t.slice(2)];
 while(t.length&&t[0].length===1)t=t.slice(1);
 if(t.length<2)return{err:'zu wenige Zeilen'};
 let head=t[0];const maxLen=Math.max(...t.slice(1).map(r=>r.length));if(head.length===maxLen-1)head=['',...head];
 let cols=classify(head);if(cols.err)return{err:cols.err};const first=cols;const zeilen=[];
 for(const r0 of t.slice(1)){let r=r0;
  if(isHeadRow(r)){if(/aminos|eiwei/i.test(r.join(' ')))break;const c2=classify(r);if(c2.err)return{err:'zweiter Kopf: '+c2.err};
   if(c2.p100>=0&&first.p100>=0&&c2.bezug!==first.bezug)return{err:'zweiter Kopf mit anderem Bezug'};
   if(c2.porLabel&&first.porLabel&&portionAus(c2.porLabel)!==portionAus(first.porLabel))return{err:'zweiter Kopf mit anderer Portion'};
   if(!first.porLabel&&c2.porLabel)first.porLabel=c2.porLabel;cols=c2;if(r[0])zeilen.push({name:r[0].replace(/:$/,''),pro100:'',abschnitt:true});continue}
  if(/aminosäure/i.test(r[0])&&r.length<=2)break;
  if(!r[0]){if(r.slice(1).some(c=>/\d/.test(c)))return{err:'Zeile ohne Namen'};continue}
  if(/^\*|^†/.test(r[0])&&!r.slice(1).some(c=>/\d\s*(g|mg|µg|kj|kcal)/i.test(c)))continue;
  if(r.length>head.length+1)return{err:'Zeile mit mehr Zellen als Kopf'};
  const val=i=>i>=0?(r[i]||''):'';
  // zusammengeklebt: "Fett - davon gesättigte" | "7,1 g 1,4 g"
  const gl=r[0].match(/^([^-–\s].*?[a-zäöüß:])\s+[-–]?\s*(davon:?\s*.+)$/i);
  if(gl){const sp=i=>{const v=val(i);const m=v.match(/^([<>]?\s*[\d.,]+\s*\S+)\s+([<>]?\s*[\d.,]+\s*\S+)$/);return m?[m[1],m[2]]:null};const a=sp(cols.p100),b=cols.por>=0?sp(cols.por):null;
   if(a&&(cols.por<0||b)){zeilen.push({name:gl[1],pro100:a[0],...(b?{portion:b[0]}:{})});zeilen.push({name:gl[2],pro100:a[1],...(b?{portion:b[1]}:{}),einzug:true});continue}
   return{err:'zusammengeklebte Zeile nicht trennbar'}}
  const z={name:r[0].replace(/^[-–]\s*/,''),pro100:val(cols.p100)};if(cols.por>=0&&val(cols.por))z.portion=val(cols.por);
  if(cols.nrv>=0&&/\d/.test(val(cols.nrv)))z.nrv=val(cols.nrv).replace(/\s*%?\s*$/,' %').replace(/\s+%/,' %');
  if(/^[-–]\s/.test(r[0])||/^davon/i.test(r[0]))z.einzug=true;zeilen.push(z)}
 const n=zeilen.filter(z=>!z.abschnitt&&(/\d/.test(z.pro100)||/\d/.test(z.portion||''))).length;if(n<1)return{err:'zu wenige Werte'};
 return{zeilen,cols:first}}
const nv=v=>String(v||'').replace(/\*+/g,'').replace(/(\d)\s*(kj|kcal|mg|µg|mcg|g|ml)\b/gi,(m,a,b)=>a+' '+(/^kj$/i.test(b)?'kJ':b.toLowerCase())).replace(/(\d)\s+(\d{3})\b/g,'$1$2').replace(/\s+/g,' ').trim();
const NRVRE=/\s*\(\s*(?:%\s*NRV\s*)?([\d.,]+(?:\s\d+)?)\s*%?\s*(?:NRV)?\**\s*\)/i;
function build(res,ctxText){let {zeilen,cols}=res;zeilen.forEach(z=>{
  const mp=z.portion&&z.portion.match(NRVRE);if(mp){if(!z.nrv)z.nrv=mp[1].replace(/\s/g,'')+' %';z.portion=z.portion.replace(NRVRE,'')}
  const m1=z.pro100&&z.pro100.match(NRVRE);if(m1){if(!z.nrv&&!z.portion)z.nrv=m1[1].replace(/\s/g,'')+' %';z.pro100=z.pro100.replace(NRVRE,'')}
  z.pro100=nv(z.pro100);if(z.portion!==undefined)z.portion=nv(z.portion);
  z.name=z.name.replace(/^[•·]\s*/,'').replace(/:$/,'').replace(/\*+$/,'').replace(/^davon:?\s*/i,'davon ').trim();
  if(/^(energie|brennwert|energiewert)$/i.test(z.name)){if(z.pro100&&!/kJ|kcal/.test(z.pro100))z.pro100='';if(z.portion&&!/kJ|kcal/.test(z.portion))z.portion=''}});
 {const ek=zeilen.findIndex(z=>/^(physiologischer\s+)?(brennwert|energie)\s*(\(?kj\)?)$/i.test(z.name)||(/^(brennwert|energie)/i.test(z.name)&&/kJ/.test(z.pro100+(z.portion||''))&&!/kcal/.test(z.pro100+(z.portion||''))));
  const ec=zeilen.findIndex(z=>/^(brennwert|energie)\s*\(?kcal\)?$/i.test(z.name));
  if(ek>=0&&ec>=0){const a=zeilen[ek],b=zeilen[ec];const j=(x,y)=>x&&y?x+' / '+y:(x||y||'');a.name='Energie';a.pro100=j(a.pro100,b.pro100);if(a.portion||b.portion)a.portion=j(a.portion,b.portion);zeilen.splice(ec,1)}
  else if(ec>=0)zeilen[ec].name='Energie';else if(ek>=0)zeilen[ek].name='Energie'}
 if(cols.porLabel)cols.porLabel=cols.porLabel.replace(/(\d)[.,]0+(?=\D|$)/g,'$1').replace(/(\d)\.(\d)/g,'$1,$2');let portion=portionAus(cols.porLabel);let hinweis=[];
 // Portionsplausibilität
 const en=zeilen.find(z=>/^(energie|brennwert|energiewert)/i.test(z.name));const numk=s=>{const m=String(s||'').match(/([\d.,]+)\s*kcal/i);return m?parseFloat(m[1].replace('.','').replace(',','.')):null};
 let dropPor=false;if(portion&&/^\d/.test(portion)&&/ (g|ml)$/.test(portion)&&en&&en.portion&&cols.p100>=0){const k1=numk(en.pro100),k2=numk(en.portion),pm=parseFloat(portion.replace(',','.'));if(k1&&k2!=null&&Math.abs(k2/k1-pm/100)>0.1*pm/100+0.02){dropPor=true;hinweis.push('Portionsspalte verworfen (passt nicht zu '+portion+')')}}
 if(dropPor){for(const z of zeilen)delete z.portion;portion=null}
 if(!portion&&cols.porLabel&&zeilen.some(z=>z.portion)){const m=(ctxText.match(/(\d+)\s*(kapseln?|tabletten?|g|ml)\b/i));if(m&&/kapsel|tablette/i.test(m[2]))portion=m[1]+' '+m[2]}
 const nw={bezug:cols.bezug,zeilen:zeilen.map(z=>{const o={...z};delete o.abschnitt;return o})};
 if(cols.p100<0){nw.bezug=portion?'1 Portion ('+portion+')':'1 Portion';for(const z of nw.zeilen){z.pro100=z.portion||'';delete z.portion}}
 else if(portion)nw.portion=portion;
 if(cols.weitere)hinweis.push(cols.weitere+' weitere Portionsspalte(n) nicht übernommen');return{nw,info:hinweis}}
const out={},rej={},summary=[];
const MANUELL={'now-mct-oel':'US-Etikett (Kalorien ohne Einheit, „Fett insgesamt“), keine Werte pro 100 g','now-certified-organic-spirulina':'US-Etikett (Kalorien ohne Einheit), Portionsgröße fehlt','now-chlorella':'US-Etikett (Kalorien ohne Einheit), Portionsgröße fehlt','srs-magenwunder':'Portionsangabe 0,2 g passt nicht zu 1 g Wirkstoffen','srs-zink':'Zeilen zusammengeklebt, Werte „- -“','gn-rice-pudding-griess':'Werte stehen in der Portionsspalte ohne Portionsgröße, sehen nach pro 100 g aus','nutrend-zma':'Werte mit „= … %“ vermischt','on-hot-chocolate':'Werte widersprechen sich (z. B. KH 20 g/100 g, aber 1,1 g pro 35 g)','sinob-core-instant-oats':'Portionsgröße „0 g“, Kopf fehlt','sinob-omega-3-max':'Werte zusammengeklebt („0,2,6 g“)','sinob-core-calcium-ascorbat-vitamin-c-pulver':'NRV-Angaben in den Mengenzellen verklebt','nutrex-research-vitadapt':'NRV-Werte mit den Mengen in einer Zelle verklebt','scitec-nutrition-lysine':'zwei Wertepaare nebeneinander in einer Zeile','koerperfettmessung-persoenlich-im-fitness-und-diaetshop-rostock':'Dienstleistung, keine Nährwerte','personal-training':'Dienstleistung, keine Nährwerte','posing-training':'Dienstleistung, keine Nährwerte','update-individueller-ernaehrungsplan-im-fitness-und-diaetshop-rostock-basis':'Dienstleistung, keine Nährwerte','update-individueller-ernaehrungsplan-im-fitness-und-diaetshop-rostock-premium':'Dienstleistung, keine Nährwerte'};
for(const h of hs){const p=d.find(x=>x.h===h);if(!p){rej[h]='Produkt fehlt';continue}if(MANUELL[h]){rej[h]=MANUELL[h];continue}
 const own=p.v.filter(v=>v.nw&&!(typeof v.nw==='string'?JSON.parse(v.nw):v.nw).alle).length;
 const tbs=(p.body.match(/<table[\s\S]*?<\/table>/gi)||[]);if(!tbs.length){rej[h]='keine Tabelle';continue}
 const flv=[...new Set(p.v.map(v=>v.o[v.o.length>1?1:0]))];
 const parsed=tbs.map(tb=>{const pre=clean(p.body.slice(Math.max(0,p.body.indexOf(tb)-200),p.body.indexOf(tb)));const rows=(tb.match(/<tr[\s\S]*?<\/tr>/gi)||[]).map(r=>(r.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi)||[]).map(c=>clean(c)));
  const res=parseTable(rows);const tail=pre.slice(-60);const f=flv.filter(x=>x&&norm(x).length>=4&&(norm(tail).includes(norm(x))));return{res,pre:tail,flavor:f.length===1?f[0]:null,rows}});
 const ok=parsed.filter(x=>!x.res.err);
 if(!ok.length){rej[h]=parsed.map(x=>x.res.err).join(' / ');continue}
 const multiFl=flv.length>1;
 const flTables=ok.filter(x=>x.flavor);
 let entries=[];
 if(multiFl&&flTables.length){for(const x of flTables)entries.push({flavor:x.flavor,x});}
 else if(ok.length>=1&&!(multiFl&&ok.some(x=>/nährwerte\s+\S/i.test(x.pre)&&!/nährwerte\s*:?$/i.test(x.pre.trim()))&&!flTables.length)){entries.push({flavor:null,x:ok[0]})}
 else {rej[h]='Tabelle gehört zu einer Sorte, die keiner Variante eindeutig zugeordnet werden kann („'+ok[0].pre.slice(-40)+'“)';continue}
 if(!entries[0].flavor&&own>0){rej[h]='Mischprodukt: '+own+' Sorten haben schon eigene Werte, Beschreibungstabelle ist keiner Sorte zugeordnet';continue}
 out[h]=[];for(const e of entries){const b=build(e.x.res,e.x.pre);if(e.x.res.zeilen.length<=2&&ok.length<tbs.length){rej[h]='Tabelle im HTML in mehrere Teile zerrissen';delete out[h];break}const vids=(e.flavor?p.v.filter(v=>v.o.includes(e.flavor)):[p.v[0]]).filter(v=>!v.nw).map(v=>v.id);if(!vids.length){summary.push(h+' – Sorte hat schon eigene Werte, nicht überschrieben');continue}
  const nw={...b.nw,quelle:'',stand:'2026-12-25',quelle_typ:'beschreibung'};if(!e.flavor)nw.alle=true;
  out[h].push({vids,flavor:e.flavor,nw,info:b.info,ignoriert:ok.length-entries.length});
  summary.push(`${h}${e.flavor?' ['+e.flavor+']':''} | ${nw.bezug}${nw.portion?' / '+nw.portion:''} | ${nw.zeilen.length} Z | ${nw.zeilen.slice(0,4).map(z=>z.name.slice(0,14)+'='+(z.pro100||'').slice(0,10)+(z.portion?'/'+z.portion.slice(0,9):'')).join('; ')}${b.info.length?' | '+b.info.join(','):''}${ok.length>entries.length?' | +'+(ok.length-entries.length)+' Tab. ignoriert':''}`)}}
fs.mkdirSync(od,{recursive:true});fs.writeFileSync(od+'/b2-plan.json',JSON.stringify(out,null,1));fs.writeFileSync(od+'/b2-abgelehnt.json',JSON.stringify(rej,null,1));
console.log('übernommen',Object.keys(out).length,'Einträge',summary.length,'abgelehnt',Object.keys(rej).length);console.log(summary.join('\n'));console.log('--- ABGELEHNT');for(const h in rej)console.log(h+': '+rej[h].slice(0,120));
