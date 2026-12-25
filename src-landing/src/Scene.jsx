import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { at, mix, smooth, words } from './timeline.js';

/* the same cubes as the original page: bottom blue, middle pink, top light blue; every face a rounded tile with a soft white edge,
   the sides a little darker and the top a little lighter */
const LAYER = ['#3F82D1', '#FD6E88', '#DBF2FC'];
const FACE = [{ k: .08 }, { k: .2 }, { w: .25 }, { k: .35 }, { k: .16 }, { k: .24 }];        /* +x, -x, +y, -y, +z, -z: black or white laid over the colour */
const tile = (hex, f) => {
  const n = 128, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d');
  const rr = (i, r) => { x.beginPath(); x.roundRect(i, i, n - 2 * i, n - 2 * i, r); };
  rr(0, 9); x.fillStyle = hex; x.fill();
  if (f.k) { x.fillStyle = `rgba(0,0,0,${f.k})`; x.fill(); } if (f.w) { x.fillStyle = `rgba(255,255,255,${f.w})`; x.fill(); }
  rr(2.5, 8); x.lineWidth = 5; x.strokeStyle = 'rgba(255,255,255,.62)'; x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const P = 1.04, SIZE = .94;
const bounce = u => { const x = 1 - u; return 1 - x * x * Math.abs(Math.cos(u * 7.2)); };

export default function Scene({ api }) {
  const { viewport, size, gl } = useThree();
  const group = useRef(), meshes = useRef([]);
  const mats = useMemo(() => LAYER.map(c => FACE.map(f => new THREE.MeshBasicMaterial({ map: tile(c, f), transparent: true }))), []);
  const edge = useMemo(() => ({ geo: new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), mat: new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .5 }) }), []);
  const cells = useMemo(() => { const a = []; for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (let x = -1; x <= 1; x++) a.push([x, y, z]); return a; }, []);

  /* upload every face texture now, in the first frame, instead of the moment each face first turns into view (those uploads were the freezes at 2 and 5 seconds) */
  useEffect(() => { mats.forEach(set => set.forEach(m => { if (m.map) gl.initTexture(m.map); })); }, [gl, mats]);

  let frame = 0;
  useFrame((_, dt) => {
    if (!api.ready && ++api.fc >= 8 && dt < .05) { api.ready = true; api.go && api.go(); }      /* the opening starts only once the scene is drawing smoothly, so the first seconds are never lost to loading */
    const time = api.tick(dt), s = at(time); api.state = s;
    api.ui(s, words(s.gap));
    const desk = size.width >= 600, mid = size.width < 900, vh = viewport.height, vwFull = viewport.width;
    /* on screens wider than 1800 px the cube is placed against a 1800 px wide area in the middle, not against the whole screen (laptop windows are unaffected) */
    const vw = vwFull * Math.min(1, 1800 / size.width);
    /* wide screens: cube right of the words. Narrow panes and phones: cube big, on the right, below the words */
    /* phones, cube in the background: it fills the space between the caption that is showing and the buttons at the bottom */
    let bgP = Math.min(vw * .66, vh * .30), byP = -vh * .3;
    if (!desk && api.caps && api.caps.length) {
      const target = api.caps[Math.max(0, Math.min(3, s.cap - 1))];
      api.cb = api.cb === undefined ? target : api.cb + (target - api.cb) * (1 - Math.exp(-Math.min(dt, .1) * 3));
      const k = vh / size.height, room = Math.max(120, size.height - api.cb - 14 - 86);
      bgP = Math.min(vw * .80, room * k * .95); byP = vh * .5 - (api.cb + 14 + room / 2) * k;
    }
    const fit0 = desk ? Math.min(vw * (mid ? .5 : .47), vh * .68) : Math.min(vw * .80, vh * .44), bgR = desk ? Math.min(vw * (mid ? .46 : .56), vh * .86) : bgP, bgL = desk ? Math.min(vw * (mid ? .38 : .42), vh * .60) : bgR;
    /* phones: the cube takes the space under the words and buttons, whatever their height */
    let pFit = fit0, pY = -vh * .23;
    if (!desk && api.reserve > 0) {
      const k = vh / size.height, room = Math.max(110, size.height - api.reserve - 76);
      pFit = Math.min(vw * .78, room * k * .86); pY = vh * .5 - (api.reserve + 54 + room / 2) * k;
    }
    const back = s.back, [sd, up] = s.gap, spread = Math.max(desk ? 0 : 1, 1 + ((sd + up) / 2 - 1) * .8), sf = api.bx === undefined ? 0 : Math.max(0, Math.min(1, -api.bx / (desk ? vw * (mid ? .23 : .21) : vw * .06))), bgFit = mix(bgR, bgL, sf), base = mix(pFit, bgFit, back) / 4.6 / spread;
    const fx = desk ? vw * (mid ? .245 : .225) : vw * (mid ? .15 : .03), fy = desk ? (mid ? vh * .1 : -vh * .02) : pY, by = desk ? mix(0, -vh * .24, sf) : byP;
    const push = desk ? 76 * (vh / size.height) * (1 - back) : 0;       /* the cube and the words under the slogan sit about 2 cm lower */
    const land = s.name === 'land' ? 1 - bounce(s.drop) : 0, slide = s.name === 'land' ? Math.pow(1 - Math.min(1, s.drop), 2) : 0;
    const g = group.current; if (!g) return;
    /* in the background the cube takes the side opposite the words, as in the old film: words right, cube left, then the other way round */
    const want = [-1, -1, 1, -1, -1][s.cap] * (desk ? vw * (mid ? .23 : .21) : vw * .06);
    api.bx = api.bx === undefined ? want : api.bx + (want - api.bx) * (1 - Math.exp(-Math.min(dt, .1) * 3.2));
    const drift = Math.sin(time * .55) * vh * .014 * back;
    g.position.set(mix(fx, api.bx, back) + slide * vwFull * .75, mix(fy, by, back) - push + drift + s.hop * vh * (desk ? .12 : .05) + land * vh * .06, -back * 2.2);
    const squash = 1 + s.hop * .05 - 0;
    g.scale.setScalar(base * squash);
    g.rotation.set(.5, THREE.MathUtils.degToRad(s.spin + slide * 220), 0);
    for (let i = 0; i < 27; i++) { const [x, y, z] = cells[i], m = meshes.current[i]; if (m) m.position.set(x * sd * P, y * up * P, z * sd * P); }
    const o = mix(1, .62, back) * (s.name === 'land' ? Math.min(1, s.drop * 3) : 1);
    mats.forEach(set => set.forEach(mm => { mm.opacity = o; }));
  });

  return (
    <group ref={group}>
      {cells.map(([x, y, z], i) => (
        <mesh key={i} ref={el => { meshes.current[i] = el; }} material={mats[y + 1]} scale={SIZE}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
    </group>
  );
}
