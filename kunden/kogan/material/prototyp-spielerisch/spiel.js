(()=>{'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches, TAU=Math.PI*2;
const klemm=(v,a,b)=>Math.min(b,Math.max(a,v)), glatt=t=>{t=klemm(t,0,1);return t*t*(3-2*t)};
const wuerfel=(s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646})(4711);
const basis=document.currentScript.src.replace(/spiel\.js.*/,'');
const bild=n=>{const i=new Image();i.src=basis+'img/'+n+'.webp';return i};
const sicht=(el,fn,o={})=>new IntersectionObserver(e=>fn(e[e.length-1].isIntersecting),o).observe(el);
function einmalSehen(el,fn,th=.55){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();fn()}},{threshold:th});io.observe(el)}
function leinwand(c,max=2){const g=c.getContext('2d');let w=0,h=0;return{g,mass(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,innerWidth<860?Math.min(max,2):max);w=c.offsetWidth;h=c.offsetHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);return[w,h]}}}

/* ---------- Kopf und Leiste ---------- */
{const k=$('.kopf'),l=$('.leiste');let alt=scrollY;const f=()=>{const y=scrollY,res=$('#reservieren'),r=res&&res.getBoundingClientRect();
 k.classList.toggle('oben',y<8);k.classList.toggle('weg',y>alt&&y>innerHeight&&!$('.menue').open);l.classList.toggle('da',y>innerHeight*.8&&!(r&&r.top<innerHeight*.7&&r.bottom>innerHeight*.3));if(Math.abs(y-alt)>4)alt=y};
 addEventListener('scroll',f,{passive:true});f();addEventListener('keydown',e=>{if(e.key==='Escape')$('.menue').open=false})}

/* ---------- Oeffnungszeiten ---------- */
const ZEIT=[[14,22],[17,22],[17,22],[17,22],[17,22],[17,24],[14,24]],TAG=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
function berlin(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,+x.value]));
 const d=new Date(Date.UTC(p.year,p.month-1,p.day,12));return{d,t:d.getUTCDay(),h:p.hour+p.minute/60}}
{const s=$('#status');if(s){const z=()=>{const {t,h}=berlin(),[a,b]=ZEIT[t],auf=h>=a&&h<b;s.hidden=false;s.classList.toggle('auf',auf);
 s.textContent=auf?`Jetzt geöffnet bis ${b} Uhr`:h<a?`Heute ab ${a} Uhr geöffnet`:`Morgen ab ${ZEIT[(t+1)%7][0]} Uhr geöffnet`;$$('tr[data-tag]').forEach(r=>r.classList.toggle('heute',+r.dataset.tag===t))};z();setInterval(z,60000)}}

