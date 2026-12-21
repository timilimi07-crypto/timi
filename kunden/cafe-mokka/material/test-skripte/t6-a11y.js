const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const B='http://localhost:8731', OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
const axe=require('fs').readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{
 const br=await chromium.launch();
 for(const [vn,w,h,mob] of [['handy390',390,844,true],['desktop1440',1440,900,false]]){
  const ctx=await br.newContext({bypassCSP:true,viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,reducedMotion:'reduce'}); const p=await ctx.newPage();
  for(const u of ['/','/catering/','/events/','/impressum/','/datenschutz/','/404.html']){
   await p.goto(B+u,{waitUntil:'load'}); await p.waitForTimeout(400); await p.addScriptTag({content:axe});
   const r=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']});return r.violations.map(v=>v.impact+' '+v.id+' ('+v.nodes.length+'): '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.failureSummary||'').split('\n')[1]).join(' || '))});
   console.log(vn,u,r.length?'\n  '+r.join('\n  '):'keine Verstöße');
  }
  // anchor jumps: is heading under sticky header?
  await p.goto(B+'/',{waitUntil:'load'});
  for(const a of ['#wochenkarte','#cafe','#besuch','#anfrage']){
    await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(100);
    const l=p.locator(mob?`a[href="${a}"]:visible`:`.nav a[href="${a}"], .hero a[href="${a}"]`).first();
    if(await l.count()){await l.click();} else {await p.evaluate(a=>location.hash=a,a);} await p.waitForTimeout(900);
    const r=await p.evaluate(a=>{const t=document.querySelector(a);const hd=t.querySelector('h2,h3')||t;const top=document.querySelector('.top').getBoundingClientRect();const hb=hd.getBoundingClientRect();return {hTop:Math.round(hb.top),kopfUnten:Math.round(top.bottom),kopfVersteckt:document.querySelector('.top').classList.contains('versteckt')}},a);
    console.log(vn,'Sprung',a,JSON.stringify(r),r.hTop<r.kopfUnten&&!r.kopfVersteckt?'VERDECKT':'ok');
  }
  // Tastatur: skip link & focus visible
  await p.goto(B+'/',{waitUntil:'load'}); await p.keyboard.press('Tab'); 
  console.log(vn,'1. Tab:',await p.evaluate(()=>document.activeElement.textContent.trim()+' sichtbar:'+(document.activeElement.getBoundingClientRect().top>=0)));
  await p.screenshot({path:OUT+`tastatur-skip-${vn}.png`,clip:{x:0,y:0,width:w,height:200}});
  await ctx.close();
 }
 await br.close();
})();
