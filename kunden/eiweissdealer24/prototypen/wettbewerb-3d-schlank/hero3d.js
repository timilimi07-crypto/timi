// ED24 Hero 3D "schlank" – reines WebGL2, kein three.js.
// 1 Canvas, 1 gemeinsame Geometrie, Instancing (1 Draw-Call), 1 Textur-Array (WebP vom Shop-CDN, gleiche Datei wie das Standbild).
// Ruhepose = Standbild, Pixel für Pixel. Alle Bewegung über Uniforms, kein Buffer-Upload pro Bild.
const MAXI = 6, LAYER = 512, SEG = 18, ROWS = 32, PV = ROWS / 2;

const VS = `#version 300 es
precision highp float;
in vec3 aP;                 // x: Winkel phi, y: Zeile (0 oben .. ROWS-1 unten), z: Seite (+1 vorn, -1 hinten)
uniform vec2 uView;         // Canvasgröße in CSS-px
uniform vec4 uRect[${MAXI}];   // Mitte x,y (px), Breite, Höhe
uniform vec4 uShape[${MAXI}];  // Exponent p, Tiefe/Breite, Ruhe-Drehung z (rad), Layer
uniform vec4 uAnim[${MAXI}];   // Drehung y, dx, dy, zusätzliche Drehung z
uniform vec2 uUV[${MAXI}];     // genutzter Teil der 512er-Ebene
uniform vec4 uProf[${MAXI*16}]; // Umriss je Zeile aus dem Foto: Mitte u, halbe Breite u (2 Zeilen pro vec4)
out vec3 vT; out vec3 vN; out vec3 vN0;
vec2 sp(float c, float e){ return vec2(sign(c)*pow(abs(c), e), sign(c)*pow(abs(c), 2.0-e)); }
void main(){
  int i = gl_InstanceID;
  vec4 R = uRect[i], S = uShape[i], A = uAnim[i];
  float e = 2.0 / S.x;
  vec2 sx = sp(sin(aP.x), e), cz = sp(cos(aP.x), e);
  int row = int(aP.y + 0.5);
  vec4 P = uProf[i * ${PV} + row / 2];
  vec2 pr = (row % 2 == 0) ? P.xy : P.zw;        // Drehkörper nach dem echten Umriss (Lathe)
  float v = aP.y / ${ROWS - 1}.0;
  float r = max(pr.y, 0.002);
  float u = pr.x + sx.x * r;                       // Planare Projektion; Rückseite gespiegelt = nahtlos
  vec3 p = vec3((u - 0.5) * R.z, (0.5 - v) * R.w, cz.x * r * R.z * S.y);
  vec3 n = normalize(vec3(sx.y, 0.0, cz.y / S.y));
  vT = vec3(u * uUV[i].x, v * uUV[i].y, S.w);
  float cy = cos(A.x), sy = sin(A.x);
  vec3 q = vec3(p.x*cy + p.z*sy, p.y, -p.x*sy + p.z*cy);
  vec3 m = vec3(n.x*cy + n.z*sy, 0.0, -n.x*sy + n.z*cy);
  float rz = -(S.z + A.w), cr = cos(rz), sr = sin(rz);
  vec2 xy = vec2(q.x*cr - q.y*sr, q.x*sr + q.y*cr);
  vN = vec3(m.x*cr, m.x*sr, m.z);
  float r0 = -S.z, c0 = cos(r0), s0 = sin(r0);
  vN0 = vec3(n.x*c0, n.x*s0, n.z);
  vec2 px = vec2(R.x + A.y + xy.x, R.y + A.z - xy.y);
  gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
}`;

