import { animate, stagger, hover, press } from 'motion';

const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const EASE = [0.2, 0.9, 0.25, 1];

// The opening: the name and slogan slide in from the left, then the welcome text and buttons.
// The cube arrives from the right on its own clock in Scene.jsx, so both start in the same frame.
export function opening(el) {
  if (reduced()) { el.dataset.go = '1'; return; }
  const letters = [...el.querySelectorAll('.hbrand h1 .lt')];
  const slogan = el.querySelector('.hbrand .slogan');
  const lead = el.querySelector('.lpanel.lead'), acts = el.querySelector('.lpanel.acts');
  const all = [...letters, slogan, lead, acts].filter(Boolean);
  all.forEach(n => { n.style.opacity = '0'; });   // hold them hidden until Motion takes over
  el.dataset.go = '1';
  const done = [
    animate(letters, { opacity: [0, 1], x: [-120, 0], rotate: [-8, 0] }, { duration: 0.85, ease: EASE, delay: stagger(0.06, { startDelay: 0.05 }) }),
    slogan && animate(slogan, { opacity: [0, 1], x: [-90, 0] }, { duration: 0.8, ease: EASE, delay: 0.45 }),
    lead && animate(lead, { opacity: [0, 1], x: [-60, 0] }, { duration: 0.8, ease: EASE, delay: 1.1 }),
    acts && animate(acts, { opacity: [0, 1], x: [-60, 0] }, { duration: 0.8, ease: EASE, delay: 1.25 }),
  ].filter(Boolean);
  // hand the elements back to the stylesheet once they have landed (the captions fade them later)
  // Motion writes its final values just after the promise resolves, so wait a beat before clearing them
  const release = () => all.forEach(n => { n.style.opacity = ''; n.style.transform = ''; });
  Promise.all(done.map(a => a.finished || a)).then(() => setTimeout(release, 120));
  setTimeout(release, 4200);   // safety net: the longest animation ends at about 1.9 s
}

// Spring hover and press on the landing buttons.
export function springButtons(el) {
  if (reduced()) return () => {};
  const spring = { type: 'spring', stiffness: 420, damping: 24 };
  const stops = [
    hover(el.querySelectorAll('.lpanel .btn'), b => { animate(b, { scale: 1.05, y: -2 }, spring); return () => animate(b, { scale: 1, y: 0 }, spring); }),
    press(el.querySelectorAll('.lpanel .btn'), b => { animate(b, { scale: 0.96 }, spring); return () => animate(b, { scale: 1.05 }, spring); }),
  ];
  return () => stops.forEach(f => f && f());
}

// The two buttons stay on screen all the time. In the opening they sit under the welcome text; while the
// cube plays in the background they glide up to the top-right corner (Landing.jsx flips data-bg, then calls this).
export function glide(acts, first) {
  if (reduced()) return;
  const last = acts.getBoundingClientRect(), dx = first.left - last.left, dy = first.top - last.top;
  if (Math.abs(dx) + Math.abs(dy) < 2) return;
  animate(acts, { x: [dx, 0], y: [dy, 0] }, { duration: 0.8, ease: EASE })
    .finished.then(() => setTimeout(() => { acts.style.transform = ''; }, 120));
}
