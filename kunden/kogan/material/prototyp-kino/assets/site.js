(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const wurzel=document.documentElement,ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---------- Kopf
const kopf=$('.kopf'),mb=$('.menue');
mb&&mb.addEventListener('click',()=>{const o=kopf.classList.toggle('offen');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Schließen':'Menü';});
addEventListener('keydown',e=>{if(e.key==='Escape'&&kopf.classList.contains('offen'))mb.click();});
// ---------- Bildausschnitt je Szene
const hochkant=()=>innerWidth<=760||innerWidth/innerHeight<1;
function rahmen(i,W,H){
  if(innerWidth<=760||W/H<1){const f=[.0,.37,.33,.36,.36][i];
    if(i===0){const lh=Math.min(W*.42,H*.215);return{x:lh+W*.045,y:H*.40,u:lh/.621};}
    return{x:W/2,y:H*f,u:Math.min(W/1.32,H*.44)};}
  if(i===0){const lh=Math.min(H*.355,W*.225);return{x:Math.max(W*.055+lh,W*.3),y:H*.545,u:lh/.621};}
  return{x:W*.665,y:H*[0,.42,.5,.53,.58][i],u:Math.max(H*.5,W*.665/2.02)};
}
function abdunkeln(t,hk,flut){const s=ss(.35,.75,t)*(1-flut);return hk?[0,1,innerHeight<700?.74:.60,.94*s]:[1,0,.6,.95*s];}
// ---------- Film
const film=$('.film');
if(film){
  const b=$('.buehne',film),cv=$('canvas',b),titel=$('.hero-text',b),sz=$$('.szene',b),glut=$('.docht i'),docht=$('.docht');
  let F=null;try{F=window.Film&&window.Film(cv);}catch(e){}
  let W,H,hk,dpr=1,maxDpr;
  function mass(){W=b.clientWidth;H=ruhig?innerHeight:b.clientHeight;hk=hochkant();const r=rahmen(0,W,H);
    b.style.setProperty('--cx',r.x+'px');b.style.setProperty('--cy',r.y+'px');b.style.setProperty('--lh',r.u*.621+'px');b.style.setProperty('--lt',r.u*.744+'px');
    maxDpr=Math.min(devicePixelRatio||1,hk?1.6:1.35);dpr=Math.min(dpr===1?maxDpr:dpr,maxDpr);if(F)F.groesse(W,H,dpr);}
  if(!F)wurzel.classList.add('ohne');
  dpr=1;mass();
  if(ruhig){
    // fünf Standbilder statt Kamerafahrt
    wurzel.classList.add('ruhig');
    const teile=[titel,...sz].map((el,i)=>{const d=document.createElement('div');d.className='bild';const c=document.createElement('canvas');d.append(c,el);b.append(d);return c;});
    const male=()=>{if(!F)return;teile.forEach((c,i)=>{c.width=cv.width;c.height=cv.height;F.zeichne({t:i,rahmen:k=>rahmen(k,W,H),zeit:1,ab:abdunkeln(i,hk,0),hochkant:hk});c.getContext('2d').drawImage(cv,0,0);});};
    F&&F.bereit.then(male);let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(innerWidth!==W){mass();male();}},200);});
  }else{
    let ist=null,sichtbar=true,maus=[0,0],mz=[0,0],vorher=0,langsam=0,bw=innerWidth;
    const ziel=()=>{const r=film.getBoundingClientRect();return cl(-r.top/(r.height-H))*5.05;}; // 0..4 Szenen, Rest: Saallicht
    addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mz=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];},{passive:true});
    addEventListener('resize',()=>{if(innerWidth!==bw||!hk){bw=innerWidth;mass();}});
    function texte(t,flut){
      const a=1-ss(.05,.24,t);titel.style.opacity=a;titel.style.visibility=a<.01?'hidden':'visible';titel.style.transform=`translateY(${-t*90}px)`;
      sz.forEach((el,i)=>{const d=t-(i+1);let o=ss(-.32,-.13,d)*(1-ss(.17,.32,d));if(i===3)o=ss(-.32,-.13,d)*(1-ss(.0,.18,flut));
        el.style.opacity=o;el.style.visibility=o<.01?'hidden':'visible';const y=i===3&&d>0?0:-d*110;el.style.transform=hk?`translateY(${y}px)`:`translateY(calc(-50% + ${y}px))`;});
      glut.style.transform=`translateY(${cl(t/4)*(docht.clientHeight-10)}px)`;docht.style.opacity=(hk?ss(.1,.3,t):1)-flut*3;
    }
    function bild(jetzt){
      requestAnimationFrame(bild);if(!sichtbar||document.hidden)return;
      const z=ziel();const dt=Math.min(100,jetzt-vorher);vorher=jetzt;
      ist=ist===null||window.__sofort?z:ist+(z-ist)*(1-Math.exp(-dt/(hk?70:110)));maus=maus.map((m,i)=>m+(mz[i]-m)*.06);
      const flut=cl((ist-4.45)/.55);texte(Math.min(ist,4.45),flut);kopf.classList.toggle('voll',flut>.35);
      if(F){F.zeichne({t:Math.min(ist,4.4),rahmen:i=>rahmen(i,W,H),zeit:jetzt/1000%600,maus,flut,ab:abdunkeln(ist,hk,flut),hochkant:hk});
        // zu langsam? Auflösung senken
        if(dt>27)langsam++;else langsam=Math.max(0,langsam-1);if(langsam>40&&dpr>.75&&!window.__sofort){dpr=Math.max(.75,dpr*.8);langsam=0;F.groesse(W,H,dpr);}}
    }
    new IntersectionObserver(e=>{sichtbar=e[0].isIntersecting;if(!sichtbar)kopf.classList.toggle('voll',scrollY>10);}).observe(film);
    (F?F.ersteSchicht:Promise.resolve()).then(()=>requestAnimationFrame(bild));
    F&&F.bereit.then(()=>{window.__bereit=true;});
    cv.addEventListener('webglcontextlost',()=>{F=null;wurzel.classList.add('ohne');});
  }
}
// ---------- Standbild auf Unterseiten
const dia=$('.dia');
if(dia&&window.Film){kopf.classList.add('voll');const cv=$('canvas',dia),n=+dia.dataset.szene;let F=null;try{F=window.Film(cv);}catch(e){}
  if(F){let an=true;const male=z=>{const W=dia.clientWidth,H=dia.clientHeight,hk=hochkant();const r=()=>hk?{x:W*.5,y:H*.36,u:Math.min(W/1.32,H*.5)}:{x:W*.7,y:H*.5,u:Math.max(H*.52,W*.7/2.02)};F.zeichne({t:n,rahmen:r,zeit:z,ab:hk?[0,1,.62,.94]:[1,0,.6,.9],hochkant:hk});};
    const gr=()=>F.groesse(dia.clientWidth,dia.clientHeight,Math.min(devicePixelRatio||1,1.35));gr();addEventListener('resize',gr);
    new IntersectionObserver(e=>an=e[0].isIntersecting).observe(dia);
    F.bereit.then(()=>{window.__bereit=true;if(ruhig){male(1);addEventListener('resize',()=>male(1));}else(function l(t){if(an)male(t/1000%600);requestAnimationFrame(l);})(0);});}}
