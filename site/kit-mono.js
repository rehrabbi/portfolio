// Shared reel components. Requires gsap + ScrollTrigger. Exposes window.RB and window.CodeFigure.
(function () {
  const clamp = (a, b, v) => Math.min(b, Math.max(a, v));
  const GLYPHS = '{}[]()<>/\\;:=+-*#%&|!?01';

  /* ---------- code figure: an image or mask redrawn as characters ---------- */
  class CodeFigure {
    constructor(canvas, { cols = 96, text, palette, aspect = .56, spread = 1, fit = 1 }) {
      this.cv = canvas; this.ctx = canvas.getContext('2d'); this.cols = cols; this.text = text; this.palette = palette; this.aspect = aspect; this.spread = spread; this.fit = fit;
      this.cells = []; this.p = 0; this.mouse = { x: -9999, y: -9999 }; this.frame = 0;
      canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); this.mouse = { x: (e.clientX - r.left) * devicePixelRatio, y: (e.clientY - r.top) * devicePixelRatio }; });
      canvas.addEventListener('pointerleave', () => this.mouse = { x: -9999, y: -9999 });
      addEventListener('resize', () => this.layout());
      document.fonts.ready.then(() => this.idle = false); // one more frame once JetBrains Mono replaces the fallback face
    }
    load(src) {
      const probe = document.createElement('canvas'), pw = 240, ph = Math.round(240 * src.height / src.width);
      probe.width = pw; probe.height = ph; const pc = probe.getContext('2d'); pc.drawImage(src, 0, 0, pw, ph);
      const pd = pc.getImageData(0, 0, pw, ph).data; let x0 = pw, y0 = ph, x1 = 0, y1 = 0;
      for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) if (pd[(y * pw + x) * 4 + 3] > 100) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      const sx = x0 / pw * src.width, sy = y0 / ph * src.height, sw = (x1 - x0 + 1) / pw * src.width, sh = (y1 - y0 + 1) / ph * src.height;
      const cols = this.cols, rows = Math.round(cols * (sh / sw) * this.aspect);
      const c = document.createElement('canvas'); c.width = cols; c.height = rows; const g = c.getContext('2d'); g.drawImage(src, sx, sy, sw, sh, 0, 0, cols, rows);
      const d = g.getImageData(0, 0, cols, rows).data; this.rows = rows; this.cells = []; let k = 0;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4; if (d[i + 3] < 110) continue;
        const lum = (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114) / 255;
        this.cells.push({ x, y, lum, ch: this.text[k++ % this.text.length], d: Math.random() * .55, ox: Math.random(), oy: Math.random(), jit: Math.random() });
      }
      this.layout(); return this;
    }
    layout() {
      const r = this.cv.getBoundingClientRect(); if (!r.width) return;
      this.cv.width = r.width * devicePixelRatio; this.cv.height = r.height * devicePixelRatio;
      const W = this.cv.width, H = this.cv.height; this.ch = Math.min(H / this.rows, (W / this.cols) / this.aspect) * this.fit; this.cw = this.ch * this.aspect;
      this.offX = (W - this.cw * this.cols) / 2; this.offY = (H - this.ch * this.rows) / 2 + (this.offYShift || 0) * H; this.idle = false;
    }
    draw() {
      if (!this.ch) this.layout();
      // fully compiled and no cursor nearby: the last frame is still correct, skip the redraw
      const still = this.p >= 1 && this.mouse.x < -999; if (still && this.idle) return; this.idle = still;
      const { ctx, cw, ch } = this, W = this.cv.width, H = this.cv.height, p = this.p; this.frame++;
      ctx.clearRect(0, 0, W, H); ctx.font = `${ch * .92}px "JetBrains Mono", monospace`; ctx.textBaseline = 'top';
      const mx = this.mouse.x, my = this.mouse.y, rad = 90 * devicePixelRatio;
      for (const c of this.cells) {
        const t = clamp(0, 1, (p - c.d) / .45), e = 1 - Math.pow(1 - t, 3);
        const tx = this.offX + c.x * cw, ty = this.offY + c.y * ch;
        const sx = (c.ox - .5) * W * 1.4 * this.spread + W / 2, sy = (c.oy - .5) * H * 1.4 * this.spread + H / 2;
        let x = sx + (tx - sx) * e, y = sy + (ty - sy) * e, glyph = c.ch;
        if (t < 1 && (this.frame + c.jit * 10 | 0) % 4 === 0) c.tmp = GLYPHS[Math.random() * GLYPHS.length | 0];
        if (t < 1) glyph = c.tmp || glyph;
        const dx = x - mx, dy = y - my, dist = Math.hypot(dx, dy);
        if (dist < rad) { const f = (1 - dist / rad); x += dx / (dist || 1) * f * 26 * devicePixelRatio; y += dy / (dist || 1) * f * 26 * devicePixelRatio; if (Math.random() < .3) glyph = GLYPHS[Math.random() * GLYPHS.length | 0]; }
        ctx.globalAlpha = .18 + .82 * e; ctx.fillStyle = c.col || (c.col = this.palette(c)); ctx.fillText(glyph, x, y);
      }
      ctx.globalAlpha = 1;
    }
  }
  window.CodeFigure = window.CodeFigure || CodeFigure;

  // the frame loop only exists while el is on screen; the negative margin keeps a section that merely touches the viewport edge from counting
  function runWhenVisible(el, fn) {
    let raf = 0; const loop = () => { fn(); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(es => { if (es[0].isIntersecting) raf = raf || requestAnimationFrame(loop); else { cancelAnimationFrame(raf); raf = 0; } }, { rootMargin: '-4px 0px' }).observe(el);
  }

  // knight's tour from b1 by Warnsdorff's rule: always jump to the square with the fewest onward jumps. Squares are [file, rank], 0-based
  function knightTour(len = 64) {
    const J = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], seen = new Set([8]), tour = [[1, 0]];
    const next = (f, k) => J.map(([a, b]) => [f + a, k + b]).filter(([a, b]) => a >= 0 && a < 8 && b >= 0 && b < 8 && !seen.has(a * 8 + b));
    while (tour.length < len) { const opts = next(...tour.at(-1)).sort((p, q) => next(...p).length - next(...q).length); if (!opts.length) break; tour.push(opts[0]); seen.add(opts[0][0] * 8 + opts[0][1]); }
    return tour;
  }

  /* ---------- preloader: name glows in while a knight tours the board behind it ---------- */
  function preloader({ word = 'rabbyte', lenis, onDone, gate = false }) {
    const el = document.createElement('div'); el.className = 'rb-pre';
    el.innerHTML = `<div class="term"><div>$ ./boot <b>--user ${word}</b></div><div id="rbTerm2" style="opacity:0">mounting loops · chess · stack · books</div><div class="pgn"></div></div>
      <div class="stage"><div class="word">${[...word].map(c => `<span>${c}</span>`).join('')}<span class="dot">.</span></div><svg width="10" height="10"><g class="board"></g><path/><circle r="4"/></svg></div><div class="pct">000</div>`
      + (gate ? `<div class="gate">
        <div class="mid">
          <span class="k">$ whoami</span>
          <div class="caps" role="img" aria-label="${word}">${[...word].map(c => `<i>${c}</i>`).join('')}</div>
          <p class="role">AI automation and systems analyst</p>
          <p class="intro">I build business systems, automations and the web for small businesses: inventory, HR, ordering and client portals. Based in the Philippines, working remotely.</p>
          <button type="button" class="go">enter <i>↵</i></button>
          <span class="h">click or press enter to open</span>
        </div></div>` : '');
    document.body.appendChild(el); document.documentElement.classList.remove('is-loading'); document.documentElement.style.overflow = 'hidden'; lenis && lenis.stop();
    const wordEl = el.querySelector('.word'), svg = el.querySelector('svg'), board = svg.querySelector('.board'), path = svg.querySelector('path'), head = svg.querySelector('circle'), pct = el.querySelector('.pct'), pgn = el.querySelector('.pgn');
    const r = wordEl.getBoundingClientRect(), S = Math.min(innerHeight * .86, innerWidth * .94, Math.max(r.width, r.height) * 1.05), c = S / 8, files = 'abcdefgh';
    const X = f => (f - 3.5) * c, Y = k => (3.5 - k) * c; let cells = '';
    for (let k = 0; k < 8; k++) for (let f = 0; f < 8; f++) cells += `<rect class="${(f + k) % 2 ? 'lt' : 'dk'}" x="${X(f) - c / 2}" y="${Y(k) - c / 2}" width="${c}" height="${c}"/>`;
    for (let i = 0; i < 8; i++) cells += `<text x="${X(i)}" y="${S / 2 + 16}">${files[i]}</text><text x="${-S / 2 - 14}" y="${Y(i) + 4}">${i + 1}</text>`;
    board.innerHTML = cells; const rects = board.querySelectorAll('rect');
    const tour = knightTour(22);
    // each jump is drawn as an L, long leg first, so every move is exactly 3 squares of path
    let d = `M${X(1)} ${Y(0)}`;
    for (let i = 1; i < tour.length; i++) { const [f0, k0] = tour[i - 1], [f1, k1] = tour[i]; d += Math.abs(f1 - f0) === 2 ? `L${X(f1)} ${Y(k0)}L${X(f1)} ${Y(k1)}` : `L${X(f0)} ${Y(k1)}L${X(f1)} ${Y(k1)}`; }
    path.setAttribute('d', d); const len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    rects[1].classList.add('hit'); let lit = 0;
    const st = { p: 0 };
    const tl = gsap.timeline({ paused: gate, onComplete: () => { el.remove(); document.documentElement.style.overflow = ''; lenis && lenis.start(); onDone && onDone(); } });
    tl.from(rects, { opacity: 0, duration: .5, stagger: { grid: [8, 8], from: 'center', amount: .45 } }, 0)
      .from(board.querySelectorAll('text'), { opacity: 0, duration: .4 }, .4)
      .to(el.querySelectorAll('.word span'), { opacity: 1, duration: .5, stagger: .07, ease: 'power2.out' }, .2)
      .to('#rbTerm2', { opacity: 1, duration: .2 }, .5)
      .to(st, { p: 1, duration: 1.8, ease: 'power2.inOut', onUpdate: () => {
        path.style.strokeDashoffset = len * (1 - st.p); const pt = path.getPointAtLength(len * st.p); head.setAttribute('cx', pt.x); head.setAttribute('cy', pt.y); pct.textContent = String(Math.round(st.p * 100)).padStart(3, '0');
        const m = Math.min(tour.length - 1, Math.floor(st.p * len / (3 * c) + 1e-3));
        if (m !== lit) { for (let i = lit + 1; i <= m; i++) rects[tour[i][1] * 8 + tour[i][0]].classList.add('hit'); lit = m; pgn.textContent = tour.slice(1, m + 1).map(([f, k], i) => `${i + 1}.N${files[f]}${k + 1}`).slice(-6).join(' '); }
      } }, .3)
      .to(head, { attr: { r: 0 }, duration: .3 }, '>-0.1')
      .to(wordEl, { letterSpacing: '.6em', opacity: 0, filter: 'blur(8px)', duration: .55, ease: 'power2.in' }, '>')
      .to([path, board], { opacity: 0, duration: .3 }, '<')
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: 'power4.inOut' }, '>-0.1');
    // the visitor opens the portfolio on purpose, so the boot sequence plays while they are watching
    if (gate) {
      el.classList.add('gated');
      const g = el.querySelector('.gate'), btn = g.querySelector('.go'), keys = g.querySelectorAll('.caps i');
      // the name types itself: each key goes down and stays lit, then the row resets and types again
      const caps = gsap.timeline({ repeat: -1, repeatDelay: 1.1, delay: .9 });
      keys.forEach((c, i) => caps.to(c, { y: 6, scale: .96, backgroundColor: '#f2f2f0', color: '#0a0a0a', borderColor: '#f2f2f0', boxShadow: 'inset 0 -3px 0 rgba(0,0,0,.2), 0 0 46px rgba(255,255,255,.35)', duration: .08, ease: 'power2.in' }, i * .24)
        .to(c, { y: 2, scale: 1, duration: .22, ease: 'back.out(3)' }, i * .24 + .08));
      caps.to(keys, { y: 0, backgroundColor: '#121316', color: '#f2f2f0', borderColor: 'rgba(255,255,255,.16)', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,.65), 0 18px 40px rgba(0,0,0,.6)', duration: .35, stagger: .03, ease: 'power2.out' }, '+=1.4');
      const go = () => {
        if (!el.classList.contains('gated')) return;
        el.classList.remove('gated'); removeEventListener('keydown', key); caps.kill();
        scrollTo(0, 0); lenis && lenis.scrollTo(0, { immediate: true, force: true });
        gsap.to(g, { opacity: 0, y: -14, duration: .45, ease: 'power2.in', onComplete: () => { g.remove(); tl.play(); } });
      };
      const key = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
      btn.addEventListener('click', go); addEventListener('keydown', key);
      gsap.from(g.querySelectorAll('.mid > *'), { opacity: 0, y: 18, duration: .8, stagger: .09, ease: 'power3.out', delay: .1 });
      btn.focus({ preventScroll: true });
    }
    return tl;
  }

  /* ---------- generative night painting: swirling sky, stars, hills, a sparrow on a branch ---------- */
  function sparrowShape(g, x, y, s, fill) {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = fill;
    g.beginPath(); g.ellipse(100, 92, 58, 34, -.32, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(150, 58, 25, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(170, 50); g.lineTo(194, 60); g.lineTo(170, 66); g.fill();
    g.beginPath(); g.moveTo(56, 100); g.lineTo(6, 128); g.lineTo(18, 140); g.lineTo(66, 114); g.fill();
    g.fillRect(96, 120, 4, 26); g.fillRect(114, 118, 4, 28);
    g.restore();
  }
  function paintNight(canvas, { seed = 3 } = {}) {
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    // three stacked canvases: the painted sky (static), the moving streaks (redrawn each frame), the hills and sparrow (static)
    const W = 1800, H = 1000, layer = c => { c.width = W; c.height = H; return c.getContext('2d'); };
    const fxCv = document.createElement('canvas'), fgCv = document.createElement('canvas'); fxCv.className = fgCv.className = 'night'; canvas.after(fxCv, fgCv);
    let g = layer(canvas); const fx = layer(fxCv);
    g.fillStyle = '#0d0d0e'; g.fillRect(0, 0, W, H);
    const stars = [{ x: 260, y: 170, r: 90 }, { x: 760, y: 120, r: 70 }, { x: 1180, y: 250, r: 120 }, { x: 1560, y: 140, r: 95 }, { x: 520, y: 360, r: 60 }, { x: 1400, y: 430, r: 55 }];
    const field = (x, y) => {
      let a = Math.sin(y / 120 + x / 400) * .6 + Math.cos(x / 260) * .3;
      let vx = Math.cos(a), vy = Math.sin(a) * .35;
      for (const st of stars) { const dx = x - st.x, dy = y - st.y, d = Math.hypot(dx, dy) + 1, w = Math.exp(-d / (st.r * 1.6)) * 2.2; vx += (-dy / d) * w; vy += (dx / d) * w; }
      const m = Math.hypot(vx, vy) || 1; return [vx / m, vy / m];
    };
    g.lineCap = 'round';
    for (let i = 0; i < 7000; i++) {
      let x = rnd() * W, y = rnd() * H * .82; const L = 18 + rnd() * 30, lum = 120 + rnd() * 120;
      g.strokeStyle = `rgba(${lum},${lum},${lum},${.25 + rnd() * .5})`; g.lineWidth = .6 + rnd() * 1.6; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < L; k++) { const [vx, vy] = field(x, y); x += vx * 3; y += vy * 3; g.lineTo(x, y); }
      g.stroke();
    }
    for (const st of stars) for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(240,240,240,${.55 - k * .07})`; g.lineWidth = 2.2 - k * .2; g.beginPath(); g.arc(st.x, st.y, st.r * (.18 + k * .11), 0, Math.PI * 2); g.stroke(); }
    g = layer(fgCv);
    g.fillStyle = '#070708'; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) g.lineTo(x, H * .8 + Math.sin(x / 210) * 34 + Math.sin(x / 77) * 10);
    g.lineTo(W, H); g.fill();
    // rim light: the branch and sparrow are drawn as one silhouette, then stamped with a white glow so only the outer edge lights up
    const sil = document.createElement('canvas'); sil.width = W; sil.height = H; const s2 = sil.getContext('2d');
    s2.strokeStyle = '#070708'; s2.lineCap = 'round'; s2.lineWidth = 18; s2.beginPath(); s2.moveTo(W + 20, H * .62); s2.quadraticCurveTo(W * .82, H * .6, W * .66, H * .7); s2.stroke();
    s2.lineWidth = 8; s2.beginPath(); s2.moveTo(W * .86, H * .623); s2.lineTo(W * .835, H * .555); s2.stroke();
    sparrowShape(s2, W * .69, H * .5, .8, '#070708');
    g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 24; g.drawImage(sil, 0, 0); g.drawImage(sil, 0, 0); g.shadowBlur = 0;
    // living sky: short streaks ride the same flow field, star halos turn and the cores breathe
    const spawn = (p = {}) => Object.assign(p, { x: Math.random() * W, y: Math.random() * H * .8, age: 0, life: 70 + Math.random() * 110, pts: [], w: .7 + Math.random() * 1.5, lum: 190 + Math.random() * 65 | 0 });
    const flow = Array.from({ length: 340 }, () => spawn()), halos = stars.map(() => [0, 1, 2].map(k => ({ ring: .29 + k * .22, a: Math.random() * 6.3, v: (.008 + Math.random() * .012) * (k % 2 ? -1 : 1) })));
    // on a phone the sky holds still while the hero flies into the lens, so the flight stays smooth
    fx.lineCap = 'round'; let lastT = 0; const coarse = matchMedia('(pointer: coarse)').matches;
    function frame() {
      // slow drift reads the same at ~30fps, so every other display frame is skipped
      const t = performance.now(); if (t - lastT < 30 || (coarse && canvas.parentElement.id === 'lens')) return; lastT = t; fx.clearRect(0, 0, W, H * .86);
      for (const p of flow) {
        const [vx, vy] = field(p.x, p.y); p.x += vx * 4.4; p.y += vy * 4.4; p.pts.push(p.x, p.y); if (p.pts.length > 28) p.pts.splice(0, 2);
        if (++p.age > p.life || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H * .84) { spawn(p); continue; }
        fx.strokeStyle = `rgba(${p.lum},${p.lum},${p.lum},${(Math.sin(Math.PI * p.age / p.life) * .6).toFixed(2)})`; fx.lineWidth = p.w;
        fx.beginPath(); fx.moveTo(p.pts[0], p.pts[1]); for (let i = 2; i < p.pts.length; i += 2) fx.lineTo(p.pts[i], p.pts[i + 1]); fx.stroke();
      }
      stars.forEach((st, i) => {
        fx.strokeStyle = 'rgba(255,255,255,.7)'; fx.lineWidth = 2;
        for (const h of halos[i]) { h.a += h.v; fx.beginPath(); fx.arc(st.x, st.y, st.r * h.ring, h.a, h.a + 1.1); fx.stroke(); }
        const glow = .8 + .2 * Math.sin(t / 700 + i * 1.7), gr = fx.createRadialGradient(st.x, st.y, 0, st.x, st.y, st.r * .34 * glow);
        gr.addColorStop(0, `rgba(255,255,255,${(.95 * glow).toFixed(2)})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); fx.fillStyle = gr; fx.beginPath(); fx.arc(st.x, st.y, st.r * .34 * glow, 0, Math.PI * 2); fx.fill();
      });
    }
    frame();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) runWhenVisible(canvas.parentElement, frame);
    return canvas;
  }

  /* ---------- scroll velocity drives RGB split on .rgb-v elements ---------- */
  function velocitySplit(lenis) {
    if (!lenis) return; let v = 0, shown = '0', els;
    lenis.on('scroll', e => { v = clamp(-10, 10, e.velocity * .35); });
    // write --v only on the split elements and only when it changes, so idle frames and the rest of the page skip style recalc
    gsap.ticker.add(() => { v *= .9; const s = Math.abs(v) < .05 ? '0' : v.toFixed(1); if (s === shown) return; shown = s; (els = els || document.querySelectorAll('.rgb-v')).forEach(el => el.style.setProperty('--v', s)); });
  }
  function glitchify(sel) { document.querySelectorAll(sel).forEach(el => el.dataset.text = el.textContent); }

  /* ---------- pill nav with a sliding highlight ---------- */
  // a pinned section that has been scrolled past sits at the end of its spacer, so a jump goes to the spacer
  const topOf = t => t.parentElement.classList.contains('pin-spacer') ? t.parentElement : t;
  function pillNav(nav, lenis) {
    const blob = document.createElement('i'); blob.className = 'blob'; nav.prepend(blob);
    const links = [...nav.querySelectorAll('a')];
    const move = a => { blob.style.left = a.offsetLeft + 'px'; blob.style.width = a.offsetWidth + 'px'; };
    links.forEach(a => { a.addEventListener('mouseenter', () => move(a)); a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); lenis ? (window.RB_JUMP = true, lenis.scrollTo(topOf(t), { offset: 0, onComplete: () => { window.RB_JUMP = false; } })) : t.scrollIntoView(); } }); });
    nav.addEventListener('mouseleave', () => { const on = nav.querySelector('a.on') || links[0]; move(on); });
    links.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (!t) return; const host = t.parentElement.classList.contains('pin-spacer') ? t.parentElement : t;
      ScrollTrigger.create({ trigger: host, start: 'top 50%', end: 'bottom 50%', onToggle: s => { if (s.isActive) { links.forEach(l => l.classList.remove('on')); a.classList.add('on'); move(a); } } }); });
    requestAnimationFrame(() => move(links[0]));
  }

  /* ---------- expanding card ---------- */
  function expandCard(section, { figSrc, palette, text, mark, lenis }) {
    if (mark) return expandMark(section, lenis);
    const card = section.querySelector('.card'), title = card.querySelector('.title'), meta = card.querySelector('.meta'), beam = card.querySelector('.beam'), figCv = card.querySelector('canvas.fig');
    paintNight(section.querySelector('canvas.night'));
    const fig = new CodeFigure(figCv, { cols: 84, text, palette }); fig.p = 1;
    const img = new Image(); img.src = figSrc; img.onload = () => { fig.load(img); runWhenVisible(section, () => fig.draw()); };
    gsap.set([beam, figCv], { opacity: 0 });
    gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: '+=260%', scrub: 1, pin: true, onUpdate: s => fig.layout() } })
      .fromTo(section.querySelectorAll('canvas.night'), { scale: 1.15 }, { scale: 1, duration: 1, ease: 'none' }, 0)
      .to(card, { width: '100vw', height: '100vh', borderRadius: 0, duration: .9, ease: 'power2.inOut' }, .25)
      .to(title, { scale: 1.8, opacity: 0, filter: 'blur(10px)', duration: .4 }, .4)
      .to([beam, figCv], { opacity: 1, duration: .4 }, .7)
      .fromTo(figCv, { y: 40 }, { y: 0, duration: .6 }, .7)
      .to(meta, { opacity: 1, duration: .3 }, 1)
      .to({}, { duration: .4 });
    return fig;
  }

  function expandMark(section, lenis) {
    const card = section.querySelector('.card'), title = card.querySelector('.title'), meta = card.querySelector('.meta'), beam = card.querySelector('.beam'), wrap = card.querySelector('.rbwrap'), legend = card.querySelector('.legend'), peek = card.querySelector('.peek'), guy = card.querySelector('.guy');
    paintNight(section.querySelector('canvas.night'));
    if (peek) peekTerminal(peek.querySelector('.term'));
    // the dash starts just past the path's start, so the round caps don't show as dots before the stroke draws
    const paths = [...wrap.querySelectorAll('path')]; paths.forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l} ${l + 12}`; p.style.strokeDashoffset = l + 6; });
    const blk = wrap.querySelector('.blk');
    gsap.set(beam, { opacity: 0 });
    // the mark arrives as a key: the keyboard types rabbyte, R lights up, the rest fall away and R flies to centre stage
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let kb = null, fly = null, rKey = null, others = [];
    if (!still) {
      kb = document.createElement('div'); kb.className = 'kb'; kb.setAttribute('aria-hidden', 'true');
      kb.innerHTML = '<div class="kb-out"><b></b></div>' + ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(r => `<div class="row">${[...r].map(c => `<i data-k="${c}">${c}</i>`).join('')}</div>`).join('') + '<div class="row"><i class="sp"></i></div>';
      fly = document.createElement('div'); fly.className = 'kb-fly'; fly.setAttribute('aria-hidden', 'true'); fly.textContent = 'r';
      card.insertBefore(kb, wrap); card.insertBefore(fly, wrap);
      rKey = kb.querySelector('[data-k="r"]'); others = [...kb.querySelectorAll('i')].filter(k => k !== rKey);
    }
    const rel = el => { const a = el.getBoundingClientRect(), c = card.getBoundingClientRect(); return { x: a.left - c.left, y: a.top - c.top, w: a.width, h: a.height }; };
    // once the card fills the screen the reveal plays on its own clock, so it is seen whole instead of scrubbed and left half drawn.
    // The first time it plays, scrolling pauses until it finishes
    let locked = false;
    const unlock = () => { if (!locked) return; locked = false; document.documentElement.style.overflow = ''; lenis && lenis.start(); };
    const reveal = gsap.timeline({ paused: true, onComplete: unlock });
    // r a b b y t e, one key at a time, with the word appearing above the keys
    const typed = gsap.timeline();
    if (kb) {
      const W = 'rabbyte', out = kb.querySelector('.kb-out b'), gap = .22, pos = { n: 0 };
      [...W].forEach((c, i) => {
        const k = kb.querySelector(`[data-k="${c}"]`), at0 = .22 + i * gap;
        typed.to(k, { scale: .86, y: 3, backgroundColor: '#3a3d44', color: '#ffffff', duration: .07, ease: 'power2.in' }, at0)
          .to(k, { scale: 1, y: 0, backgroundColor: '#121316', color: '#8b9099', duration: .14, ease: 'power2.out' }, at0 + .07);
      });
      typed.fromTo(pos, { n: 0 }, { n: W.length, duration: W.length * gap, ease: 'none', onUpdate: () => { out.textContent = W.slice(0, Math.floor(pos.n + 1e-6)); } }, 0);
    }
    let o = 0;
    if (kb) {
      const box = () => { const r = rel(blk), k = rel(rKey); return { r, k }; };
      let B = null; const at = () => (B = B || box());
      reveal.fromTo(kb, { opacity: 0 }, { opacity: 1, duration: .3 }, 0)
        .fromTo(kb.querySelectorAll('i'), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: { each: .012, from: 'random' }, ease: 'power3.out' }, 0)
        .add(typed, .58)
        .to(rKey, { backgroundColor: '#ffffff', color: '#0a0a0a', borderColor: 'rgba(255,255,255,.9)', boxShadow: '0 0 34px rgba(255,255,255,.55)', duration: .2 }, 2.32)
        .to(rKey, { scale: 1, y: 0, duration: .4, ease: 'back.out(3)' }, 2.32)
        .to(others, { y: 'random(220, 560)', rotation: 'random(-40, 40)', scale: .7, opacity: 0, duration: .85, ease: 'power2.in', stagger: { each: .011, from: 'random' } }, 2.75)
        .to(kb.querySelector('.kb-out'), { opacity: 0, y: -14, duration: .35, ease: 'power2.in' }, 2.75)
        .set(rKey, { opacity: 0 }, 2.85)
        .fromTo(fly, { opacity: 1, left: () => at().k.x, top: () => at().k.y, width: () => at().k.w, height: () => at().k.h, borderRadius: 10, fontSize: () => at().k.h * .42 },
          { left: () => at().r.x, top: () => at().r.y, width: () => at().r.w, height: () => at().r.h, borderRadius: () => at().r.w * 5 / 36, fontSize: () => at().r.h * .62, duration: 1.05, ease: 'expo.inOut', immediateRender: false }, 2.85)
        .set(blk, { scaleY: 1 }, 3.85)
        .set(wrap, { opacity: 1 }, 3.85)
        .to(fly, { color: 'rgba(10,10,10,0)', duration: .3 }, 3.87)
        .set(fly, { opacity: 0 }, 4.2);
      // remeasure on the next play if the window changed size while the scene was closed
      addEventListener('resize', () => { if (reveal.progress() === 0) { B = null; reveal.invalidate(); } });
      o = 3.55;
      reveal.to(beam, { opacity: 1, duration: .9, ease: 'power2.out' }, o);
    } else {
      reveal.to(beam, { opacity: 1, duration: .9, ease: 'power2.out' }, 0)
        .to(wrap, { opacity: 1, duration: .2 }, .35)
        .fromTo(blk, { scaleY: .04, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .9, ease: 'expo.out' }, .35);
    }
    const s = kb ? 3.95 : .9;
    reveal.to(paths, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, s)
      .fromTo(wrap.querySelector('.under'), { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: .6, ease: 'power3.out' }, s + .6)
      .to(legend, { opacity: 1, duration: .5 }, s + 1)
      .from(legend.children, { y: 16, stagger: .15, duration: .55 }, s + 1)
      .to(meta, { opacity: 1, duration: .7 }, s + 1.7);
    // the character steps into the light under the key, then the page is told to start his action
    if (guy) reveal.fromTo(guy, { opacity: 0, yPercent: 14 }, { opacity: 1, yPercent: 0, duration: .9, ease: 'power3.out' }, s - .15)
      .call(() => { if (!reveal.reversed()) section.dispatchEvent(new Event('rb:lit')); }, null, s + .8);
    let full = false, seen = false;
    gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: '+=180%', scrub: 1, pin: true }, onUpdate() {
        const now = this.time() >= 1.1; if (now === full) return; full = now;
        if (full) {
          if (!seen && lenis && !window.RB_JUMP) { seen = locked = true; lenis.stop(); document.documentElement.style.overflow = 'hidden'; } else seen = true;
          reveal.timeScale(1).play();
        } else { reveal.timeScale(2.5).reverse(); section.dispatchEvent(new Event('rb:dark')); }
      } })
      .fromTo(section.querySelectorAll('canvas.night'), { scale: 1.15 }, { scale: 1, duration: 1, ease: 'none' }, 0)
      .to(card, { width: '100vw', height: '100vh', borderRadius: 0, duration: .9, ease: 'power2.inOut' }, .25)
      .to(title, { scale: 1.8, opacity: 0, filter: 'blur(10px)', duration: .4 }, .4)
      .to(peek, { opacity: 0, y: -20, duration: .25 }, .35)
      .to({}, { duration: .9 }, 1.15);
    gsap.to(blk, { opacity: .15, duration: .01, repeat: -1, yoyo: true, repeatDelay: .55, ease: 'none' });
  }

  /* ---------- between ABOUT and ME: a mini board where a knight tours, and a terminal whose last command reports it live ---------- */
  const PEEK = [['whoami', 'jireh rabbi · cs @ pup manila'], ['ls ~/loops', 'authz/  inventory/  cib/'], ['./knight --tour', null]];
  function peekBoard(el, onMove) {
    const tour = knightTour(64), files = 'abcdefgh', reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cells = ''; for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) cells += `<i class="${(f + r) % 2 ? 'dk' : ''}"></i>`;
    el.innerHTML = cells + '<b class="kn">♞</b>';
    const sq = el.querySelectorAll('i'), kn = el.querySelector('.kn'), at = ([f, k]) => ({ xPercent: f * 100, yPercent: (7 - k) * 100 }), cell = ([f, k]) => sq[(7 - k) * 8 + f];
    const land = i => { cell(tour[i]).classList.add('hit'); if (i >= 5) cell(tour[i - 5]).classList.remove('hit'); onMove(`♞ ${files[tour[i][0]]}${tour[i][1] + 1}  ·  ${String(i + 1).padStart(2, '0')}/${tour.length}`); };
    gsap.set(kn, at(tour[0])); land(0);
    if (reduce) return;
    // each jump is an L: the two-square leg, then the one-square leg, then a beat on the new square
    const tl = gsap.timeline({ repeat: -1, paused: true, onRepeat: () => { sq.forEach(s => s.classList.remove('hit')); gsap.set(kn, at(tour[0])); land(0); } });
    for (let i = 1; i < tour.length; i++) {
      const [f0, k0] = tour[i - 1], [f1, k1] = tour[i], corner = Math.abs(f1 - f0) === 2 ? [f1, k0] : [f0, k1];
      tl.to(kn, { ...at(corner), duration: .2, ease: 'power2.in' }).to(kn, { ...at(tour[i]), duration: .14, ease: 'power2.out' }).call(land, [i]).to({}, { duration: .5 });
    }
    new IntersectionObserver(es => es[0].isIntersecting ? tl.play() : tl.pause()).observe(el);
  }
  function peekTerminal(el) {
    const wait = ms => new Promise(r => setTimeout(r, ms)); let live = null, last = '';
    peekBoard(el.parentElement.querySelector('.mini'), text => { last = text; if (live) live.textContent = text; });
    (async function run() {
      el.innerHTML = ''; live = null;
      for (const [cmd, out] of PEEK) {
        const ln = document.createElement('div'); ln.innerHTML = '<i>~/rabbyte $</i> <span></span><b class="cur"></b>'; el.appendChild(ln);
        const typed = ln.querySelector('span'); await wait(420);
        for (const ch of cmd) { typed.textContent += ch; await wait(55 + Math.random() * 50); }
        await wait(260); ln.querySelector('.cur').remove();
        const res = document.createElement('div'); res.className = 'out'; res.textContent = out || last; el.appendChild(res); if (!out) live = res;
      }
      const end = document.createElement('div'); end.innerHTML = '<i>~/rabbyte $</i> <b class="cur"></b>'; el.appendChild(end);
      await wait(9000); run();
    })();
  }

  /* ---------- kinetic horizontal rail ---------- */
  function kineticRail(section) {
    const track = section.querySelector('.track'), panels = [...track.children], tabs = [...section.querySelectorAll('.tabs span')], bar = section.querySelector('.bar i');
    const dist = () => track.scrollWidth - innerWidth;
    // a row of folders, one per panel: the folder for where you are opens and its page slides out, the rest close
    const folders = [...section.querySelectorAll('.folders .fd')], nF = folders.length;
    const fold = p => {
      if (!nF) return;
      const at = p * (nF - 1), near = Math.round(at);
      folders.forEach((f, k) => {
        const lift = Math.max(0, 1 - Math.abs(at - k));
        f.style.setProperty('--lift', lift.toFixed(3));
        f.classList.toggle('on', k === near);
      });
    };
    fold(0);
    const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist() * 1.1, scrub: 1, pin: true, invalidateOnRefresh: true,
      onUpdate: s => { fold(s.progress); const i = Math.round(s.progress * (panels.length - 1)); tabs.forEach((t, k) => t.classList.toggle('on', +t.dataset.i === i || (t.dataset.from && i >= +t.dataset.from && i <= +t.dataset.to))); if (bar) bar.style.transform = `scaleX(${s.progress})`; } } });
    section.querySelectorAll('.ghost').forEach(g => { const sp = parseFloat(g.dataset.speed || .4); gsap.to(g, { x: () => -dist() * sp, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist() * 1.1, scrub: 1, invalidateOnRefresh: true } }); });
    const heads = section.querySelectorAll('h2'); const skew = gsap.quickTo(heads, 'skewX', { duration: .4, ease: 'power3.out' });
    ScrollTrigger.create({ trigger: section, start: 'top top', end: () => '+=' + dist() * 1.1, onUpdate: s => skew(clamp(-14, 14, s.getVelocity() / -260)) });
    folders.forEach((f, k) => f.addEventListener('click', () => {
      const st = tw.scrollTrigger, y = st.start + (st.end - st.start) * (k / (nF - 1)) + 2;
      if (window.lenis) window.lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    return tw;
  }

  /* ---------- curved carousel (camera inside a cylinder) ---------- */
  function curvedCarousel(section, items, { R = 1000, step = 34 } = {}) {
    const ring = section.querySelector('.ring'), cap = section.querySelector('.cap');
    const panels = items.map(it => { const p = document.createElement('div'); p.className = 'panel'; p.innerHTML = `<img src="${it.img}" alt="${it.name}" loading="lazy">`; ring.appendChild(p); return p; });
    let rot = 0, current = -1;
    function render() {
      const push = R * .84;
      panels.forEach((p, i) => {
        const a = i * step - rot, rad = a * Math.PI / 180;
        const vis = Math.abs(a) < 78;
        p.style.opacity = vis ? 1 : 0; p.style.pointerEvents = vis ? "" : "none";
        p.style.transform = `translateZ(${push}px) rotateY(${a}deg) translateZ(${-R}px)`;
      });
      const idx = clamp(0, items.length - 1, Math.round(rot / step));
      if (idx !== current) { current = idx; const it = items[idx]; cap.innerHTML = `<b>${it.name}</b><span>${it.cat}</span><i>${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}</i>`; gsap.fromTo(cap, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35 }); }
    }
    render();
    ScrollTrigger.create({ trigger: section, start: 'top top', end: () => '+=' + innerHeight * (items.length * .45), scrub: 1, pin: true,
      onUpdate: s => { rot = s.progress * (items.length - 1) * step - step * .0; render(); } });
    return { render };
  }

  /* ---------- works: hexagon ring that folds into a drum ---------- */
  function worksRing(section, items, { onActive } = {}) {
    const stage = section.querySelector('.stage'), list = section.querySelector('.list'), label = section.querySelector('.label');
    const cards = items.map(it => { const c = document.createElement('div'); c.className = 'card'; c.innerHTML = `<img src="${it.img}" alt="${it.name}"><span>${it.name}</span>`; stage.appendChild(c); return c; });
    list.innerHTML = items.map((it, i) => `<div data-i="${i}">${it.name}</div>`).join('');
    const st = { ring: 0, fold: 0, drum: 0 }; let active = -1; const N = items.length, s0 = Math.min(1, 7 / N);
    function render() {
      const W = innerWidth, H = innerHeight, rx = Math.min(W, H) * .34, ry = rx * .82;
      cards.forEach((c, i) => {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2 + st.ring;
        const hx = Math.cos(a) * rx, hy = Math.sin(a) * ry, hrot = a * 180 / Math.PI + 90;
        let d = ((i - st.drum) % N + N) % N; if (d > N / 2) d -= N;
        const da = d * 34, dz = Math.cos(da * Math.PI / 180) * 260 - 260, dy = Math.sin(da * Math.PI / 180) * H * .3;
        const f = st.fold;
        const x = hx * (1 - f), y = hy * (1 - f) + dy * f, z = dz * f, rotZ = hrot * (1 - f) * .25, rotX = -da * f;
        c.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${rotZ}deg) rotateX(${rotX}deg) scale(${s0 + (1.35 - s0) * f})`;
        c.style.zIndex = Math.round(100 - Math.abs(d) * 10);
        c.style.opacity = f > .5 ? clamp(0, 1, 1.2 - Math.abs(d) * .45) : 1;
      });
      const idx = ((Math.round(st.drum) % N) + N) % N;
      if (idx !== active && st.fold > .6) { active = idx; [...list.children].forEach((d, k) => d.classList.toggle('on', k === idx)); onActive && onActive(idx); }
    }
    render(); addEventListener('resize', render);
    gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + innerHeight * (2.5 + N * .25), scrub: 1, pin: true } })
      .to(st, { ring: Math.PI * .5, duration: 1, ease: 'none', onUpdate: render })
      .to(st, { fold: 1, duration: .6, ease: 'power2.inOut', onUpdate: render })
      .to(section.querySelector('.center'), { opacity: .0, duration: .3 }, '<')
      .to(label, { opacity: 1, duration: .2 }, '<.3')
      .to(st, { drum: N - 1, duration: .48 * (N - 1), ease: 'none', onUpdate: render });
    let drag = null;
    stage.addEventListener('pointerdown', e => drag = { y: e.clientY });
    addEventListener('pointerup', () => drag = null);
    addEventListener('pointermove', e => { if (!drag || st.fold < .9) return; st.drum += (drag.y - e.clientY) / 160; drag.y = e.clientY; render(); });
  }

  /* ---------- accordion ---------- */
  function accordion(root) {
    root.querySelectorAll('.item').forEach(it => it.querySelector('.head').addEventListener('click', () => {
      const open = it.classList.contains('open'); root.querySelectorAll('.item').forEach(o => o.classList.remove('open')); if (!open) it.classList.add('open');
    }));
  }

  window.RB = { topOf, CodeFigure, runWhenVisible, preloader, paintNight, velocitySplit, glitchify, pillNav, expandCard, kineticRail, curvedCarousel, worksRing, accordion, clamp };
})();
