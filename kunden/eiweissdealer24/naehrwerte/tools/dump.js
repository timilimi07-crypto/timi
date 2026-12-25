const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext();const p=await c.newPage();
const base='https://1m2xbk-0k.myshopify.com';
await p.goto(base+'/password');try{await p.click('summary, button:has-text("Passwort")',{timeout:3000})}catch(e){}
await p.fill('input[type=password]',process.env.SFPW);await p.keyboard.press('Enter');await p.waitForTimeout(3000);
let all=[];for(let pg=1;pg<100;pg++){const r=await p.request.get(base+'/collections/all?view=nwdump&preview_theme_id=213761950026&page='+pg);const t=await r.text();
let j;try{j=JSON.parse(t)}catch(e){fs.writeFileSync('err.html',t);console.log('parse err page',pg,r.status());break;}
all=all.concat(j.items);console.log(pg,j.pages,j.items.length);if(pg>=j.pages)break;}
fs.writeFileSync('dump.json',JSON.stringify(all));console.log('total',all.length);await b.close();})();
