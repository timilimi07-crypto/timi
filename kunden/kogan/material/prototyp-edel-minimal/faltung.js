/* Die Faltung: ein einziges sechseckiges Tuch, das per Scroll seine Form wechselt.
   Reines WebGL2, keine Bibliothek. Formen: 0 Tuch, 1 Chinkali, 2 Adjaruli, 3 Qvevri, 4 Tuch frontal. */
(function(){
const VS=`#version 300 es
precision highp float;
layout(location=0) in vec2 a;            // u (0 Mitte .. 1 Rand), Winkel
uniform mat4 uM,uVP; uniform int uA,uB; uniform float uW,uT,uWave,uYolk,uDelay; uniform vec2 uOff; uniform vec3 uPiece;
out vec3 vN,vP; out vec2 vF; out float vAO,vU;
const float PI=3.14159265;
vec2 cr(vec2 a,vec2 b,vec2 c,vec2 d,float t){return .5*((2.*b)+(-a+c)*t+(2.*a-5.*b+4.*c-d)*t*t+(-a+3.*b-3.*c+d)*t*t*t);}
const vec2 C1[9]=vec2[9](vec2(0.,0.),vec2(.56,.0),vec2(.93,.12),vec2(1.06,.40),vec2(.93,.70),vec2(.58,.95),vec2(.215,1.12),vec2(.30,1.32),vec2(.0,1.44));
const vec2 C2[9]=vec2[9](vec2(0.,.20),vec2(.32,.19),vec2(.56,.17),vec2(.66,.22),vec2(.73,.42),vec2(.86,.52),vec2(1.0,.40),vec2(1.0,.14),vec2(.80,.0));
const vec2 C3[9]=vec2[9](vec2(0.,0.),vec2(.24,.26),vec2(.52,.68),vec2(.76,1.16),vec2(.84,1.62),vec2(.66,2.02),vec2(.37,2.22),vec2(.36,2.36),vec2(.47,2.43));
vec2 prof(int id,float u){
  float x=clamp(u,0.,1.)*8.; int i=int(min(floor(x),7.)); float t=x-float(i);
  int a0=max(i-1,0),b=i+1,c=min(i+2,8);
  if(id==1) return cr(C1[a0],C1[i],C1[b],C1[c],t);
  if(id==2) return cr(C2[a0],C2[i],C2[b],C2[c],t);
  return cr(C3[a0],C3[i],C3[b],C3[c],t);
}
float hexR(float th){float m=mod(th-PI/6.,PI/3.)-PI/6.;return .8660254/cos(m);}
vec3 shape(int id,float u,float th){
  if(id==0||id==4){
    float R=u*hexR(th)*1.28; vec2 q=vec2(cos(th),sin(th))*R;
    float y=uWave*(.075*sin(q.x*2.6+uT*.9)*cos(q.y*1.9-uT*.6)+.05*sin(q.y*3.7+q.x*1.4+uT*1.1)*u-.16*u*u*u*u);
    return vec3(q.x,y,-q.y);
  }
  if(id==1){
    vec2 p=prof(1,u); float g=smoothstep(.22,.62,u);
    float tt=th+1.05*smoothstep(.3,1.,u);
    float pl=abs(sin(tt*9.)); float amp=g*(.17-.05*smoothstep(.72,.8,u));
    float r=p.x*(1.-amp+amp*1.5*pow(pl,.75));
    return vec3(cos(th)*r,p.y-.68,-sin(th)*r);
  }
  if(id==2){
    vec2 p=prof(2,u); float c=abs(cos(th)),s=abs(sin(th));
    float L=1./pow(pow(c/1.66,1.55)+pow(s/.98,1.55),1./1.55);
    float e=pow(c,14.); float rim=smoothstep(.45,.62,u);
    float br=.034*rim*sin(th*26.+u*7.)*(1.-e);
    float y=p.y+e*.26*smoothstep(.5,.85,u)*(1.-smoothstep(.85,1.,u))+br*.5;
    float r=p.x*L*(1.+br*.35);
    return vec3(cos(th)*r,y-.22,-sin(th)*r);
  }
  if(id==3){
    vec2 p=prof(3,u); float r=p.x*(1.+.006*sin(p.y*46.)*smoothstep(.1,.3,u));
    return vec3(cos(th)*r,p.y-1.22,-sin(th)*r);
  }
  // 5: Eigelb
  float r=.40*sin(u*PI*.5); return vec3(cos(th)*r,-.02+.27*cos(u*PI*.5),-sin(th)*r);
}
vec3 pos(float u,float th){
  if(uYolk>0.) return shape(5,u,th)*vec3(uYolk,uYolk,uYolk);
  // Rand faltet zuerst, Mitte folgt; unterwegs dreht das Tuch leicht ein
  float w=clamp(uW*(1.+uDelay)-(1.-u)*uDelay,0.,1.); w=w*w*(3.-2.*w);
  float k=sin(uW*PI)*u;
  vec3 p=mix(shape(uA,u,th),shape(uB,u,th),w);
  float ca=cos(k*.55),sa=sin(k*.55); p.xz=mat2(ca,sa,-sa,ca)*p.xz;
  float fold=k*.10*abs(sin(th*3.+uW*2.)); p.xz*=1.-fold; p.y+=fold*1.1;
  return p;
}
void main(){
  float u=max(a.x,.004),th=a.y; vec3 p=pos(a.x,th);
  float eu=.006,et=.008;
  vec3 du=pos(min(u+eu,1.),th)-pos(max(u-eu,.001),th), dt=pos(u,th+et)-pos(u,th-et);
  vec3 n=normalize(cross(dt,du)+vec3(0.,1e-7,0.)); if(uYolk>0.) n=normalize(vec3(p.x,p.y+.02,p.z));
  float fa=(uA==1?1.-uW:0.)+(uB==1?uW:0.);
  float tt=th+1.05*smoothstep(.3,1.,u);
  vAO=1.-fa*.55*smoothstep(.22,.6,u)*(1.-smoothstep(0.,.55,abs(sin(tt*9.))));
  float fb=(uA==2?1.-uW:0.)+(uB==2?uW:0.);
  vAO*=1.-fb*.38*smoothstep(.40,.56,u)*(1.-smoothstep(.56,.72,u));
  float R=a.x*hexR(th); vF=vec2(cos(th),sin(th))*R; vU=a.x;
  vec4 w4=uM*vec4(p+uPiece,1.); vP=w4.xyz; vN=mat3(uM)*n;
  gl_Position=uVP*w4; gl_Position.xy+=uOff*gl_Position.w;
}`;
const FS=`#version 300 es
precision highp float;
in vec3 vN,vP; in vec2 vF; in float vAO,vU; out vec4 o;
uniform sampler2D uLogo,uOrn,uTxt; uniform float uInk,uYolk,uTxtA,uFade,uFlatLight,uKnot; uniform int uCut; uniform float uIn; uniform vec3 uBg; uniform vec4 uBite[3];
void main(){
  vec3 n=normalize(vN); vec3 v=normalize(vec3(0.,0.,7.)-vP); float back=1.; if(dot(n,v)<0.){n=-n;back=.0;}
  vec3 l=normalize(vec3(-.50,.80,.95));
  float d=dot(n,l); float wrap=smoothstep(-.5,.97,d);
  vec3 h=normalize(l+v); float sp=pow(max(dot(n,h),0.),42.)*.20;
  vec3 lit=vec3(1.); vec3 sh=mix(vec3(.70,.67,.70),uBg,.46)*.84;
  vec3 col=mix(sh,lit,wrap);
  col+=uBg*.16*max(-n.y,0.);                       // Rueckschein der Flaeche
  col*=mix(sh*1.05,vec3(1.),vAO);
  col*=mix(vec3(1.),sh,.42*(1.-back)*uIn); if(uBite[0].w>0.&&back<.5) col=mix(col,vec3(.42,.02,.03),.85);
  col=mix(col,vec3(1.),uFlatLight);
  // Knicke eines frisch aufgefalteten Tuchs
  { float an=atan(vF.y,vF.x),r=length(vF); float k=abs(mod(an+.5236,1.0472)-.5236)*r; float kn=exp(-k*k*900.)-exp(-(k-.03)*(k-.03)*500.)*.5; col*=1.-(1.-uIn)*.075*kn*smoothstep(.0,.2,r); }
  float al=uFade;
  if(uYolk>0.){ col=mix(vec3(.90,.42,.0),vec3(1.,.74,.05),wrap)+pow(max(dot(n,h),0.),90.)*.9; }
  else{
    // Druck: Originallogo (flach) oder eigenes Faltmuster (gefaltet)
    vec2 q=vF/.86; vec2 lt=vec2((186.5+q.x*200.)/370.,(204.-q.y*200.)/413.);
    float li=(lt.x>0.&&lt.x<1.&&lt.y>0.&&lt.y<1.)?texture(uLogo,lt).a:0.;
    float oi=texture(uOrn,vec2(vF.x,-vF.y)*.5+.5).a;
    float ink=mix(oi,li,uInk); if(uBite[0].w>0.&&back<.5) ink=0.;
    if(uCut==2) ink=texture(uTxt,vec2(vF.x,1.-vF.y)).a*uTxtA;
    vec3 red=vec3(.992,.008,.008)*mix(1.,.55+.5*wrap,1.-uFlatLight)*mix(.75,1.,vAO);
    col=mix(col+sp*(1.-uFlatLight),red+sp*.5,ink);
    if(uCut>0){ vec2 e=vF-vec2(.0065,.0150); vec2 fw=fwidth(vF)*.75+1e-5; float in1=smoothstep(-fw.x,fw.x,e.x)*smoothstep(-fw.y,fw.y,e.y); al*=uCut==1?1.-in1:in1; }
  }
  for(int i=0;i<3;i++){ if(uBite[i].w>0.){ float b=length(vP-uBite[i].xyz)-uBite[i].w; al*=smoothstep(0.,fwidth(b)*1.3+1e-5,b);} }
  if(uKnot>0.) al*=smoothstep(uKnot-.006,uKnot+.006,vU);
  if(al<.01) discard;
  o=vec4(col*al,al);
}`;
const SV=`#version 300 es
layout(location=0) in vec2 a; uniform vec4 uR; out vec2 q; void main(){q=a; gl_Position=vec4(uR.xy+a*uR.zw,0.,1.);}`;
const SF=`#version 300 es
precision highp float; in vec2 q; out vec4 o; uniform vec4 uC; void main(){float r=length(q); float a=uC.a*pow(max(1.-r,0.),1.7); o=vec4(uC.rgb*a,a);}`;

function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function rx(t){const c=Math.cos(t),s=Math.sin(t);return new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1])}
function ry(t){const c=Math.cos(t),s=Math.sin(t);return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1])}
function rz(t){const c=Math.cos(t),s=Math.sin(t);return new Float32Array([c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1])}
function sc(s){return new Float32Array([s,0,0,0, 0,s,0,0, 0,0,s,0, 0,0,0,1])}

