/* Home page story, driven by scrolling: the stage stays pinned while the page scrolls, and the scroll position
   plays a 3 × 3 × 3 cube apart into layers, then into 27 small cubes, and back together. The name Mathf5 and
   the slogan never leave the screen: they start large, then shrink into a title in the corner. The cube is the star:
   it arrives from above, moves to the centre and grows as you scroll, and finally floods the screen. Captions
   slide in from the sides. Nothing moves after the first arrival unless the visitor scrolls. */
(() => {
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const smooth = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const mix = (a, b, t) => a + (b - a) * t;
  const COLORS = ['#DBF2FC', '#FD6E88', '#3F82D1']; /* top, middle, bottom: bright on the navy panel */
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

  const letters = t => `<span class="sr">${t}</span>` + [...t].map((c, i) => `<span class="lt" style="--i:${i}" aria-hidden="true">${c}</span>`).join('');
  const html = ({ title, slogan, lead, buttons, cta }) => `<div class="story" id="story"><div class="stage">
    <div class="art" aria-hidden="true"><div class="scene"><div class="spin">${cubes()}</div></div></div>
    <p class="count" aria-hidden="true"></p>
    <div class="wipe" aria-hidden="true"></div>
    <div class="hbrand"><h1>${letters(title)}</h1><p class="slogan">${slogan}</p></div>
    <section class="panel intro"><p class="lead">${lead}</p><div class="row">${buttons}</div></section>
    <section class="panel right"><h2>Slice it into layers</h2><p>One big cube comes apart into three layers, with 9 small cubes in each.</p><p class="sum">3 × 9 = 27</p></section>
    <section class="panel"><h2>Now every piece</h2><p>Count 3 along, 3 across and 3 up.</p><p class="sum">3 × 3 × 3 = 27</p></section>
    <section class="panel right"><h2>Back into layers</h2><p>Each layer has 3 × 3 = 9 cubes, and there are three of them.</p><p class="sum">9 + 9 + 9 = 27</p></section>
    <section class="panel fin"><h2>That is volume.</h2><p>Length × width × height counts the cubes inside. Every topic starts with a picture like this, then gives you questions to keep trying.</p><div class="row">${cta}</div></section>
    <p class="cue" aria-hidden="true"><span>Scroll</span><i></i></p>
  </div></div>`;

  /* the story: hold a scene, move to the next one. The last hold is the cube flooding the screen. */
  const HOLD = [2.6, .9, .9, .9, 2.4], MOVE = 1.9;
  const SEG = []; let TOTAL = 0;
  const seg = (len, from, to) => { SEG.push({ at: TOTAL, len, from, to }); TOTAL += len; };
  HOLD.forEach((h, i) => { seg(h, i, i); if (i < STEPS) seg(MOVE, i, i + 1); });
  const moves = SEG.filter(g => g.from !== g.to);
  const FIN0 = moves[STEPS - 1].at + moves[STEPS - 1].len, FINLEN = HOLD[STEPS];
  /* after "That is volume." the story goes back to where it began: big name, slogan, button, and the cube turning once */
  const RET0 = FIN0 + FINLEN, RETLEN = 3.8;
  seg(RETLEN, STEPS, STEPS);
  const UNIT = 0.5;                        /* screens of scrolling for one unit of the story: one change takes about two good scrolls */
  const VMAX = 1.5;                       /* the picture never plays faster than this (units a second), however hard you flick */

  const init = (root) => {
    const stageEl = root.querySelector('.stage'), art = root.querySelector('.art'), spin = root.querySelector('.spin'), count = root.querySelector('.count');
    const brand = root.querySelector('.hbrand'), cue = root.querySelector('.cue'), intro = root.querySelector('.panel.intro'), wipe = root.querySelector('.wipe');
    const panels = [...root.querySelectorAll('.panel')], list = [...root.querySelectorAll('.cubie')].map(el => ({ el, ...el.dataset }));
    const reduced = matchMedia('(prefers-reduced-motion:reduce)'), small = matchMedia('(max-width:760px)');
    let T = 0, goal = 0, raf = 0, last = 0, size = 0, shown = '', seen = true, idleA = 0, idleW = 1;
    let artH = 0, heroC = 0, heroHW = 100, regR = { c: 0, hw: 100 }, regL = { c: 0, hw: 100 };
    let W = 0, H = 0, topOff = 64, travel = 1, xL = 16, hHero = 0, hSmall = 0, heroY = 0, introH = 0, heroX = 0, stepSc = 1, heroSc = 1, reach = 1;
    const segment = () => SEG.find(g => T < g.at + g.len) || SEG[SEG.length - 1];

    const COS = Math.cos(26 * Math.PI / 180), SIN = Math.sin(26 * Math.PI / 180);
    const panelState = i => {                                          /* how visible each caption is, and how far the opening words have returned */
      const fin = i === STEPS, s = state.s;
      const back = i === 0 ? clamp((state.r - .55) / .4) : 0;
      const inn = i === 0 ? 1 : fin ? clamp((state.w - .5) / .4) : clamp((s - (i - .42)) / .38);
      const out = fin ? clamp(state.r / .3) : i === 0 ? clamp((s - .12) / .26) : clamp((s - (i + .14)) / .24);
      return { back, inn, out, o: i === 0 ? Math.max(inn > 0 ? 1 - out : 0, back) : (inn > 0 ? 1 - out : 0) };
    };
    const state = { s: 0, w: 0, r: 0 };

    const draw = () => {
      const g = segment(), u = clamp((T - g.at) / g.len);
      const s = mix(g.from, g.to, u);
      const w = ease(clamp((T - FIN0) / (FINLEN * .7)));           /* how far the closing words have come in */
      const r = clamp((T - RET0) / (RETLEN * .8));                   /* how far the story has gone back to the start */
      const ret = smooth(clamp((r - .2) / .8));
      state.s = s; state.w = w; state.r = r;
      const sh = smooth(clamp((s - .02) / .6)) * (1 - smooth(clamp((r - .25) / .6)));   /* how far the name has shrunk into the corner */

      /* how far apart the pieces are */
      let gap;
      if (T < HOLD[0]) { const b = T / HOLD[0]; gap = b < .55 ? blend(WHOLE, APART, (b - .12) / .3) : blend(APART, WHOLE, (b - .6) / .3); }
      else { const i = Math.min(STEPS - 1, Math.floor(s)); gap = blend(SCENES[i], SCENES[i + 1], (s - i - .3) / .55); }
      const [side3, up] = gap;

      /* the star: arrives from above (CSS), then moves to the centre and grows as you scroll, and comes back to the start */
      const e = ease(clamp(s / .85)) * (1 - ret), grow = 1 + .11 * clamp(s - 1, 0, 3) * (1 - ret);
      const want = mix(heroSc, stepSc, e) * grow * (1 + .45 * w * (1 - ret));
      let x, y = 0, sc = want;
      if (size) {
        /* keep the cube clear of the words: pick the free space beside the caption that is showing, and fit the cube into it */
        const pR = Math.max(panelState(1).o, panelState(3).o), pL = panelState(2).o, side = clamp(pR + pL);
        let cxS = 0, hwS = W / 2 - 20;
        if (!small.matches && side > 0) { const t = pR + pL; cxS = (pR * regR.c + pL * regL.c) / t; hwS = (pR * regR.hw + pL * regL.hw) / t; cxS *= side; hwS = mix(W / 2 - 20, hwS, side); }
        const cx = mix(heroC, cxS, e), hw = mix(heroHW, hwS, e);
        const top = small.matches ? 12 + mix(hHero, hSmall, sh) + 8 : mix(30, hSmall + 26, e), bottom = small.matches ? 84 + artH - 40 : H - 80;
        const hh = Math.max(40, (bottom - top) / 2);
        const extW = (side3 + .5) * 1.42 * size, extH = ((up + .5) * COS + (side3 + .5) * 1.42 * SIN) * size * 1.12;
        sc = Math.min(want, hw / extW, hh / extH);
        x = cx; y = small.matches ? (top + bottom) / 2 - (84 + artH / 2) : (top + bottom) / 2 - (H / 2 - 12);
      } else x = mix(heroX, 0, e);
      art.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
      art.style.opacity = Math.min(1, 1 - clamp(w * 2.4) + clamp(ret * 1.8)).toFixed(3);
      idleW = 1 - e;

      list.forEach(c => { c.el.style.transform = `translate3d(${(c.x * side3 * size).toFixed(1)}px,${(c.y * up * size).toFixed(1)}px,${(c.z * side3 * size).toFixed(1)}px)`; });
      spin.style.transform = `rotateX(-26deg) rotateY(${((-38 + T * 20 + 360 * ret + idleA) % 720).toFixed(2)}deg)`;
      const words = up < 1.12 ? 'One big cube' : side3 > 1.32 ? '27 small cubes' : '3 layers of 9 cubes';
      if (words !== shown) { shown = words; count.textContent = words; }
      count.style.opacity = (1 - clamp(w * 3)).toFixed(3);

      /* the background stays the same; the cube just fades out while the closing words come in */

      /* the name and slogan: shrink into a title in the corner as the cube moves to the middle */
      const k = 1 - sh;
      const by = small.matches ? 12 : mix(heroY, 14, sh);
      brand.style.setProperty('--k', k.toFixed(4));
      brand.style.transform = `translate3d(${(small.matches ? 16 : xL).toFixed(1)}px,${by.toFixed(1)}px,0)`;
      if (!small.matches) intro.style.top = (by + mix(hHero, hSmall, sh) + 14).toFixed(1) + 'px';
      cue.style.opacity = (1 - clamp(T / .7)).toFixed(3);

      /* the words: slide in from the side the panel sits on, float away upwards. The last one rises and settles. */
      panels.forEach((p, i) => {
        const fin = i === STEPS, dir = i % 2 ? 1 : -1;
        const { back, inn, out, o } = panelState(i);                              /* the opening words and button return */
        p.style.opacity = o.toFixed(3); p.style.pointerEvents = o > .5 ? 'auto' : 'none';
        [...p.children].forEach((line, j) => {
          const l = ease(clamp(inn * 2 - j * .35));
          if (i === 0) { const lb = ease(clamp(back * 2 - j * .35)); line.style.transform = back > 0 ? `translate3d(0,${((1 - lb) * 40).toFixed(1)}px,0)` : out ? `translate3d(0,${(-34 * out).toFixed(1)}px,0)` : ''; }
          else if (fin) line.style.transform = `translate3d(0,${((1 - l) * 46 - 40 * out).toFixed(1)}px,0) scale(${(.94 + .06 * l).toFixed(3)})`;
          else line.style.transform = `translate3d(${(dir * (1 - l) * 90).toFixed(1)}px,${(-26 * out).toFixed(1)}px,0)`;
        });
      });
    };

    /* the scroll position decides how far the story has played; the picture eases after it so it never jerks */
    const readScroll = () => { const r = root.getBoundingClientRect(); goal = clamp((topOff - r.top) / travel) * TOTAL; };
    const tick = now => {
      raf = 0; if (!root.isConnected) return stop();
      const dt = last ? Math.min(.06, (now - last) / 1000) : 0; last = now;
      readScroll();
      const d = goal - T;
      if (reduced.matches || Math.abs(d) < .0015) T = goal;
      else { const cap = VMAX * dt; T += Math.max(-cap, Math.min(cap, d * (1 - Math.exp(-dt * 11)))); }
      if (!reduced.matches) idleA += dt * 26 * idleW;                       /* at the start, the cube keeps turning by itself */
      draw();
      if (seen && (Math.abs(goal - T) > .0015 || (!reduced.matches && idleW > .02))) raf = requestAnimationFrame(tick); else last = 0;
    };
    const wake = () => { if (!root.isConnected) return stop(); if (!raf) raf = requestAnimationFrame(tick); };

    const measure = () => {
      const nav = document.querySelector('.top'); topOff = nav.offsetHeight; root.style.setProperty('--top', topOff + 'px');
      W = stageEl.clientWidth; H = stageEl.clientHeight;
      travel = Math.max(200, TOTAL * UNIT * innerHeight); root.style.height = (H + travel) + 'px';
      xL = Math.max(16, W / 2 - 600); reach = Math.hypot(W, H) / 2 * 1.04;
      brand.style.width = (small.matches ? W - 32 : Math.min(560, W * .5)) + 'px';
      brand.style.setProperty('--k', 1); hHero = brand.offsetHeight; brand.style.setProperty('--k', 0); hSmall = brand.offsetHeight;
      introH = intro.scrollHeight; heroY = Math.max(14, (H - (hHero + 14 + introH)) / 2);
      if (small.matches) {
        const room = H * .52 - 84; root.style.setProperty('--s', Math.max(18, Math.min(42, (room - 34) / 7.6)).toFixed(1) + 'px');
        intro.style.top = ''; heroX = 0; heroSc = 1.3; stepSc = 1.5;
      } else { root.style.removeProperty('--s'); heroX = W * .21; heroSc = 3; stepSc = Math.max(1.15, Math.min(1.75, W / 1500 * 1.9, H / 420)); }
      size = spin.offsetWidth;
      const sr = stageEl.getBoundingClientRect();
      artH = art.clientHeight;
      if (small.matches) { heroC = 0; heroHW = W / 2 - 12; regR = regL = { c: 0, hw: W / 2 - 12 }; }
      else {
        brand.style.setProperty('--k', 1);
        const rg = document.createRange(); rg.selectNodeContents(brand.querySelector('.slogan'));
        const textW = Math.max(brand.querySelector('h1').scrollWidth, rg.getBoundingClientRect().width, intro.offsetWidth);
        const left = xL + textW + 48; heroC = (left + W - 20) / 2 - W / 2; heroHW = Math.max(60, (W - 20 - left) / 2);
        const pr = panels[1].getBoundingClientRect(), pl = panels[2].getBoundingClientRect();
        const rEdge = pr.left - sr.left - 28, lEdge = pl.right - sr.left + 28;
        regR = { c: (20 + rEdge) / 2 - W / 2, hw: Math.max(60, (rEdge - 20) / 2) };
        regL = { c: (lEdge + W - 20) / 2 - W / 2, hw: Math.max(60, (W - 20 - lEdge) / 2) };
        brand.style.setProperty('--k', 0);
      }
    };
    const onResize = () => { if (!root.isConnected) return stop(); measure(); readScroll(); T = goal; draw(); };
    const io = new IntersectionObserver(([e]) => { if (!root.isConnected) return stop(); seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '200px 0px' });
    function stop() { removeEventListener('resize', onResize); removeEventListener('scroll', wake); io.disconnect(); cancelAnimationFrame(raf); raf = 0; }

    /* keyboard users: when a button in a hidden part gets focus, scroll to the part that shows it */
    panels.forEach((p, i) => p.addEventListener('focusin', () => {
      if (+p.style.opacity > .6) return;
      const t = i === STEPS ? FIN0 + FINLEN * .7 : i ? moves[i - 1].at + moves[i - 1].len + .05 : 0, top = root.getBoundingClientRect().top + scrollY - topOff + (t / TOTAL) * travel;
      scrollTo({ top, behavior: 'auto' });
    }));

    addEventListener('resize', onResize); addEventListener('scroll', wake, { passive: true });
    measure(); readScroll(); T = goal; draw(); io.observe(root); wake();
    requestAnimationFrame(() => { if (root.isConnected) onResize(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) onResize(); });
  };

  M.story = { html, init };
})();
