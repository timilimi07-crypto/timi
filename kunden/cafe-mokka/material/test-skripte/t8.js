const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
(async()=>{const br=await chromium.launch();
for(const [w,h] of [[320,568],[844,390]]){
const p=await br.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:2});
await p.goto('http://localhost:8731/',{waitUntil:'load'}); await p.waitForTimeout(400);
await p.locator('.menue-knopf').tap(); await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const m=document.getElementById('menue');const last=[...m.querySelectorAll('a,button')].pop();const b=last.getBoundingClientRect();return {scrollH:m.scrollHeight,clientH:m.clientHeight,ovY:getComputedStyle(m).overflowY,lastBottom:Math.round(b.bottom),vh:innerHeight}});
console.log(w+'x'+h,'Menü',JSON.stringify(r));
await p.screenshot({path:OUT+`menue-offen-${w}x${h}.png`});
await p.locator('#menue .menue-fuss a.btn.hell').scrollIntoViewIfNeeded(); await p.waitForTimeout(200);
console.log('letzter Knopf erreichbar',await p.locator('#menue .menue-fuss a.btn.hell').isVisible(), JSON.stringify(await p.locator('#menue .menue-fuss a.btn.hell').boundingBox()));
await p.screenshot({path:OUT+`menue-unten-${w}x${h}.png`});
await p.close();}
await br.close();})();
