// Film: schnelles Scrollen, zurück, Drehen, Überspringen, Zurück-Knopf. Argument: B H Kurzname
const L=require('./lib');(async()=>{const[w,h,n]=process.argv.slice(2),W=+w,H=+h,s=await L.server(),b=await L.start();const c=await b.newContext({viewport:{width:W,height:H},hasTouch:W<1000,isMobile:W<1000,deviceScaleFactor:1});const p=await c.newPage(),log=[];L.ohr(p,log,s.url);
await p.goto(s.url+'/');await p.waitForFunction(()=>window.__bereit,null,{timeout:25000}).catch(()=>console.log('FILM NICHT BEREIT'));
const Z=()=>p.evaluate(()=>{const f=document.querySelector('.film').getBoundingClientRect();return{y:scrollY|0,film:f.height|0,b0:(+getComputedStyle(document.querySelector('.b0')).opacity).toFixed(2),sz:[...document.querySelectorAll('.szene')].map(e=>(+getComputedStyle(e).opacity).toFixed(2)).join(' '),da:!!document.querySelector('canvas.da'),an:document.documentElement.classList.contains('film-an'),kopf:document.querySelector('.kopf').className,sw:document.documentElement.scrollWidth}});
const ruhig=async()=>{await L.warte(2500);return Z();};const S=t=>p.screenshot({path:L.B+`film-${n}-${t}.jpg`,type:'jpeg',quality:60});
const len=await p.evaluate(()=>document.querySelector('.film').offsetHeight-innerHeight);console.log(n,'Strecke',len,len/H);console.log('oben',await Z());await S('0');
for(const i of[1,2,3,4]){await p.evaluate(y=>scrollTo(0,y),len*i/5.05);console.log('Bild',i,await ruhig());await S(i);}
await p.evaluate(()=>{scrollTo(0,0)});console.log('zurueck nach oben',await ruhig());
for(let k=0;k<5;k++){await p.evaluate(y=>scrollTo(0,y),len*[.9,.1,.7,.2,1][k]);await L.warte(90);}console.log('Hetze ans Ende',await ruhig());await S('ende');
await p.evaluate(y=>scrollTo(0,y),len*2/5.05);await L.warte(1500);if(W<1000){await p.setViewportSize({width:H,height:W});console.log('gedreht',await ruhig());await S('gedreht');await p.setViewportSize({width:W,height:H});console.log('zurueckgedreht',await ruhig());}
await p.evaluate(()=>scrollTo(0,300));await L.warte(800);await p.locator('.ueber').click();await L.warte(1800);console.log('uebersprungen',await Z(),'karte top',await p.evaluate(()=>document.querySelector('#karte').getBoundingClientRect().top|0));await S('sprung');
await p.goto(s.url+'/speisekarte/');await p.goBack();console.log('Browser-Zurueck',await ruhig());console.log('Log',[...new Set(log)]);await b.close();s.zu();})();
