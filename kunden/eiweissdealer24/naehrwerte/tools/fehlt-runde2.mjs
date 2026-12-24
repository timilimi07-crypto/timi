// Fehlliste nach Runde 2: Stand 23.12. minus eingetragene Händlerwerte
import fs from 'fs';
const base=JSON.parse(fs.readFileSync('naehrwerte/fehlt-stand-23-12.json'));
const done=new Set();
for(const f of ['haendler-weider.json','haendler-bestbody.json','haendler-rest.json']){const d=JSON.parse(fs.readFileSync('naehrwerte/'+f));for(const h in d)for(const g in d[h])done.add(h+'|'+g);}
// Nicht eingetragen (1-kg-Werte, Shop hat nur 500 g)
done.delete('biotech-usa-iso-whey-zero-clear|Pfirsich-Eistee');done.delete('biotech-usa-iso-whey-zero-clear|Tropische Früchte');
// Best Body Gruppe A (Chef-Entscheidung 23.12., direkt in Shopify eingetragen)
const md=fs.readFileSync('naehrwerte/haendler-bestbody-fehlt.md','utf8').split('\n');
let inA=false;for(const l of md){if(l.startsWith('## A)'))inA=true;else if(l.startsWith('## '))inA=false;const m=inA&&l.match(/^\| `([^`]+)` \| ([^|]+) \|/);if(m)done.add(m[1]+'|'+m[2].trim());}
const out=[];let n=0;for(const p of base){const miss=p.miss.filter(g=>!done.has(p.handle+'|'+g));if(miss.length){out.push({...p,miss});n+=miss.length;}}
console.error('offen:',out.length,'Produkte,',n,'Sorten; erledigt in Runde 2:',done.size);
fs.writeFileSync(process.argv[2],JSON.stringify(out,null,1));
