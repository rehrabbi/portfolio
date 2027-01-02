/* The places behind the sections. They hold still while the words scroll, and each one fades in as its section arrives.
   Every picture has a second one that says how near things are, so the desk, the houses and the sky each move by their own amount */
(() => {
  const ids = ['about', 'experience', 'work', 'stack', 'services', 'books', 'finale', 'contact'];
  const home = document.getElementById('home');
  const box = document.createElement('div'); box.id = 'world'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = ids.map(id => `<i data-at="${id}"></i>`).join(''); document.body.prepend(box);
  const layers = [...box.children], secs = ids.map(id => document.getElementById(id)), about = secs[0], card = about.querySelector('.card');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, tall = matchMedia('(max-width: 640px) and (orientation: portrait)');
  // on a screen of 1440: how far the sky and the nearest things move, in pixels. The page leans the same way, see DEPTH in index.html
  const FAR = { x: -16, y: -8 }, NEAR = { x: 46, y: 16 };
  const at = { x: 0, y: 0 };

  // things move less on a small screen, so it needs fewer steps to find them
  const STEPS = matchMedia('(max-width: 900px)').matches ? 12 : 28;
  let soft = 1, slow = 0;   // a device that cannot keep up gets a softer picture

  /* one canvas that draws one place, or two while they fade */
  const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
  const FRAG = `precision highp float;
    uniform vec2 size, far, near; uniform float f; uniform sampler2D ca, da, cb, db; uniform vec4 fa, fb; uniform vec3 wa, wb;
    vec2 uv(vec2 q, vec4 fit){ return (q - fit.xy) / fit.zw; }
    // walk from the nearest layer to the farthest and stop at the first thing that is really there
    vec3 look(sampler2D c, sampler2D d, vec4 fit, vec2 q, vec2 w){
      float k = 1., was = 1., wasOver = -1.; vec2 u = uv(q - near * w, fit);
      for (int i = 0; i <= ${STEPS}; i++) {
        k = 1. - float(i) / ${STEPS}.; u = uv(q - mix(far, near, k) * w, fit); float over = texture2D(d, u).r - k;
        if (over >= 0.) { float m = clamp(wasOver / (wasOver - over), 0., 1.); u = uv(q - mix(far, near, mix(was, k, m)) * w, fit); break; }
        was = k; wasOver = over;
      }
      return texture2D(c, u).rgb; }
    void main(){ vec2 q = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
      vec3 a = f < 1. ? look(ca, da, fa, q, wa.xy) : vec3(0.); gl_FragColor = vec4(f > 0. ? mix(a, look(cb, db, fb, q, wb.xy), f) : a, 1.); }`;
  class Scene {
    constructor(parent) {
      const cv = this.cv = document.createElement('canvas'); cv.className = 'deep'; cv.setAttribute('aria-hidden', 'true'); this.tex = new Map(); this.last = '';
      const gl = this.gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return;
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('places:', gl.getShaderInfoLog(o)); this.gl = null; } return o; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); if (!this.gl) return;
      gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      this.u = {}; for (const n of ['size', 'far', 'near', 'f', 'ca', 'da', 'cb', 'db', 'fa', 'fb', 'wa', 'wb']) this.u[n] = gl.getUniformLocation(pr, n);
      ['ca', 'da', 'cb', 'db'].forEach((n, i) => gl.uniform1i(this.u[n], i));
      cv.addEventListener('webglcontextlost', () => { this.gl = null; cv.remove(); parent.classList.remove('has-deep'); });
      parent.prepend(cv); this.parent = parent; this.fit();
    }
    fit() { const W = this.parent.clientWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, W > 900 ? 2 : 1.4, 1920 / Math.max(W, 1)); this.W = W; this.H = H; this.d = Math.max(.75, d) * soft; this.cv.width = Math.round(W * this.d); this.cv.height = Math.round(H * this.d); this.last = ''; }
    want(id) {
      const name = id + (tall.matches ? '-s' : ''); if (!this.gl || this.tex.has(name)) return; const t = { ok: false }; this.tex.set(name, t);
      const get = f => fetch(`world/${f}.webp`).then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(b => createImageBitmap(b));
      Promise.all([get(name), get(name + '-d')]).then(([c, d]) => { const gl = this.gl; if (!gl) return; t.w = c.width; t.h = c.height;
        t.pair = [c, d].map(im => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
          for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); im.close(); return x; });
        t.ok = true; this.last = ''; }).catch(() => { setTimeout(() => this.tex.delete(name), 4000); });
    }
    get(id) { const t = this.tex.get(id + (tall.matches ? '-s' : '')); return t && t.ok ? t : null; }
    // the picture fills a box a little bigger than the screen, the same one world.css uses, so nothing runs out at the edges
    place(t, z) { const { W, H, d } = this, bw = W * 1.07, bh = H * 1.07, s = Math.max(bw / t.w, bh / t.h) * z, w = t.w * s, h = t.h * s; return [(W - w) / 2 * d, (H * 1.015 + H * .515 * (z - 1) - h) * d, w * d, h * d]; }
    draw(a, b, f, wa, wb, z) {
      const gl = this.gl, A = this.get(a), B = b && this.get(b); if (!gl || !(A || B)) return false; if (b && !B && f > 0) return false; if (!A && f < 1) return false;
      const key = [a, b, f.toFixed(3), (at.x * wa).toFixed(4), (at.y * wa).toFixed(4), wb.toFixed(3), z.toFixed(4)].join(); if (key === this.last) return true; this.last = key;
      const { u, d, W } = this, k = d * Math.min(1.35, Math.max(.45, W / 1440));
      gl.viewport(0, 0, this.cv.width, this.cv.height); gl.uniform2f(u.size, this.cv.width, this.cv.height); gl.uniform2f(u.far, FAR.x * k, FAR.y * k); gl.uniform2f(u.near, NEAR.x * k, NEAR.y * k); gl.uniform1f(u.f, f);
      const P = A || B, Q = B || A; [...P.pair, ...Q.pair].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
      gl.uniform4fv(u.fa, this.place(P, 1)); gl.uniform4fv(u.fb, this.place(Q, z)); gl.uniform3f(u.wa, at.x * wa, at.y * wa, 0); gl.uniform3f(u.wb, at.x * wb, at.y * wb, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
    }
  }
  const deep = calm ? null : new Scene(box), first = calm ? null : new Scene(home);
  const show = (s, on) => { if (s && s.parent && s.on !== on) { s.on = on; s.parent.classList.toggle('has-deep', on); } };

  const last = ids.map(() => '');
  // a picture is fetched when its section is two screens away, and the rest once the page has settled
  const bring = i => { layers[i].classList.add('in'); if (deep) deep.want(ids[i]); };
  const fetchAll = () => layers.forEach((l, i) => bring(i)); addEventListener('load', () => setTimeout(fetchAll, 2500)); if (first) first.want('home');
  layers.forEach((l, i) => new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { bring(i); o.disconnect(); } }, { rootMargin: '200% 0%' }).observe(secs[i]));
  addEventListener('resize', () => { [deep, first].forEach(s => s && s.gl && s.fit()); }); tall.addEventListener('change', () => { if (first) first.want('home'); if (deep) fetchAll(); });
  let open = 0;   // the keyboard takes over from the still picture on the About card, so it starts level and then leans in
  const frame = (t, dt) => {
    if (soft === 1 && scrollY > 0 && !document.hidden) { slow = Math.max(0, slow + (dt > 30 ? 1 : -.5)); if (slow > 45) { soft = .6; [deep, first].forEach(s => s && s.gl && s.fit()); } }
    const H = innerHeight, f = secs.map((s, i) => { if (!i) return 1; const p = Math.min(1, Math.max(0, (H * .9 - s.getBoundingClientRect().top) / (H * .55))); return p * p * (3 - 2 * p); });
    // there is no pointer on a phone, so there the scroll moves the camera from side to side
    const lean = window.RB_LEAN; if (lean) { at.x = lean.x; at.y = lean.y; } else if (!calm) at.x += (Math.sin(Math.max(0, scrollY - H * 1.3) / (H * 1.5)) - at.x) * (1 - Math.exp(-Math.min(dt || 16, 50) / 240));
    const through = card.parentElement === about && (parseFloat(getComputedStyle(card).getPropertyValue('--open')) || 0) > .999;
    about.classList.toggle('through', through); open = through || f[1] > 0 ? Math.min(1, open + (dt || 16) / 700) : 0;
    let top = 0; f.forEach((v, i) => { if (v >= 1) top = i; }); const next = f[top + 1] > 0 ? top + 1 : -1, ease = open * open * (3 - 2 * open);
    if (first && home.style.visibility !== 'hidden' && home.getBoundingClientRect().bottom > 0) show(first, first.draw('home', null, 0, 1, 1, 1));
    const ok = deep && deep.draw(ids[top], next > 0 ? ids[next] : null, next > 0 ? f[next] : 0, top ? 1 : ease, 1, next > 0 ? 1.05 - .05 * f[next] : 1); show(deep, !!ok);
    layers.forEach((l, i) => {
      const seen = f[i] > 0 && !(f[i + 1] >= 1), key = seen ? f[i].toFixed(3) : ''; if (key === last[i]) return; last[i] = key;
      l.style.visibility = seen ? 'visible' : 'hidden'; if (seen) l.style.opacity = key;
    });
  };
  gsap.ticker.add(frame);
})();
