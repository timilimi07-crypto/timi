// Screenshots. node bilder.js [Filter]  -> website/screenshots/
const {chromium}=require('playwright'),srv=require('./server.js'),path=require('path'),Z=path.join(__dirname,'../../website/screenshots/'),f=process.argv[2]||'';
(async()=>{const s=await srv(),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
await Promise.all([['desktop-1440',1440,900],['handy-390',390,844]].filter(x=>x[0].includes(f.split(':')[1]||'')).map(async([n,w,h])=>{const hd=w<500;const c=await b.newContext({viewport:{width:w,height:h},isMobile:hd,hasTouch:hd});
 const nur=f.split(':')[0];
 if(!nur||nur==='film'){const p=await c.newPage();await p.addInitScript(()=>{window.__sofort=true;});await p.goto(s.url+'/');await p.waitForFunction(()=>window.__bereit,null,{timeout:15000});
  for(const[i,t,na]of[[1,0,'hero'],[2,.45,'viertel-oeffnet'],[3,1,'kaukasus'],[4,2,'brot'],[5,3,'qvevri'],[6,4.02,'tafel'],[7,4.75,'saallicht']]){await p.evaluate(t=>{const f=document.querySelector('.film'),H=document.querySelector('.buehne').clientHeight;scrollTo(0,t/5.05*(f.offsetHeight-H));},t);await p.waitForTimeout(500);await p.screenshot({path:`${Z}${n}-start-film-${i}-${na}.png`});}
  await p.close();}
 // ganze Seiten in ruhiger Fassung
 const r=await b.newContext({viewport:{width:w,height:h},isMobile:hd,hasTouch:hd,reducedMotion:'reduce'});
 for(const[na,u]of[['start-ruhig','/'],['speisekarte','/speisekarte/'],['georgische-kueche','/georgische-kueche/'],['kontakt','/kontakt/'],['impressum','/impressum/'],['datenschutz','/datenschutz/'],['404','/gibt-es-nicht/']]){if(nur&&nur!==na)continue;const p=await r.newPage();await p.goto(s.url+u);
  await p.evaluate(async()=>{document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager');document.querySelectorAll('.laterne,.abc').forEach(e=>e.classList.add('an'));await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});await p.waitForTimeout(250);
  await p.screenshot({path:`${Z}${n}-${na}.jpg`,fullPage:true,type:'jpeg',quality:80});await p.close();}
}));await b.close();s.zu();})();
