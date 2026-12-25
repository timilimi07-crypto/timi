const {chromium}=require('playwright');const fs=require('fs');
const snip=fs.readFileSync('/home/user/timi/kunden/eiweissdealer24/shop/snippets/ed24-naehrwerte.liquid','utf8');
const js=snip.slice(snip.lastIndexOf('<script>')+8,snip.lastIndexOf('</script>'));
const d=require('./dump.json');const hs=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for(const h of hs){const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));const p=d.find(x=>x.h===h);const tbs=(p.body.match(/<table[\s\S]*?<\/table>/gi)||[]).join('<p>x</p>');
await pg.setContent(`<details open><div data-ed24-nw data-product="1" data-sel="1"><div data-ed24-nw-fallback>${tbs}</div><script type="application/json" data-ed24-nw-map>{"1":""}</script></div></details><script>${js}</script>`);
const r=await pg.evaluate(()=>Array.from(document.querySelectorAll('.ed24-nutri-wrap')).map(w=>({notes:Array.from(w.querySelectorAll('p')).map(p=>p.textContent.slice(0,50)),rows:Array.from(w.querySelectorAll('tr')).map(tr=>Array.from(tr.cells).map(c=>c.textContent.slice(0,22)).join(' | '))})));
console.log('##',h);r.forEach(t=>{t.notes.forEach(n=>console.log('  note:',n));t.rows.slice(0,9).forEach(x=>console.log('  ',x));if(t.rows.length>9)console.log('   …',t.rows.length)})}
await b.close()})();
