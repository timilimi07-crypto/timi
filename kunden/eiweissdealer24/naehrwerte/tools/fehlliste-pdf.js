// Fehlliste Nährwerte als PDF (Stand 25.12.2026). Aufruf: node fehlliste-pdf.js <dump.json>
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const B=path.join(__dirname,'..'),K=path.join(B,'..');
const dump=require(process.argv[2]);const T={};for(const p of dump)T[p.h]={t:p.title,v:p.vendor};
const f=require(B+'/fehlt-stand-25-12.json'),r3=require(B+'/runde3.json');
const ab=require(B+'/tools/geschrieben-2026-12-25/b2-abgelehnt-final.json');
const A=[];for(const p of f){const m=p.miss.filter(g=>!(r3[p.handle]&&r3[p.handle][g]));if(m.length)A.push({...p,miss:m});}
fs.writeFileSync(B+'/fehlt-stand-25-12-final.json',JSON.stringify(A,null,1));
const Bl=Object.entries(ab).filter(([h,g])=>!/Dienstleistung|keine Nährwerte|kein Lebensmittel/i.test(g)&&!A.find(a=>a.handle===h));
const md=fs.readFileSync(K+'/brauche-vom-kunden.md','utf8');const sec=(md.split('### Portionsgröße fehlt')[1]||'').split('\n###')[0];
const C=[...sec.matchAll(/^- ([a-z0-9-]+) \((.+)\)$/gm)].map(m=>({h:m[1],g:m[2]}));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const by={};for(const p of A)(by[p.marke]=by[p.marke]||[]).push(p);
const brands=Object.entries(by).sort((a,b)=>b[1].reduce((s,p)=>s+p.miss.length,0)-a[1].reduce((s,p)=>s+p.miss.length,0));
const nA=A.reduce((s,p)=>s+p.miss.length,0);
let h=`<!doctype html><meta charset=utf-8><style>
@page{size:A4;margin:14mm 12mm}body{font-family:Arial,Helvetica,sans-serif;color:#111;font-size:10.5px}
h1{background:#111;color:#fff;padding:14px 16px;margin:0 0 6px;font-size:22px;border-left:8px solid #e30613}
.sub{color:#555;margin:0 0 12px}h2{color:#e30613;font-size:15px;border-bottom:2px solid #e30613;padding-bottom:3px;margin:18px 0 8px;break-after:avoid}
h3{font-size:12px;margin:10px 0 4px;break-after:avoid}.k{display:flex;gap:10px;margin:8px 0 14px}.k div{flex:1;background:#f4f4f4;border-top:4px solid #e30613;padding:8px}.k b{font-size:20px;display:block}
.p{break-inside:avoid;margin:0 0 6px}.p .t{font-weight:bold}.fl{columns:3;column-gap:14px;margin:2px 0 0 4px}.fl span{display:block;break-inside:avoid}.fl span:before{content:"☐ ";color:#e30613}
table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:3px 5px;text-align:left;vertical-align:top}th{background:#111;color:#fff}td:first-child:before{content:"☐ ";color:#e30613}
.tip{background:#fff4f4;border-left:4px solid #e30613;padding:8px 10px;margin:10px 0}</style>
<h1>Eiweissdealer24 · Fehlende Nährwerte</h1><p class=sub>Stand 25.12.2026 · für Mario / Tim</p>
<div class=k><div><b>${nA}</b>Sorten ohne Nährwerte (${A.length} Produkte)</div><div><b>${Bl.length}</b>Produkte mit unklarer alter Tabelle</div><div><b>${C.length}</b>Produkte ohne Portionsgröße</div></div>
<div class=tip><b>So geht's am schnellsten:</b> Rückseite jeder Dose fotografieren (Nährwerttabelle gut lesbar, eine Sorte pro Foto) und Tim schicken. Werte bitte nur vom Etikett – nicht schätzen, keine Kalorien-Apps.</div>
<h2>A · Sorten ohne Nährwerte</h2>`;
for(const [m,ps] of brands){h+=`<h3>${esc(m)} (${ps.reduce((s,p)=>s+p.miss.length,0)})</h3>`;for(const p of ps.sort((a,b)=>a.titel.localeCompare(b.titel)))h+=`<div class=p><div class=t>${esc(p.titel)}</div><div class=fl>${p.miss.map(g=>`<span>${esc(p.ohneGeschmack&&/^\(ohne/.test(g)?'Etikett':g)}</span>`).join('')}</div></div>`;}
h+=`<h2>B · Alte Tabelle unklar – bitte Etikett fotografieren</h2><p>Diese Produkte zeigen nur die alte Tabelle aus der Beschreibung, die sich nicht eindeutig übernehmen ließ.</p><table><tr><th>Produkt</th><th>Marke</th><th>Problem</th></tr>`;
for(const [hd,g] of Bl.sort((a,b)=>(T[a[0]]?.v||'').localeCompare(T[b[0]]?.v||'')))h+=`<tr><td>${esc(T[hd]?.t||hd)}</td><td>${esc(T[hd]?.v||'')}</td><td>${esc(g)}</td></tr>`;
h+=`</table><h2>C · Portionsgröße fehlt</h2><p>Bitte die Portionsgröße in g bzw. ml laut Etikett nennen.</p><table><tr><th>Produkt</th><th>Marke</th><th>Stand</th></tr>`;
for(const c of C)h+=`<tr><td>${esc(T[c.h]?.t||c.h)}</td><td>${esc(T[c.h]?.v||'')}</td><td>${esc(c.g)}</td></tr>`;
h+=`</table>`;
fs.writeFileSync(K+'/naehrwerte-fehlliste.html',h);
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.setContent(h,{waitUntil:'load'});await p.pdf({path:K+'/naehrwerte-fehlliste.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#888">Eiweissdealer24 · Fehlende Nährwerte · Seite <span class=pageNumber></span>/<span class=totalPages></span></div>',margin:{top:'14mm',bottom:'16mm',left:'12mm',right:'12mm'}});await b.close();
console.log('A',nA,A.length,'B',Bl.length,'C',C.length);})();