/* Eigenes Faltmuster: Faltlinien, Knospen und Kerben auf Sechseck-Raster (nicht das Logo) */
function muster(size,farbe){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),S=size/2;
  g.translate(S,S);g.scale(S,S);g.fillStyle=g.strokeStyle=farbe||'#fd0202';g.lineJoin='miter';
  const hex=(r,w)=>{g.lineWidth=w;g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/2+i*Math.PI/3;g[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r)}g.closePath();g.stroke()};
  hex(.955,.02);hex(.90,.007);hex(.50,.007);
  for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);const far=i%2?.80:.86;
    // Blattpaar, aussen
    g.beginPath();g.moveTo(0,-.53);g.bezierCurveTo(.12,-.60,.10,-.72,0,-far+.02);g.bezierCurveTo(-.10,-.72,-.12,-.60,0,-.53);g.fill();
    g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(0,-.57);g.bezierCurveTo(.045,-.62,.045,-.68,0,-.74);g.bezierCurveTo(-.045,-.68,-.045,-.62,0,-.57);g.fill();g.globalCompositeOperation='source-over';
    // Kerbe
    g.rotate(Math.PI/12);g.beginPath();g.moveTo(0,-.58);g.lineTo(.028,-.66);g.lineTo(0,-.80);g.lineTo(-.028,-.66);g.fill();
    g.restore();}
  for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);
    g.beginPath();g.moveTo(0,-.06);g.bezierCurveTo(.13,-.18,.11,-.33,0,-.45);g.bezierCurveTo(-.11,-.33,-.13,-.18,0,-.06);g.fill();
    g.globalCompositeOperation='destination-out';g.lineWidth=.014;g.beginPath();g.moveTo(0,-.1);g.lineTo(0,-.40);g.moveTo(0,-.2);g.lineTo(.07,-.28);g.moveTo(0,-.2);g.lineTo(-.07,-.28);g.stroke();g.globalCompositeOperation='source-over';
    g.restore();}
  return c;}

