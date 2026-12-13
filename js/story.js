/* Home page story, driven by scrolling: the stage stays pinned while the page scrolls, and the scroll position
   plays a 3 × 3 × 3 cube apart into layers, then into 27 small cubes, and back together. The name Mathf5 and
   the slogan never leave the screen: they start large, shrink into a title bar and swap sides with the cube.
   The text for each step wipes in on the opposite side. Nothing moves unless the visitor scrolls. */
(() => {
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const smooth = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const mix = (a, b, t) => a + (b - a) * t;
  const COLORS = ['#072D59', '#FD6E88', '#DBF2FC']; /* top, middle, bottom */
  const STEPS = 4;
  /* how far apart the pieces are: [sideways, up] */
  const WHOLE = [1, 1], LAYERS = [1, 1.7], APART = [1.65, 1.7];
  const SCENES = [WHOLE, LAYERS, APART, LAYERS, WHOLE];
  const LOOP = [WHOLE, LAYERS, APART, LAYERS];
  const blend = (a, b, t) => { const u = smooth(clamp(t)); return [mix(a[0], b[0], u), mix(a[1], b[1], u)]; };

  const cubes = () => {
    let out = '';
    for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (let x = -1; x <= 1; x++) out += `<span class="cubie" data-x="${x}" data-y="${y}" data-z="${z}" style="--c:${COLORS[y + 1]}">${'<i></i>'.repeat(6)}</span>`;
    return out;
  };

  const html = ({ title, slogan, lead, buttons }) => `<div class="story" id="story"><div class="stage">
    <div class="art" aria-hidden="true"><div class="scene"><div class="spin">${cubes()}</div></div><p class="count"></p></div>
    <div class="hbrand"><h1>${title}</h1><p class="slogan">${slogan}</p></div>
    <section class="panel intro"><p class="lead">${lead}</p><div class="row">${buttons}</div></section>
    <section class="panel right"><h2>Slice it into layers</h2><p>One big cube comes apart into three layers, with 9 small cubes in each.</p><p class="sum">3 × 9 = 27</p></section>
    <section class="panel"><h2>Now every piece</h2><p>Count 3 along, 3 across and 3 up.</p><p class="sum">3 × 3 × 3 = 27</p></section>
    <section class="panel right"><h2>Back into layers</h2><p>Each layer has 3 × 3 = 9 cubes, and there are three of them.</p><p class="sum">9 + 9 + 9 = 27</p></section>
    <section class="panel"><h2>That is volume</h2><p>Length × width × height counts the cubes inside. When you have seen it come apart, the formula makes sense.</p><div class="row"><a class="btn" href="#topic-g6-vol">Try the volume lesson</a></div></section>
    <p class="cue" aria-hidden="true"><span>Scroll</span><i></i></p>
  </div></div>`;

  /* the story: hold a scene, move to the next one. The last scene stays until the scroll ends. */
  const HOLD = [3, 1.9, 1.9, 1.9, 2.8], MOVE = 1.8;
  const SEG = []; let TOTAL = 0;
  const seg = (len, from, to) => { SEG.push({ at: TOTAL, len, from, to }); TOTAL += len; };
  HOLD.forEach((h, i) => { seg(h, i, i); if (i < STEPS) seg(MOVE, i, i + 1); });
  const moves = SEG.filter(g => g.from !== g.to);
  const UNIT = 0.21;                       /* screens of scrolling for one unit of the story */

  const init = (root) => {
    const stageEl = root.querySelector('.stage'), art = root.querySelector('.art'), spin = root.querySelector('.spin'), count = root.querySelector('.count');
    const brand = root.querySelector('.hbrand'), cue = root.querySelector('.cue'), intro = root.querySelector('.panel.intro');
    const panels = [...root.querySelectorAll('.panel')], list = [...root.querySelectorAll('.cubie')].map(el => ({ el, ...el.dataset }));
    const reduced = matchMedia('(prefers-reduced-motion:reduce)'), small = matchMedia('(max-width:760px)');
    let T = 0, goal = 0, raf = 0, last = 0, size = 0, shown = '', seen = true;
    let W = 0, H = 0, topOff = 64, travel = 1, xL = 16, xR = 16, colW = 400, hHero = 0, hSmall = 0, heroY = 0, introH = 0;
    const segment = () => SEG.find(g => T < g.at + g.len) || SEG[SEG.length - 1];

    const draw = () => {
      const g = segment(), u = clamp((T - g.at) / g.len);
      const s = mix(g.from, g.to, u);

      /* which side the picture is on */
      let side = 0; for (let i = 1; i <= STEPS; i++) side = mix(side, i % 2, ease(clamp((s - (i - 1) - .26) / .5)));
      art.style.transform = small.matches ? '' : `translate3d(${(-100 * side).toFixed(2)}%,0,0)`;

      /* the cube: bursts apart once beside the title, then follows the story */
      let gap;
      if (T < HOLD[0]) gap = T < 1.8 ? blend(WHOLE, APART, (T - .4) / .9) : blend(APART, WHOLE, (T - 2) / .9);
      else { const i = Math.min(STEPS - 1, Math.floor(s)); gap = blend(SCENES[i], SCENES[i + 1], (s - i - .3) / .55); }
      const [side3, up] = gap;
      list.forEach(c => { c.el.style.transform = `translate3d(${(c.x * side3 * size).toFixed(1)}px,${(c.y * up * size).toFixed(1)}px,${(c.z * side3 * size).toFixed(1)}px)`; });
      spin.style.transform = `rotateX(-26deg) rotateY(${((-38 + T * 20) % 360).toFixed(2)}deg)`;
      const words = up < 1.12 ? 'One big cube' : side3 > 1.32 ? '27 small cubes' : '3 layers of 9 cubes';
      if (words !== shown) { shown = words; count.textContent = words; }

      /* the name and slogan: shrink into a title, and follow the text column from side to side with the cube */
      const sh = smooth(clamp((s - .02) / .6)), k = 1 - sh;
      const bx = small.matches ? 16 : mix(xL, xR, side), by = small.matches ? 12 : mix(heroY, 14, sh);
      brand.style.setProperty('--k', k.toFixed(4));
      brand.style.transform = `translate3d(${bx.toFixed(1)}px,${by.toFixed(1)}px,0)`;
      if (!small.matches) intro.style.top = (by + mix(hHero, hSmall, sh) + 14).toFixed(1) + 'px';
      cue.style.opacity = (1 - clamp(T / .7)).toFixed(3);

      /* the words: wipe in left to right, then fade away */
      panels.forEach((p, i) => {
        const inn = i ? clamp((s - (i - .42)) / .38) : 1, out = i === STEPS ? 0 : clamp((s - (i + .14)) / .24);
        p.style.opacity = (inn > 0 ? 1 - out : 0).toFixed(3); p.style.pointerEvents = inn > .5 && out < .5 ? 'auto' : 'none';
        if (i) [...p.children].forEach((line, j) => { const l = clamp(inn * 2.2 - j * .27); line.style.clipPath = l >= 1 ? '' : `inset(-20% ${((1 - l) * 100).toFixed(1)}% -20% 0)`; });
      });
    };

    /* the scroll position decides how far the story has played; the picture eases after it so it never jerks */
    const readScroll = () => {
      const r = root.getBoundingClientRect(), p = clamp((topOff - r.top) / travel);
      goal = p * TOTAL;
    };
    const tick = now => {
      raf = 0; if (!root.isConnected) return stop();
      const dt = last ? Math.min(.06, (now - last) / 1000) : 0; last = now;
      readScroll();
      const d = goal - T;
      if (reduced.matches || Math.abs(d) < .0015) T = goal; else T += d * (1 - Math.exp(-dt * 11));
      draw();
      if (seen && Math.abs(goal - T) > .0015) raf = requestAnimationFrame(tick); else last = 0;
    };
    const wake = () => { if (!root.isConnected) return stop(); if (!raf) raf = requestAnimationFrame(tick); };

    const measure = () => {
      const cs = getComputedStyle(root);
      topOff = parseFloat(cs.getPropertyValue('--top')) || document.querySelector('.top').offsetHeight;
      root.style.setProperty('--top', document.querySelector('.top').offsetHeight + 'px'); topOff = document.querySelector('.top').offsetHeight;
      W = stageEl.clientWidth; H = stageEl.clientHeight;
      travel = Math.max(200, TOTAL * UNIT * innerHeight); root.style.height = (H + travel) + 'px';
      xL = Math.max(16, W / 2 - 600); colW = Math.min(520, W * .44); xR = W - xL - colW;
      brand.style.width = (small.matches ? W - 32 : colW) + 'px';
      /* natural sizes of the name block, large and small, and of the first text */
      brand.style.setProperty('--k', 1); hHero = brand.offsetHeight; brand.style.setProperty('--k', 0); hSmall = brand.offsetHeight;
      introH = intro.scrollHeight; heroY = Math.max(14, (H - (hHero + 14 + introH)) / 2);
      if (small.matches) { const room = H * .52 - 84; root.style.setProperty('--s', Math.max(18, Math.min(42, (room - 34) / 7.6)).toFixed(1) + 'px'); intro.style.top = ''; } else root.style.removeProperty('--s');
      size = spin.offsetWidth;
    };
    const onResize = () => { if (!root.isConnected) return stop(); measure(); readScroll(); T = goal; draw(); };
    const io = new IntersectionObserver(([e]) => { if (!root.isConnected) return stop(); seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '200px 0px' });
    function stop() { removeEventListener('resize', onResize); removeEventListener('scroll', wake); io.disconnect(); cancelAnimationFrame(raf); raf = 0; }

    /* keyboard users: when a button in a hidden part gets focus, scroll to the part that shows it */
    panels.forEach((p, i) => p.addEventListener('focusin', () => {
      if (+p.style.opacity > .6) return;
      const t = i ? moves[i - 1].at + moves[i - 1].len + .05 : 0, top = root.getBoundingClientRect().top + scrollY - topOff + (t / TOTAL) * travel;
      scrollTo({ top, behavior: 'auto' });
    }));

    addEventListener('resize', onResize); addEventListener('scroll', wake, { passive: true });
    measure(); readScroll(); T = goal; draw(); io.observe(root);
    /* fonts and images can change the size of things after the first measure */
    requestAnimationFrame(() => { if (root.isConnected) onResize(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) onResize(); });
  };

  M.story = { html, init };
})();
