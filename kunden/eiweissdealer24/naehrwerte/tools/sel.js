const plan=require("./run1/plan.json"),bk=require("./run1/backup.json"),fs=require("fs");const sel={};
for(const id in plan){const o=bk[id]?.wert,n=plan[id];if(!o){sel[id]="A";continue}
const is100=/^100 ?(g|ml)/i.test(o.bezug);if(is100&&!o.portion&&n.portion){sel[id]="B";continue}
if(o.zeilen.some(z=>/ [-–>]\s?davon|\sdavon /i.test(z.name)&&!/^davon/i.test(z.name))||o.zeilen.some(z=>/^(portion|pro .*portion|pro sprühstoß|1 portion)/i.test(z.name.trim()))||/x\d/.test(o.bezug))sel[id]="C"}
const ids=Object.keys(sel);fs.rmSync("wblocks",{recursive:true,force:true});fs.mkdirSync("wblocks");const list=[];
for(let k=0;k<ids.length;k+=25){const m=ids.slice(k,k+25).map(id=>({ownerId:"gid://shopify/ProductVariant/"+id,namespace:"custom",key:"naehrwerte",type:"json",value:JSON.stringify(plan[id])}));fs.writeFileSync("wblocks/w"+(k/25)+".json",JSON.stringify({m}));list.push(m.length)}
fs.writeFileSync("wblocks/auswahl.json",JSON.stringify(sel));console.log(ids.length,list,Object.values(sel).reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}));
