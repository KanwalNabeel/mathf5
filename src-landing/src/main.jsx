import React from 'react';
import { createRoot } from 'react-dom/client';
import Landing from './Landing.jsx';
import { INTRO } from './timeline.js';

/* mountLanding(element, { title, slogan, lead, buttons, cta }) -> { destroy, setTime, play, pause } */
export function mountLanding(el, opts) {
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const api = {
    t: reduced ? INTRO : 0, playing: !reduced, ready: reduced, fc: 0, visible: true, frozen: null, state: null, ui() { }, sync() { },
    tick(dt) { if (this.frozen != null) return this.frozen; if (this.ready && this.playing && this.visible && !document.hidden) this.t += Math.min(dt, .5); return this.t; },
  };
  const root = createRoot(el);
  root.render(<Landing opts={opts} api={api} />);
  const inst = {
    api,
    destroy() { root.unmount(); },
    setTime(v) { api.frozen = v; },
    play() { api.playing = true; api.frozen = null; api.sync(); },
    pause() { api.playing = false; api.sync(); },
  };
  window.MathfLanding.last = inst;
  return inst;
}
window.MathfLanding = { mount: mountLanding };
