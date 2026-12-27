// node 1-layout.js BREITE HOEHE : Querscrollen, Überstand, Knopfgrößen, Schriftgröße, Konsole, Screenshots (ruhige Fassung für ganze Seiten)
const L=require('./lib');(async()=>{const[w,h]=process.argv.slice(2).map(Number),s=await L.server(),b=await L.start();
await Promise.all(L.SEITEN.map(async u=>{const log=[];const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',hasTouch:w<1000,isMobile:w<1000});const p=await c.newPage();L.ohr(p,log,s.url);await p.goto(s.url+u);await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}scrollTo(0,0);});await L.warte(300);
const r=await p.evaluate(()=>{const o=[],W=document.documentElement.clientWidth,d=document.documentElement;if(d.scrollWidth>W)o.push('QUERSCROLLEN '+d.scrollWidth);
 const sicht=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.opacity!=='0'};
 for(const e of document.querySelectorAll('h1,h2,h3,p,a,button,td,th,label,address,textarea')){if(!sicht(e)||e.closest('.weg'))continue;const r=e.getBoundingClientRect(),t=(e.textContent||'').trim().slice(0,30);if(r.right>W+1||r.left<-1)o.push(`RAUS ${e.tagName} ${t} ${r.left|0}-${r.right|0}`);if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push(`UEBERLAUF ${e.tagName} ${t} ${e.scrollWidth}>${e.clientWidth}`);
 if((e.matches('button,a')||e.querySelector(':scope>input'))&&(r.height<43.5||r.width<43.5))o.push(`KLEIN ${e.tagName}.${e.className} "${t}" ${r.width|0}x${r.height|0}`);
 const f=parseFloat(getComputedStyle(e).fontSize);if(f<14)o.push(`SCHRIFT ${f} ${t}`);}
 for(const i of document.images)if(i.complete&&!i.naturalWidth)o.push('BILD FEHLT '+i.src);
 const fx=document.querySelector('.leiste');if(fx&&sicht(fx)){scrollTo(0,1e6);const f=[...document.querySelectorAll('footer *')].pop().getBoundingClientRect(),l=fx.getBoundingClientRect();o.push('leiste oben '+(l.top|0)+' fussende '+(f.bottom|0));scrollTo(0,0);}
 return[...new Set(o)];});
await p.screenshot({path:L.B+`seite-${w}x${h}-${u.replace(/\W+/g,'')||'start'}.jpg`,fullPage:true,type:'jpeg',quality:55});
console.log(`\n== ${w}x${h} ${u}\n`+[...r,...new Set(log)].join('\n'));await c.close();}));await b.close();s.zu();})();
