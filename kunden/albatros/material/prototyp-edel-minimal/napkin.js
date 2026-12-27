/* SIGNATURE „Drei Falten“: Eine Leinenserviette wird in drei Falten zum Albatros.
   Eigenes WebGL2, keine Bibliothek. Das Tuch ist EIN Gitter; jede Falte ist eine echte
   Knicklinie mit kleinem Radius. new Napkin(canvas).draw(state) zeichnet genau ein Bild. */
(function () {
  'use strict';
  var C1 = 0.31, C2 = 0.60, W = 0.03;              // Knicklinien vorn/hinten, Knickradius-Strecke
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  // Biegt eine Strecke d hinter einem Knick um Winkel a; lag = Tuch hängt beim Falten nach
  function bend(d, a, lag, o) {
    if (d <= 0 || a < 1e-4) { o[0] = d; o[1] = 0; return; }
    var r = W / a, t = Math.min(d, W) / W * a;
    var y = r * Math.sin(t), z = r * (1 - Math.cos(t)), e = d - W;
    if (e > 0) {
      var k = -lag * Math.sin(a);
      if (Math.abs(k) < 1e-3) { y += e * Math.cos(a); z += e * Math.sin(a); }
      else { y += (Math.sin(a + k * e) - Math.sin(a)) / k; z += (Math.cos(a) - Math.cos(a + k * e)) / k; }
    }
    o[0] = y; o[1] = z;
  }

  var VS = `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec2 uv;
  uniform mat4 M, V, L; out vec3 w; out vec2 u; out vec4 l;
  void main(){ vec4 q=M*vec4(p,1.); w=q.xyz; u=uv; l=L*q; gl_Position=V*q; }`;
  var FS = `#version 300 es
  precision highp float; precision highp sampler2D;
  in vec3 w; in vec2 u; in vec4 l; out vec4 o;
  uniform sampler2D S; uniform vec3 sun, eye, bounce; uniform float flat_, px;
  float sh(vec3 c, float bias){ float s=0.; for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++)
    s+= step(c.z-bias, texture(S, c.xy+vec2(i,j)*px*1.3).r); return s/25.; }
  void main(){
    vec3 n=normalize(cross(dFdx(w),dFdy(w))); vec3 v=normalize(eye-w); if(dot(n,v)<0.) n=-n;
    vec2 r=vec2(u.x+u.y,u.x-u.y)*.7071;                       // Fadenlauf parallel zur Kante
    float fw=fwidth(r.x)*150.; float weave=(sin(r.x*420.)*sin(r.y*420.))*(1.-smoothstep(.25,1.1,fw));
    float slub=sin(r.x*61.+sin(r.y*9.)*1.5)*sin(r.y*47.+sin(r.x*7.));
    float e=max(abs(r.x),abs(r.y))/.7071;                      // 0 Mitte .. 1 Rand
    float aa=fwidth(e);
    float hem=smoothstep(.918-aa,.918,e)-smoothstep(.926,.926+aa,e);
    float dash=smoothstep(.2,.5,abs(fract((abs(r.x)>abs(r.y)?r.y:r.x)*46.)-.5)*2.);
    float d=dot(n,sun);
    vec3 c=l.xyz*.5+.5; float s=mix(.0,1.,sh(c,.006+.006*(1.-abs(d))));
    float dif=max(d,0.)*s, back=max(-d,0.)*.42;                // Leinen lässt Licht durch
    float up=.5+.5*n.z;
    vec3 col=mix(bounce,vec3(.86,.85,.885),up)*.76 + vec3(1.,.985,.95)*dif*.40 + vec3(1.,.70,.80)*back*1.15;
    col*=1.+weave*.035+slub*.010; col-=hem*dash*.13; col+= step(.926,e)*.012;
    col=mix(min(col,vec3(1.)),vec3(.984,.988,.98),flat_);
    o=vec4(col,1.); }`;
  var GV = `#version 300 es
  layout(location=0) in vec2 p; uniform mat4 V, L; out vec4 l;
  void main(){ vec4 q=vec4(p*9.,-.012,1.); l=L*q; gl_Position=V*q; }`;
  var GF = `#version 300 es
  precision highp float; precision highp sampler2D; in vec4 l; out vec4 o;
  uniform sampler2D S; uniform vec3 tint; uniform float str;
  float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  void main(){ vec3 c=l.xyz*.5+.5; if(c.x<0.||c.y<0.||c.x>1.||c.y>1.){o=vec4(0);return;}
    float a0=rnd(gl_FragCoord.xy)*6.283, b=0., nb=0.;
    for(int i=0;i<12;i++){ float r=sqrt((float(i)+.5)/12.)*.07, a=float(i)*2.4+a0;
      float z=texture(S,c.xy+r*vec2(cos(a),sin(a))).r; if(z<c.z-.002){b+=c.z-z;nb+=1.;} }
    float R=nb>0.?clamp(b/nb*.16,.0022,.06):.002; float s=0.;
    for(int i=0;i<28;i++){ float r=sqrt((float(i)+.5)/28.)*R, a=float(i)*2.4+a0;
      s+=1.-step(c.z-.002,texture(S,c.xy+r*vec2(cos(a),sin(a))).r); }
    float k=s/28.*str*mix(1.,.40,smoothstep(.004,.035,R)); o=vec4(tint*k,k); }`;
  var DF = `#version 300 es
  precision mediump float; void main(){}`;

  function mul(a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function look(e, t, up) { var z = norm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = norm(cross(up, z)), y = cross(z, x), d = function (a) { return -(a[0] * e[0] + a[1] * e[1] + a[2] * e[2]); };
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]); }

  function Napkin(canvas, opt) {
    opt = opt || {};
    var gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power', preserveDrawingBuffer: !!opt.keep });
    if (!gl) throw new Error('kein WebGL2');
    this.gl = gl; this.c = canvas; this.dprMax = opt.dpr || 1.75;
    function prog(v, f) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (q) { var s = gl.createShader(q[0]); gl.shaderSource(s, q[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }); gl.linkProgram(p); var u = {}; return { p: p, u: function (n) { return n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)); } }; }
    this.main = prog(VS, FS); this.ground = prog(GV, GF); this.depth = prog(VS, DF);

    // Gitter: Zeilen enthalten die Knicklinien exakt, eng gestaffelt an jedem Knick
    var ys = [], i, j;
    function run(a, b, n) { for (var q = 0; q < n; q++) ys.push(a + (b - a) * q / n); }
    run(-.9995, -C2 - W, 12); run(-C2 - W, -C2, 5); run(-C2, 0, 12); run(0, W, 5); run(W, C1, 10); run(C1, C1 + W, 5); run(C1 + W, .9995, 16); ys.push(.9995);
    var N = this.N = opt.cols || 72, R = this.R = ys.length, uv = new Float32Array(R * (N + 1) * 2), idx = [];
    for (i = 0; i < R; i++) for (j = 0; j <= N; j++) {
      var t = j / N * 2 - 1, h = 1 - Math.abs(ys[i]); t = .35 * t + .65 * t * Math.abs(t);     // dichter an der Körperachse
      uv[(i * (N + 1) + j) * 2] = t * h; uv[(i * (N + 1) + j) * 2 + 1] = ys[i];
      if (i < R - 1 && j < N) { var a = i * (N + 1) + j, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    this.uv = uv; this.pos = new Float32Array(R * (N + 1) * 3); this.n = idx.length;
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    this.pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, this.pos, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    var ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    this.gvao = gl.createVertexArray(); gl.bindVertexArray(this.gvao); var gb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, gb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    // Schattenkarte
    var Z = this.Z = opt.shadow || 1024; this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, Z, Z, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
    this.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.sun = norm([-.55, .42, .95]);
    this.resize();
  }
  Napkin.prototype.resize = function () {
    var d = Math.min(window.devicePixelRatio || 1, this.dprMax), w = this.c.clientWidth, h = this.c.clientHeight;
    this.w = w; this.h = h; this.c.width = Math.round(w * d); this.c.height = Math.round(h * d);
  };
  // s: f1,f2,f3 (0..1 je Falte) · flap (Phase) · x,y,z,yaw,pitch,roll,scale · size (Halbbreite in px) · cx,cy (Mitte in px) · elev · flat
  Napkin.prototype.shape = function (s) {
    var P = this.pos, U = this.uv, o = [0, 0], q = s.f3, a1 = s.f1 * Math.PI, a2 = s.f2 * Math.PI, i, K = 48, X = [], Z = [], T = [];
    // Flügelprofil quer zur Achse: Rücken als First, Flügel erst ansteigend, Spitzen sinken
    var x = 0, z = 0, ds = 1 / K, beat = Math.sin(s.flap || 0);
    for (i = 0; i <= K; i++) { var r = i / K, root = 1 - clamp((r - .05) / .07, 0, 1);
      var th = q * (-1.12 * root * root * (3 - 2 * root) + (1 - root) * (.46 - .78 * r + (s.amp || 0) * (beat * .55 + .5 * Math.sin((s.flap || 0) - 1.1) * r)));
      X.push(x); Z.push(z); T.push(th); x += Math.cos(th) * ds; z += Math.sin(th) * ds; }
    for (var row = 0, S1 = this.N + 1; row < this.R; row++) {
      // Falten hängen nur von der Zeile ab: einmal je Zeile rechnen, nicht je Punkt
      var uy = U[row * S1 * 2 + 1], y, h;
      if (uy > 0) {
        bend(uy - C1, a2, .7, o); var ly = uy > C1 ? C1 + o[0] : uy, lz = uy > C1 ? -o[1] : 0;
        // lokale Kurve um Falte 1; lz zeigt nach dem Umschlagen nach oben
        var ta;
        if (ly < W && uy > C1) { bend(W, a1, 0, o); ta = a1; o[0] += (ly - W) * Math.cos(a1); o[1] += (ly - W) * Math.sin(a1); }   // Schnabel ragt über Falte 1 hinaus
        else { bend(ly, a1, .55 * (1 - s.f2), o); ta = Math.min(1, ly / W) * a1; }
        y = o[0] - lz * Math.sin(ta); h = o[1] + lz * Math.cos(ta);
      } else { bend(-uy - C2, a2, .5, o); y = -uy > C2 ? -(C2 + o[0]) : uy; h = -uy > C2 ? -o[1] : 0; }
      for (i = row * S1; i < (row + 1) * S1; i++) {
      var ux = U[i * 2], ax = Math.abs(ux), sg = ux < 0 ? -1 : 1, f = Math.min(ax * K, K - .001), k = f | 0, m = f - k;
      var pt = T[k] + (T[Math.min(k + 1, K)] - T[k]) * m;
      // Form: lange, schmale Schwingen, Spitzen leicht zurück, Schnabel gesenkt
      var w = clamp((ax - .06) / .34, 0, 1); w = q * w * w * (3 - 2 * w);
      var body = q * (1 - clamp((ax - .04) / .2, 0, 1)), front = Math.max(0, y - .02);
      var yy = y * (1 - .52 * w) + w * .015 - q * .42 * ax * ax * ax + body * (y > 0 ? y * .06 : y * .12);
      var hh = h, dip = q * Math.max(0, y - .2) * Math.max(0, y - .2) * 2.2, neck = clamp(front / .24, 0, 1);
      var px = (X[k] + (X[k + 1] - X[k]) * m) * (1 + .42 * q * ax) * (1 - q * .5 * neck * (2 - neck)), pz = Z[k] + (Z[k + 1] - Z[k]) * m;
      P[i * 3] = sg * (px - hh * Math.sin(pt)); P[i * 3 + 1] = yy; P[i * 3 + 2] = pz + hh * Math.cos(pt) - dip + (1 - q) * .002 * Math.sin(ux * 9) * Math.sin(uy * 7);
    } }
  };
  Napkin.prototype.draw = function (s) {
    var gl = this.gl; this.shape(s);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pos);
    var c = Math.cos, n = Math.sin, a = s.yaw || 0, b = s.pitch || 0, g = s.roll || 0, k = s.scale || 1;
    var Rz = new Float32Array([c(a), n(a), 0, 0, -n(a), c(a), 0, 0, 0, 0, 1, 0, s.x || 0, s.y || 0, s.z || 0, 1]);
    var Rx = new Float32Array([k, 0, 0, 0, 0, k * c(b), k * n(b), 0, 0, -k * n(b), k * c(b), 0, 0, 0, 0, 1]);
    var Ry = new Float32Array([c(g), 0, -n(g), 0, 0, 1, 0, 0, n(g), 0, c(g), 0, 0, 0, 0, 1]);
    var M = mul(Rz, mul(Rx, Ry));
    var D = 4.6, e = s.elev, eye = [0, -D * c(e), D * n(e)], v = look(eye, [0, 0, 0], [0, c(.0), .001 + c(e)]);
    // Projektion: size px = 1 Welteinheit in der Bildmitte
    var A = 2 * s.size * D / this.w, B = 2 * s.size * D / this.h, near = .3, far = 40, ox = 2 * s.cx / this.w - 1, oy = 1 - 2 * s.cy / this.h;
    var Pm = new Float32Array([A, 0, 0, 0, 0, B, 0, 0, -ox, -oy, -(far + near) / (far - near), -1, 0, 0, -2 * far * near / (far - near), 0]);
    var V = mul(Pm, v), S = this.sun, f = [(s.x || 0) * .5, (s.y || 0) * .5, (s.z || 0) * .5];
    var lv = look([f[0] + S[0] * 6, f[1] + S[1] * 6, f[2] + S[2] * 6], f, [0, 1, 0]), E = 1 / (1.55 * Math.max(1, k) + .55 * (s.z || 0));
    var L = mul(new Float32Array([E, 0, 0, 0, 0, E, 0, 0, 0, 0, -1 / 6, 0, 0, 0, -1, 1]), lv);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, this.Z, this.Z); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.depth.p); gl.uniformMatrix4fv(this.depth.u('M'), false, M); gl.uniformMatrix4fv(this.depth.u('V'), false, L); gl.uniformMatrix4fv(this.depth.u('L'), false, L);
    gl.bindVertexArray(this.vao); gl.drawElements(gl.TRIANGLES, this.n, gl.UNSIGNED_SHORT, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.c.width, this.c.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    var G = this.ground; gl.useProgram(G.p); gl.disable(gl.DEPTH_TEST); gl.uniformMatrix4fv(G.u('V'), false, V); gl.uniformMatrix4fv(G.u('L'), false, L); gl.uniform1i(G.u('S'), 0); gl.uniform3f(G.u('tint'), .36, .05, .2); gl.uniform1f(G.u('str'), .42 * (1 - (s.flat || 0)));
    gl.bindVertexArray(this.gvao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var m = this.main; gl.enable(gl.DEPTH_TEST); gl.useProgram(m.p); gl.uniformMatrix4fv(m.u('M'), false, M); gl.uniformMatrix4fv(m.u('V'), false, V); gl.uniformMatrix4fv(m.u('L'), false, L);
    gl.uniform1i(m.u('S'), 0); gl.uniform1f(m.u('px'), 1 / this.Z); gl.uniform3fv(m.u('sun'), S); gl.uniform3fv(m.u('eye'), eye); gl.uniform3f(m.u('bounce'), .90, .74, .81); gl.uniform1f(m.u('flat_'), s.flat || 0);
    gl.bindVertexArray(this.vao); gl.drawElements(gl.TRIANGLES, this.n, gl.UNSIGNED_SHORT, 0);
  };
  window.Napkin = Napkin;
})();