/* ---------- 1. Reissen: der Kaesezug ---------- */
const hero=$('#hero');
if(hero){
 const bue=$('.buehne'),c=$('#kaese'),L=leinwand(c,innerWidth<860?1.5:2),g=L.g,griff=$('#griff'),tel=$('.teller'),zei=$('.zeichen'),zieh=$('.zieh'),knopf=$('#reiss'),fund=$('#fund');
 const iR=bild('brot-rest'),iS=bild('brot-stueck'),iG=bild('brot-kogan');let Wd,Hd,R,cx,cy,D={x:0,y:0},V={x:0,y:0},zug=null,modus='ruht',tRiss=0,auto=0,scr=0,faeden=[],krumen=[],lauf=false,sichtbar=true,letzt=0,ruhe={},heil=0;
 const RI={x:.93,y:-.36},IDLE=.30,N=10;
 function neu(){faeden=[];for(let e=0;e<2;e++)for(let i=0;i<15;i++){const s=.05+i*.061+(wuerfel()-.5)*.04,m=.35+Math.pow(wuerfel(),1.5)*1.35;
   faeden.push({e,s,s2:klemm(s+(wuerfel()-.5)*.15,.03,.95),m,b:wuerfel()*.05,glanz:wuerfel()<.55,reiss:.62+m*.32+wuerfel()*.25,ab:0,k:3+Math.floor(wuerfel()*(N-6)),p:null})}
  modus='ruht';tRiss=0;auto=0;bue.classList.remove('gerissen','enthuellt');knopf.textContent='Stück abreißen';fund.textContent='Kchatschapuri Kogan, mit Gorgonzola und Feigen.'}
 function mass(){[Wd,Hd]=L.mass();const gross=innerWidth>860;let hh; // hh = halbe Tellerhoehe
  if(gross){hh=Math.min((Hd-72)*.455,Wd*.278);cx=Wd*.685;cy=72+(Hd-72)*.5}else{const o=$('.sagt h1').getBoundingClientRect(),u=$('.sagt .lead').getBoundingClientRect(),b=bue.getBoundingClientRect();const top=o.bottom-b.top,bot=u.top-b.top;hh=Math.min((bot-top)*.5-5,Wd*.52);cx=Wd*.45;cy=(top+bot)/2}
  R=hh*.80;tel.style.cssText=`width:${hh*200/108}px;height:${hh*224/108}px;transform:translate(${cx-hh*100/108}px,${cy-hh*112/108}px)`;
  const lh=hh*1.62;zei.style.width=lh*370/413+'px';zei.style.height=lh+'px';zei.style.left=cx-lh*.5*370/413+'px';zei.style.top=cy-lh/2+'px';
  ruhe={x:R*(gross?.62:.60),y:-R*(gross?.40:.44)};faeden.forEach(f=>f.p=null)}
 // Punkt auf der Risskante; Stueck dreht sich leicht um seine Mitte
 const rand=(f,inn,s=f.s)=>f.e?{x:s*R,y:inn*R}:{x:-inn*R,y:-s*R};
 function stueck(p,D,ro,sk=1){const px=.42*R,py=-.42*R,x=(p.x-px)*sk,y=(p.y-py)*sk,co=Math.cos(ro),si=Math.sin(ro);return{x:px+D.x+x*co-y*si,y:py+D.y+x*si+y*co}}
 function schritt(dt,t){
  let zx,zy;const heile=faeden.filter(f=>!f.ab).length/faeden.length;
  if(modus==='ruht'){const a=Math.max(auto,scr);let q=IDLE+a*1.35+(ruhig?0:Math.sin(t*1.7)*.012);zx=RI.x*q*R;zy=RI.y*q*R;
   if(zug){const w=1-.38*heile;zx=RI.x*IDLE*R+zug.x*w;zy=RI.y*IDLE*R+zug.y*w;zx=Math.max(zx,-.02*R);zy=Math.min(zy,.02*R)}
   if(auto>0&&auto<1)auto=Math.min(1,auto+dt*.75);if(heile===0)gerissen(t)}
  else{zx=ruhe.x;zy=ruhe.y+(ruhig?0:Math.sin(t*1.3)*R*.012)}
  const k=zug?190:modus==='ruht'?60:34,d=zug?22:modus==='ruht'?8:7.5;V.x+=((zx-D.x)*k-V.x*d)*dt;V.y+=((zy-D.y)*k-V.y*d)*dt;D.x+=V.x*dt;D.y+=V.y*dt;
  const ro=dreh();
  for(const f of faeden){const A=rand(f,.03+f.b),B=stueck(rand(f,-.03-f.b,f.s2),D,ro),l=Math.hypot(B.x-A.x,B.y-A.y);f.l=l;f.A=A;f.B=B;
   if(!f.p){f.p=[];for(let i=0;i<N;i++){const u=i/(N-1);f.p.push({x:A.x+(B.x-A.x)*u,y:A.y+(B.y-A.y)*u,ox:A.x+(B.x-A.x)*u,oy:A.y+(B.y-A.y)*u})}}
   if(!f.ab&&l>f.reiss*R){f.ab=t;if(modus==='ruht'&&!ruhig)for(let i=0;i<2;i++)krumen.push({x:f.p[f.k].x,y:f.p[f.k].y,vx:(wuerfel()-.5)*R*1.2,vy:-wuerfel()*R*.9,r:R*(.006+wuerfel()*.012),t:0})}
   const P=f.p,g=R*2.2*dt*dt;for(let i=0;i<N;i++){const p=P[i],vx=(p.x-p.ox)*.93,vy=(p.y-p.oy)*.93;p.ox=p.x;p.oy=p.y;p.x+=vx;p.y+=vy+g}
   const alt=f.ab?t-f.ab:0,sch=f.ab?.17+.83*Math.exp(-alt*4):1;f.sch=sch;const seg=(f.ab?Math.min(l,f.reiss*R):l)*1.02/(N-1)*sch;
   for(let it=0;it<5;it++){P[0].x=A.x;P[0].y=A.y;P[N-1].x=B.x;P[N-1].y=B.y;for(let i=0;i<N-1;i++){if(f.ab&&i===f.k)continue;const a=P[i],b=P[i+1],dx=b.x-a.x,dy=b.y-a.y,q=Math.hypot(dx,dy)||1,z=(q-seg)/q*.5;a.x+=dx*z;a.y+=dy*z;b.x-=dx*z;b.y-=dy*z}}
   P[0].x=A.x;P[0].y=A.y;P[N-1].x=B.x;P[N-1].y=B.y}
  krumen=krumen.filter(p=>(p.t+=dt)<1.1);krumen.forEach(p=>{p.vy+=R*3.4*dt;p.x+=p.vx*dt;p.y+=p.vy*dt})}
 const dreh=()=>klemm(D.x/R,-.2,1)*.17;
 function gerissen(t){modus='ab';tRiss=t;zug=null;bue.classList.add('gerissen');knopf.textContent='Neues Brot';fund.textContent='Ein Stück fehlt, wie in unserem Logo. Es gehört Ihnen.';setTimeout(()=>{if(modus==='ab')bue.classList.add('enthuellt')},ruhig?0:1150)}
 function band(P,a,b,w,frei){ // Kontur eines Fadens zwischen Index a und b
  const li=[],re=[];for(let i=a;i<=b;i++){const v=P[Math.max(a,i-1)],n=P[Math.min(b,i+1)];let dx=n.x-v.x,dy=n.y-v.y,q=Math.hypot(dx,dy)||1;const o=w(i)/2;li.push([P[i].x-dy/q*o,P[i].y+dx/q*o]);re.push([P[i].x+dy/q*o,P[i].y-dx/q*o])}
  const zug=(ar)=>{for(let i=0;i<ar.length-1;i++){const m=[(ar[i][0]+ar[i+1][0])/2,(ar[i][1]+ar[i+1][1])/2];g.quadraticCurveTo(ar[i][0],ar[i][1],m[0],m[1])}g.lineTo(...ar[ar.length-1])};
  g.moveTo(...li[0]);zug(li);re.reverse();g.lineTo(...re[0]);zug(re);g.closePath();if(frei!=null)perlen.push([P[frei].x,P[frei].y,w(frei)*.72+R*.002])}
 let perlen=[];function alle(plus){perlen=[];g.beginPath();for(const f of faeden){const st=klemm(Math.pow(.24*R/Math.max(f.l,1),1.15)*f.m*1.15,.05,1),w0=R*(.07+.05*Math.min(f.m,1));
   const W=i=>{const u=i/(N-1),q=Math.abs(2*u-1);if(f.ab){const d=i<=f.k?i/f.k:(N-1-i)/(N-2-f.k);return w0*(1-.72*klemm(d,0,1))*(.35+.45*f.sch)+plus}return w0*(st+(1-st)*Math.pow(q,3.2))+plus};
   if(f.ab){band(f.p,0,f.k,W,f.k);band(f.p,f.k+1,N-1,W,f.k+1)}else band(f.p,0,N-1,W)}g.fill();for(const [x,y,r] of perlen){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}
 function mal(t){g.clearRect(0,0,Wd,Hd);if(!iR.complete||!iS.complete||!iR.naturalWidth)return;const s=R*2.4,ro=dreh(),weg=modus==='ab'?glatt((t-tRiss-.75)/.7):0,sk=modus==='ab'?1-.16*glatt((t-tRiss)/.8):1;
  g.save();g.translate(cx,cy);
  if(weg<1){g.save();g.globalAlpha=1-weg;const z=1-weg*.12;g.scale(z,z);
   g.save();g.translate(R*.03,R*.045);g.fillStyle='rgba(70,10,12,.22)';alle(0);g.restore();
   g.fillStyle='#c98631';alle(R*.008);g.fillStyle='#ffe6a0';alle(0);
   // Glanz und Schattenseite
   g.lineCap='round';for(const [far,o,b] of [['rgba(236,178,84,.5)',.012,.012],['rgba(255,255,255,.9)',-.008,.007]]){g.strokeStyle=far;g.lineWidth=Math.max(1,R*b);g.beginPath();for(const f of faeden){if(!f.glanz)continue;const P=f.p,x=o*R,go=(a,b)=>{g.moveTo(P[a].x+x,P[a].y+x);for(let i=a+1;i<b;i++)g.quadraticCurveTo(P[i].x+x,P[i].y+x,(P[i].x+P[i+1].x)/2+x,(P[i].y+P[i+1].y)/2+x)};if(f.ab){if(f.k>2)go(0,f.k)}else go(1,N-2)}g.stroke()}
   g.drawImage(iR,-s/2,-s/2,s,s);g.restore()}
  const m=stueck({x:0,y:0},D,ro,sk);g.save();g.translate(m.x,m.y);g.rotate(ro);g.scale(sk,sk);g.drawImage(iS,-s/2,-s/2,s,s);g.restore();
  g.fillStyle='#d9913e';krumen.forEach(p=>{g.globalAlpha=1-p.t/1.1;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()});g.restore();g.globalAlpha=1;
  const q=stueck({x:.42*R,y:-.42*R},D,ro),gr=R*.92;griff.style.width=griff.style.height=gr+'px';griff.style.transform=`translate(${cx+q.x-gr/2}px,${cy+q.y-gr/2}px)`;
  const zb=106;bue.classList.toggle('zieht',modus==='ruht'&&Math.hypot(D.x,D.y)>.5*R);zieh.style.transform=`translate(${Math.min(Wd-zb-12,cx+q.x+R*.02)}px,${cy+q.y+R*.50}px)`}
 let tt=0;function takt(z){if(!sichtbar||document.hidden){lauf=false;return}const dt=klemm((z-letzt)/1000,.001,.05);letzt=z;const n=Math.min(4,Math.ceil(dt/.0125));for(let i=0;i<n;i++){tt+=dt/n;schritt(dt/n,tt)}mal(tt);if(ruhig&&!zug&&modus==='ruht'&&!auto&&tt>1.5||ruhig&&modus==='ab'&&tt-tRiss>3){lauf=false;return}requestAnimationFrame(takt)}
 const start=()=>{if(!lauf){lauf=true;letzt=performance.now();requestAnimationFrame(takt)}};
 const scroll=()=>{if(ruhig)return;const h=hero.offsetHeight-bue.offsetHeight;scr=h>40?klemm((scrollY-hero.offsetTop)/(h*.72),0,1):0;start()};
 const los=()=>{if(modus==='ab'){neu();D={x:0,y:0};V={x:0,y:0};faeden.forEach(f=>f.p=null);if(scr>.2)scrollTo({top:0,behavior:ruhig?'auto':'smooth'})}else{auto=ruhig?1:.02}start()};
 knopf.addEventListener('click',los);
 let p0=null,weit=0;griff.addEventListener('pointerdown',e=>{if(modus!=='ruht')return;p0={x:e.clientX,y:e.clientY,D:{...D}};weit=0;griff.setPointerCapture(e.pointerId);start()});
 griff.addEventListener('pointermove',e=>{if(!p0||modus!=='ruht')return;const x=e.clientX-p0.x,y=e.clientY-p0.y;weit=Math.max(weit,Math.hypot(x,y));if(weit>5)zug={x,y}});
 const ende=e=>{if(!p0)return;p0=null;if(modus==='ruht'){if(e.type==='pointerup'&&weit<6)auto=.02;else if(zug&&Math.hypot(D.x,D.y)>.72*R)auto=.45;zug=null}};
 griff.addEventListener('pointerup',ende);griff.addEventListener('pointercancel',ende);
 neu();mass();addEventListener('scroll',scroll,{passive:true});let br=innerWidth,ho=innerHeight;addEventListener('resize',()=>{if(innerWidth!==br||Math.abs(innerHeight-ho)>120||innerWidth>860){br=innerWidth;ho=innerHeight;mass();start()}});
 document.fonts&&document.fonts.ready.then(()=>{mass();start()});iR.onload=iS.onload=start;sicht(hero,s=>{sichtbar=s;if(s)start()});scroll();start();
}

/* ---------- 2. Werfen ---------- */
const wb=$('#wurfbild');
if(wb){const kn=$$('.sorten button'),sch=$('.schatten');let i=0,an=null,vor=false;
 const lade=()=>{if(!vor){vor=true;kn.forEach(b=>bild('brot-'+b.dataset.brot))}};sicht($('#brote'),s=>s&&lade(),{rootMargin:'600px'});
 function wirf(n){i=(n+kn.length)%kn.length;kn.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const src=basis+'img/brot-'+kn[i].dataset.brot+'.webp';
  if(ruhig||!wb.animate){wb.src=src;return}if(an)an.cancel();const dreh=(wuerfel()-.5)*50;
  an=wb.animate([{transform:'none',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY(4%) scale(1.05,.92)',offset:.1,easing:'cubic-bezier(.15,.7,.45,1)'},{transform:`translateY(-46%) rotateX(450deg) rotateZ(${dreh}deg) scale(.86)`,offset:.5,easing:'cubic-bezier(.55,0,.85,.4)'},{transform:'translateY(0) rotateX(720deg) scale(1)',offset:.8},{transform:'translateY(3%) rotateX(720deg) scale(1.07,.92)',offset:.87},{transform:'translateY(-2%) rotateX(720deg) scale(.98,1.02)',offset:.94},{transform:'rotateX(720deg)'}],{duration:1150});
  sch.animate([{transform:'none',opacity:1},{transform:'scale(.45)',opacity:.35,offset:.5},{transform:'scale(1.15)',opacity:1,offset:.85},{transform:'none'}],{duration:1150});
  setTimeout(()=>wb.src=src,560)}
 kn.forEach((b,j)=>b.addEventListener('click',()=>wirf(j)));$('#wurf').addEventListener('click',()=>wirf(i+1));einmalSehen($('#wurf'),()=>{lade();if(!ruhig)setTimeout(()=>wirf(3),500)});
}

/* ---------- 3. Chinkali am Knoten ---------- */
const ch=$('#chinkali');
if(ch){const topf=$('#topf'),bs=$$('.schritte button'),zahl=$('#zahl');let st=0,anz=0,y=0,vy=0,ro=0,vr=0,x=0,vx=0,zx=0,lauf=false,l=0,an=false,sperre=false;
 const setz=s=>{bs.forEach(b=>+b.dataset.s===s?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))};
 function takt(z){const dt=klemm((z-l)/1000,.001,.033);l=z;const h=topf.offsetHeight,zy=st===0?0:st===1?-h*.20:-h*.22;
  vy+=((zy-y)*90-vy*11)*dt;y+=vy*dt;const ax=(zx-x)*120-vx*13;vx+=ax*dt;x+=vx*dt;const rz=st===2?-.20:0;vr+=((rz-ro)*46-vr*2.6-ax*.0042)*dt;ro=klemm(ro+vr*dt,-1,1);
  const d=klemm(vy/2600,-.08,.08);ch.style.transform=`translate(${x}px,${y}px) rotate(${ro}rad) scale(${1+d*.6},${1-d})`;
  if(an&&!document.hidden)requestAnimationFrame(takt);else lauf=false}
 const los=()=>{if(!lauf&&an){lauf=true;l=performance.now();requestAnimationFrame(takt)}};
 function knoten(){anz++;const k=new Image();k.src=basis+'img/knoten.webp';k.alt='';k.className='knoten';const q=(anz-1)%7,B=ch.offsetWidth*.9,T=topf.offsetWidth;
  const px=T*(.17+q*.11)-B/2,py=topf.offsetHeight*(.785+(q%2)*.075)-B*.14,win=(q%2?-1:1)*(62+q*9);k.style.cssText=`left:${px}px;top:${py}px;transform:rotate(${win}deg);z-index:${q%2?3:1}`;if(q===0)$$('.knoten').forEach(e=>e.remove());topf.append(k);
  if(!ruhig)k.animate([{transform:'translateY(-55%) rotate(0)',easing:'ease-in'},{transform:`translateY(0) rotate(${win*.8}deg)`,offset:.55,easing:'ease-out'},{transform:`translateY(-5%) rotate(${win*1.1}deg)`,offset:.75,easing:'ease-in'},{transform:`rotate(${win}deg)`}],{duration:750});
  zahl.textContent=anz===1?'Ein Knoten auf Ihrem Teller.':`${anz} Knoten auf Ihrem Teller.`}
 function geh(s){if(sperre)return;if(s===1&&st===2)ch.classList.remove('gebissen');
  if(s===2){ch.classList.add('gebissen');if(!ruhig){vr-=2.4;const t=$('.tropf');for(let i=0;i<3;i++)t.animate([{opacity:1,transform:'scale(.3)'},{opacity:1,transform:'translateY(10px)',offset:.25,easing:'ease-in'},{opacity:.9,transform:`translateY(${topf.offsetHeight*.42}px)`}],{duration:750,delay:180+i*0,iterations:3})}}
  if(s===3){st=2;setz(3);sperre=true;knoten();const fertig=()=>{ch.classList.remove('gebissen');st=0;y=ruhig?0:-60;vy=0;ro=0;sperre=false;if(!ruhig)ch.animate([{opacity:0},{opacity:1}],{duration:350});los();ruhigStell()};if(ruhig)fertig();else{ch.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).onfinish=function(){setTimeout(()=>{this.cancel();fertig()},650)}}return}
  st=s;setz(s);los();ruhigStell()}
 const ruhigStell=()=>{if(ruhig){ch.style.transform=st?`translateY(${-topf.offsetHeight*.2}px)`:'none'}};
 bs.forEach(b=>b.addEventListener('click',()=>geh(+b.dataset.s)));
 let p=null,w=0;ch.addEventListener('pointerdown',e=>{p=e.clientX;w=0;ch.setPointerCapture(e.pointerId);if(st===0)geh(1),w=1;else los()});ch.addEventListener('pointermove',e=>{if(p===null)return;zx=klemm(e.clientX-p,-topf.offsetWidth*.3,topf.offsetWidth*.3);if(Math.abs(zx)>7)w=2;los()});
 ch.addEventListener('pointerup',()=>{p=null;zx=0;if(w===0)geh(st+1)});ch.addEventListener('pointercancel',()=>{p=null;zx=0});
 sicht(topf,s=>{an=s&&!ruhig;los()});einmalSehen(topf,()=>{if(!ruhig)setTimeout(()=>{if(st===0&&!anz){geh(1);vr=1.6}},400)});
}

/* ---------- 4. Anstossen ---------- */
const gl=$('#glaeser');
if(gl){const L=leinwand(gl),g=L.g;let W,H,far=[122,10,30],ziel=[122,10,30],an=false,lauf=false,l=0,t=0,sto=0,zug=0,vz=0,q=0,fun=[],gest=false;
 const F={saperavi:[128,8,34],kindzmarauli:[186,16,52],rkatsiteli:[226,138,38]};const S=[-1,1].map(s=>({s,w:0,vw:0,wl:0,vwl:0}));
 const mass=()=>{[W,H]=L.mass()};
 const umriss=(b,h)=>{g.beginPath();g.moveTo(-b*.72,-h);g.bezierCurveTo(-b*1.12,-h*.62,-b*1.08,-h*.10,0,0);g.bezierCurveTo(b*1.08,-h*.10,b*1.12,-h*.62,b*.72,-h)};
 function glas(k){const b=W*.155,h=H*.44,stiel=H*.23,nah=q,x=W/2+k.s*(W*.265-nah*W*.056),y=H*.95;g.save();g.translate(x,y);g.rotate(-k.s*nah*.13);
  g.strokeStyle='#ffffffd9';g.lineWidth=Math.max(2,W*.0055);g.lineCap='round';g.fillStyle='#ffffff2e';g.beginPath();g.ellipse(0,0,b*.72,b*.13,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(0,-b*.04);g.lineTo(0,-stiel);g.stroke();g.translate(0,-stiel);
  umriss(b,h);g.closePath();g.fillStyle='#ffffff14';g.fill();g.save();umriss(b,h);g.clip();const n=-h*.52,te=Math.tan(klemm(k.w+k.s*nah*.13,-.6,.6)),[r,gg,bb]=far;
  const kontur=()=>{g.beginPath();g.moveTo(-b*1.2,9);for(let i=0;i<=16;i++){const u=-1.2+i*.15;g.lineTo(u*b,n+u*b*te+Math.sin(u*4+t*9)*k.wl*b*.10)}g.lineTo(b*1.2,9);g.closePath()};
  kontur();const v=g.createLinearGradient(-b,0,b,0);v.addColorStop(0,`rgb(${r*.55|0},${gg*.5|0},${bb*.5|0})`);v.addColorStop(.35,`rgb(${r|0},${gg|0},${bb|0})`);v.addColorStop(.8,`rgb(${Math.min(255,r*1.25)|0},${Math.min(255,gg*1.25+14)|0},${Math.min(255,bb*1.2+10)|0})`);v.addColorStop(1,`rgb(${r*.7|0},${gg*.65|0},${bb*.6|0})`);g.fillStyle=v;g.fill();
  g.save();g.translate(0,n);g.transform(1,te,0,1,0,0);g.beginPath();g.ellipse(0,0,b*1.0,b*.15+Math.abs(k.wl)*b*.05,0,0,TAU);g.fillStyle=`rgb(${Math.min(255,r*1.3+30)|0},${Math.min(255,gg*1.3+26)|0},${Math.min(255,bb*1.3+30)|0})`;g.fill();g.restore();g.restore();
  umriss(b,h);g.strokeStyle='#ffffffd9';g.stroke();g.beginPath();g.ellipse(0,-h,b*.72,b*.11,0,0,TAU);g.stroke();g.beginPath();g.moveTo(-b*.70,-h*.78);g.bezierCurveTo(-b*.86,-h*.55,-b*.80,-h*.34,-b*.62,-h*.22);g.strokeStyle='#ffffff8c';g.lineWidth=W*.012;g.stroke();g.restore()}
 function treff(){if(gest)return;gest=true;S.forEach(k=>{k.vw+=k.s*5.5;k.vwl+=16});const y=H*.5;for(let i=0;i<22;i++){const a=-Math.PI*wuerfel(),v=.35+wuerfel()*.9;fun.push({x:W/2,y,vx:Math.cos(a)*v*W*.55,vy:Math.sin(a)*v*H*.75,t:0,r:W*(.004+wuerfel()*.008)})}const r=$('.ruf');if(r.animate)r.animate([{transform:'scale(1)'},{transform:'scale(1.14) rotate(-3deg)',offset:.25},{transform:'scale(.97) rotate(1deg)',offset:.6},{transform:'none'}],{duration:700,easing:'ease-out'})}
 function takt(z){const dt=klemm((z-l)/1000,.001,.033);l=z;t+=dt;far=far.map((v,i)=>v+(ziel[i]-v)*Math.min(1,dt*4));let zq=zug;if(sto>0){sto-=dt;zq=sto>.42?-.25:sto>.12?1.05:0}
  const altq=q;vz+=((zq-q)*(sto>0?210:80)-vz*(sto>0?20:12))*dt;q+=vz*dt;if(q>=1){q=1;if(vz>.2){treff();vz*=-.35}}if(q<.7)gest=false;const a=(q-altq)/dt;
  S.forEach(k=>{k.vw+=(-k.w*70-k.vw*2.6+k.s*a*1.6)*dt;k.w+=k.vw*dt;k.vwl+=(-k.wl*120-k.vwl*3)*dt;k.wl=klemm(k.wl+k.vwl*dt,-1.2,1.2)});
  g.clearRect(0,0,W,H);glas(S[0]);glas(S[1]);g.fillStyle=`rgb(${Math.min(255,far[0]*1.3+20)|0},${far[1]*1.2+20|0},${far[2]*1.1+16|0})`;fun=fun.filter(p=>(p.t+=dt)<1.2);fun.forEach(p=>{p.vy+=H*1.9*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=1-p.t/1.2;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()});g.globalAlpha=1;
  if(an&&!document.hidden&&!(ruhig&&t>1.6))requestAnimationFrame(takt);else lauf=false}
 const los=()=>{if(!lauf){lauf=true;l=performance.now();if(ruhig)t=0;requestAnimationFrame(takt)}};
 const prost=()=>{if(ruhig){zug=1;an=true;los();return}sto=.75;los()};$('#prost').addEventListener('click',prost);
 $$('[name=wein]').forEach(r=>r.addEventListener('change',()=>{ziel=F[r.value];S.forEach(k=>{k.vwl+=9;k.vw+=1.5});los()}));
 let p=null,w=0;gl.addEventListener('pointerdown',e=>{p=e.clientX;w=0;gl.setPointerCapture(e.pointerId);los()});gl.addEventListener('pointermove',e=>{if(p===null)return;const li=p<gl.getBoundingClientRect().left+W/2;const d=(e.clientX-p)*(li?1:-1);w=Math.max(w,Math.abs(d));zug=klemm(d/(W*.17),-.4,1.1)});
 const ende=e=>{if(p===null)return;p=null;zug=0;if(e.type==='pointerup'&&w<6)prost()};gl.addEventListener('pointerup',ende);gl.addEventListener('pointercancel',ende);
 mass();addEventListener('resize',()=>{mass();los()});sicht(gl,s=>{an=s;if(s)los()});einmalSehen(gl,()=>{if(!ruhig)setTimeout(prost,500)});
}

/* ---------- 5. Teilen und reservieren ---------- */
const te=$('#teilen');
if(te){const L=leinwand(te),g=L.g,br=bild('brot-kogan');let W,H,n=4,auf=0,v=0,an=false,l=0,lauf=false;const aus=$('#n');
 const mal=()=>{g.clearRect(0,0,W,H);if(!br.naturalWidth)return;const R=W*.385,s=R*2.4;for(let i=0;i<n;i++){const a=i*TAU/n-Math.PI/2,b=a+TAU/n,m=(a+b)/2,o=n===1?0:R*(.05+.09*auf)*(n<4?.8:1);g.save();g.translate(W/2+Math.cos(m)*o,H/2+Math.sin(m)*o);if(n>1){g.beginPath();g.moveTo(0,0);for(let j=0;j<=24;j++){const u=a+(b-a)*j/24;g.lineTo(Math.cos(u)*R*1.13,Math.sin(u)*R*1.13)}g.closePath();g.clip()}g.drawImage(br,-s/2,-s/2,s,s);g.restore()}};
 const takt=z=>{const dt=klemm((z-l)/1000,.001,.03);l=z;v+=((1-auf)*170-v*11)*dt;auf+=v*dt;mal();if(Math.abs(v)>.002||Math.abs(1-auf)>.002)requestAnimationFrame(takt);else lauf=false};
 const los=()=>{if(ruhig){auf=1;mal();return}if(!lauf){lauf=true;l=performance.now();requestAnimationFrame(takt)}};
 const setz=k=>{n=klemm(k,1,10);aus.textContent=n;$('#minus').disabled=n===1;$('#plus').disabled=n===10;auf=-.5;v=0;los()};$('#minus').onclick=()=>setz(n-1);$('#plus').onclick=()=>setz(n+1);
 const mass=()=>{[W,H]=L.mass();mal()};mass();addEventListener('resize',mass);br.onload=()=>{mass();los()};einmalSehen(te,()=>setz(n),.4);
 const tag=$('#tag'),uhr=$('#uhr'),{d,h}=berlin();for(let i=0;i<21;i++){const x=new Date(+d+i*864e5),w=x.getUTCDay();if(i===0&&h>ZEIT[w][1]-2)continue;const o=new Option((i===0?'Heute, ':i===1?'Morgen, ':TAG[w]+', ')+x.getUTCDate()+'.'+(x.getUTCMonth()+1)+'.',w);o.dataset.heute=i===0?1:'';tag.add(o)}
 const zeiten=()=>{const o=tag.selectedOptions[0],[a,b]=ZEIT[+o.value],alt=uhr.value;uhr.length=0;for(let z=a;z<=b-1.5;z+=.5){if(o.dataset.heute&&z<h+.5)continue;uhr.add(new Option(`${Math.floor(z)}:${z%1?'30':'00'} Uhr`))}if([...uhr.options].some(x=>x.value===alt))uhr.value=alt;else{const s=[...uhr.options].find(x=>x.value==='19:00 Uhr');if(s)uhr.value=s.value}};tag.onchange=zeiten;zeiten();
 $('#form').addEventListener('submit',e=>{e.preventDefault();const p=n===1?'1 Person':n+' Personen',t=tag.selectedOptions[0].text.replace(/^(Heute|Morgen), /,'');location.href='mailto:info@restaurant-kogan.de?subject='+encodeURIComponent(`Tischanfrage: ${p}, ${t}, ${uhr.value}`)+'&body='+encodeURIComponent(`Guten Tag,\n\nich möchte einen Tisch reservieren.\n\nTag: ${t}\nUhrzeit: ${uhr.value}\nPersonen: ${n}\nName: ${$('#name').value}\n\nBitte bestätigen Sie mir die Reservierung.`)});
}
})();
