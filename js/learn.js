/* Rich lesson flow: Why it matters -> Watch (animated explainer) -> Explore -> Try it -> Watch out -> Recap. */
M.rich = M.rich || {};
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };

  /* text for speech */
  const plain = h => String(h).replace(/<sup>(\d+)<\/sup>/g, ' to the power $1 ').replace(/<span class="fr"><i>(.*?)<\/i><b>(.*?)<\/b><\/span>/g, ' $1 over $2 ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, ' less than ').replace(/&gt;/g, ' greater than ').replace(/&amp;/g, ' and ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/=/g, ' equals ').replace(/\+/g, ' plus ').replace(/√/g, ' square root of ').replace(/°/g, ' degrees ').replace(/π/g, ' pi ').replace(/\s+/g, ' ').trim();
  M.plain = plain;
  const speak = txt => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(txt)); u.rate = .92; u.pitch = 1.05; speechSynthesis.speak(u); } catch (e) { } };
  const hush = () => { try { speechSynthesis.cancel(); } catch (e) { } };

  /* ---------- the mini-video player ---------- */
  /* ---------- scene building blocks ---------- */
  const V = M.V = {};
  V.items = (n, e = '🍎', o = {}) => `<div class="grp">${Array.from({ length: n }, (_, k) => `<span class="itm ${o.gone && k >= n - o.gone ? 'gone' : ''}" style="--i:${(o.from || 0) + k * (o.gap || 1)}">${e}${o.nums ? `<small style="--i:${(o.from || 0) + k * (o.gap || 1) + 1}">${k + 1}</small>` : ''}</span>`).join('')}</div>`;
  V.big = (txt, d = 0) => `<div class="bigline" style="--i:${d}">${txt}</div>`;
  V.eq = (parts, d = 0) => `<div class="eqline">${parts.map((p, k) => `<span class="eqp" style="--i:${d + k * 1.2}">${p}</span>`).join('')}</div>`;
  V.line = (min, max, o = {}) => {
    const W = 560, x = v => 20 + (v - min) / (max - min) * (W - 40); let s = `<line x1="14" y1="70" x2="${W - 14}" y2="70" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    for (let v = min; v <= max; v++) s += `<line x1="${x(v)}" y1="62" x2="${x(v)}" y2="78" stroke="currentColor" stroke-width="2"/><text x="${x(v)}" y="98" text-anchor="middle" font-size="${max - min > 14 ? 11 : 14}" fill="currentColor">${v}</text>`;
    (o.jumps || []).forEach(([a, b], k) => { const mid = (x(a) + x(b)) / 2; s += `<path class="arc" style="--i:${k * 1.4 + 0.5}" d="M${x(a)} 60 Q${mid} ${o.up ? 10 : 20} ${x(b)} 60" fill="none" stroke="${o.color || 'var(--accent)'}" stroke-width="3.5" stroke-linecap="round" marker-end="url(#ah)"/>`; });
    (o.dots || []).forEach(([v, c], k) => { s += `<circle class="dotp" style="--i:${(o.jumps ? o.jumps.length * 1.4 : 0) + k}" cx="${x(v)}" cy="70" r="10" fill="${c || 'var(--accent)'}"/>`; });
    return `<svg viewBox="0 0 ${W} 120" class="vsvg"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${o.color || 'var(--accent)'}"/></marker></defs>${s}</svg>`;
  };
  V.frame = (a, total = 10, ca = '#6C4CF1', cb = '#E0457B') => `<svg viewBox="0 0 300 130" class="vsvg">${Array.from({ length: total }, (_, k) => { const x = 20 + (k % 5) * 52, y = 10 + Math.floor(k / 5) * 56; return `<rect x="${x}" y="${y}" width="46" height="46" rx="8" fill="var(--card)" stroke="currentColor" stroke-width="2"/><circle class="dotp" style="--i:${k * .35}" cx="${x + 23}" cy="${y + 23}" r="16" fill="${k < a ? ca : cb}"/>`; }).join('')}</svg>`;
  V.shape = (pts, name, o = {}) => {
    const n = pts.length; let s = '';
    pts.forEach((p, k) => { const q = pts[(k + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - 100, dy = my - 80, len = Math.hypot(dx, dy) || 1; s += `<line class="edge" style="--i:${k * 1.1}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" pathLength="1"/><text class="enter" style="--i:${k * 1.1 + .7}" x="${mx + dx / len * 18}" y="${my + dy / len * 18 + 5}" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${k + 1}</text>`; });
    return `<svg viewBox="0 0 200 170" class="vsvg shape"><polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="var(--accent-soft)" opacity=".7"/>${s}</svg>`;
  };
  V.bars = (parts, total, o = {}) => { const W = 440; return `<svg viewBox="0 0 480 80" class="vsvg">${Array.from({ length: total }, (_, k) => `<rect class="enter" style="--i:${k * .3}" x="${20 + k * W / total}" y="16" width="${W / total - 3}" height="44" rx="6" fill="${k < parts ? (o.color || '#6C4CF1') : 'var(--soft)'}" stroke="currentColor" stroke-width="2"/>`).join('')}</svg>`; };

  /* ---------- auto video: animate a worked example from the generator ---------- */
  M.autoScenes = t => {
    const q = M.makeQuestion(t), pr = `<div class="vq">${q.prompt}</div>`;
    const sc = [{ say: 'Here is a question. Let’s solve it together, one step at a time.', html: `<div class="vq big-in">${q.prompt}</div>` }];
    q.steps.forEach((s, k) => sc.push({ say: s, html: `${pr}<ol class="vsteps">${q.steps.slice(0, k + 1).map((x, j) => `<li class="${j === k ? 'new' : ''}">${x}</li>`).join('')}</ol>`, extra: 600 }));
    const ans = q.show || (typeof q.answer === 'number' ? M.num(q.answer) : q.answer);
    sc.push({ say: `So the answer is ${ans}. Now you try one!`, html: `${pr}<div class="bigline" style="--i:0">✅ ${ans}</div>` });
    return sc;
  };

  /* ---------- the lesson flow ---------- */
  M.learn = (el, t, onDone) => {
    const R = M.rich[t.id] || {}, strand = M.strands[t.s];
    const cards = [
      { k: 'hook', name: 'Why it matters' }, { k: 'watch', name: 'Watch' }, { k: 'play', name: 'Explore' }, { k: 'check', name: 'Try it' },
      ...(R.mistake ? [{ k: 'mistake', name: 'Watch out' }] : []), { k: 'recap', name: 'Recap' }];
    let i = 0, player = null, tall = 0;
    el.innerHTML = `<div class="lesson"><div class="ldots"></div><div class="lcard"></div><div class="lnav"><button class="btn ghost sm" id="lprev">← Back</button><button class="btn sm" id="lnext">Next →</button></div></div>`;
    const dots = el.querySelector('.ldots'), card = el.querySelector('.lcard'), prev = el.querySelector('#lprev'), next = el.querySelector('#lnext');
    let checked = false;
    const draw = () => {
      if (player) { player.stop(); player = null; } hush();
      const c = cards[i];
      dots.innerHTML = cards.map((x, k) => `<button class="ld ${k === i ? 'on' : ''} ${k < i ? 'past' : ''}" data-k="${k}"><i></i><span>${x.name}</span></button>`).join('');
      dots.querySelectorAll('.ld').forEach(b => b.onclick = () => { i = +b.dataset.k; draw(); });
      prev.style.visibility = i ? 'visible' : 'hidden'; next.style.display = c.k === 'recap' ? 'none' : ''; next.textContent = c.k === 'check' && !checked ? 'Skip →' : 'Next →';
      tall = Math.max(tall, card.offsetHeight); card.style.minHeight = tall ? tall + 'px' : '';   /* the card never gets shorter, so nothing below it jumps */
      card.className = 'lcard enter-card'; card.innerHTML = '';
      const inner = document.createElement('div'); card.appendChild(inner);
      if (c.k === 'hook') hook(inner); else if (c.k === 'watch') { player = M.player(inner, M.fullLesson(t)); inner.insertAdjacentHTML('beforeend', '<div class="vid-foot"><button class="btn ghost sm" id="another">Watch with new examples</button></div>'); inner.querySelector('#another').onclick = () => draw(); }
      else if (c.k === 'play') { inner.innerHTML = `<h3 class="lh">Now you play with it</h3><p class="lp">${R.play || 'Move the sliders and watch what changes.'}</p><div id="wid"></div>`; const fn = M.lessons[t.lesson.type]; if (fn && t.lesson.type !== 'worked') fn(inner.querySelector('#wid'), t.lesson, t); else M.lessons.worked(inner.querySelector('#wid'), t.lesson, t); }
      else if (c.k === 'check') check(inner);
      else if (c.k === 'mistake') inner.innerHTML = `<div class="warn"><div class="warn-ic">⚠️</div><div><h3 class="lh">Watch out!</h3><p class="lp">${R.mistake}</p></div></div>${R.mistakeEx ? `<div class="mex">${R.mistakeEx}</div>` : ''}`;
      else recap(inner);
      /* no scrolling and no sliding: the page stays exactly where it is, unless the step buttons are out of sight above */
      const bar = (document.querySelector('.top') || { offsetHeight: 60 }).offsetHeight, top = dots.getBoundingClientRect().top;
      if (top < bar) window.scrollTo({ top: scrollY + top - bar - 10, behavior: 'instant' });
    };
    const hook = box => {
      box.innerHTML = `<div class="hook"><div class="hook-ic" style="background:${strand.color}22">${R.icon || strand.icon}</div><div><h3 class="lh">${R.life ? 'Where you meet this' : 'The big idea'}</h3>${R.life ? `<p class="lp">${R.life}</p>` : ''}</div></div>
      <div class="idea"><b>The big idea.</b> ${esc(t.learn)}</div>${R.why ? `<p class="lp"><b>Why it works.</b> ${R.why}</p>` : ''}${R.demo ? `<div class="demo"><div class="dq"><b>Worked example.</b> ${R.demo.q}</div><ol>${R.demo.s.map(x => `<li><span>${x[0]}</span><b>${x[1]}</b></li>`).join('')}</ol></div>` : ''}${R.words ? `<div class="words">${R.words.map(w => `<span class="chip">${w}</span>`).join('')}</div>` : ''}`;
    };
    const recap = box => {
      box.innerHTML = `<h3 class="lh">Recap: what to remember</h3><ul class="recap">${(R.recap || [t.learn]).map(x => `<li>${x}</li>`).join('')}</ul><div class="row"><a class="btn" href="#topic-${t.id}-practice" id="goP">Start practising →</a><button class="btn ghost" id="again">Watch again</button></div>`;
      box.querySelector('#again').onclick = () => { i = 1; draw(); }; onDone && onDone();
    };
    const check = box => {
      let n = 0, right = 0; const N = 3;
      const nextQ = () => {
        if (n >= N) { checked = true; box.innerHTML = `<div class="result"><div class="big">${right}/${N}</div><h3 class="lh">${right === N ? 'Nailed it!' : right ? 'Good start!' : 'You’re getting there!'}</h3><p class="lp">${right === N ? 'You’ve got the idea. Time to recap.' : 'No problem. Rewatch the explainer or go on and practise.'}</p><div class="row center"><button class="btn" id="goOn">Continue →</button><button class="btn ghost" id="rewatch">Rewatch</button></div></div>`; box.querySelector('#goOn').onclick = () => { i++; draw(); }; box.querySelector('#rewatch').onclick = () => { i = 1; draw(); }; next.textContent = 'Next →'; return; }
        const q = M.makeQuestion(t), choice = q.kind === 'choice'; let tries = 0, sel = '', fin = false;
        box.innerHTML = `<div class="chk-h"><span class="chip">Try it ${n + 1} of ${N}</span><small class="note">No pressure. You get a hint if you slip.</small></div><div class="qtext">${q.prompt}</div><div class="ans">${choice ? `<div class="opts">${q.options.map(o => `<button class="opt" data-v="${esc(o)}">${o}</button>`).join('')}</div>` : `<input type="text" id="cin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer">`}<button class="btn" id="cgo">Check</button></div><div id="cfb"></div>`;
        const fb = box.querySelector('#cfb'), go = box.querySelector('#cgo');
        if (choice) box.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (fin) return; sel = b.dataset.v; box.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); }); else box.querySelector('#cin').focus();
        const submit = () => {
          if (fin) { n++; return nextQ(); }
          const r = M.mark(q, choice ? sel : box.querySelector('#cin').value); if (r.empty) { fb.innerHTML = '<div class="feedback no">Pick or type an answer first.</div>'; return; }
          tries++;
          if (r.ok) { fin = true; if (tries === 1) right++; fb.innerHTML = `<div class="feedback ok">✅ ${tries === 1 ? 'Yes!' : 'You got it.'} ${r.msg || ''}</div>`; go.textContent = n === N - 1 ? 'Finish' : 'Next →'; }
          else if (tries === 1) fb.innerHTML = `<div class="feedback no">🤔 ${r.msg || 'Not quite.'}<div class="hintbox">💡 ${q.hint}</div></div>`;
          else { fin = true; const ans = q.show || (typeof q.answer === 'number' ? M.num(q.answer) : q.answer); fb.innerHTML = `<div class="feedback no">Here’s how it goes. <b>Answer: ${ans}</b><ol class="steps">${q.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>`; go.textContent = n === N - 1 ? 'Finish' : 'Next →'; }
        };
        go.onclick = submit; if (!choice) box.querySelector('#cin').onkeydown = e => { if (e.key === 'Enter') submit(); };
      };
      nextQ();
    };
    prev.onclick = () => { if (i) { i--; draw(); } }; next.onclick = () => { if (i < cards.length - 1) { i++; draw(); } };
    draw();
    return { stop: () => { if (player) player.stop(); hush(); } };
  };
})();

