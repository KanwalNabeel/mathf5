/* The landing loop as a pure function of time, so it can be tested and frozen at any moment.
   Intro: the cube lands. Then it repeats: spin once, rest, open into 27 cubes, turn, close, hop to the background,
   play the story there (layers, 27 pieces, layers, whole, "That is volume."), hop back to the front. */
export const clamp = v => Math.max(0, Math.min(1, v));
export const smooth = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const mix = (a, b, t) => a + (b - a) * t;
export const INTRO = 2.4;
export const WHOLE = [1, 1], LAYERS = [1, 1.7], APART = [1.65, 1.7];

/* name, seconds, degrees turned in that part */
const SEGS = [
  ['spin', 3.2, 360], ['hold', 1.0, 36], ['open', 1.5, 70], ['turn', 2.0, 150], ['close', 1.4, 60],
  ['toBack', 1.3, 40],
  ['b0', 1.2, 14],
  ['m1', 1.2, 14], ['h1', 2.2, 26],
  ['m2', 1.2, 14], ['h2', 2.2, 26],
  ['m3', 1.2, 14], ['h3', 2.2, 26],
  ['m4', 1.2, 14], ['h4', 3.2, 40],
  ['toFront', 1.3, 0],
];
let sum = 0; SEGS.forEach(s => { sum += s[2]; });
SEGS[SEGS.length - 1][2] = ((90 - (sum % 90)) % 90) + 90;      /* the loop ends a whole quarter turn on, so it joins up with itself */
export const SEG = []; let LOOP = 0, DEG = 0;
SEGS.forEach(([n, d, deg]) => { SEG.push({ n, d, deg, t0: LOOP, a0: DEG }); LOOP += d; DEG += deg; });
export const LOOP_LEN = LOOP;

const CAP = { m1: 1, h1: 1, m2: 2, h2: 2, m3: 3, h3: 3, m4: 4, h4: 4 };
const lerp2 = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
/* from whole to fully apart: first the layers slide apart, then the pieces spread */
const opening = u => [mix(1, 1.65, smooth(clamp((u - .35) / .65))), mix(1, 1.7, smooth(clamp(u / .55)))];

export const at = (time) => {
  const out = { gap: WHOLE, spin: 0, back: 0, hop: 0, cap: 0, drop: 1, name: 'intro', u: 0 };
  /* the first arrival: drops in from above and settles */
  if (time < INTRO) {
    const u = clamp(time / INTRO); out.drop = u; out.name = 'land'; out.spin = -40 + 40 * (1 - Math.pow(1 - u, 3)); return out;
  }
  const t = (time - INTRO) % LOOP, ld = Math.floor((time - INTRO) / LOOP);
  const s = SEG.find(g => t < g.t0 + g.d) || SEG[SEG.length - 1];
  const u = clamp((t - s.t0) / s.d), e = smooth(u);
  out.name = s.n; out.u = u; out.cap = CAP[s.n] || 0;
  /* turning: the big spin is eased; the others just carry on at a steady pace */
  out.spin = s.a0 + s.deg * (s.n === 'spin' || s.n === 'toFront' ? e : u);
  switch (s.n) {
    case 'open': out.gap = opening(u); break;
    case 'turn': out.gap = APART; break;
    case 'close': out.gap = opening(1 - u); break;
    case 'toBack': out.back = e; out.hop = Math.sin(Math.PI * u); break;
    case 'm1': out.back = 1; out.gap = lerp2(WHOLE, LAYERS, e); break;
    case 'h1': out.back = 1; out.gap = LAYERS; break;
    case 'm2': out.back = 1; out.gap = lerp2(LAYERS, APART, e); break;
    case 'h2': out.back = 1; out.gap = APART; break;
    case 'm3': out.back = 1; out.gap = lerp2(APART, LAYERS, e); break;
    case 'h3': out.back = 1; out.gap = LAYERS; break;
    case 'm4': out.back = 1; out.gap = lerp2(LAYERS, WHOLE, e); break;
    case 'b0': case 'h4': out.back = 1; break;
    case 'toFront': out.back = 1 - e; out.hop = Math.sin(Math.PI * u); break;
    default: break;
  }
  out.spin += ld * 0;     /* the loop joins up, so the count of loops does not matter */
  return out;
};
export const words = gap => (gap[1] < 1.12 ? 'One big cube' : gap[0] > 1.32 ? '27 small cubes' : '3 layers of 9 cubes');
