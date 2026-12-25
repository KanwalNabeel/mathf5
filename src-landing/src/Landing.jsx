import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';
import { PerformanceMonitor } from '@react-three/drei';
import Scene from './Scene.jsx';
import { opening, springButtons, glide } from './motion.js';

const CAPS = [
  { h: 'Slice it into layers', p: 'One big cube comes apart into three layers, with 9 small cubes in each.', s: '3 × 9 = 27', side: 'right' },
  { h: 'Now every piece', p: 'Count 3 along, 3 across and 3 up.', s: '3 × 3 × 3 = 27', side: 'left' },
  { h: 'Back into layers', p: 'Each layer has 3 × 3 = 9 cubes, and there are three of them.', s: '9 + 9 + 9 = 27', side: 'right' },
  { h: 'That is volume.', p: 'Length × width × height counts the cubes inside. Every topic starts with a picture like this, then gives you questions to keep trying.', s: '', side: 'right' },
];
const PALETTE = {
  dark: { c1: '#06152B', c2: '#0B3F7C', c3: '#2F6FC4', b: 1.0 },
  light: { c1: '#F2FAFE', c2: '#BFE0F4', c3: '#9CCBF0', b: 1.2 },
};
/* Why the background used to flash: every time the page re-rendered (the quality monitor, a resize), the gradient library built a
   new material and its waves started again from time zero, so the picture jumped back. Two fixes: the gradient lives in a memo,
   so it is not rebuilt by unrelated re-renders, and this clock keeps its own time and writes it to whichever material is current,
   so even a rebuild would carry on from the same moment. It also keeps real-time speed on a slow screen (it follows the recent
   average frame time), while a single long freeze only counts as a short step. */
function SteadyClock() {
  const scene = useThree(s => s.scene), mesh = useRef(null), avg = useRef(1 / 60), time = useRef(0);
  useFrame((_, dt) => {
    const d = Math.min(dt, .25); avg.current += (Math.min(d, .12) - avg.current) * .08;
    time.current += Math.min(d, Math.max(avg.current * 1.6, 1 / 45));
    if (!mesh.current || !mesh.current.parent) { mesh.current = null; scene.traverse(o => { if (!mesh.current && o.isMesh && o.material && o.material.userData && o.material.userData.uTime) mesh.current = o; }); }
    const u = mesh.current && mesh.current.material.userData.uTime; if (u) u.value = time.current;
  });
  return null;
}
const Gradient = React.memo(function Gradient({ pal, density }) {
  return (
    <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pixelDensity={density} fov={45} lazyLoad={false} powerPreference="low-power" pointerEvents="none">
      <ShaderGradient control="props" type="waterPlane" animate="off" uSpeed={0.14} uStrength={1.7} uDensity={1.2} uFrequency={5.5}
        color1={pal.c1} color2={pal.c2} color3={pal.c3} grain="off" lightType="3d" brightness={pal.b} reflection={0.1}
        cAzimuthAngle={180} cPolarAngle={90} cDistance={2.8} cameraZoom={9.1} positionX={0} positionY={0} positionZ={0}
        rotationX={50} rotationY={0} rotationZ={-60} enableTransition={false} />
      <SteadyClock />
    </ShaderGradientCanvas>
  );
});
const letters = t => [...t].map((c, i) => <span className="lt" key={i} style={{ '--i': i }} aria-hidden="true">{c}</span>);

