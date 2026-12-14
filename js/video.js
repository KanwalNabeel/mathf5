/* Full video lessons: a slow, chaptered lesson for every topic, and the player that shows it. */
(() => {
  const V = M.V;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = s => String(s).replace(/<span class="fr"><i>(.*?)<\/i><b>(.*?)<\/b><\/span>/g, ' $1 over $2 ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const sentences = t => String(t || '').split(/(?<=[.!?])\s+(?=[A-Z0-9“<])/).filter(Boolean);
  const answerOf = q => q.show || (typeof q.answer === 'number' ? M.num(q.answer) : q.answer);
  const card = (title, body) => `<div class="vcard"><h4>${title}</h4>${body}</div>`;
  const list = (items, newest) => `<ul class="vlist">${items.map((x, i) => `<li class="${i === newest ? 'new' : ''}">${x}</li>`).join('')}</ul>`;

  /* distinct questions, so the worked examples do not repeat */
  const pick = (t, n) => {
    const out = [], seen = new Set();
    for (let i = 0; i < 60 && out.length < n; i++) { const q = M.makeQuestion(t), key = q.prompt + (q.options || []).slice().sort().join(); if (!seen.has(key)) { seen.add(key); out.push(q); } }
    return out;
  };

  M.fullLesson = t => {
    const R = M.rich[t.id] || {}, sc = [];
    const add = (ch, say, html, extra) => sc.push({ ch, say, html, extra: extra || 0 });
    const why = sentences(R.why), qs = pick(t, 4), tryQ = qs.pop() || qs[0];

    add('Start', `Hello! In this lesson we are learning about ${plain(t.title)}. Take your time, and pause whenever you like.`, `<div class="vtitle">${esc(t.title)}</div>`);
    add('Start', 'By the end, you will know what it means, why it works, and how to answer questions about it by yourself.', card('What you will learn', list(['What it means', 'Why it works', 'How to solve questions', 'Mistakes to avoid'], -1)));
    if (R.life) add('Start', R.life, card('Where you meet this', `<div class="vicon">${R.icon || M.strands[t.s].icon}</div>`), 1500);
    if (R.words && R.words.length) add('Words', `First, some words you will hear: ${R.words.map(plain).join(', ')}.`, card('Words to know', list(R.words, -1)), 2500);

    const idea = sentences(t.learn);
    idea.forEach((s, i) => add('Big idea', s, card('The big idea', list(idea.slice(0, i + 1), i)), 1500));
    why.forEach((s, i) => add('Why it works', s, card('Why it works', list(why.slice(0, i + 1), i)), 2000));

    const drawn = R.scene ? R.scene() : [];
    drawn.forEach(s => add('See it', s.say, s.html, (s.extra || 0) + 1500));

    qs.forEach((q, n) => {
      const ch = `Example ${n + 1}`, pr = `<div class="vq">${q.prompt}</div>`;
      add(ch, `${n === 0 ? 'Now let’s solve a question together.' : n === 1 ? 'Here is another one. Watch for the same method.' : 'One more. This time, try to say each step before I do.'} Read the question carefully.`, `<div class="vq big-in">${q.prompt}</div>`, 3000);
      add(ch, `How do we start? ${q.hint}`, `${pr}<div class="vhint">💡 ${q.hint}</div>`, 1500);
      q.steps.forEach((s, k) => add(ch, `Step ${k + 1}. ${s}`, `${pr}<ol class="vsteps">${q.steps.slice(0, k + 1).map((x, j) => `<li class="${j === k ? 'new' : ''}">${x}</li>`).join('')}</ol>`, 2200));
      add(ch, `So the answer is ${answerOf(q)}.`, `${pr}<div class="bigline" style="--i:0">✅ ${answerOf(q)}</div>`, 1500);
    });

    if (R.mistake) {
      add('Watch out', `Many students slip here, so listen carefully. ${R.mistake}`, card('Watch out', `<p class="vbig">⚠️ ${R.mistake}</p>`), 2500);
      if (R.mistakeEx) add('Watch out', 'Look at this example and spot the difference.', card('Watch out', `<div class="vbig">${R.mistakeEx}</div>`), 3500);
    }
    if (tryQ) {
      const pr = `<div class="vq">${tryQ.prompt}</div>`;
      sc.push({ ch: 'Your turn', say: 'Your turn! The video will wait. Solve this on paper, then press play to check.', html: `<div class="vq big-in">${tryQ.prompt}</div>`, wait: true });
      tryQ.steps.forEach((s, k) => add('Your turn', `Check step ${k + 1}. ${s}`, `${pr}<ol class="vsteps">${tryQ.steps.slice(0, k + 1).map((x, j) => `<li class="${j === k ? 'new' : ''}">${x}</li>`).join('')}</ol>`, 2200));
      add('Your turn', `The answer is ${answerOf(tryQ)}. If you got it, well done. If not, watch the examples once more.`, `${pr}<div class="bigline" style="--i:0">✅ ${answerOf(tryQ)}</div>`, 1500);
    }
    const recap = R.recap && R.recap.length ? R.recap : [t.learn];
    recap.forEach((r, i) => add('Recap', `${i === 0 ? 'Let’s remember the main points. ' : ''}${r}`, card('Remember', list(recap.slice(0, i + 1), i)), 2000));
    add('Recap', 'That is the whole lesson. Next, try the questions yourself to make it stick.', `<div class="vtitle">🎉 Lesson complete</div>`);
    return sc;
  };

  /* ---------- read-aloud: pick the best English voice the device has, and speak in short pieces ---------- */
  const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let voice = null;
  const pickVoice = () => {
    if (!canSpeak) return;
    const all = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)); if (!all.length) return;
    const prefs = [/Google UK English Female/i, /Samantha/i, /Microsoft (Aria|Jenny|Sonia|Libby|Ryan)/i, /Serena|Karen|Daniel|Moira|Tessa/i, /Natural|Neural|Premium|Enhanced/i, /Google US English/i, /en[-_](GB|US|AU|IN)/i];
    for (const re of prefs) { const v = all.find(x => re.test(x.name) || re.test(x.lang)); if (v) { voice = v; return; } }
    voice = all[0];
  };
  if (canSpeak) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) { } }
  const clamp01 = v => Math.max(0, Math.min(1, v));

  M.player = (el, scenes) => {
    let i = 0, playing = true, timer = null, token = 0, blocked = false, started = false, seeking = false, layer = null, capH = 0;
    const stored = lsGet('mathly.voice');
    let narrate = canSpeak && stored !== '0', speed = +lsGet('mathly.speed') || 1;
    const N = scenes.length, chapters = [...new Set(scenes.map(s => s.ch))];
    const length = s => Math.max(6000, plain(s.say).length * 105 + (s.extra || 0)) / speed;
    const mins = () => Math.max(1, Math.round(scenes.reduce((a, s) => a + length(s), 0) / 60000));
    const firstOf = c => scenes.findIndex(s => s.ch === c);
    const ticks = chapters.slice(1).map(c => `<u style="left:${(firstOf(c) / N * 100).toFixed(2)}%"></u>`).join('');
    el.innerHTML = `<div class="vid"><div class="vid-screen"><div class="vid-tag"></div><div class="vid-stage"></div><div class="vid-cap" aria-live="polite"></div></div>
      <div class="vid-seek" role="slider" tabindex="0" aria-label="Video position. Use the arrow keys to move through the lesson." aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="1"><div class="track"><i></i>${ticks}</div><span class="thumb"></span><span class="tip" aria-hidden="true"></span></div>
      <div class="vid-bar"><button class="vb prev" aria-label="Previous step">⏮</button><button class="vb play" aria-label="Pause">⏸</button><button class="vb next" aria-label="Next step">⏭</button>${canSpeak ? `<button class="vb snd" aria-pressed="${!narrate}" title="Turn the voice off or on">${narrate ? '🔊 Mute' : '🔇 Unmute'}</button>` : ''}<span class="vid-n"></span>
      <label class="vspeed">Speed <select aria-label="Playback speed">${[[0.75, 'Slower'], [1, 'Normal'], [1.25, 'Faster'], [1.5, 'Fastest']].map(([v, n]) => `<option value="${v}" ${v === speed ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="vb redo" aria-label="Replay from the start">⟲</button>${document.fullscreenEnabled ? '<button class="vb full" aria-label="Full screen">⛶</button>' : ''}</div></div>
      <div class="vchapters">${chapters.map(c => `<button data-ch="${c}">${c}</button>`).join('')}</div>`;
    const $ = s => el.querySelector(s), stage = $('.vid-stage'), cap = $('.vid-cap'), bar = $('.track i'), play = $('.play'), seek = $('.vid-seek'), thumb = $('.thumb'), tip = $('.tip'), screen = $('.vid-screen');
    const hush = () => { try { if (canSpeak) speechSynthesis.cancel(); } catch (e) { } };
    const stop = () => { token++; clearTimeout(timer); timer = null; };
    const setPlaying = on => { playing = on; play.textContent = on ? '⏸' : '▶'; play.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
    const advance = () => { if (!el.isConnected) return hush(); if (i < N - 1) show(i + 1); else setPlaying(false); };

    /* speak a scene in short pieces (long ones get cut off by some browsers); `started` tells us if the device really spoke */
    const speak = (text, onStart, done) => {
      if (!canSpeak) return false;
      try {
        speechSynthesis.cancel(); if (speechSynthesis.paused) speechSynthesis.resume();
        const parts = sentences(M.plain(text)); if (!parts.length) return false;
        parts.forEach((part, k) => { const u = new SpeechSynthesisUtterance(part); u.rate = 0.84 * speed; u.pitch = 1; u.lang = voice ? voice.lang : 'en-GB'; if (voice) u.voice = voice;
          if (k === 0) u.onstart = onStart; if (k === parts.length - 1) { u.onend = done; u.onerror = e => { if (e && (e.error === 'canceled' || e.error === 'interrupted')) return; done(); }; }
          speechSynthesis.speak(u); });
        return true;
      } catch (e) { return false; }
    };
    const run = () => {
      stop(); const s = scenes[i], mine = token, d = length(s); started = false;
      const later = ms => { clearTimeout(timer); timer = setTimeout(() => { if (mine === token && playing) advance(); }, ms); };
      if (s.wait) { setPlaying(false); if (narrate) speak(s.say, () => { started = true; }, () => { }); return; }
      if (narrate && !blocked) {
        const t0 = performance.now();
        const ok = speak(s.say, () => { started = true; blocked = false; seek.classList.remove('mute'); }, () => {
          if (mine !== token || !playing) return;
          if (!started || performance.now() - t0 < 600) { blocked = true; seek.classList.add('mute'); later(Math.max(1500, d - (performance.now() - t0))); } /* the device could not speak: keep time by the clock */
          else later(1100 / speed);
        });
        if (ok) {
          later(d * 2.4);                                   /* safety net if the voice never finishes */
          setTimeout(() => { if (mine === token && playing && !started) { blocked = true; seek.classList.add('mute'); later(d); } }, 2200);  /* the browser did not let the voice start */
          return;
        }
      }
      later(d);
    };

    /* the picture: new scene fades in over the old one, in a fixed-size window, so nothing on the page moves */
    const baseZoom = () => (matchMedia('(min-width:900px)').matches ? 1.3 : 1);
    const fit = vz => {
      let z = baseZoom(); vz.style.zoom = z;
      const room = stage.clientHeight - 6; if (room <= 0) return;
      for (let k = 0; k < 2; k++) { const h = vz.getBoundingClientRect().height; if (h > room) { z = Math.max(0.36, z * room / h * 0.985); vz.style.zoom = z.toFixed(3); } }
    };
    const mount = (html, fast) => {
      const next = document.createElement('div'); next.className = 'vid-in' + (fast ? ' fast' : ''); next.innerHTML = `<div class="vz">${html || ''}</div>`;
      stage.appendChild(next); fit(next.firstChild);
      const prev = layer; layer = next;
      if (!prev) { next.classList.add('on'); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => { next.classList.add('on'); prev.classList.remove('on'); setTimeout(() => prev.remove(), 320); }));
      [...stage.children].slice(0, -3).forEach(x => x.remove());
    };
    const measureCaps = () => {
      if (!el.isConnected) return; const w = cap.clientWidth; if (!w) return;
      const probe = cap.cloneNode(false); probe.removeAttribute('aria-live'); probe.style.cssText = `position:absolute;visibility:hidden;left:0;right:0;height:auto;pointer-events:none`; screen.appendChild(probe);
      let m = 0; scenes.forEach(s => { probe.innerHTML = `<span class="capt">${s.say}</span>`; m = Math.max(m, probe.offsetHeight); }); probe.remove();
      capH = Math.min(m, Math.round(screen.clientHeight * (innerWidth < 600 ? 0.36 : 0.4))); cap.style.height = capH + 'px';
    };
    const place = k => { const f = (k + 0.5) / N; bar.style.width = ((k + 1) / N * 100) + '%'; thumb.style.left = `calc(14px + (100% - 28px) * ${f.toFixed(4)})`; seek.setAttribute('aria-valuenow', k + 1); seek.setAttribute('aria-valuetext', `${scenes[k].ch}, step ${k + 1} of ${N}`); };
    const show = (k, o = {}) => {
      const prevS = scenes[i], first = !layer; i = k; const s = scenes[k];
      if (first || s.html !== (prevS && prevS.html) || o.force) mount(s.html, !first && prevS && prevS.ch === s.ch);
      cap.innerHTML = `<span class="capt">${s.say}</span>`; $('.vid-tag').textContent = s.ch;
      $('.vid-n').textContent = `${k + 1} of ${N}, about ${mins()} min`; place(k);
      el.querySelectorAll('[data-ch]').forEach(b => b.classList.toggle('on', b.dataset.ch === s.ch));
      if (o.silent) { stop(); hush(); return; }
      if (playing) run(); else { stop(); hush(); }
    };
    const go = k => { setPlaying(true); show(Math.max(0, Math.min(N - 1, k))); };
    play.onclick = () => {
      if (playing) { setPlaying(false); stop(); hush(); return; }
      blocked = false; if (scenes[i].wait || i === N - 1) go(scenes[i].wait ? i + 1 : 0); else go(i);
    };
    stage.onclick = () => play.click(); cap.onclick = () => play.click();
    $('.prev').onclick = () => go(i - 1); $('.next').onclick = () => go(i + 1); $('.redo').onclick = () => go(0);
    el.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => go(firstOf(b.dataset.ch)));
    $('select').onchange = e => { speed = +e.target.value; lsSet('mathly.speed', speed); $('.vid-n').textContent = `${i + 1} of ${N}, about ${mins()} min`; if (playing) run(); };
    const snd = $('.snd');
    if (snd) snd.onclick = e => { narrate = !narrate; blocked = false; seek.classList.remove('mute'); lsSet('mathly.voice', narrate ? '1' : '0'); e.currentTarget.textContent = narrate ? '🔊 Mute' : '🔇 Unmute'; e.currentTarget.setAttribute('aria-pressed', !narrate); if (!narrate) hush(); if (playing) run(); };
    /* a first tap anywhere on the player gives the browser permission to speak */
    el.addEventListener('pointerdown', () => { if (blocked && narrate) { blocked = false; seek.classList.remove('mute'); if (playing) run(); } }, true);
    const full = $('.full'); if (full) full.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else $('.vid').requestFullscreen().catch(() => { }); };

    /* the video bar: click, drag or use the arrow keys to move to any step; the voice waits until you let go */
    const at = x => { const r = seek.getBoundingClientRect(), pad = 14; return Math.min(N - 1, Math.floor(clamp01((x - r.left - pad) / Math.max(1, r.width - 2 * pad)) * N)); };
    const showTip = k => { tip.textContent = `${scenes[k].ch} · ${k + 1}/${N}`; tip.style.left = `calc(14px + (100% - 28px) * ${((k + 0.5) / N).toFixed(4)})`; tip.classList.add('on'); };
    let wasPlaying = true;
    seek.addEventListener('pointerdown', e => { if (e.button > 0) return; seeking = true; wasPlaying = playing; try { seek.setPointerCapture(e.pointerId); } catch (x) { } const k = at(e.clientX); show(k, { silent: true }); showTip(k); e.preventDefault(); seek.focus({ preventScroll: true }); });
    seek.addEventListener('pointermove', e => { if (seeking) { const k = at(e.clientX); if (k !== i) show(k, { silent: true }); showTip(k); } else if (e.pointerType === 'mouse') showTip(at(e.clientX)); });
    seek.addEventListener('pointerleave', () => { if (!seeking) tip.classList.remove('on'); });
    const release = e => { if (!seeking) return; seeking = false; tip.classList.remove('on'); setPlaying(wasPlaying); show(i, { force: false }); };
    seek.addEventListener('pointerup', release); seek.addEventListener('pointercancel', release);
    seek.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key];
      if (d) { e.preventDefault(); show(Math.max(0, Math.min(N - 1, i + d))); }
      else if (e.key === 'Home') { e.preventDefault(); show(0); } else if (e.key === 'End') { e.preventDefault(); show(N - 1); }
    });

    window.addEventListener('hashchange', () => { stop(); hush(); }, { once: true });
    window.addEventListener('pagehide', hush);
    show(0); measureCaps();
    let ro = 0; try { ro = new ResizeObserver(() => { cancelAnimationFrame(ro.t); ro.t = requestAnimationFrame(() => { if (!el.isConnected) return; measureCaps(); if (layer) fit(layer.firstChild); }); }); ro.observe(screen); } catch (e) { }
    return { stop: () => { stop(); hush(); try { ro && ro.disconnect(); } catch (e) { } } };
  };
})();
