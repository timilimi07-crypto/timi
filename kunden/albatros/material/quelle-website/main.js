import * as T from 'three';
import G from './glyphs.json';

/* ---------- Grundlagen ---------- */
const $ = (s, r = document) => r.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = $('#buehne'), canvas = $('#feld');
const FEST = stage.dataset.szene === 'fest';           // /feiern/: Abend, Lichterketten, gedeckte Tafel, kein Spiel
const TREES = innerWidth < 760 ? 180 : 230;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const seg = (p, a, b) => ease(clamp((p - a) / (b - a)));
const C = { fair: 0x1c7a43, green: 0x57b85f, rough: 0x15603f, letter: 0xffd02e, side: 0xe8890c, white: 0xffffff, red: 0xe2391f };

let rend;
try { rend = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.documentElement.classList.add('kein-gl'); dispatchEvent(new Event('ohne3d')); }
if (rend) start();

function start() {
  const small = () => innerWidth < 760, quer = () => innerWidth >= 560 && innerHeight <= 500;   // quer gehaltenes Handy, gleiche Grenze wie im CSS
  const basePR = () => Math.min(devicePixelRatio || 1, small() ? 1.6 : 1.75);
  rend.setPixelRatio(basePR());
  rend.shadowMap.enabled = true; rend.shadowMap.type = T.PCFSoftShadowMap; rend.shadowMap.autoUpdate = false;
  const scene = new T.Scene(); scene.background = FEST ? sky() : new T.Color(C.rough);
  if (FEST) scene.fog = new T.Fog(0x8a5a55, 60, 190);
  const cam = new T.PerspectiveCamera(30, 1, 1, 260);
  const hemi = new T.HemisphereLight(0xffffff, 0x6fa27c, 1.55);
  const sun = new T.DirectionalLight(0xfff3da, 2.3);
  sun.position.set(-22, 38, -10); sun.castShadow = true;
  sun.shadow.mapSize.set(small() ? 1024 : 2048, small() ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 24, bottom: -24, near: 1, far: 100 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
  const lamp = new T.PointLight(0xffb45c, 0, 70, 1.1); lamp.position.set(0, 12, 2);
  scene.add(hemi, sun, lamp);
  if (FEST) { const vorn = new T.DirectionalLight(0xffc58a, .75); vorn.position.set(8, 10, 30); scene.add(vorn); }   // Kerzenschein von vorn
  const M = (c, o) => new T.MeshLambertMaterial({ color: c, ...o });

  function sky() {
    const c = document.createElement('canvas'); c.width = 4; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
    [[0, '#101f42'], [.13, '#2b2d5c'], [.24, '#6d4468'], [.33, '#c2645a'], [.4, '#f39a55'], [.47, '#ffc873'], [1, '#ffc873']].forEach(k => g.addColorStop(...k));
    x.fillStyle = g; x.fillRect(0, 0, 4, 512); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }

  /* ---------- Rasen ---------- */
  function turf(stripes) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
    x.fillStyle = '#e6e6e6'; x.fillRect(0, 0, 512, 512);
    if (stripes) { x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 512); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = Math.random() < .5 ? 'rgba(0,40,20,.10)' : 'rgba(255,255,255,.16)'; x.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 5); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const tA = turf(true), tB = turf(false); tA.repeat.set(1 / 7, 1 / 7); tB.repeat.set(16, 16);
  const ground = new T.Mesh(new T.PlaneGeometry(200, 200), M(C.fair, { map: tB }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  /* ---------- Küstenwald als Rahmen ---------- */
  const trees = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), M(0xffffff, { flatShading: true }), TREES);
  trees.castShadow = trees.receiveShadow = true; scene.add(trees);
  function plant(w, zTop, zBot) {
    const o = new T.Object3D(), col = new T.Color(); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < TREES; i++) {
      const k = i % 5; let x, z; const sc = (1 + r() * 1.25) * (FEST ? (F.mob ? 2.6 : 1.7) : 1);
      if (k < 3) { x = (r() - .5) * (FEST ? 150 : 110); z = zTop - 2.6 - r() * (FEST ? 20 : 13) + (Math.abs(x) > w * .5 ? 2 : 0); }
      else { x = (r() < .5 ? -1 : 1) * (w / 2 + 3.6 + r() * 20); z = lerp(zTop, zBot + (FEST ? 4 : 26), r()); }
      o.position.set(x, sc * .7, z); o.scale.set(sc, sc * (1 + r() * .7), sc); o.rotation.y = r() * 6; o.updateMatrix(); trees.setMatrixAt(i, o.matrix);
      trees.setColorAt(i, FEST ? col.setHSL(.45 + r() * .09, .5, .035 + r() * .05) : col.setHSL(.40 + r() * .05, .62, .075 + r() * .075));
    }
    trees.instanceMatrix.needsUpdate = true; trees.instanceColor.needsUpdate = true;
  }

  /* ---------- Formen ---------- */
  const area = c => c.reduce((s, p, i) => { const q = c[(i + 1) % c.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const inside = (p, c) => { let r = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i][1] > p[1]) !== (c[j][1] > p[1]) && p[0] < (c[j][0] - c[i][0]) * (p[1] - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) r = !r; return r; };
  function glyphGeo(ch, S) {
    const cs = G[ch].c, big = Math.sign(area(cs.reduce((a, b) => Math.abs(area(a)) > Math.abs(area(b)) ? a : b)));
    const V = c => c.map(p => new T.Vector2(p[0] * S, p[1] * S));
    const outs = cs.filter(c => Math.sign(area(c)) === big), holes = cs.filter(c => Math.sign(area(c)) !== big);
    const shapes = outs.map(c => { const s = new T.Shape(V(c)); s.holes = holes.filter(h => inside(h[0], c)).map(h => new T.Path(V(h))); return s; });
    const g = new T.ExtrudeGeometry(shapes, { depth: 1.15, bevelEnabled: true, bevelSize: .07, bevelThickness: .12, bevelSegments: 2, curveSegments: 6 });
    g.rotateX(-Math.PI / 2); return g;
  }
  const rr = (x0, z0, x1, z1, r, S = T.Shape) => { const s = new S(); s.moveTo(x0 + r, z0); s.lineTo(x1 - r, z0); s.absarc(x1 - r, z0 + r, r, -Math.PI / 2, 0); s.lineTo(x1, z1 - r); s.absarc(x1 - r, z1 - r, r, 0, Math.PI / 2); s.lineTo(x0 + r, z1); s.absarc(x0 + r, z1 - r, r, Math.PI / 2, Math.PI); s.lineTo(x0, z0 + r); s.absarc(x0 + r, z0 + r, r, Math.PI, Math.PI * 1.5); return s; };

  const mats = { top: M(C.letter), side: M(C.side), white: M(C.white), red: M(C.red, { side: T.DoubleSide, emissive: 0x7a1a0c }), dark: new T.MeshBasicMaterial({ color: 0x0b2a22 }) };
  const course = new T.Group(); scene.add(course);
  let letters = [], segs = [], F = null, hole = new T.Vector2(), tee = new T.Vector2(), way = new T.Vector2(), fork = null, pennant = null, plate = null, kerb = null;
  const R = .44, S = 4;

  // Festwiese ohne Bahn: nur Rahmen, Wald und Schattenbereich
  function buildMeadow() {
    const mob = innerWidth / innerHeight < .95; F = { x0: mob ? -9 : -17, x1: mob ? 9 : 17, z0: -11, z1: 12, mob };
    plant(mob ? 24 : 40, -13, 14); Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 24, bottom: -30 }); sun.shadow.camera.updateProjectionMatrix(); dirty();
  }
  function buildCourse() {
    if (FEST) return buildMeadow();
    course.traverse(o => o.geometry && o.geometry.dispose()); course.clear(); letters = []; segs = [];
    const mob = innerWidth / innerHeight < .95, rows = mob ? ['ALBA', 'TROS'] : ['ALBATROS'], gap = .34;
    const wOf = r => [...r].reduce((s, c) => s + G[c].w * S + gap, -gap);
    const W = Math.max(...rows.map(wOf)) + 2.6, H = rows.length * S + (rows.length - 1) * 1.5, zTop = -H / 2 - 1.2, zBot = H / 2 + (mob ? 7 : 4);
    F = { x0: -W / 2, x1: W / 2, z0: zTop, z1: zBot, mob };
    rows.forEach((row, ri) => {
      let x = -wOf(row) / 2; const base = -H / 2 + S + ri * (S + 1.5);
      [...row].forEach(ch => {
        const w = G[ch].w * S;
        if (ch === 'O') hole.set(x + w / 2, base - S / 2);
        else {
          const m = new T.Mesh(glyphGeo(ch, S), [mats.top, mats.side]); m.position.set(x, .1, base); m.castShadow = m.receiveShadow = true;
          m.userData.i = letters.length; letters.push(m); course.add(m);
          G[ch].c.forEach(c => c.forEach((p, i) => { const q = c[(i + 1) % c.length]; segs.push([x + p[0] * S, base - p[1] * S, x + q[0] * S, base - q[1] * S]); }));
        }
        x += w + gap;
      });
    });
    const { x0, x1, z0, z1 } = F;
    segs.push([x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]);
    tee.set(x0 + 2.1, z1 - 1.75); way.set(hole.x, z1 - 1.6);
    // Spielfläche und Bande
    const surf = new T.Mesh(new T.ShapeGeometry(rr(x0, -z1, x1, -z0, .8), 8), M(C.green, { map: tA })); surf.rotation.x = -Math.PI / 2; surf.position.y = .05; surf.receiveShadow = true; course.add(surf);
    const ks = rr(x0 - .55, -z1 - .55, x1 + .55, -z0 + .55, 1.3); ks.holes.push(rr(x0, -z1, x1, -z0, .8, T.Path));
    kerb = new T.Mesh(new T.ExtrudeGeometry(ks, { depth: .5, bevelEnabled: true, bevelSize: .05, bevelThickness: .08, bevelSegments: 2, curveSegments: 8 }), mats.white);
    kerb.rotation.x = -Math.PI / 2; kerb.castShadow = kerb.receiveShadow = true; course.add(kerb);
    const spot = new T.Mesh(new T.RingGeometry(.72, .84, 40), new T.MeshBasicMaterial({ color: 0xffffff })); spot.rotation.x = -Math.PI / 2; spot.position.set(tee.x, .07, tee.y); course.add(spot);
    // Das O ist ein Teller, die Fahnenstange eine Gabel
    plate = new T.Group(); plate.position.set(hole.x, .06, hole.y); course.add(plate);
    const pr = [[0.62, .05], [1.25, .05], [1.42, .16], [2.05, .3], [2.1, .34], [2.02, .36], [1.4, .22], [1.22, .11], [.62, .1]].map(p => new T.Vector2(...p));
    const pl = new T.Mesh(new T.LatheGeometry(pr, 56), M(C.white, { side: T.DoubleSide })); pl.castShadow = pl.receiveShadow = true; plate.add(pl);
    const ring = new T.Mesh(new T.RingGeometry(1.8, 1.9, 64), new T.MeshLambertMaterial({ color: C.red })); ring.rotation.x = -Math.PI / 2; ring.position.y = .345; plate.add(ring);
    const cup = new T.Mesh(new T.CircleGeometry(.66, 36), mats.dark); cup.rotation.x = -Math.PI / 2; cup.position.y = .06; plate.add(cup);
    fork = makeFork(); plate.add(fork);
    plant(W, zTop, zBot);
    const sc = sun.shadow.camera; const e = Math.max(W / 2 + 4, 21); sc.left = -e; sc.right = e; sc.top = 20; sc.bottom = -34; sc.updateProjectionMatrix();
    resetBall();
  }
  function makeFork() {
    const g = new T.Group(), s = new T.Shape(), w = .52;
    s.moveTo(-.1, 0); s.lineTo(.1, 0); s.lineTo(.09, 3.7); s.quadraticCurveTo(w, 3.9, w, 4.4); s.lineTo(w - .04, 5.6);
    const tines = 4, tw = .15, gp = (2 * w - .08 - tines * tw) / (tines - 1); let x = w - .04;
    for (let i = 0; i < tines; i++) { s.lineTo(x, 5.6); s.lineTo(x - tw, 5.6); if (i < tines - 1) { s.lineTo(x - tw, 4.55); s.lineTo(x - tw - gp, 4.55); } x -= tw + gp; }
    s.lineTo(-w, 4.4); s.quadraticCurveTo(-w, 3.9, -.09, 3.7);
    const f = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .09, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }), M(0xf4f8f6)); f.castShadow = true; g.add(f);
    const pg = new T.PlaneGeometry(2.1, 1.25, 10, 1); pg.translate(1.05, 0, 0); const a = pg.attributes.position;
    for (let i = 0; i < a.count; i++) a.setY(i, a.getY(i) * (1 - a.getX(i) / 2.25)); pg.userData.x = Float32Array.from(a.array);
    pennant = new T.Mesh(pg, mats.red); pennant.position.set(.08, 3.0, .05); pennant.castShadow = true; g.add(pennant);
    g.rotation.set(-.12, .15, .1); return g;
  }

  /* ---------- Ball ---------- */
  function ballTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#c4cecb'; for (let r = 0; r < 9; r++) for (let i = 0; i < 18; i++) { x.beginPath(); x.ellipse(i * 14.2 + (r % 2) * 7, 8 + r * 14, 4 / Math.max(.35, Math.sin((8 + r * 14) / 128 * Math.PI)), 4, 0, 0, 7); x.fill(); }
    x.strokeStyle = '#e2391f'; x.lineWidth = 5; x.beginPath(); x.moveTo(40, 64); x.lineTo(92, 64); x.stroke();
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  const bt = ballTex(), bmat = M(0xffffff, { map: bt, emissive: 0x2a3330 });
  const ball = new T.Mesh(new T.SphereGeometry(R, 28, 18), bmat); ball.castShadow = true; if (!FEST) scene.add(ball);
  const B = { x: 0, z: 0, vx: 0, vz: 0, y: 0, on: true, moving: false, drop: 0 };
  let shots = 0, neueBahn = false, tast = false, holed = false, shown = false, queue = [], holedAt = 0;
  const MU = 8.5, DT = 1 / 240;
  function step(b, dt) {
    const v = Math.hypot(b.vx, b.vz); if (!v) return false;
    const n = Math.max(0, v - MU * dt); b.vx *= n / v; b.vz *= n / v; b.x += b.vx * dt; b.z += b.vz * dt; let hit = 0;
    for (const s of segs) {
      const dx = s[2] - s[0], dz = s[3] - s[1], t = clamp(((b.x - s[0]) * dx + (b.z - s[1]) * dz) / (dx * dx + dz * dz)), ex = b.x - s[0] - dx * t, ez = b.z - s[1] - dz * t, d = Math.hypot(ex, ez);
      if (d < R + .05 && d > 1e-5) { const nx = ex / d, nz = ez / d, vn = b.vx * nx + b.vz * nz; b.x += nx * (R + .05 - d); b.z += nz * (R + .05 - d); if (vn < 0) { b.vx -= 1.72 * vn * nx; b.vz -= 1.72 * vn * nz; hit = -vn; } }
    }
    const hx = hole.x - b.x, hz = hole.y - b.z, hd = Math.hypot(hx, hz);
    if (hd < 1.5 && n < 12) { b.vx += hx / hd * 16 * dt; b.vz += hz / hd * 16 * dt; }   // Tellermulde zieht leicht zur Mitte
    if (hd < .6 && n < 15) return 'loch';
    b.hit = hit; return n > .02;
  }
  function resetBall() { Object.assign(B, { x: tee.x, z: tee.y, vx: 0, vz: 0, moving: false, drop: 0 }); ball.visible = true; ball.scale.setScalar(1); ball.rotation.set(0, 0, 0); shots = 0; holed = false; shown = false; queue = []; ui(); dirty(); }
  const selbst = () => { shown = false; queue = []; };   // Wer selbst spielt, beendet das Vormachen
  function shoot(vx, vz) { if (B.moving || holed) return; neueBahn = false; shots++; B.vx = vx; B.vz = vz; B.moving = true; ui(); }
  const toward = (p, extra = 1) => { const dx = p.x - B.x, dz = p.y - B.z, d = Math.hypot(dx, dz), v = Math.sqrt(2 * MU * d) * extra; return [dx / d * v, dz / d * v]; };

  /* ---------- Ziellinie ---------- */
  const dots = new T.InstancedMesh(new T.CircleGeometry(.15, 14), new T.MeshBasicMaterial({ color: 0xffffff }), 22); dots.count = 0; dots.renderOrder = 2; scene.add(dots);
  const O = new T.Object3D();
  let aim = null; // {vx,vz}
  function setAim(a) {
    aim = a; if (!a) { dots.count = 0; return; }
    const b = { x: B.x, z: B.z, vx: a.vx, vz: a.vz }; let n = 0, acc = 0;
    for (let i = 0; i < 260 && n < 22; i++) { const x = b.x, z = b.z, r = step(b, DT); acc += Math.hypot(b.x - x, b.z - z); if (acc > .75) { acc = 0; O.position.set(b.x, .5, b.z); O.rotation.set(-Math.PI / 2, 0, 0); O.scale.setScalar(1 - n * .025); O.updateMatrix(); dots.setMatrixAt(n++, O.matrix); } if (!r || r === 'loch') break; }
    dots.count = n; dots.instanceMatrix.needsUpdate = true;
  }

  /* ---------- Albatros ---------- */
  const bird = new T.Group(); {
    const tri = (pts, idx, mat) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.castShadow = true; return m; };
    const wb = M(0x24343a, { side: T.DoubleSide }), wh = M(0xffffff, { side: T.DoubleSide });
    for (const s of [1, -1]) {
      bird.add(tri([[s * .3, .1, -.75], [s * 3.2, .55, -.95], [s * 3.2, .5, -.15], [s * .3, .1, .55]], [0, 1, 2, 0, 2, 3], wh));
      bird.add(tri([[s * 3.2, .55, -.95], [s * 6, .45, -.35], [s * 8.4, .1, .75], [s * 6, .4, .25], [s * 3.2, .5, -.15]], [0, 1, 4, 1, 3, 4, 1, 2, 3], wb));
    }
    const body = new T.Mesh(new T.SphereGeometry(1, 16, 12), wh); body.scale.set(.52, .46, 1.7); body.castShadow = true; bird.add(body);
    const head = new T.Mesh(new T.SphereGeometry(.42, 14, 10), wh); head.position.set(0, .12, -1.75); bird.add(head);
    const beak = new T.Mesh(new T.ConeGeometry(.16, .85, 8), M(0xf39a2b)); beak.rotation.x = -Math.PI / 2; beak.position.set(0, .06, -2.45); bird.add(beak);
    bird.add(tri([[-.3, .05, 1.3], [.3, .05, 1.3], [.5, .05, 2.3], [-.5, .05, 2.3]], [0, 1, 2, 0, 2, 3], wb));
    bird.visible = false; scene.add(bird);
  }
  let flight = 0;
  function poseBird(t) { // t 0..1 quer über den Platz
    bird.visible = t > 0 && t < 1; if (!bird.visible) return;
    const w = Math.max(F.x1, 14) + 16; bird.position.set(lerp(-w, w, t), 7.5 + Math.sin(t * 3.14) * 2, lerp(9, -7, t) - Math.sin(t * 3.14) * 2);
    bird.rotation.set(0, -Math.PI / 2 + .42, 0); bird.rotateZ(Math.sin(t * 7) * .22); bird.scale.setScalar(F.mob ? .75 : 1);
  }

  /* ---------- Festwiese: Tische, Gäste, Lichterketten ---------- */
  const MAXG = 100, fest = new T.Group(); scene.add(fest);
  const mTop = M(FEST ? 0xfff4e2 : C.letter, FEST ? { emissive: 0x2e1c0c } : {}), mLeg = M(FEST ? 0xf6dcb8 : C.side, FEST ? { emissive: 0x7a4c28 } : {});   // auf /feiern/ liegt eine Tischdecke
  const rT = new T.InstancedMesh(new T.CylinderGeometry(1.75, 1.75, .3, 40), mTop, 14), rF = new T.InstancedMesh(new T.CylinderGeometry(FEST ? 1.6 : .22, FEST ? 1.75 : .7, 1.1, FEST ? 28 : 16), mLeg, 14);
  const lT = new T.InstancedMesh(new T.BoxGeometry(1, .3, 2.3), mTop, 6), lF = new T.InstancedMesh(new T.BoxGeometry(1, 1.1, FEST ? 2.1 : .5), mLeg, 6);
  const plates = new T.InstancedMesh(new T.CylinderGeometry(.42, .3, .08, 24), M(0xffffff, { emissive: 0x4a4f58 }), MAXG), tees = new T.InstancedMesh(new T.CylinderGeometry(.34, .07, 1, 14), M(C.red, { emissive: 0x7a1a0c }), MAXG);
  const guests = new T.InstancedMesh(new T.SphereGeometry(R * 1.12, 18, 12), bmat, MAXG);
  [rT, rF, lT, lF, plates, tees, guests].forEach(m => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; fest.add(m); });
  // Tischschmuck: Kerzen, Blumen, Hüte und Blütenregen
  const MAXC = 60, candles = new T.InstancedMesh(new T.CylinderGeometry(.07, .08, .5, 8), M(0xfff8ea, { emissive: 0x8a5a20 }), MAXC);
  const flames = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ map: glowTex(), size: 2.1, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, fog: false }));
  flames.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(MAXC * 3), 3)); flames.frustumCulled = false;
  const flowers = new T.InstancedMesh(new T.IcosahedronGeometry(.2, 0), M(0xffffff, { flatShading: true, emissive: 0x2a1410 }), MAXC * 4);
  const hats = new T.InstancedMesh(new T.ConeGeometry(.3, .75, 16), M(0xffffff, { emissive: 0x2b1a10 }), MAXG);
  const crowns = new T.InstancedMesh(new T.CylinderGeometry(.42, .33, .3, 10, 1, true), M(0xffc22e, { side: T.DoubleSide, emissive: 0x6b4300 }), 2);
  const petals = new T.InstancedMesh(new T.PlaneGeometry(.3, .2), new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide }), 110);
  const veil = new T.Mesh(new T.ConeGeometry(.74, 1.25, 20, 1, true), M(0xffffff, { side: T.DoubleSide, transparent: true, opacity: .82, emissive: 0x55504a }));
  const zylinder = new T.Group(); { const k = M(0x15181d), a = new T.Mesh(new T.CylinderGeometry(.33, .33, .55, 20), k), b = new T.Mesh(new T.CylinderGeometry(.55, .55, .06, 24), k), c = new T.Mesh(new T.CylinderGeometry(.345, .345, .12, 20), mats.red); a.position.y = .28; c.position.y = .1; zylinder.add(a, b, c); zylinder.traverse(o => o.castShadow = true); }
  [candles, flowers, hats, crowns, petals].forEach(m => { m.count = 0; m.frustumCulled = false; }); hats.castShadow = flowers.castShadow = veil.castShadow = true;
  fest.add(candles, flames, flowers, hats, crowns, petals, veil, zylinder);
  { const col = new T.Color(), blume = [0xe2391f, 0xffd02e, 0xffffff, 0xf39ab0], hut = [0xe2391f, 0xffd02e, 0x3f8fd0]; for (let i = 0; i < MAXC * 4; i++) flowers.setColorAt(i, col.set(blume[i % 4])); for (let i = 0; i < MAXG; i++) hats.setColorAt(i, col.set(hut[i % 3])); for (let i = 0; i < 110; i++) petals.setColorAt(i, col.set([0xffffff, 0xffe3ea, 0xffd02e][i % 3])); }
  let regen = 0;   // Restzeit des Blütenregens in Sekunden
  function schmuck(k) {   // k = wie weit die Tische schon stehen
    let c = 0, b = 0; const fp = flames.geometry.attributes.position, y = lerp(-1.6, 0, k) + 1.3, put = (m, i, x, yy, z, s = 1) => { O.position.set(x, yy, z); O.rotation.set(0, i, 0); O.scale.setScalar(s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
    for (const t of plan.tables) { const spots = t.L ? Math.max(1, Math.round(t.L / 2.7)) : 1; for (let i = 0; i < spots && c < MAXC; i++) { const x = t.x + (t.L ? (i - (spots - 1) / 2) * (t.L / spots) : 0); put(candles, c, x, y + .25, t.z); fp.setXYZ(c++, x, y + .66, t.z); if (FEST) for (let j = 0; j < 4; j++) { const a = j * 1.57 + .8; put(flowers, b++, x + Math.cos(a) * (t.L ? .5 : .3), y + .12, t.z + Math.sin(a) * (t.L ? .2 : .3), .8 + (j % 2) * .45); } } }
    candles.count = c; flowers.count = b; flames.geometry.setDrawRange(0, c); fp.needsUpdate = candles.instanceMatrix.needsUpdate = flowers.instanceMatrix.needsUpdate = true; flames.material.opacity = k * clamp((eve - .4) * 1.8);
    // Hüte sitzen, sobald der Ball sitzt
    const on = i => Gst[i] && Gst[i].on && Gst[i].t >= 1, at = i => Gst[i]; let h = 0, w = 0; veil.visible = zylinder.visible = false;
    if (plan.anlass === 'Hochzeit') { if (on(0)) { veil.visible = true; veil.position.set(at(0).x, 1.72, at(0).z); } if (on(1)) { zylinder.visible = true; zylinder.position.set(at(1).x, 1.78, at(1).z); zylinder.rotation.z = -.12; } }
    if (plan.anlass === 'Geburtstag') for (let i = 0; i < plan.n; i++) if (on(i) && i % 2 === 0) { O.position.set(at(i).x, 2.1, at(i).z); O.rotation.set(0, 0, i % 4 ? .16 : -.16); O.scale.setScalar(1); O.updateMatrix(); hats.setMatrixAt(h, O.matrix); h++; }
    if (plan.anlass === 'Jubiläum') for (let i = 0; i < 2; i++) if (on(i)) { O.position.set(at(i).x, 1.88, at(i).z); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); crowns.setMatrixAt(w++, O.matrix); }
    hats.count = h; crowns.count = w; hats.instanceMatrix.needsUpdate = crowns.instanceMatrix.needsUpdate = true;
  }
  function bluten(dt) {
    if (regen <= 0) { petals.count = 0; return false; }
    regen -= dt; const t = 3.4 - regen; petals.count = 110;
    for (let i = 0; i < 110; i++) { const a = i * 2.399, r = Math.sqrt(i / 110), y = 9 + (i % 9) * .5 - t * (2.6 + (i % 5) * .35); O.position.set(Math.cos(a) * r * (plan.w + 1) + Math.sin(t * 2 + i) * .5, Math.max(.12, y), Math.sin(a) * r * (plan.h + 1)); O.rotation.set(t * 3 + i, t * 2 + i, i); O.scale.setScalar(clamp(regen / .5)); O.updateMatrix(); petals.setMatrixAt(i, O.matrix); }
    petals.instanceMatrix.needsUpdate = true; return true;
  }
  const Gst = [...Array(MAXG)].map((_, i) => ({ i, t: 1, x: 0, z: 0, fx: 0, fz: 0, seat: null, on: false, q: new T.Quaternion() }));
  const plan = { n: 24, form: 'rund', anlass: '', tables: [], seats: [], w: 10, h: 10, rise: 0 };
  function layout() {
    const { n, form } = plan, seats = [], tables = []; const asp = small() ? 1.25 : 1.3;
    if (form === 'rund') {
      const nT = Math.ceil(n / 8), cols = Math.max(1, Math.ceil(Math.sqrt(nT * asp - .01))), rows = Math.ceil(nT / cols); let left = n, k = 0;
      for (let r = 0; r < rows; r++) { const inRow = Math.min(cols, nT - k); for (let c = 0; c < inRow; c++, k++) { const x = (c - (inRow - 1) / 2) * 6.3, z = (r - (rows - 1) / 2) * 5.9, m = Math.ceil(left / (nT - k)); left -= m; tables.push({ x, z }); for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2 + (m === 2 ? 0 : .39); seats.push({ x: x + Math.cos(a) * 2.5, z: z + Math.sin(a) * 2.5, px: x + Math.cos(a) * 1.15, pz: z + Math.sin(a) * 1.15 }); } } }
    } else {
      const nT = Math.ceil(n / (small() ? 20 : 30)); let left = n;
      for (let r = 0; r < nT; r++) { const m = Math.ceil(left / (nT - r)); left -= m; const half = Math.ceil(m / 2), L = half * 1.35 + .5, z = (r - (nT - 1) / 2) * 5.6; tables.push({ x: 0, z, L }); for (let i = 0; i < m; i++) { const s = i % 2 ? 1 : -1, x = ((i >> 1) - (half - 1) / 2) * 1.35; seats.push({ x, z: z + s * 1.85, px: x, pz: z + s * .72 }); } }
    }
    plan.tables = tables; plan.seats = seats;
    const ex = f => Math.max(...seats.map(s => Math.abs(s[f]))) + .7; plan.w = Math.max(ex('x'), 3.6); plan.h = Math.max(ex('z'), 3); plan.oz = FEST ? 0 : Math.max(0, plan.h + F.z0 - .5); fest.position.z = plan.oz;
    fits(); dirty();
  }
  let festOn = false;
  function seatGuests(all) {
    for (const g of Gst) {
      const s = plan.seats[g.i];
      if (!s) { g.on = false; continue; }
      if (!g.on || all) { const a = g.i * 2.4, r = plan.w + 9; g.x = g.fx = Math.cos(a) * r * .4 - (small() ? 0 : r * .1); g.z = g.fz = plan.h + 8 + Math.abs(Math.sin(a)) * 5; g.t = RM ? 1 : -(all ? (g.i % 34) * .035 : (g.i % 12) * .03); }
      else if (g.seat && (g.seat.x !== s.x || g.seat.z !== s.z)) { g.fx = g.x; g.fz = g.z; g.t = RM ? 1 : 0; }
      g.on = true; g.seat = s; if (g.t >= 1) { g.x = s.x; g.z = s.z; }
    }
    dirty();
  }
  function api(n, form, anlass) { if (anlass !== undefined && anlass !== plan.anlass) { plan.anlass = anlass; if (anlass && !RM && festOn) regen = 3.4; dirty(); } if (n) plan.n = clamp(Math.round(n), 2, MAXG); if (form) plan.form = form; if (n || form) { plan.rise = Math.min(plan.rise, .75); layout(); if (festOn) seatGuests(false); } }
  window.Festwiese = { set: api };
  const Q = new T.Quaternion(), ax = new T.Vector3();
  function drawFest(dt, p) {
    const vis = p > .4; fest.visible = vis; if (!vis) { festOn = false; Gst.forEach(g => g.on = false); return false; }
    let busy = false;
    if (!festOn && p > .55) { festOn = true; seatGuests(true); }
    const goal = seg(p, .42, .8); plan.rise = RM ? 1 : (Math.abs(goal - plan.rise) < .004 ? goal : lerp(plan.rise, goal, 1 - Math.exp(-dt * 7))); if (plan.rise !== goal) busy = true;
    const k = plan.rise, put = (m, i, x, y, z, sx = 1, sy = 1, sz = 1) => { O.position.set(x, y, z); O.rotation.set(0, 0, 0); O.scale.set(sx, sy, sz); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
    const y = lerp(-1.6, 0, k), rund = plan.form === 'rund'; rT.count = rF.count = rund ? plan.tables.length : 0; lT.count = lF.count = rund ? 0 : plan.tables.length;
    plan.tables.forEach((t, i) => { if (rund) { put(rT, i, t.x, 1.15 + y, t.z); put(rF, i, t.x, .5 + y, t.z); } else { put(lT, i, t.x, 1.15 + y, t.z, t.L); put(lF, i, t.x, .5 + y, t.z, t.L * .8); } });
    let c = 0;
    for (const g of Gst) {
      if (!g.on) continue; const s = g.seat;
      if (g.t < 1) { g.t = Math.min(1, g.t + dt / 1.15); busy = true; }
      const u = clamp(g.t), e = 1 - Math.pow(1 - u, 3), nx = lerp(g.fx, s.x, e), nz = lerp(g.fz, s.z, e), dx = nx - g.x, dz = nz - g.z, d = Math.hypot(dx, dz);
      if (d > 1e-4) { ax.set(dz / d, 0, -dx / d); g.q.premultiply(Q.setFromAxisAngle(ax, d / R)); } g.x = nx; g.z = nz;
      const up = seg(e, .86, 1), hop = Math.sin(clamp((e - .86) / .14) * Math.PI) * .7;
      O.position.set(g.x, R + up * .95 + hop, g.z); O.quaternion.copy(g.q); O.scale.setScalar(g.t < 0 ? .001 : 1); O.updateMatrix(); guests.setMatrixAt(c, O.matrix);
      put(tees, c, s.x, .45 - (1 - up) * 1.3, s.z); const pk = Math.max(.001, up); put(plates, c, s.px, 1.36 + y, s.pz, pk, 1, pk); c++;
    }
    guests.count = tees.count = plates.count = c;
    [rT, rF, lT, lF, plates, tees, guests].forEach(m => m.instanceMatrix.needsUpdate = true); schmuck(k); if (bluten(dt)) busy = true; return busy;
  }
  // Lichterketten
  const strings = new T.Group(); scene.add(strings); let bulbs, glow, wires = [];
  const gt = glowTex();
  function glowTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,226,150,1)'); g.addColorStop(.22, 'rgba(255,190,90,.5)'); g.addColorStop(1, 'rgba(255,160,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }
  function buildStrings() {
    strings.clear(); const X = F.mob ? 11.5 : 21, Z0 = F.z0 - 1.6, Z1 = F.mob ? F.z1 + 2 : F.z1 + 1.5, y = FEST ? (F.mob ? 8 : 8.4) : 7, pts = [], poles = [];
    const runs = FEST ? [-1, -.33, .33, 1].map(k => [[-X, lerp(Z0, 3, (k + 1) / 2)], [X, lerp(Z0, 3, (k + 1) / 2)]]).concat([[[-X, Z0], [X, 3]]]) : F.mob ? [[[-X, Z0], [X, Z0]], [[-X, Z0], [X, 0]], [[X, 0], [-X, Z1 - 3]]] : [[[-X, Z0], [0, Z0 - 1]], [[0, Z0 - 1], [X, Z0]], [[-X, Z0], [-X - 1, Z1]], [[X, Z0], [X + 1, Z1]], [[0, Z0 - 1], [-X - 1, Z1]], [[0, Z0 - 1], [X + 1, Z1]]];
    const lm = new T.LineBasicMaterial({ color: 0x0c2a24 });
    for (const [a, b] of runs) { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.7), L = []; for (let i = 0; i <= n * 2; i++) { const t = i / n / 2, v = new T.Vector3(lerp(a[0], b[0], t), y - Math.sin(t * Math.PI) * 1.7, lerp(a[1], b[1], t)); L.push(v); if (i % 2) pts.push(v); } strings.add(new T.Line(new T.BufferGeometry().setFromPoints(L), lm)); poles.push(a, b); }
    const seen = {}; poles.forEach(p => { if (seen[p]) return; seen[p] = 1; const m = new T.Mesh(new T.CylinderGeometry(.09, .13, y, 8), M(0xffffff)); m.position.set(p[0], y / 2, p[1]); strings.add(m); });
    bulbs = new T.InstancedMesh(new T.SphereGeometry(.17, 10, 8), new T.MeshBasicMaterial({ color: 0xfff0c2 }), pts.length); pts.forEach((v, i) => { O.position.copy(v); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); bulbs.setMatrixAt(i, O.matrix); }); bulbs.frustumCulled = false; strings.add(bulbs);
    glow = new T.Points(new T.BufferGeometry().setFromPoints(pts), new T.PointsMaterial({ map: gt, size: 3.2, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); strings.add(glow);
  }

  /* ---------- Kamera: passt Punkte immer in ein Bildschirm-Rechteck ---------- */
  const tmp = new T.Vector3(); let vA, vB, vw = 0, vh = 0;
  function solve(box, elev, rect) {
    const st = { x: (box[0] + box[1]) / 2, z: (box[3] + box[4]) / 2, el: elev, d: 0, sx: 0, sy: 0 }; let lo = 6, hi = 220, r;
    const pr = d => { apply({ ...st, d }); let a = 9, b = -9, c = 9, e = -9; for (const x of [box[0], box[1]]) for (const y of [0, box[2]]) for (const z of [box[3], box[4]]) { tmp.set(x, y, z).project(cam); a = Math.min(a, tmp.x); b = Math.max(b, tmp.x); c = Math.min(c, tmp.y); e = Math.max(e, tmp.y); } return [a, b, c, e]; };
    for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; r = pr(m); if (r[1] - r[0] > rect[1] - rect[0] || r[3] - r[2] > rect[3] - rect[2]) lo = m; else hi = m; }
    r = pr(hi); st.d = hi; st.sx = (rect[0] + rect[1] - r[0] - r[1]) / 2; st.sy = (rect[2] + rect[3] - r[2] - r[3]) / 2; return st;
  }
  function apply(s) {
    cam.position.set(s.x, Math.sin(s.el) * s.d, s.z + Math.cos(s.el) * s.d); cam.lookAt(s.x, 0, s.z); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -s.sx; cam.projectionMatrix.elements[9] = -s.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
  }
  const nx = px => px / vw * 2 - 1, ny = px => 1 - px / vh * 2;
  let over = 0;   // so viel ist der Kopfbereich höher als der Bildschirm (große Schrift)
  function fits() {
    if (!vw) return; const w = plan.w, h = plan.h, oz = plan.oz, box = [-w, w, 2.2, oz - h, oz + h], leiste = small() ? 68 : 0, Q = quer(), held = $('.held'), T0 = $('.tafel').getBoundingClientRect(); over = Math.max(0, held.offsetHeight - vh);
    vB = solve(box, small() && !Q ? 1.0 : .86, Q ? [nx(T0.right + 14), nx(vw - 14), ny(vh * .95), ny(vh * .08)] : small() ? [nx(16), nx(vw - 16), ny(Math.max(vh * .26, vh - 82 - T0.height - 10)), ny(40)] : [nx(Math.max(vw * .42, T0.right + 20)), nx(vw * .965), ny(vh * .9), ny(120)]);
    const mob = F.mob, foot = $('.held-text').getBoundingClientRect(), top = foot.bottom - held.getBoundingClientRect().top;
    if (FEST) { vA = solve([-w, w, 3, -h, h], mob ? .24 : .235, Q ? [nx(foot.right + 14), nx(vw - 14), ny(vh * .92), ny(vh * .36)] : [nx(vw * .05), nx(vw * .95), ny(vh + over - leiste - vh * .05), ny(over ? top + 24 : Math.min(vh * .7, Math.max(top + 24, vh * .5)))]); return; }
    const unten = $('.spielstand').offsetTop - (Q ? 2 : mob ? 14 : 16), oben = Q ? $('.kopf').offsetHeight : Math.min(top + (mob ? 14 : 26), unten - 110);
    vA = solve([F.x0 - .7, F.x1 + .7, 1.2, F.z0 - .6, F.z1 + .7], Q ? 1.34 : mob ? 1.2 : 1.08, Q ? [nx(foot.right + 14), nx(vw - 12), ny(unten), ny(oben)] : mob ? [nx(8), nx(vw - 8), ny(unten), ny(oben)] : [nx(vw * .03), nx(vw * .97), ny(unten), ny(oben)]);
  }

  /* ---------- Ablauf ---------- */
  let p = 0, eve = 0, need = 3, cur = null, visible = false, running = false, last = 0, shadowT = 0; const dirty = () => { need = 3; };
  const colDay = new T.Color(0xfff3da), colEve = new T.Color(0x7fa6e8), hDay = new T.Color(0xffffff), hEve = new T.Color(0x7c9fd6);
  let fertig = false;
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || (w === vw && Math.abs(h - vh) < 2)) return; const wm = F && F.mob, ow = vw; vw = w; vh = h; rend.setSize(w, h, false); cam.aspect = w / h; if (!F || wm !== (innerWidth / innerHeight < .95) || !ow) { const lief = shots > 0; buildCourse(); buildStrings(); if (lief) { neueBahn = true; ui(); } } layout(); if (festOn) seatGuests(false); cur = null; dirty(); go(); }
  const btn = $('#ball'), scr = () => { weit = -stage.getBoundingClientRect().top; return clamp((weit - over) / vh); }; let weit = 0;
  const zeile = $('.zwischen') || {style: {}};
  const go = () => { if (!running && visible && !document.hidden) { running = true; last = performance.now(); lang = 0; requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', () => { dirty(); go(); });
  // Automatische Qualität: Bleibt die Bildrate niedrig, sinken Pixeldichte, Schatten-Takt und Baumzahl
  let stufe = 0, lang = 0, zahl = 0, summe = 0, voll = false, takt = 0, letzte = 0;
  function messen(t) {
    const d = t - last; if (!voll || d > 400) return;
    summe += d; if (++zahl < 36) return; const mittel = summe / zahl; zahl = summe = 0; if (mittel < 27 || stufe >= 3 || window.__hoch) return;
    stufe++; rend.setPixelRatio(Math.min(basePR(), [0, 1.25, 1, .75][stufe])); rend.setSize(vw, vh, false); if (stufe === 3) { trees.count = Math.round(TREES * .55); } stage.dataset.stufe = stufe; dirty();
  }
  function frame(t) {
    if (!visible || document.hidden) { running = false; return; }   // außerhalb des Bildes und im Hintergrund-Tab ruht alles
    requestAnimationFrame(frame); messen(t);
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const p0 = p, target = scr();
    voll = false;
    p = RM ? (target > .5 ? 1 : 0) : Math.abs(target - p) < .0008 ? target : lerp(p, target, 1 - Math.exp(-dt * 9)); if (p !== p0) dirty();
    const eT = FEST ? 1 : Math.max(seg(p, .1, .8), holed ? .82 : 0), e0 = eve; eve = RM ? eT : Math.abs(eT - eve) < .002 ? eT : lerp(eve, eT, 1 - Math.exp(-dt * 2.6)); if (eve !== e0) dirty();
    let moved = p !== p0;
    if (B.moving) {
      let r; B.acc = (B.acc || 0) + dt; const x = B.x, z = B.z; while (B.acc > DT) { B.acc -= DT; r = step(B, DT); if (!r || r === 'loch') break; }
      const d = Math.hypot(B.x - x, B.z - z); if (d > 1e-5) { ax.set((B.z - z) / d, 0, -(B.x - x) / d); ball.quaternion.premultiply(Q.setFromAxisAngle(ax, d / R)); }
      if (r === 'loch') { B.moving = false; holed = true; holedAt = t; flight = RM ? 0 : .001; const da = document.activeElement === btn; ui(); if (da) neu.focus({ preventScroll: true }); } else if (!r) { B.moving = false; B.vx = B.vz = 0; ui(); if (tast && document.activeElement === btn) kAim(); if (queue.length) setTimeout(() => queue.length && shoot(...toward(queue.shift(), 1.0)), 550); }
      moved = true;
    }
    if (holed && B.drop < 1) { B.drop = Math.min(1, B.drop + dt * 3.2); B.x = lerp(B.x, hole.x, .3); B.z = lerp(B.z, hole.y, .3); if (B.drop >= 1) ball.visible = false; moved = true; }
    if (!FEST) {
    const hd = Math.hypot(B.x - hole.x, B.z - hole.y); ball.position.set(B.x, R + .06 + (hd < 2.1 ? .16 * clamp((2.1 - hd) * 3) : 0) - B.drop * B.drop * 1.1 - seg(p, .06, .3) * 2, B.z);
    // Buchstaben: Freudensprung und Versinken
    const since = (t - holedAt) / 1000;
    letters.forEach(m => { const i = m.userData.i, s = seg(p, .05 + i * .012, .17 + i * .012); let j = 0; if (holed && !RM && since < 2.4) { const u = since * 1.6 - i * .11; if (u > 0 && u < 1) j = Math.sin(u * Math.PI) * 1.7; moved = true; } m.position.y = .1 - s * 1.7 + j; m.visible = s < 1; });
    const sk = seg(p, .16, .32); if (kerb) { kerb.position.y = -sk * .7; plate.position.y = .06 - sk * .6; fork.position.y = (holed && !RM ? Math.abs(Math.sin(Math.min(since * 3, Math.PI))) * 1.4 : 0) - sk * 6; course.visible = sk < 1; }
    if (flight > 0 && flight < 1) { flight += dt / 3.6; poseBird(flight); moved = true; } else { poseBird(RM ? 0 : (p > .04 && p < .7 ? (p - .04) / .66 : 0)); }
    }
    const busy = drawFest(dt, FEST ? 1 : p); if (busy) moved = true;
    // Licht
    if (FEST) { if (need) { sun.position.set(-26, 15, -20); sun.color.set(0xff9a52); hemi.color.set(0x9aa6e6); hemi.groundColor.set(0x6a5546); hemi.intensity = 1.05; lamp.intensity = lerp(80, 26, p); sun.intensity = lerp(1.7, 1.1, p); lamp.position.set(0, 11, 1); glow.material.opacity = 1; bird.visible = false; if (cur) { scene.fog.near = cur.d + 12; scene.fog.far = cur.d + 120; } } }
    else if (need) { sun.intensity = lerp(2.3, .75, eve); sun.color.lerpColors(colDay, colEve, eve); hemi.intensity = lerp(1.55, .8, eve); hemi.color.lerpColors(hDay, hEve, eve); lamp.intensity = eve * 60; strings.position.y = lerp(-9.5, 0, eve); strings.visible = eve > .01; glow.material.opacity = clamp((eve - .3) * 1.5); lamp.position.z = lerp(3, plan.oz, p); }
    const wantDots = aim && !B.moving; if (!wantDots && dots.count) { dots.count = 0; }
    // Wimpel
    const w = !FEST && !RM && course.visible && t - letzte > 45; if (w) { const a = pennant.geometry.attributes.position, b = pennant.geometry.userData.x; for (let i = 0; i < a.count; i++) { const x = b[i * 3]; a.setZ(i, Math.sin(x * 2.6 - t * .005) * .16 * x); } a.needsUpdate = true; }
    const q = ease(p), goal = {}; for (const k in vA) goal[k] = lerp(vA[k], vB[k], q); goal.sy += 2 * clamp(weit, 0, over) / vh * (1 - q); if (!cur || RM) cur = goal; else for (const k in goal) { const o = cur[k]; cur[k] = lerp(o, goal[k], p < .02 ? 1 : 1 - Math.exp(-dt * 8)); if (Math.abs(cur[k] - o) > .0005) dirty(); }
    if (moved || need || w) {
      apply(cur); if ((moved || need > 1) && (stufe < 2 || ++takt % 3 === 0 || !moved)) rend.shadowMap.needsUpdate = true;
      rend.render(scene, cam); letzte = t; voll = moved || need > 1; if (!fertig) { fertig = true; document.documentElement.classList.add('gl'); }
      if (FEST) { if (need) need--; return; }
      tmp.set(B.x, R, B.z).project(cam); btn.style.transform = `translate(${(tmp.x + 1) / 2 * vw - 44}px,${(1 - tmp.y) / 2 * vh - 44 + Math.max(0, weit)}px)`;
    }
    if (need) need--;
    if (FEST) return;
    zeile.style.opacity = small() && !quer() ? 1 - seg(p, .54, .66) : 1;   // am Handy blendet die Zeile aus, bevor die Tische dort stehen
    const sp = $('.spielstand'); sp.style.opacity = 1 - seg(p, .08, .26); sp.style.visibility = p > .26 ? 'hidden' : ''; btn.classList.toggle('weg', p > .08 || holed || B.moving); btn.tabIndex = p > .5 ? -1 : 0; stage.classList.toggle('abend', eve > .5);
  }

  /* ---------- Bedienung ---------- */
  const names = { 1: ['Ass!', 'Ein Schlag auf Par 5. Das heißt Kondor und ist noch seltener als ein Albatros.'], 2: ['Albatros!', 'Zwei Schläge auf Par 5, also drei unter Par. Das nennt man beim Golf Albatros.'], 3: ['Eagle!', 'Drei Schläge auf Par 5. Einer weniger, und es wäre ein Albatros.'], 4: ['Birdie!', 'Vier Schläge auf Par 5. Mit zwei Schlägen wäre es ein Albatros.'], 5: ['Par!', 'Fünf Schläge, genau wie vorgesehen. Mit zwei Schlägen heißt es Albatros.'] };
  const out = $('#stand'), res = $('#ergebnis'), zeig = $('#zeigs'), neu = $('#nochmal'), zwischen = $('#zwischen');
  function ui() {
    if (FEST) return;
    out.textContent = neueBahn ? 'Neue Bahn, neuer Versuch.' : shots === 0 ? 'Par 5. Mit zwei Schlägen ist es ein Albatros.' : shots > 5 ? `Schlag ${shots}. Weiter geht’s.` : `Schlag ${shots} von Par 5` + (!B.moving && !holed ? '. Weiter geht’s.' : '');
    btn.classList.toggle('neu', shots === 0);
    if (holed) { const n = shown ? ['Albatros!', 'So geht das. Zwei Schläge auf Par 5. Jetzt seid Ihr dran.'] : names[shots] || ['Drin ist drin!', `${shots} Schläge. Hunger habt Ihr jetzt bestimmt.`]; res.innerHTML = `<b>${n[0]}</b><span>${n[1]}</span>`; }
    else res.textContent = '';
    if (zwischen) zwischen.textContent = holed ? 'Der Ball ist im Teller.' : 'Genug gespielt.';
    stage.classList.toggle('drin', holed); neu.hidden = shots === 0; zeig.hidden = shots > 0;
  }
  const ray = new T.Raycaster(), pl = new T.Plane(new T.Vector3(0, 1, 0), -R), v2 = new T.Vector2();
  const toField = e => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); return ray.ray.intersectPlane(pl, new T.Vector3()); };
  let ka = 0, kv = 14; const kAim = () => { setAim({ vx: Math.cos(ka) * kv, vz: Math.sin(ka) * kv }); dirty(); };
  let drag = false; const VMAX = 27;
  if (!FEST) {
  btn.addEventListener('pointerdown', e => { if (B.moving || holed) return; drag = true; tast = false; selbst(); btn.setPointerCapture(e.pointerId); btn.classList.add('zieht'); e.preventDefault(); btn.focus({ preventScroll: true }); });
  btn.addEventListener('pointermove', e => { if (!drag) return; const q = toField(e); if (!q) return; const dx = B.x - q.x, dz = B.z - q.z, d = Math.hypot(dx, dz); if (d < .7) return setAim(null), dirty(); const v = Math.min(VMAX, (d - .4) * 4.6); setAim({ vx: dx / d * v, vz: dz / d * v }); dirty(); });
  const end = go => () => { if (!drag) return; drag = false; btn.classList.remove('zieht'); const a = aim; setAim(null); dirty(); if (go && a) shoot(a.vx, a.vz); };
  btn.addEventListener('pointerup', end(true)); btn.addEventListener('pointercancel', end(false));
  
  btn.addEventListener('keydown', e => {
    if (holed || B.moving) return; if (/^(Arrow|Enter| )/.test(e.key)) { tast = true; selbst(); } const k = e.key, st = e.shiftKey ? .15 : .04;
    if (k === 'ArrowLeft') ka -= st; else if (k === 'ArrowRight') ka += st; else if (k === 'ArrowUp') kv = Math.min(VMAX, kv + 1); else if (k === 'ArrowDown') kv = Math.max(4, kv - 1);
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (e.repeat) return; if (!aim) return kAim(); const a = aim; setAim(null); shoot(a.vx, a.vz); return; } else return;
    e.preventDefault(); kAim(); out.textContent = `Richtung ${Math.round(-ka * 57.3)} Grad, Kraft ${Math.round(kv / VMAX * 100)} Prozent. Eingabetaste schlägt.`;
  });
  btn.addEventListener('blur', () => { if (!drag) { setAim(null); dirty(); } });
  const vormachen = () => { if (B.moving || holed) return; tast = false; shown = true; queue = [hole]; shoot(...toward(way)); };
  zeig.addEventListener('click', vormachen); if (window.__vormachen) setTimeout(vormachen, 700);
  neu.addEventListener('click', () => { neueBahn = false; resetBall(); btn.focus({ preventScroll: true }); });
  }

  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) { dirty(); go(); } }).observe(stage);
  addEventListener('resize', resize); addEventListener('scroll', dirty, { passive: true }); resize();
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { if (!vw) return; fits(); if (p < .02) cur = null; dirty(); }); ro.observe($('.held-text')); ro.observe($('.tafel')); }
  document.fonts && document.fonts.ready.then(() => { fits(); cur = null; dirty(); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); document.documentElement.classList.remove('gl'); document.documentElement.classList.add('kein-gl'); dispatchEvent(new Event('ohne3d')); });
  if (window.__plan) api(window.__plan.n, window.__plan.form, window.__plan.anlass);
}