// ---------- Gerichte
const li=$$('.gerichte li'),bi=$$('.wabe img');
if(li.length){const zeig=k=>{li.forEach((l,i)=>l.classList.toggle('an',i===k));bi.forEach((b,i)=>{b.classList.toggle('an',i===k);b.classList.toggle('vor',i<k);});};zeig(0);
  const wahl=()=>{const m=innerHeight*(hochkant()?.68:.5);let best=0,d=1e9;li.forEach((l,i)=>{const r=l.getBoundingClientRect(),q=Math.abs((r.top+r.bottom)/2-m);if(q<d){d=q;best=i;}});zeig(best);};
  let f=0;addEventListener('scroll',()=>{if(!f){f=1;requestAnimationFrame(()=>{f=0;wahl();});}},{passive:true});
  if(matchMedia('(hover:hover)').matches)li.forEach((l,i)=>l.addEventListener('mouseenter',()=>zeig(i)));}
// ---------- Chinkali essen
const feld=$('.biss-feld');
if(feld){let st=0,n=0;const kn=$('.biss .knopf'),aus=$('.biss output'),ol=$$('.biss li'),ab=$('.abgelegt');const T=['Am Knoten nehmen','Anbeißen','Knoten ablegen','Noch einen'];
  const setze=s=>{st=s;feld.dataset.stufe=s;ol.forEach((l,i)=>l.classList.toggle('an',i===s-1));kn.textContent=T[s];};
  kn.addEventListener('click',()=>{const s=(st+1)%4;if(s===3){n++;aus.textContent=n===1?'Ein Knoten auf dem Teller.':n+' Knoten auf dem Teller.';}
    if(s===0&&n<=9){const u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#knoten');const a=(200+(n-1)*17.5)*Math.PI/180;u.setAttribute('transform',`translate(${300-Math.cos(a)*-215} ${372-Math.sin(a)*52}) scale(.5) translate(-300 -112)`);ab.append(u);}
    setze(s);});setze(0);}
// ---------- Öffnungszeiten (Europe/Berlin) und Anfrage
const ZEIT={1:[17,22],2:[17,22],3:[17,22],4:[17,22],5:[17,24],6:[14,24],0:[14,22]},TAG=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
function berlin(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));const d=new Date(Date.UTC(+p.year,p.month-1,+p.day));return{d,w:d.getUTCDay(),h:+p.hour+p.minute/60};}
const st=$('.status');
if(st){const zg=()=>{const{w,h}=berlin(),[a,z]=ZEIT[w];const auf=h>=a&&h<z;st.classList.toggle('auf',auf);$('span',st).textContent=auf?`Jetzt geöffnet, heute bis ${z} Uhr`:h<a?`Heute ab ${a} Uhr geöffnet`:`Geschlossen, morgen ab ${ZEIT[(w+1)%7][0]} Uhr`;$$('tr[data-t]').forEach(r=>r.classList.toggle('heute',r.dataset.t.split(',').includes(String(w))));};zg();setInterval(zg,60000);}
const fo=$('.anfrage');
if(fo){const{d,w,h}=berlin();const tage=$('.tage',fo),zeiten=$('.zeiten',fo),satz=$('.satz',fo),mail=$('.mail',fo);let html='';
  for(let i=0;i<7;i++){const x=new Date(+d+i*864e5),k=x.getUTCDay();if(i===0&&h>ZEIT[k][1]-1.5)continue;html+=`<label><input type="radio" name="tag" value="${i}"><span>${i===0?'Heute':i===1?'Morgen':TAG[k].slice(0,2)}<br>${x.getUTCDate()}.${x.getUTCMonth()+1}.</span></label>`;}
  tage.innerHTML=html;$('input',tage).checked=true;let wunsch='19:00';
  const lies=n=>($(`input[name=${n}]:checked`,fo)||{}).value;
  function stunden(){const i=+lies('tag'),k=new Date(+d+i*864e5).getUTCDay(),[a,z]=ZEIT[k];let s='',da=[];for(let q=a;q<=z-1.5;q+=.5){if(i===0&&q<h+.5)continue;da.push(Math.floor(q)+':'+(q%1?'30':'00'));}
    if(!da.includes(wunsch))wunsch=da[0];zeiten.innerHTML=da.map(q=>`<label><input type="radio" name="zeit" value="${q}" ${q===wunsch?'checked':''}><span>${q}</span></label>`).join('');}
  function text(){const i=+lies('tag'),x=new Date(+d+i*864e5),p=lies('personen');wunsch=lies('zeit')||wunsch;const t=`${TAG[x.getUTCDay()]}, ${x.getUTCDate()}.${x.getUTCMonth()+1}., um ${wunsch} Uhr`;const pp=p==='1'?'eine Person':p==='7'?'mehr als sechs Personen':p+' Personen';
    satz.textContent=`Ein Tisch für ${pp} am ${t}.`;mail.href='mailto:info@restaurant-kogan.de?subject='+encodeURIComponent('Tischanfrage: '+t)+'&body='+encodeURIComponent(`Guten Tag,\n\nich möchte einen Tisch für ${pp} am ${t} anfragen.\n\nName:\nTelefon:\n\nViele Grüße`);}
  fo.addEventListener('change',e=>{if(e.target.name==='tag')stunden();text();});stunden();text();}
})();
