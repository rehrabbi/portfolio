/* The 3D character. Every pose is a still in guy/, cut out on a transparent background, and a canvas shows the right one.
   turn: 49 stills from looking left to looking right, 24 faces the front. wink and wave start and end on that same front pose.
   idea starts there too, but ends looking up, and he comes back down once the pointer moves.
   code: he looks down, types and looks back up. lid is the laptop, one still drawn over every pose he has at the desk.
   walk: he turns from the front into a step (0 to 24), then one walk cycle that loops (25 to 52). legs goes under the other stills so they can stand.
   toss: he raises his palm (frames 9 to 40), throws (47 to 70) and lowers his arm again. The cube is not in the stills, the page draws it.
   page: he reaches out (frames 7 to 31), sweeps a page across (31 to 55) and lowers his arm (55 to 79). The book is not in the stills either.
   Up and down has no stills of its own: draw() slides his features inside his head instead. */
(() => {
  const FRONT = 24;
  // x, y, w, h: where each still sits inside the 1280 x 720 picture all the clips share
  const CLIPS = {
    turn: { n: 49, x: 392, y: 100, w: 494, h: 620 },
    wink: { n: 26, x: 374, y: 104, w: 500, h: 616 },
    wave: { n: 60, x: 386, y: 104, w: 631, h: 616 },
    idea: { n: 33, x: 404, y: 102, w: 469, h: 618 },
    code: { n: 50, x: 398, y: 102, w: 486, h: 498 },
    lid: { n: 1, x: 434, y: 571, w: 422, h: 149 },
    toss: { n: 44, x: 394, y: 104, w: 486, h: 616 },
    page: { n: 42, x: 354, y: 104, w: 544, h: 556 },
    walk: { n: 53, x: 391.9, y: 96.4, w: 490.5, h: 771.6 },
    legs: { n: 1, x: 545.9, y: 712.6, w: 201.4, h: 139.2 },
  };
  const src = (clip, i) => `guy/${clip}-${String(i).padStart(2, '0')}.webp`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saver = !!(navigator.connection && navigator.connection.saveData);
  const clamp = (a, b, v) => Math.min(b, Math.max(a, v));

  const stills = Object.fromEntries(Object.keys(CLIPS).map(c => [c, []])), asked = {};
  const fetchStill = async (clip, i) => { const im = new Image(); im.src = src(clip, i); try { await im.decode(); stills[clip][i] = im; } catch (e) { /* the nearest loaded still stands in */ } };
  // front first, then outwards, so the head can already move a little while the rest arrives. Touch screens take every other turn and walk still
  function load(clip) {
    if (asked[clip]) return asked[clip]; if (reduce || saver) return Promise.resolve();
    let ids = [...Array(CLIPS[clip].n).keys()];
    if (clip === 'turn') { ids.sort((a, b) => Math.abs(a - FRONT) - Math.abs(b - FRONT)); }
    if (touch && (clip === 'turn' || clip === 'walk')) ids = ids.filter(i => i % 2 === 0);
    return asked[clip] = Promise.all(ids.map(i => fetchStill(clip, i)));
  }
  const nearest = (clip, i) => { const s = stills[clip]; for (let d = 0; d < CLIPS[clip].n; d++) { if (s[i - d]) return s[i - d]; if (s[i + d]) return s[i + d]; } };
  const ready = clip => stills[clip].filter(Boolean).length === CLIPS[clip].n;

  // the idea stills are close together where his head moves fast and far apart where it hardly moves, so each one keeps its frame number (24 a second)
  const IDEA = [1, 3, 5, 7, 9, 11, 13, 15, 18, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 40, 42, 45, 49, 54, 60], END = IDEA.length - 1;
  const CODE = [3, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 25, 29, 30, 31, 32, 34, 42, 43, 44, 45, 46, 48, 53, 55, 56, 57, 58, 61, 62, 63, 64, 65, 66, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 79, 82, 86];
  const TOSS = [9, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 34, 37, 40, 47, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 69, 70];
  const PAGE = [7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 28, 30, 32, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 52, 54, 57, 61, 63, 65, 67, 69, 71, 73, 75, 77, 79];
  const at = (list, f) => { let i = list.length - 1; while (i && list[i] > f) i--; return i; };
  const TYPES = [20, 58];   // the frames where his fingers are going
  const BACK = .5;   // seconds to look back down before thinking again
  const HOLD = 3400; // how long he keeps looking up before the pointer can have him back
  const TOP = 104, CHIN = 505, TILT = 24;   // crown and chin in the shared picture, and how far his features slide
  // seconds into an action → which still
  const ACTS = {
    wink: t => t < .9 ? t / .9 * 25 : t < 1.2 ? 25 : t < 1.85 ? 25 - (t - 1.2) / .65 * 25 : -1,
    wave: t => t < 4.4 ? t / 4.4 * 59 : -1,
    idea: (t, again) => { if (again) { if (t < BACK) return END * (1 - t / BACK); t -= BACK; } return at(IDEA, t * 24 + 1); },
    toss: t => t < 1.1 ? at(TOSS, 9 + t * 30) : t < 2.9 ? at(TOSS, Math.min(70, 47 + (t - 1.1) * 24)) : t < 3.8 ? at(TOSS, 42 - (t - 2.9) * 36) : -1,
    code: t => t * 24 + 3 > 88 ? -1 : at(CODE, t * 24 + 3),
  };

  class Guy {
    /* place() gives { k, ox, oy }: canvas pixels per source pixel, and where the corner of the shared picture lands */
    constructor(canvas, { act, place, code, lid, under }) {
      Object.assign(this, { cv: canvas, ctx: canvas.getContext('2d'), act, place, code, lid, under });
      this.cur = this.to = FRONT; this.want = false; this.t0 = 0; this.reveal = 1; this.scan = -1; this.ring = null; this.key = ''; this.last = 0; this.still = null; this.tip = this.tipTo = 0; this.back = 0; this.hold = false;
    }
    frame() { return this.t0 ? (performance.now() - this.t0) / 1000 * 24 + 3 : 0; }
    typing() { const f = this.frame(); return this.act === 'code' && f > TYPES[0] && f <= TYPES[1]; }
    /* true when the action really starts */
    play() {
      if (reduce || this.want || !ready(this.act)) return false;
      if (!this.t0) { this.again = false; return this.want = true; }
      // asked again while typing: he keeps going
      if (this.act === 'code') { const f = this.frame(); if (f > TYPES[0] && f <= TYPES[1]) this.t0 = performance.now() - (TYPES[0] + 2 - 3) / 24 * 1000; return false; }
      if (this.act !== 'idea' || this.back || performance.now() - this.t0 < 3200) return false;
      this.again = true; this.t0 = performance.now(); return true;
    }
    reset() { this.want = false; this.t0 = this.back = 0; this.cur = FRONT; }
    lookAt(x, y) {
      const r = this.cv.getBoundingClientRect(); if (r.bottom < -innerHeight || r.top > innerHeight * 2) return;
      const { k, ox, oy } = this.place(), f = r.width / this.cv.width;
      this.to = FRONT + clamp(-1, 1, (x - r.left - (ox + 640 * k) * f) / (innerWidth * .4)) * FRONT;
      this.tipTo = clamp(-1, 1, (y - r.top - (oy + 300 * k) * f) / (innerHeight * .5));
      if (this.t0 && this.act === 'idea' && !this.back && performance.now() - this.t0 > HOLD) this.back = performance.now();
    }
    rest() { this.to = FRONT; this.tipTo = 0; }
    // is this point on him, and not just inside the canvas?
    hit(e) { const r = this.cv.getBoundingClientRect(), f = this.cv.width / r.width, { k, ox, oy } = this.place(), x = ((e.clientX - r.left) * f - ox) / k, y = ((e.clientY - r.top) * f - oy) / k;
      return (Math.hypot((x - 640) / 235, (y - 300) / 205) < 1) || (Math.abs(x - 640) < 120 && y > 480 && y < 720); }
    pulse(e) { if (reduce) return; const r = this.cv.getBoundingClientRect(), f = this.cv.width / r.width; this.ring = { x: (e.clientX - r.left) * f, y: (e.clientY - r.top) * f, t0: performance.now(), f }; }
    draw() {
      const now = performance.now(), dt = Math.min(50, now - this.last); this.last = now;
      const busy = this.want || this.t0 || this.hold, goal = busy ? FRONT : this.to;
      this.cur += (goal - this.cur) * (1 - Math.exp(-dt / (busy ? 65 : 110)));
      this.tip += ((busy ? 0 : this.tipTo) - this.tip) * (1 - Math.exp(-dt / (busy ? 65 : 110))); if (Math.abs(this.tip) < .004) this.tip = 0;
      if (this.want && Math.abs(this.cur - FRONT) < .6) { this.want = false; this.t0 = now; }
      let clip = 'turn', i = Math.round(this.cur);
      if (this.back) { const a = END * (1 - (now - this.back) / 1000 / BACK); if (a <= 0) this.reset(); else { clip = 'idea'; i = Math.round(a); } }
      else if (this.t0) { const a = ACTS[this.act]((now - this.t0) / 1000, this.again); if (a < 0) { this.t0 = 0; this.cur = FRONT; i = FRONT; } else { clip = this.act; i = Math.round(a); } }
      if (this.still) [clip, i] = this.still;
      if (this.ring && now - this.ring.t0 > 1100) this.ring = null;
      const scanning = this.code && this.scan > -.1 && this.scan < 1.1, live = scanning || (this.code && this.ring) || this.reveal < 1 || (this.under && this.under.busy(this, now));
      const im = nearest(clip, i); if (!im) return;
      // nothing moved since the last frame: leave the canvas alone
      const tip = clip === 'turn' ? Math.round(this.tip * 60) / 60 : 0, key = `${im.src}|${this.cv.width}x${this.cv.height}|${tip}|${this.lid ? stills.lid.length : 0}`; if (key === this.key && !live) return; this.key = live ? '' : key;
      const { ctx, cv } = this, { k, ox, oy } = this.place(), c = CLIPS[clip];
      ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingQuality = 'high';
      const put = () => { if (tip) this.tilt(im, c, tip); else ctx.drawImage(im, ox + c.x * k, oy + c.y * k, c.w * k, c.h * k); };
      if (this.under) this.under.draw(ctx, k, ox, oy, now);
      if (this.reveal < 1) { const g = this.code.grid(), y = g.y + this.reveal * g.ch * g.rows; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cv.width, y); ctx.clip(); put(); ctx.restore(); this.line(g, y); return; }
      put(); if (this.lid && stills.lid[0]) { const l = CLIPS.lid; ctx.drawImage(stills.lid[0], ox + l.x * k, oy + l.y * k, l.w * k, l.h * k); this.lid(ctx, k, ox, oy); }
      if (live && this.code) this.xray(im, c, scanning, now);
    }
    /* looking up or down: the crown, the chin and the body stay put, and everything between them slides, most at the eyes */
    tilt(im, c, tip) {
      const { ctx } = this, { k, ox, oy } = this.place(), x = ox + c.x * k, w = c.w * k, sy = im.naturalHeight / c.h, end = oy + 720 * k;
      const from = y => { if (y <= TOP || y >= CHIN) return y; let s = y; for (let n = 0; n < 4; n++) s = y - tip * TILT * Math.sin((s - TOP) / (CHIN - TOP) * Math.PI) ** 2; return s; };
      const step = Math.max(2, Math.round(4 * k)); let y0 = Math.floor(oy + c.y * k);
      while (y0 < end) { const p = (y0 - oy) / k, y1 = p >= CHIN ? Math.ceil(end) : y0 + step, a = Math.max(0, from(p) - c.y), b = Math.min(c.h, from((y1 - oy) / k) - c.y); if (b > a) ctx.drawImage(im, 0, a * sy, im.naturalWidth, (b - a) * sy, x, y0, w, y1 - y0); y0 = y1; }
    }
    line(g, y) { const { ctx } = this, x1 = g.x + g.cols * g.cw, gr = ctx.createLinearGradient(g.x, 0, x1, 0); gr.addColorStop(0, 'rgba(242,242,240,0)'); gr.addColorStop(.5, 'rgba(242,242,240,.8)'); gr.addColorStop(1, 'rgba(242,242,240,0)'); ctx.fillStyle = gr; ctx.fillRect(g.x, y, x1 - g.x, Math.max(1, devicePixelRatio)); }
    /* where the scan or a ring passes, the picture opens and shows the characters he is made of, read live from the current still */
    xray(im, c, scanning, now) {
      const g = this.code.grid(), { ctx } = this, { k, ox, oy } = this.place();
      const s = this.s || (this.s = document.createElement('canvas').getContext('2d', { willReadFrequently: true }));
      if (s.canvas.width !== g.cols || s.canvas.height !== g.rows) { s.canvas.width = g.cols; s.canvas.height = g.rows; } else s.clearRect(0, 0, g.cols, g.rows);
      s.drawImage(im, (ox + c.x * k - g.x) / g.cw, (oy + c.y * k - g.y) / g.ch, c.w * k / g.cw, c.h * k / g.ch);
      const d = s.getImageData(0, 0, g.cols, g.rows).data, row = this.scan * g.rows, band = Math.max(3, g.rows * .06), r = this.ring;
      const age = r ? now - r.t0 : 0, rad = r ? age * .55 * r.f : 0, wide = r ? 42 * r.f : 1, fade = r ? 1 - age / 1100 : 0, cells = [];
      for (let y = 0; y < g.rows; y++) { const b = scanning ? 1 - Math.abs(y - row) / band : 0; if (b <= 0 && !r) continue;
        for (let x = 0; x < g.cols; x++) { const i = (y * g.cols + x) * 4; if (d[i + 3] < 110) continue;
          const px = g.x + x * g.cw, py = g.y + y * g.ch, q = r ? (1 - Math.abs(Math.hypot(px - r.x, py - r.y) - rad) / wide) * fade : 0, a = Math.max(b, q); if (a > .05) cells.push([px, py, Math.min(1, a * 1.8), d[i], y * g.cols + x]); } }
      ctx.globalCompositeOperation = 'destination-out'; for (const [x, y, a] of cells) { ctx.globalAlpha = a; ctx.fillRect(x, y, g.cw + .6, g.ch + .6); }
      ctx.globalCompositeOperation = 'source-over'; ctx.font = `${g.ch * .92}px "JetBrains Mono", monospace`; ctx.textBaseline = 'top';
      for (const [x, y, a, l, n] of cells) { ctx.globalAlpha = a; ctx.fillStyle = l > 66 ? '#f2f2f0' : '#7a7a7a'; ctx.fillText(this.code.text[n % this.code.text.length], x, y); }
      ctx.globalAlpha = 1; if (scanning) this.line(g, g.y + row * g.ch + g.ch / 2);
    }
  }
  /* He walks while the ground moves: ground() gives its position in CSS pixels. Stopped, he faces the front and is a Guy like the others */
  const TURNED = 24, LOOP = CLIPS.walk.n - TURNED - 1, FADE = 110;
  class Walker extends Guy {
    constructor(canvas, { act, place, ground }) {
      super(canvas, { act, place, under: { busy: () => false, draw: (ctx, k, ox, oy) => { const im = stills.legs[0], c = CLIPS.legs; if (im) ctx.drawImage(im, ox + c.x * k, oy + c.y * k, c.w * k, c.h * k); } } });
      Object.assign(this, { ground, on: false, side: 1, u: 0, p: 0, v: 0, gx: null, tick: 0, cut: 0, prev: document.createElement('canvas') });
    }
    async ready() { await Promise.all([load('walk'), fetchStill('legs', 0)]); this.key = ''; this.on = !!(stills.legs[0] && nearest('walk', 0)); }
    play() { return this.u ? false : super.play(); }
    /* the next still does not follow from this one, so let this one fade out over it */
    fade(now) { const { prev, cv } = this; prev.width = cv.width; prev.height = cv.height; if (cv.width && cv.height) prev.getContext('2d').drawImage(cv, 0, 0); this.cut = now; }
    draw() {
      const now = performance.now(), dt = Math.min(50, now - this.tick) || 16, x = this.ground(); this.tick = now;
      const v = this.gx === null ? 0 : (this.gx - x) / dt * 1000; this.gx = x; this.v += (v - this.v) * (1 - Math.exp(-dt / 70));
      const moving = this.on && !this.t0 && !this.want && Math.abs(this.v) > 110, dir = this.v < 0 ? -1 : 1, go = moving && dir === this.side;
      if (!this.u) { if (moving) { if (!go) this.side = dir; this.fade(now); this.u = 1; this.p = 0; } }
      else if (this.u < TURNED) { this.u += (go ? 1 : -1) * dt / 1000 * 56; if (this.u >= TURNED) this.u = TURNED; if (this.u < 1) { this.fade(now); this.u = 0; this.cur = FRONT; } }
      else if (moving && !go) { this.fade(now); this.u = 14; this.p = 0; }   // turning round: no time to finish the step
      else {
        // one cycle covers about three quarters of his height. Stopping, he finishes the step first
        this.p += (go ? clamp(.6, 1.9, Math.abs(this.v) / (this.cv.clientHeight * .75)) : 1.5) * dt / 1000 * LOOP;
        if (this.p >= LOOP) { this.p -= LOOP; if (!go) { this.p = 0; this.u = TURNED - .5; } }
      }
      const fading = now - this.cut < FADE; if (fading || this.wasFading) this.key = ''; this.wasFading = fading;
      if (!this.u) super.draw();
      else {
        const im = nearest('walk', this.u < TURNED ? Math.round(this.u) : TURNED + 1 + Math.floor(this.p)), { ctx, cv } = this, { k, ox, oy } = this.place(), c = CLIPS.walk; this.last = now; this.key = '';
        ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingQuality = 'high'; ctx.save();
        if (this.side < 0) { ctx.translate(2 * (ox + 640 * k), 0); ctx.scale(-1, 1); }
        ctx.drawImage(im, ox + c.x * k, oy + c.y * k, c.w * k, c.h * k); ctx.restore();
      }
      if (fading) { this.ctx.globalAlpha = 1 - (now - this.cut) / FADE; this.ctx.drawImage(this.prev, 0, 0); this.ctx.globalAlpha = 1; }
    }
  }
  /* every one of him watches the pointer, wherever it is on the page. On a touch screen he watches the finger while it is down */
  const all = [];
  function follow(...guys) {
    if (reduce) return; all.push(...guys); if (follow.on) return; follow.on = true;
    const look = (x, y) => all.forEach(g => g.lookAt(x, y)), rest = () => all.forEach(g => g.rest());
    if (!touch) { let last; addEventListener('pointermove', e => { last = e; look(e.clientX, e.clientY); }, { passive: true }); addEventListener('scroll', () => { if (last) look(last.clientX, last.clientY); }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { last = null; rest(); }); return; }
    const finger = e => { GUY.held = true; clearTimeout(follow.t); look(e.touches[0].clientX, e.touches[0].clientY); }, up = () => { follow.t = setTimeout(() => { GUY.held = false; rest(); }, 700); };
    for (const n of ['touchstart', 'touchmove']) addEventListener(n, finger, { passive: true }); for (const n of ['touchend', 'touchcancel']) addEventListener(n, up, { passive: true });
  }
  window.GUY = { follow, pageAt: f => at(PAGE, f), held: false, Guy, Walker, load, fetchStill, src, FRONT, CLIPS, BACK, reduce, touch };
})();
