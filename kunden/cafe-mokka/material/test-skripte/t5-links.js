const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const B='http://localhost:8731';
(async()=>{
 const br=await chromium.launch(); const p=await br.newPage();
 const seen=new Map(); const ext=new Set(), tel=new Set(), mail=new Set(); const probs=[];
 for(const u of ['/','/catering/','/events/','/impressum/','/datenschutz/','/gibt-es-nicht/']){
  await p.goto(B+u,{waitUntil:'load'});
  const as=await p.$$eval('a[href]',a=>a.map(x=>({h:x.getAttribute('href'),abs:x.href,t:x.textContent.trim().replace(/\s+/g,' ').slice(0,40),tgt:x.target,rel:x.rel})));
  for(const a of as){
   if(a.h.startsWith('tel:')){tel.add(a.h);continue} if(a.h.startsWith('mailto:')){mail.add(a.h.split('?')[0]);continue}
   if(/^https?:/.test(a.h)){ext.add(a.h+' target='+a.tgt+' rel='+a.rel);continue}
   const url=new URL(a.abs); const key=url.origin+url.pathname;
   if(!seen.has(key)){const r=await p.request.get(key); seen.set(key,r.status());}
   if(seen.get(key)>=400) probs.push(u+' -> '+a.h+' ('+a.t+') '+seen.get(key));
   if(url.hash){ const q=await br.newPage(); await q.goto(key,{waitUntil:'domcontentloaded'}); const ok=await q.$(url.hash.replace(/^#/,'#')); if(!ok) probs.push(u+' -> '+a.h+' Anker fehlt'); await q.close(); }
  }
 }
 console.log('intern geprüft',[...seen].map(([k,v])=>k.replace(B,'')+'='+v).join(' '));
 console.log('tel',[...tel]); console.log('mail',[...mail]); console.log('extern',[...ext]); console.log('Probleme',probs);
 for(const f of ['/robots.txt','/sitemap.xml','/favicon.svg','/favicon-32.png','/apple-touch-icon.png','/bilder/og-cafe-mokka-rostock.jpg','/_headers']){const r=await p.request.get(B+f);console.log(f,r.status());}
 // meta per page
 for(const u of ['/','/catering/','/events/','/impressum/','/datenschutz/','/404.html']){await p.goto(B+u);console.log(u,JSON.stringify(await p.evaluate(()=>({title:document.title,tl:document.title.length,desc:(document.querySelector('meta[name=description]')||{}).content,robots:(document.querySelector('meta[name=robots]')||{}).content,h1:[...document.querySelectorAll('h1')].map(h=>h.textContent.trim()),lang:document.documentElement.lang,ogimg:(document.querySelector('meta[property="og:image"]')||{}).content,ld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>{try{JSON.parse(s.textContent);return 'ok'}catch(e){return 'KAPUTT'}})}))));}
 await br.close();
})();