window.KoganFaltung=function(cv,opt){
  opt=opt||{};
  const gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:!!opt.still,powerPreference:'low-power'});
  if(!gl) return null;
  const mk=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]=gl.getUniformLocation(p,a.name)}return{p,u}};
  let P,Q;try{P=mk(VS,FS);Q=mk(SV,SF)}catch(e){console.error(e);return null}
  const small=opt.small,NT=small?216:360,NU=small?52:88;
  const vt=new Float32Array((NT+1)*(NU+1)*2);let k=0;
  for(let j=0;j<=NU;j++)for(let i=0;i<=NT;i++){vt[k++]=j/NU;vt[k++]=i/NT*Math.PI*2}
  const ix=new Uint16Array(NT*NU*6);k=0;
  for(let j=0;j<NU;j++)for(let i=0;i<NT;i++){const a=j*(NT+1)+i,b=a+NT+1;ix[k++]=a;ix[k++]=b;ix[k++]=a+1;ix[k++]=a+1;ix[k++]=b;ix[k++]=b+1}
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,vt,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  const qv=gl.createVertexArray();gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const an=gl.getExtension('EXT_texture_filter_anisotropic');
  const tex=(unit,src)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)};
  tex(1,muster(1024));
  const tc=document.createElement('canvas');tc.width=tc.height=512;const g=tc.getContext('2d');g.fillStyle='#fd0202';g.font='800 118px Anybody';try{g.fontStretch='condensed'}catch(e){}g.textAlign='left';
  g.fillText('Ihr',56,352);g.fillText('Platz',56,456);tex(2,tc);
  const im=new Image();const api={ready:new Promise(r=>{im.onload=()=>{const c=document.createElement('canvas');c.width=740;c.height=826;c.getContext('2d').drawImage(im,0,0,740,826);tex(0,c);r()};im.src=window.KOGAN_LOGO})};
  tex(0,muster(4));
  let W=1,H=1;
  api.size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,small?1.5:1.75);W=Math.max(1,Math.round(r.width*d));H=Math.max(1,Math.round(r.height*d));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}};
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  /* s: {a,b,w,t,tilt,spin,roll,scale,x,y,ink,wave,bg,shade,shadow,yolk,cut,flat,bite,knot} */
  api.draw=s=>{
    gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const f=1/Math.tan(.26),D=7,as=W/H,n=1,fr=20;
    const V=new Float32Array([f/as,0,0,0, 0,f,0,0, 0,0,(fr+n)/(n-fr),-1, 0,0,2*fr*n/(n-fr)+D*(-(fr+n)/(n-fr))*1,D]);
    // Kamera steht bei z=7
    if(s.shadow>0){gl.disable(gl.DEPTH_TEST);gl.useProgram(Q.p);gl.bindVertexArray(qv);const sx=s.scale*f/D/as,sy=s.scale*f/D;gl.uniform4f(Q.u.uR,s.x+.10*sx,s.y+s.shY*sy,s.shW*sx,s.shH*sy);gl.uniform4f(Q.u.uC,s.shade[0]*.22,s.shade[1]*.22,s.shade[2]*.22,s.shadow);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
    gl.enable(gl.DEPTH_TEST);gl.useProgram(P.p);gl.bindVertexArray(vao);const u=P.u;
    const M=mul(rz(s.roll||0),mul(rx(s.tilt),mul(ry(s.spin),sc(s.scale))));
    gl.uniformMatrix4fv(u.uM,false,M);gl.uniformMatrix4fv(u.uVP,false,V);
    gl.uniform1i(u.uLogo,0);gl.uniform1i(u.uOrn,1);gl.uniform1i(u.uTxt,2);
    gl.uniform1i(u.uA,s.a);gl.uniform1i(u.uB,s.b);gl.uniform1f(u.uW,s.w);gl.uniform1f(u.uDelay,.55);gl.uniform1f(u.uT,s.t);gl.uniform1f(u.uWave,s.wave);
    gl.uniform2f(u.uOff,s.x,s.y);gl.uniform1f(u.uInk,s.ink);gl.uniform1f(u.uFade,1);gl.uniform1f(u.uFlatLight,s.flat||0);gl.uniform3fv(u.uBg,s.shade);gl.uniform1f(u.uKnot,s.knot||0);
    gl.uniform4fv(u.uBite,s.bite||new Float32Array(12));gl.uniform3f(u.uPiece,0,0,0);gl.uniform1f(u.uTxtA,0);
    const E=()=>gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);
    gl.uniform1f(u.uYolk,0);{const v=x=>x===1||x===3?1:0;gl.uniform1f(u.uIn,v(s.a)*(1-s.w)+v(s.b)*s.w)}
    if(s.cut>0.001){gl.uniform1i(u.uCut,1);E();const c=s.cut;gl.uniform1i(u.uCut,2);gl.uniform1f(u.uTxtA,Math.min(1,c*1.6));gl.uniform3f(u.uPiece,.17*c,.25*c,-.13*c);E();gl.uniform1i(u.uCut,0)}
    else{gl.uniform1i(u.uCut,0);E()}
    if(s.yolk>0.01){gl.uniform1f(u.uYolk,s.yolk);E()}
  };
  return api;
};
window.KoganMuster=muster;
})();
