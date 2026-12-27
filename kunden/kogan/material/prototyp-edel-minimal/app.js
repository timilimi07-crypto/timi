(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const qs=new URLSearchParams(location.search),still=qs.get('still'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const c01=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>{x=c01(x);return x*x*x*(x*(6*x-15)+10)};

/* Menue */
const kopf=$('.kopf'),mb=$('.menueknopf');
if(mb){const zu=()=>{kopf.classList.remove('offen');mb.setAttribute('aria-expanded','false');mb.textContent='Menü'};mb.onclick=()=>{const o=kopf.classList.toggle('offen');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Schließen':'Menü'};addEventListener('keydown',e=>{if(e.key==='Escape'&&kopf.classList.contains('offen')){zu();mb.focus()}})}

/* Ziehharmonika-Ueberschriften */
$$('.falt').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=[...t].map((b,i)=>b===' '?' ':`<span class="f" aria-hidden="true" style="--i:${i}">${b}</span>`).join('');if(!ruhig)h.classList.add('zu')});
if(!ruhig){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('zu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.falt').forEach(h=>io.observe(h))}

/* Oeffnungszeiten, Zeitzone Rostock */
const ZEIT={0:[14,22],1:[17,22],2:[17,22],3:[17,22],4:[17,22],5:[17,24],6:[14,24]},TAG=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const heute=`${p.year}-${p.month}-${p.day}`,wt=new Date(heute+'T12:00Z').getUTCDay(),std=+p.hour+p.minute/60;
const st=$('.status');if(st){const[a,b]=ZEIT[wt];if(std>=a&&std<b){st.classList.add('auf');st.textContent=`Jetzt geöffnet, heute bis ${b} Uhr`}else if(std<a)st.textContent=`Heute ab ${a} Uhr geöffnet`;else st.textContent=`Geschlossen, ${TAG[(wt+1)%7]} ab ${ZEIT[(wt+1)%7][0]} Uhr geöffnet`;$$('.zeiten tr').forEach(r=>r.dataset.d.split(',').includes(''+wt)&&r.classList.add('heute'))}

/* Reservierung: sechs Seiten, sechs Plaetze */
const form=$('.resform');
if(form){let n=2;const g=$('.seiten'),si=$('.sitze'),pol=[];
 for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180,P=(r,da)=>[Math.cos(a+da)*r,Math.sin(a+da)*r].map(v=>v.toFixed(1)).join(),d=Math.PI/6;
  const e=document.createElementNS('http://www.w3.org/2000/svg','polygon');e.setAttribute('points',[P(80,-d),P(112,-d),P(112,d),P(80,d)].join(' '));g.append(e);pol.push(e);e._a=a;
  const l=document.createElement('label'),R=83.5/240*100;l.style.left=50+Math.cos(a)*R+'%';l.style.top=50+Math.sin(a)*R+'%';l.innerHTML=`<input type="radio" name="personen" value="${i+1}" aria-label="${i+1} ${i?'Personen':'Person'}"${i===1?' checked':''}>${i+1}`;si.append(l)}
 const setz=()=>{pol.forEach((e,i)=>{e.classList.toggle('an',i<n);const k=i<n?0:4;e.style.transform=`translate(${Math.cos(e._a)*k}px,${Math.sin(e._a)*k}px)`});$$('label',si).forEach((l,i)=>l.classList.toggle('an',i<n));$('.anz b').textContent=n;$('.anz span').textContent=n>1?'Personen':'Person'};
 si.onchange=e=>{n=+e.target.value;setz()};setz();
 const tag=form.tag,zeit=form.zeit,slots=()=>{const[a,b]=ZEIT[new Date((tag.value||heute)+'T12:00Z').getUTCDay()];const o=[];for(let t=a;t<=b-1.5;t+=.5)if(tag.value!==heute||t>std+.5)o.push(`${Math.floor(t)}:${t%1?'30':'00'}`);zeit.innerHTML=o.length?o.map(x=>`<option${x==='19:00'?' selected':''}>${x}</option>`).join(''):'<option value="">Heute keine Zeit mehr</option>'};
 tag.min=heute;tag.value=heute;slots();tag.onchange=slots;
 form.onsubmit=e=>{e.preventDefault();const m=$('.melde');if(!tag.value||tag.value<heute){m.textContent='Bitte wählen Sie einen Tag ab heute.';tag.focus();return}if(!zeit.value){m.textContent='Für heute ist es zu spät. Bitte wählen Sie einen anderen Tag.';tag.focus();return}if(!form.elements.name.value.trim()){m.textContent='Bitte tragen Sie Ihren Namen ein.';form.elements.name.focus();return}m.textContent='';
  const d=new Date(tag.value+'T12:00Z').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
  const text=`Guten Tag,\n\nich möchte gern einen Tisch reservieren:\n${d}, ${zeit.value} Uhr\n${n} ${n>1?'Personen':'Person'}\nName: ${form.elements.name.value}\n${form.elements.tel.value?'Telefon: '+form.elements.tel.value+'\n':''}\nViele Grüße`;
  location.href=`mailto:info@restaurant-kogan.de?subject=${encodeURIComponent('Tischanfrage '+d)}&body=${encodeURIComponent(text)}`}}

/* Handyleiste: erst nach dem Start, nicht ueber dem Formular */
const leiste=$('.leiste'),res=$('#reservieren');
const leisteAuf=()=>{if(!leiste)return;const r=res?res.getBoundingClientRect():{top:1e9,bottom:1e9};leiste.classList.toggle('da',scrollY>innerHeight*.6&&!(r.top<innerHeight*.8&&r.bottom>innerHeight*.25))};
addEventListener('scroll',leisteAuf,{passive:true});leisteAuf();

/* ---------- Die Faltung ---------- */
const bu=$('.buehne');if(!bu||!window.KoganFaltung||(ruhig&&still===null))return;
const cv=$('.tuch'),sec=$('.faltung'),bl=$$('.blatt'),mob=()=>innerWidth<=900;
document.fonts.load('800 100px Anybody').finally(()=>{
root.classList.add('live');
let F;try{F=KoganFaltung(cv,{small:mob(),still:still!==null})}catch(e){console.error(e)}
if(!F){root.classList.remove('live');return}
const H=[.863,0,0],B=[.80,.86,.89],D=[.36,.05,.10];
/* Pose je Kapitel: Kippung, Drehung, Groesse, x/y in NDC, Farbe des Schattens */
const pose=()=>{const m=mob();return[
 {f:0,tilt:.92,spin:-.16,roll:.10,s:m?.72:1.2,x:m?.02:.46,y:m?.0:-.26,ink:1,wave:1,sh:H,sw:1.55,shh:.8,shy:-.62,sa:.75},
 {f:1,tilt:.30,spin:.2,roll:0,s:m?.76:1.08,x:0,y:m?.04:-.17,ink:0,wave:0,sh:B,sw:1.5,shh:.46,shy:-.74,sa:.55},
 {f:2,tilt:.80,spin:.42,roll:0,s:m?.56:1.0,x:m?0:.03,y:m?.05:-.22,ink:0,wave:0,sh:H,sw:1.95,shh:1.1,shy:-.30,sa:.75},
 {f:3,tilt:.20,spin:0,roll:0,s:m?.70:.80,x:0,y:m?.03:-.14,ink:0,wave:0,sh:D,sw:1.1,shh:.3,shy:-1.24,sa:.9},
 {f:4,tilt:Math.PI/2,spin:0,roll:0,s:m?.59:1.12,x:m?-.05:.47,y:m?.0:-.06,ink:1,wave:0,sh:H,sw:1.75,shh:1.75,shy:-.10,sa:.55}]};
let PO=pose(),letzt=0,cur=0,ziel=0,drag=0,vel=0,down=false,lx=0,run=false,t0=performance.now(),W,Ht;
/* Hochformat: Form genau in die freie Flaeche zwischen Ueberschrift und Text setzen */
const GR=[[1.2,1.24,0],[1.12,.86,0],[1.72,.86,0],[.92,1.32,0],[1.36,1.46,.10]];/* halbe Breite, halbe Hoehe, Versatz */
const passe=()=>{const o=bu.getBoundingClientRect().top,px=.537*Ht/2;PO.forEach((q,i)=>{const b=bl[i],oben=(b.querySelector('.ka')||b.querySelector('h1,h2')).getBoundingClientRect().bottom-o+10,unten=b.querySelector('.text').getBoundingClientRect().top-o-12,h=Math.max(90,unten-oben),g=GR[i];
 q.s=Math.min((W/2-8)/(g[0]*px),h/2/(g[1]*px),1.3);q.y=1-2*((oben+unten)/2)/Ht-g[2]*q.s*.537})};
const mass=()=>{W=bu.clientWidth;Ht=bu.clientHeight;F.size();PO=pose();if(mob())passe()};
const zustand=(s,t)=>{const i=Math.min(3,Math.floor(s)),fr=s-i,m=c01((fr-.26)/.62),A=PO[i],Z=PO[i+1],w=m,e=ease(m),X=k=>mix(A[k],Z[k],e);
 const osc=(1-(i===3?e:0))*(i===0?mix(.10,.45,e):.45);
 return{a:A.f,b:Z.f,w,t,tilt:X('tilt')+Math.sin(m*Math.PI)*.25,spin:X('spin')+Math.sin(t*.32)*osc+drag*(i===3?1-e:1)+Math.sin(m*Math.PI)*.5,roll:X('roll'),scale:X('s')*(1-.10*Math.sin(m*Math.PI)),x:X('x'),y:X('y'),
  ink:A.ink?1-c01(m*3.2):Z.ink?c01((m-.68)/.3):0,wave:A.wave*(1-e)+Z.wave*e,shade:A.sh.map((v,k)=>mix(v,Z.sh[k],e)),shadow:X('sa'),shW:X('sw'),shH:X('shh'),shY:X('shy'),
  yolk:i===1?ease((m-.72)/.28):i===2?1-ease(m/.25):0,cut:i===3?ease((fr-.86)/.14):0,flat:i===3?e*.8:0}};
const maske=s=>{bl.forEach((b,i)=>{if(!i)return;const m=c01((s-(i-1)-.30)/.52);if(m<=0){b.style.visibility='hidden';return}b.style.visibility='visible';if(m>=1){b.style.clipPath='none';return}
  const z=PO[i-1],n=PO[i],e=ease(m),cx=(mix(z.x,n.x,e)+1)/2*W,cy=(1-mix(z.y,n.y,e))/2*Ht,R=Math.pow(m,1.8)*Math.hypot(W,Ht)*1.12,a0=Math.PI/2+(1-m)*.9;
  b.style.clipPath='polygon('+[0,1,2,3,4,5].map(k=>`${(cx+Math.cos(a0+k*Math.PI/3)*R).toFixed(1)}px ${(cy-Math.sin(a0+k*Math.PI/3)*R).toFixed(1)}px`).join()+')'})};
const lese=()=>{const r=sec.getBoundingClientRect(),k=kopf.offsetHeight;ziel=c01((k-r.top)/(r.height-Ht))*4.12;ziel=Math.min(4,ziel)};
mass();
if(still!==null){/* Standbilder fuer ruhige Fassung und Unterseiten */
 window.__still=async(o)=>{await F.ready;const z=Object.assign(zustand(o.s||0,o.t||1.2),o.z||{});F.draw(z);return cv.toDataURL('image/png')};root.classList.add('standbild-modus');return}
const bild=now=>{if(!run)return;const t=(now-t0)/1000;const dt=Math.min(.1,(now-letzt)/1000);letzt=now;cur+=(ziel-cur)*(1-Math.exp(-dt*8.5));if(Math.abs(ziel-cur)<.0004)cur=ziel;if(!down){drag+=vel;vel*=.94;drag*=.992}maske(cur);F.draw(zustand(cur,t));requestAnimationFrame(bild)};
const an=v=>{if(v&&!run){run=true;requestAnimationFrame(bild)}else if(!v)run=false};
F.ready.then(()=>{lese();cur=ziel;let sicht=true;new IntersectionObserver(e=>{sicht=e[0].isIntersecting;an(sicht&&!document.hidden)}).observe(bu);document.addEventListener('visibilitychange',()=>an(sicht&&!document.hidden));root.classList.add('bereit')});
addEventListener('scroll',lese,{passive:true});addEventListener('resize',()=>{mass();lese()});
bu.addEventListener('pointerdown',e=>{if(e.target.closest('a,.text'))return;down=true;lx=e.clientX;bu.setPointerCapture(e.pointerId)});bu.addEventListener('pointermove',e=>{if(!down)return;const d=(e.clientX-lx)*.008;lx=e.clientX;drag+=d;vel=d});['pointerup','pointercancel'].forEach(n=>bu.addEventListener(n,()=>down=false));
/* Tastatur: verdeckte Knoepfe holen ihr Blatt nach vorn */
bl.forEach((b,i)=>b.addEventListener('focusin',()=>{if(Math.abs(cur-i)>.4){const r=sec.getBoundingClientRect();scrollTo(0,scrollY+r.top-kopf.offsetHeight+(i/4.12)*(r.height-Ht))}}));
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;root.classList.remove('live');bl.forEach(b=>b.removeAttribute('style'))});
});
})();
