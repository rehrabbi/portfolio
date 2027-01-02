/* The places behind the sections. They hold still while the words scroll, and each one fades in as its section arrives */
(() => {
  const ids = ['about', 'experience', 'work', 'stack', 'services', 'books', 'finale', 'contact'];
  const box = document.createElement('div'); box.id = 'world'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = ids.map(id => `<i data-at="${id}"></i>`).join(''); document.body.prepend(box);
  const layers = [...box.children], secs = ids.map(id => document.getElementById(id)), about = secs[0], card = about.querySelector('.card');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = !matchMedia('(hover: hover)').matches;
  const want = { x: 0, y: 0 }, at = { x: 0, y: 0 };
  if (!calm && !touch) addEventListener('pointermove', e => { want.x = e.clientX / innerWidth * 2 - 1; want.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  const last = ids.map(() => '');
  // a picture is fetched when its section is two screens away, and the rest once the page has settled
  const fetchAll = () => layers.forEach(l => l.classList.add('in')); addEventListener('load', () => setTimeout(fetchAll, 2500));
  layers.forEach((l, i) => new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { l.classList.add('in'); o.disconnect(); } }, { rootMargin: '200% 0%' }).observe(secs[i]));
  const frame = () => {
    const H = innerHeight, f = secs.map((s, i) => { if (!i) return 1; const p = Math.min(1, Math.max(0, (H * .9 - s.getBoundingClientRect().top) / (H * .55))); return p * p * (3 - 2 * p); });
    at.x += (want.x - at.x) * .06; at.y += (want.y - at.y) * .06;
    layers.forEach((l, i) => {
      const seen = f[i] > 0 && !(f[i + 1] >= 1);
      const key = seen ? f[i].toFixed(3) + (i && !calm ? `|${(-at.x * 9).toFixed(1)}|${(-at.y * 5).toFixed(1)}|${(1.05 - .05 * f[i]).toFixed(4)}` : '') : '';
      if (key === last[i]) return; last[i] = key;
      l.style.visibility = seen ? 'visible' : 'hidden'; if (!seen) return;
      const [o, x, y, z] = key.split('|'); l.style.opacity = o; if (x) l.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${z})`;
    });
    about.classList.toggle('through', card.parentElement === about && (parseFloat(getComputedStyle(card).getPropertyValue('--open')) || 0) > .999);
  };
  gsap.ticker.add(frame);
})();
