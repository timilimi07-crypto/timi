/* Öffnungszeiten (Europe/Berlin) und Tischanfrage */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const K=Object.assign({anfrage:'demo',mail:'info@restaurant-kogan.de',letzteAnfrageVorSchluss:90,vorlaufHeute:30},window.KOGAN_KONFIG);
const ZEIT={1:[17,22],2:[17,22],3:[17,22],4:[17,22],5:[17,24],6:[14,24],0:[14,22]},TAG=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],D=864e5;
// Berliner Kalendertag als UTC-Mitternacht, dadurch keine Sommerzeit-Sprünge
function berlin(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:Date.UTC(+p.year,p.month-1,+p.day),min:p.hour*60+ +p.minute};}
function ostern(j){const a=j%19,b=j/100|0,c=j%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return Date.UTC(j,(n/31|0)-1,n%31+1);}
// Gesetzliche Feiertage in Mecklenburg-Vorpommern, Oster- und Pfingstsonntag sowie 24.12. bis 1.1.
function feiertag(t){const x=new Date(t),m=x.getUTCMonth()+1,k=x.getUTCDate(),mk=m*100+k;if(mk>=1224||mk===101||[308,501,1003,1031].includes(mk))return true;return[-2,0,1,39,49,50].includes(Math.round((t-ostern(x.getUTCFullYear()))/D));}
const wt=t=>new Date(t).getUTCDay();
const hinweis=t=>{const x=new Date(t),mk=(x.getUTCMonth()+1)*100+x.getUTCDate();return mk>=1224||mk===101?'Rund um die Feiertage rufen Sie bitte vorher an.':'An Feiertagen rufen Sie bitte vorher an.';};
// ---------- Live-Status
const st=$('.status');
function status(){const{d,min}=berlin(),[a,z]=ZEIT[wt(d)],m=d+D;let auf=false,t;
  if(feiertag(d))t=hinweis(d);
  else if(min>=a*60&&min<z*60){auf=true;t=`Jetzt geöffnet, heute bis ${z} Uhr`;}
  else if(min<a*60)t=`Heute ab ${a} Uhr geöffnet`;
  else t=feiertag(m)?'Jetzt geschlossen. '+hinweis(m):`Jetzt geschlossen, morgen ab ${ZEIT[wt(m)][0]} Uhr geöffnet`;
  st.hidden=false;st.classList.toggle('auf',auf);const s=$('span',st);if(s.textContent!==t)s.textContent=t;
  $('.ft-hinweis').hidden=/Feiertag/.test(t); // steht dann schon im Status
  $$('tr[data-t]').forEach(r=>r.classList.toggle('heute',!feiertag(d)&&r.dataset.t.split(',').includes(String(wt(d)))));}
