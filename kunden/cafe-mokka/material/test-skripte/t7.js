const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
(async()=>{const br=await chromium.launch();
for(const [w,h] of [[320,568],[390,844]]){
const p=await br.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:2});
await p.goto('http://localhost:8731/',{waitUntil:'load'}); await p.waitForTimeout(500);
for(let i=0;i<12;i++){await p.mouse.wheel(0,250);await p.waitForTimeout(120);}
await p.evaluate(()=>document.querySelector('[data-karte]').scrollIntoView({block:'start'})); await p.waitForTimeout(3000);
const st=await p.evaluate(()=>[...document.querySelectorAll('[data-karte] li')].map(l=>l.classList.contains('geschrieben')));
console.log(w,'Wochenkarte geschrieben',st); await p.screenshot({path:OUT+`wochenkarte-fertig-${w}.png`});
await p.close();}
await br.close();})();
