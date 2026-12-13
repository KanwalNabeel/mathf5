/* Home page film: a 3 × 3 × 3 cube comes apart into layers, then into 27 small
   cubes, and closes again, while the text wipes in on the opposite side. It plays
   by itself on a first visit; clicking or tapping the cube pauses it. When it ends on the title, the
   cube keeps exploding and rebuilding. */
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
    <button class="film-toggle" type="button">Pause animation</button>
    <div class="art" aria-hidden="true"><div class="scene"><div class="spin">${cubes()}</div></div><p class="count"></p></div>
    <section class="panel intro"><h1>${title}</h1><p class="slogan">${slogan}</p><p class="lead">${lead}</p><div class="row">${buttons}</div></section>
    <section class="panel right"><h2>Slice it into layers</h2><p>One big cube comes apart into three layers, with 9 small cubes in each.</p><p class="sum">3 × 9 = 27</p></section>
    <section class="panel"><h2>Now every piece</h2><p>Count 3 along, 3 across and 3 up.</p><p class="sum">3 × 3 × 3 = 27</p></section>
    <section class="panel right"><h2>Back into layers</h2><p>Each layer has 3 × 3 = 9 cubes, and there are three of them.</p><p class="sum">9 + 9 + 9 = 27</p></section>
    <section class="panel"><h2>That is volume</h2><p>Length × width × height counts the cubes inside. When you have seen it come apart, the formula makes sense.</p><div class="row"><a class="btn" href="#topic-g6-vol">Try the volume lesson</a></div></section>
  </div></div>`;

  /* the film: hold a scene, move to the next one, and finish back on the title */
  const HOLD = [3, 1.9, 1.9, 1.9, 2.8], MOVE = 1.8, BACK = 1;
  const SEG = []; let TOTAL = 0;
  const seg = (len, from, to, back) => { SEG.push({ at: TOTAL, len, from, to, back }); TOTAL += len; };
  HOLD.forEach((h, i) => { seg(h, i, i); if (i < STEPS) seg(MOVE, i, i + 1); }); seg(BACK, STEPS, STEPS, true);
  const moves = SEG.filter(g => g.from !== g.to);

  const init = (root, film) => {
    const art = root.querySelector('.art'), spin = root.querySelector('.spin'), count = root.querySelector('.count');
    const panels = [...root.querySelectorAll('.panel')], list = [...root.querySelectorAll('.cubie')].map(el => ({ el, ...el.dataset }));
    const toggle = root.querySelector('.film-toggle');
    const reduced = matchMedia('(prefers-reduced-motion:reduce)'), small = matchMedia('(max-width:760px)');
    let T = 0, idle = 0, playing = false, seen = true, hover = false, raf = 0, last = 0, size = 0, shown = '';
    const segment = () => SEG.find(g => T < g.at + g.len) || SEG[SEG.length - 1];

    const draw = () => {
      const g = segment(), u = clamp((T - g.at) / g.len);
      const s = mix(g.from, g.to, u), back = g.back ? u : 0;

      /* which side the picture is on */
      let side = 0; for (let i = 1; i <= STEPS; i++) side = mix(side, i % 2, ease(clamp((s - (i - 1) - .26) / .5)));
      art.style.transform = small.matches ? '' : `translate3d(${(-100 * side).toFixed(2)}%,0,0)`;

      /* the cube: bursts apart once beside the title, then follows the story; at the end it keeps looping */
      let gap;
      if (T >= TOTAL) {
        const k = Math.floor(idle / 1.5);
        gap = reduced.matches ? APART : blend(LOOP[k % 4], LOOP[(k + 1) % 4], (idle - k * 1.5 - .7) / .8);
      } else if (T < HOLD[0]) gap = T < 1.8 ? blend(WHOLE, APART, (T - .4) / .9) : blend(APART, WHOLE, (T - 2) / .9);
      else { const i = Math.min(STEPS - 1, Math.floor(s)); gap = blend(SCENES[i], SCENES[i + 1], (s - i - .3) / .55); }
      const [side3, up] = gap;
      list.forEach(c => { c.el.style.transform = `translate3d(${(c.x * side3 * size).toFixed(1)}px,${(c.y * up * size).toFixed(1)}px,${(c.z * side3 * size).toFixed(1)}px)`; });
      /* turning all the way through */
      spin.style.transform = `rotateX(-26deg) rotateY(${((-38 + (T + idle) * 20) % 360).toFixed(2)}deg)`;
      const words = up < 1.12 ? 'One big cube' : side3 > 1.32 ? '27 small cubes' : '3 layers of 9 cubes';
      if (words !== shown) { shown = words; count.textContent = words; }

      /* the words: wipe in left to right, then fade away */
      panels.forEach((p, i) => {
        let inn = i ? clamp((s - (i - .42)) / .38) : clamp(T / .8), out = i === STEPS ? clamp(back / .3) : clamp((s - (i + .14)) / .24);
        if (!i && back > .3) { inn = clamp((back - .3) / .65); out = 0; }
        p.style.opacity = (inn > 0 ? 1 - out : 0).toFixed(3); p.style.pointerEvents = inn > .5 && out < .5 ? 'auto' : 'none';
        [...p.children].forEach((line, j) => { const l = clamp(inn * 2.2 - j * .27); line.style.clipPath = l >= 1 ? '' : `inset(-20% ${((1 - l) * 100).toFixed(1)}% -20% 0)`; });
      });
    };

    const label = () => { toggle.textContent = playing ? 'Pause animation' : 'Play animation'; };
    const tick = now => {
      raf = 0; if (!root.isConnected) return stop();
      const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      if (T >= TOTAL) idle += dt;
      else if (!(hover && segment().from === segment().to)) T = Math.min(TOTAL, T + dt);
      draw();
      if (playing && seen) raf = requestAnimationFrame(tick);
    };
    const run = () => { cancelAnimationFrame(raf); raf = 0; last = 0; if (playing && seen) raf = requestAnimationFrame(tick); };
    const play = on => { playing = on; label(); draw(); run(); };

    /* jump to a part (used when a hidden button gets focus); when paused (or with reduced motion) show it already in place */
    const go = i => {
      idle = 0;
      if (!i) T = playing ? 0 : TOTAL;
      else { const m = moves[i - 1]; T = playing ? m.at + m.len * .4 : m.at + m.len + .01; }
      label(); draw(); run();
    };

    toggle.onclick = () => play(!playing);
    art.onclick = () => { if (!reduced.matches) play(!playing); };
    /* keyboard users: stop the film and show the part whose button has focus */
    panels.forEach((p, i) => p.addEventListener('focusin', () => { if (p.style.opacity < 1 || playing) { playing = false; go(i); } }));
    root.querySelectorAll('.panel .btn').forEach(b => { b.addEventListener('pointerenter', e => { hover = e.pointerType === 'mouse'; }); b.addEventListener('pointerleave', () => { hover = false; }); });

    const measure = () => { root.style.setProperty('--top', document.querySelector('.top').offsetHeight + 'px'); size = spin.offsetWidth; };
    const onResize = () => { if (!root.isConnected) return stop(); measure(); draw(); };
    const onMotion = () => { if (reduced.matches) { playing = false; T = TOTAL; } toggle.hidden = reduced.matches; label(); draw(); run(); };
    const io = new IntersectionObserver(([e]) => { if (!root.isConnected) return stop(); seen = e.isIntersecting; run(); }, { threshold: .25 });
    function stop() { removeEventListener('resize', onResize); reduced.removeEventListener('change', onMotion); io.disconnect(); cancelAnimationFrame(raf); raf = 0; }

    addEventListener('resize', onResize); reduced.addEventListener('change', onMotion);
    measure(); playing = !reduced.matches; if (!film) T = TOTAL; onMotion(); io.observe(root);
  };

  M.story = { html, init };
})();
