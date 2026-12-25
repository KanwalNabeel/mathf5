/* App shell: routing, practice sessions, progress (localStorage). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), app = $('#app');
  const KEY = 'mathly.v1', SESSION_LEN = 10, MASTER = 8;
  const GC = [['#0B3F7C', '#FD6E88'], ['#072D59', '#3B82C4'], ['#0B3F7C', '#3B82C4'], ['#C8264F', '#FD6E88'], ['#072D59', '#FD6E88']];
  const gcol = g => GC[(g - 1) % GC.length];

  /* ---------- storage ---------- */
  let store; const load = () => { try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; } store.t = store.t || {}; store.xp = store.xp || 0; };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } };
  load();
  const rec = id => store.t[id] || (store.t[id] = { h: [], n: 0 });
  const score = id => (rec(id).h.slice(-10)).reduce((a, b) => a + b, 0);
  const status = id => { const r = rec(id); return score(id) >= MASTER && r.h.length >= MASTER ? 'mastered' : r.n ? 'learning' : 'new'; };
  const pct = id => status(id) === 'mastered' ? 100 : Math.round(Math.min(score(id), MASTER) / MASTER * 100);
  const gradeStats = g => { const ts = M.grades[g - 1].topics, m = ts.filter(t => status(t.id) === 'mastered').length; return { m, n: ts.length, p: Math.round(ts.reduce((a, t) => a + pct(t.id), 0) / ts.length) }; };

  /* ---------- theme ---------- */
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const theme = lsGet('mathly.theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  const setTheme = t => { document.documentElement.dataset.theme = t; lsSet('mathly.theme', t); };
  setTheme(theme); $('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

  /* ---------- confetti ---------- */
  const confetti = () => {
    const c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, s: 5 + Math.random() * 7, r: Math.random() * 6, c: ['#6C4CF1', '#E0457B', '#F0742B', '#17A589', '#4D7CFE'][Math.floor(Math.random() * 5)] }));
    let f = 0; (function tick() { x.clearRect(0, 0, c.width, c.height); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); }); if (++f < 150) requestAnimationFrame(tick); else x.clearRect(0, 0, c.width, c.height); })();
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const show = (html, nav) => { if (M.land) { try { M.land.destroy(); } catch (e) { } M.land = null; } app.innerHTML = `<div class="view">${html}</div>`; document.querySelectorAll('[data-nav]').forEach(a => { a.classList.toggle('on', a.dataset.nav === nav); if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); const h1 = app.querySelector('h1'); document.title = !h1 || h1.textContent === 'Mathf5' ? 'Mathf5: maths for Grades 1 to 10' : `${h1.textContent} | Mathf5`; if (h1) { M.fx.ripple(h1, h1.textContent === 'Mathf5' ? 46 : 22); h1.onpointerenter = () => M.fx.ripple(h1, h1.textContent === 'Mathf5' ? 30 : 16, 1100); }
    app.querySelectorAll('.intro .row .btn').forEach(M.fx.venom); window.scrollTo(0, 0); };
  const ring = (id, c) => { const st = status(id); return `<div class="ring" style="--p:${pct(id)};--c:${c}"><span>${st === 'mastered' ? '✓' : st === 'learning' ? '' : ''}</span></div>`; };

  /* ---------- views ---------- */
  /* Colours follow Cuisenaire rods: Grade n is a rod n units long. */
  const ROD = ['#FFFFFF', '#E5484D', '#7BC96F', '#9B5DE5', '#FFD23F', '#1F8A5B', '#34314A', '#9A5B34', '#2F6FED', '#FF8A1F'];
  const SLOGAN = 'Play with the maths. Then master it.';
  /* Put the address that should receive messages here. While it is empty, the form says it cannot send. */
  const CONTACT_EMAIL = '';
  /* Or, better: the address of a form service (for example Formspree or Web3Forms) that forwards messages to you. */
  const CONTACT_ENDPOINT = '';
  /* Web3Forms: paste the access key it emails you. The key is meant to be public, and it only lets people send mail to your inbox. */
  /* The contact Worker (Cloudflare). While this is empty the form uses Web3Forms below. The Turnstile site key is public. */
  const CONTACT_API = 'https://mathf5-contact.kanwalnabeel91.workers.dev/';
  const TURNSTILE_SITEKEY = '0x4AAAAAAGvqg7c8293ROUdo';
  const WEB3FORMS_KEY = '4b159e2d-6a5b-4f63-9b07-857aefdb3e64';
  const VALUES = [['See the idea', 'Each topic starts with a lesson you can watch.'], ['Practise freely', 'Questions do not run out, and mistakes come with an explanation.'], ['Stay private', 'No account. Progress stays on your device. Only questions you type to the maths helper go to an AI service.']];

  /* Home: the looping cube scene (landing/landing.js), then the whole site in short: a moving reel of grades,
     progress, and a preview of About. It plays the film only when someone's very first visit
     lands on the home page; after that the page opens on the title. */
  let firstLanding = !location.hash && !lsGet('mathly.seen'); lsSet('mathly.seen', '1');
  const accuracy = () => { const all = Object.values(store.t).flatMap(r => r.h); return all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length * 100) : 0; };
  const masteredCount = () => Object.keys(M.topics).filter(id => status(id) === 'mastered').length;

  const reelCard = (g, dup) => { const st = gradeStats(g.g); return `<li><a class="rcard" ${dup ? 'tabindex="-1" ' : ''}href="#grade-${g.g}"><span class="rtop"><b>Grade ${g.g}</b><em>${st.n} topics</em></span>
      <span class="rstage">${g.stage}</span><span class="rdone">${st.p ? `${st.m} of ${st.n} mastered` : 'Not started yet'}</span></a></li>`; };
  const reel = () => `<section class="reel" aria-labelledby="reel-h"><div class="rhead"><h2 id="reel-h">What you can learn</h2><div class="rtools"><a class="more" href="#content">See all grades</a></div></div>
    <div class="rwin"><div class="rtrack"><ul class="rset">${M.grades.map(g => reelCard(g, false)).join('')}</ul><ul class="rset" aria-hidden="true">${M.grades.map(g => reelCard(g, true)).join('')}</ul></div></div></section>`;

  const progressBand = () => {
    const last = store.last && M.topics[store.last], m = masteredCount(), started = Object.keys(store.t).some(id => M.topics[id] && store.t[id].n);
    return `<section class="band pband" aria-labelledby="prog-h"><div class="phd"><h2 id="prog-h">Your progress</h2><a class="more" href="#progress">Full report</a></div>
      <div class="pgrid"><div class="stats"><div class="stat"><b>${m}</b><span>of ${Object.keys(M.topics).length} topics mastered</span></div><div class="stat"><b>${started ? accuracy() + '%' : '0%'}</b><span>recent accuracy</span></div><div class="stat"><b>${store.xp || 0}</b><span>XP</span></div></div>
      <div class="pgrades">${M.grades.map(g => { const s = gradeStats(g.g), [a, b] = gcol(g.g); return `<a href="#grade-${g.g}" class="pg" style="--c1:${a};--c2:${b}"><span>Grade ${g.g}</span><div class="bar" role="img" aria-label="Grade ${g.g}: ${s.p}% mastered"><i style="width:${s.p}%"></i></div><span>${s.p}%</span></a>`; }).join('')}</div></div></section>`;
  };

  const aboutBand = () => `<section class="band abband" aria-labelledby="ab-h"><div><h2 id="ab-h">About Mathf5</h2><p class="purpose">Our purpose is to help every student from Grade 1 to Grade 10 understand maths, not just memorise it.</p>
    <div class="row"><a class="btn ghost" href="#about">Read more</a><a class="btn ghost" href="#contact-us">Contact us</a></div></div>
    <ul class="vals">${VALUES.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></section>`;

  /* Landing: a separate bundle (js is built from src-landing/) that loads only on the home page. Plain words show if it cannot load. */
  const landFallback = o => `<div class="land" data-cap="0" data-bg="0"><div class="land-ui"><div class="hbrand"><h1>${o.title}</h1><p class="slogan">${o.slogan}</p></div><section class="lpanel lead"><p class="lead-t">${o.lead}</p><div class="row">${o.buttons}</div></section></div></div>`;
  /* Data saver on, or a device with 2 GB of memory or less: skip the 1.7 MB 3D scene and show the plain hero. */
  const liteDevice = () => { const c = navigator.connection; return !!(c && c.saveData) || (navigator.deviceMemory && navigator.deviceMemory <= 2); };
  const mountLanding = (host, o) => {
    if (liteDevice()) { host.innerHTML = landFallback(o); return; }
    let ready = false;
    const wait = setTimeout(() => { if (!ready && host.isConnected) host.innerHTML = landFallback(o); }, 6000);
    import('../landing/landing.js?v=20261223d').then(() => {
      ready = true; clearTimeout(wait);
      if (!host.isConnected) return;
      M.land = window.MathfLanding.mount(host, o);
    }).catch(() => { clearTimeout(wait); if (host.isConnected) host.innerHTML = landFallback(o); });
  };

  const home = () => {
    const last = store.last && M.topics[store.last];
    const opts = { title: 'Mathf5', slogan: SLOGAN, lead: 'Visual lessons and unlimited practice for Grades 1 to 10. Free, with no sign-up.', buttons: `<a class="btn" href="#content">Start learning</a>${last ? `<a class="btn ghost" href="#topic-${last.id}">Continue: ${esc(last.title)}</a>` : ''}`, cta: '<a class="btn" href="#content">Start learning</a>' };
    show(`<div class="land-host" id="land-host"></div>
    ${reel()}${M.games.arcadeHtml()}${progressBand()}
    <section class="how"><h2>How a topic works</h2><ol>${[['Watch', 'A lesson plays the idea, one step at a time.'], ['Explore', 'Try it yourself with sliders, shapes or a worked example.'], ['Practise', 'Answer as many questions as you like, with hints and instant marking.']].map(([t, d], i) => `<li><span>${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
    ${aboutBand()}`, 'home');
    firstLanding = false; mountLanding($('#land-host'), opts);
    M.reelInit($('.reel'));
    M.games.arcadeInit($('.arcade'));
  };

  /* Content: every grade and how many topics it covers. */
  const content = () => {
    const total = Object.keys(M.topics).length;
    const card = g => { const st = gradeStats(g.g); return `<a class="gcard" href="#grade-${g.g}"><span class="gtop"><b>Grade ${g.g}</b><em>${st.n} topics</em></span>
      <span class="strands">${Object.entries(M.strands).map(([k, v]) => `<span>${v.name}<b>${g.topics.filter(t => t.s === k).length}</b></span>`).join('')}</span>
      ${st.p ? `<span class="done">${st.m} of ${st.n} mastered</span>` : ''}</a>`; };
    show(`<div class="phead"><h1>What you can learn</h1><p>${total} topics across ${M.grades.length} grades. Choose a grade to see its topics.</p></div>
    ${[['Primary', 1, 6], ['Lower secondary', 7, 9], ['IGCSE foundations', 10, 10]].map(([t, from, to]) => `<section class="stage"><h2>${t}</h2><div class="cards">${M.grades.slice(from - 1, to).map(card).join('')}</div></section>`).join('')}`, 'content');
  };

  /* ---------- contact form ---------- */
  const CONTACT_KINDS = [['question', 'A question'], ['mistake', 'A mistake in a lesson or question'], ['idea', 'An idea or suggestion'], ['other', 'Something else']];
  const MAXMSG = 1000;
  const contactForm = pre => `<h2 id="contact-h">Contact us</h2><p class="note">Questions, ideas or a mistake to report? We read every message. If you are under 13, please ask a parent or teacher to write for you.</p>
    <form id="contact" novalidate aria-labelledby="contact-h">
      <label for="c-kind">What is this about?<select id="c-kind" name="kind">${CONTACT_KINDS.map(([v, t]) => `<option value="${v}"${v === pre.kind ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      <label for="c-topic" id="c-topic-row"><span>Which topic? <span class="opt-note">(optional)</span></span><input id="c-topic" name="topic" value="${esc(pre.topic)}" maxlength="120" placeholder="For example: Adding fractions, Grade 5"></label>
      <div class="two"><label for="c-name">Your name<input id="c-name" name="name" autocomplete="name" maxlength="80" aria-describedby="c-name-e" required><span class="err" id="c-name-e"></span></label>
      <label for="c-email">Your email, so we can reply<input id="c-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="120" aria-describedby="c-email-e" required><span class="err" id="c-email-e"></span></label></div>
      <label for="c-msg">Your message<textarea id="c-msg" name="message" rows="6" maxlength="${MAXMSG}" aria-describedby="c-msg-e c-count" required></textarea><span class="err" id="c-msg-e"></span><span class="count" id="c-count" aria-live="off">0 / ${MAXMSG}</span></label>
      <label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
      ${CONTACT_API ? '<div class="ts-wrap"><div id="c-ts"></div><span class="err" id="c-ts-e" role="alert"></span></div>' : ''}
      <div class="crow"><button class="btn" id="c-send">Send message</button><p id="sent" class="note" role="status"></p></div>
      <p class="note">We use your name and email only to reply to you. Please do not include other personal details.</p></form>`;

  let tsLoad = null;           /* Cloudflare's check is loaded only when the contact form is on screen */
  const loadTurnstile = () => tsLoad || (tsLoad = new Promise((ok, no) => {
    if (window.turnstile) return ok(window.turnstile);
    const sc = document.createElement('script'); sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; sc.async = true;
    sc.onload = () => ok(window.turnstile); sc.onerror = () => { tsLoad = null; no(); }; document.head.appendChild(sc);
  }));
  const wireContact = () => {
    const f = $('#contact'); if (!f) return;
    const kind = f.elements.kind, tl = $('#c-topic-row'), msg = f.elements.message, cnt = $('#c-count'), out = $('#sent');
    const syncKind = () => { tl.hidden = kind.value === 'idea' || kind.value === 'other'; msg.placeholder = kind.value === 'mistake' ? 'What is wrong, and what should it say?' : kind.value === 'idea' ? 'What would make Mathf5 better for you?' : ''; };
    kind.onchange = syncKind; syncKind();
    let tsId = null, tsToken = '';
    if (CONTACT_API && $('#c-ts')) loadTurnstile().then(t => { tsId = t.render('#c-ts', { sitekey: TURNSTILE_SITEKEY, theme: 'auto', callback: k => { tsToken = k; $('#c-ts-e').textContent = ''; }, 'expired-callback': () => { tsToken = ''; }, 'error-callback': () => { tsToken = ''; } }); }).catch(() => { const e = $('#c-ts-e'); if (e) e.textContent = 'The security check could not load. Check your connection and reload the page.'; });
    msg.oninput = () => { cnt.textContent = `${msg.value.length} / ${MAXMSG}`; };
    const rules = { name: v => v.trim() ? '' : 'Write your name.', email: v => !v.trim() ? 'Write your email so we can reply.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'This email does not look right. It should look like name@example.com.', message: v => v.trim().length < 10 ? 'Write a few words so we can help. At least 10 letters.' : '' };
    const idOf = { name: 'c-name', email: 'c-email', message: 'c-msg' };
    const check = n => { const el = f.elements[n], e = rules[n](el.value), box = $('#' + idOf[n] + '-e'); box.textContent = e; if (e) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); return !e; };
    Object.keys(rules).forEach(n => { f.elements[n].onblur = () => { if (f.elements[n].value || f.elements[n].hasAttribute('aria-invalid')) check(n); }; f.elements[n].addEventListener('input', () => { if (f.elements[n].hasAttribute('aria-invalid')) check(n); }); });
    const text = d => `${CONTACT_KINDS.find(k => k[0] === d.kind)[1]}${d.topic ? ' (' + d.topic + ')' : ''}\n\n${d.message}\n\nFrom: ${d.name} <${d.email}>`;
    const fallback = d => {
      out.textContent = '';
      const t = document.createElement('span'); t.textContent = 'Your message was not sent, but it is still here. '; out.appendChild(t);
      if (CONTACT_EMAIL) { const a = document.createElement('a'); a.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Mathf5 message from ' + d.name)}&body=${encodeURIComponent(text(d))}`; a.textContent = 'Send it by email instead'; out.appendChild(a); out.appendChild(document.createTextNode(' or ')); }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'linkbtn'; b.textContent = 'copy the message'; b.onclick = () => { navigator.clipboard && navigator.clipboard.writeText(text(d)).then(() => { b.textContent = 'copied'; }, () => { b.textContent = 'could not copy'; }); }; out.appendChild(b);
    };
    f.onsubmit = async e => {
      e.preventDefault();
      const bad = Object.keys(rules).filter(n => !check(n)); if (!bad.length) out.textContent = ''; if (bad.length) { out.textContent = `Please fix ${bad.length === 1 ? 'the highlighted field' : bad.length + ' fields'} and send again.`; f.elements[bad[0]].focus(); return; }
      const d = { kind: kind.value, topic: f.elements.topic.value.trim(), name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), message: msg.value.trim() };
      if (f.elements.website.value) { done(); return; }   /* a robot filled the hidden field: pretend it worked */
      if (CONTACT_API) {
        if (!tsToken) { $('#c-ts-e').textContent = 'Please complete the check below the message, then send again.'; return; }
        const btn = $('#c-send'); btn.disabled = true; btn.textContent = 'Sending…'; out.textContent = '';
        try {
          const r = await fetch(CONTACT_API, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...d, turnstileToken: tsToken, website: f.elements.website.value }) });
          const j = await r.json().catch(() => ({}));
          if (r.ok && j.ok) { done(); return; }
          if (r.status >= 500 || !j.message) fallback(d);
          else { out.textContent = j.message; const fe = j.field && f.elements[j.field]; if (fe) fe.focus(); }
        } catch (_) { fallback(d); }
        btn.disabled = false; btn.textContent = 'Send message';
        if (window.turnstile && tsId !== null) { try { window.turnstile.reset(tsId); } catch (_) { } } tsToken = '';     /* each check works once */
        return;
      }
      if (!CONTACT_ENDPOINT && !WEB3FORMS_KEY && !CONTACT_EMAIL) { out.textContent = 'This form is not connected to an inbox yet, so nothing was sent. Your message is still here.'; return; }
      if (!CONTACT_ENDPOINT && !WEB3FORMS_KEY) { location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Mathf5 message from ' + d.name)}&body=${encodeURIComponent(text(d))}`; out.textContent = 'Your email app should open with the message ready. Press send there to finish.'; return; }
      const btn = $('#c-send'); btn.disabled = true; btn.textContent = 'Sending…'; out.textContent = '';
      try {
        const r = await fetch(WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...(WEB3FORMS_KEY ? { access_key: WEB3FORMS_KEY, from_name: 'Mathf5 website' } : {}), name: d.name, email: d.email, _replyto: d.email, subject: `Mathf5: ${CONTACT_KINDS.find(k => k[0] === d.kind)[1]}`, topic: d.topic, message: d.message }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.success === false) throw 0; done();
      } catch (_) { btn.disabled = false; btn.textContent = 'Send message'; fallback(d); }
    };
    const done = () => {
      const box = f.parentNode; box.innerHTML = `<h2 id="contact-h" tabindex="-1">Thank you</h2><p>Your message is on its way. We will reply to the email you gave us.</p><button class="btn ghost" id="again-msg">Write another message</button>`;
      const h = $('#contact-h'); h.focus(); $('#again-msg').onclick = () => { box.innerHTML = contactForm({ kind: 'question', topic: '' }); wireContact(); };
    };
  };

  const about = (pre = { kind: 'question', topic: '' }) => {
    show(`<div class="phead"><h1>About Mathf5</h1><p>Why we build it, and how to reach us.</p></div><div class="about"><section><h2>Our purpose</h2><p class="purpose">Our purpose is to help every student from Grade 1 to Grade 10 understand maths, not just memorise it.</p>
      ${VALUES.map(([t, d]) => `<div class="value"><h3>${t}</h3><p>${d}</p></div>`).join('')}</section>
      <section class="contact" id="contact-us">${contactForm(pre)}</section></div>`, 'about');
    wireContact();
  };

  /* ---------- search ---------- */
  let sidx = null;
  const searchIndex = () => sidx || (sidx = Object.values(M.topics).map(t => { const sn = M.strands[t.s].name; return { t, title: t.title.toLowerCase(), hay: `${t.title} ${sn} grade ${t.grade} g${t.grade} ${M.plain(String(t.learn || ''))}`.toLowerCase() }; }));
  const SUGGEST = ['fractions', 'percentages', 'area', 'algebra', 'angles', 'probability', 'times tables', 'equations'];
  const search = q0 => {
    show(`<div class="phead"><h1>Search topics</h1><p>Type what you want to learn. Results update as you type.</p></div>
      <form class="sform" role="search" id="sform"><label class="sr" for="sq">Search topics</label><input id="sq" type="search" autocomplete="off" spellcheck="false" placeholder="For example: fractions, area, grade 7" value="${esc(q0 || '')}"><label class="sr" for="sg">Grade</label><select id="sg"><option value="">All grades</option>${M.grades.map(g => `<option value="${g.g}">Grade ${g.g}</option>`).join('')}</select></form>
      <p class="note" id="scount" role="status" aria-live="polite"></p><div id="sres"></div>`, 'search');
    const inp = $('#sq'), gsel = $('#sg'), res = $('#sres'), cnt = $('#scount'); let shown = 30;
    const run = () => {
      const q = inp.value.trim().toLowerCase(), gr = gsel.value, toks = q.split(/\s+/).filter(Boolean);
      try { history.replaceState(null, '', q ? `#search?q=${encodeURIComponent(q)}` : '#search'); } catch (e) { }
      if (!toks.length && !gr) { cnt.textContent = ''; res.innerHTML = `<p class="note">Try one of these:</p><div class="sug">${SUGGEST.map(x => `<button type="button" class="chip2">${x}</button>`).join('')}</div>`; res.querySelectorAll('.chip2').forEach(b => b.onclick = () => { inp.value = b.textContent; shown = 30; run(); inp.focus(); }); return; }
      let hits = searchIndex().filter(x => (!gr || x.t.grade === +gr) && toks.every(k => x.hay.includes(k)));
      const score = x => { let n = 0; toks.forEach(k => { if (x.title.startsWith(k)) n += 6; else if (x.title.includes(' ' + k)) n += 4; else if (x.title.includes(k)) n += 3; else n += 1; }); return n; };
      hits = hits.map(x => [score(x), x]).sort((a, b) => b[0] - a[0] || a[1].t.grade - b[1].t.grade).map(a => a[1]);
      cnt.textContent = hits.length ? `${hits.length} topic${hits.length === 1 ? '' : 's'} found.` : 'No topics found.';
      if (!hits.length) { res.innerHTML = `<p>Nothing matches “${esc(q)}”. Try a simpler word, such as “fractions”, or remove the grade filter.</p>`; return; }
      res.innerHTML = `<ul class="sresults">${hits.slice(0, shown).map(({ t }) => { const s = M.strands[t.s]; return `<li><a class="tcard" style="--c:${s.color}" href="#topic-${t.id}">${ring(t.id, s.color)}<div><b>${esc(t.title)}</b><small>Grade ${t.grade} · ${s.name}${status(t.id) === 'mastered' ? ' · Mastered' : ''}</small></div></a></li>`; }).join('')}</ul>${hits.length > shown ? `<button type="button" class="btn ghost" id="smore">Show more (${hits.length - shown} left)</button>` : ''}`;
      const m = $('#smore'); if (m) m.onclick = () => { shown += 30; run(); };
    };
    inp.oninput = () => { shown = 30; run(); }; gsel.onchange = () => { shown = 30; run(); }; $('#sform').onsubmit = e => { e.preventDefault(); run(); };
    run(); inp.focus();
  };

  const gradePage = n => {
    const g = M.grades[n - 1]; if (!g) return content();
    const next = g.topics.find(t => status(t.id) !== 'mastered');
    show(`<a class="crumb" href="#content">← All grades</a><div class="ghead"><h1>Grade ${g.g}</h1><p>${g.stage}. ${g.blurb}</p></div>
    ${Object.entries(M.strands).map(([k, s]) => { const ts = g.topics.filter(t => t.s === k); if (!ts.length) return ''; return `<div class="strand" style="--c:${s.color}"><i></i>${s.icon} ${s.name}</div><div class="tgrid">${ts.map((t, i) => `<a class="tcard ${next === t ? 'next' : ''}" href="#topic-${t.id}" style="--c:${s.color};animation-delay:${i * 40}ms">${ring(t.id, s.color)}<div><b>${esc(t.title)}</b><small>${t.stretch ? 'Stretch · ' : ''}${status(t.id) === 'mastered' ? 'Mastered' : next === t ? 'Up next' : status(t.id) === 'learning' ? 'In progress' : 'Not started'}</small></div></a>`).join('')}</div>`; }).join('')}`, 'content');
  };

  const topicPage = (id, tab = 'learn') => {
    const t = M.topics[id]; if (!t) return home();
    store.last = id; save();
    const s = M.strands[t.s], g = M.grades[t.grade - 1];
    show(`<a class="crumb" href="#grade-${g.g}">← Grade ${g.g}</a><div class="thead"><span class="pill" style="background:${s.color}22;color:${s.color}">${s.icon} ${s.name}</span><h1 style="margin-top:10px">${esc(t.title)}</h1>${M.badge ? M.badge(id) : ''}${t.stretch ? `<p class="note">Stretch topic: ${t.stretch === 'IGCSE Extended' ? 'this is from the IGCSE Extended course.' : 'the Cambridge objectives introduce this later.'}</p>` : ''}</div>
    <div class="tabs"><button data-tab="learn" class="${tab === 'learn' ? 'on' : ''}">Learn</button><button data-tab="practice" class="${tab === 'practice' ? 'on' : ''}">Practise</button>${M.deep && M.deep[id] && M.deep[id].exam ? `<button data-tab="exam" class="${tab === 'exam' ? 'on' : ''}">Exam questions</button>` : ''}</div><div id="pane"></div><p class="note rep"><a href="#contact-us-mistake-${id}">Spotted a mistake on this page? Tell us.</a></p><div class="tspace"></div>`, 'content');
    M.tutor.mount({ topic: t, tab });
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { location.hash = `#topic-${id}${b.dataset.tab === 'practice' ? '-practice' : b.dataset.tab === 'exam' ? '-exam' : ''}`; });
    const pane = $('#pane');
    if (tab === 'learn') {
      M.learn(pane, t, () => { store.l = store.l || {}; if (!store.l[id]) { store.l[id] = 1; save(); } });
    } else if (tab === 'exam' && M.examTab) M.examTab(pane, t); else practice(t, pane);
  };

  /* ---------- practice ---------- */
  const practice = (t, pane) => {
    let i = 0, right = 0, q, answered, sel = '', startMaster = status(t.id) === 'mastered', streak = 0;
    const next = () => {
      if (i >= SESSION_LEN) return done();
      q = M.makeQuestion(t); answered = false; sel = ''; M.tutor.set({ q, answered: false });
      const choice = q.kind === 'choice';
      pane.innerHTML = `<div class="session"><div class="shead"><span class="chip">Question ${i + 1} of ${SESSION_LEN}</span><div class="prog"><i style="width:${i / SESSION_LEN * 100}%"></i></div><span class="chip">🔥 ${streak}</span></div>
      <div class="qtext">${q.prompt}</div>
      <div class="ans">${choice ? `<div class="opts">${q.options.map(o => `<button class="opt" data-v="${esc(o)}">${o}</button>`).join('')}</div>` : `<input type="text" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer" aria-label="Your answer">`}
      <button class="btn" id="chk">Check</button><button class="btn ghost" id="hint">Hint</button></div><div id="fb"></div></div>`;
      const chk = $('#chk'), fb = $('#fb');
      if (choice) pane.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (answered) return; sel = b.dataset.v; pane.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); });
      else $('#inp').focus();
      $('#hint').onclick = () => { if (!$('.hintbox')) fb.insertAdjacentHTML('afterbegin', `<div class="hintbox">💡 ${q.hint}</div>`); };
      const submit = () => {
        if (answered) { i++; return next(); }
        const raw = choice ? sel : $('#inp').value, r = M.mark(q, raw);
        if (r.empty) { fb.innerHTML = `<div class="feedback no">Type or pick an answer first.</div>`; return; }
        answered = true; M.tutor.set({ answered: true }); const r0 = rec(t.id); r0.n++; r0.h.push(r.ok ? 1 : 0); if (r0.h.length > 20) r0.h.shift();
        if (r.ok) { right++; streak++; store.xp += 10 + Math.min(streak, 5); } else streak = 0;
        save();
        fb.innerHTML = r.ok ? `<div class="feedback ok">✅ Correct! ${r.msg || ''}</div>` : `<div class="feedback no">❌ Not quite.${M.wrongBox(q, raw, r)}${M.tutor.on() ? '<button type="button" class="btn sm ghost" id="askwhy">Ask the helper why</button>' : ''}</div>`;
        const aw = $('#askwhy'); if (aw) aw.onclick = () => M.tutor.open(`I answered "${String(raw).trim().slice(0, 80)}" but it was not right. Can you help me see why?`, true);
        if (!r.ok) $('.session').classList.add('shake');
        chk.textContent = i === SESSION_LEN - 1 ? 'Finish' : 'Next →'; $('#hint').style.display = 'none';
        if (choice) pane.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (b.dataset.v === String(q.answer)) b.classList.add('sel'); });
        chk.focus();
      };
      chk.onclick = submit;
      /* Enter checks the answer. preventDefault stops the same keypress from also clicking the button that
         submit() has just moved focus to (which skipped the explanation), and a held key must not repeat. */
      if (!choice) $('#inp').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat) submit(); } };
    };
    const done = () => {
      const m = status(t.id) === 'mastered', g = M.grades[t.grade - 1], idx = g.topics.indexOf(t), nt = g.topics[idx + 1];
      if (right >= 8) confetti();
      pane.innerHTML = `<div class="session result"><div class="big">${right}/${SESSION_LEN}</div><h2>${right === 10 ? 'Perfect!' : right >= 8 ? 'Brilliant work!' : right >= 5 ? 'Good effort!' : 'Keep going!'}</h2><p>${m && !startMaster ? '🏆 You have <b>mastered</b> this topic!' : m ? 'Still mastered. Nice.' : `Mastery progress: ${pct(t.id)}%. Score ${MASTER}+ out of your last 10 answers to master it.`}</p><div class="row center"><button class="btn" id="again">Practise again</button><button class="btn ghost" id="learn">Review the lesson</button>${nt ? `<a class="btn ghost" href="#topic-${nt.id}">Next topic →</a>` : `<a class="btn ghost" href="#grade-${g.g}">Back to Grade ${g.g}</a>`}</div></div>`;
      $('#again').onclick = () => { i = 0; right = 0; streak = 0; startMaster = m; next(); }; $('#learn').onclick = () => location.hash = `#topic-${t.id}`;
    };
    next();
  };

  /* ---------- progress ---------- */
  const progress = () => {
    const rows = M.grades.map(g => { const s = gradeStats(g.g), [a, b] = gcol(g.g); return `<tr><td><a href="#grade-${g.g}"><b>Grade ${g.g}</b></a><br><span class="note">${g.stage}</span></td><td>${s.m} / ${s.n}</td><td style="--c1:${a};--c2:${b}"><div class="bar"><i style="width:${s.p}%"></i></div></td><td>${s.p}%</td></tr>`; }).join('');
    const weak = Object.keys(store.t).filter(id => M.topics[id] && store.t[id].h.length >= 3 && status(id) !== 'mastered').sort((a, b) => score(a) - score(b)).slice(0, 5);
    const acc = (() => { const all = Object.values(store.t).flatMap(r => r.h); return all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length * 100) : 0; })();
    show(`<div class="ghead"><h1>Progress report</h1><p>Saved on this device. A topic is mastered when ${MASTER} of the last 10 answers are right.</p></div>
    <div class="stats"><div class="stat"><b>${Object.keys(M.topics).filter(id => status(id) === 'mastered').length}</b><span>topics mastered</span></div><div class="stat"><b>${acc}%</b><span>recent accuracy</span></div><div class="stat"><b>${store.xp}</b><span>XP</span></div></div>
    <table class="stbl"><thead><tr><th>Grade</th><th>Mastered</th><th>Progress</th><th></th></tr></thead><tbody>${rows}</tbody></table>
    <div class="strand" style="--c:#E0457B"><i></i>Needs more practice</div>
    ${weak.length ? `<div class="tgrid">${weak.map(id => `<a class="tcard" style="--c:#E0457B" href="#topic-${id}-practice">${ring(id, '#E0457B')}<div><b>${esc(M.topics[id].title)}</b><small>Grade ${M.topics[id].grade}, ${score(id)}/10 recent</small></div></a>`).join('')}</div>` : '<p class="note">Nothing yet. Practise a few topics and weak spots will show up here.</p>'}
    <div class="strand" style="--c:#0B3F7C"><i></i>Your data</div>
    <div class="row"><button class="btn sm" id="exp">Download backup</button><label class="btn sm ghost">Restore backup<input type="file" id="imp" accept=".json" hidden></label><button class="btn sm danger" id="rst">Reset all progress</button></div><p class="note">Your progress never leaves this browser. Use a backup to move it to another device.</p>`, 'progress');
    const say = (m, bad) => { let n = $('#msg'); if (!n) { n = document.createElement('p'); n.id = 'msg'; $('#rst').closest('.row').after(n); } n.className = 'note'; n.style.color = bad ? 'var(--bad)' : 'var(--good)'; n.textContent = m; };
    $('#exp').onclick = () => {
      const txt = JSON.stringify(store);
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = 'mathf5-progress.json'; a.click(); } catch (e) { }
      navigator.clipboard && navigator.clipboard.writeText(txt).then(() => say('Backup downloaded and copied to the clipboard.'), () => say('Backup downloaded.'));
    };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(x => { try { const d = JSON.parse(x); if (!d.t) throw 0; store = d; save(); load(); progress(); say('Backup restored.'); } catch (_) { say('That file is not a Mathf5 backup.', true); } }); };
    let armed = false; $('#rst').onclick = () => { if (!armed) { armed = true; $('#rst').textContent = 'Tap again to confirm'; setTimeout(() => { armed = false; const b = $('#rst'); if (b) b.textContent = 'Reset all progress'; }, 4000); return; } try { localStorage.removeItem(KEY); } catch (e) { } store = {}; load(); progress(); say('Progress reset.'); };
  };

  if ($('.top .start')) M.fx.venom($('.top .start'));

  /* ---------- games ---------- */
  const gamesPage = () => show(M.games.listHtml(), 'games');
  const gamePage = id => { const g = M.games.byId[id]; if (!g) return gamesPage(); show(M.games.pageHtml(g), 'games'); M.games.open(g, $('#gamebox')); };

  /* ---------- router ---------- */
  const route = () => {
    const h = location.hash.replace(/^#/, ''); let m;
    if (M.games && M.games.stop) M.games.stop();
    if (!/^topic-/.test(h)) M.tutor.unmount();
    if ((m = h.match(/^grade-(\d+)$/))) gradePage(+m[1]); else if ((m = h.match(/^topic-(.+?)(-practice|-exam)?$/))) topicPage(m[1], m[2] === '-practice' ? 'practice' : m[2] === '-exam' ? 'exam' : 'learn'); else if (h === 'progress') progress(); else if (h === 'content') content(); else if (h === 'games') gamesPage(); else if ((m = h.match(/^game-([a-z]+)$/))) gamePage(m[1]);
    else if (/^search(\?|$)/.test(h)) search(decodeURIComponent((h.split('?q=')[1] || '').replace(/\+/g, ' ')));
    else if (h === 'about') about();
    else if ((m = h.match(/^contact-us(?:-(mistake)-(.+))?$/))) { const t = m && M.topics[m[2]]; about(t ? { kind: 'mistake', topic: `${t.title} (Grade ${t.grade})` } : undefined); if (innerWidth <= 760) $('#contact-us').scrollIntoView(); if (t) $('#c-msg').focus({ preventScroll: true }); }
    else home();
  };
  /* Keep the address tidy: the home page is just "/", never "/#". */
  const tidy = () => { if (location.href.endsWith('#')) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } } };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.brand');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (location.hash) { history.pushState(null, '', location.pathname + location.search); route(); }
    scrollTo(0, 0);
  });
  addEventListener('hashchange', () => { tidy(); route(); }); tidy(); route();
})();
