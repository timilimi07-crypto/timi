const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const B='http://localhost:8731', OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
const log=(...a)=>console.log(...a);
(async()=>{
 const br=await chromium.launch();
 const ctx=await br.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'de-DE',timezoneId:'Europe/Berlin'});
 let p=await ctx.newPage(); const reqs=[]; p.on('request',r=>reqs.push(r.method()+' '+r.url()));
 const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto(B+'/',{waitUntil:'load'}); await p.waitForTimeout(800);
 // ---------- MENU ----------
 log('== MENÜ');
 const knopf=p.locator('.menue-knopf');
 log('knopf sichtbar',await knopf.isVisible(),'box',JSON.stringify(await knopf.boundingBox()));
 await knopf.tap(); await p.waitForTimeout(600);
 log('aria-expanded',await knopf.getAttribute('aria-expanded'),'focus',await p.evaluate(()=>document.activeElement.className+' '+document.activeElement.textContent.trim()));
 await p.screenshot({path:OUT+'menue-offen-390.png'});
 const scrollLock=await p.evaluate(()=>getComputedStyle(document.body).overflow); log('body overflow',scrollLock);
 // tab trap
 const seq=[]; for(let i=0;i<10;i++){await p.keyboard.press('Tab'); seq.push(await p.evaluate(()=>{const a=document.activeElement;return (a.closest('#menue')?'M:':'AUSSEN:')+(a.textContent||'').trim().slice(0,18)}));}
 log('tab',seq.join(' | '));
 await p.keyboard.press('Shift+Tab'); 
 await p.keyboard.press('Escape'); await p.waitForTimeout(600);
 log('nach Esc hidden',await p.locator('#menue').isHidden(),'focus',await p.evaluate(()=>document.activeElement.className),'expanded',await knopf.getAttribute('aria-expanded'));
 // menu link navigation
 await knopf.tap(); await p.waitForTimeout(500);
 await p.locator('#menue a[href="#besuch"]').tap(); await p.waitForTimeout(1200);
 log('nach Link: menü zu',await p.locator('#menue').isHidden(),'scrollY',await p.evaluate(()=>scrollY),'besuch top',await p.evaluate(()=>Math.round(document.getElementById('besuch').getBoundingClientRect().top)),'body overflow',await p.evaluate(()=>document.body.style.overflow));
 const kopfVersteckt=await p.evaluate(()=>document.querySelector('.top').classList.contains('versteckt')); log('kopf versteckt nach Sprung',kopfVersteckt);
 await p.screenshot({path:OUT+'menue-sprung-besuch-390.png'});
 // hash anchor offset: is h2 hidden under header?
 // Menu link to subpage
 await knopf.tap(); await p.waitForTimeout(500);
 await Promise.all([p.waitForNavigation(),p.locator('#menue a[href="catering/"]').tap()]);
 log('subpage',p.url(), await p.title());
 // ---------- FORM ----------
 log('== FORMULAR Start');
 await p.goto(B+'/#anfrage',{waitUntil:'load'}); await p.waitForTimeout(900);
 const f=p.locator('.anfrage-form');
 // initial slider vs display
 log('start: regler',await p.locator('.regler').inputValue(),'zahl',JSON.stringify(await p.locator('#f-gaeste').inputValue()),'anzeige',await p.locator('.gaeste-anzeige').textContent());
 await f.locator('button[type=submit]').scrollIntoViewIfNeeded(); 
 const daumenWeg=await p.evaluate(()=>getComputedStyle(document.querySelector('.daumen')).opacity+'/'+document.querySelector('.daumen').className); log('daumen beim zettel',daumenWeg);
 await f.locator('button[type=submit]').tap(); await p.waitForTimeout(500);
 const fehler=await p.$$eval('.fehler:not([hidden])',e=>e.map(x=>x.textContent.trim())); log('fehler leer',fehler.length,JSON.stringify(fehler));
 log('sammel',await p.locator('.fehler-sammel').isVisible(),'fokus',await p.evaluate(()=>document.activeElement.name+'='+document.activeElement.value));
 await p.evaluate(()=>document.querySelector('.anfrage-form').scrollIntoView()); await p.screenshot({path:OUT+'form-leer-fehler-390.png'});
 // live check: choose art catering -> lieferort visible
 await p.locator('label:has(input[value="Catering außer Haus"])').tap(); await p.waitForTimeout(200);
 log('lieferort sichtbar',await p.locator('#f-ort').isVisible(),'art-fehler weg',await p.locator('#err-art').isHidden());
 await p.locator('label.chip:has(input[value="Sonstiges"])').tap(); await p.waitForTimeout(200);
 log('sonstiges-feld sichtbar',await p.locator('input[name=anlass_text]').isVisible());
 await p.locator('label.chip:has(input[value="Sonstiges"])').screenshot({path:OUT+'form-chip-gewaehlt-390.png'});
 // slider via keyboard/drag
 const rb=await p.locator('.regler').boundingBox();
 await p.mouse.click(rb.x+rb.width*0.5,rb.y+rb.height/2); await p.waitForTimeout(150);
 log('regler-tap mitte -> zahl',await p.locator('#f-gaeste').inputValue(),'anzeige',await p.locator('.gaeste-anzeige').textContent());
 await p.locator('#f-gaeste').fill('500'); log('zahl 500 -> regler',await p.locator('.regler').inputValue(),'anzeige',await p.locator('.gaeste-anzeige').textContent());
 await p.locator('#f-gaeste').fill('0'); await p.waitForTimeout(100); log('zahl 0 fehler',await p.locator('#err-gaeste').textContent(),'anzeige',await p.locator('.gaeste-anzeige').textContent());
 await p.locator('#f-gaeste').fill('-5'); log('zahl -5 anzeige',await p.locator('.gaeste-anzeige').textContent(),'fehler sichtbar',await p.locator('#err-gaeste').isVisible());
 await p.locator('#f-gaeste').pressSequentially('2.5'); log('zahl 2.5 value',JSON.stringify(await p.locator('#f-gaeste').inputValue()),'anzeige',await p.locator('.gaeste-anzeige').textContent()); await p.locator('#f-gaeste').fill('');
 await p.locator('#f-gaeste').fill('35');
 // past date
 await p.locator('#f-datum').fill('2025-01-01'); 
 log('min datum',await p.locator('#f-datum').getAttribute('min'));
 await p.locator('#f-name').fill('A'); await p.locator('#f-kontakt').fill('abc');
 await f.locator('button[type=submit]').tap(); await p.waitForTimeout(400);
 log('fehler (vergangenes datum, name A, kontakt abc)',JSON.stringify(await p.$$eval('.fehler:not([hidden])',e=>e.map(x=>x.id+': '+x.textContent.trim()))));
 // kontakt formats
 for(const v of ['0178 4080619','+49 178 4080619','max@web.de','max@web','12345','0381/123456','(0381) 1234-56']){await p.locator('#f-kontakt').fill(v); await p.waitForTimeout(50); log('kontakt',JSON.stringify(v),'->',await p.locator('#err-kontakt').isHidden()?'ok':'Fehler');}
 await p.locator('#f-name').fill('Erika Muster'); await p.locator('#f-kontakt').fill('erika@example.org');
 await p.locator('input[name=anlass_text]').fill('Hoffest & Lesung');
 await p.locator('#f-ort').fill('Rostock, Südstadt');
 await p.locator('#f-wuensche').fill('Buffet für 35, eine Person glutenfrei. Zeilenumbruch\nzweite Zeile');
 const vorher=reqs.length;
 await f.locator('button[type=submit]').tap(); await p.waitForTimeout(300);
 log('fehler nach korrekt (ds fehlt)',JSON.stringify(await p.$$eval('.fehler:not([hidden])',e=>e.map(x=>x.id))));
 await p.locator('.einwilligung').tap({position:{x:10,y:10}});
 await p.locator('#f-datum').fill('2027-03-12');
 await f.locator('button[type=submit]').tap(); await p.waitForTimeout(1500);
 log('danke sichtbar',await p.locator('.danke').isVisible(),'fokus',await p.evaluate(()=>document.activeElement.className),'neue requests',reqs.slice(vorher).filter(x=>!x.includes('.woff2')).join(','));
 await p.screenshot({path:OUT+'form-danke-390.png'});
 const href=await p.locator('.danke .mailto').getAttribute('href');
 const u=new URL(href); log('mailto to',u.pathname); log('SUBJECT',u.searchParams.get('subject')); log('BODY\n'+u.searchParams.get('body'));
 // ---------- Unterseiten Vorauswahl ----------
 for(const s of ['catering','events']){
   const q=await ctx.newPage(); await q.goto(B+'/'+s+'/',{waitUntil:'load'}); await q.waitForTimeout(500);
   log(s,'vorauswahl art',await q.evaluate(()=>{const c=document.querySelector('[name=art]:checked');return c?c.value:'-'}),'lieferort sichtbar',await q.locator('#f-ort').isVisible().catch(()=>'n/a'),'anlässe',await q.$$eval('[name=anlass]',e=>e.map(x=>x.value).join('|')));
   await q.close();
 }
 log('errs',errs);
 await br.close();
})();
