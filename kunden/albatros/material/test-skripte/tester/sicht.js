// Bildschirmfotos Kopf und Planer. node sicht.js 390x844
const {start}=require('./basis');(async()=>{const x=await start();const [w,h]=process.argv[2].split('x').map(Number),hand=w<1000;
for(const s of ['','feiern/']){const p=await x.seite(w,h,{hasTouch:hand,isMobile:hand});await p.goto(x.U+'/'+s);await p.waitForSelector('html.gl',{timeout:20000}).catch(()=>console.log('kein gl'));await p.waitForTimeout(1500);const n=x.BILD+'/'+process.argv[2]+(s?'-f':'-s');await p.screenshot({path:n+'1.png'});
const y=await p.evaluate(()=>{const r=document.querySelector('.tafel').getBoundingClientRect();return{t:r.top+scrollY,h:r.height,ph:document.querySelector('.planer').offsetHeight}});
await p.evaluate(a=>scrollTo(0,a),y.t+y.h/2-h/2);await p.waitForTimeout(3500);await p.screenshot({path:n+'2.png'});
const m=await p.evaluate(()=>{const g=q=>{const r=document.querySelector(q)?.getBoundingClientRect();return r&&[q,r.left,r.top,r.width,r.height].map(v=>v.toFixed?+v.toFixed():v)};return['.tafel','#minus','#plus','#zahl','#weiter'].map(g)});console.log(process.argv[2],s,JSON.stringify([y,m,p.log]));await p.context().close()}await x.ende()})();