export default function Landing({ opts, api }) {
  const root = useRef(), [mode, setMode] = useState(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [gl, setGl] = useState(true);
  /* Big screens have many more pixels to draw. Each 3D layer gets a pixel budget (a laptop window stays at full sharpness),
     and if the screen is still slow the quality steps down by itself, then the moving background is switched to a still one. */
  const budget = () => { const a = Math.max(1, innerWidth * innerHeight); return { cube: Math.min(1.6, Math.max(.5, Math.sqrt(3.8e6 / a))), grad: Math.min(1, Math.max(.4, Math.sqrt(2.2e6 / a))) }; };
  const [cap, setCap] = useState(budget), [q, setQ] = useState(1), [lite, setLite] = useState(false);
  useEffect(() => { let t = 0; const on = () => { clearTimeout(t); t = setTimeout(() => setCap(budget()), 200); }; addEventListener('resize', on); return () => { removeEventListener('resize', on); clearTimeout(t); }; }, []);

  useEffect(() => {
    const el = root.current; let last = '';
    const measure = () => {
      /* offsets, not getBoundingClientRect: the buttons or captions may be mid-move with a transform on them */
      const a = el.querySelector('.lpanel.acts'), tx = el.querySelector('.ltext'); if (!a || !tx) return;
      if (el.dataset.bg !== '1') { const r = a.offsetTop + a.offsetHeight; if (r > 0 && r < el.clientHeight * .85) api.reserve = r; }
      api.caps = [...el.querySelectorAll('.lpanel.cap')].map(c => tx.offsetTop + c.offsetTop + c.offsetHeight);   /* where each caption ends, from the top of the panel */
    };
    measure(); const mro = new ResizeObserver(measure); mro.observe(el); mro.observe(el.querySelector('.lstack'));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    api.measure = measure;
    api.go = () => { if (el.dataset.go === '1') return; opening(el); };
    const off = springButtons(el);
    const safety = setTimeout(() => { api.ready = true; api.go(); }, 4000);
    api.ui = (s, w) => {
      const key = `${s.cap}|${s.back > .5 ? 1 : 0}`;
      if (key !== last) {
        const bg = s.back > .5 ? '1' : '0', moves = last !== '' && el.dataset.bg !== bg, acts = el.querySelector('.lpanel.acts'), first = moves && acts ? acts.getBoundingClientRect() : null;
        last = key; el.dataset.cap = s.cap; el.dataset.bg = bg; if (bg === '0') requestAnimationFrame(measure);
        if (first) glide(acts, first);
      }
      
    };
    const io = new IntersectionObserver(([e]) => { api.visible = e.isIntersecting; }, { threshold: 0 }); io.observe(el);
    const mo = new MutationObserver(() => setMode(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) { setGl(false); api.ready = true; api.go(); } } catch (e) { setGl(false); api.ready = true; api.go(); }
    return () => { mro.disconnect(); off(); io.disconnect(); mo.disconnect(); clearTimeout(safety); };
  }, [api]);

  const pal = PALETTE[mode];
  return (
    <div className="land" ref={root} data-cap="0" data-bg="0" data-go="0" data-mode={mode}>
      {gl && <div className="land-bg" aria-hidden="true">
        <Gradient pal={pal} density={cap.grad} />
      </div>}
      {gl && <div className="land-cubes" aria-hidden="true">
        <Canvas dpr={[.35, Math.max(.4, cap.cube * q)]} camera={{ fov: 32, position: [0, 0, 12] }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} frameloop="always" style={{ background: 'transparent' }}>
          <PerformanceMonitor onDecline={() => setQ(v => Math.max(.45, +(v - .2).toFixed(2)))} onIncline={() => setQ(v => Math.min(1, +(v + .1).toFixed(2)))} onFallback={() => setLite(true)} flipflops={8} />
          <Scene api={api} />
        </Canvas>
      </div>}
      <div className="land-ui">
        <div className="hbrand">
          <h1><span className="sr">{opts.title}</span>{letters(opts.title)}</h1>
          <p className="slogan">{opts.slogan}</p>
        </div>
        <div className="lstack">
        <div className="ltext">
          <section className="lpanel lead" aria-label="Welcome"><p className="lead-t">{opts.lead}</p></section>
          {CAPS.map((c, i) => (
            <section key={i} className={`lpanel cap ${c.side}`} data-i={i + 1}>
              <h2>{c.h}</h2><p>{c.p}</p>{c.s && <p className="sum">{c.s}</p>}
            </section>
          ))}
        </div>
        <div className="lpanel acts" role="group" aria-label="Where to start"><div className="row" dangerouslySetInnerHTML={{ __html: opts.buttons }} /></div>
        </div>
      </div>
    </div>
  );
}
