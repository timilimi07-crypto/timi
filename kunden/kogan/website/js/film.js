/* „Ein Licht“ – Papier-Diorama in WebGL2, ohne Bibliothek.
   Jede Papierschicht ist ein Distanzfeld. Die Kamera fliegt durch die Löcher im Papier immer auf dieselbe Lichtquelle zu. */
(function(){
'use strict';
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
// d = Tiefe in Ruhelage, ton = eigene Papierfarbe, zug = rückt Randmotive am Handy zur Mitte
const SZENEN=[
 {innen:'#FD0202',aussen:'#FD0202',licht:{rx:.001,ry:.001,d:2.4,weich:.01,satt:0,flamme:0,strahl:1.25},schichten:[{n:'logo',d:1,m:1.5333}]},
 {innen:'#FFDF9A',aussen:'#E8250F',licht:{rx:.15,ry:.15,d:2.5,weich:.012,satt:0,flamme:0,strahl:.95},schichten:[{n:'berg1',d:1,zug:.62},{n:'berg2',d:1.25},{n:'berg3',d:1.65},{n:'berg4',d:2.1}]},
 {innen:'#F0381A',aussen:'#8E0610',licht:{rx:.25,ry:.215,d:1.75,weich:.012,satt:1,flamme:0,strahl:.6},schichten:[{n:'aehren',d:1,zug:.84},{n:'brot1',d:1.3,ton:'#C9581A'},{n:'brot2',d:1.45,ton:'#F0A038'},{n:'brot3',d:1.6,ton:'#FFD27A'},{n:'teller',d:1.9,ton:'#B50B14'}]},
 {innen:'#FFB040',aussen:'#C2120E',licht:{rx:.3,ry:.34,d:2.2,weich:.34,satt:.75,flamme:0,strahl:.8},schichten:[{n:'rebe',d:1,zug:.62},{n:'krug1',d:1.25},{n:'krug2',d:1.45},{n:'krug3',d:1.65},{n:'krug4',d:1.9,ton:'#F2741A'}]},
 {innen:'#FFC163',aussen:'#D4200F',licht:{rx:.036,ry:.095,d:1.28,weich:.03,satt:0,flamme:1,strahl:.75},schichten:[{n:'stuehle',d:1,zug:.5},{n:'tafel',d:1.3},{n:'leuchter',d:1.5,ton:'#FFB648'},{n:'fenster',d:1.9,ton:'#8E0912'},{n:'hafen',d:2.35,ton:'#D8330F'}]}
];
const PITCH=3.4,NAH=9;
const ALLE=[];SZENEN.forEach((s,i)=>s.schichten.forEach(l=>ALLE.push({...l,z:i*PITCH+l.d+(i?.3:0),s:i,ton:l.ton?hex(l.ton):null})));
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const KOPF=`#version 300 es
precision highp float;precision highp sampler2DArray;
out vec4 o;
uniform sampler2DArray T;uniform vec2 uRes,uC;uniform float uU;
uniform vec4 uL[${NAH}];   // Ebene, uv-Skala, Deckkraft, Ruhetiefe-Maßstab
uniform vec4 uX[${NAH}];   // Versatz x/y, Zug, Abstand d
uniform vec4 uF[${NAH}];   // Papierfarbe + Dunst
uniform int uN;uniform float uKeil;
uniform vec3 uIn,uAus;uniform vec4 uLi; // rx, ry, weich, flamme
uniform float uLd,uZeit,uFl,uSatt;
float feld(int i,vec2 p){
  vec2 q=p*uL[i].y+uX[i].xy; 
  if(uL[i].x<.5&&uKeil>0.){ // das offene Viertel im Sechseck
    vec2 k=q/uKeil; float r=max(max(.03-k.x,.03-k.y),max(k.x-.60,(k.y-(.705-.578*k.x))*.866))*uKeil;
    vec2 u=q*1.5333; float v=(texture(T,vec3(u.x/4.+.5,.5-u.y/2.5,0.)).r-.5)*.24/1.5333;
    return min(v,r);
  }
  float m=uL[i].x<.5?1.5333:1.;
  q*=m; float s=q.x<0.?-1.:1.; q.x+=s*uX[i].z;
  float ux=q.x/4.+.5; ux=uL[i].x<.5?clamp(ux,.001,.999):1.-abs(mod(ux,2.)-1.); // Panorama spiegelt sich seitlich weiter
  vec2 u=vec2(clamp(ux,.0006,.9994),clamp(.5-q.y/2.5,.001,.999));
  return (texture(T,vec3(u,uL[i].x)).r-.5)*.24/m;
}
float lichtform(vec2 p){
  vec2 q=p; float f=uLi.w;
  if(f>.0){ q.x+=f*sin(uZeit*5.+p.y*16.)*.006*smoothstep(-.02,.12,p.y); q.x/=mix(1.,1.05-.85*smoothstep(-.06,.1,p.y),f); }
  float r=length(q/uLi.xy); return 1.-smoothstep(1.-uLi.z/uLi.x*.5,1.+uLi.z/uLi.x,r);
}
vec3 dunst(vec2 p){ float r=length(p*vec2(.8,1.)); return mix(uIn,uAus,vec3(smoothstep(.3,1.3,r),smoothstep(.08,1.05,r),smoothstep(.0,.62,r))); }
`;
const FS_MASKE=KOPF+`
void main(){ vec2 p=(gl_FragCoord.xy-uC)/uU; float px=1.5/uU;
  float r=length(p); float h=.55*exp(-r*r*3.)+.45*exp(-r*r*.7);
  bool li=false; float t=h;
  for(int i=0;i<uN;i++){ if(!li&&uX[i].w<uLd){ t=max(t,lichtform(p)*1.3); li=true; }
    float a=clamp(feld(i,p)/(px*uL[i].y)+.5,0.,1.)*uL[i].z*(1.-uF[i].w); t*=1.-a*.97; }
  if(!li) t=max(t,lichtform(p)*1.3);
  o=vec4(t*.7,0.,0.,1.); }`;
const FS_STRAHL=`#version 300 es
precision highp float;out vec4 o;uniform sampler2D M;uniform vec2 uRes,uC;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 u=gl_FragCoord.xy/uRes,c=uC/uRes; vec2 d=(u-c)*.86/26.; float s=0.,w=1.,g=0.; u-=d*h(gl_FragCoord.xy);
  for(int i=0;i<26;i++){ s+=texture(M,u).r*w; g+=w; w*=.965; u-=d; } o=vec4(s/g,0.,0.,1.); }`;
const FS_BILD=KOPF+`
uniform sampler2D S;uniform float uSt,uFlut;uniform vec4 uAb; // Abdunkeln: Richtung, Beginn, Stärke
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 lampe(vec3 col,vec2 p){ float a=lichtform(p); vec3 kern=mix(mix(vec3(1.,.74,.24),vec3(1.,.55,.05),uSatt),mix(vec3(1.,.95,.78),vec3(1.,.83,.32),uSatt),smoothstep(1.1,.1,length((p+vec2(.0,uLi.y*.15))/uLi.xy))); return mix(col,kern,a); }
void main(){
  vec2 p=(gl_FragCoord.xy-uC)/uU; float px=1./uU; float r=length(p);
  vec3 col=dunst(p); col=mix(col,vec3(1.,.9,.66),(1.-smoothstep(0.,.62,r))*.55*smoothstep(.01,.1,uLi.x)*(1.-uLi.w*.5));
  float deck=0.; bool li=false; float korn=n(gl_FragCoord.xy*.55)*.5+n(gl_FragCoord.xy*vec2(.11,.16))*.5;
  for(int i=0;i<uN;i++){
    if(!li&&uX[i].w<uLd){ col=lampe(col,p); li=true; }
    float v=feld(i,p),sk=uL[i].y,f=uF[i].w,al=uL[i].z;
    float a=clamp(v/(px*sk)+.5,0.,1.)*al;
    float schatten=exp(min(v,0.)*26.)*.46*al*(1.-f)*(1.-a);
    col*=1.-(1.-.5*uSatt)*schatten*(uL[i].x<.5?vec3(.25,.6,.6)*(1.-uKeil*.0):vec3(.38,.85,1.));                       // weicher Schatten auf die Schicht dahinter
    vec3 pap=uF[i].rgb*(.93+.14*korn);
    pap+=uF[i].rgb*exp(-r*2.2)*.75*uFl;     // Licht scheint durchs Papier
    float kante=(1.-smoothstep(0.,.0085*sk,v))*step(0.,v);
    vec2 g=vec2(dFdx(v),dFdy(v)); float zu=dot(normalize(g+1e-6),-normalize(p+1e-4));
    pap+=mix(uF[i].rgb,uIn,.45)*kante*(.32+.5*clamp(-zu,0.,1.))*exp(-r*.7); // Schnittkante fängt Licht
    pap=mix(pap,dunst(p),f);
    col=mix(col,pap,a); deck=mix(deck,1.-f,a);
  }
  if(!li) col=lampe(col,p);
  float s=texture(S,gl_FragCoord.xy/uRes).r;
  vec3 sf=mix(uIn,vec3(1.,.8,.5),.25*smoothstep(.01,.1,uLi.x));
  col+=sf*s*uSt*uFl*mix(.12,1.,deck)*(1.-.5*col.r);
  // Mehlstaub im Lichtkegel
  for(int k=0;k<2;k++){ float g=k==0?17.:29.; vec2 q=p*g/uU*uU*.42+vec2(uZeit*.11*(k==0?1.:-.7),uZeit*(.13+.05*float(k))); vec2 c=floor(q),f=fract(q)-.5; float z=h(c+float(k)*7.); vec2 off=(vec2(h(c+3.),h(c+9.))-.5)*.7; float d=length(f-off); col+=vec3(1.,.72,.42)*step(.72,z)*smoothstep(.055,.0,d)*s*1.5*(.5+.5*sin(uZeit*1.3+z*40.)); }
  vec2 u=gl_FragCoord.xy/uRes; float ab=dot(u,uAb.xy)+(uAb.x<0.?1.:0.)*0.; 
  float w=uAb.x>.5?1.-smoothstep(uAb.z*.25,uAb.z,u.x):1.-smoothstep(uAb.z*.55,uAb.z,u.y);
  col=mix(col,vec3(.115,.012,.036),w*uAb.w);
  col*=1.-.32*pow(length((u-.5)*vec2(1.,.9))*1.25,3.);
  col+=(h(gl_FragCoord.xy+fract(uZeit))-.5)*.016;
  if(uFlut>0.){ float w=uFlut*4.; col=mix(col,vec3(1.,.72,.3),1.-smoothstep(w-1.1,w,r)); col=mix(col,vec3(.980,.945,.933),1.-smoothstep(w-1.7,w-.5,r)); }
  o=vec4(col,1.); }`;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const mix3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const RAMPE=[[.0,hex('#1E0208')],[1,hex('#30040B')],[1.27,hex('#5E0710')],[1.6,hex('#960B12')],[2.1,hex('#CB1A10')],[2.6,hex('#EE4418')],[9,hex('#EE4418')]];
function rampe(d){for(let i=1;i<RAMPE.length;i++)if(d<=RAMPE[i][0]){const a=RAMPE[i-1],b=RAMPE[i];return mix3(a[1],b[1],(d-a[0])/(b[0]-a[0]));}return RAMPE[6][1];}

/* Film(canvas, basis, bilder) -> Promise auf {groesse, zeichne, lade, frei}
   Shader werden im Hintergrund übersetzt, damit das Scrollen am Handy nicht hakt.
   Papierschichten kommen je Bild einzeln (js/schichten/bild-N.js), damit das erste Bild nicht auf den Rest wartet. */
window.Film=async function(canvas,basis,bilder){
  const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:false});
  if(!gl)return null;
  const par=gl.getExtension('KHR_parallel_shader_compile'),pause=()=>new Promise(r=>setTimeout(r,16));
  const start=fs=>{const p=gl.createProgram(),hs=[];for(const[t,q]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,q);gl.compileShader(h);gl.attachShader(p,h);hs.push(h);}
    gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);return{p,hs};};
  const fertig=async({p,hs})=>{if(par)while(!gl.isContextLost()&&!gl.getProgramParameter(p,par.COMPLETION_STATUS_KHR))await pause();
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('Shader: '+hs.map(h=>gl.getShaderInfoLog(h)).join(' '));
    const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q.replace('[0]','')]=gl.getUniformLocation(p,q);}return{p,u};};
  const roh=[FS_MASKE,FS_STRAHL,FS_BILD].map(start);
  const namen=[];bilder.forEach(i=>SZENEN[i].schichten.forEach(l=>namen.push(l.n)));
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.R8,1024,640,namen.length);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);
  const da=new Set();
  const skript=i=>new Promise((ok,nein)=>{if((window.KOGAN_SCHICHTEN||[])[i])return ok();const e=document.createElement('script');e.src=basis+'js/schichten/bild-'+i+'.js';e.onload=ok;e.onerror=()=>nein(new Error('Schicht '+i));document.head.append(e);});
  const lade=i=>skript(i).then(()=>Promise.all(SZENEN[i].schichten.map(l=>{const im=new Image();im.src=window.KOGAN_SCHICHTEN[i][l.n];return im.decode().then(()=>{if(gl.isContextLost())return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,namen.indexOf(l.n),1024,640,1,gl.RED,gl.UNSIGNED_BYTE,im);da.add(l.n);});})));
  const erste=lade(bilder[0]);
  const P1=await fertig(roh[0]),P2=await fertig(roh[1]),P3=await fertig(roh[2]);await erste;
  const ziel=()=>{const t=gl.createTexture(),f=gl.createFramebuffer();return{t,f}};const A=ziel(),B=ziel();let W=0,H=0,w4=0,h4=0,dpr=1;
  function groesse(cssW,cssH,ratio){dpr=ratio;W=Math.round(cssW*ratio);H=Math.round(cssH*ratio);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
    w4=Math.ceil(W/3);h4=Math.ceil(H/3);for(const z of[A,B]){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,z.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w4,h4,0,gl.RED,gl.UNSIGNED_BYTE,null);
      for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
      gl.bindFramebuffer(gl.FRAMEBUFFER,z.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,z.t,0);}}
  // Kamera: kurz verweilen (mit leichtem Schub), dann durchs Papier
  function fahrt(t){const i=Math.floor(t),x=t-i,h=.46;const y=cl((x-h/2)/(1-h));const e=y*y*y*(y*(y*6-15)+10);return i+mix(e,x,.055);}
  /* o: t (0..4), rahmen(i) -> {x,y,u} in CSS-Pixeln, zeit, maus[x,y], flut 0..1, ab [x,y,beginn,stärke] */
  function zeichne(o){
    const t=cl(o.t,0,4),i=Math.min(3,Math.floor(t)),x=t-i,misch=t>=4?1:ss(.3,.72,x);
    const kam=(t>=4?4+(o.t-4)*.05:fahrt(t))*PITCH, a=SZENEN[i],b=SZENEN[i+1],ra=o.rahmen(i),rb=o.rahmen(i+1);
    const hoch=canvas.height/dpr;
    const cx=mix(ra.x,rb.x,misch)*dpr,cy=(hoch-mix(ra.y,rb.y,misch))*dpr,U=mix(ra.u,rb.u,misch)*dpr;
    const la=a.licht,lb=b.licht,li=k=>mix(la[k],lb[k],misch);
    const zeit=o.zeit||0,fl=1+.05*Math.sin(zeit*7.3)*Math.sin(zeit*3.1)+.03*Math.sin(zeit*13.7);
    const L=[],X=[],F=[];let n=0;const mx=(o.maus||[0,0]);
    for(const l of ALLE.slice().sort((p,q)=>q.z-p.z)){const d=l.z-kam;if(d<.1||d>3.7||n>=NAH||!da.has(l.n))continue;
      const nah=ss(.1,.23,d),fern=ss(2.45,3.65,d);let col=rampe(d);if(l.ton)col=mix3(rampe(Math.min(d,.9)),l.ton,ss(.35,1.05,d));
      const k=l.s===0?ss(.16,.7,t):0;
      L.push(namen.indexOf(l.n),d/l.d,nah,1);X.push(mx[0]*(d-1.5)*.05+k*.27,mx[1]*(d-1.5)*.04+k*.29,(o.hochkant?(l.zug||0):0),d);F.push(col[0],col[1],col[2],fern);n++;}
    if(!n){L.push(0,1,0,1);X.push(0,0,0,9);F.push(0,0,0,1);}
    const setze=(q,w,h,s)=>{gl.useProgram(q.p);const u=q.u;gl.uniform1i(u.T,0);gl.uniform2f(u.uRes,w,h);gl.uniform2f(u.uC,cx*s,cy*s);gl.uniform1f(u.uU,U*s);gl.uniform4fv(u.uL,L);gl.uniform4fv(u.uX,X);gl.uniform4fv(u.uF,F);gl.uniform1i(u.uN,n);
      gl.uniform1f(u.uKeil,ss(.04,.42,t));gl.uniform3fv(u.uIn,mix3(hex(a.innen),hex(b.innen),misch));gl.uniform3fv(u.uAus,mix3(hex(a.aussen),hex(b.aussen),misch));
      gl.uniform4f(u.uLi,li('rx'),li('ry'),li('weich'),li('flamme'));gl.uniform1f(u.uLd,li('d')+(t>.5?.3:0));gl.uniform1f(u.uSatt,li('satt'));gl.uniform1f(u.uZeit,zeit);gl.uniform1f(u.uFl,fl);};
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,A.f);gl.viewport(0,0,w4,h4);setze(P1,w4,h4,w4/W);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindTexture(gl.TEXTURE_2D,A.t);gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.useProgram(P2.p);gl.uniform1i(P2.u.M,1);gl.uniform2f(P2.u.uRes,w4,h4);gl.uniform2f(P2.u.uC,cx*w4/W,cy*w4/W);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindTexture(gl.TEXTURE_2D,B.t);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);setze(P3,W,H,1);gl.uniform1i(P3.u.S,1);gl.uniform1f(P3.u.uSt,li('strahl'));gl.uniform1f(P3.u.uFlut,o.flut||0);
    const ab=o.ab||[1,0,.5,0];gl.uniform4f(P3.u.uAb,ab[0],ab[1],ab[2],ab[3]);gl.drawArrays(gl.TRIANGLES,0,3);
  }
  return{groesse,zeichne,lade,gl};
};
})();
