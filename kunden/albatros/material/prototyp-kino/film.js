/* SIGNATURE „Unter den Flügeln wird es Abend“
   Drei gerenderte Tageszeiten desselben Ortes; ein Albatros-Umriss (Distanzfeld) entscheidet je Pixel, welche Zeit gilt. */
(()=>{
const film=document.querySelector('.film');if(!film||!document.documentElement.classList.contains('js'))return;
const st=film.querySelector('.buehne'),cv=document.getElementById('licht'),sz=[...film.querySelectorAll('.szene')],akte=[...film.querySelectorAll('.akte button')],hin=film.querySelector('.hinweis'),let_=[...film.querySelectorAll('h1 span')];
const TISCH=/*TISCH*/{"d": {"cx": 0.78591, "cy": 0.75214, "half": 0.18686, "rot": 0.15708}, "m": {"cx": 0.5, "cy": 0.72347, "half": 0.44198, "rot": 0.10472}};
const ruhe=()=>{document.documentElement.classList.remove('js')};
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return ruhe();
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D N,G,F,D,S;uniform vec2 V,I,P;uniform float T,Z;uniform vec4 A,B;uniform vec4 K;uniform vec2 C,L;
/* A,B: x,y,halbe Spannweite,Drehung (Einheit Bildbreite) · K: Weite A, Weichheit A, Weite B, Weichheit B · C: Schräglage */
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float wing(vec2 q,vec4 w,float bank){vec2 p=q-w.xy;float c=cos(w.w),s=sin(w.w);p=mat2(c,-s,s,c)*p;p/=w.z;p.x/=bank;
 vec2 t=vec2(p.x/2.6+.5,p.y/1.3+.5);p.x=abs(p.x);float far=min(sg(p,vec2(0.,.1),vec2(.42,.11)),sg(p,vec2(.42,.11),vec2(1.,-.05)))-.045;
 if(t.x<.01||t.y<.01||t.x>.99||t.y>.99)return far;float d=texture2D(S,vec2(t.x,t.y)).r*.31-.06;return mix(d,far,smoothstep(.17,.235,d));}
float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
vec3 lamp(vec3 c,vec2 u){float l=smoothstep(.74,1.,c.r)*smoothstep(.0,.16,c.r-c.b+.04);return c*(1.+l*.13*sin(T*2.6+sin(u.x*61.)*4.+sin(u.y*47.)*4.));}
void main(){vec2 q=v-.5;q.y=-q.y;float av=V.x/V.y,ai=I.x/I.y;vec2 s=av>ai?vec2(1.,ai/av):vec2(av/ai,1.);
 vec2 u=q*s/Z+vec2(.5+(I.x>I.y?(1.-s.x)*.42:0.),.5);float z=texture2D(D,vec2(u.x,1.-u.y)).r;u+=P*(z-.12);
 vec2 m=vec2(u.x,u.y/ai);m.y=u.y*I.y/I.x;vec2 uu=vec2(u.x,1.-u.y);
 float a=wing(vec2(m.x,-m.y),vec4(A.x,-A.y,A.z,A.w),C.x)-K.x;float b=wing(vec2(m.x,-m.y),vec4(B.x,-B.y,B.z,B.w),C.y)-K.z;
 float ma=1.-smoothstep(-K.y,K.y,a),mb=1.-smoothstep(-K.w,K.w,b);
 vec3 c=texture2D(N,uu).rgb;vec3 g=lamp(texture2D(G,uu).rgb,u),f=lamp(texture2D(F,uu).rgb,u);
 float fr=smoothstep(0.,.35,K.x);c*=1.-.34*(1.-fr)*(1.-smoothstep(0.,.10,a));g*=mix(vec3(.50,.46,.56),vec3(1.),fr);c=mix(c,g,ma);c+=vec3(.55,.26,.06)*exp(-abs(a)/(K.y*1.5))*smoothstep(.02,.5,K.x)*(1.-mb)*.35;
 float nr=smoothstep(0.,.3,K.z);c*=1.-L.x*(1.-nr)*(.30+.35*(1.-smoothstep(0.,.12,b)));f*=mix(mix(vec3(.42,.42,.52),vec3(1.22,1.16,1.06),L.y),vec3(1.),nr);c=mix(c,f,mb);c+=vec3(.75,.42,.12)*exp(-abs(b)/(K.w*1.6))*smoothstep(.01,.2,K.z)*.28;
 c+=(h1(v*V+fract(T)*61.)-.5)*.022;gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return ruhe();
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),u={};'N G F D S V I P T Z A B K C L'.split(' ').forEach(n=>u[n]=U(n));
const tex=(i,img)=>{gl.activeTexture(gl.TEXTURE0+i);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);for(const[k,w]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,w);return t};
const datei=location.protocol==='file:'?new Promise((r,j)=>{const e=document.createElement('script');e.src='img/daten.js';e.onload=()=>r(window.BILDER);e.onerror=j;document.head.append(e)}):null; // nur bei Doppelklick auf die Datei
const lade=async s=>{if(datei)s=(await datei)[s];return new Promise((r,j)=>{const i=new Image;i.onload=()=>i.decode?i.decode().then(()=>r(i),()=>r(i)):r(i);i.onerror=j;i.src=s})};
const hoch=()=>innerWidth/innerHeight<.85;let fm=null,I=[16,9],alt=[],bereit=false;
async function satz(){const f=hoch()?'m':'d';if(f===fm)return;fm=f;const n=['mittag','abend','nacht','tiefe'].map(t=>`img/${t}-${f}.webp`);
 const b=await Promise.all([...n,'img/schwinge-sdf.png'].map(lade));if(f!==fm)return;alt.forEach(t=>gl.deleteTexture(t));alt=b.map((x,i)=>tex(i,x));I=[b[0].naturalWidth,b[0].naturalHeight];bereit=true;requestAnimationFrame(()=>st.classList.add('bereit'))}
function groesse(){const d=Math.min(devicePixelRatio||1,hoch()?1.5:1.6);const w=Math.round(st.clientWidth*d),h=Math.round(st.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}satz().catch(ruhe)}
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ph=(p,a,b)=>cl((p-a)/(b-a)),mi=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
let maus=null,vogel=null,vx=0,vy=0,rot=0,par=[0,0],pz=[0,0],sicht=true,letzte=0,akt=-1;
const zuBild=(cx,cy)=>{const r=st.getBoundingClientRect(),av=r.width/r.height,ai=I[0]/I[1],qx=(cx-r.left)/r.width-.5,qy=(cy-r.top)/r.height-.5;const sx=av>ai?1:av/ai;return[.5+(ai>1?(1-sx)*.42:0)+qx*sx,(.5+qy*(av>ai?ai/av:1))*I[1]/I[0]]};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY||maus)){clearTimeout(st._t);st._t=setTimeout(()=>maus=null,5000);maus=[e.clientX,e.clientY];pz=[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5]}},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>maus=null);
st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('a,button')){maus=[e.clientX,e.clientY];clearTimeout(st._t);st._t=setTimeout(()=>maus=null,2600)}},{passive:true});
const fort=()=>{const r=film.getBoundingClientRect();return cl(-r.top/(film.offsetHeight-st.offsetHeight))};
function texte(p){
 const auf=[[-1,.10,.17],[.335,.52,.585],[.80,2,3]];                      // Einblenden ab, Ausblenden von/bis
 let n=p<.26?0:p<.66?1:2;
 sz.forEach((s,i)=>{const[a,b,c]=auf[i],e=a<0?1:out(ph(p,a,a+.07)),x=ph(p,b,c),o=Math.min(e*1.4,1)*(1-x);s.classList.toggle('an',o>.01);const w=s.firstElementChild.classList.contains('wort')?s.firstElementChild:s.querySelector('.wort');w.style.opacity=o;if(i)[...w.children].slice(0,2).forEach((c,k)=>c.style.transform=`translate3d(0,${(1-e)*(40+k*26)-x*30}px,0)`);else let_.forEach((l,k)=>l.style.transform=`translate3d(${(k-3.5)*x*x*innerWidth*.05}px,0,0)`)});
 hin.style.opacity=p<.04?1:0;if(n!==akt){akt=n;akte.forEach((b,i)=>i===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}}
function bild(t){requestAnimationFrame(bild);if(!sicht)return;const dt=Math.min((t-letzte)/1000,.05);letzte=t;const p=fort();texte(p);if(!bereit)return;
 const T=t/1000,f=fm==='m',H=I[1]/I[0],ti=TISCH[fm];
 // Szene 1: der Schatten kreist oder folgt der Maus / dem Finger
 const k=T*.32,zx=f?.5+.24*Math.sin(k):.66+.20*Math.sin(k),zy=f?1.27+.24*Math.sin(k*2+.6):.33+.10*Math.sin(k*2+.6);
 let z=[zx,zy];if(maus&&p<.12)z=zuBild(...maus);if(!vogel)vogel=[...z];
 const ox=vogel[0],oy=vogel[1],g=1-Math.exp(-dt*(maus?2.6:1.6));vogel[0]+=(z[0]-ox)*g;vogel[1]+=(z[1]-oy)*g;
 vx+=((vogel[0]-ox)/(dt||.016)-vx)*.06;vy+=((vogel[1]-oy)/(dt||.016)-vy)*.06;const zr=cl(-vx*3.2,-.75,.75);rot+=(zr-rot)*(1-Math.exp(-dt*2.4));
 const g1=ph(p,.07,.36),e1=io(g1),gr=f?.43:.25;
 const A=[mi(vogel[0],.5,e1),mi(vogel[1],H*.5,e1),gr*(1+1.5*e1),mi(rot,-.12,e1)],kA=.014+(e1<.2?0:Math.pow((e1-.2)/.8,1.9))*(f?1.75:1.4);
 // Szene 3: ein zweiter Schatten landet auf der Terrasse und wird zur Tafel, dann breitet sich die Nacht aus
 const g2=out(ph(p,.54,.665)),B=[mi(ti.cx+(f?.25:.16),ti.cx,g2),mi(H*1.55,ti.cy*H,g2),ti.half*mi(1.75,1,g2),mi(-.42,ti.rot,g2)],e3=ph(p,.70,.86),kB=e3?Math.pow(e3,1.8)*(f?4:3):0;
 par[0]+=(pz[0]*.012-par[0])*.05;par[1]+=(pz[1]*.012+(p-.5)*(f?.03:.022)-par[1])*.08;
 gl.uniform1i(u.N,0);gl.uniform1i(u.G,1);gl.uniform1i(u.F,2);gl.uniform1i(u.D,3);gl.uniform1i(u.S,4);
 gl.uniform2f(u.V,cv.width,cv.height);gl.uniform2f(u.I,...I);gl.uniform2f(u.P,...par);gl.uniform1f(u.T,T%600);gl.uniform1f(u.Z,1.012+.03*ph(p,.7,1));
 gl.uniform4f(u.A,...A);gl.uniform4f(u.B,...B);gl.uniform4f(u.K,kA,.012+.12*e1,p<.535?-9:kB,.006+.05*(1-g2)*0+.16*e3);
 gl.uniform2f(u.L,ph(p,.54,.62),ph(p,.625,.68));gl.uniform2f(u.C,1-.045*(1-e1)*(.5+.5*Math.sin(T*.9))-Math.abs(rot)*.12*(1-e1),1);
 gl.drawArrays(gl.TRIANGLES,0,3)}
new IntersectionObserver(e=>sicht=e[0].isIntersecting).observe(film);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ruhe()});
addEventListener('resize',groesse,{passive:true});groesse();requestAnimationFrame(bild);
akte.forEach((b,i)=>b.onclick=()=>scrollTo({top:film.offsetTop+[0,.45,.93][i]*(film.offsetHeight-st.offsetHeight),behavior:'smooth'}));
if(let_[0].animate)let_.forEach((l,k)=>l.animate([{transform:`translateX(${(3.5-k)*.42}em)`,opacity:0},{transform:'none',opacity:1}],{duration:1500,easing:'cubic-bezier(.16,.8,.2,1)',fill:'backwards'}));
})();
