/* The rip between two sheets, as one small WebGL shader.
   Scrolling sets one number, v: 0 when a sheet peeps in at the bottom, 1 when it covers the page. The shader does the rest, for every pixel along the edge:
     1. line()  how high the rip is at this x. It wanders, and it runs across the page from a different point each time.
     2. the scanned torn edge is laid along that line, and the sheet's own paper sits below it, never stretched.
     3. where the rip is moving, the page above lifts into a thin white curl that is always attached to the edge.
   It moves like stop motion: a rip has sixteen poses, held until the next beat of Kit.beat, and every pose has its own small wobble, as if a hand had been in.
   Two canvases are shared by the whole page. A sheet without one shows the still scanned edge from style.css, which is the same picture as v = 0. */
(function () {
  const WAYS = [[0, 0], [.5, 0], [1, 0], [.5, 1], [.3, 0], [.72, 0]]; // [where it starts, 1 = runs inwards from both ends]
  const POSES = 16;
  const VERT = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}';
  const FRAG = `#version 300 es
precision highp float;
uniform vec2 size; uniform float dpr, v, jig, lift, rise, ripH, ripW, seed, from, inward; uniform vec3 paper, under, paper2; uniform float split; uniform int layers;
uniform sampler2D rip, mask, t0, t1;
out vec4 o;
float rnd(float n) { return fract(sin(n * 91.17 + seed) * 43758.55); }
float wave(float x) { float i = floor(x), f = x - i; f = f * f * (3. - 2. * f); return mix(rnd(i), rnd(i + 1.), f) * 2. - 1.; }
float when(float u) { float a = u - from, d = (sqrt(a * a + .004) - .063) / max(from, 1. - from); d = inward > .5 ? 1. - d : d; return clamp((v * 1.75 - .06 - d * .82) / .5, 0., 1.); } // 0 not torn yet, 1 torn
float line(float x) { float u = x / size.x, t = when(u), s = t * t * (3. - 2. * t), k = x / 210.; float live = s * (1. - s) * 4., j = jig * 17.3; return rise * s * .92 + (wave(k) * 26. + wave(k * 2.7 + 9.) * 11. + wave(k * 7. + 40.) * 4.) * s + (wave(k * 1.9 + j) * 9. + wave(k * 6. + j) * 4.) * live + (rnd(j) - .5 + (u - .5) * (rnd(j + 3.) - .5)) * 5. * s * sin(3.1416 * v); }
// Every picture is read at one fixed mip level. Left to itself the card guesses the level from its neighbours, and guesses wrong wherever a branch ends: that drew pale dashed lines along the rip.
vec4 ripAt(sampler2D t, vec2 q) { return textureLod(t, clamp(q, vec2(0, .004), vec2(1, .996)), max(0., log2(float(textureSize(t, 0).x) / (ripW * dpr)))); }
vec4 tile(sampler2D t, vec2 q) { return textureLod(t, q, max(0., log2(float(textureSize(t, 0).x) / (900. * dpr)))); }
vec4 over(vec4 a, vec4 b) { return a + b * (1. - a.a); }
float edge(vec2 q) { return q.y > 1. ? 1. : q.y < 0. ? 0. : ripAt(rip, q).a * smoothstep(0., .06, q.y); }
void main() {
  vec2 c = gl_FragCoord.xy / dpr; float up = c.y - 2.;                          // css px from the left, and up from the top of the sheet
  float L = max(line(c.x), 0.), slope = (line(c.x + 3.) - line(c.x - 3.)) / 6., k = 1. / sqrt(1. + slope * slope);
  float d = (up - L) * k;                                                       // true distance above the line, so steep parts keep an even edge
  vec2 q = vec2((c.x - (size.x - ripW) * .5) / ripW, 1. - d / ripH);
  float t = when(c.x / size.x), curl = min(64., size.x * .075) * pow(t, .6) * pow(1. - t, 1.6) * 3.4 * mix(.38, 1., lift) * (.86 + .14 * wave(c.x / 60. + 5. + jig * 3.)) * (.82 + .36 * rnd(jig * 5.1)) + wave(c.x / 9.) * 1.2 * smoothstep(0., .08, t) * smoothstep(1., .92, t); // snaps up where it is tearing, relaxes slowly behind
  float e = d - ripH * .42;                                                     // distance above the middle of the torn edge
  float reach = 8. + curl * .55; if (e > curl + ripH * .5 + max(34., reach)) { o = vec4(0); return; }
  vec4 col = vec4(0);
  // shade on the page above
  float sh = 0.; for (int i = 1; i < 5; i++) sh += edge(q + vec2(0, float(i) * 3.5 / ripH)); sh *= .075;
  float f = clamp(1. - (e - curl) / reach, 0., 1.); sh = max(sh, .3 * f * f * smoothstep(1., 14., curl) * mix(.7, 1., lift)); col = vec4(vec3(.08, .04, .02) * sh, sh);
  // the curl: half a paper tube, lit from the top left
  if (curl > 1.) { float s = clamp(e / curl, 0., 1.), n = s * 2. - 1., lit = .70 + .32 * sqrt(max(0., 1. - pow(n - .18, 2.) * .9)) - .14 * smoothstep(.72, 1., s) - .16 * smoothstep(.3, 0., s); lit *= .985 + .03 * wave(c.x / 2.3 + s * 7. + jig) + .05 * (rnd(jig * 9.7) - .5); vec4 g = tile(t0, c / 900.);
    vec3 w = mix(vec3(1., .992, .965), under, .1) * min(lit, .96); w = g.rgb * .6 + w * (1. - g.a * .6); float a = smoothstep(curl + .75 / dpr, curl - .75 / dpr, e) * smoothstep(1., 5., curl); col = over(vec4(w, 1) * a, col); }
  // the scanned torn edge, then the new sheet
  if (q.y > 0.) { vec2 w = vec2(c.x, -up) / 900.; vec4 s = vec4(c.x > split + wave(up / 34. + 3.) * 7. * smoothstep(0., 40., up) ? paper2 : paper, 1), a = tile(t0, w); s = over(a, s); if (layers > 1) s = over(tile(t1, w), s);
    float full = smoothstep(.93, .985, q.y), top = smoothstep(0., .06, q.y), m = max(ripAt(mask, q).a, full) * top; vec4 r = ripAt(rip, q) * (1. - full) * top; col = over(s * m, over(r, col)); }
  o = col;
}`;
  const names = s => [...(s || '').matchAll(/tex\/([\w-]+)\.webp/g)].map(m => m[1]), PIC = {};
  const pic = n => PIC[n] || (PIC[n] = (() => { const i = new Image(); i.src = 'img/tex/' + n + '.webp'; return i.decode().then(() => i); })());

  class Sheet3 { // one canvas and its shader
    constructor() {
      const c = this.c = document.createElement('canvas'); c.className = 'tear'; c.setAttribute('aria-hidden', 'true'); const g = this.g = c.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' }); this.tex = {}; this.u = {}; if (!g) return;
      const P = g.createProgram(); [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]].forEach(([k, s]) => { const h = g.createShader(k); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(h)); g.attachShader(P, h); }); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) { this.g = null; return; } g.useProgram(P);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(P, 'p'), 2, g.FLOAT, false, 0, 0);
      'size dpr v jig lift rise ripH ripW seed from inward paper under paper2 split layers rip mask t0 t1'.split(' ').forEach(n => this.u[n] = g.getUniformLocation(P, n)); ['rip', 'mask', 't0', 't1'].forEach((n, i) => g.uniform1i(this.u[n], i)); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.g = null; this.free(); }); c.addEventListener('webglcontextrestored', () => this.back && this.back()); // phones drop the graphics card in the background
    }
    load(n) { // true once the picture is on the graphics card
      if (this.tex[n]) return this.tex[n] !== 1; this.tex[n] = 1;
      pic(n).then(i => { const g = this.g; if (!g) return; const t = g.createTexture(); g.activeTexture(g.TEXTURE7); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); const wrap = /^rip/.test(n) ? g.CLAMP_TO_EDGE : g.REPEAT; g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, wrap); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, wrap); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); this.tex[n] = t; this.woke && this.woke(); }).catch(() => {}); return false;
    }
    free() { if (this.s) { this.s.classList.remove('torn'); this.c.remove(); this.s = null; } }
    take(s, i, vh) {
      const cs = getComputedStyle(s), bg = names(cs.backgroundImage).reverse(), rip = names(cs.getPropertyValue('--rip'))[0], need = [...bg, rip, rip + 'm'], g = this.g; if (!need.map(n => this.load(n)).every(Boolean)) return false;
      const W = s.clientWidth, d = Math.min(2, devicePixelRatio || 1), rw = Math.max(W, 1300), rh = rw * .0625, E = Math.min(vh * .24, W * .34), ph = Math.ceil((E + rh + 130) * d), H = ph / d, way = WAYS[(i + Tears.from) % WAYS.length], pw = Math.round(W * d);
      if (this.c.width !== pw || this.c.height !== ph) { this.c.width = pw; this.c.height = ph; } g.viewport(0, 0, pw, ph); this.c.style.cssText = `width:${pw / d}px;height:${H}px;top:${2 - H}px`;
      const rgbOf = c => c.match(/[\d.]+/g).slice(0, 3).map(n => n / 255), rgb = rgbOf(cs.backgroundColor), above = Tears.above(s), U = this.u; g.uniform2f(U.size, W, H); g.uniform1f(U.dpr, d); g.uniform1f(U.rise, E); g.uniform1f(U.ripH, rh); g.uniform1f(U.ripW, rw); g.uniform1f(U.seed, (Tears.seed + i * 7.3) % 50); g.uniform1f(U.from, way[0]); g.uniform1f(U.inward, way[1]); g.uniform3f(U.paper, ...rgb); g.uniform3f(U.under, ...rgbOf(above ? getComputedStyle(above).backgroundColor : 'rgb(255,253,248)')); g.uniform1i(U.layers, bg.length);
      const half = s.querySelector('.half-r,.us'), hx = half ? half.getBoundingClientRect().left : 0; g.uniform1f(U.split, half && hx > W * .2 ? hx + (half.offsetWidth * .024) * half.matches('.half-r') : 1e5); g.uniform3f(U.paper2, ...(half ? rgbOf(getComputedStyle(half).backgroundColor) : rgb));
      [rip, rip + 'm', bg[0], bg[1] || bg[0]].forEach((n, k) => { g.activeTexture(g.TEXTURE0 + k); g.bindTexture(g.TEXTURE_2D, this.tex[n]); }); this.s = s; this.last = -1; return true;
    }
    draw(v, l) { const k = Math.round(v * POSES), h = Math.round(l * 4) / 4; if (k === this.last && h === this.ll) return; this.last = k; this.ll = h; l = h; const g = this.g; g.uniform1f(this.u.v, k / POSES); g.uniform1f(this.u.jig, k + h * 40.); g.uniform1f(this.u.lift, l); g.drawArrays(g.TRIANGLES, 0, 3); if (this.c.parentNode !== this.s) { this.s.prepend(this.c); this.s.classList.add('torn'); } }
  }
  class Tears {
    constructor(sheets, wake) { this.sheets = sheets; this.lift = 0; const make = i => { const p = new Sheet3(); if (!p.g) return; p.woke = wake; p.back = () => { make(i); wake(); }; this.pool[i] = p; }; this.pool = []; make(0); make(1); this.pool = this.pool.filter(Boolean); }
    warm() { this.pool.forEach(p => ['cotton', 'dots', 'specks', ...[1, 2, 3, 4, 5].flatMap(n => ['rip' + n, 'rip' + n + 'm'])].forEach((n, i) => setTimeout(() => p.g && p.load(n), 60 * i))); }
    reset() { this.pool.forEach(p => p.free()); } // the light or the window changed
    // the faster you scroll, the higher the paper lifts; stop, and it settles over about a second. True while it is still settling
    frame(vh) {
      const b = Kit.beat(); if (b === this.beat) return true; this.beat = b; // hold the pose
      const at = performance.now(), y = scrollY, dt = Math.min(90, at - (this.t || at)) || 16, vel = Math.min(1, Math.abs(y - (this.y ?? y)) / dt / 2.2); this.t = at; this.y = y;
      this.lift += (vel - this.lift) * (1 - Math.exp(-dt / (vel > this.lift ? 70 : 320))); if (this.lift < .003) this.lift = 0;
      const now = []; this.sheets.forEach((s, i) => { const top = s.getBoundingClientRect().top; if (top > -30 && top < vh + 10) now.push([s, i, Math.min(1, Math.max(0, (vh - top) / vh))]); });
      this.pool.forEach(p => { if (p.s && !now.some(n => n[0] === p.s)) p.free(); });
      now.sort((a, b) => Math.abs(a[2] - .5) - Math.abs(b[2] - .5)).slice(0, 2).forEach(([s, i, v]) => { let p = this.pool.find(p => p.s === s); if (!p) { p = this.pool.find(p => p.g && !p.s); if (!p || !p.take(s, i, vh)) return; } if (p.g) p.draw(v, this.lift); });
      const moved = y !== this.was; this.was = y; return now.length > 0 && (this.lift > 0 || moved);
    }
  }
  Tears.from = Math.random() * WAYS.length | 0; Tears.seed = Math.random() * 50; window.Tears = Tears;
  Tears.above = s => { const all = [...document.querySelectorAll('.sheet')]; return all[all.indexOf(s) - 1]; };
})();
