// ED24 Hero 3D "schlank": reines WebGL2, kein three.js. 1 Canvas, 1 Geometrie, Instancing (1 Draw-Call), 1 Textur-Array.
// Texturen kommen aus den schon geladenen Standbildern (kein zweiter Download). Ruhepose = Standbild.
// Ablauf: unsichtbar aufwärmen -> Canvas zeigt Ruhepose, Standbilder aus (im selben Bild) -> Bewegung setzt weich ein.
// Selbstschutz: Bildzeiten messen, Auflösung stufenweise senken, zuletzt weich zurück zum Standbild.
(function () {
  var MAXI = 6, SEG = 16, ROWS = 32, PV = ROWS / 2;
  var VS = '#version 300 es\nprecision highp float;in vec3 aP;uniform vec2 uView;uniform vec4 uRect[' + MAXI + '];uniform vec4 uShape[' + MAXI + '];uniform vec4 uAnim[' + MAXI + '];uniform vec2 uUV[' + MAXI + '];uniform vec4 uProf[' + MAXI * PV + '];out vec3 vT;out vec3 vN;out vec3 vN0;' +
    'vec2 sp(float c,float e){return vec2(sign(c)*pow(abs(c),e),sign(c)*pow(abs(c),2.0-e));}' +
    'void main(){int i=gl_InstanceID;vec4 R=uRect[i],S=uShape[i],A=uAnim[i];float e=2.0/S.x;vec2 sx=sp(sin(aP.x),e),cz=sp(cos(aP.x),e);int row=int(aP.y+0.5);vec4 P=uProf[i*' + PV + '+row/2];vec2 pr=(row%2==0)?P.xy:P.zw;' +
    'float v=aP.y/' + (ROWS - 1) + '.0;float r=max(pr.y,0.002);float u=pr.x+sx.x*r;vec3 p=vec3((u-0.5)*R.z,(0.5-v)*R.w,cz.x*r*R.z*S.y);vec3 n=normalize(vec3(sx.y,0.0,cz.y/S.y));vT=vec3(u*uUV[i].x,v*uUV[i].y,S.w);' +
    'float cy=cos(A.x),sy=sin(A.x);vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);vec3 m=vec3(n.x*cy+n.z*sy,0.0,-n.x*sy+n.z*cy);float rz=-(S.z+A.w),cr=cos(rz),sr=sin(rz);vec2 xy=vec2(q.x*cr-q.y*sr,q.x*sr+q.y*cr);' +
    'vN=vec3(m.x*cr,m.x*sr,m.z);float r0=-S.z,c0=cos(r0),s0=sin(r0);vN0=vec3(n.x*c0,n.x*s0,n.z);vec2 px=vec2(R.x+A.y+xy.x,R.y+A.z-xy.y);gl_Position=vec4(px.x/uView.x*2.0-1.0,1.0-px.y/uView.y*2.0,0.0,1.0);}';
  var FS = '#version 300 es\nprecision mediump float;precision mediump sampler2DArray;uniform sampler2DArray uTex;uniform float uLit;in vec3 vT;in vec3 vN;in vec3 vN0;out vec4 o;const vec3 L=vec3(-0.45,0.35,0.82);' +
    'float lam(vec3 n){return max(dot(normalize(n),L),0.0);}float spc(vec3 n){vec3 h=normalize(L+vec3(0.0,0.0,1.0));return pow(max(dot(normalize(n),h),0.0),28.0);}' +
    'void main(){vec4 c=texture(uTex,vT,-0.5);if(c.a<0.003)discard;float sh=1.0+uLit*0.8*(lam(vN)-lam(vN0));float hi=uLit*max(spc(vN)-spc(vN0),0.0)*0.3;o=vec4(c.rgb*sh+hi*c.a,c.a);}';

  var pause = function () { return new Promise(function (r) { if (window.scheduler && scheduler.yield) scheduler.yield().then(r, r); else setTimeout(r, 0); }); };
  // CSS ease-in-out = cubic-bezier(.42,0,.58,1): damit die 3D-Produkte exakt wie das Standbild schweben (kein Sprung bei Übergabe oder Rückfall).
  var bez = function (x) { var t = x, i, a, d; for (i = 0; i < 6; i++) { a = 3 * 0.42 * t * (1 - t) * (1 - t) + 3 * 0.58 * t * t * (1 - t) + t * t * t - x; d = 3 * 0.42 * (1 - t) * (1 - 3 * t) + 3 * 0.58 * t * (2 - 3 * t) + 3 * t * t; if (Math.abs(d) < 1e-6) break; t -= a / d; } return 3 * t * t * (1 - t) + t * t * t; };
  var hov = function (ms, dur) { var p = ((ms % dur) + dur) % dur / dur; return p < 0.5 ? bez(p * 2) : 1 - bez(p * 2 - 2 * 0.5); };

  function start(hero, layer) {
    var st = window.__ed3d = { state: 'init', dpr: 0, frames: 0, t0: performance.now() };
    var root = document.documentElement;
    var fail = function (why) { st.state = 'static'; st.why = why; if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas); return Promise.resolve(st); };
    var all = [].slice.call(layer.querySelectorAll('.ed24-poster__i')).filter(function (im) { return im.naturalWidth > 0 && im.parentNode.classList.contains('is-in'); }).slice(0, MAXI);
    var canvas = null;
    if (!all.length) return fail('keine Bilder');
    canvas = document.createElement('canvas');
    canvas.className = 'ed24-poster__gl';
    canvas.setAttribute('aria-hidden', 'true');
    var gl = null;
    try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false }); } catch (e) {}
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
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    layer.appendChild(canvas);
    all.forEach(function (im) { im.classList.add('is-gl'); });

    var prog, U, VCOUNT, imgs = all, n = all.length, LAYER;
    var rect = new Float32Array(MAXI * 4), shape = new Float32Array(MAXI * 4), anim = new Float32Array(MAXI * 4), uv = new Float32Array(MAXI * 2);
    var prm = imgs.map(function (im, i) {
      var o = im.parentNode, flat = o.hasAttribute('data-flat'), ar = parseFloat(o.dataset.ar) || (im.naturalWidth / im.naturalHeight);
      // Querschnitt: Dose rund (p 2), Riegel sehr flach, Karton eckig. Parallaxe je Produkt leicht verschieden.
      return { p: flat ? 4 : 2, d: flat ? (ar > 1.4 ? 0.22 : 0.4) : 1, par: [0.22, 0.3, 0.18, 0.34, 0.26, 0.2][i], ph: i * 1.7 + 0.4, a: 0, va: 0, anim: null, dur: 7000, hy: 0 };
    });

    return new Promise(function (r) { requestAnimationFrame(function () { setTimeout(r, 0); }); }).then(function () {
      var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      var pc = gl.getExtension('KHR_parallel_shader_compile');
      var wait = function () { return pc && !gl.getProgramParameter(prog, pc.COMPLETION_STATUS_KHR) ? new Promise(function (r) { setTimeout(r, 16); }).then(wait) : Promise.resolve(); };
      return wait();
    }).then(function () {
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('Shader');
      gl.useProgram(prog);
      U = {}; ['uProf', 'uView', 'uRect', 'uShape', 'uAnim', 'uUV', 'uLit', 'uTex'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
      gl.uniform1i(U.uTex, 0);
      // Eine Geometrie für alle: zwei Halbschalen (vorn/hinten)
      var v = [], side, k, rr, p0, a0, a1;
      for (side = 1; side >= -1; side -= 2) {
        p0 = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        for (k = 0; k < SEG; k++) {
          a0 = p0 + Math.PI * k / SEG; a1 = p0 + Math.PI * (k + 1) / SEG;
          for (rr = 0; rr < ROWS - 1; rr++) v.push(a0, rr, side, a0, rr + 1, side, a1, rr, side, a1, rr, side, a0, rr + 1, side, a1, rr + 1, side);
        }
      }
      var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
      var aLoc = gl.getAttribLocation(prog, 'aP');
      gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 3, gl.FLOAT, false, 0, 0);
      VCOUNT = v.length / 3;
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
        uv[i * 2] = w / LAYER; uv[i * 2 + 1] = h / LAYER;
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
      gl.uniform2fv(U.uUV, uv);
      return pause();
    }).then(function () {
      // Umriss je Zeile einmalig aus dem Foto lesen (128 x 32 px): daraus wird der Drehkörper.
      var prof = new Float32Array(MAXI * PV * 4), pc = document.createElement('canvas');
      pc.width = 128; pc.height = ROWS;
      var c2 = pc.getContext('2d', { willReadFrequently: true });
      imgs.forEach(function (im, i) {
        c2.clearRect(0, 0, 128, ROWS); c2.drawImage(im, 0, 0, 128, ROWS);
        var d = c2.getImageData(0, 0, 128, ROWS).data, r, x, l, rr;
        for (r = 0; r < ROWS; r++) {
          l = -1; rr = -1;
          for (x = 0; x < 128; x++) if (d[(r * 128 + x) * 4 + 3] > 90) { if (l < 0) l = x; rr = x; }
          prof[i * PV * 4 + r * 2] = l < 0 ? 0.5 : (l + rr + 1) / 256;
          prof[i * PV * 4 + r * 2 + 1] = l < 0 ? 0 : (rr - l + 1) / 256 + 0.004;
        }
      });
      gl.uniform4fv(U.uProf, prof);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW);
      return pause();
    }).then(function () {
      // Lage der Produkte: einmal messen (und bei echter Größenänderung), nie beim Scrollen.
      var layout = function () {
        geo(); size();
        imgs.forEach(function (im, i) {
          var o = im.parentNode, vis = o.style.display !== 'none' && im.offsetWidth > 0;
          rect[i * 4] = o.offsetLeft; rect[i * 4 + 1] = o.offsetTop - top;
          rect[i * 4 + 2] = vis ? im.offsetWidth : 0; rect[i * 4 + 3] = vis ? im.offsetHeight : 0;
          shape[i * 4] = prm[i].p; shape[i * 4 + 1] = prm[i].d; shape[i * 4 + 2] = parseFloat(im.style.rotate) || 0; shape[i * 4 + 3] = i;
          prm[i].hy = 0.035 * (im.offsetHeight || 0); prm[i].sn = Math.sin(shape[i * 4 + 2]); prm[i].cs = Math.cos(shape[i * 4 + 2]);
        });
        gl.uniform4fv(U.uRect, rect); gl.uniform4fv(U.uShape, shape); gl.uniform2f(U.uView, W, H);
      };
      layout();
      // Schwebe-Bewegung des Standbilds (CSS) übernehmen: gleiche Dauer, gleiche Phase.
      var now0 = performance.now();
      imgs.forEach(function (im, i) {
        var a = im.getAnimations ? im.getAnimations()[0] : null, q = prm[i];
        if (a && a.effect && a.effect.getComputedTiming) { q.anim = a; q.dur = +a.effect.getComputedTiming().duration || 7000; q.base = now0 - (+a.currentTime || 0); }
        else { q.dur = 7000; q.base = now0; q.noHover = true; }
      });

      var sy = window.scrollY, lastSy = sy, sVel = 0, mx = 0, mxS = 0, visible = true, running = false;
      var ctl = new AbortController(), O = { passive: true, signal: ctl.signal };
      addEventListener('scroll', function () { sy = window.scrollY; }, O);
      if (!coarse) hero.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') mx = e.clientX / W - 0.5; }, O);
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
        rT = setTimeout(function () { if (layer.offsetWidth !== lw || Math.abs(layer.offsetHeight - lh) > 1) { lw = layer.offsetWidth; lh = layer.offsetHeight; layout(); if (!running) draw(w); } }, 180);
      }, O);

      var t = 0, wake = 0, w = 0, handT = 0, last = 0, ft = [], lowerAt = 0, failing = false;
      var draw = function (lit) {
        gl.uniform4fv(U.uAnim, anim); gl.uniform1f(U.uLit, lit);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, VCOUNT, n);
      };
      var pose = function (ms) {
        for (var i = 0; i < n; i++) {
          var q = prm[i], off = Math.min(sy, H) * q.par * w;
          var hy = q.noHover ? 0 : -q.hy * hov(ms - q.base, q.dur); // CSS: translateY im gedrehten Bild

          var sway = 0.34 * Math.sin(t * 0.6 + q.ph) + mxS * 0.7;
          var ang = Math.tanh(sway + q.a); // weich begrenzt (±57°): die gespiegelte Rückseite bleibt verborgen
          anim[i * 4] = w * ang;
          anim[i * 4 + 1] = -hy * q.sn;
          anim[i * 4 + 2] = hy * q.cs + w * (5 * Math.sin(t * 0.9 + q.ph * 1.3)) - off;
          anim[i * 4 + 3] = w * (0.04 * Math.sin(t * 0.7 + q.ph) + Math.max(-0.08, Math.min(0.08, sVel * 0.00002)) * (i % 2 ? 1 : -1));
        }
      };
      var kick = function () {
        if (running || st.state !== 'live' || !visible || document.hidden) return;
        running = true; last = performance.now(); requestAnimationFrame(frame);
      };
      var toStill = function () {
        // Standbild übernimmt: CSS-Schweben auf dieselbe Phase setzen, dann Bilder zeigen und Canvas leeren (im selben Bild).
        var now = performance.now();
        prm.forEach(function (q) { if (q.anim) try { q.anim.currentTime = ((now - q.base) % q.dur + q.dur) % q.dur; } catch (e) {} });
        layer.classList.remove('is-3d'); root.classList.remove('ed24-3d');
        gl.clear(gl.COLOR_BUFFER_BIT);
      };
      var frame = function (now) {
        if (!visible || document.hidden || st.state !== 'live') { running = false; return; }
        var raw = now - last; last = now;
        var dt = Math.min(raw, 50) / 1000;
        t += dt;
        var target = failing || HOLD ? 0 : 1;
        wake += (target - wake) * Math.min(1, dt * (failing ? 5 : 1.4));
        w = wake * wake * (3 - 2 * wake);
        var ds = sy - lastSy; lastSy = sy;
        sVel += (ds / Math.max(dt, 0.001) - sVel) * Math.min(1, dt * 10);
        mxS += (mx - mxS) * Math.min(1, dt * 4);
        for (var i = 0; i < n; i++) {
          var q = prm[i];
          q.va += sVel * 0.0018 * dt * (i % 2 ? -1 : 1) * (1 + 0.12 * i); // Scrollen gibt Drehimpuls
          q.va += -q.a * 38 * dt; q.va *= Math.exp(-3.2 * dt); q.a += q.va * dt; // Feder: schwingt nach wie ein Drehteller
        }
        pose(now);
        draw(w);
        st.frames++;
        // Selbstschutz: Median der Bildzeiten. Zwischen 60 und 30 fps ruckelt es -> Auflösung runter. Feste 30 fps (Stromsparmodus) sind gleichmäßig und bleiben.
        if (now - handT > 1200 && !failing) {
          ft.push(raw); if (ft.length > 40) ft.shift();
          if (ft.length === 40 && now - lowerAt > 1500) {
            var s = ft.slice().sort(function (a, b) { return a - b; }), med = s[20], spread = s[34] - s[6];
            var capped30 = med > 30 && med < 37 && spread < 6;
            if (!capped30 && med > 21 && dpr > 0.76) { dpr = med > 45 ? 0.75 : Math.max(0.75, dpr - 0.25); size(); lowerAt = now; ft.length = 0; }
            else if (med > 45 && dpr <= 0.76) { failing = true; st.failing = Math.round(now); }
          }
        }
        if (failing && wake < 0.004) {
          w = 0; pose(now); draw(0);
          toStill(); st.state = 'static-fallback';
          try { sessionStorage.setItem('ed24-3d-off', '1'); } catch (e) {}
          ctl.abort(); io.disconnect(); running = false; return;
        }
        requestAnimationFrame(frame);
      };
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); toStill(); st.state = 'lost'; ctl.abort(); io.disconnect(); });

      // Aufwärmen: unsichtbar zeichnen, dann übergeben, sobald 120 ms nicht gescrollt wurde und der Hero im Bild ist.
      w = 0; pose(performance.now()); draw(0); gl.clear(gl.COLOR_BUFFER_BIT);
      st.state = 'warm';
      var quiet = performance.now(), seen = window.scrollY;
      var tryHand = function (now) {
        if (window.scrollY !== seen) { seen = window.scrollY; quiet = now; }
        if (now - quiet < 120 || !visible || document.hidden) { requestAnimationFrame(tryHand); return; }
        w = 0; sy = lastSy = window.scrollY; pose(now); draw(0);
        layer.classList.add('is-3d'); root.classList.add('ed24-3d'); // Ruhepose im Canvas + Standbilder aus, im selben Bild
        st.state = 'live'; st.handoff = performance.now(); handT = st.handoff;
        running = false;
        requestAnimationFrame(kick);
      };
      requestAnimationFrame(tryHand);
      return st;
    }).catch(function (e) { return fail(String(e && e.message || e)); });
  }
  window.ed24Hero3d = { start: start };
})();