const FS = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray uTex;
uniform float uLit;
in vec3 vT; in vec3 vN; in vec3 vN0;
out vec4 o;
const vec3 L = vec3(-0.45, 0.35, 0.82);
float lam(vec3 n){ return max(dot(normalize(n), L), 0.0); }
float spc(vec3 n){ vec3 h = normalize(L + vec3(0.0, 0.0, 1.0)); return pow(max(dot(normalize(n), h), 0.0), 28.0); }
void main(){
  vec4 c = texture(uTex, vT, -0.6);
  if (c.a < 0.003) discard;
  // Licht nur als Abweichung von der Ruhepose: in Ruhe exakt das Foto
  float sh = 1.0 + uLit * 0.8 * (lam(vN) - lam(vN0));
  float hi = uLit * max(spc(vN) - spc(vN0), 0.0) * 0.32;
  o = vec4(c.rgb * sh + hi * c.a, c.a);
}`;

// Kurz an den Browser abgeben, damit nie eine lange Aufgabe entsteht (Tippen/Scrollen bleibt frei)
const pause = () => (window.scheduler && scheduler.yield) ? scheduler.yield() : new Promise(r => setTimeout(r, 0));

export async function start(hero, opts = {}) {
  const imgs = [...hero.querySelectorAll('img[data-3d]')].filter(im => im.offsetWidth > 0).slice(0, MAXI);
  const canvas = hero.querySelector('canvas[data-3d]');
  const st = (window.__ed3d = { state: 'init', dpr: 0, frames: 0, n: imgs.length, t0: performance.now() });
  if (!imgs.length || !canvas) return fail('keine Bilder');
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!gl) return fail('kein WebGL2');

  const isPhone = matchMedia('(pointer: coarse)').matches || innerWidth < 820;
  const qs = new URLSearchParams(location.search), qd = +qs.get('dpr'), HOLD = qs.has('hold'), PROBE = qs.has('probe'), STRESS = +qs.get('stress') || 0; // stress=ms: simuliert ein schwaches Gerät
  const PX = new Uint8Array(4); // nur zum Messen
  const DPR_MAX = qd || Math.min(devicePixelRatio || 1, isPhone ? 1.5 : 2);
  let dpr = DPR_MAX;
  // Leere, durchsichtige Fläche sofort zeigen: Der erste Auftritt eines WebGL-Canvas kostet einmalig Zeit –
  // das passiert jetzt, solange noch das Standbild steht, nicht erst bei der Übergabe.
  canvas.width = Math.round(hero.clientWidth * dpr); canvas.height = Math.round(canvas.offsetHeight * dpr);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));

  // Programm
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  const T = st.tm = {}, mk = k => (T[k] = +(performance.now() - st.t0).toFixed(1));
  gl.linkProgram(prog);
  const pc0 = gl.getExtension('KHR_parallel_shader_compile');  // Shader im Hintergrund übersetzen
  if (pc0) while (!gl.getProgramParameter(prog, pc0.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 16));
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fail('Shader: ' + gl.getProgramInfoLog(prog));
  mk('link'); gl.useProgram(prog);
  const U = n => gl.getUniformLocation(prog, n);
  const uProf = U('uProf'), uView = U('uView'), uRect = U('uRect'), uShape = U('uShape'), uAnim = U('uAnim'), uUV = U('uUV'), uLit = U('uLit');
  gl.uniform1i(U('uTex'), 0);

  // Eine Geometrie für alle: zwei Halbschalen (vorn/hinten), je SEG Segmente, nur oben/unten
  const v = [];
  for (const side of [1, -1]) {
    const p0 = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    for (let k = 0; k < SEG; k++) {
      const a0 = p0 + Math.PI * k / SEG, a1 = p0 + Math.PI * (k + 1) / SEG;
      for (let r = 0; r < ROWS - 1; r++)
        v.push(a0, r, side, a0, r + 1, side, a1, r, side, a1, r, side, a0, r + 1, side, a1, r + 1, side);
    }
  }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'aP');
  gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 3, gl.FLOAT, false, 0, 0);
  const VCOUNT = v.length / 3;

  // Textur-Array aus den schon decodierten <img> (gleiche URL -> kein zweiter Download)
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.log2(LAYER) + 1, gl.RGBA8, LAYER, LAYER, imgs.length);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const uv = new Float32Array(MAXI * 2);
  await pause();
  for (let i = 0; i < imgs.length; i++) {           // ein Bild pro Aufgabe
    const im = imgs[i], w = Math.min(LAYER, im.naturalWidth), h = Math.min(LAYER, im.naturalHeight);
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, im);
    uv[i * 2] = w / LAYER; uv[i * 2 + 1] = h / LAYER;
    await pause();
  }
  mk('upload'); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); mk('mips'); await pause();
  // Umriss je Zeile einmalig aus dem Foto lesen (128 x 32 px, < 1 ms)
  const prof = new Float32Array(MAXI * PV * 4), pc = document.createElement('canvas');
  pc.width = 128; pc.height = ROWS; const px2 = pc.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < imgs.length; i++) {
    const im = imgs[i];
    px2.clearRect(0, 0, 128, ROWS); px2.drawImage(im, 0, 0, 128, ROWS);
    const d = px2.getImageData(0, 0, 128, ROWS).data;
    for (let r = 0; r < ROWS; r++) {
      let l = -1, rr = -1;
      for (let x = 0; x < 128; x++) if (d[(r * 128 + x) * 4 + 3] > 90) { if (l < 0) l = x; rr = x; }
      const c = l < 0 ? 0.5 : (l + rr + 1) / 256, h = l < 0 ? 0 : (rr - l + 1) / 256 + 0.004;
      prof[i * PV * 4 + r * 2] = c; prof[i * PV * 4 + r * 2 + 1] = h;
    }
    await pause();
  }
  gl.uniform4fv(uProf, prof); mk('profil');
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform2fv(uUV, uv);

  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW);
  gl.clearColor(0, 0, 0, 0);

  // Lage: einmal messen (und bei echter Breitenänderung), nie im Scroll
  const rect = new Float32Array(MAXI * 4), shape = new Float32Array(MAXI * 4), anim = new Float32Array(MAXI * 4);
  const prm = imgs.map((im, i) => ({
    p: +im.dataset.p || 2, d: +im.dataset.d || 1, par: +im.dataset.par || 0.3, ph: i * 1.7 + 0.4,
    a: 0, va: 0, // Drehung y + Geschwindigkeit (Feder)
  }));
  let W = 0, H = 0;
  function layout() {
    W = hero.clientWidth; H = canvas.offsetHeight;
    imgs.forEach((im, i) => {
      rect.set([im.offsetLeft + im.offsetWidth / 2, im.offsetTop + im.offsetHeight / 2, im.offsetWidth, im.offsetHeight], i * 4);
      const r = parseFloat(getComputedStyle(im).transform === 'none' ? 0 : rotOf(im)) || 0;
      shape.set([prm[i].p, prm[i].d, r, i], i * 4);
    });
    gl.uniform4fv(uRect, rect); gl.uniform4fv(uShape, shape); gl.uniform2f(uView, W, H);
    size();
  }
  function rotOf(im) { // Ruhe-Drehung direkt aus der CSS-Matrix des Standbilds
    const m = getComputedStyle(im).transform.match(/matrix\(([^)]+)\)/);
    if (!m) return 0; const [a, b] = m[1].split(',').map(parseFloat); return Math.atan2(b, a);
  }
  function size() {
    const w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); st.dpr = dpr;
  }

  // Eingaben: nur Werte merken, keine Layout-Abfragen
  let sy = scrollY, lastSy = sy, sVel = 0, mx = 0, mxS = 0;
  addEventListener('scroll', () => { sy = scrollY; }, { passive: true });
  if (!isPhone) hero.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; }, { passive: true });
  let tx = null, tt = 0;
  hero.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { tx = e.clientX; tt = performance.now(); } }, { passive: true });
  hero.addEventListener('pointermove', e => {
    if (tx === null) return; const now = performance.now(), dx = e.clientX - tx;
    const vel = dx / Math.max(8, now - tt) * 1000;              // px/s
    prm.forEach((q, i) => { q.va += vel * 0.0011 * (i % 2 ? 0.85 : 1); });
    tx = e.clientX; tt = now;
  }, { passive: true });
  addEventListener('pointerup', () => { tx = null; }, { passive: true });
  addEventListener('pointercancel', () => { tx = null; }, { passive: true });
  // Android: Gyro ohne Nachfrage. iOS fragt nur nach Tipp, deshalb dort Wischen statt Gyro.
  let gy = 0;
  if (isPhone && typeof DeviceOrientationEvent !== 'undefined' && !DeviceOrientationEvent.requestPermission)
    addEventListener('deviceorientation', e => { if (e.gamma != null) gy = Math.max(-1, Math.min(1, e.gamma / 35)); }, { passive: true });

  // Sichtbarkeit: rendern nur wenn Hero im Bild und Tab aktiv
  let visible = true, running = false;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }, { rootMargin: '80px' }).observe(hero);
  document.addEventListener('visibilitychange', kick);
  new ResizeObserver(() => { if (hero.clientWidth !== W) layout(); }).observe(hero);

  layout(); await pause();

  // Aufwärmen: unsichtbar zeichnen (Shader übersetzt, Textur auf GPU), dann tauschen
  let t = 0, wake = 0, handT = 0, last = 0;
  const ft = []; let lowerAt = 0, failing = false;
  function draw(lit) {
    gl.uniform4fv(uAnim, anim); gl.uniform1f(uLit, lit);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, VCOUNT, imgs.length);
  }
  anim.fill(0); draw(0); gl.clear(gl.COLOR_BUFFER_BIT); mk('draw1');   // Aufwärmen, aber nichts zeigen
  st.state = 'warm';
  // Übergabe erst, wenn nicht gescrollt wird und der Hero sichtbar ist
  let quietSince = performance.now(), lastSeen = scrollY;
  function tryHand(now) {
    if (scrollY !== lastSeen) { lastSeen = scrollY; quietSince = now; }
    if (now - quietSince < 120 || !visible) return requestAnimationFrame(tryHand);
    const a0 = performance.now(); draw(0); T.draw2 = +(performance.now() - a0).toFixed(1);
    hero.classList.add('is-3d');                 // Ruhepose im Canvas + <img> aus – im selben Bild
    st.state = 'live'; st.handoff = performance.now(); handT = st.handoff;
    last = performance.now(); running = false;
    requestAnimationFrame(() => kick());
  }
  requestAnimationFrame(tryHand);

  function kick() {
    if (running || st.state !== 'live' || !visible || document.hidden) return;
    running = true; last = performance.now(); requestAnimationFrame(frame);
  }

  const MAXA = 1.0;
  function frame(now) {
    if (!visible || document.hidden || st.state !== 'live') { running = false; return; }
    if (STRESS) { const e = performance.now() + STRESS * (qs.has('fix') ? 1 : (dpr / DPR_MAX) ** 2); while (performance.now() < e); }
    const raw = now - last; last = now;
    const dt = Math.min(raw, 50) / 1000;        // Delta-Time, gedeckelt: kein Sprung nach Hängern
    t += dt;
    // Aufwachen über 1,6 s weich, beim Rückfall wieder auf 0
    const target = failing || HOLD ? 0 : 1;
    wake += (target - wake) * Math.min(1, dt * (failing ? 6 : 1.6));
    const w = wake * wake * (3 - 2 * wake);
    // Scroll-Tempo (px/s), geglättet
    const ds = sy - lastSy; lastSy = sy;
    sVel += (ds / Math.max(dt, 0.001) - sVel) * Math.min(1, dt * 10);
    mxS += ((mx + gy * 0.6) - mxS) * Math.min(1, dt * 4);
    for (let i = 0; i < imgs.length; i++) {
      const q = prm[i];
      // Scroll gibt Drehimpuls (Richtung je nach Spalte), Feder dreht zurück zur Vorderseite
      q.va += sVel * 0.0022 * dt * (i % 2 ? -1 : 1) * (1 + 0.12 * i);
      // Unterdämpfte Feder: die Dose schwingt nach wie auf einem Drehteller
      q.va += -q.a * 38 * dt;
      q.va *= Math.exp(-3.2 * dt);
      q.a += q.va * dt;
      const sway = 0.34 * Math.sin(t * 0.6 + q.ph) + mxS * 0.7;
      const ang = MAXA * Math.tanh((sway + q.a) / MAXA); // weich begrenzt: Rückseite (gespiegeltes Etikett) bleibt verborgen
      const off = Math.min(sy, H) * q.par;       // Parallaxe beim Rausscrollen
      anim[i * 4] = w * ang;
      anim[i * 4 + 1] = 0;
      anim[i * 4 + 2] = w * (7 * Math.sin(t * 0.9 + q.ph * 1.3) - off);
      anim[i * 4 + 3] = w * (0.05 * Math.sin(t * 0.7 + q.ph) + sVel * 0.00002 * (i % 2 ? 1 : -1));
    }
    if (PROBE) { const a = performance.now(); draw(w); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, PX); (st.gpu = st.gpu || []).push(performance.now() - a); }
    else draw(w);
    st.frames++;
    // Adaptiv: Bildzeiten (ungedeckelt) beobachten, DPR stufenweise senken, zuletzt Standbild
    if (now - handT > 1200) {
      ft.push(raw); if (ft.length > 40) ft.shift();
      if (ft.length === 40 && now - lowerAt > 1500) {
        const med = [...ft].sort((a, b) => a - b)[20];
        if (med > 24 && dpr > 0.76) { dpr = med > 40 ? 0.75 : Math.max(0.75, dpr - 0.25); size(); lowerAt = now; ft.length = 0; }
        else if (med > 40 && dpr <= 0.76 && !failing) { failing = true; st.failing = now; }
      }
    }
    if (failing && wake < 0.01) {                // zurück in Ruhepose -> unsichtbar zum Standbild
      hero.classList.remove('is-3d'); st.state = 'static-fallback';
      try { sessionStorage.setItem('ed24-3d-off', '1'); } catch (e) {}
      running = false; return;
    }
    requestAnimationFrame(frame);
  }

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); hero.classList.remove('is-3d'); st.state = 'lost'; });
  function fail(why) { st.state = 'static'; st.why = why; return null; }
  return st;
}
