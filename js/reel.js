/* The grade reel on the home page. It drifts left to right by itself.
   It stops while a mouse is over it, a finger is on it, or something inside has focus,
   and the visitor can then move it sideways by dragging, swiping, a sideways trackpad
   scroll, or the arrow keys. */
(() => {
  M.reelInit = (root) => {
    const win = root.querySelector('.rwin'), track = root.querySelector('.rtrack');
    const sets = track.querySelectorAll('.rset');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STEP = 270;                       /* one card plus its gap */

    /* Reduced motion: no drifting. The window scrolls natively and the arrows scroll it. */
    if (still) {
      return;
    }

    let pos = 0, setW = 0, vel = 0, last = 0;
    let manual = false, hover = false, held = false, drag = null, focus = false, timer = 0, glide = null;
    const measure = () => { setW = sets[0].getBoundingClientRect().width; };
    const wrap = () => { if (setW) pos = ((pos % setW) + setW) % setW; };
    const apply = () => { track.style.transform = `translate3d(${-pos}px,0,0)`; };
    const running = () => !manual && !hover && !held && !drag && !focus && !glide;
    measure(); pos = setW; wrap(); apply();      /* start so that the first grade is in view */
    new ResizeObserver(measure).observe(sets[0]);

    const frame = (t) => {
      if (!root.isConnected) return;             /* the page changed: stop */
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      if (glide) {
        const k = Math.min(1, (t - glide.t0) / 420), e = 1 - Math.pow(1 - k, 3);
        pos = glide.from + (glide.to - glide.from) * e; if (k >= 1) glide = null;
      } else if (!drag && Math.abs(vel) > 8) {   /* coast after a flick */
        pos += vel * dt; vel *= Math.pow(0.04, dt);
      } else if (running()) {
        vel = 0; pos -= (setW / 70) * dt;        /* grades travel to the right: a full loop takes 70 seconds */
      }
      wrap(); apply(); requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    const resumeSoon = () => { clearTimeout(timer); timer = setTimeout(() => { held = false; }, 2500); };
    const goBy = (d) => { vel = 0; glide = { from: pos, to: pos + d, t0: performance.now() }; };

    root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hover = false; });
    /* Keyboard focus on a card pauses the reel. Clicking a button does not leave it stuck. */
    root.addEventListener('focusin', e => { focus = !!e.target.closest('.rcard') && e.target.matches(':focus-visible'); });
    root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) focus = false; });
    /* Tabbing to a card brings it into view. */
    win.addEventListener('focusin', e => {
      const card = e.target.closest('.rcard'); if (!card || !sets[0].contains(card)) return;
      const x = card.closest('li').offsetLeft, w = card.offsetWidth, vw = win.clientWidth;
      const seen = (a) => { const p = ((a - pos) % setW + setW) % setW; return p >= 0 && p + w <= vw; };
      if (!seen(x)) { let d = ((x - 16 - pos) % setW + setW) % setW; if (d > setW / 2) d -= setW; vel = 0; glide = { from: pos, to: pos + d, t0: performance.now() }; }
    });

    /* Drag with a mouse, pen or finger. A short touch is still a tap on the card. */
    win.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      drag = { x: e.clientX, p: pos, moved: false, id: e.pointerId, lx: e.clientX, lt: performance.now() };
      vel = 0; glide = null;
      if (e.pointerType !== 'mouse') { held = true; clearTimeout(timer); }
    });
    win.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; try { win.setPointerCapture(e.pointerId); } catch (_) { } win.classList.add('grabbing'); }
      if (!drag.moved) return;
      const now = performance.now(), dt = Math.max(1, now - drag.lt);
      vel = -((e.clientX - drag.lx) / dt) * 1000 * 0.8; drag.lx = e.clientX; drag.lt = now;
      pos = drag.p - dx;
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const moved = drag.moved; drag = null; win.classList.remove('grabbing');
      if (e.type === 'pointercancel') vel = 0;
      if (moved) { const stop = ev => { ev.preventDefault(); ev.stopPropagation(); }; win.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => win.removeEventListener('click', stop, true), 0); }
      if (e.pointerType !== 'mouse') resumeSoon();
    };
    win.addEventListener('pointerup', end); win.addEventListener('pointercancel', end);
    win.addEventListener('dragstart', e => e.preventDefault());

    /* A sideways trackpad or mouse-wheel scroll moves it too; up and down still scroll the page. */
    win.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); vel = 0; glide = null; pos += e.deltaX;
    }, { passive: false });

    /* Arrow keys while a card has focus. */
    win.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goBy(-STEP); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goBy(STEP); }
    });

  };
})();
