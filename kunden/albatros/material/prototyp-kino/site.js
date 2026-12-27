(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const k=$('.kopf'),m=$('.menueknopf'),d=$('.daumen');let y0=scrollY;
if(location.protocol==='file:')$$('a[href$="/"]').forEach(a=>a.setAttribute('href',a.getAttribute('href')+'index.html'));
const zu=()=>{k.classList.remove('offen');m.setAttribute('aria-expanded','false');m.textContent='Menü'};
m.onclick=()=>{const o=k.classList.toggle('offen');m.setAttribute('aria-expanded',o);m.textContent=o?'Schließen':'Menü'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&k.classList.contains('offen')){zu();m.focus()}});addEventListener('pagehide',zu);
const film=$('.film'),roll=()=>{const y=scrollY,ende=film?(document.documentElement.classList.contains('js')?film.offsetHeight-innerHeight*.6:60):innerHeight*.5;k.classList.toggle('fest',y>ende);k.classList.toggle('hoch',y>y0&&y>ende);d&&d.classList.toggle('da',y>ende);y0=y};
addEventListener('scroll',roll,{passive:true});roll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('auf');io.unobserve(e.target)}}),{threshold:.25});$$('.fluegel').forEach(e=>io.observe(e));
// Öffnungszeiten: Mi–So 12–20 Uhr, Europe/Berlin
const jetzt=()=>{const q=new URLSearchParams(location.search).get('zeit');const s=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));if(q){const[a,b]=q.split('-');s.weekday=a;[s.hour,s.minute]=b.split(':')}return{t:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(s.weekday),h:+s.hour+s.minute/60}};
const TAG=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
function status(){const{t,h}=jetzt(),auf=t>1&&h>=12&&h<20;$$('.status').forEach(e=>{let s;if(auf)s=h<19.5?'Jetzt geöffnet, warme Küche bis 19:30 Uhr':'Jetzt geöffnet bis 20 Uhr, die Küche ist schon zu';else if(t>1&&h<12)s='Heute ab 12 Uhr geöffnet';else{const n=t===6||t<2?2:t+1;s='Gerade geschlossen, wieder da '+(n===(t+1)%7?'morgen':'am '+TAG[n])+' ab 12 Uhr'}e.lastChild.textContent=s;e.classList.toggle('offen',auf)});
 $$('.woche li').forEach((l,i)=>{l.classList.toggle('heute',i===t);const b=$('.bahn',l);$('u',l)?.remove();if(i===t&&h>=10&&h<=22&&b){const u=document.createElement('u');u.style.left=(h-10)/12*100+'%';b.append(u)}})}
status();setInterval(status,60000);
// Feier-Satz und 100 Plätze an der Schwinge
const f=$('.feierform');if(f){const pfad=$('.plaetze path'),svg=pfad.ownerSVGElement,L=pfad.getTotalLength(),n=100,pl=[];
 for(let i=0;i<n;i++){const a=pfad.getPointAtLength((i+.5)/n*L),b=pfad.getPointAtLength(((i+.5)/n*L+1)%L),l=Math.hypot(b.x-a.x,b.y-a.y)||1,c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',a.x+(b.y-a.y)/l*13);c.setAttribute('cy',a.y-(b.x-a.x)/l*13);c.setAttribute('r',6.2);svg.append(c);pl.push([Math.abs(a.x),c])}
 pl.sort((a,b)=>a[0]-b[0]);const z=f.elements.gaeste,r=$('.regler'),aus=$('.anzahl');
 const zeig=v=>{v=Math.max(0,Math.round(+v||0));pl.forEach((p,i)=>p[1].classList.toggle('an',i<v));aus.textContent=v>100?`${v} Gäste sind mehr als drinnen oder draußen allein Platz haben. Ruft am besten kurz an.`:v===1?'1 von 100 Plätzen ist vergeben. Bringt noch jemanden mit.':`${v} von 100 Plätzen auf der Schwinge.`};
 z.oninput=()=>{r.value=z.value;zeig(z.value)};r.oninput=()=>{z.value=r.value;zeig(r.value)};zeig(z.value);
 const dt=f.elements.datum;dt.min=new Date().toISOString().slice(0,10);
 f.onsubmit=e=>{e.preventDefault();const g=f.elements,me=$('.meldung');if(!g.name.value.trim()||!g.kontakt.value.trim()){me.textContent='Bitte tragt noch Euren Namen und eine Telefonnummer oder Mailadresse ein.';(g.name.value.trim()?g.kontakt:g.name).focus();return}
  const da=dt.value?dt.value.split('-').reverse().join('.'):'noch offen';location.href='mailto:albatros@golf-warnemuende.de?subject='+encodeURIComponent(`Anfrage: ${g.anlass.value}, ${z.value} Gäste`)+'&body='+encodeURIComponent(`Hallo liebes Albatros-Team,\n\nAnlass: ${g.anlass.value}\nDatum: ${da}\nGäste: ${z.value}\nOrt: ${g.ort.value}\nName: ${g.name.value}\nErreichbar unter: ${g.kontakt.value}\n\nViele Grüße`);me.textContent='Euer Mailprogramm öffnet sich mit der fertigen Anfrage. Klappt das nicht, ruft uns an: 0381 70079949.'}}
})();
