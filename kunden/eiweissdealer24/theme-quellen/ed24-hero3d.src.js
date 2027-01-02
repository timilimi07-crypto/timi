// ED24 Hero 3D "foto": reines WebGL2, kein three.js. Die Produkte bleiben echte Produktfotos (Hersteller-Packshots), keine abgewickelten Etiketten.
// Tiefe entsteht nur aus Effekten, die ein Foto nie verzerren:
//  - Dosen: Das Etikett gleitet ein paar Grad um die eigene Achse (Umriss bleibt exakt der des Fotos, Zeile für Zeile aus dem Freisteller gemessen).
//  - Tüte und Riegel: leichte echte 3D-Neigung der Fotofläche (höchstens ca. 7°), dazu Perspektive.
//  - Alle: weicher Schatten hinter/unter dem Produkt (aus dem Umriss, unscharf), dezentes Glanzlicht, das langsam über das Foto wandert,
//    Kantenlicht in der Shopfarbe, sanftes Schweben, Parallaxe (Maus, Scrollen, Wischen).
// Ruhelage (w = 0) = Foto 1:1 wie das Standbild. Ablauf: unsichtbar aufwärmen -> Canvas blendet über das Standbild -> Effekte setzen weich ein.
// Selbstschutz: Bildzeiten messen, Auflösung stufenweise senken, zuletzt weich zurück in die Ruhelage und zum Standbild.
(function () {
  var MAXI = 6, ROWS = 48;
  // Ein Durchgang je Produkt: Die Fläche ist 12 % größer als das Foto, damit der weiche Schatten Platz hat. Foto und Schatten entstehen im selben Pixel.
  var GROW = 1.12;
  var VS = '#version 300 es\nprecision highp float;in vec2 aP;uniform vec2 uView;uniform vec4 uC;uniform vec2 uS;uniform mat3 uR;uniform vec2 uUV;uniform vec2 uOff;' +
    'out vec2 vUV;out vec2 vQ;' +
    'void main(){vec2 q=aP*' + GROW.toFixed(2) + ';vec3 p=uR*vec3(q.x*uS.x,q.y*uS.y,0.0)*uC.w;' +
    'float k=uC.z/(uC.z-p.z);vec2 px=uC.xy+vec2(p.x,-p.y)*k;float w=1.0/k;' +
    'gl_Position=vec4((px.x/uView.x*2.0-1.0)*w,(1.0-px.y/uView.y*2.0)*w,0.0,w);vQ=vec2(q.x+0.5,0.5-q.y);vUV=uOff+vQ*uUV;}';
  var FS = '#version 300 es\nprecision mediump float;precision mediump sampler2DArray;uniform sampler2DArray uTex;uniform float uLayer;uniform highp vec2 uUV;uniform highp vec2 uOff;' +
    'uniform float uLit;uniform highp float uYaw;uniform float uCyl;uniform highp float uLx;uniform float uSheen;uniform vec3 uAcc;uniform highp vec4 uSh;uniform float uBlur;uniform highp vec2 uE[' + ROWS + '];' +
    'in highp vec2 vUV;in highp vec2 vQ;out vec4 o;' +
    'void main(){' +
    // Schatten: unscharfer Umriss (Mip-Stufe), nach unten versetzt. uSh = (dx, dy, Deckkraft) in Bildanteilen.
    'float sa=0.0;if(uSh.z>0.002)sa=textureLod(uTex,vec3(uOff+(vQ-uSh.xy)*uUV,uLayer),uBlur).a*uSh.z;' +
    'vec4 c=texture(uTex,vec3(vUV,uLayer));if(c.a<0.003){if(sa<0.003)discard;o=vec4(0.0,0.0,0.0,sa);return;}' +
    'if(uLit<0.001){o=c+vec4(0.0,0.0,0.0,sa)*(1.0-c.a);return;}' +
    'highp float fy=clamp(vQ.y,0.0,1.0)*' + (ROWS - 1).toFixed(1) + ';int i0=int(fy);int i1=min(i0+1,' + (ROWS - 1) + ');highp vec2 e=mix(uE[i0],uE[i1],fract(fy));' +
    'highp float cx=(e.x+e.y)*0.5,rr=max((e.y-e.x)*0.5,0.0001);highp float s=clamp((vQ.x-cx)/rr,-1.0,1.0);highp float th=asin(s);' +
    'vec3 rgb=c.rgb/c.a;' +
    // Dose/Tüte: Etikett gleitet auf der eigenen Rundung (Umriss bleibt der des Fotos).
    'if(uCyl>0.0&&rr>0.03){highp float t2=clamp(th-uYaw*uCyl,-1.52,1.52);highp float u2=cx+rr*sin(t2);vec4 c2=texture(uTex,vec3(uOff+vec2(u2,vQ.y)*uUV,uLayer));' +
    'rgb=mix(rgb,c2.rgb/max(c2.a,0.004),smoothstep(0.08,0.5,c2.a)*smoothstep(1.52,1.2,abs(th)));}' +
    // Glanzlicht (Dose: Band auf der Rundung, sonst schräg über das Foto) und Kantenlicht in der Shopfarbe.
    'float hb=uCyl>0.0?exp(-pow((th-uLx)/0.3,2.0)):exp(-pow((vQ.x*0.8+vQ.y*0.5-uSheen)/0.13,2.0));' +
    'float rim=smoothstep(0.8,1.0,abs(s))*smoothstep(0.0,0.4,-s*uLx);' +
    'rgb=rgb+(1.0-rgb)*hb*0.17*uLit+uAcc*rim*0.16*uLit;' +
    'o=vec4(rgb*c.a,c.a)+vec4(0.0,0.0,0.0,sa)*(1.0-c.a);}';

  var pause = function () { return new Promise(function (r) { if (window.scheduler && scheduler.yield) scheduler.yield().then(r, r); else setTimeout(r, 0); }); };
  // CSS ease-in-out = cubic-bezier(.42,0,.58,1): damit die 3D-Produkte exakt wie das Standbild schweben (kein Sprung bei Übergabe oder Rückfall).
  var bez = function (x) { var t = x, i, a, d; for (i = 0; i < 6; i++) { a = 3 * 0.42 * t * (1 - t) * (1 - t) + 3 * 0.58 * t * t * (1 - t) + t * t * t - x; d = 3 * 0.42 * (1 - t) * (1 - 3 * t) + 3 * 0.58 * t * (2 - 3 * t) + 3 * t * t; if (Math.abs(d) < 1e-6) break; t -= a / d; } return 3 * t * t * (1 - t) + t * t * t; };
  var hov = function (ms, dur) { var p = ((ms % dur) + dur) % dur / dur; return p < 0.5 ? bez(p * 2) : 1 - bez(p * 2 - 2 * 0.5); };
  var hex = function (h) { var n = parseInt(String(h || '').replace('#', '').slice(0, 6), 16); if (isNaN(n)) n = 0xd4ad57; return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  var med = function (a) { a = a.slice().sort(function (p, q) { return p - q; }); return a.length ? a[a.length >> 1] : 0; };

  // Umriss Zeile für Zeile aus dem Freisteller (linker und rechter Rand, 0..1). Damit gleitet das Etikett einer Dose genau auf ihrer eigenen Rundung.
  function edges(img, c2) {
    var sh = ROWS * 3, sw = Math.max(8, Math.round(img.naturalWidth * sh / img.naturalHeight));
    c2.canvas.width = sw; c2.canvas.height = sh; c2.clearRect(0, 0, sw, sh); c2.drawImage(img, 0, 0, sw, sh);
    var px = c2.getImageData(0, 0, sw, sh).data, L = [], R = [], y, i, out = new Float32Array(ROWS * 2);
    for (y = 0; y < sh; y++) {
      var l = -1, r = -1;
      for (i = 0; i < sw; i++) if (px[(y * sw + i) * 4 + 3] > 128) { if (l < 0) l = i; r = i; }
      L[y] = l < 0 ? 0.5 : l / sw; R[y] = l < 0 ? 0.5 : (r + 1) / sw;
    }
    for (y = 0; y < ROWS; y++) {
      var ls = [], rs = [];
      for (i = y * 3 - 3; i <= y * 3 + 5; i++) { var j = Math.min(sh - 1, Math.max(0, i)); ls.push(L[j]); rs.push(R[j]); }
      out[y * 2] = med(ls); out[y * 2 + 1] = med(rs);
    }
    return out;
  }
  // Rz * Rx * Ry (Spalten, für uniformMatrix3fv)
  var rot = function (rx, ry, rz) {
    var cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
    var a = [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]; // Rx*Ry
    var m = [], c;
    for (c = 0; c < 3; c++) { var x = a[c * 3], y = a[c * 3 + 1], z = a[c * 3 + 2]; m.push(cz * x - sz * y, sz * x + cz * y, z); }
    return m;
  };

  function start(hero, layer) {
    var st = window.__ed3d = { state: 'init', dpr: 0, frames: 0, t0: performance.now(), v: 'foto' };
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
    try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false }); } catch (e) {}
    if (!gl) return fail('kein WebGL2');
    var coarse = matchMedia('(pointer: coarse)').matches, HOLD = /[?&]ed3dhold/.test(location.search); // HOLD: nur zum Prüfen der Übergabe (Ruhelage)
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
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    layer.appendChild(canvas);
    all.forEach(function (im) { im.classList.add('is-gl'); });

    var prog, U, imgs = all, n = all.length, LAYER, acc = hex(hero.dataset.color);
    var uv = [];
    var prm = imgs.map(function (im, i) {
      var o = im.parentNode, flat = o.hasAttribute('data-flat'), ar = parseFloat(o.dataset.ar) || (im.naturalWidth / im.naturalHeight);
      var bar = flat && ar > 1.4;
      // cyl: wie stark das Bild als Rundung gleitet (Dose 1, Tüte leicht, Riegel gar nicht). tilt: echte Neigung der Fotofläche (nur flache Produkte).
      return { flat: flat, bar: bar, cyl: flat ? (bar ? 0 : 0.35) : 1, amp: flat ? (bar ? 0.11 : 0.09) : 0.13, tilt: flat ? 1 : 0,
        par: [0.22, 0.3, 0.18, 0.34, 0.26, 0.2][i], pm: [10, -14, 8, -12, 16, -9][i], ph: i * 1.7 + 0.4, dir: i % 2 ? -1 : 1, va: 0, a: 0, anim: null, dur: 7000, hy: 0, e: null };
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
      U = {}; ['uView', 'uC', 'uS', 'uR', 'uUV', 'uOff', 'uSh', 'uTex', 'uLayer', 'uLit', 'uYaw', 'uCyl', 'uLx', 'uSheen', 'uAcc', 'uBlur', 'uE'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
      gl.uniform1i(U.uTex, 0); gl.uniform3fv(U.uAcc, acc);
      // Eine Fläche (2 Dreiecke) für alles: Schatten und Foto. Die Perspektive stimmt pro Pixel (GPU-Interpolation).
      var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5]), gl.STATIC_DRAW);
      var aLoc = gl.getAttribLocation(prog, 'aP');
      gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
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
        var s = Math.min(1, (LAYER / 1.22) / Math.max(need[i][0], need[i][1])), w = Math.max(1, Math.floor(need[i][0] * s)), h = Math.max(1, Math.floor(need[i][1] * s));
        tmp.width = w; tmp.height = h;
        cx.clearRect(0, 0, w, h); cx.imageSmoothingQuality = 'high'; cx.drawImage(imgs[i], 0, 0, w, h);
        // Mittig mit Rand ablegen: Der unscharfe Schatten braucht ringsum leere Fläche.
        var ox = (LAYER - w) >> 1, oy = (LAYER - h) >> 1;
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, ox, oy, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, tmp);
        uv[i] = [w / LAYER, h / LAYER, h, ox / LAYER, oy / LAYER];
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
      // Umrisse einmalig messen (klein, 144 Zeilen je Bild).
      var c2 = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      imgs.forEach(function (im, i) { prm[i].e = edges(im, c2); });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      return pause();
    }).then(function () {
      // Lage der Produkte: einmal messen (und bei echter Größenänderung), nie beim Scrollen.
      var G = [];
      var layout = function () {
        geo(); size();
        imgs.forEach(function (im, i) {
          var o = im.parentNode, vis = o.style.display !== 'none' && im.offsetWidth > 0, q = prm[i], wp = im.offsetWidth, hp = im.offsetHeight;
          var g = G[i] = { vis: vis, x: o.offsetLeft, y: o.offsetTop - top, wp: wp, hp: hp, rz: -(parseFloat(im.style.rotate) || 0) };
          q.hy = 0.035 * hp; q.sn = Math.sin(-g.rz); q.cs = Math.cos(-g.rz);
          g.F = Math.max(wp, hp) * 5.5;
          // Schatten-Unschärfe als Mip-Stufe: ca. 6 % der Produkthöhe.
          g.blur = Math.max(0, Math.log2(Math.max(1, uv[i][2] * 0.03)));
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
        prm.forEach(function (q, i) { q.va += vel * 0.0011 * (i % 2 ? 0.85 : 1); });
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
      var draw = function () {
        gl.clear(gl.COLOR_BUFFER_BIT);
        for (var i = 0; i < n; i++) {
          var g = G[i], p = PO[i], q = prm[i];
          if (!g.vis || !p) continue;
          gl.uniform4f(U.uC, g.x + p.dx, g.y + p.dy, g.F, 1);
          gl.uniform2f(U.uS, g.wp, g.hp);
          gl.uniformMatrix3fv(U.uR, false, p.R);
          gl.uniform2f(U.uUV, uv[i][0], uv[i][1]); gl.uniform2f(U.uOff, uv[i][3], uv[i][4]);
          gl.uniform1f(U.uLayer, i);
          gl.uniform4f(U.uSh, p.sx / Math.max(1, g.wp), p.sy / Math.max(1, g.hp), p.sa, 0); gl.uniform1f(U.uBlur, g.blur);
          gl.uniform1f(U.uLit, p.lit); gl.uniform1f(U.uYaw, p.yaw); gl.uniform1f(U.uCyl, q.cyl); gl.uniform1f(U.uLx, p.lx); gl.uniform1f(U.uSheen, p.sh);
          gl.uniform2fv(U.uE, q.e);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
      };
      var pose = function (ms) {
        for (var i = 0; i < n; i++) {
          var q = prm[i], g = G[i], off = Math.min(sy, H) * q.par * w;
          var hy = q.noHover ? 0 : -q.hy * hov(ms - q.base, q.dur); // CSS: translateY im gedrehten Bild
          var fl = w * Math.sin(t * 0.9 + q.ph * 1.3);
          var p = PO[i] || (PO[i] = {});
          p.dx = -hy * q.sn + w * mxS * q.pm; p.dy = hy * q.cs + w * 4 * fl - off;
          p.lit = w;
          var sw = Math.tanh(q.a) * 0.14; // Schwung aus Wischen und Scrollen, weich begrenzt
          var yaw = w * (q.amp * Math.sin(t * 0.42 + q.ph) + mxS * 0.12) + sw;
          var pitch = w * (0.035 * Math.sin(t * 0.5 + q.ph * 1.3) + myS * 0.07) * (q.tilt ? 1 : 0.5);
          var rz = g.rz * (1 - 0.12 * w) + w * 0.02 * Math.sin(t * 0.6 + q.ph);
          p.yaw = yaw;
          p.R = rot(pitch, q.tilt ? yaw * 0.9 : 0, rz);
          // Glanzlicht wandert langsam (Dose: über die Rundung, sonst schräg über das Foto) und folgt der Drehung.
          p.lx = 0.45 + 0.45 * Math.sin(t * 0.27 + q.ph) + yaw * 1.5;
          p.sh = 0.62 + 0.75 * Math.sin(t * 0.23 + q.ph) + yaw * 2;
          // Schatten: nach unten versetzt, weiter weg und heller, wenn das Produkt höher schwebt.
          var lift = 0.5 + 0.5 * (q.noHover ? 0 : hov(ms - q.base, q.dur)) + 0.25 * fl;
          p.sx = w * (mxS * -6 + 2); p.sy = w * g.hp * (0.035 + 0.02 * lift); p.sa = w * (0.42 - 0.1 * lift);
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
        if (soft) { canvas.style.transition = 'opacity .35s linear'; canvas.style.opacity = '0'; setTimeout(function () { gl.clear(gl.COLOR_BUFFER_BIT); }, 400); }
        else { canvas.style.opacity = '0'; gl.clear(gl.COLOR_BUFFER_BIT); }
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
          q.va += sVel * 0.0012 * dt * (i % 2 ? -1 : 1) * (1 + 0.12 * i); // Scrollen gibt etwas Schwung
          q.va += -q.a * 30 * dt; q.va *= Math.exp(-3.6 * dt); q.a += q.va * dt; // Feder: schwingt weich zurück
          if (failing) q.a *= Math.exp(-6 * dt);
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
        if (failing && wake < 0.004 && prm.every(function (q) { return Math.abs(q.va) < 0.05; })) {
          prm.forEach(function (q) { q.a = 0; q.va = 0; });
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
        // Übergabe: Canvas zeigt die Ruhelage (deckt sich mit dem Foto) und blendet in 0,35 s über das Standbild; danach Standbild aus.
        // Erst dann setzen Neigung, Glanz und Schatten weich ein (ca. 1,5 s).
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