if(st)status();
// ---------- Anfrage
const fo=$('.anfrage');
if(fo){
  const demo=K.anfrage!=='mailto',tage=$('.tage',fo),zeiten=$('.zeiten',fo),satz=$('.satz',fo),fehler=$('.fehler',fo),fertig=$('.fertig',fo),th=$('.tag-hinweis',fo),sitze=$$('.sitz,.gedeck');
  fo.hidden=false;$('.ohne-js').hidden=true;$('.senden',fo).textContent=demo?'Anfrage ansehen':'Anfrage per E-Mail';
  $('.mail-hinweis',fo).textContent=demo?'Dies ist ein Entwurf: Es wird nichts gesendet. Der Knopf zeigt Ihnen nur, wie die fertige Anfrage aussieht.':'Der Knopf öffnet Ihr E-Mail-Programm mit einem fertigen Text. Ihr Tisch ist erst reserviert, wenn wir Ihnen zusagen.';
  $('.demo-marke',fo).textContent=demo?'Demo: Diese Nachricht wurde nicht gesendet.':'';
  $('.an-wen span',fo).textContent=K.mail;
  const lies=n=>{const e=$(`input[name=${n}]:checked`,fo);return e?e.value:null;};
  const uhr=m=>(m/60|0)+':'+String(m%60).padStart(2,'0');
  // Nur Zeiten, die noch kommen. Leer heißt: Der Tag wird nicht angeboten.
  function slots(t){const b=berlin(),[a,z]=ZEIT[wt(t)],r=[];if(t<b.d)return r;for(let q=a*60;q<=z*60-K.letzteAnfrageVorSchluss;q+=30)if(t>b.d||q>=b.min+K.vorlaufHeute)r.push(uhr(q));return r;}
  const knopf=(name,wert,text,an)=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name=name;i.value=wert;i.checked=an;s.innerHTML=text;l.append(i,s);return l;};
  const datum=t=>{const x=new Date(t);return x.getUTCDate()+'.'+(x.getUTCMonth()+1)+'.';};
  let stand='',wunsch='19:00',heuteZu=false,vorbei=false;
  function tageBauen(){const b=berlin(),alt=+lies('tag'),erst=!tage.firstChild,liste=[];for(let i=0;i<8&&liste.length<7;i++){const t=b.d+i*D;if(slots(t).length)liste.push([t,i]);}
    heuteZu=liste[0][1]!==0;const wahl=liste.some(x=>x[0]===alt)?alt:erst?liste[0][0]:null; // weggefallener Tag: nichts still umstellen
    setzen(tage,...liste.map(([t,i])=>knopf('tag',t,`${i===0?'Heute':i===1?'Morgen':TAG[wt(t)].slice(0,2)}<br>${datum(t)}`,t===wahl)));}
  // Nur austauschen, wenn sich die Auswahl ändert, sonst ginge der Tastaturfokus verloren
  function setzen(feld,...neu){const k=e=>[...e].map(l=>l.firstChild.value+l.textContent).join();if(k(feld.children)===k(neu)){$$('input',feld).forEach((x,i)=>x.checked=neu[i].firstChild.checked);return;}
    const a=document.activeElement,drin=feld.contains(a),w=drin&&a.value;feld.replaceChildren(...neu);if(drin)($$('input',feld).find(x=>x.value===w)||$('input',feld)||$('input',tage)).focus({preventScroll:true});}
  function zeitenBauen(erst){const t=+lies('tag'),r=t?slots(t):[],w=r.includes(wunsch)?wunsch:erst?r[0]:null;setzen(zeiten,...r.map(q=>knopf('zeit',q,q,q===w)));}
  function daten(){const t=+lies('tag'),z=lies('zeit'),p=lies('personen');if(!t||!z||!slots(t).includes(z))return null;return{wer:p==='1'?'eine Person':p==='7'?'mehr als sechs Personen':p+' Personen',wann:`${TAG[wt(t)]}, ${datum(t)}, um ${z} Uhr`};}
  function text(){const x=daten(),n=+lies('personen'),t=+lies('tag');satz.textContent=x?`Ein Tisch für ${x.wer} am ${x.wann}.`:'Rufen Sie uns an oder schreiben Sie uns.';
    fehler.textContent=x?'':(vorbei?'Die gewählte Uhrzeit ist inzwischen vorbei. ':'')+(t?'Bitte wählen Sie eine Uhrzeit.':'Bitte wählen Sie einen Tag.');$('.zusatz',fo).hidden=n<7;
    th.textContent=t&&feiertag(t)?(t===berlin().d?'':hinweis(t)):heuteZu?'Für heute können Sie hier nichts mehr anfragen. Rufen Sie uns bitte an oder wählen Sie einen anderen Tag.':'';
    sitze.forEach((s,i)=>s.classList.toggle('an',i%6<n));const ti=$('.tisch');ti&&ti.classList.toggle('viele',n>6);
    if(!fertig.hidden)nachricht(x);}
  function nachricht(x){if(!x){fertig.hidden=true;return;}$('.betreff span',fo).textContent='Tischanfrage: '+x.wann;
    $('textarea',fo).value=`Guten Tag,\n\nich möchte einen Tisch für ${x.wer} am ${x.wann} anfragen.\n\nName:\nTelefon:\nWünsche:\n\nViele Grüße`;$('.kopiert',fo).textContent='';}
  // Liste nachführen. Ist die gewählte Zeit abgelaufen, bleibt die Auswahl leer, bis der Gast selbst neu wählt.
  function frisch(){const b=berlin(),s=b.d+'/'+b.min;if(s===stand)return;const anfang=!stand,t=+lies('tag'),z=lies('zeit');stand=s;
    if(!anfang&&t&&z&&!slots(t).includes(z)){vorbei=true;wunsch=null;}else if(z)wunsch=z;
    tageBauen();zeitenBauen(anfang);text();}
  fo.addEventListener('change',e=>{if(e.target.name==='zeit'){wunsch=e.target.value;vorbei=false;}if(e.target.name==='tag')zeitenBauen(false);text();});
  fo.addEventListener('submit',e=>{e.preventDefault();stand+='!';frisch();const x=daten();
    if(!x){fertig.hidden=true;$(lies('tag')?'input[name=zeit]':'input[name=tag]',fo).focus({preventScroll:true});fehler.scrollIntoView({block:'center'});return;}
    nachricht(x);
    if(!demo){location.href='mailto:'+K.mail+'?subject='+encodeURIComponent('Tischanfrage: '+x.wann)+'&body='+encodeURIComponent($('textarea',fo).value.replace(/\n/g,'\r\n'));$('.demo-marke',fo).textContent='Es hat sich nichts geöffnet? Schreiben Sie an info@restaurant-kogan.de oder rufen Sie an: 0163 255 24 96.';}
    fertig.hidden=false;const h=$('h3',fertig);h.focus({preventScroll:true});fertig.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
  $('.kopie',fo).addEventListener('click',async()=>{const ta=$('textarea',fo),t='An: '+K.mail+'\n'+$('.betreff',fo).textContent+'\n\n'+ta.value;let ok=false;
    try{await navigator.clipboard.writeText(t);ok=true;}catch(e){ta.focus();ta.select();try{ok=document.execCommand('copy');}catch(_){}}
    $('.kopiert',fo).textContent=ok?'Kopiert':'Bitte markieren und von Hand kopieren.';});
  frisch();setInterval(()=>{if(!document.hidden){status();frisch();}},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){status();frisch();}});
}
})();
