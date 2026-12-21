const {chromium}=require('/opt/node22/lib/node_modules/playwright');
require('fs').mkdirSync('/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/',{recursive:true});
const B='http://localhost:8731', OUT='/home/user/timi/kunden/cafe-mokka/material/test-skripte/ausgabe/';
const faelle=[['Mo 21.12. 09:00','2026-12-21T09:00:00+01:00'],['Di 22.12. 10:00','2026-12-22T10:00:00+01:00'],['Di 22.12. 11:30','2026-12-22T11:30:00+01:00'],['Di 22.12. 12:00','2026-12-22T12:00:00+01:00'],['Di 22.12. 17:29','2026-12-22T17:29:00+01:00'],['Di 22.12. 17:30','2026-12-22T17:30:00+01:00'],['Di 22.12. 20:00','2026-12-22T20:00:00+01:00'],['Do 24.12. 14:00 Heiligabend','2026-12-24T14:00:00+01:00'],['Fr 25.12. 12:00 1.Weihnachtstag','2026-12-25T12:00:00+01:00'],['Sa 26.12. 12:00','2026-12-26T12:00:00+01:00'],['Sa 02.01. 12:29','2027-01-02T12:29:00+01:00'],['Sa 02.01. 18:00','2027-01-02T18:00:00+01:00'],['So 27.12. 12:00','2026-12-27T12:00:00+01:00'],['Fr 01.01.27 12:00 Neujahr','2027-01-01T12:00:00+01:00'],['Fr 02.07.27 17:15 Sommerzeit','2027-07-02T17:15:00+02:00'],['Fr 02.07.27 17:45 Sommerzeit','2027-07-02T17:45:00+02:00'],['So 03.01. 23:59','2027-01-03T23:59:00+01:00']];
(async()=>{
 const br=await chromium.launch();
 for(const tz of ['Europe/Berlin','America/New_York']){
 for(const [name,t] of faelle){
  if(tz!=='Europe/Berlin'&&!name.startsWith('Di 22.12. 12')&&!name.startsWith('Mo'))continue;
  const ctx=await br.newContext({viewport:{width:390,height:844},isMobile:true,timezoneId:tz});
  const p=await ctx.newPage(); await p.clock.install({time:new Date(t)}); await p.goto(B+'/',{waitUntil:'load'}); await p.waitForTimeout(300);
  const r=await p.evaluate(()=>({kurz:document.querySelector('[data-status] span').textContent,offen:document.querySelector('[data-status]').classList.contains('offen'),lang:document.querySelector('[data-live]').textContent,heute:(document.querySelector('tr.heute th')||{}).textContent,kw:document.querySelector('[data-kw]').textContent,min:document.querySelector('#f-datum').min}));
  console.log(tz.padEnd(16),name.padEnd(30),'|',r.kurz,'|',r.lang,'| heute:',r.heute,'|',r.kw,'| min',r.min);
  if(tz==='Europe/Berlin'&&['Di 22.12. 12:00','Di 22.12. 20:00'].includes(name)){await p.screenshot({path:OUT+'status-'+name.replace(/[ .:]/g,'')+'-kopf.png',clip:{x:0,y:80,width:390,height:90}});}
  await ctx.close();
 }}
 // Minute tick: does status flip at 17:30 without reload?
 const ctx=await br.newContext({viewport:{width:1440,height:900},timezoneId:'Europe/Berlin'}); const p=await ctx.newPage();
 await p.clock.install({time:new Date('2026-12-22T17:29:10+01:00')}); await p.goto(B+'/',{waitUntil:'load'});
 const a=await p.locator('.nav [data-status] span').textContent(); await p.clock.runFor(70000); const b=await p.locator('.nav [data-status] span').textContent();
 console.log('ohne Reload 17:29 ->',a,' | nach 70 s ->',b);
 await p.screenshot({path:OUT+'status-desktop-kopf.png',clip:{x:0,y:0,width:1440,height:120}});
 await br.close();
})();
