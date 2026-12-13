/* Visual effects: liquid distortion on headings, venom (goo) buttons. */
(() => {
  const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <filter id="liquid" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="goo" x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/></filter></svg>`;
  document.body.appendChild(defs.firstElementChild);

  /* ---- liquid distortion: a short ripple on load and on hover, then crisp text again ---- */
  const noise = document.querySelector('#liquid feTurbulence'), map = document.querySelector('#liquid feDisplacementMap');
  let raf = 0, current = null;
  const ripple = (el, strength = 38, ms = 1400) => {
    if (still()) return;
    cancelAnimationFrame(raf); if (current) current.style.filter = ''; current = el; el.style.filter = 'url(#liquid)';
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / ms), ease = Math.pow(1 - k, 2);
      map.setAttribute('scale', (strength * ease).toFixed(1));
      noise.setAttribute('baseFrequency', `${(0.012 + 0.01 * Math.sin(k * 9)).toFixed(4)} ${(0.05 + 0.02 * ease).toFixed(4)}`);
      if (k < 1 && el.isConnected) raf = requestAnimationFrame(tick); else el.style.filter = '';
    };
    raf = requestAnimationFrame(tick);
  };

  /* ---- venom button: black goo that reaches for the pointer ---- */
  const live = new Set(); let px = -9999, py = -9999, looping = false;
  addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; }, { passive: true });
  addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; }, { passive: true });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') px = py = -9999; }, { passive: true });
  const venom = el => {
    if (el.dataset.venom) return; el.dataset.venom = '1'; el.classList.add('venom');
    const label = el.textContent; el.textContent = '';
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'venom-goo'); svg.setAttribute('aria-hidden', 'true');
    const g = document.createElementNS(NS, 'g'); g.setAttribute('filter', 'url(#goo)'); svg.appendChild(g);
    const body = document.createElementNS(NS, 'rect'); g.appendChild(body);
    const strands = Array.from({ length: 3 }, (_, s) => Array.from({ length: 9 }, () => { const c = document.createElementNS(NS, 'circle'); g.appendChild(c); return { c, x: 0, y: 0, s }; }));
    const drops = Array.from({ length: 7 }, (_, i) => { const c = document.createElementNS(NS, 'circle'); g.appendChild(c); return { c, i }; });
    const text = document.createElement('span'); text.textContent = label;
    el.append(svg, text);
    live.add({ el, body, strands, drops, reach: 0 });
    if (!looping) { looping = true; requestAnimationFrame(loop); }
  };
  const loop = now => {
    live.forEach(b => {
      if (!b.el.isConnected) { live.delete(b); return; }
      const r = b.el.getBoundingClientRect(); if (!r.width) return;
      /* redraw only while the pointer is close or the goo is still settling: the filter is costly */
      const near = !still() && px > r.left - 140 && px < r.right + 140 && py > r.top - 140 && py < r.bottom + 140, key = r.width + 'x' + r.height;
      if (!near && b.reach < 0.01 && b.drawn === key) return; b.drawn = key;
      const w = r.width, h = r.height, t = still() ? 0 : now / 1000;
      b.body.setAttribute('x', 0); b.body.setAttribute('y', 0); b.body.setAttribute('width', w); b.body.setAttribute('height', h); b.body.setAttribute('rx', h / 2);
      b.drops.forEach(d => { const a = d.i / b.drops.length * Math.PI * 2 + t * (0.5 + d.i % 3 * 0.18); d.c.setAttribute('cx', w / 2 + Math.cos(a) * (w / 2 - h * 0.3)); d.c.setAttribute('cy', h / 2 + Math.sin(a) * (h / 2 - 3)); d.c.setAttribute('r', still() ? 0 : 7 + Math.sin(t * 2 + d.i) * 2.5); });
      const mx = px - r.left, my = py - r.top, ex = Math.max(h / 2, Math.min(w - h / 2, mx)), dist = Math.hypot(mx - ex, my - h / 2);
      const want = !still() && dist < 130 ? 1 : 0; b.reach += (want - b.reach) * (want ? 0.14 : 0.08);
      b.strands.forEach((chain, s) => {
        const ax = Math.max(h / 2, Math.min(w - h / 2, ex + (s - 1) * 26)), ay = h / 2;
        const tx = ax + (mx - ax) * b.reach, ty = ay + (my - ay) * b.reach;
        chain.forEach((p, i) => {
          const k = i / (chain.length - 1), wob = Math.sin(t * 6 + i * 0.8 + s * 2) * 4 * b.reach * Math.sin(k * Math.PI);
          const gx = ax + (tx - ax) * k + wob, gy = ay + (ty - ay) * k + wob;
          p.x += (gx - p.x) * (0.45 - k * 0.2); p.y += (gy - p.y) * (0.45 - k * 0.2);
          p.c.setAttribute('cx', p.x); p.c.setAttribute('cy', p.y);
          p.c.setAttribute('r', b.reach < 0.03 ? 0 : (11 - 7 * Math.sin(k * Math.PI * 0.9)) * Math.min(1, b.reach * 1.4));
        });
      });
    });
    if (live.size) requestAnimationFrame(loop); else looping = false;
  };

  M.fx = { ripple, venom };
})();
