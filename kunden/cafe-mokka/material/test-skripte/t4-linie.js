const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const B='http://localhost:8731', OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
(async()=>{
 const br=await chromium.launch();
 for(const [vn,w,h,mob] of [['handy390',390,844,true],['desktop1440',1440,900,false]]){
  const ctx=await br.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,deviceScaleFactor:mob?2:1});
  const p=await ctx.newPage();
  await p.addInitScript(()=>{window.__raf=0;const o=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>{window.__raf++;return o(cb)};
    window.__long=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__long.push(Math.round(e.duration)))).observe({type:'longtask',buffered:true})}catch(e){}});
  const t0=Date.now(); await p.goto(B+'/',{waitUntil:'load'});
  const st=[]; for(const ms of [100,600,1500,2800]){await p.waitForTimeout(ms-(st.length?[100,600,1500,2800][st.length-1]:0)); st.push(await p.evaluate(()=>{const pf=document.getElementById('strich-pfad');return {cls:document.documentElement.classList.contains('js-line'),d:(pf.getAttribute('d')||'').length,off:Math.round(parseFloat(pf.style.strokeDashoffset)||0),das:(pf.style.strokeDasharray||'').split(' ')[0]|0,inked:document.querySelectorAll('.ill-box.inked').length,feder:getComputedStyle(document.getElementById('feder')).opacity}}));}
  console.log(vn,'Intro-Verlauf',JSON.stringify(st));
  await p.screenshot({path:OUT+`linie-${vn}-intro-fertig.png`});
  // idle rAF
  let r1=await p.evaluate(()=>window.__raf); await p.waitForTimeout(2000); let r2=await p.evaluate(()=>window.__raf); console.log(vn,'rAF in 2 s Ruhe:',r2-r1);
  // slow scroll, measure progress
  const H=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight); const prog=[];
  for(let i=1;i<=8;i++){await p.mouse.wheel(0,H/8); await p.waitForTimeout(700); prog.push(await p.evaluate(()=>{const pf=document.getElementById('strich-pfad');const tot=parseFloat(pf.style.strokeDasharray);const off=parseFloat(pf.style.strokeDashoffset);const fb=document.getElementById('feder').getBoundingClientRect();return Math.round(100*(tot-off)/tot)+'%/ink'+document.querySelectorAll('.ill-box.inked').length+'/federY'+Math.round(fb.top)})); if(i===3||i===6) await p.screenshot({path:OUT+`linie-${vn}-scroll-${i}.png`});}
  console.log(vn,'langsam',prog.join(' '),'von',await p.evaluate(()=>document.querySelectorAll('[data-ill]').length),'Zeichnungen');
  // fast scroll: frame timing
  await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(800);
  await p.evaluate(()=>{window.__fr=[];let l=performance.now();const f=t=>{window.__fr.push(t-l);l=t;if(window.__fr.length<400)requestAnimationFrame(f)};requestAnimationFrame(f);window.__long=[]});
  for(let k=0;k<30;k++){await p.mouse.wheel(0,mob?900:1200);await p.waitForTimeout(16);} for(let k=0;k<30;k++){await p.mouse.wheel(0,-1100);await p.waitForTimeout(16);}
  await p.waitForTimeout(1500);
  const fr=await p.evaluate(()=>window.__fr.slice(1)); const long=await p.evaluate(()=>window.__long);
  const s=[...fr].sort((a,b)=>a-b); console.log(vn,'schnell scrollen: Frames',fr.length,'Median',s[s.length>>1].toFixed(1),'ms p95',s[Math.floor(s.length*.95)].toFixed(1),'max',s[s.length-1].toFixed(1),'>50ms:',fr.filter(x=>x>50).length,'Longtasks',JSON.stringify(long));
  // after resize (orientation)
  if(mob){await p.setViewportSize({width:844,height:390}); await p.waitForTimeout(800); const sw=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,document.getElementById('strich').getAttribute('width')]); console.log('nach Drehen quer',sw); await p.screenshot({path:OUT+'linie-gedreht-844.png'});}
  // CDP metrics
  await ctx.close();
 }
 // reduced motion
 for(const [vn,w,h,mob] of [['handy390',390,844,true],['desktop1440',1440,900,false]]){
  const ctx=await br.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,deviceScaleFactor:mob?2:1,reducedMotion:'reduce'});
  const p=await ctx.newPage(); await p.addInitScript(()=>{window.__raf=0;const o=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>{window.__raf++;return o(cb)}});
  await p.goto(B+'/',{waitUntil:'load'}); await p.waitForTimeout(1000);
  const r=await p.evaluate(()=>({ruhig:document.documentElement.classList.contains('ruhig'),line:document.documentElement.classList.contains('js-line'),d:!!document.getElementById('strich-pfad').getAttribute('d'),pressed:document.querySelector('.ruhe-knopf').getAttribute('aria-pressed')}));
  const r1=await p.evaluate(()=>window.__raf); 
  for(let i=1;i<=6;i++){await p.mouse.wheel(0,900);await p.waitForTimeout(250);}
  const r2=await p.evaluate(()=>window.__raf);
  // Wochenkarte & illus sichtbar?
  await p.evaluate(()=>document.getElementById('wochenkarte').scrollIntoView()); await p.waitForTimeout(150);
  const wk=await p.evaluate(()=>[...document.querySelectorAll('[data-karte] li')].map(li=>getComputedStyle(li.querySelector('.was')).clipPath+'|'+li.classList.contains('geschrieben')));
  const ink=await p.evaluate(()=>{const e=document.querySelector('.ill .ink');const c=getComputedStyle(e);return c.strokeDashoffset+' '+c.opacity+' '+c.strokeDasharray});
  const anims=await p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').map(a=>(a.animationName||a.constructor.name)+':'+(a.effect&&a.effect.target&&a.effect.target.className&&a.effect.target.className.baseVal!==undefined?a.effect.target.className.baseVal:a.effect&&a.effect.target&&a.effect.target.className)));
  console.log(vn,'REDUCED',JSON.stringify(r),'rAF beim Scrollen',r2-r1,'Wochenkarte',JSON.stringify(wk),'ink',ink,'laufende Animationen',JSON.stringify(anims));
  await p.screenshot({path:OUT+`ruhig-${vn}-wochenkarte.png`});
  await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(150); await p.screenshot({path:OUT+`ruhig-${vn}-hero.png`});
  // Toggle aus -> Linie an
  await p.locator('.ruhe-knopf').scrollIntoViewIfNeeded(); await p.locator('.ruhe-knopf').click(); await p.waitForTimeout(800);
  console.log(vn,'Schalter aus: ruhig',await p.evaluate(()=>document.documentElement.classList.contains('ruhig')),'line',await p.evaluate(()=>document.documentElement.classList.contains('js-line')),'pressed',await p.locator('.ruhe-knopf').getAttribute('aria-pressed'));
  await p.screenshot({path:OUT+`ruhig-${vn}-schalter-aus-fuss.png`});
  await p.reload({waitUntil:'load'}); await p.waitForTimeout(500); console.log(vn,'nach Reload gemerkt: ruhig',await p.evaluate(()=>document.documentElement.classList.contains('ruhig')));
  await ctx.close();
 }
 await br.close();
})();
