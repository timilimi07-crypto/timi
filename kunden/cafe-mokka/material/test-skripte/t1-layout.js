const {chromium,devices}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const B='http://localhost:8731', OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
const pages=[['start','/'],['catering','/catering/'],['events','/events/'],['impressum','/impressum/'],['datenschutz','/datenschutz/'],['404','/gibt-es-nicht/']];
const vps=[['desktop1440',1440,900,false],['tablet768',768,1024,true],['handy390',390,844,true],['handy375',375,664,true],['klein320',320,568,true],['quer844',844,390,true]];
(async()=>{
 const br=await chromium.launch(); const res=[];
 for(const [vn,w,h,mob] of vps){
  const ctx=await br.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,deviceScaleFactor:mob?2:1,locale:'de-DE',timezoneId:'Europe/Berlin'});
  for(const [pn,url] of pages){
   const p=await ctx.newPage(); const errs=[],fails=[],csp=[];
   p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.type()+': '+m.text())});
   p.on('pageerror',e=>errs.push('pageerror: '+e.message));
   p.on('requestfailed',r=>fails.push(r.url()+' '+r.failure().errorText));
   p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/gibt-es-nicht/'))fails.push(r.status()+' '+r.url())});
   p.on('request',r=>{if(!r.url().startsWith(B)&&!r.url().startsWith('data:'))fails.push('EXTERN '+r.url())});
   await p.addInitScript(()=>{window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+e.blockedURI));});
   const t0=Date.now(); await p.goto(B+url+'?sofort',{waitUntil:'load'}); const lt=Date.now()-t0;
   await p.waitForTimeout(600);
   const H=await p.evaluate(()=>document.documentElement.scrollHeight);
   let maxSW=0, offenders=new Set(), shots=0;
   const steps=Math.min(14,Math.ceil(H/h));
   for(let i=0;i<=steps;i++){
     const y=Math.round((H-h)*i/steps);
     await p.evaluate(y=>window.scrollTo(0,y),y); await p.waitForTimeout(180);
     await p.evaluate(()=>window.__sofort&&window.__sofort());
     const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const o=[];
       document.querySelectorAll('body *').forEach(e=>{const b=e.getBoundingClientRect(); if(b.width&&(b.right>W+1||b.left<-1)){const cs=getComputedStyle(e); if(cs.visibility!=='hidden'&&cs.display!=='none'&&!e.closest('.linien-ebene,.sr,[hidden],.menue')&&!e.classList.contains('sr')&&!e.closest('.skip'))o.push(e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+Math.round(b.left)+'..'+Math.round(b.right));}});
       return {sw:document.documentElement.scrollWidth,W,o:o.slice(0,8)}});
     maxSW=Math.max(maxSW,r.sw-r.W); r.o.forEach(x=>offenders.add(x));
     if(['desktop1440','handy390','klein320'].includes(vn)||i%4===0){ await p.screenshot({path:`${OUT}${vn}-${pn}-${String(i).padStart(2,'0')}.png`}); shots++; }
   }
   // tap targets
   const small=await p.evaluate(()=>{const o=[];document.querySelectorAll('a[href],button,input,select,textarea,label.chip,summary').forEach(e=>{if(e.closest('[hidden],.menue,.sr'))return;const b=e.getBoundingClientRect();const cs=getComputedStyle(e);if(!b.width||cs.visibility==='hidden'||e.classList.contains('skip'))return; if(e.type==='radio'||e.type==='checkbox'){const l=e.closest('label');const lb=l&&l.getBoundingClientRect(); if(lb&&lb.height>=44)return;}
     const inline=cs.display==='inline'&&e.closest('p,li,span.hand,cite');
     if(b.height<44||b.width<24)o.push((inline?'(inline) ':'')+e.tagName.toLowerCase()+' "'+(e.textContent||e.name||'').trim().slice(0,30)+'" '+Math.round(b.width)+'x'+Math.round(b.height));});return o});
   const imgs=await p.evaluate(()=>[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src));
   const csp2=await p.evaluate(()=>window.__csp);
   const fonts=await p.evaluate(()=>[...document.fonts].map(f=>f.family+':'+f.status).join(', '));
   res.push({vn,pn,lt,H,overflowPx:maxSW,offenders:[...offenders].slice(0,10),small:[...new Set(small)].slice(0,15),errs,fails,csp:csp2,imgs,fonts,shots});
   await p.close();
  }
  await ctx.close();
 }
 await br.close(); require('fs').writeFileSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/r1.json',JSON.stringify(res,null,1));
 for(const r of res) console.log(r.vn,r.pn,'load',r.lt+'ms','H',r.H,'ovf',r.overflowPx,'off',r.offenders.length,'small',r.small.length,'errs',r.errs.length,'fails',r.fails.length,'csp',r.csp.length,'img',r.imgs.length);
})();
