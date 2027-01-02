// ED24 Hero 3D "echt": reines WebGL2, kein three.js. Echte räumliche Produkte wie im ersten three.js-Hero:
// Dosen = Zylinder mit umlaufendem Etikett + Deckel (Etikett wird im Shader aus dem Freisteller abgewickelt, wie früher zweimal rundherum),
// Tüte und Riegel = gewölbte Kissen (Vorderseite = Foto, Rückseite = weichgezeichnetes, abgedunkeltes Foto, keine erfundene Schrift).
// Licht: Umgebung + Hauptlicht + Glanz + Kantenlicht in der Markenfarbe. Texturen kommen aus den schon geladenen Standbildern (kein zweiter Download).
// Ablauf: unsichtbar aufwärmen -> Canvas zeigt die Ruhepose (= Standbild) und blendet kurz über das Standbild -> Kippen, Drehen und Licht setzen weich ein.
// Selbstschutz: Bildzeiten messen, Auflösung stufenweise senken, zuletzt weich zurück in die Ruhepose und zum Standbild.
(function () {
  var MAXI = 6, SEG = 40, GX = 18, GY = 14, SPAN = 62 * Math.PI / 180;
  var VS = '#version 300 es\nprecision highp float;in vec4 aP;uniform vec2 uView;uniform vec4 uC;uniform vec4 uD;uniform vec4 uO;uniform mat3 uR;uniform vec2 uUV;uniform float uZr;' +
    'out vec2 vUV;out vec3 vN;flat out int vK;out float vR;' +
    'void main(){int part=int(aP.w+0.5);vec3 p;vec3 n;vK=part;vR=0.0;vUV=vec2(0.0);' +
    'if(part<4){float th=aP.x,R=uD.x,Hb=uD.y,Hl=uD.z,Rl=uD.x*uD.w,yb=uO.z,sp=uO.w;' +
        'if(part==0){p=vec3(R*sin(th),yb+Hb*(1.0-aP.y),R*cos(th));n=vec3(sin(th),0.0,cos(th));vUV=vec2(th-sp,aP.y);}' +
    'else if(part==1){p=vec3(R*aP.y*sin(th),yb,R*aP.y*cos(th));n=vec3(0.0,-1.0,0.0);vR=aP.y;}' +
    'else if(part==2){p=vec3(Rl*sin(th),yb+Hb+Hl*(1.0-aP.y),Rl*cos(th));n=vec3(sin(th),0.0,cos(th));vUV=vec2(th-sp,aP.y);}' +
    'else{p=vec3(Rl*aP.y*sin(th),yb+Hb+Hl,Rl*aP.y*cos(th));n=vec3(0.0,1.0,0.0);vR=aP.y;}' +
    '}else{float x=aP.x,y=aP.y,sd=aP.z,gx=1.0-pow(2.0*abs(x),4.0),gy=1.0-pow(2.0*abs(y),4.0),B=uD.z;' +
    'float dx=-32.0*x*x*x*gy,dy=-32.0*y*y*y*gx;p=vec3(x*uD.x,y*uD.y,sd*B*gx*gy);n=normalize(vec3(-sd*B*dx/uD.x,-sd*B*dy/uD.y,sd));' +
    'float sy=cos(uO.w),sn=sin(uO.w);p=vec3(p.x*sy+p.z*sn,p.y,-p.x*sn+p.z*sy);n=vec3(n.x*sy+n.z*sn,n.y,-n.x*sn+n.z*sy);vUV=vec2((x+0.5)*uUV.x,(0.5-y)*uUV.y);}' +
    'p=uR*(p+vec3(uO.xy,0.0))*uC.w;vN=uR*n;' +
    'float k=uC.z/(uC.z-(p.z-uZr*uC.w));vec2 px=uC.xy+vec2(p.x,-p.y)*k;float w=1.0/k;' +
    'gl_Position=vec4((px.x/uView.x*2.0-1.0)*w,(1.0-px.y/uView.y*2.0)*w,clamp(-p.z/uC.z,-0.95,0.95)*w,w);}';
  var FS = '#version 300 es\nprecision mediump float;precision mediump sampler2DArray;uniform sampler2DArray uTex;uniform float uLayer;uniform float uLit;uniform vec3 uCap;uniform vec3 uAcc;uniform highp vec2 uUV;uniform float uK;uniform highp vec4 uTx;uniform highp vec4 uLd;' +
    'in highp vec2 vUV;in vec3 vN;flat in int vK;in float vR;out vec4 o;' +
    'const vec3 LK=vec3(0.38,0.52,0.76);const vec3 LR=vec3(-0.72,0.3,-0.62);const vec3 HK=vec3(0.2,0.28,0.94);' +
    'void main(){vec4 c;float gs=0.0;vec3 n=normalize(vN);' +
    'if(vK==0||vK==2){highp vec4 M=vK==0?uTx:uLd;highp float ph=mod(vUV.x+1.5707963,3.1415927)-1.5707963;highp float s=sin(ph*' + (2 * SPAN / Math.PI).toFixed(5) + ');float b=0.5*smoothstep(1.12,1.5708,abs(ph))*uLit;highp vec2 q=vec2(M.x+M.y*s,M.z+vUV.y*(M.w-M.z));highp float dq=M.y*cos(ph*' + (2 * SPAN / Math.PI).toFixed(5) + ')*' + (2 * SPAN / Math.PI).toFixed(5) + '*0.7;vec2 gx=vec2(dq*dFdx(vUV.x),(M.w-M.z)*0.7*dFdx(vUV.y))*uUV,gy=vec2(dq*dFdy(vUV.x),(M.w-M.z)*0.7*dFdy(vUV.y))*uUV;vec4 t=textureGrad(uTex,vec3(q*uUV,uLayer),gx,gy);if(b>0.001)t=mix(t,textureGrad(uTex,vec3(vec2(2.0*M.x-q.x,q.y)*uUV,uLayer),gx,gy),b);c=vec4((t.rgb+uCap*(1.0-t.a))*mix(1.0,1.0/(1.0-uK*s*s),uLit),1.0);gs=1.0;}' +
    'else if(vK==1){c=vec4(uCap*0.62,1.0);}' +
    'else if(vK==3){float r=vR;c=vec4(uCap*(0.86+0.2*(1.0-r*r))*(r>0.9?0.78:1.0),1.0);gs=0.6;}' +
    'else if(vK==4){c=texture(uTex,vec3(vUV,uLayer),-0.5);if(c.a<0.02)discard;gs=0.55;if(!gl_FrontFacing)n=-n;}' +
    'else{c=texture(uTex,vec3(vUV,uLayer),4.0);if(texture(uTex,vec3(vUV,uLayer),-0.5).a<0.02)discard;c.rgb*=0.55;gs=0.4;if(!gl_FrontFacing)n=-n;}' +
    'float lam=max(dot(n,LK),0.0);float sp=pow(max(dot(n,HK),0.0),36.0);float band=(vK==0||vK==2)?exp(-pow((n.x-0.52)/0.13,2.0))*step(0.0,n.z):0.0;' +
    'float rim=pow(1.0-abs(n.z),2.0)*max(dot(n,LR)+0.35,0.0);' +
    'vec3 l=c.rgb*(0.58+0.58*lam)+(sp*0.55+band*0.2)*gs*c.a+uAcc*rim*0.5*c.a;' +
    'o=vec4(mix(c.rgb,l,uLit),c.a);}';

  var pause = function () { return new Promise(function (r) { if (window.scheduler && scheduler.yield) scheduler.yield().then(r, r); else setTimeout(r, 0); }); };
  // CSS ease-in-out = cubic-bezier(.42,0,.58,1): damit die 3D-Produkte exakt wie das Standbild schweben (kein Sprung bei Übergabe oder Rückfall).
  var bez = function (x) { var t = x, i, a, d; for (i = 0; i < 6; i++) { a = 3 * 0.42 * t * (1 - t) * (1 - t) + 3 * 0.58 * t * t * (1 - t) + t * t * t - x; d = 3 * 0.42 * (1 - t) * (1 - 3 * t) + 3 * 0.58 * t * (2 - 3 * t) + 3 * t * t; if (Math.abs(d) < 1e-6) break; t -= a / d; } return 3 * t * t * (1 - t) + t * t * t; };
  var hov = function (ms, dur) { var p = ((ms % dur) + dur) % dur / dur; return p < 0.5 ? bez(p * 2) : 1 - bez(p * 2 - 2 * 0.5); };
  var hex = function (h) { var n = parseInt(String(h || '').replace('#', '').slice(0, 6), 16); if (isNaN(n)) n = 0xd4ad57; return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  var med = function (a) { a = a.slice().sort(function (p, q) { return p - q; }); return a.length ? a[a.length >> 1] : 0; };

  // Dose aus dem Freisteller vermessen (160 px hoch, einmalig): Umriss, Deckel-Einschnürung, Etikett-Bereich, Deckelfarbe.
  // Alle Werte relativ zum Foto (0..1). Wie im ersten three.js-Hero, nur ohne Abwickel-Canvas: abgewickelt wird im Shader.
  function measureTub(img, c2) {
    var sh = 160, sw = Math.max(8, Math.round(img.naturalWidth * sh / img.naturalHeight));
    c2.canvas.width = sw; c2.canvas.height = sh; c2.clearRect(0, 0, sw, sh); c2.drawImage(img, 0, 0, sw, sh);
    var px = c2.getImageData(0, 0, sw, sh).data, A = function (i, y) { return px[(y * sw + i) * 4 + 3]; };
    var L = [], R = [], Wd = [], top = -1, bot = -1, y, i;
    for (y = 0; y < sh; y++) {
      var l = -1, r = -1;
      for (i = 0; i < sw; i++) if (A(i, y) > 140) { if (l < 0) l = i; r = i; }
      L[y] = l; R[y] = r; Wd[y] = l >= 0 ? r - l + 1 : 0;
      if (l >= 0) { if (top < 0) top = y; bot = y; }
    }
    if (top < 0) return null;
    var hh = bot - top + 1, mid = Math.round(top + hh * 0.62), Wb = med(Wd.slice(Math.round(top + hh * 0.45), Math.round(top + hh * 0.8) + 1));
    if (Wb < 6) return null;
    var lim = Math.round(top + hh * 0.45), pm = 0, neck = -1, best = 0;
    for (y = top; y <= lim; y++) { if (y > top + 2 && Wd[y] < Wb * 0.97 && pm - Wd[y] > Math.max(best, Wb * 0.02)) { best = pm - Wd[y]; neck = y; } pm = Math.max(pm, Wd[y]); }
    var b0 = neck >= 0 ? neck : top;
    while (b0 < mid && Wd[b0] < Wb * (neck >= 0 ? 0.97 : 0.95)) b0++;
    var b1 = mid;
    while (b1 < bot && Wd[b1 + 1] >= Wb * 0.95 && Wd[b1 + 1] <= Wb * 1.06) b1++;
    if (b1 - b0 < hh * 0.3) return null;
    var lidEnd = neck >= 0 ? neck : b0, ls = [], rs = [], lws = [];
    for (y = b0; y <= b1; y++) { ls.push(L[y]); rs.push(R[y]); }
    for (y = Math.round(top + (lidEnd - top) * 0.3); y < lidEnd; y++) if (Wd[y]) lws.push(Wd[y]);
    var lm = med(ls), rm = med(rs), cx = (lm + rm + 1) / 2 / sw, rr = (rm - lm + 1) / 2 / sw;
    // Deckelfarbe aus dem oberen Bereich des Fotos
    var lr = 0, lg = 0, lb = 0, n = 0, y0 = Math.round(top + (lidEnd - top) * 0.35);
    for (y = y0; y < lidEnd; y++) for (i = Math.round(sw * 0.3); i < Math.round(sw * 0.7); i++) { var o = (y * sw + i) * 4; if (px[o + 3] > 200) { lr += px[o]; lg += px[o + 1]; lb += px[o + 2]; n++; } }
    var cap = n ? [lr / n / 255, lg / n / 255, lb / n / 255] : [0.1, 0.1, 0.1];
    if (!n) { // ohne Deckel: Farbe vom Etikettrand
      for (y = b0; y <= b1; y++) for (i = Math.round(lm + (rm - lm) * 0.15); i <= Math.round(lm + (rm - lm) * 0.3); i++) { var q = (y * sw + i) * 4; if (px[q + 3] > 200) { lr += px[q]; lg += px[q + 1]; lb += px[q + 2]; n++; } }
      if (n) cap = [lr / n / 255, lg / n / 255, lb / n / 255];
    }
    // Fotolicht ausgleichen: Die Ränder der Dose sind im Foto dunkler. Beim Drehen kämen sie sonst als dunkle Streifen nach vorn.
    var lumA = 0, nA = 0, lumB = 0, nB = 0;
    for (y = b0; y <= b1; y++) for (i = lm; i <= rm; i++) {
      var tt = Math.abs((i + 0.5) / sw - cx) / rr, qq = (y * sw + i) * 4;
      if (px[qq + 3] < 200) continue;
      var lu = 0.3 * px[qq] + 0.59 * px[qq + 1] + 0.11 * px[qq + 2] + 8;
      if (tt < 0.4) { lumA += lu; nA++; } else if (tt > 0.78 && tt < 0.95) { lumB += lu; nB++; }
    }
    var kk = nA && nB ? Math.min(0.55, Math.max(0, (1 - (lumB / nB) / (lumA / nA)) / 0.75)) : 0.2;
    var lls = [], lrs = [];
    for (y = y0; y < lidEnd; y++) if (L[y] >= 0) { lls.push(L[y]); lrs.push(R[y]); }
    var hasLid = lidEnd - top > hh * 0.04 && lls.length > 2;
    return {
      top: top / sh, bot: (bot + 1) / sh, by0: (b0 + 2) / sh, by1: (b1 - 1) / sh, cx: cx, rr: rr,
      ly0: y0 / sh, ly1: lidEnd / sh, lcx: hasLid ? (med(lls) + med(lrs) + 1) / 2 / sw : cx, lrr: hasLid ? (med(lrs) - med(lls) + 1) / 2 / sw : rr,
      lid: hasLid ? (lidEnd - top) / sh : 0, lw: lws.length ? Math.min(1.06, Math.max(0.72, med(lws) / Wb)) : 1.02, cap: cap, k: kk
    };
  }

  function start(hero, layer) {
    var st = window.__ed3d = { state: 'init', dpr: 0, frames: 0, t0: performance.now(), v: 'echt' };
    var root = document.documentElement;
    var fail = function (why) { st.state = 'static'; st.why = why; if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas); all.forEach(function (im) { im.classList.remove('is-gl'); }); return Promise.resolve(st); };
    var all = [].slice.call(layer.querySelectorAll('.ed24-poster__i')).filter(function (im) { return im.naturalWidth > 0 && im.parentNode.classList.contains('is-in'); }).slice(0, MAXI);
    var canvas = null;
    if (!all.length) return fail('keine Bilder');
    canvas = document.createElement('canvas');
    canvas.className = 'ed24-poster__gl';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.opacity = '0';
    var gl = null;
    try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false }); } catch (e) {}
    if (!gl) return fail('kein WebGL2');
    var coarse = matchMedia('(pointer: coarse)').matches, HOLD = /[?&]ed3dhold/.test(location.search); // HOLD: nur zum Prüfen der Übergabe (Ruhepose)
    var DPR_MAX = Math.min(window.devicePixelRatio || 1, 1.5), dpr = DPR_MAX;
    var W = 0, H = 0, top = 0;
    var geo = function () {
      // Canvas deckt den sichtbaren Hero-Teil der Produktebene ab, plus 96 px Rand nach oben (liegt unter der Kopfzeile, der Hero schneidet ihn ab).
      // Der Rand umgeht einen Chromium-Fehler: Mit der Shopify-Vorschauleiste blieben sonst die obersten ca. 64 px des Canvas unsichtbar.
      var ht = parseFloat(getComputedStyle(hero).getPropertyValue('--ed24-htop')) || 0;
      top = ht - 96;
      W = layer.offsetWidth || root.clientWidth;
      H = Math.max(1, Math.min(layer.offsetHeight, ht + hero.offsetHeight) - top);
      canvas.style.top = top + 'px'; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    };
    var size = function () {
      var w = Math.max(1, Math.round(W * dpr)), h = Math.max(1, Math.round(H * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); st.dpr = dpr;
    };
    geo(); size();
    // Leere Fläche einmal zeigen: Der erste Auftritt eines WebGL-Canvas kostet einmalig Zeit, das passiert jetzt, solange das Standbild steht.
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    layer.appendChild(canvas);
    all.forEach(function (im) { im.classList.add('is-gl'); });

    var prog, U, imgs = all, n = all.length, LAYER, acc = hex(hero.dataset.color), RANGE = {};
    var uv = [];
    var prm = imgs.map(function (im, i) {
      var o = im.parentNode, flat = o.hasAttribute('data-flat'), ar = parseFloat(o.dataset.ar) || (im.naturalWidth / im.naturalHeight);
      return { flat: flat, bar: flat && ar > 1.4, par: [0.22, 0.3, 0.18, 0.34, 0.26, 0.2][i], ph: i * 1.7 + 0.4, dir: i % 2 ? -1 : 1, sp: 0, va: 0, a: 0, anim: null, dur: 7000, hy: 0, m: null };
    });

    return new Promise(function (r) { requestAnimationFrame(function () { setTimeout(r, 0); }); }).then(function () {
      var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      prog = gl.createProgram();
      var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
      gl.attachShader(prog, vs); gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      var pc = gl.getExtension('KHR_parallel_shader_compile');
      var wait = function () { return pc && !gl.getProgramParameter(prog, pc.COMPLETION_STATUS_KHR) ? new Promise(function (r) { setTimeout(r, 16); }).then(wait) : Promise.resolve(); };
      return wait().then(function () {
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { st.log = (gl.getShaderInfoLog(vs) || '') + (gl.getShaderInfoLog(fs) || '') + (gl.getProgramInfoLog(prog) || ''); throw new Error('Shader'); }
      });
    }).then(function () {
      gl.useProgram(prog);
      U = {}; ['uView', 'uC', 'uD', 'uO', 'uR', 'uTx', 'uLd', 'uUV', 'uZr', 'uK', 'uTex', 'uLayer', 'uLit', 'uCap', 'uAcc'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
      gl.uniform1i(U.uTex, 0); gl.uniform3fv(U.uAcc, acc);
      // Zwei Grundformen in einem Puffer: Dose (Mantel, Boden, Deckelrand, Deckel) und Kissen (Vorder- und Rückseite).
      var v = [], k, j, a0, a1, T = Math.PI * 2;
      var quad = function (p) { v.push.apply(v, p); };
      RANGE.can = [0];
      for (k = 0; k < SEG; k++) {
        a0 = T * k / SEG; a1 = T * (k + 1) / SEG;
        quad([a0, 0, 0, 0, a0, 1, 0, 0, a1, 0, 0, 0, a1, 0, 0, 0, a0, 1, 0, 0, a1, 1, 0, 0]); // Mantel
        quad([a0, 0, 0, 2, a0, 1, 0, 2, a1, 0, 0, 2, a1, 0, 0, 2, a0, 1, 0, 2, a1, 1, 0, 2]); // Deckelrand
        quad([a0, 0, 0, 1, a0, 1, 0, 1, a1, 1, 0, 1]); // Boden
        quad([a0, 0, 0, 3, a0, 1, 0, 3, a1, 1, 0, 3]); // Deckel
      }
      RANGE.can[1] = v.length / 4;
      RANGE.pil = [v.length / 4];
      [1, -1].forEach(function (sd) {
        var part = sd > 0 ? 4 : 5;
        for (j = 0; j < GY; j++) for (k = 0; k < GX; k++) {
          var x0 = k / GX - 0.5, x1 = (k + 1) / GX - 0.5, y0 = j / GY - 0.5, y1 = (j + 1) / GY - 0.5;
          quad([x0, y0, sd, part, x1, y0, sd, part, x0, y1, sd, part, x0, y1, sd, part, x1, y0, sd, part, x1, y1, sd, part]);
        }
      });
      RANGE.pil[1] = v.length / 4 - RANGE.pil[0];
      var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
      var aLoc = gl.getAttribLocation(prog, 'aP');
      gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 4, gl.FLOAT, false, 0, 0);
      // Textur-Array. Achtung: naturalWidth ist bei srcset/sizes dichte-korrigiert, deshalb immer über ein 2D-Canvas in fester Größe
      // (doppelte Anzeigegröße, höchstens 512 px, Desktop mit großen Produkten 1024 px).
      var need = imgs.map(function (im) { var ar = im.naturalWidth / im.naturalHeight || 1, th = Math.ceil(Math.max(40, im.offsetHeight || 0) * 2); return [Math.max(1, Math.round(th * ar)), th]; });
      var big = 0; need.forEach(function (d) { big = Math.max(big, d[0], d[1]); });
      LAYER = big > 512 && !coarse ? 1024 : 512;
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
      gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.log2(LAYER) + 1, gl.RGBA8, LAYER, LAYER, n);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      var i = 0, tmp = document.createElement('canvas'), cx = tmp.getContext('2d');
      var up = function () {
        if (i >= n) return Promise.resolve();
        var s = Math.min(1, LAYER / Math.max(need[i][0], need[i][1])), w = Math.max(1, Math.floor(need[i][0] * s)), h = Math.max(1, Math.floor(need[i][1] * s));
        tmp.width = w; tmp.height = h;
        cx.clearRect(0, 0, w, h); cx.imageSmoothingQuality = 'high'; cx.drawImage(imgs[i], 0, 0, w, h);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, tmp);
        uv[i] = [w / LAYER, h / LAYER];
        i++;
        return pause().then(up);
      };
      return up();
    }).then(function () {
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return pause();
    }).then(function () {
      // Dosen einmalig vermessen. Passt ein Foto nicht zur Dosenform, wird es ein flaches Kissen (nie ein verzerrtes Etikett).
      var c2 = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      imgs.forEach(function (im, i) { if (!prm[i].flat) { prm[i].m = measureTub(im, c2); if (!prm[i].m) prm[i].flat = true; } });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE);
      return pause();
    }).then(function () {
      // Lage der Produkte: einmal messen (und bei echter Größenänderung), nie beim Scrollen.
      var G = [];
      var layout = function () {
        geo(); size();
        imgs.forEach(function (im, i) {
          var o = im.parentNode, vis = o.style.display !== 'none' && im.offsetWidth > 0, q = prm[i], wp = im.offsetWidth, hp = im.offsetHeight, m = q.m;
          var g = G[i] = { vis: vis, x: o.offsetLeft, y: o.offsetTop - top, wp: wp, hp: hp, rz: -(parseFloat(im.style.rotate) || 0) };
          q.hy = 0.035 * hp; q.sn = Math.sin(-g.rz); q.cs = Math.cos(-g.rz);
          if (!q.flat && m) {
            // Maße in px: Achse und Unterkante wie im Foto, Deckel etwas flacher (im Foto wirkt er durch die Aufsicht höher).
            var R = m.rr * wp, Hb = (m.bot - m.by0) * hp, Hl = m.lid * hp * 0.8;
            g.D = [R, Hb, Hl, m.lid ? m.lw : 1.0];
            g.O = [(m.cx - 0.5) * wp, 0]; g.yb = (0.5 - m.bot) * hp; g.zr = R * 0.6;
            g.Tx = [m.cx, m.rr, m.by0, m.bot - 0.004];
            g.Ld = [m.lcx, m.lrr, m.ly0, m.ly1];
            g.F = Math.max(hp, 2 * R) * 5.2; g.ht = Hb + Hl; g.dr = 2 * R;
          } else {
            g.D = [wp, hp, q.bar ? hp * 0.13 : wp * 0.085, 0]; g.O = [0, 0]; g.yb = 0; g.zr = g.D[2] * 0.5; g.F = Math.max(wp, hp) * 6;
          }
        });
        gl.uniform2f(U.uView, W, H);
      };
      layout();
      // Schwebe-Bewegung des Standbilds (CSS) übernehmen: gleiche Dauer, gleiche Phase.
      var now0 = performance.now();
      imgs.forEach(function (im, i) {
        var a = im.getAnimations ? im.getAnimations()[0] : null, q = prm[i];
        if (a && a.effect && a.effect.getComputedTiming) { q.anim = a; q.dur = +a.effect.getComputedTiming().duration || 7000; q.base = now0 - (+a.currentTime || 0); }
        else { q.dur = 7000; q.base = now0; q.noHover = true; }
      });

      var sy = window.scrollY, lastSy = sy, sVel = 0, mx = 0, my = 0, mxS = 0, myS = 0, visible = true, running = false;
      var ctl = new AbortController(), O = { passive: true, signal: ctl.signal };
      addEventListener('scroll', function () { sy = window.scrollY; }, O);
      if (!coarse) hero.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { mx = e.clientX / W - 0.5; my = e.clientY / (window.innerHeight || 800) - 0.5; } }, O);
      var tx = null, tt = 0;
      hero.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') { tx = e.clientX; tt = performance.now(); } }, O);
      hero.addEventListener('pointermove', function (e) {
        if (tx === null) return;
        var t = performance.now(), vel = (e.clientX - tx) / Math.max(8, t - tt) * 1000;
        prm.forEach(function (q, i) { q.va += vel * 0.0016 * (i % 2 ? 0.85 : 1); });
        tx = e.clientX; tt = t; kick();
      }, O);
      addEventListener('pointerup', function () { tx = null; }, O);
      addEventListener('pointercancel', function () { tx = null; }, O);
      var io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; kick(); }, { rootMargin: '60px' });
      io.observe(hero);
      document.addEventListener('visibilitychange', kick, O);
      var rT = 0, lw = W, lh = layer.offsetHeight;
      addEventListener('resize', function () {
        clearTimeout(rT);
        rT = setTimeout(function () { if (layer.offsetWidth !== lw || Math.abs(layer.offsetHeight - lh) > 1) { lw = layer.offsetWidth; lh = layer.offsetHeight; layout(); if (!running) { pose(performance.now()); draw(); } } }, 180);
      }, O);

      var t = 0, wake = 0, w = 0, handT = 0, last = 0, ft = [], lowerAt = 0, failing = false, live3d = 0;
      var PO = [];
      var rot = function (rx, rz) { var cx = Math.cos(rx), sx = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz); return [cz, sz, 0, -sz * cx, cz * cx, sx, sz * sx, -cz * sx, cx]; }; // Rz*Rx (Spalten)
      var draw = function () {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        for (var i = 0; i < n; i++) {
          var g = G[i], p = PO[i], q = prm[i];
          if (!g.vis || !p) continue;
          gl.uniform4f(U.uC, g.x + p.dx, g.y + p.dy, g.F, p.s);
          gl.uniform4f(U.uD, g.D[0], g.D[1], g.D[2], g.D[3]);
          gl.uniform4f(U.uO, g.O[0], g.O[1], g.yb, p.sp); gl.uniform1f(U.uZr, g.zr);
          gl.uniformMatrix3fv(U.uR, false, rot(p.rx, p.rz));
          gl.uniform2f(U.uUV, uv[i][0], uv[i][1]);
          gl.uniform1f(U.uLayer, i); gl.uniform1f(U.uLit, p.lit);
          if (!q.flat) {
            gl.uniform4f(U.uTx, g.Tx[0], g.Tx[1], g.Tx[2], g.Tx[3]); gl.uniform4f(U.uLd, g.Ld[0], g.Ld[1], g.Ld[2], g.Ld[3]); gl.uniform3fv(U.uCap, q.m.cap); gl.uniform1f(U.uK, q.m.k);
            gl.drawArrays(gl.TRIANGLES, RANGE.can[0], RANGE.can[1]);
          } else gl.drawArrays(gl.TRIANGLES, RANGE.pil[0], RANGE.pil[1]);
        }
      };
      var pose = function (ms) {
        for (var i = 0; i < n; i++) {
          var q = prm[i], g = G[i], off = Math.min(sy, H) * q.par * w;
          var hy = q.noHover ? 0 : -q.hy * hov(ms - q.base, q.dur); // CSS: translateY im gedrehten Bild
          var p = PO[i] || (PO[i] = {});
          p.dx = -hy * q.sn; p.dy = hy * q.cs + w * (5 * Math.sin(t * 0.9 + q.ph * 1.3)) - off;
          p.lit = w;
          var tilt = myS * 0.18;
          if (!q.flat) {
            // Dose: kippt nach vorn (Deckel sichtbar), dreht sich um die eigene Achse, nickt leicht. Das Etikett wiederholt sich jede halbe Umdrehung.
            p.rx = w * (0.3 + 0.07 * Math.sin(t * 0.45 + q.ph) + tilt);
            p.rz = g.rz * (1 - 0.35 * w) + w * 0.05 * Math.sin(t * 0.6 + q.ph);
            p.sp = q.sp + w * mxS * 0.9;
            var ax = Math.abs(p.rx);
            p.s = 1 / (1 + w * ((Math.cos(ax) + (g.dr / Math.max(1, g.ht)) * Math.sin(ax)) - 1)); // gekippt nicht größer als das Foto (fit()-Fläche)
          } else {
            // Tüte und Riegel: pendeln wie ein Blatt (Rückseite kommt kaum ins Bild), leichtes Kippen.
            p.rx = w * (0.12 * Math.sin(t * 0.5 + q.ph) + tilt);
            p.rz = g.rz + w * 0.05 * Math.sin(t * 0.7 + q.ph);
            p.sp = w * (0.42 * Math.sin(t * 0.55 + q.ph) + mxS * 0.6) + Math.tanh(q.a) * 0.9;
            p.s = 1;
          }
        }
      };
      var kick = function () {
        if (running || st.state !== 'live' || !visible || document.hidden) return;
        running = true; last = performance.now(); requestAnimationFrame(frame);
      };
      var showPosters = function (on) { layer.classList.toggle('is-3d', !on); };
      var toStill = function (soft) {
        // Standbild übernimmt: CSS-Schweben auf dieselbe Phase setzen, dann Bilder zeigen und Canvas ausblenden.
        var now = performance.now();
        prm.forEach(function (q) { if (q.anim) try { q.anim.currentTime = ((now - q.base) % q.dur + q.dur) % q.dur; } catch (e) {} });
        showPosters(true); root.classList.remove('ed24-3d');
        if (soft) { canvas.style.transition = 'opacity .35s linear'; canvas.style.opacity = '0'; setTimeout(function () { gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }, 400); }
        else { canvas.style.opacity = '0'; gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
      };
      var frame = function (now) {
        if (!visible || document.hidden || st.state !== 'live') { running = false; return; }
        var raw = now - last; last = now;
        var dt = Math.min(raw, 50) / 1000;
        t += dt;
        var target = failing || HOLD || now < live3d ? 0 : 1;
        wake += (target - wake) * Math.min(1, dt * (failing ? 3 : 1.1));
        w = wake * wake * (3 - 2 * wake);
        var ds = sy - lastSy; lastSy = sy;
        sVel += (ds / Math.max(dt, 0.001) - sVel) * Math.min(1, dt * 10);
        mxS += (mx - mxS) * Math.min(1, dt * 4); myS += (my - myS) * Math.min(1, dt * 4);
        for (var i = 0; i < n; i++) {
          var q = prm[i];
          q.va += sVel * 0.0022 * dt * (i % 2 ? -1 : 1) * (1 + 0.12 * i); // Scrollen gibt Drehimpuls
          if (!q.flat) {
            // Dose: freier Dreh mit Reibung zurück zur Grundgeschwindigkeit. Beim Rückfall zur nächsten Ruhelage (Etikett vorn) zurückdrehen.
            if (failing) { var tgt = Math.round(q.sp / Math.PI) * Math.PI; q.va += ((tgt - q.sp) * 9 - q.va * 5) * dt; }
            else { var base = 0.38 * q.dir * w; q.va += (base - q.va) * Math.min(1, dt * 1.2); }
            q.sp += q.va * dt;
          } else {
            q.va += -q.a * 38 * dt; q.va *= Math.exp(-3.2 * dt); q.a += q.va * dt; // Feder: schwingt nach wie ein Drehteller
            if (failing) { q.a *= Math.exp(-6 * dt); }
          }
        }
        pose(now);
        draw();
        st.frames++;
        // Selbstschutz: Median der Bildzeiten. Zwischen 60 und 30 fps ruckelt es -> Auflösung runter. Feste 30 fps (Stromsparmodus) sind gleichmäßig und bleiben.
        if (now - handT > 1200 && !failing) {
          ft.push(raw); if (ft.length > 40) ft.shift();
          if (ft.length === 40 && now - lowerAt > 1500) {
            var s = ft.slice().sort(function (a, b) { return a - b; }), md = s[20], spread = s[34] - s[6];
            var capped30 = md > 30 && md < 37 && spread < 6;
            if (!capped30 && md > 21 && dpr > 0.76) { dpr = md > 45 ? 0.75 : Math.max(0.75, dpr - 0.25); size(); lowerAt = now; ft.length = 0; }
            else if (md > 45 && dpr <= 0.76) { failing = true; st.failing = Math.round(now); }
          }
        }
        if (failing && wake < 0.004 && prm.every(function (q) { return q.flat || Math.abs(q.va) < 0.05; })) {
          prm.forEach(function (q) { if (!q.flat) q.sp = Math.round(q.sp / Math.PI) * Math.PI; q.a = 0; });
          w = 0; pose(now); draw();
          toStill(true); st.state = 'static-fallback';
          try { sessionStorage.setItem('ed24-3d-off', '1'); } catch (e) {}
          ctl.abort(); io.disconnect(); running = false; return;
        }
        requestAnimationFrame(frame);
      };
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); toStill(false); st.state = 'lost'; ctl.abort(); io.disconnect(); });

      // Aufwärmen: unsichtbar zeichnen, dann übergeben, sobald 120 ms nicht gescrollt wurde und der Hero im Bild ist.
      w = 0; pose(performance.now()); draw();
      st.state = 'warm';
      var quiet = performance.now(), seen = window.scrollY;
      var tryHand = function (now) {
        if (window.scrollY !== seen) { seen = window.scrollY; quiet = now; }
        if (now - quiet < 120 || !visible || document.hidden) { requestAnimationFrame(tryHand); return; }
        // Übergabe: Canvas zeigt die Ruhepose (deckt sich mit dem Foto) und blendet in 0,35 s über das Standbild; danach Standbild aus.
        // Erst dann setzen Kippen, Drehen und Licht weich ein (ca. 1,5 s).
        w = 0; sy = lastSy = window.scrollY; pose(now); draw();
        root.classList.add('ed24-3d');
        canvas.style.transition = 'opacity .35s cubic-bezier(.4,0,.2,1)'; canvas.style.opacity = '1';
        st.state = 'live'; st.handoff = performance.now(); handT = st.handoff; live3d = now + 420;
        setTimeout(function () { if (st.state === 'live') showPosters(false); }, 380);
        running = false;
        requestAnimationFrame(kick);
      };
      requestAnimationFrame(tryHand);
      return st;
    }).catch(function (e) { return fail(String(e && e.message || e)); });
  }
  window.ed24Hero3d = { start: start };
})();
