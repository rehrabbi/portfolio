/* The 3D character. Every pose is a still in guy/, cut out on a transparent background, and a canvas shows the right one.
   turn: 49 stills from looking left to looking right, 24 faces the front. wink and wave start and end on that same front pose.
   idea starts there too, but ends looking up and stays there. */
(() => {
  const FRONT = 24;
  // x, y, w, h: where each still sits inside the 1280 x 720 picture all the clips share
  const CLIPS = {
    turn: { n: 49, x: 392, y: 100, w: 494, h: 620 },
    wink: { n: 26, x: 374, y: 104, w: 500, h: 616 },
    wave: { n: 60, x: 386, y: 104, w: 631, h: 616 },
    idea: { n: 33, x: 404, y: 102, w: 469, h: 618 },
  };
  const src = (clip, i) => `guy/${clip}-${String(i).padStart(2, '0')}.webp`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saver = !!(navigator.connection && navigator.connection.saveData);
  const clamp = (a, b, v) => Math.min(b, Math.max(a, v));

  const stills = { turn: [], wink: [], wave: [], idea: [] }, asked = {};
  const fetchStill = async (clip, i) => { const im = new Image(); im.src = src(clip, i); try { await im.decode(); stills[clip][i] = im; } catch (e) { /* the nearest loaded still stands in */ } };
  // front first, then outwards, so the head can already move a little while the rest arrives. Touch screens take every other turn still
  function load(clip) {
    if (asked[clip]) return asked[clip]; if (reduce || saver) return Promise.resolve();
    let ids = [...Array(CLIPS[clip].n).keys()];
    if (clip === 'turn') { ids.sort((a, b) => Math.abs(a - FRONT) - Math.abs(b - FRONT)); if (touch) ids = ids.filter(i => i % 2 === 0); }
    return asked[clip] = Promise.all(ids.map(i => fetchStill(clip, i)));
  }
  const nearest = (clip, i) => { const s = stills[clip]; for (let d = 0; d < CLIPS[clip].n; d++) { if (s[i - d]) return s[i - d]; if (s[i + d]) return s[i + d]; } };
  const ready = clip => stills[clip].filter(Boolean).length === CLIPS[clip].n;

  // the idea stills are close together where his head moves fast and far apart where it hardly moves, so each one keeps its frame number (24 a second)
  const IDEA = [1, 3, 5, 7, 9, 11, 13, 15, 18, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 40, 42, 45, 49, 54, 60], END = IDEA.length - 1;
  const BACK = .5;   // seconds to look back down before thinking again
  // seconds into an action → which still
  const ACTS = {
    wink: t => t < .9 ? t / .9 * 25 : t < 1.2 ? 25 : t < 1.85 ? 25 - (t - 1.2) / .65 * 25 : -1,
    wave: t => t < 4.4 ? t / 4.4 * 59 : -1,
    idea: (t, again) => { if (again) { if (t < BACK) return END * (1 - t / BACK); t -= BACK; } let i = END; while (i && IDEA[i] > t * 24 + 1) i--; return i; },
  };

  class Guy {
    /* place() gives { k, ox, oy }: canvas pixels per source pixel, and where the corner of the shared picture lands */
    constructor(canvas, { act, place, code }) {
      Object.assign(this, { cv: canvas, ctx: canvas.getContext('2d'), act, place, code });
      this.cur = this.to = FRONT; this.want = false; this.t0 = 0; this.reveal = 1; this.scan = -1; this.ring = null; this.key = ''; this.last = 0; this.still = null;
    }
    /* true when the action really starts */
    play() {
      if (reduce || this.want || !ready(this.act)) return false;
      if (!this.t0) { this.again = false; return this.want = true; }
      if (this.act !== 'idea' || performance.now() - this.t0 < 3200) return false;
      this.again = true; this.t0 = performance.now(); return true;
    }
    reset() { this.want = false; this.t0 = 0; this.cur = FRONT; }
    lookAt(clientX) { const r = this.cv.getBoundingClientRect(), mid = r.left + r.width / 2; this.to = FRONT + clamp(-1, 1, (clientX - mid) / (innerWidth * .4)) * FRONT; }
    rest() { this.to = FRONT; }
    // is this point on him, and not just inside the canvas?
    hit(e) { const r = this.cv.getBoundingClientRect(), f = this.cv.width / r.width, { k, ox, oy } = this.place(), x = ((e.clientX - r.left) * f - ox) / k, y = ((e.clientY - r.top) * f - oy) / k;
      return (Math.hypot((x - 640) / 235, (y - 300) / 205) < 1) || (Math.abs(x - 640) < 120 && y > 480 && y < 720); }
    pulse(e) { if (reduce) return; const r = this.cv.getBoundingClientRect(), f = this.cv.width / r.width; this.ring = { x: (e.clientX - r.left) * f, y: (e.clientY - r.top) * f, t0: performance.now(), f }; }
    draw() {
      const now = performance.now(), dt = Math.min(50, now - this.last); this.last = now;
      const busy = this.want || this.t0, goal = busy ? FRONT : this.to;
      this.cur += (goal - this.cur) * (1 - Math.exp(-dt / (busy ? 65 : 110)));
      if (this.want && Math.abs(this.cur - FRONT) < .6) { this.want = false; this.t0 = now; }
      let clip = 'turn', i = Math.round(this.cur);
      if (this.t0) { const a = ACTS[this.act]((now - this.t0) / 1000, this.again); if (a < 0) { this.t0 = 0; this.cur = FRONT; i = FRONT; } else { clip = this.act; i = Math.round(a); } }
      if (this.still) [clip, i] = this.still;
      if (this.ring && now - this.ring.t0 > 1100) this.ring = null;
      const scanning = this.code && this.scan > -.1 && this.scan < 1.1, live = scanning || (this.code && this.ring) || this.reveal < 1;
      const im = nearest(clip, i); if (!im) return;
      // nothing moved since the last frame: leave the canvas alone
      const key = `${im.src}|${this.cv.width}x${this.cv.height}`; if (key === this.key && !live) return; this.key = live ? '' : key;
      const { ctx, cv } = this, { k, ox, oy } = this.place(), c = CLIPS[clip];
      ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingQuality = 'high';
      const put = () => ctx.drawImage(im, ox + c.x * k, oy + c.y * k, c.w * k, c.h * k);
      if (this.reveal < 1) { const g = this.code.grid(), y = g.y + this.reveal * g.ch * g.rows; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cv.width, y); ctx.clip(); put(); ctx.restore(); this.line(g, y); return; }
      put(); if (live) this.xray(im, c, scanning, now);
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
  window.GUY = { Guy, load, fetchStill, src, FRONT, CLIPS, BACK, reduce, touch };
})();
