/* Games: Times Table Rocket, Match Pairs and Number Catcher.
   Plain JavaScript, no accounts, nothing leaves the device. Best scores are kept in this browser only. */
M.games = M.games || {};
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KEY = 'mathf5.games';
  const sget = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const sset = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } };
  const best = (id, k) => { const v = (sget()[id] || {})[k]; return v == null ? null : v; };
  const setBest = (id, k, v, lower) => {
    const s = sget(); s[id] = s[id] || {}; const cur = s[id][k];
    if (cur == null || (lower ? v < cur : v > cur)) { s[id][k] = v; sset(s); return true; }
    return false;
  };
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[ri(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fr = (n, d) => `<span class="fr"><i>${n}</i><b>${d}</b></span>`;
  const plain = h => String(h).replace(/<span class="fr"><i>(.*?)<\/i><b>(.*?)<\/b><\/span>/g, '$1 over $2').replace(/<[^>]+>/g, '');

  /* every game keeps its timers and listeners here, so leaving the page stops it completely */
  const kit = () => {
    const timers = new Set(), offs = [];
    return {
      later: (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; },
      every: (fn, ms) => { const t = setInterval(fn, ms); timers.add(t); return t; },
      on: (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); },
      clear: t => { clearTimeout(t); clearInterval(t); timers.delete(t); },
      cleanup: f => offs.push(f),
      stop: () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers.clear(); offs.forEach(f => f()); offs.length = 0; }
    };
  };

  /* each play gets its own kit, so a finished or abandoned round can never touch the next screen */
  const holder = () => { let cur = null; return { stopCur: () => { if (cur) { cur.stop(); cur = null; } }, fresh: () => { if (cur) cur.stop(); return (cur = kit()); } }; };

  /* ================= 1. Times Table Rocket ================= */
  const rocket = el => {
    const H = holder(), TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], LEN = 60000;
    let chosen = new Set([2, 5, 10]);

    const setup = () => {
      H.stopCur(); const b = best('rocket', 'score');
      el.innerHTML = `<div class="gm-panel"><h2>Pick your tables</h2><p class="gm-note">Choose the tables you want to practise. You get 60 seconds. Answer as many as you can, and the rocket climbs with every right answer.</p>
        <div class="gm-chips" role="group" aria-label="Times tables">${TABLES.map(t => `<button type="button" class="gm-chip" data-t="${t}" aria-pressed="${chosen.has(t)}">${t}×</button>`).join('')}</div>
        <div class="gm-row"><button type="button" class="btn ghost sm" data-p="easy">Easy: 2, 5, 10</button><button type="button" class="btn ghost sm" data-p="mid">2 to 6</button><button type="button" class="btn ghost sm" data-p="all">All, 2 to 12</button></div>
        <div class="gm-row"><button type="button" class="btn" id="go">Launch</button>${b != null ? `<span class="gm-best">Best: ${b}</span>` : ''}</div><p class="gm-err" id="err" role="alert"></p></div>`;
      const paint = () => el.querySelectorAll('.gm-chip').forEach(c => c.setAttribute('aria-pressed', chosen.has(+c.dataset.t)));
      el.querySelectorAll('.gm-chip').forEach(c => c.onclick = () => { const t = +c.dataset.t; chosen.has(t) ? chosen.delete(t) : chosen.add(t); paint(); });
      el.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { chosen = new Set(c.dataset.p === 'easy' ? [2, 5, 10] : c.dataset.p === 'mid' ? [2, 3, 4, 5, 6] : TABLES); paint(); });
      el.querySelector('#go').onclick = () => { if (!chosen.size) { el.querySelector('#err').textContent = 'Pick at least one table.'; return; } play(); };
    };

    const makeQ = () => {
      const a = pick([...chosen]), b = ri(2, 12), ans = a * b, flip = Math.random() < .5;
      const near = [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, ans + 10, ans - 10, ans + a, ans - a].filter(v => v > 0 && v !== ans);
      const opts = new Set(); shuffle(near).forEach(v => { if (opts.size < 3) opts.add(v); });
      while (opts.size < 3) { const v = ans + ri(-9, 9); if (v > 0 && v !== ans) opts.add(v); }
      return { a: flip ? b : a, b: flip ? a : b, ans, opts: shuffle([ans, ...opts]) };
    };

    const play = () => {
      const K = H.fresh(); let score = 0, asked = 0, streak = 0, locked = false, q, t0 = performance.now(), over = false; const missed = [];
      el.innerHTML = `<div class="gm-rk"><div class="gm-sky" aria-hidden="true"><span class="gm-moon">🌙</span><span class="gm-rocket" id="rk">🚀</span></div>
        <div class="gm-main"><div class="gm-hud"><span id="sc">Score 0</span><span id="st"></span><span id="tm">60</span></div>
        <div class="gm-time" aria-hidden="true"><i id="bar"></i></div>
        <div class="gm-q" id="q" aria-live="polite"></div><div class="gm-opts" id="opts"></div>
        <p class="gm-note">Tap an answer, or press 1, 2, 3 or 4.</p></div></div>`;
      const $ = s => el.querySelector(s);
      const ask = () => {
        if (over) return; q = makeQ(); locked = false;
        $('#q').textContent = `${q.a} × ${q.b} = ?`;
        $('#opts').innerHTML = q.opts.map((o, i) => `<button type="button" class="gm-opt" data-v="${o}"><small>${i + 1}</small>${o}</button>`).join('');
        $('#opts').querySelectorAll('.gm-opt').forEach(b => b.onclick = () => answer(+b.dataset.v));
      };
      const hud = () => {
        $('#sc').textContent = `Score ${score}`; $('#st').textContent = streak >= 3 ? `🔥 ${streak} in a row` : '';
        $('#rk').style.bottom = `${Math.min(score / 20, 1) * 78}%`;
      };
      const answer = v => {
        if (locked || over) return; locked = true; asked++;
        const ok = v === q.ans;
        $('#opts').querySelectorAll('.gm-opt').forEach(b => { const bv = +b.dataset.v; b.disabled = true; if (bv === q.ans) b.classList.add('ok'); else if (bv === v) b.classList.add('no'); });
        if (ok) { score++; streak++; hud(); K.later(ask, 320); }
        else { streak = 0; missed.push(`${q.a} × ${q.b} = ${q.ans}`); hud(); $('#q').textContent = `${q.a} × ${q.b} = ${q.ans}`; K.later(ask, 1100); }
      };
      K.on(document, 'keydown', e => { const n = +e.key; if (n >= 1 && n <= 4 && q && !locked && q.opts[n - 1] != null) answer(q.opts[n - 1]); });
      const tick = K.every(() => {
        const left = Math.max(0, LEN - (performance.now() - t0));
        $('#tm').textContent = Math.ceil(left / 1000); $('#bar').style.width = `${left / LEN * 100}%`;
        if (left <= 0) { over = true; K.clear(tick); finish(); }
      }, 100);
      hud(); ask();
      const finish = () => {
        const isBest = score > 0 && setBest('rocket', 'score', score), acc = asked ? Math.round(score / asked * 100) : 0, uniq = [...new Set(missed)];
        el.innerHTML = `<div class="gm-panel gm-end"><h2>Time's up!</h2><p class="gm-big">${score} <small>right answers</small></p>
          <p class="gm-note">${asked} answered, ${acc}% right.${isBest ? ' <b>New best score!</b>' : ''}</p>
          ${uniq.length ? `<h3>Practise these facts</h3><ul class="gm-miss">${uniq.slice(0, 12).map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : '<p class="gm-note">No mistakes. Brilliant!</p>'}
          <div class="gm-row"><button type="button" class="btn" id="again">Play again</button><button type="button" class="btn ghost" id="chg">Change tables</button></div></div>`;
        el.querySelector('#again').onclick = play; el.querySelector('#chg').onclick = setup;
        el.querySelector('#again').focus({ preventScroll: true });
      };
    };
    setup();
    return H.stopCur;
  };

  /* ================= 2. Match Pairs ================= */
  const DECKS = {
    ten: { name: 'Make 10', hint: 'Match two numbers that add up to 10.', grades: 'Grades 1 to 2', pairs: () => [[1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [0, 10]] },
    twenty: { name: 'Make 20', hint: 'Match two numbers that add up to 20.', grades: 'Grades 2 to 3', pairs: () => shuffle([[11, 9], [12, 8], [13, 7], [14, 6], [15, 5], [16, 4], [17, 3], [18, 2], [19, 1], [10, 10]]).slice(0, 6) },
    times: { name: 'Times facts', hint: 'Match each multiplication with its answer.', grades: 'Grades 3 to 4', pairs: () => { const s = new Set(), out = []; while (out.length < 6) { const a = ri(3, 9), b = ri(3, 9), k = `${Math.min(a, b)}-${Math.max(a, b)}`; if (!s.has(k) && !out.some(p => p[1] === String(a * b))) { s.add(k); out.push([`${a} × ${b}`, String(a * b)]); } } return out; } },
    dec: { name: 'Fractions and decimals', hint: 'Match each fraction with its decimal.', grades: 'Grades 4 to 6', pairs: () => shuffle([[fr(1, 2), '0.5'], [fr(1, 4), '0.25'], [fr(3, 4), '0.75'], [fr(1, 5), '0.2'], [fr(2, 5), '0.4'], [fr(3, 5), '0.6'], [fr(4, 5), '0.8'], [fr(1, 10), '0.1'], [fr(3, 10), '0.3'], [fr(1, 8), '0.125']]).slice(0, 6) },
    pct: { name: 'Fractions and percentages', hint: 'Match each fraction with its percentage.', grades: 'Grades 5 to 6', pairs: () => shuffle([[fr(1, 2), '50%'], [fr(1, 4), '25%'], [fr(3, 4), '75%'], [fr(1, 5), '20%'], [fr(1, 10), '10%'], [fr(2, 5), '40%'], [fr(3, 5), '60%'], [fr(1, 20), '5%']]).slice(0, 6) }
  };
  const match = el => {
    const H = holder();
    const menu = () => {
      H.stopCur(); el.innerHTML = `<div class="gm-panel"><h2>Choose a deck</h2><p class="gm-note">Flip two cards at a time. Find all 6 pairs in as few moves as you can.</p>
        <div class="gm-decks">${Object.entries(DECKS).map(([k, d]) => { const b = best('match', k); return `<button type="button" class="gm-deck" data-k="${k}"><b>${d.name}</b><span>${d.grades}</span><em>${b != null ? `Best: ${b} moves` : 'Not played yet'}</em></button>`; }).join('')}</div></div>`;
      el.querySelectorAll('.gm-deck').forEach(b => b.onclick = () => play(b.dataset.k));
    };
    const play = k => {
      const K = H.fresh(), deck = DECKS[k], pairs = deck.pairs();
      const cards = shuffle(pairs.flatMap((p, i) => [{ id: i, h: String(p[0]) }, { id: i, h: String(p[1]) }]));
      let open = [], moves = 0, found = 0, lock = false, t0 = 0;
      el.innerHTML = `<div class="gm-panel"><div class="gm-hud"><span id="mv">Moves 0</span><span id="pr">Pairs 0 of ${pairs.length}</span><span id="tm">0 s</span></div>
        <p class="gm-note">${esc(deck.hint)}</p><div class="gm-grid" id="grid">${cards.map((c, i) => `<button type="button" class="gm-card" data-i="${i}" aria-label="Card ${i + 1}, face down"><span class="gm-face">?</span><span class="gm-back">${c.h}</span></button>`).join('')}</div>
        <p class="gm-note" id="say" role="status" aria-live="polite"></p><div class="gm-row"><button type="button" class="btn ghost sm" id="menu">Change deck</button></div></div>`;
      const $ = s => el.querySelector(s), btn = i => el.querySelector(`.gm-card[data-i="${i}"]`);
      el.querySelector('#menu').onclick = menu;
      let timer = null;
      const flip = (i, up) => { const b = btn(i); b.classList.toggle('up', up); b.setAttribute('aria-label', up ? `Card ${i + 1}: ${plain(cards[i].h)}` : `Card ${i + 1}, face down`); };
      const click = i => {
        if (lock || open.includes(i) || btn(i).classList.contains('done')) return;
        if (!t0) { t0 = performance.now(); timer = K.every(() => { $('#tm').textContent = `${Math.round((performance.now() - t0) / 1000)} s`; }, 500); }
        flip(i, true); open.push(i);
        if (open.length < 2) return;
        moves++; $('#mv').textContent = `Moves ${moves}`; lock = true;
        const [a, b] = open;
        if (cards[a].id === cards[b].id) {
          K.later(() => { btn(a).classList.add('done'); btn(b).classList.add('done'); found++; $('#pr').textContent = `Pairs ${found} of ${pairs.length}`; $('#say').textContent = 'Pair found!'; open = []; lock = false; if (found === pairs.length) done(); }, 350);
        } else {
          K.later(() => { flip(a, false); flip(b, false); $('#say').textContent = 'Not a pair. Try again.'; open = []; lock = false; }, 950);
        }
      };
      el.querySelectorAll('.gm-card').forEach(b => b.onclick = () => click(+b.dataset.i));
      const done = () => {
        K.clear(timer); const secs = Math.round((performance.now() - t0) / 1000), stars = moves <= 8 ? 3 : moves <= 12 ? 2 : 1, isBest = setBest('match', k, moves, true);
        $('#say').innerHTML = `<b>All ${pairs.length} pairs found in ${moves} moves (${secs} s)!</b> ${'⭐'.repeat(stars)}${isBest ? ' New best!' : ''}`;
        $('.gm-row').innerHTML = '<button type="button" class="btn" id="again">Play again</button><button type="button" class="btn ghost" id="menu2">Change deck</button>';
        $('#again').onclick = () => play(k); $('#menu2').onclick = menu; $('#again').focus({ preventScroll: true });
      };
    };
    menu();
    return H.stopCur;
  };

  /* ================= 3. Number Catcher (just for fun) ================= */
  const prime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const mult = k => ({ text: `multiples of ${k}`, test: n => n % k === 0 });
  const LEVELS = {
    easy: { name: 'Easy', grades: 'Grades 2 to 3', max: 30, rules: [{ text: 'even numbers', test: n => n % 2 === 0 }, { text: 'odd numbers', test: n => n % 2 === 1 }, mult(5), mult(3), { text: 'numbers bigger than 15', test: n => n > 15 }] },
    mid: { name: 'Medium', grades: 'Grades 4 to 5', max: 60, rules: [mult(4), mult(6), mult(7), mult(9), { text: 'numbers ending in 5', test: n => n % 10 === 5 }, { text: 'numbers bigger than 40', test: n => n > 40 }] },
    hard: { name: 'Hard', grades: 'Grade 6', max: 100, rules: [{ text: 'square numbers', test: n => Number.isInteger(Math.sqrt(n)) }, { text: 'prime numbers', test: prime }, mult(8), mult(12), { text: 'factors of 36', test: n => 36 % n === 0 }, { text: 'numbers between 40 and 60', test: n => n > 40 && n < 60 }] }
  };
  const catcher = el => {
    const HH = holder();
    const menu = () => {
      HH.stopCur(); el.innerHTML = `<div class="gm-panel"><h2>Choose a level</h2><p class="gm-note">Numbers fall from the sky. Catch only the ones that follow the rule at the top. Catch a wrong number and you lose a heart. You have 3 hearts.</p>
        <div class="gm-decks">${Object.entries(LEVELS).map(([k, l]) => { const b = best('catcher', k); return `<button type="button" class="gm-deck" data-k="${k}"><b>${l.name}</b><span>${l.grades}</span><em>${b != null ? `Best: ${b}` : 'Not played yet'}</em></button>`; }).join('')}</div></div>`;
      el.querySelectorAll('.gm-deck').forEach(b => b.onclick = () => play(b.dataset.k));
    };
    const play = lv => {
      const K = HH.fresh(), L = LEVELS[lv], calm = reduced();
      el.innerHTML = `<div class="gm-panel gm-cp"><div class="gm-rule" id="rule" aria-live="polite"></div><div class="gm-hud"><span id="sc">Score 0</span><span id="lv">Level 1</span><span id="hp" aria-label="3 hearts left">❤️❤️❤️</span></div>
        <div class="gm-cwrap"><canvas id="cv" role="img" aria-label="Game area: numbers fall. Move the basket with the arrow keys or by dragging."></canvas><div class="gm-over" id="ov" hidden></div></div>
        <p class="gm-note">Move with the ← → arrow keys, or drag across the game area. Press P to pause.</p>
        <div class="gm-row"><button type="button" class="btn ghost sm" id="pause">Pause</button><button type="button" class="btn ghost sm" id="menu">Change level</button></div></div>`;
      const $ = s => el.querySelector(s), cv = $('#cv'), cx = cv.getContext('2d');
      const css = getComputedStyle(document.documentElement), col = n => (css.getPropertyValue(n) || '').trim();
      const C = { bg: col('--soft') || '#DBF2FC', ink: col('--ink') || '#072D59', card: col('--card') || '#fff', pink: col('--pink') || '#FD6E88', navy: col('--navy2') || '#0B3F7C', line: col('--line') || '#CFE3F0' };
      let W = 0, H = 0, dpr = 1;
      try { el.scrollIntoView({ block: 'start', behavior: 'instant' }); window.scrollBy({ top: -84, behavior: 'instant' }); } catch (e) {}
      const fit = () => {
        const bw = Math.min($('.gm-cwrap').clientWidth || 640, 680); dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = Math.max(260, bw); H = Math.round(Math.min(520, Math.max(340, innerHeight - 340)));
        cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
        bk.w = Math.max(72, Math.min(120, W * .2)); bk.x = Math.min(Math.max(bk.x, bk.w / 2), W - bk.w / 2);
      };
      const pool = rule => { const g = [], b = []; for (let n = 1; n <= L.max; n++) (rule.test(n) ? g : b).push(n); return { g, b }; };
      let rule, nums, score = 0, hearts = 3, level = 1, goodCaught = 0, items = [], spawnIn = .6, banner = 0, combo = 0, paused = false, over = false, dir = 0, target = null, last = 0, raf = 0, shake = 0;
      const bk = { x: 200, w: 90 };
      const newRule = first => {
        let r; do { r = pick(L.rules); } while (!first && L.rules.length > 1 && r === rule);
        rule = r; nums = pool(r); $('#rule').innerHTML = `Catch <b>${esc(r.text)}</b>`;
      };
      const hud = () => { $('#sc').textContent = `Score ${score}`; $('#lv').textContent = `Level ${level}`; $('#hp').textContent = '❤️'.repeat(hearts) + '🖤'.repeat(3 - hearts); $('#hp').setAttribute('aria-label', `${hearts} hearts left`); };
      const spawn = () => {
        const good = Math.random() < .45, n = pick(good ? nums.g : nums.b), r = Math.max(20, Math.min(28, W / 16));
        items.push({ n, good, r, x: ri(r, Math.round(W - r)), y: -r, vy: H * (.2 + level * .03 + Math.random() * .05) });
      };
      newRule(true); fit(); bk.x = W / 2; hud();
      const step = dt => {
        if (banner > 0) { banner -= dt; return; }
        const basketY = H - 46;
        if (dir) bk.x += dir * W * 1.15 * dt; else if (target != null) bk.x += (target - bk.x) * Math.min(1, dt * 14);
        bk.x = Math.min(Math.max(bk.x, bk.w / 2), W - bk.w / 2);
        spawnIn -= dt; if (spawnIn <= 0) { spawn(); spawnIn = Math.max(.55, 1.25 - level * .07) * (.8 + Math.random() * .4); }
        for (const it of items) it.y += it.vy * dt;
        items = items.filter(it => {
          if (it.y + it.r >= basketY && it.y - it.r <= basketY + 22 && Math.abs(it.x - bk.x) <= bk.w / 2 + it.r * .4) {
            if (rule.test(it.n)) { combo++; score += 10 + Math.min(combo, 5) * 2; goodCaught++; if (goodCaught % 8 === 0) { level++; banner = 1.6; items = []; newRule(false); $('#rule').classList.add('new'); K.later(() => $('#rule') && $('#rule').classList.remove('new'), 1500); } }
            else { combo = 0; hearts--; shake = calm ? 0 : .35; if (hearts <= 0) end(); }
            hud(); return false;
          }
          if (it.y - it.r > H) { if (rule.test(it.n)) combo = 0; return false; }
          return true;
        });
      };
      const draw = () => {
        cx.clearRect(0, 0, W, H);
        const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.card); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
        cx.textAlign = 'center'; cx.textBaseline = 'middle';
        for (const it of items) {
          cx.beginPath(); cx.arc(it.x, it.y, it.r, 0, 7); cx.fillStyle = C.card; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = C.navy; cx.stroke();
          cx.fillStyle = C.ink; cx.font = `800 ${Math.round(it.r * .95)}px Inter, system-ui, sans-serif`; cx.fillText(it.n, it.x, it.y + 1);
        }
        const bx = bk.x + (shake > 0 ? Math.sin(shake * 90) * 6 : 0), by = H - 46, w = bk.w;
        cx.beginPath(); cx.moveTo(bx - w / 2, by); cx.lineTo(bx + w / 2, by); cx.lineTo(bx + w / 2 - 12, by + 30); cx.lineTo(bx - w / 2 + 12, by + 30); cx.closePath();
        cx.fillStyle = C.pink; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = C.navy; cx.stroke();
        if (banner > 0) { cx.fillStyle = 'rgba(7,45,89,.78)'; cx.fillRect(0, H / 2 - 52, W, 104); cx.fillStyle = '#fff'; cx.font = '700 20px Inter, system-ui, sans-serif'; cx.fillText(`Level ${level}`, W / 2, H / 2 - 16); cx.font = '800 26px Inter, system-ui, sans-serif'; cx.fillText(`Catch ${rule.text}`, W / 2, H / 2 + 20); }
      };
      const loop = t => {
        raf = requestAnimationFrame(loop);
        const dt = Math.min(.06, (t - (last || t)) / 1000); last = t;
        if (!paused && !over) { step(dt); if (shake > 0) shake -= dt; }
        draw();
      };
      const end = () => {
        over = true; const isBest = score > 0 && setBest('catcher', lv, score), ov = $('#ov'); ov.hidden = false;
        ov.innerHTML = `<h2>Game over</h2><p class="gm-big">${score} <small>points</small></p><p class="gm-note">You reached level ${level}.${isBest ? ' <b>New best score!</b>' : ''}</p><div class="gm-row"><button type="button" class="btn" id="again">Play again</button><button type="button" class="btn ghost" id="menu2">Change level</button></div>`;
        $('#again').onclick = () => { cancelAnimationFrame(raf); play(lv); }; $('#menu2').onclick = () => { cancelAnimationFrame(raf); menu(); };
        $('#again').focus({ preventScroll: true });
      };
      const setPause = p => { if (over) return; paused = p; $('#pause').textContent = p ? 'Resume' : 'Pause'; const ov = $('#ov'); ov.hidden = !p; ov.innerHTML = p ? '<h2>Paused</h2><p class="gm-note">Press P or Resume to carry on.</p>' : ''; };
      $('#pause').onclick = () => setPause(!paused); $('#menu').onclick = () => { cancelAnimationFrame(raf); menu(); };
      K.on(document, 'keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'a') { dir = -1; target = null; e.preventDefault(); } else if (e.key === 'ArrowRight' || e.key === 'd') { dir = 1; target = null; e.preventDefault(); }
        else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') setPause(!paused);
      });
      K.on(document, 'keyup', e => { if ((e.key === 'ArrowLeft' || e.key === 'a') && dir < 0) dir = 0; if ((e.key === 'ArrowRight' || e.key === 'd') && dir > 0) dir = 0; });
      const aim = e => { const r = cv.getBoundingClientRect(); target = (e.clientX - r.left) * (W / r.width); dir = 0; };
      K.on(cv, 'pointerdown', aim); K.on(cv, 'pointermove', aim);
      K.on(document, 'visibilitychange', () => { if (document.hidden) setPause(true); });
      let rt; K.on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(fit, 150); });
      raf = requestAnimationFrame(loop);
      K.cleanup(() => cancelAnimationFrame(raf));
    };
    menu();
    return HH.stopCur;
  };

  /* ================= registry and views ================= */
  const LIST = [
    { id: 'rocket', name: 'Times Table Rocket', kind: 'learn', grades: 'Grades 2 to 6', icon: '🚀', blurb: 'Beat the clock on your times tables. Every right answer lifts the rocket closer to the moon.', help: 'Quick recall of multiplication facts frees your brain for harder maths. The end screen lists the facts you missed.', best: () => { const b = best('rocket', 'score'); return b == null ? '' : `Best ${b}`; }, mount: rocket },
    { id: 'match', name: 'Match Pairs', kind: 'learn', grades: 'Grades 1 to 6', icon: '🃏', blurb: 'Flip cards to find matching pairs: number bonds, times facts, fractions, decimals and percentages.', help: 'Matching the same amount in two forms builds the link between fractions, decimals and percentages.', best: () => '', mount: match },
    { id: 'catcher', name: 'Number Catcher', kind: 'fun', grades: 'Grades 2 to 6', icon: '🧺', blurb: 'Steer the basket and catch only the numbers that fit the rule. The rule changes as you level up.', help: 'Just for fun, with a maths twist: you spot multiples, primes, squares and more without noticing you are practising.', best: () => '', mount: catcher }
  ];
  const byId = Object.fromEntries(LIST.map(g => [g.id, g]));
  let stopCurrent = null;
  M.games.list = LIST; M.games.byId = byId;
  M.games.stop = () => { if (stopCurrent) { try { stopCurrent(); } catch (e) { } stopCurrent = null; } };
  M.games.listHtml = () => `<div class="phead"><h1>Games</h1><p>Play, think and learn. No sign-up, no ads, and your scores stay on this device.</p></div>
    <div class="cards gm-cards">${LIST.map(g => `<a class="gcard gm-card-l" href="#game-${g.id}"><span class="gtop"><b><span aria-hidden="true">${g.icon}</span> ${esc(g.name)}</b><em>${g.kind === 'learn' ? 'Learning' : 'Just for fun'}</em></span>
      <span class="gm-d">${esc(g.blurb)}</span><span class="strands"><span>${esc(g.grades)}<b>${esc(g.best())}</b></span></span></a>`).join('')}</div>`;
  M.games.pageHtml = g => `<div class="gm-page"><a class="crumb" href="#games">← All games</a><div class="phead"><h1><span aria-hidden="true">${g.icon}</span> ${esc(g.name)}</h1><p>${esc(g.blurb)}</p></div>
    <div id="gamebox" class="gm-box"></div><p class="gm-how"><b>${g.kind === 'learn' ? 'How it helps.' : 'Why it is here.'}</b> ${esc(g.help)}</p></div>`;

  /* ================= landing-page arcade ================= */
  M.games.arcadeHtml = () => `<section class="arcade" aria-label="Play a game"><div class="arc-in">
    <div class="arc-head"><h2>Play</h2><a class="arc-all" href="#games">All games</a></div>
    <div class="arc-grid">
      <div class="arc-live" id="arclive">
        <div class="arc-sky" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><span class="arc-moon">🌙</span><span class="arc-rk" id="arcrk">🚀</span></div>
        <div class="arc-play">
          <div class="arc-streak" id="arcdots" role="img" aria-label="Streak: 0 of 5"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="arc-eq" id="arceq" aria-live="polite"></div>
          <div class="arc-opts" id="arcopts"></div>
          <a class="arc-full" href="#game-rocket">Play the full rocket</a>
        </div>
      </div>
      <a class="arc-tile arc-match" href="#game-match"><span class="arc-art" aria-hidden="true">
        <span class="arc-c"><b class="f">¾</b></span><span class="arc-c"><b class="f">0.75</b></span>
        <span class="arc-c flip"><b class="k">?</b><b class="f">½</b></span><span class="arc-c flip two"><b class="k">?</b><b class="f">0.5</b></span></span>
        <span class="arc-name"><b>Match Pairs</b><em>Play</em></span></a>
      <a class="arc-tile arc-catch" href="#game-catcher"><span class="arc-art" aria-hidden="true">
        <span class="arc-n a">12</span><span class="arc-n b">7</span><span class="arc-n c">20</span><span class="arc-bk">🧺</span></span>
        <span class="arc-name"><b>Number Catcher</b><em>Play</em></span></a>
    </div></div></section>`;
  M.games.arcadeInit = root => {
    const live = root && root.querySelector('#arclive'); if (!live) return;
    const q = live.querySelector('#arceq'), opts = live.querySelector('#arcopts'), rk = live.querySelector('#arcrk'), dots = [...live.querySelectorAll('#arcdots i')];
    let streak = 0, t = 0, dead = false, cur = null, lock = false;
    const later = (fn, ms) => { clearTimeout(t); t = setTimeout(() => { if (!dead && live.isConnected) fn(); }, ms); };
    const paint = () => {
      dots.forEach((d, i) => d.classList.toggle('on', i < streak));
      live.querySelector('#arcdots').setAttribute('aria-label', `Streak: ${streak} of 5`);
      rk.style.bottom = (4 + streak * 15) + '%';
    };
    const next = () => {
      lock = false; const a = ri(2, 10), b = ri(2, 10); cur = { ans: a * b };
      const o = new Set([a * b]); while (o.size < 4) { const d = pick([-b, b, -a, a, 2, -2, 10, -10]); const v = a * b + d; if (v > 0) o.add(v); }
      q.textContent = `${a} × ${b}`;
      opts.innerHTML = shuffle([...o]).map(v => `<button type="button" class="arc-o" data-v="${v}">${v}</button>`).join('');
    };
    const win = () => {
      q.innerHTML = 'Moon! 🌙'; opts.innerHTML = '<button type="button" class="arc-o arc-again">Go again</button>';
      opts.querySelector('button').addEventListener('click', () => { streak = 0; paint(); next(); });
    };
    opts.addEventListener('click', e => {
      const bt = e.target.closest('.arc-o'); if (!bt || bt.classList.contains('arc-again') || lock || !cur) return;
      lock = true; const ok = +bt.dataset.v === cur.ans;
      bt.classList.add(ok ? 'ok' : 'no');
      if (!ok) opts.querySelector(`[data-v="${cur.ans}"]`).classList.add('ok');
      streak = ok ? streak + 1 : 0; paint();
      later(() => streak >= 5 ? win() : next(), ok ? 450 : 1000);
    });
    paint(); next();
    M.games.stop(); stopCurrent = () => { dead = true; clearTimeout(t); };
  };
  M.games.open = (g, box) => { M.games.stop(); stopCurrent = g.mount(box); };
})();
