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

  M.player = (el, scenes) => {
    let i = 0, playing = true, timer = null, token = 0;
    let narrate = lsGet('mathly.voice') === '1', speed = +lsGet('mathly.speed') || 1;
    const chapters = [...new Set(scenes.map(s => s.ch))];
    const length = s => Math.max(6000, plain(s.say).length * 105 + (s.extra || 0)) / speed;
    const mins = () => Math.max(1, Math.round(scenes.reduce((a, s) => a + length(s), 0) / 60000));
    el.innerHTML = `<div class="vid"><div class="vid-screen"><div class="vid-tag"></div><div class="vid-stage"></div><div class="vid-cap" aria-live="polite"></div></div>
      <div class="track" aria-hidden="true"><i></i></div>
      <div class="vid-bar"><button class="vb prev" aria-label="Previous step">⏮</button><button class="vb play" aria-label="Pause">⏸</button><button class="vb next" aria-label="Next step">⏭</button><span class="vid-n"></span>
      <label class="vspeed">Speed <select aria-label="Playback speed">${[[0.75, 'Slower'], [1, 'Normal'], [1.25, 'Faster'], [1.5, 'Fastest']].map(([v, n]) => `<option value="${v}" ${v === speed ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="vb snd" aria-label="Read aloud" aria-pressed="${narrate}">${narrate ? '🔊' : '🔇'}</button><button class="vb redo" aria-label="Replay from the start">⟲</button>${document.fullscreenEnabled ? '<button class="vb full" aria-label="Full screen">⛶</button>' : ''}</div></div>
      <div class="vchapters">${chapters.map(c => `<button data-ch="${c}">${c}</button>`).join('')}</div>`;
    const $ = s => el.querySelector(s), stage = $('.vid-stage'), cap = $('.vid-cap'), bar = $('.track i'), play = $('.play');
    const hush = () => { try { speechSynthesis.cancel(); } catch (e) { } };
    const stop = () => { token++; clearTimeout(timer); timer = null; };
    const setPlaying = on => { playing = on; play.textContent = on ? '⏸' : '▶'; play.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
    const advance = () => { if (!el.isConnected) return hush(); if (i < scenes.length - 1) show(i + 1); else setPlaying(false); };
    /* with read-aloud on, wait for the voice to finish; the timer is the fallback */
    const run = () => {
      stop(); const s = scenes[i], mine = token, d = length(s);
      if (s.wait) { setPlaying(false); if (narrate) speak(s.say); return; }
      const later = ms => { clearTimeout(timer); timer = setTimeout(() => { if (mine === token && playing) advance(); }, ms); };
      if (narrate && speak(s.say, () => { if (mine === token && playing) later(1800 / speed); })) later(d * 2.2); else later(d);
    };
    const speak = (text, done) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(M.plain(text)); u.rate = 0.8 * speed; if (done) u.onend = done; speechSynthesis.speak(u); return true; } catch (e) { return false; } };
    const show = k => {
      i = k; const s = scenes[k];
      stage.innerHTML = `<div class="vid-in">${s.html || ''}</div>`; cap.innerHTML = s.say; $('.vid-tag').textContent = s.ch;
      $('.vid-n').textContent = `${k + 1} of ${scenes.length}, about ${mins()} min`; bar.style.width = ((k + 1) / scenes.length * 100) + '%';
      el.querySelectorAll('[data-ch]').forEach(b => b.classList.toggle('on', b.dataset.ch === s.ch));
      if (playing) run(); else { stop(); hush(); }
    };
    const go = k => { setPlaying(true); show(Math.max(0, Math.min(scenes.length - 1, k))); };
    play.onclick = () => {
      if (playing) { setPlaying(false); stop(); hush(); return; }
      if (scenes[i].wait || i === scenes.length - 1) go(scenes[i].wait ? i + 1 : 0); else go(i);
    };
    stage.onclick = () => play.click();
    $('.prev').onclick = () => go(i - 1); $('.next').onclick = () => go(i + 1); $('.redo').onclick = () => go(0);
    el.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => go(scenes.findIndex(s => s.ch === b.dataset.ch)));
    $('select').onchange = e => { speed = +e.target.value; lsSet('mathly.speed', speed); show(i); };
    $('.snd').onclick = e => { narrate = !narrate; lsSet('mathly.voice', narrate ? '1' : '0'); e.currentTarget.textContent = narrate ? '🔊' : '🔇'; e.currentTarget.setAttribute('aria-pressed', narrate); if (!narrate) hush(); if (playing) run(); };
    const full = $('.full'); if (full) full.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else $('.vid').requestFullscreen().catch(() => { }); };
    window.addEventListener('hashchange', () => { stop(); hush(); }, { once: true });
    show(0);
    return { stop: () => { stop(); hush(); } };
  };
})();
