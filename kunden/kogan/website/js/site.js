(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const wurzel=document.documentElement,basis=wurzel.dataset.basis||'',ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Per Doppelklick geöffnet: Ordner-Adressen brauchen dort index.html
if(location.protocol==='file:')$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(/^(https?|tel|mailto|#)/.test(h))return;a.setAttribute('href',h.replace(/(^|\/)(#.*)?$/,(m,s,r)=>s+'index.html'+(r||'')).replace(/^\.\/index/,'index'));});
// ---------- Kopf
const kopf=$('.kopf'),mb=$('.menue');
const menue=o=>{kopf.classList.toggle('offen',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Schließen':'Menü';};
mb.addEventListener('click',()=>menue(!kopf.classList.contains('offen')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&kopf.classList.contains('offen')){menue(false);mb.focus();}});
kopf.addEventListener('focusout',e=>{if(kopf.classList.contains('offen')&&e.relatedTarget&&!kopf.contains(e.relatedTarget))menue(false);});
// ---------- Bildausschnitt je Szene. Dieselben Formeln stehen im CSS, damit Standbild und Film deckungsgleich sind.
const hochkant=()=>innerWidth<=innerHeight;
function rahmen(i,W,H){
  if(hochkant()){const f=[.4,.37,.33,.36,.36][i];
    if(i===0){const k=H<620,lh=Math.min(W*.42,H*(k?.18:.215));return{x:lh+W*.045,y:H*(k?.375:.40),u:lh/.621};}
    return{x:W/2,y:H*f,u:Math.min(W/1.32,H*.44)};}
  if(i===0&&H<=520){const lh=Math.min(H*.3,W*.2);return{x:W*.055+lh,y:H*.6,u:lh/.621};} // Handy quer
  if(i===0){const lh=Math.min(H*.355,W*.225);return{x:Math.max(W*.055+lh,W*.3),y:H*.545,u:lh/.621};}
  return{x:W*.665,y:H*[0,.42,.5,.53,.58][i],u:Math.max(H*.5,W*.665/2.02)};
}
// ---------- Bildrate beobachten: zu langsam -> Auflösung senken. Deckelt das Gerät selbst (Stromsparmodus, 30 Bilder), bleibt die Qualität.
function regler(max,setze){
  let stufe=max,vorher=stufe,sum=0,n=0,alt=0,fest=false;
  return dt=>{if(fest||dt>=250)return;sum+=dt;if(++n<45)return;const m=sum/n;sum=n=0;
    if(alt&&m>alt*.9&&m<37){stufe=vorher;setze(stufe);fest=true;return;}
    alt=0;if(m>24&&stufe>.6){vorher=stufe;alt=m;stufe=Math.max(.6,stufe*.78);setze(stufe);}};
}
const TEST=()=>window.__sofort;
const warte=()=>new Promise(r=>'requestIdleCallback'in window?requestIdleCallback(r,{timeout:500}):setTimeout(r,60));
// ---------- Film
const film=$('.film');
if(film&&wurzel.classList.contains('film-an')){
  const b=$('.buehne',film),cv=$('canvas',b),titel=$('.b0',b),sz=$$('.szene',b),glut=$('.docht i'),docht=$('.docht');
  let F=null,W,H,hk,ratio=1,sichtbar=true,ist=null,maus=[0,0],mz=[0,0],vorher=0,bw=innerWidth,takt=0,ruhe=0,letztes=-1,miss=null,dunkel=.62,kontext=true,DS=5.05,stand=0,halte=null;const LICHT=4.35,karte=$('#karte'),ueber=$('.ueber');
  // Film geht nicht (mehr): Standbilder zeigen und an derselben Stelle bleiben
  const aufgeben=()=>{F=null;const z=ziel(),im=film.getBoundingClientRect(),drin=im.top<0&&im.bottom>innerHeight,oben=karte.getBoundingClientRect().top;wurzel.classList.remove('film-an');sz.concat(titel,docht,ueber).forEach(e=>e.removeAttribute('style'));kopf.classList.add('voll');
    if(drin&&z<LICHT+.3)scrollTo(0,$('.b'+Math.min(4,Math.round(z)),b).getBoundingClientRect().top+scrollY);else if(im.top<0)scrollTo(0,karte.getBoundingClientRect().top+scrollY-(drin?0:oben));};
  function mass(){W=b.clientWidth;H=b.clientHeight;hk=hochkant();const r=rahmen(0,W,H);
    b.style.setProperty('--cx',r.x+'px');b.style.setProperty('--cy',r.y+'px');b.style.setProperty('--u',r.u+'px');
    const max=Math.min(devicePixelRatio||1,hk?1.5:1.35);if(!miss){ratio=max;miss=regler(max,x=>{ratio=x;F&&F.groesse(W,H,x);});}
    // Abdunkeln richtet sich nach dem höchsten Textblock, damit Text immer auf ruhigem Grund steht
    dunkel=hk?Math.max(.62,...sz.map(e=>(H-e.offsetTop)/H/.64)):H<=520?.95:.6;
    if(F)F.groesse(W,H,Math.min(ratio,max));letztes=-1;}
  const ziel=()=>{const r=film.getBoundingClientRect();return cl(-r.top/(r.height-H))*DS;}; // 0..4 Bilder, Rest: Saallicht
  const wach=()=>{ruhe=performance.now();};
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mz=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];wach();}},{passive:true});
  addEventListener('scroll',wach,{passive:true});
  addEventListener('resize',()=>{if(innerWidth===bw&&hochkant())return;const dreh=innerWidth!==bw;bw=innerWidth;mass();
    // Beim Drehen dieselbe Szene halten. Manche Handys verschieben danach noch einmal selbst, deshalb zwei Anläufe.
    if(dreh&&stand>0&&stand<DS){if(halte===null)halte=stand;const hin=()=>{if(halte!==null)scrollTo(0,film.getBoundingClientRect().top+scrollY+halte/DS*(film.offsetHeight-H));};hin();clearTimeout(hinT);hinT=setTimeout(()=>{hin();halte=null;},260);}});
  let hinT=0;
  function texte(t,flut){
    const a=1-ss(.07,.27,t);titel.style.opacity=a;titel.style.visibility=a<.01?'hidden':'visible';titel.style.transform=`translate3d(0,${-t*90}px,0)`;
    sz.forEach((el,i)=>{const d=t-(i+1);let o=ss(-.36,-.18,d)*(1-ss(.22,.38,d));if(i===3)o=ss(-.36,-.18,d)*(1-ss(.0,.18,flut));
      el.style.opacity=o;el.style.visibility=o<.01?'hidden':'visible';const y=i===3&&d>0?0:-d*90;el.style.transform=hk?`translate3d(0,${y}px,0)`:H<=520?`translate3d(0,${y*.5}px,0)`:`translate3d(0,calc(-50% + ${y}px),0)`;});const sk=1-ss(0,.25,flut);ueber.style.opacity=sk;ueber.style.visibility=sk<.05?'hidden':'visible';
    glut.style.transform=`translateY(${cl(t/4)*(docht.clientHeight-10)}px)`;docht.style.opacity=cl((hk?ss(.1,.3,t):1)-flut*3);
  }
  function lauf(jetzt){
    if(!wurzel.classList.contains('film-an'))return;requestAnimationFrame(lauf);if(!sichtbar||document.hidden||!kontext){vorher=jetzt;return;}
    const z=halte===null?ziel():halte,dtRoh=jetzt-vorher,dt=Math.min(100,dtRoh);
    // Steht alles still, reichen am Handy 30, nach 20 Sekunden Ruhe überall 15 Bilder je Sekunde
    const bewegt=ist===null||Math.abs(z-ist)>.0006,lang=jetzt-ruhe>20000;
    if(!bewegt&&!TEST()){const min=lang?64:hk?31:0;if(dtRoh<min)return;}
    vorher=jetzt;stand=z;
    ist=ist===null||TEST()?z:ist+(z-ist)*(1-Math.exp(-dt/(hk?60:110)));if(Math.abs(z-ist)<.0004)ist=z;maus=maus.map((m,i)=>m+(mz[i]-m)*.06);
    const flut=cl((ist-LICHT)/(hochkant()?.72:.6));if(ist!==letztes){texte(Math.min(ist,LICHT),flut);karte.style.setProperty('--glut',(1-ss(.3,.75,flut)).toFixed(2));letztes=ist;kopf.classList.toggle('voll',flut>.35);}
    if(F){const s=ss(.35,.75,ist)*(1-flut);F.zeichne({t:Math.min(ist,4.4),rahmen:i=>rahmen(i,W,H),zeit:jetzt/1000%600,maus,flut,ab:hk?[0,1,dunkel,.95*s]:[1,0,dunkel,.95*s],hochkant:hk});
      if(!cv.classList.contains('da'))cv.classList.add('da');if(bewegt&&!TEST())miss(dtRoh);}
  }
  mass();document.fonts&&document.fonts.ready.then(mass);
  new IntersectionObserver(e=>{sichtbar=e[0].isIntersecting;if(!sichtbar)kopf.classList.toggle('voll',scrollY>10);else letztes=-1;}).observe(film);
  const starte=()=>window.Film(cv,basis,[0,1,2,3,4]).then(async f=>{if(!f)throw 0;F=f;F.groesse(W,H,ratio);for(const i of[1,2,3,4]){if(!TEST())await warte();await f.lade(i);}window.__bereit=true;});
  requestAnimationFrame(lauf);warte().then(starte).catch(aufgeben);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();kontext=false;F=null;cv.classList.remove('da');setTimeout(()=>{if(!kontext&&!document.hidden)aufgeben();},4000);});
  cv.addEventListener('webglcontextrestored',()=>{kontext=true;starte().catch(aufgeben);});
}else if(film){kopf.classList.add('voll');}
// ---------- Kopfbild der Unterseiten: Standbild sofort, danach lebt es
const dia=$('.dia');
if(dia&&window.Film&&!ruhig&&wurzel.classList.contains('film-an')){const cv=$('canvas',dia),n=+dia.dataset.bild;let F=null,an=true,W,H,hk,ratio,miss,dunkel=.7,vor=0;
  const gr=()=>{W=dia.clientWidth;H=dia.clientHeight;hk=hochkant();const max=Math.min(devicePixelRatio||1,hk?1.5:1.3);if(!miss){ratio=max;miss=regler(max,x=>{ratio=x;F.groesse(W,H,x);});}F.groesse(W,H,Math.min(max,ratio));dunkel=hk?Math.max(.7,(H-$('.dia-text',dia).offsetTop)/H/.64):H<=400?.95:.6;};
  let maus=[0,0],mz=[0,0];addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mz=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];},{passive:true});
  const r=()=>hk?{x:W*.5,y:H*.36,u:Math.min(W/1.32,H*.5)}:{x:W*.7,y:H*.5,u:Math.max(H*.52,W*.7/2.02)};
  const lauf=t=>{if(!F)return;requestAnimationFrame(lauf);const dt=t-vor;if(!an||document.hidden){vor=t;return;}if(hk&&dt<31)return;vor=t;maus=maus.map((m,i)=>m+(mz[i]-m)*.06);
    F.zeichne({t:n,rahmen:r,zeit:t/1000%600,maus,ab:hk?[0,1,dunkel,.95]:[1,0,dunkel,.92],hochkant:hk});cv.classList.add('da');if(!hk&&!TEST())miss(dt);};
  warte().then(()=>window.Film(cv,basis,[n])).then(f=>{if(!f)return;F=f;gr();let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>F&&gr(),120);});new IntersectionObserver(e=>an=e[0].isIntersecting).observe(dia);requestAnimationFrame(lauf);window.__bereit=true;}).catch(()=>{});
  cv.addEventListener('webglcontextlost',()=>{F=null;cv.classList.remove('da');});}