/* ---- helpers for defining whole grades compactly ---- */
(() => {
  const V = M.V;
  V.array = (r, c, e = '🔵', d = 0) => `<div class="arr" style="grid-template-columns:repeat(${c},auto)">${Array.from({ length: r * c }, (_, k) => `<span class="itm" style="--i:${d + Math.floor(k / c) * 1.2}">${e}</span>`).join('')}</div>`;
  V.pie = (n, d, o = {}) => { const r = 62, cx = 100, cy = 82; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--soft)" stroke="currentColor" stroke-width="3"/>`; for (let k = 0; k < d; k++) { const a0 = k / d * 2 * Math.PI - Math.PI / 2, a1 = (k + 1) / d * 2 * Math.PI - Math.PI / 2, x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1); s += `<path class="enter" style="--i:${k * .5}" d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z" fill="${k < n ? (o.color || '#E0457B') : 'transparent'}" stroke="currentColor" stroke-width="2.5"/>`; } return `<svg viewBox="0 0 200 165" class="vsvg" style="max-width:240px">${s}</svg>`; };
  V.text = (t, d = 0) => `<div class="bigline" style="--i:${d};font-size:clamp(22px,4vw,34px)">${t}</div>`;
  V.steps = (arr) => `<ol class="vsteps">${arr.map((x, k) => `<li class="new" style="animation-delay:${k * .6}s">${x}</li>`).join('')}</ol>`;
  V.graph = (m, c, o = {}) => { const g = (x, y) => [150 + x * 14, 150 - y * 14]; let s = ''; for (let i = -10; i <= 10; i++) s += `<line x1="${150 + i * 14}" y1="10" x2="${150 + i * 14}" y2="290" stroke="currentColor" opacity=".15"/><line x1="10" y1="${150 + i * 14}" x2="290" y2="${150 + i * 14}" stroke="currentColor" opacity=".15"/>`; s += `<line x1="10" y1="150" x2="290" y2="150" stroke="currentColor" stroke-width="2"/><line x1="150" y1="10" x2="150" y2="290" stroke="currentColor" stroke-width="2"/>`; const [x1, y1] = g(-10, -10 * m + c), [x2, y2] = g(10, 10 * m + c); s += `<clipPath id="gc"><rect x="10" y="10" width="280" height="280"/></clipPath><line class="edge" pathLength="1" clip-path="url(#gc)" style="--i:0" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || '#FFE08A'}" stroke-width="4"/>`; (o.pts || []).forEach(([px, py], k) => { const [a, b] = g(px, py); s += `<circle class="dotp" style="--i:${k + 1}" cx="${a}" cy="${b}" r="6" fill="#FF6B8B"/>`; }); return `<svg viewBox="0 0 300 300" class="vsvg" style="max-width:300px">${s}</svg>`; };
  const sh = (x, y, w, h, c, t, d = 0) => `<rect class="enter" style="--i:${d}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/><text class="enter" style="--i:${d + .3}" x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${t}</text>`;
  V.balance = (l, r) => `<svg viewBox="0 0 320 110" class="vsvg">${sh(20, 20, 120, 50, '#6C4CF1', l, 0)}${sh(180, 20, 120, 50, '#E0457B', r, .6)}<text x="160" y="52" text-anchor="middle" font-size="30" fill="currentColor">=</text><polygon points="150,78 170,78 160,96" fill="currentColor"/></svg>`;
  V.scene = (say, html, ms) => ({ say, html: html || '', ms });
  const lt = x => !x ? { type: 'worked' } : typeof x === 'string' ? { type: x } : Object.assign({ type: x[0] }, x[1] || {});
  M.defGrade = (g, blurb, rows) => {
    const topics = rows.map(r => {
      const [id, s, title, learn, fam, params, lesson, X] = r, x = X || {};
      M.rich[id] = { icon: x.i, life: x.l, why: x.w, play: x.p, mistake: x.m, mistakeEx: x.mx, recap: x.r, words: x.k, scene: x.sc };
      return { id, s, title, learn, fam, params: params || {}, lesson: lt(lesson) };
    });
    M.grades[g - 1].topics = topics; if (blurb) M.grades[g - 1].blurb = blurb; M.reindex();
  };
})();

/* ---- worked-example scenes and enrichment ---- */
(() => {
  M.demoScenes = d => {
    const q = `<div class="vq">${d.q}</div>`, sc = [{ say: 'Here is a question: ' + M.plain(d.q), html: `<div class="vq big-in">${d.q}</div>`, extra: 500 }];
    d.s.forEach((st, k) => sc.push({ say: st[0], html: q + `<ol class="vsteps wk">${d.s.slice(0, k + 1).map((x, j) => `<li class="${j === k ? 'new' : ''}"><span class="why">${x[0]}</span><span class="mth">${x[1]}</span></li>`).join('')}</ol>`, extra: 700 }));
    return sc;
  };
  M.enrich = (id, o) => {
    const R = M.rich[id] || (M.rich[id] = {});
    if (o.l) R.life = o.l; if (o.w) R.why = o.w; if (o.m) R.mistake = o.m; if (o.mx) R.mistakeEx = o.mx; if (o.r) R.recap = o.r; if (o.k) R.words = o.k; if (o.p) R.play = o.p;
    if (o.demo) { R.demo = o.demo; if (!R.scene || o.demoVideo) R.scene = () => M.demoScenes(o.demo); }
  };
})();
