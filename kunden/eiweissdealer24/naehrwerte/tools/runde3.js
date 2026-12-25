// node runde3.js <runde3.json> <dump.json> <outdir>  – plant Runde 3: Varianten zuordnen, Plausibilität prüfen
const fs=require('fs');const [,,rf,df,od]=process.argv;const r=JSON.parse(fs.readFileSync(rf));const d=JSON.parse(fs.readFileSync(df));
const num=s=>{const m=String(s||'').replace(/\./g,'').match(/(\d+(?:,\d+)?)/);return m?parseFloat(m[1].replace(',','.')):null};
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9äöüß]+/g,'');
const plan={},bad=[],miss=[],info=[];
for(const h in r){const p=d.find(x=>x.h===h);if(!p){miss.push(h+': Produkt nicht gefunden');continue}
 for(const fl in r[h]){const e=r[h][fl];const g=n=>{const z=e.zeilen.find(z=>z.name.toLowerCase().startsWith(n));return z?num(z.pro100):null};
  const errs=[];const en=(e.zeilen.find(z=>/^energie/i.test(z.name))||{}).pro100||'';const kj=num((en.match(/([\d.,]+)\s*kJ/)||[])[1]),kc=num((en.match(/([\d.,]+)\s*kcal/)||[])[1]);
  if(kj&&kc&&Math.abs(kj-kc*4.184)>4.2+0.03*kj)errs.push(`kJ/kcal ${kj}/${kc}`);
  const fett=g('fett'),gfs=g('davon gesätt'),kh=g('kohlenhydrat'),zu=g('davon zucker'),ei=g('eiweiß'),bs=g('ballast'),sa=g('salz');
  if(fett!=null&&gfs!=null&&gfs>fett)errs.push('ges. FS > Fett');if(kh!=null&&zu!=null&&zu>kh)errs.push('Zucker > KH');
  if(/^100 ?g/i.test(e.bezug)){const s=[fett,kh,ei,bs,sa].reduce((a,b)=>a+(b||0),0);if(s>101)errs.push('Summe '+s.toFixed(1)+' g > 100 g')}
  let vs;const ohne=/ohne geschmack/i.test(fl)||!p.v.some(v=>v.o.some(o=>norm(o)===norm(fl)));
  if(/ohne geschmack/i.test(fl))vs=p.v;else{vs=p.v.filter(v=>v.o.some(o=>norm(o)===norm(fl)));if(!vs.length&&p.v.length===1)vs=p.v;if(!vs.length&&p.v.every(v=>v.o.some(o=>/\d\s*(g|ml|kg|l|stk)/i.test(o)))&&!p.v.some(v=>v.o.length>1))vs=p.v}
  if(!vs.length){miss.push(h+' / '+fl+': Sorte nicht gefunden (Varianten: '+p.v.map(v=>v.t).join('; ')+')');continue}
  if(errs.length){bad.push(h+' / '+fl+': '+errs.join(', '));continue}
  for(const v of vs){if(plan[v.id])info.push('doppelt '+v.id);plan[v.id]={handle:h,sorte:fl,alt:v.nw||null,neu:e}}}}
fs.mkdirSync(od,{recursive:true});fs.writeFileSync(od+'/plan3.json',JSON.stringify(plan,null,1));
fs.writeFileSync(od+'/backup-runde3.json',JSON.stringify(Object.fromEntries(Object.entries(plan).map(([k,v])=>[k,{handle:v.handle,sorte:v.sorte,wert:v.alt}])),null,1));
console.log('Varianten',Object.keys(plan).length,'davon mit altem Wert',Object.values(plan).filter(x=>x.alt).length);console.log('UNPLAUSIBEL',bad);console.log('NICHT ZUGEORDNET',miss);console.log(info);