// ---------- Gerichte in der Wabe
const li=$$('.gerichte li'),bi=$$('.wabe img');
if(li.length){const zeig=k=>{li.forEach((l,i)=>l.classList.toggle('an',i===k));bi.forEach((b,i)=>{b.classList.toggle('an',i===k);b.classList.toggle('vor',i<k);});};zeig(0);
  const schmal=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');
  const wahl=()=>{const m=innerHeight*(schmal.matches?.68:.5);let best=0,d=1e9;li.forEach((l,i)=>{const r=l.getBoundingClientRect(),q=Math.abs((r.top+r.bottom)/2-m);if(q<d){d=q;best=i;}});zeig(best);};
  let f=0,an=false;new IntersectionObserver(e=>an=e[0].isIntersecting).observe($('.gerichte'));
  addEventListener('scroll',()=>{if(an&&!f){f=1;requestAnimationFrame(()=>{f=0;wahl();});}},{passive:true});
  if(matchMedia('(hover:hover)').matches)li.forEach((l,i)=>l.addEventListener('mouseenter',()=>zeig(i)));}
// ---------- Chinkali essen
const feld=$('.biss-feld');
if(feld){let st=0,n=0;const kn=$('.biss .knopf'),aus=$('.biss output'),ol=$$('.biss li'),ab=$('.abgelegt');const T=['Am Knoten nehmen','Anbeißen','Knoten ablegen','Noch einen'];
  const setze=s=>{st=s;feld.dataset.stufe=s;ol.forEach((l,i)=>l.classList.toggle('an',i===s-1));kn.textContent=T[s];};
  kn.addEventListener('click',()=>{const s=(st+1)%4;if(s===3){n++;aus.textContent=n===1?'Ein Knoten auf dem Teller.':n+' Knoten auf dem Teller.';}
    if(s===0&&n<=9){const u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#knoten');const a=(200+(n-1)*17.5)*Math.PI/180;u.setAttribute('transform',`translate(${300-Math.cos(a)*-215} ${372-Math.sin(a)*52}) scale(.5) translate(-300 -112)`);ab.append(u);}
    setze(s);});setze(0);}
// ---------- Laternen gehen an, wenn man sie erreicht; Buchstaben leuchten in Leserichtung
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('an');io.unobserve(e.target);}}),{rootMargin:'0px 0px -18% 0px',threshold:.25});
$$('.laterne,.abc').forEach(e=>io.observe(e));
$$('.abc span').forEach((s,i)=>s.style.setProperty('--i',i));
// ---------- Der Wein steigt im Qvevri
const fu=$('.fuellung');
if(fu){const kr=$('.qvevri');let an=false,f=0;const male=()=>{f=0;const r=kr.getBoundingClientRect(),t=ruhig?1:ss(.0,1,(innerHeight*.92-r.top)/(innerHeight*.5+r.height*.35));fu.style.transform=`translate(0,${(1-t)*250}px)`;kr.style.setProperty('--glut',.15+.85*t);};
  new IntersectionObserver(e=>{an=e[0].isIntersecting;kr.classList.toggle('wellt',an);male();}).observe(kr);addEventListener('scroll',()=>{if(an&&!f)f=requestAnimationFrame(male);},{passive:true});male();}
})();
