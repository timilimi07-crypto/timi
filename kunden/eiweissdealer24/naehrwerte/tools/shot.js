// node shot.js <themeId|-> <prefix> handle[:variantId] ...
const {chromium}=require('playwright');
(async()=>{const [,,theme,prefix,...items]=process.argv;const b=await chromium.launch();
const base='https://1m2xbk-0k.myshopify.com';
for(const w of [390,1280]){const c=await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:1});const p=await c.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(base+'/password');try{await p.click('summary, button:has-text("Passwort")',{timeout:3000})}catch(e){}
await p.fill('input[type=password]',process.env.SFPW);await p.keyboard.press('Enter');await p.waitForTimeout(2500);await p.goto(base+'/');await p.waitForTimeout(1500);for(const t of ['Alle akzeptieren','Akzeptieren','Accept','Ablehnen','Decline']){try{await p.click('button:has-text("'+t+'")',{timeout:800});break}catch(e){}}
for(const it of items){const [h,vid]=it.split(':');let url=base+'/products/'+h+'?'+(vid?'variant='+vid+'&':'')+(theme!=='-'?'preview_theme_id='+theme:'');
await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1800);
const r=await p.evaluate(()=>{const d=[...document.querySelectorAll('details.ed24-acc')].find(x=>/Nährwerte/i.test(x.querySelector('summary').textContent));if(!d)return {err:'kein Akkordeon'};d.open=true;
const pan=d.querySelector('.ed24-nw__panel:not([hidden])');const t=pan?pan.querySelector('table'):d.querySelector('table');
const box=(pan||d).getBoundingClientRect();window.scrollTo(0,window.scrollY+d.getBoundingClientRect().top-10);
return {panel:!!pan,head:t?[...t.querySelectorAll('thead th')].map(x=>x.textContent.trim()):null,rows:t?t.querySelectorAll('tbody tr').length:0,doc:document.documentElement.scrollWidth,vw:innerWidth,tw:t?t.scrollWidth:0,ww:t?t.parentElement.clientWidth:0,src:pan&&pan.querySelector('.ed24-nw__src')?.textContent,notes:pan?[...pan.querySelectorAll('.ed24-nw__note')].map(x=>x.textContent):[]}});
await p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){const cs=getComputedStyle(e);if((cs.position==='fixed'||cs.position==='sticky')&&!e.closest('details.ed24-acc')&&!e.querySelector('details.ed24-acc'))e.style.setProperty('visibility','hidden','important')}});await p.waitForTimeout(400);
const d=await p.$('details.ed24-acc[open]');const file=`/home/user/timi/kunden/eiweissdealer24/screenshots/nw-einheit-${prefix}-${h}-${w}.png`;
if(d)await d.screenshot({path:file});console.log(w,h,JSON.stringify(r));}
if(errs.length)console.log('JS-Fehler',errs);await c.close();}
await b.close();})();
