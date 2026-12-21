const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const B='http://localhost:8731';
(async()=>{
 const br=await chromium.launch();
 for(const [w,h,mob] of [[390,844,true],[1440,900,false]]){
 const ctx=await br.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,deviceScaleFactor:2});
 const p=await ctx.newPage(); await p.goto(B+'/#anfrage',{waitUntil:'load'}); await p.waitForTimeout(800);
 await p.locator('.regler').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
 const rb=await p.locator('.regler').boundingBox(); console.log(w,'regler box',JSON.stringify(rb));
 const hit=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e.tagName+'.'+e.className},[rb.x+rb.width*.5,rb.y+rb.height/2]); console.log('elementFromPoint mitte',hit);
 const cs=await p.evaluate(()=>{const r=document.querySelector('.regler');const c=getComputedStyle(r);return {pe:c.pointerEvents,op:c.opacity,app:c.appearance,h:c.height}}); console.log(JSON.stringify(cs));
 if(mob) await p.touchscreen.tap(rb.x+rb.width*.7,rb.y+rb.height/2); else await p.mouse.click(rb.x+rb.width*.7,rb.y+rb.height/2);
 await p.waitForTimeout(200);
 console.log('nach tap 70%: regler',await p.locator('.regler').inputValue(),'zahl',await p.locator('#f-gaeste').inputValue(),'anzeige',await p.locator('.gaeste-anzeige').textContent());
 // drag
 await p.mouse.move(rb.x+rb.width*.1,rb.y+rb.height/2); await p.mouse.down(); await p.mouse.move(rb.x+rb.width*.4,rb.y+rb.height/2,{steps:8}); await p.mouse.up();
 console.log('nach drag: regler',await p.locator('.regler').inputValue(),'zahl',await p.locator('#f-gaeste').inputValue(),'anzeige',await p.locator('.gaeste-anzeige').textContent());
 await p.locator('.regler').focus(); await p.keyboard.press('ArrowRight'); 
 console.log('nach Pfeil rechts: regler',await p.locator('.regler').inputValue(),'zahl',await p.locator('#f-gaeste').inputValue());
 await p.locator('.gaeste').screenshot({path:'/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/form-regler-'+w+'.png'});
 await ctx.close();}
 await br.close();
})();
