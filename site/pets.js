/* The Siamese cat and the sparrow. They live on top of the page: they nap, play tag and climb on whatever the section
   gives them (a window, a heading, a tile), and when you scroll they run ahead with you, the sparrow first.
   Each animal is one small canvas that is moved around; its mind is a generator that gives back control every frame. */
(() => {
  // one sheet per action. w and h: one cell. ax, ay: the spot in the cell where the animal stands
  const CLIPS = {
    walk: { n: 20, cols: 6, w: 226, h: 232, ax: 123.2, ay: 224.8, fps: 24, s: 0.4 },
    run: { n: 14, cols: 5, w: 261, h: 238, ax: 149.6, ay: 231.2, fps: 24, s: 0.4 },
    rise: { n: 31, cols: 6, w: 292, h: 230, ax: 168.8, ay: 225.6, fps: 18, s: 0.4 },
    wash: { n: 53, cols: 8, w: 207, h: 239, ax: 92.8, ay: 234.4, fps: 14, s: 0.4 },
    look: { n: 52, cols: 8, w: 256, h: 230, ax: 152.0, ay: 225.6, fps: 14, s: 0.4 },
    paw: { n: 55, cols: 8, w: 270, h: 236, ax: 144.8, ay: 231.2, fps: 18, s: 0.4 },
    jump: { n: 51, cols: 8, w: 262, h: 262, ax: 142.4, ay: 257.6, fps: 24, s: 0.4 },
    wake: { n: 45, cols: 8, w: 242, h: 233, ax: 124.8, ay: 227.2, fps: 14, s: 0.4 },
    turn: { n: 21, cols: 6, w: 235, h: 233, ax: 110.4, ay: 225.6, fps: 24, s: 0.4 },
    round: { n: 18, cols: 5, w: 220, h: 136, ax: 106.3, ay: 131.6, fps: 30, s: 0.23 },
    fly: { n: 18, cols: 5, w: 171, h: 146, ax: 86.0, ay: 133.9, fps: 30, s: 0.23 },
    peck: { n: 45, cols: 8, w: 160, h: 148, ax: 71.3, ay: 144.4, fps: 20, s: 0.23 },
    peer: { n: 54, cols: 8, w: 143, h: 136, ax: 69.9, ay: 132.5, fps: 15, s: 0.23 },
    land: { n: 21, cols: 6, w: 164, h: 132, ax: 81.9, ay: 128.3, fps: 24, s: 0.23 },
    bigfly: { n: 18, cols: 5, w: 461, h: 393, ax: 231.9, ay: 360.8, fps: 30, s: 0.62 },
    big: { n: 21, cols: 5, w: 441, h: 355, ax: 220.7, ay: 346.0, fps: 24, s: 0.62 },
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (a, b, v) => Math.max(a, Math.min(b, v)), $ = (s, e = document) => e.querySelector(s);
  const pick = a => a[Math.random() * a.length | 0], rnd = (a, b) => a + Math.random() * (b - a), now = () => performance.now();
  const phone = Math.min(innerWidth, innerHeight) < 600, ROOT = phone ? 'pets/s/' : 'pets/';
  let H = 100, DT = 16, on = false, still = reduce, mode = 'rest', section = null;
  const size = () => { H = clamp(66, 124, Math.min(innerHeight * .135, innerWidth * .19)); };

  /* ---------- pictures ---------- */
  const sheets = {}, asked = {};
  const load = n => asked[n] || (asked[n] = new Promise(done => { const im = new Image(); im.src = `${ROOT}${n}.webp?v=1`; im.decode().then(() => { const c = CLIPS[n]; sheets[n] = { im, w: im.naturalWidth / c.cols, h: im.naturalHeight / Math.ceil(c.n / c.cols) }; done(true); }, () => done(false)); }));
  const has = (...n) => n.every(k => sheets[k]);
  function stamp(ctx, n, i, k) { const s = sheets[n], c = CLIPS[n]; if (!s) return false; i = clamp(0, c.n - 1, Math.round(i)); ctx.drawImage(s.im, (i % c.cols) * s.w, Math.floor(i / c.cols) * s.h, s.w, s.h, -c.ax * k, -c.ay * k, c.w * k, c.h * k); return true; }

  /* ---------- places to stand ---------- */
  const edge = () => innerWidth > 900 ? 50 : 4, roof = () => { const b = $('.topbar'); return b ? b.getBoundingClientRect().bottom + 2 : 60; };
  const metrics = {}, pen = document.createElement('canvas').getContext('2d');
  // how far below the top of its line box a capital letter starts, and where the letters stand
  function caps(el) { const s = getComputedStyle(el), key = s.fontWeight + s.fontSize + s.fontFamily; if (metrics[key]) return metrics[key]; pen.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const m = pen.measureText('H'); return metrics[key] = { top: m.fontBoundingBoxAscent - m.actualBoundingBoxAscent, base: m.fontBoundingBoxAscent, size: parseFloat(s.fontSize) }; }
  const range = document.createRange();
  // the lines of a big heading, as boxes around the capitals
  function lines(el) {
    const m = caps(el), out = []; range.selectNodeContents(el);
    for (const r of range.getClientRects()) { if (r.width < 2) continue; const q = out.find(o => Math.abs(o.t0 - r.top) < r.height * .4); if (q) { q.l = Math.min(q.l, r.left); q.r = Math.max(q.r, r.right); } else out.push({ t0: r.top, l: r.left, r: r.right, t: r.top + m.top, b: r.top + m.base }); }
    return out;
  }
  const FLOOR = { floor: true, x0: () => 0, y: () => { const g = section && section.id === 'experience' && $('#walkGuy'); if (g) { const r = g.getBoundingClientRect(); if (r.bottom < innerHeight && r.bottom > innerHeight * .5) return r.bottom - 1; } return innerHeight - 5; }, span: () => [edge(), innerWidth - 8] };
  const onBox = (el, dy = 1) => el._top || (el._top = { el, x0: () => el.getBoundingClientRect().left, y: () => el.getBoundingClientRect().top + dy, span: () => { const r = el.getBoundingClientRect(); return [r.left, r.right]; } });
  const onLine = (el, i) => (el._line || (el._line = []))[i] || (el._line[i] = { el, line: i, x0: () => el.getBoundingClientRect().left, y: () => { const l = lines(el)[i]; return l ? l.t + 2 : -999; }, span: () => { const l = lines(el)[i]; return l ? [l.l, l.r] : [0, 0]; } });
  // the painted branch in the sky behind About, until the card covers it
  const BRANCH = { sky: true, x0: () => 0, span: () => { const r = $('#about canvas.night').getBoundingClientRect(), x = r.left + r.width * .757; return [x - 200, x + 200]; }, at: () => { const r = $('#about canvas.night').getBoundingClientRect(); return r.left + r.width * .757; },
    y: () => { const r = $('#about canvas.night').getBoundingClientRect(), card = $('#about .card'), c = card.getBoundingClientRect(); return (+card.style.getPropertyValue('--open') || 0) > .12 || BRANCH.at() < c.right + H * .25 ? -999 : r.top + r.height * .643; } };
  /* what each section offers: for both, and for the sparrow alone. The first one is where the cat goes when it arrives */
  const PLACES = {
    home: { both: [FLOOR], bird: ['=.h-type .l1'] },
    about: { both: [FLOOR], bird: [BRANCH, '.cmark.big'] },
    experience: { both: [FLOOR], bird: ['.fd .ico'] },
    work: { both: ['#wx', FLOOR, '=.intro h2'], bird: ['#wxTabs', '.reel-track > *'] },
    stack: { both: ['.marq', FLOOR, '=.intro h2', '#stackTable > *:not(:first-child)'], bird: ['#stackTable button, #stackTable .tile'] },
    services: { both: ['#acc .item:first-child', FLOOR, '=.intro h2'], bird: [] },
    books: { both: ['#book', '.win.ls', FLOOR], bird: ['=h2'] },
    finale: { both: [FLOOR, '.commit'], bird: [] },
    contact: { both: ['=h2', FLOOR], bird: [] },
  };
  function surfaces(who) {
    const p = section && PLACES[section.id]; if (!p) return [FLOOR]; const out = [];
    for (const s of who === 'bird' ? p.both.concat(p.bird) : p.both) {
      if (typeof s !== 'string') { out.push(s); continue; }
      const text = s[0] === '=', list = [...section.querySelectorAll(text ? s.slice(1) : s)];
      for (const el of list) { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth || !r.width || +getComputedStyle(el).opacity < .6) continue; if (text) lines(el).forEach((l, i) => out.push(onLine(el, i))); else out.push(onBox(el)); }
    }
    return out;
  }
  /* everything they must not sit on: words, buttons, pictures, and his face */
  function blocks() {
    const out = [], box = (r, el, line = -1) => { if (r.width > 1 && r.bottom > 0 && r.top < innerHeight) out.push({ l: r.left, r: r.right, t: r.top, b: r.bottom, el, line }); };
    if (!section) return out;
    const walk = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, n => n.data.trim() && !n.parentElement.closest('.ghost, script, style, .beam, .peek, #cube') ? 1 : 2); let n; const big = new Set();
    while (n = walk.nextNode()) {
      const e = n.parentElement, host = e.closest('h1 > span, h2'); if (host && caps(host).size > 34) { if (!big.has(host)) { big.add(host); lines(host).forEach((l, i) => out.push({ l: l.l, r: l.r, t: l.t, b: l.b, el: host, line: i })); } continue; }
      range.selectNode(n); for (const r of range.getClientRects()) box(r, e);
    }
    section.querySelectorAll('a, button, input, img, .win, .rightp, .leftp, .pill').forEach(e => box(e.getBoundingClientRect(), e));
    for (const g of (window.GUY && GUY.list) || []) { if (!section.contains(g.cv) || !g.cv.width) continue; const r = g.cv.getBoundingClientRect(), f = r.width / g.cv.width, { k, ox, oy } = g.place(), X = x => r.left + (ox + x * k) * f, Y = y => r.top + (oy + y * k) * f;
      out.push({ l: X(430), r: X(850), t: Y(95), b: Math.min(r.bottom, Y(520)), el: g.cv, line: -1 }, { l: X(535), r: X(745), t: Y(520), b: Math.min(r.bottom, Y(1100)), el: g.cv, line: -1, soft: true }); }
    return out;
  }
  /* the free stretches where an animal this wide and this tall can be */
  function spots(pet, list = blocks()) {
    const w = pet.wide / 2, h = pet.tall, top = roof(), out = [];
    for (const s of surfaces(pet.name)) {
      const y = s.y(); if (y - h < top || y > innerHeight) continue;
      if (s.sky) { const x = s.at(); if (x > w && x < innerWidth - w) out.push({ s, a: x, b: x }); continue; }
      let [x0, x1] = s.span(), free = [[Math.max(x0 + w * .7, edge() + w), Math.min(x1 - w * .7, innerWidth - 8 - w)]];
      for (const o of list) {
        if (o.b <= y - h || o.t >= y - 3 || (s.el && o.el === s.el && o.line === (s.line ?? -1))) continue; const l = o.l - w - 3, r = o.r + w + 3;
        free = free.flatMap(([a, b]) => r <= a || l >= b ? [[a, b]] : [[a, l], [r, b]]).filter(([a, b]) => b - a >= 0);
      }
      for (const [a, b] of free) out.push({ s, a, b });
    }
    // no room beside him, as on a phone: in front of his jacket is fine, in front of his face never
    return out.length || !list.some(o => o.soft) ? out : spots(pet, list.filter(o => !o.soft));
  }
  // near: an x to stay close to. far: an x to get away from. first: the section's favourite
  function choose(pet, { near, far, first, other } = {}) {
    let all = spots(pet); const mate = pet === cat ? bird : cat;
    if (mate.seen && mate.surf) all = all.flatMap(p => { if (Math.abs(p.s.y() - mate.y) > H * 1.1) return [p]; const g = H * 1.15, out = []; if (mate.x - g > p.a) out.push({ s: p.s, a: p.a, b: Math.min(p.b, mate.x - g) }); if (mate.x + g < p.b) out.push({ s: p.s, a: Math.max(p.a, mate.x + g), b: p.b }); return out; });
    if (other && all.some(p => p.s !== pet.surf)) all = all.filter(p => p.s !== pet.surf);
    if (!all.length) return null;
    const sky = all.find(p => p.s.sky); if (sky && pet.surf !== sky.s) all = [sky];   // the branch first, while it is there
    if (first) { const fav = surfaces(pet.name)[0], f = all.filter(p => p.s === fav); if (pet === cat && f.length) all = f; }
    const tries = Array.from({ length: near === undefined && far === undefined ? 1 : 7 }, () => { const p = pick(all); return { s: p.s, x: rnd(p.a, p.b), a: p.a, b: p.b }; });
    const d = q => Math.abs(q.x - (near ?? far)); return tries.sort((p, q) => near !== undefined ? d(p) - d(q) : d(q) - d(p))[0];
  }
  const clear = pet => { if (!pet.surf || pet.surf.pet || pet.surf.sky) return !!pet.surf && pet.surf.y() > roof(); return spots(pet).some(p => p.s === pet.surf && pet.x >= p.a - 6 && pet.x <= p.b + 6); };

  /* ---------- an animal ---------- */
  function* wait(s) { for (let t = 0; t < s; t += DT / 1000) yield; }
  class Pet {
    constructor(name, left, up, below) {
      Object.assign(this, { name, left, up, below, x: -400, y: 0, sx: 0, dir: 1, face: 1, t: 0, ms: 0, spin: name === 'cat' ? 'turn' : 'round', tilt: 0, surf: null, clip: '', i: 0, seen: false, alpha: 0, shade: 1, busy: false, brain: null, wish: null, key: '', cut: 0, fade: 110 });
      this.cv = document.createElement('canvas'); this.cv.className = 'pet pet-' + name; this.cv.setAttribute('aria-hidden', 'true'); this.ctx = this.cv.getContext('2d'); this.old = document.createElement('canvas'); document.body.append(this.cv); this.fit();
    }
    fit() {
      this.k = this.name === 'cat' ? H / 222 : H * .5 / 128; this.wide = this.name === 'cat' ? H * .74 : H * .5; this.tall = this.name === 'cat' ? H * .98 : H * .52;
      const q = this.q = Math.min(1.25, this.k * Math.min(2, devicePixelRatio)); this.cv.width = this.old.width = Math.ceil(this.left * 2 * q); this.cv.height = this.old.height = Math.ceil((this.up + this.below) * q);
      this.cv.style.width = this.left * 2 * this.k + 'px'; this.cv.style.height = (this.up + this.below) * this.k + 'px'; this.key = '';
    }
    think(f) { this.wish = f; }
    sit(s, x) { this.surf = s; this.sx = x - s.x0(); this.x = x; this.y = s.y(); }
    // the last picture stays for a moment and fades into the next one
    keep(ms = 110) { const o = this.old.getContext('2d'); o.clearRect(0, 0, this.old.width, this.old.height); o.drawImage(this.cv, 0, 0); this.cut = now(); this.fade = ms; }
    pose(clip, i) { if (!this.t && clip !== this.clip && !joined(this.clip, this.i, clip, i)) this.keep(); this.clip = clip; this.i = i; }
    /* turning round, in real pictures: dir is the side it wants to face, face the side it faced last, t how far round it is.
       The sparrow waits until its wings are open. A change of mind halfway turns it back */
    swing() {
      const last = CLIPS[this.spin].n - 1, step = DT / (this.ms || 460) * last;
      if (still || !this.seen) { this.face = this.dir; this.t = 0; return; }
      if (this.dir === this.face) { if (this.t && !(this.t = Math.max(0, this.t - step))) this.keep(45); return; }
      if (!sheets[this.spin]) { this.keep(); this.face = this.dir; return; }
      if (!this.t) { if (this === bird && this.clip !== 'fly' && !(this.clip === 'land' && this.i < 9)) return; this.keep(45); }
      this.t += step; if (this.t >= last) { this.keep(45); this.face = this.dir; this.t = 0; }
    }
    /* play a clip from one picture to another, either way round */
    *act(clip, { from = 0, to = CLIPS[clip].n - 1, rate = 1 } = {}) {
      if (!sheets[clip]) { load(clip); return; } let i = from; const d = Math.sign(to - from) || 1; this.pose(clip, i);
      while (i !== to) { yield; i = d > 0 ? Math.min(to, i + DT / 1000 * CLIPS[clip].fps * rate) : Math.max(to, i - DT / 1000 * CLIPS[clip].fps * rate); this.pose(clip, i); }
    }
    step() {
      if (this.surf) { this.x = this.surf.x0() + this.sx; const y = this.surf.y(); this.y = this.surf.floor && Math.abs(y - this.y) < 200 ? this.y + (y - this.y) * Math.min(1, DT / 70) : y; }
      if (this.wish && !this.busy) { const f = this.wish; this.wish = null; this.brain = f(); }
      if (this.brain && this.brain.next().done) this.brain = null;
      this.draw();
    }
    draw() {
      const want = this.seen ? 1 : 0; this.alpha = still ? want : clamp(0, 1, this.alpha + Math.sign(want - this.alpha) * DT / 260); const st = this.cv.style; st.visibility = this.alpha > 0 ? 'visible' : 'hidden'; if (!this.alpha || !this.clip) return;
      this.swing(); const turning = this.t > 0, clip = turning ? this.spin : this.clip, far = this.t / (CLIPS[this.spin].n - 1), part = far - Math.sin(far * 2 * Math.PI) * .11, i = turning ? part * (CLIPS[this.spin].n - 1) : this.i;   // it starts and ends gently
      st.opacity = this.alpha; st.transform = `translate3d(${(this.x - this.left * this.k).toFixed(2)}px, ${(this.y - this.up * this.k).toFixed(2)}px, 0) rotate(${(this.tilt * this.face * (turning ? 1 - 2 * part : 1)).toFixed(3)}rad)`;
      if (!sheets[clip]) return;   // still on its way: keep the last picture
      const mix = still ? 0 : 1 - (now() - this.cut) / this.fade, key = `${clip}${Math.round(i)}|${this.face}|${this.shade.toFixed(1)}|${mix > 0 ? now() : 0}`; if (key === this.key) return; this.key = key;
      const { ctx, cv, q } = this; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingQuality = 'high'; ctx.translate(this.left * q, this.up * q);
      if (this.shade > .02) { const w = (this.name === 'cat' ? 78 : 34) * q; ctx.save(); ctx.scale(1, .13); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(44,38,66,${.34 * this.shade})`); g.addColorStop(1, 'rgba(44,38,66,0)'); ctx.fillStyle = g; ctx.fillRect(-w, -w, w * 2, w * 2); ctx.restore(); }
      ctx.scale(this.face, 1); stamp(ctx, clip, i, q); if (mix > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = mix; ctx.drawImage(this.old, 0, 0); ctx.globalAlpha = 1; }
    }
  }
  // pictures that already follow each other need no cross fade
  const ends = { rise: ['sit', 'stand'], wash: ['sit', 'sit'], look: ['sit', 'sit'], paw: ['sit', 'sit'], wake: ['sleep', 'sit'], jump: ['stand', 'stand'], peck: ['perch', 'perch'], peer: ['perch', 'perch'], land: ['air', 'perch'], fly: ['air', 'air'] };
  const state = (c, i) => !ends[c] ? c : i <= .5 ? ends[c][0] : i >= CLIPS[c].n - 1.5 ? ends[c][1] : c === 'fly' ? 'air' : 'mid';
  const joined = (c, i, d, j) => c === d || (state(c, i) === state(d, j) && state(c, i) !== 'mid');

  /* ---------- the cat ---------- */
  size();
  const cat = new Pet('cat', 176, 264, 22), bird = new Pet('bird', 116, 150, 14);
  function* turn(dir, ms = 460) { cat.dir = dir; cat.ms = ms; while (cat.seen && cat.face !== cat.dir) yield; }
  // get to sleep, sit or stand from whatever it is doing now
  function* pose(want, rate = 1.25) {
    const ORDER = ['sleep', 'sit', 'stand'], c = cat, last = CLIPS[c.clip] ? CLIPS[c.clip].n - 1 : 0; let at;
    if (c.clip === 'wake') { const up = want !== 'sleep'; yield* c.act('wake', { from: c.i, to: up ? last : 0, rate }); at = up ? 1 : 0; }
    else if (c.clip === 'rise') { const up = want === 'stand'; yield* c.act('rise', { from: c.i, to: up ? last : 0, rate }); at = up ? 2 : 1; }
    else if (['wash', 'look', 'paw'].includes(c.clip)) { if (c.i > 0 && c.i < last) yield* c.act(c.clip, { from: c.i, to: c.i > last * .6 ? last : 0, rate: rate * 2.4 }); at = 1; }
    else at = 2;
    const go = ORDER.indexOf(want); if (at === 2 && go < 2 && c.face !== c.dir) yield* turn(c.dir, 380);
    while (at < go) { yield* at === 0 ? c.act('wake', { rate }) : c.act('rise', { rate }); at++; }
    while (at > go) { yield* at === 2 ? c.act('rise', { from: CLIPS.rise.n - 1, to: 0, rate }) : c.act('wake', { from: CLIPS.wake.n - 1, to: 0, rate }); at--; }
  }
  const PACE = { walk: 1.15, run: 3.9 };
  function gait(name, rate = 1) { const c = cat, n = CLIPS[name].n; c.pose(name, c.clip === name ? (c.i + DT / 1000 * CLIPS[name].fps * rate) % n : 0); }
  function* walkTo(x, name = 'walk', fast = 1) {   // x is measured from the left of what it stands on
    const c = cat; if (Math.abs(x - c.sx) < 6) return; yield* pose('stand', name === 'run' ? 3 : 1.4); yield* turn(x > c.sx ? 1 : -1, name === 'run' ? 420 : 560); let v = 0;
    while ((x - c.sx) * c.dir > 1) { v += (PACE[name] * H * fast - v) * Math.min(1, DT / 110); gait(name, clamp(.5, 1.5, v / (PACE[name] * H))); c.sx += c.dir * Math.min(v * DT / 1000, (x - c.sx) * c.dir); yield; }
  }
  function* leap(s, x, quick) {
    const c = cat; yield* pose('stand', quick ? 4 : 1.6); const aim = () => s.x0() + x; if (Math.abs(aim() - c.x) > 8) yield* turn(aim() > c.x ? 1 : -1, quick ? 300 : 460);
    if (!has('jump')) { load('jump'); c.sit(s, aim()); return; }
    c.busy = true; yield* c.act('jump', { from: quick ? 11 : 3, to: 20, rate: quick ? 2.6 : 1.8 });
    const x0 = c.x, y0 = c.y, d = Math.hypot(aim() - x0, s.y() - y0), T = clamp(.42, .95, .36 + d / 1400), arc = H * .3 + Math.abs(s.y() - y0) * .22; c.surf = null;
    for (let t = 0; t < T; t += DT / 1000) { const u = t / T; c.x = x0 + (aim() - x0) * u; c.y = y0 + (s.y() - y0) * u - arc * 4 * u * (1 - u); c.shade = Math.max(0, 1 - 5 * Math.min(u, 1 - u)); c.pose('jump', 20 + 29 * u); yield; }
    c.shade = 1; c.sit(s, aim()); c.pose('jump', 50); c.busy = false; yield* wait(.1);
  }
  const floorX = x => clamp(edge() + H * .4, innerWidth - 8 - H * .4, x);
  function* goTo(p, name = 'run') {
    const c = cat, rel = p.x - p.s.x0();
    if (!c.seen || !c.surf) { const side = p.x < innerWidth / 2 ? -1 : 1; c.sit(FLOOR, side < 0 ? -H : innerWidth + H); c.y = FLOOR.y(); c.pose('run', 0); c.dir = c.face = -side; c.seen = true; c.alpha = 1; }
    if (c.surf === p.s) { yield* walkTo(rel, name); return; }
    if (!c.surf.floor && Math.abs(p.x - c.x) > H * 5) yield* leap(FLOOR, floorX(c.x + Math.sign(p.x - c.x) * H * 1.5));
    if (c.surf.floor) { const from = p.s.x0() + rel, side = c.x < from ? -1 : 1, near = floorX(from + side * H * 1.5); if (Math.abs(from - c.x) > H * 2.6 || Math.abs(from - c.x) < H * .5) yield* walkTo(near, 'run'); }
    yield* leap(p.s, rel);
  }
  function* leave(dir) { const c = cat; if (!c.seen) return; if (c.surf && !c.surf.floor) yield* leap(FLOOR, floorX(c.x + dir * H), true); yield* walkTo(dir > 0 ? innerWidth + H * 1.2 : -H * 1.2, 'run', 2.4); c.seen = false; c.alpha = 0; }
  const toward = (c, x) => { if (Math.abs(x - c.x) > H * .5) c.dir = x > c.x ? 1 : -1; };
  function* nap(s) { const c = cat; c.pet = ''; yield* pose('sleep', 1); c.asleep = true; if (bird.seen && !bird.lent && Math.random() < .75) bird.think(() => ride()); for (let t = 0; t < s && c.asleep; t += DT / 1000) yield; c.asleep = false; if (bird.surf === BACK) bird.think(() => birdLife()); yield* pose('sit', 1); }
  const ACTS = {
    *wash() { yield* pose('sit'); yield* cat.act('wash'); },
    *look() { yield* pose('sit'); yield* cat.act('look'); },
    *paw() { yield* pose('sit'); yield* cat.act('paw'); },
    *stroll() { const p = spots(cat).find(q => q.s === cat.surf && cat.x >= q.a - 9 && cat.x <= q.b + 9); if (!p || p.b - p.a < H * .8) return yield* ACTS.hop(); const far = cat.x - p.a > p.b - cat.x ? rnd(p.a, Math.max(p.a, cat.x - H * .6)) : rnd(Math.min(p.b, cat.x + H * .6), p.b); yield* walkTo(far - cat.surf.x0()); yield* wait(.3); },
    *hop() { const p = choose(cat, { far: cat.x, other: true }); if (p) yield* goTo(p); },
    *nap() { yield* nap(rnd(7, 12)); },
    /* tag: the sparrow flies off, the cat runs after it, looks up and reaches. It never gets there */
    *tag() {
      if (!bird.seen || bird.lent) return yield* ACTS.hop(); yield* pose('stand', 1.5); toward(cat, bird.x); yield* wait(.25); const to = choose(bird, { far: bird.x }); if (!to) return; bird.think(() => birdLife(to)); yield* wait(.35);
      const p = choose(cat, { near: to.x - Math.sign(to.x - cat.x) * H * 1.4 }); if (p) yield* goTo(p); toward(cat, to.x); yield* pose('sit', 1.5); yield* cat.act(Math.random() < .6 ? 'paw' : 'look');
    },
  };
  const bag = names => { let left = []; return () => { if (!left.length) { left = names.slice().sort(() => Math.random() - .5); } return left.pop(); }; };
  const catNext = bag(['wash', 'tag', 'look', 'stroll', 'tag', 'nap', 'paw', 'hop', 'stroll']);
  function* catLife(first) {
    if (first) yield* goTo(first);
    for (;;) {
      if (!cat.surf || !clear(cat)) { const p = choose(cat, { near: cat.seen ? cat.x : rnd(0, innerWidth) }); if (p) yield* goTo(p); else { yield* leave(cat.dir); yield* wait(2); continue; } }
      yield* ACTS[catNext()](); yield* wait(rnd(.3, 1.4));
    }
  }
  /* while the page moves the cat runs on the floor, in the direction you scroll: down is to the right */
  let flow = 0, heading = 1;
  const him = () => { const g = section && section.id === 'experience' && $('#walkGuy'), r = g && g.getBoundingClientRect(); return r && r.left > 0 && r.right < innerWidth + 40 && r.top < innerHeight * .8 && r.bottom > innerHeight * .5 ? r : null; };
  const lead = () => { const r = him(); return r ? r.left + r.width * .5 - Math.max(H * 1.35, r.width * .5) : innerWidth * (heading > 0 ? .6 : .36); };
  function* catRun() {
    const c = cat; c.asleep = false; if (!c.seen || !c.surf) { c.sit(FLOOR, heading > 0 ? -H : innerWidth + H); c.y = FLOOR.y(); c.pose('run', 0); c.dir = c.face = heading; c.seen = true; c.alpha = 1; }
    if (c.surf !== FLOOR) yield* leap(FLOOR, floorX(c.x + heading * H * 1.2), true); else yield* pose('stand', 3.4);
    let v = 0;
    for (;;) { c.dir = heading; c.ms = 400; const to = floorX(lead()), d = to - c.sx, max = PACE.run * H * (c.face === c.dir ? 1.25 : .5); v += (clamp(-max, max, d * 2.4) - v) * Math.min(1, DT / 160); c.sx += v * DT / 1000; const fast = Math.abs(flow) + Math.abs(v); gait(has('run') && fast > 240 ? 'run' : 'walk', fast > 240 ? clamp(.75, 1.35, fast / 1100) : clamp(.5, 1.2, fast / 140)); yield; }
  }

  /* ---------- the sparrow ---------- */
  const PERCH = ['peck', 'peer'];
  function* fly(s, x) {   // x measured from the left of the perch, like the cat's
    const b = bird, aim = () => s.x0() + x, x0 = b.x, y0 = b.y, d = Math.hypot(aim() - x0, s.y() - y0), L = CLIPS.land.n - 1; b.surf = null; if (!has('fly', 'land')) { b.sit(s, aim()); b.pose('land', L); return; }
    if (Math.abs(aim() - x0) > 12) b.dir = aim() > x0 ? 1 : -1;
    // wings: folded to open, then whole beats, then the landing. The number of beats is chosen so that the pictures meet
    b.ms = 460; const round = b.face !== b.dir, up = b.clip === 'fly' ? 0 : b.clip === 'land' ? b.i : L, t1 = up / 62, n0 = b.clip === 'fly' ? b.i : 15, down = L / 26, want = Math.max(round ? 14 : 0, clamp(.1, 2.6, d / (H * 4.6) + .25) * 30);   // enough time in the air to turn round
    let beats = ((14 - n0) % 18 + 18) % 18; while (beats + 9 < want) beats += 18; if (d < H * .9 && up && !round) beats = 0;
    const T = t1 + beats / 30 + down, dx = aim() - x0, lift = clamp(H * .35, H * 1.5, d * .3);
    for (let t = 0; t < T; t += DT / 1000) {
      const u = t / T, e = u * u * (3 - 2 * u), v = 1 - e, X = aim(), Y = s.y(), px = b.x, py = b.y;
      b.x = v * v * v * x0 + 3 * v * v * e * (x0 + dx * .2) + 3 * v * e * e * (X - dx * .22) + e * e * e * X; b.y = v * v * v * y0 + 3 * v * v * e * (y0 - lift) + 3 * v * e * e * (Y - lift * .9) + e * e * e * Y;
      b.tilt += (clamp(-.3, .3, (b.y - py) / (Math.abs(b.x - px) + 2) * .35) * Math.sin(Math.PI * u) - b.tilt) * .12; b.shade = clamp(0, 1, 1 - Math.min(u, 1 - u) * 9);
      if (t < t1) b.pose('land', up * (1 - t / t1)); else if (t < T - down) b.pose('fly', (n0 + (t - t1) * 30) % 18); else b.pose('land', (t - T + down) * 26);
      yield;
    }
    b.tilt = 0; b.shade = s.pet ? 0 : 1; b.sit(s, aim()); b.pose('land', L);
  }
  const BACK = { pet: true, x0: () => cat.x, y: () => cat.y - H * .43, span: () => [cat.x, cat.x] };
  function* flyIn(p) { const b = bird; if (!b.seen || (!b.surf && b.clip !== 'fly')) { b.surf = null; b.x = p.x > innerWidth / 2 ? innerWidth + H : -H; b.y = Math.max(roof() + H * .4, p.s.y() - H * 2.4); b.pose('fly', 0); b.dir = b.face = b.x < p.x ? 1 : -1; b.seen = true; b.alpha = 1; } yield* fly(p.s, p.x - p.s.x0()); }
  function* ride() { yield* fly(BACK, -cat.dir * H * .06); for (;;) { yield* bird.act('peer'); yield* wait(rnd(.5, 2)); } }
  function* flee(dir) { const b = bird; if (!b.seen) return; const x = b.x + dir * innerWidth, out = { x0: () => 0, y: () => -H }; yield* fly(out, x); b.seen = false; b.alpha = 0; b.surf = null; }
  const birdNext = bag(['peck', 'peer', 'go', 'peck', 'go', 'peer', 'near']);
  function* birdLife(first) {
    const b = bird; if (first) yield* flyIn(first);
    for (;;) {
      if (!b.seen || !b.surf || b.surf === BACK || !clear(b)) { const p = choose(b, { near: b.seen ? b.x : rnd(0, innerWidth) }); if (p) yield* flyIn(p); else { yield* flee(b.dir); yield* wait(2); continue; } }
      const a = birdNext();
      if (PERCH.includes(a)) yield* b.act(a); else { const p = choose(b, a === 'go' ? { far: b.x } : { near: cat.x + H * 1.6 * -cat.dir }); if (p) yield* flyIn(p); }
      for (let t = 0, T = rnd(.3, 1.6); t < T; t += DT / 1000) { if (close()) break; yield; }
      if (close()) { const p = choose(b, { far: cat.x }); if (p) yield* flyIn(p); }
    }
  }
  const close = () => cat.seen && !cat.asleep && bird.surf && bird.surf !== BACK && Math.abs(cat.x - bird.x) < H * .85 && Math.abs(cat.y - bird.y) < H * .9;
  /* ahead of the cat while the page moves */
  function* birdLead() {
    const b = bird; if (!b.seen) { b.x = heading > 0 ? -H : innerWidth + H; b.y = innerHeight * .5; b.seen = true; b.alpha = 1; b.pose('fly', 0); b.dir = b.face = heading; }
    b.surf = null; let vx = 0, vy = 0, i = b.clip === 'fly' ? b.i : 15, up = b.clip === 'land' ? b.i : b.clip === 'fly' ? 0 : CLIPS.land.n - 1, t = rnd(0, 9);
    for (;;) {
      const s = DT / 1000; t += s; if (up > 0) { up = Math.max(0, up - s * 64); b.pose('land', up); } else { i = (i + s * 30) % 18; b.pose('fly', i); }
      b.shade = Math.max(0, b.shade - s * 6); b.dir = heading; b.ms = 420; const m = H * .5, r = him(), tx = clamp(edge() + m, innerWidth - m - 8, (r ? r.left + r.width / 2 - H * .9 * (heading < 0) : cat.seen ? cat.x : innerWidth / 2) + heading * H * (r ? .9 : 1.75) + Math.sin(t * 1.3) * H * .2), ty = Math.max(roof() + H * .7, (r ? r.top - H * .02 : FLOOR.y() - H * 1.35) + Math.sin(t * 2.3) * H * .16);
      vx += ((tx - b.x) * 16 - vx * 6.6) * s; vy += ((ty - b.y) * 16 - vy * 6.6) * s; b.x += vx * s; b.y += vy * s; b.tilt += (clamp(-.28, .28, vy / 900) - b.tilt) * .1; yield;
    }
  }

  /* ---------- following the page ---------- */
  let lastY = scrollY, moved = 0, quiet = 0, arrived = '', checked = 0;
  function settle() { mode = 'rest'; moved = 0; const first = section && arrived !== section.id; arrived = section ? section.id : '';
    if (!bird.lent) { const p = choose(bird, first ? {} : { near: bird.x }); bird.think(() => p ? birdLife(p) : birdLife()); }
    cat.think(function* () { yield* wait(.3); if (cat.clip === 'run' || cat.clip === 'walk') cat.pose('rise', CLIPS.rise.n - 1); const p = choose(cat, { near: cat.seen ? cat.x : innerWidth * .4, first }); yield* catLife(p); }); }
  function tick(t, dt) {
    DT = Math.min(50, dt); if (!on) return; const y = scrollY, d = y - lastY; lastY = y; flow += (d / DT * 1000 - flow) * Math.min(1, DT / 90);
    if (still) { hold(Math.abs(d) > .5); return; }
    if (Math.abs(d) > .5) { quiet = 0; if (Math.sign(d) === Math.sign(moved) || !moved) moved += d; else moved = d; } else { quiet += DT; if (quiet > 900) moved = 0; }
    // a jump that was cut short by the wheel never says it is over, so a page that stands still ends it
    if (window.RB_JUMP && mode === 'away' && quiet > 400) window.RB_JUMP = false;
    if (window.RB_JUMP) { if (mode !== 'away') { mode = 'away'; quiet = 0; const h = d < 0 ? -1 : 1; cat.think(() => leave(h)); if (!bird.lent) bird.think(() => flee(h)); } }
    else if (mode === 'away') { if (quiet > 250) settle(); }
    else {
      if (Math.abs(moved) > 90) heading = moved > 0 ? 1 : -1;
      const lost = p => p.seen && p.surf && !p.busy && (p.surf.y() - p.tall < roof() - 4 || p.surf.y() > innerHeight + 4);
      if (mode === 'rest' && (Math.abs(moved) > 110 || (quiet < 100 && (lost(cat) || (!bird.lent && lost(bird)))))) { mode = 'go'; if (cat.asleep) cat.asleep = false; cat.think(catRun); if (!bird.lent) bird.think(birdLead); }
      else if (mode === 'go' && quiet > 320) settle();
      // something opened, closed or moved under them
      else if (mode === 'rest' && t - checked > .8) { checked = t; if (cat.seen && cat.surf && !cat.busy && !['run', 'walk'].includes(cat.clip) && !clear(cat)) cat.think(() => catLife()); if (bird.seen && !bird.lent && bird.surf && bird.surf !== BACK && !clear(bird)) bird.think(() => birdLife()); }
    }
    cat.step(); bird.step();
  }

  /* ---------- standing still: for reduced motion, and for the pause button ---------- */
  let due = 0;
  function hold(moving) {
    for (const p of [cat, bird]) { if (!p.surf) { p.seen = false; continue; } if (moving && p.surf.floor) p.seen = false; const y = p.surf.y(); p.x = p.surf.x0() + p.sx; p.y = y; if (y - p.tall < roof() - 6 || y > innerHeight + 6) p.seen = false; }
    if (moving) due = now() + 260; else if (due && now() > due) { due = 0; rest(); }
    cat.draw(); bird.draw();
  }
  function rest() {
    cat.seen = bird.seen = false; cat.surf = bird.surf = null; cat.tilt = bird.tilt = 0; cat.shade = bird.shade = 1; const nap = section && ['home', 'books'].includes(section.id), p = choose(cat, { first: true, near: innerWidth / 2 });
    if (p) { cat.sit(p.s, p.x); cat.seen = true; cat.pose(nap ? 'wake' : 'wash', 0); cat.dir = p.x < innerWidth / 2 ? 1 : -1; }
    if (bird.lent) return; if (p && nap) { bird.sit(BACK, cat.x); bird.shade = 0; bird.seen = true; bird.dir = cat.dir; bird.pose('peer', 0); return; } const q = choose(bird, { near: cat.x }); if (q) { bird.sit(q.s, q.x); bird.seen = true; bird.pose('peer', 0); bird.dir = q.x < cat.x ? 1 : -1; }
  }
  const button = $('#petsBtn'), PAUSED = 'pets-paused';
  function setStill(v) { still = v || reduce; cat.busy = false; cat.asleep = false; cat.brain = bird.brain = cat.wish = bird.wish = null; if (still) rest(); else { cat.surf || (cat.seen = false); if (cat.surf) cat.pose(cat.clip, cat.i); mode = 'rest'; moved = 0; cat.think(() => catLife()); if (!bird.lent) bird.think(() => birdLife()); } document.querySelectorAll('[data-pets]').forEach(b => { b.setAttribute('aria-pressed', v); b.title = b.ariaLabel = v ? 'Let the cat and the sparrow move' : 'Keep the cat and the sparrow still'; }); }

  /* ---------- start ---------- */
  async function start() {
    if (on || start.on || (navigator.connection && navigator.connection.saveData)) return; start.on = true;
    let paused = false; try { paused = localStorage.getItem(PAUSED) === '1'; } catch (e) { /* private window */ }
    if (reduce) { await Promise.all(['wake', 'wash', 'peer'].map(load)); on = true; document.documentElement.classList.add('has-pets'); gsap.ticker.add(tick); setStill(false); rest(); return; }
    document.querySelectorAll('[data-pets]').forEach(b => { b.hidden = false; b.addEventListener('click', () => { paused = !paused; try { localStorage.setItem(PAUSED, paused ? '1' : '0'); } catch (e) { /* private window */ } setStill(paused); }); });
    await Promise.all(['wake', 'fly', 'land'].map(load)); if (!has('wake', 'fly', 'land')) return;
    // the story opens with the cat asleep next to him. The sparrow comes in and wakes it
    const p = section && section.id === 'home' && scrollY < 40 && choose(cat, { near: innerWidth * .36 }); on = true; gsap.ticker.add(tick); arrived = section ? section.id : '';
    if (p) { cat.sit(p.s, p.x); cat.pose('wake', 0); cat.dir = cat.face = p.x < innerWidth / 2 ? 1 : -1; cat.seen = cat.asleep = true; }
    const more = Promise.all(['rise', 'walk', 'run', 'turn', 'round', 'peck', 'jump'].map(load)); more.then(() => ['look', 'peer', 'wash', 'paw', 'big', 'bigfly'].reduce((q, n) => q.then(() => load(n)), Promise.resolve()));
    if (paused) { await more; await Promise.all(['wash', 'peer'].map(load)); setStill(true); return; }
    await more; if (mode !== 'rest' || still) return;
    if (!p) { cat.think(() => catLife()); bird.think(() => birdLife()); return; }
    const near = choose(bird, { near: cat.x + cat.dir * H * 1.5 }); bird.think(function* () { if (near) yield* flyIn(near); yield* bird.act('peck'); cat.asleep = false; yield* bird.act('peck'); yield* birdLife(choose(bird, { far: cat.x })); });
    cat.think(function* () { for (let s = 0; s < 9 && cat.asleep; s += DT / 1000) yield; cat.asleep = false; yield* pose('sit', 1); yield* ACTS.tag(); yield* catLife(); });
  }
  // a click on the cat sends it to sleep, or wakes it. Links and buttons under it still work
  addEventListener('click', e => { if (!on || still || !cat.seen || !cat.surf || cat.busy || e.target.closest('a, button, input, textarea, [role=dialog]')) return; if (Math.abs(e.clientX - cat.x) > H * .5 || e.clientY > cat.y + 6 || e.clientY < cat.y - H) return; e.stopPropagation(); if (cat.asleep) cat.asleep = false; else cat.think(function* () { yield* nap(20); yield* catLife(); }); }, true);
  // the sparrow does not let you touch it
  addEventListener('pointermove', e => { if (!on || still || e.pointerType === 'touch' || !bird.seen || !bird.surf || bird.lent || mode !== 'rest' || Math.hypot(e.clientX - bird.x, e.clientY - bird.y + H * .25) > H * .55) return; const p = choose(bird, { far: bird.x }); if (p) bird.think(() => birdLife(p)); }, { passive: true });
  let wide = innerWidth; addEventListener('resize', () => { if (innerWidth === wide && Math.abs(innerHeight - lastH) < 130) return; wide = innerWidth; lastH = innerHeight; size(); cat.fit(); bird.fit(); if (!on) return; if (still) rest(); else settle(); }); let lastH = innerHeight;
  if (window.RB) RB.whereAmI(s => { section = s; if (on && still) due = now() + 300; });
  /* the last scene borrows the sparrow: it gets the place it left from, and the small one is gone until it is given back */
  const lend = hide => { if (bird.lent) return bird.lent; const r = bird.seen && on ? { x: bird.x, y: bird.y, dir: bird.dir, k: bird.k } : null; bird.lent = r || { x: -H, y: innerHeight * .4, dir: 1, k: bird.k }; if (hide || still) { bird.think(function* () { bird.seen = false; bird.alpha = 0; bird.surf = null; }); if (still) bird.seen = false; } else bird.think(() => flee(-1)); return bird.lent; };
  const giveBack = at => { if (!bird.lent) return; bird.lent = null; if (!on) return; if (still) { rest(); return; } if (at) { bird.x = at.x; bird.y = at.y; bird.seen = true; bird.alpha = 1; bird.pose('fly', 0); bird.dir = bird.face = at.dir; bird.surf = null; } bird.think(mode === 'go' ? birdLead : () => birdLife()); };
  window.PETS = { start, load, has, stamp, CLIPS, lend, giveBack, cat, bird, spots, blocks, get mode() { return mode; }, get H() { return H; } };
})();
