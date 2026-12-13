/* Drawing kit for the lesson videos: every function returns HTML or SVG that animates in on its own.
   Delays (--i) are in seconds. Scenes are written as M.X.S(narration, drawing, extraMilliseconds). */
(() => {
  const X = M.X = {};
  const P = '#8F79F2', K = '#FF6B9A', Y = '#FFE08A', G = '#5EE0A0', B = '#6CB6FF', O = '#FFA94D', W = '#FFFFFF';
  X.c = { P, K, Y, G, B, O, W };
  const f1 = n => +(+n).toFixed(2);
  const d = i => `style="--i:${f1(i || 0)}"`;
  const dark = c => c === Y || c === G || c === O || c === W ? '#17133A' : '#fff';
  let uid = 0;

  X.S = (say, html, extra) => ({ say, html: html || '', extra });
  X.svg = (w, h, inner, mw) => `<svg viewBox="0 0 ${w} ${h}" class="vsvg"${mw ? ` style="max-width:${mw}px"` : ''} aria-hidden="true">${inner}</svg>`;
  X.txt = (x, y, t, o = {}) => `<text${o.i != null ? ` class="enter" ${d(o.i)}` : ''} x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 16}" font-weight="${o.w || 700}" fill="${o.f || 'currentColor'}">${t}</text>`;
  X.line = (x1, y1, x2, y2, o = {}) => `<line ${o.nodraw ? '' : `class="edge" pathLength="1" ${d(o.i)}`} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || 'currentColor'}" stroke-width="${o.w || 3}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  X.poly = (pts, o = {}) => `<polygon class="enter" ${d(o.i)} points="${pts.map(p => p.map(f1).join(',')).join(' ')}" fill="${o.fill || 'rgba(143,121,242,.35)'}" stroke="${o.c || 'currentColor'}" stroke-width="${o.w == null ? 3 : o.w}" stroke-linejoin="round"/>`;
  X.rect = (x, y, w, h, o = {}) => `<rect class="enter" ${d(o.i)} x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r == null ? 4 : o.r}" fill="${o.fill || P}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}"/>`;
  X.dot = (x, y, o = {}) => `<circle class="dotp" ${d(o.i)} cx="${f1(x)}" cy="${f1(y)}" r="${o.r || 6}" fill="${o.fill || Y}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}"/>`;
  X.row = (...h) => `<div class="xrow">${h.join('')}</div>`;
  X.cap = (t, i = 0) => `<div class="xcap xr" ${d(i)}>${t}</div>`;
  X.stack = (...h) => `<div class="xstack">${h.join('')}</div>`;

  /* chips, cards, machine, table */
  X.chips = (list, o = {}) => `<div class="xchips">${list.map((t, k) => `<span class="xchip xr" ${d((o.from || 0) + k * (o.gap || .5))}${o.col ? ` style="--i:${f1((o.from || 0) + k * (o.gap || .5))};border-color:${o.col}"` : ''}>${t}</span>`).join('')}</div>`;
  X.cards = (list, o = {}) => `<div class="xcards${o.sm ? ' sm' : ''}">${list.map((t, k) => `${k && o.sep ? `<span class="xs xr" ${d((o.from || 0) + k * (o.gap || .6) - .2)}>${Array.isArray(o.sep) ? o.sep[k - 1] : o.sep}</span>` : ''}<span class="xc xr${o.hi === k ? ' hi' : ''}" ${d((o.from || 0) + k * (o.gap || .6))}>${t}</span>`).join('')}</div>`;
  X.table = (head, rows, o = {}) => `<table class="xt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, k) => `<tr class="xr${o.hi === k ? ' hi' : ''}" ${d((o.from || 0) + k * (o.gap || .7))}>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  X.machine = (rule, pairs, o = {}) => `<div class="xmachs">${pairs.map(([a, b], k) => `<div class="xmach xr" ${d((o.from || 0) + k * (o.gap || 1.1))}><span class="xb">${a}</span><span class="xarr">➜</span><span class="xm">${rule}</span><span class="xarr">➜</span><span class="xb out">${b}</span></div>`).join('')}</div>`;
  X.mix = (list, o = {}) => { let k = 0; return `<div class="grp">${list.map(([e, n]) => Array.from({ length: n }, () => `<span class="itm" style="--i:${f1((o.from || 0) + (k++) * (o.gap || .5))}">${e}</span>`).join('')).join('')}</div>`; };
  X.pict = (rows, o = {}) => { let k = 0; return `<div class="xpict">${rows.map(([l, n, e]) => `<div class="pr"><b>${l}</b><span>${Array.from({ length: n }, () => `<i class="itm" style="--i:${f1((o.from || 0) + (k++) * (o.gap || .3))}">${e}</i>`).join('')}</span></div>`).join('')}</div>`; };
  X.calendar = (title, startDay, days, o = {}) => { const hi = new Set(o.hi || []); const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; let cells = ''; for (let k = 0; k < startDay; k++) cells += '<i></i>'; for (let n = 1; n <= days; n++) cells += `<b class="${hi.has(n) ? 'on' : ''} xr" style="--i:${f1((o.from || 0) + (n - 1) * (o.gap || .08))}">${n}</b>`; return `<div class="xcal"><h5>${title}</h5><div class="xdays">${names.map(n => `<span>${n}</span>`).join('')}${cells}</div></div>`; };

  /* hundred square */
  X.hundred = (o = {}) => {
    const sets = o.sets || [[o.hi || [], o.col || P]]; const col = {}; sets.forEach(([a, c], si) => a.forEach((n, k) => { col[n] = [c, (o.from || 0) + si * (o.setgap || 0) + k * (o.gap == null ? .12 : o.gap)]; }));
    let s = ''; for (let n = 1; n <= 100; n++) { const r = Math.floor((n - 1) / 10), c = (n - 1) % 10, x = 10 + c * 30, y = 6 + r * 30, h = col[n]; s += h ? `<rect class="enter" ${d(h[1])} x="${x}" y="${y}" width="28" height="28" rx="5" fill="${h[0]}"/>` : `<rect x="${x}" y="${y}" width="28" height="28" rx="5" fill="rgba(255,255,255,.1)"/>`; if (o.nums !== false) s += `<text x="${x + 14}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="600" fill="${h ? dark(h[0]) : 'rgba(255,255,255,.75)'}">${n}</text>`; }
    return X.svg(320, 312, s, o.mw || 360);
  };

  /* cells from a text map: # purple, a pink, b yellow, c green, d blue, . empty */
  X.cells = (rows, o = {}) => {
    const u = o.u || Math.min(48, Math.floor(480 / Math.max(...rows.map(r => r.length))), Math.floor(230 / rows.length)), W2 = rows[0].length * u + 20, H2 = rows.length * u + 20, pal = { '#': P, a: K, b: Y, c: G, d: B, o: O }; let s = '', k = 0;
    rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === '.' || ch === ' ') return; const c = pal[ch] || P; s += `<rect class="enter" ${d((o.from || 0) + (k++) * (o.gap == null ? .12 : o.gap))} x="${10 + x * u}" y="${10 + y * u}" width="${u}" height="${u}" fill="${c}" stroke="rgba(23,19,58,.55)" stroke-width="2"/>`; if (o.count) s += `<text x="${10 + x * u + u / 2}" y="${10 + y * u + u / 2 + 5}" text-anchor="middle" font-size="${Math.min(18, u * .5)}" font-weight="700" fill="${dark(c)}">${k}</text>`; }));
    (o.extra || []).forEach(e => { s += e; });
    return X.svg(W2, H2, s, o.mw || Math.min(520, W2 * 1.6));
  };

  /* base-ten blocks */
  X.blocks = (h, t, u, o = {}) => {
    const wFlat = 64, wRod = 14, wUnit = 14, gap = 14; let x = 8; const parts = []; const from = o.from || 0; let k = 0;
    for (let i = 0; i < h; i++) { parts.push(`<g class="enter" ${d(from + (k++) * .35)}><rect x="${x}" y="30" width="${wFlat}" height="${wFlat}" rx="4" fill="${B}" stroke="#17133A" stroke-width="2"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(j => `<line x1="${x + j * 6.4}" y1="30" x2="${x + j * 6.4}" y2="${30 + wFlat}" stroke="rgba(23,19,58,.35)"/><line x1="${x}" y1="${30 + j * 6.4}" x2="${x + wFlat}" y2="${30 + j * 6.4}" stroke="rgba(23,19,58,.35)"/>`).join('')}</g>`); x += wFlat + 8; }
    if (h) x += gap;
    for (let i = 0; i < t; i++) { parts.push(`<g class="enter" ${d(from + (k++) * .35)}><rect x="${x}" y="30" width="${wRod}" height="${wFlat}" rx="3" fill="${G}" stroke="#17133A" stroke-width="2"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(j => `<line x1="${x}" y1="${30 + j * 6.4}" x2="${x + wRod}" y2="${30 + j * 6.4}" stroke="rgba(23,19,58,.35)"/>`).join('')}</g>`); x += wRod + 6; }
    if (t) x += gap;
    for (let i = 0; i < u; i++) { const c = i % 5, r = Math.floor(i / 5); parts.push(`<rect class="enter" ${d(from + (k++) * .35)} x="${x + c * (wUnit + 4)}" y="${30 + r * (wUnit + 4)}" width="${wUnit}" height="${wUnit}" rx="3" fill="${Y}" stroke="#17133A" stroke-width="2"/>`); }
    const wUnits = u ? Math.min(u, 5) * (wUnit + 4) : 0, total = x + wUnits + 8;
    return X.svg(Math.max(total, 120), 110, parts.join('') + (o.labels ? `${h ? X.txt(8 + (h * (wFlat + 8)) / 2, 18, `${h} hundred${h > 1 ? 's' : ''}`, { s: 13, f: B, i: from + .2 }) : ''}` : ''), Math.min(560, Math.max(total, 120) * 1.5));
  };

  /* number line that handles steps, decimals, negatives, intervals, jumps */
  X.nl = (min, max, o = {}) => {
    const Wd = 560, step = o.step || 1, every = o.every || 1, x = v => 24 + (v - min) / (max - min) * (Wd - 48), dec = (String(step).split('.')[1] || '').length, id = 'xah' + (uid++);
    const col = o.color || P; let s = `<defs><marker id="${id}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${col}"/></marker></defs><line x1="10" y1="70" x2="${Wd - 10}" y2="70" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    let n = 0; for (let v = min; v <= max + 1e-9; v += step, n++) { const val = f1(v), lab = o.labels && o.labels[val] != null ? o.labels[val] : (n % every === 0 ? (dec ? val.toFixed(dec) : val) : ''); s += `<line x1="${x(v)}" y1="${lab !== '' ? 60 : 64}" x2="${x(v)}" y2="${lab !== '' ? 80 : 76}" stroke="currentColor" stroke-width="2"/>`; if (lab !== '') s += `<text x="${x(v)}" y="100" text-anchor="middle" font-size="${o.fs || 14}" fill="currentColor">${lab}</text>`; }
    if (o.range) { const [lo, hi, lop, hip] = o.range, a = lo == null ? 10 : x(lo), b = hi == null ? Wd - 10 : x(hi); s += `<line class="edge" pathLength="1" ${d(o.from || 0)} x1="${a}" y1="70" x2="${b}" y2="70" stroke="${col}" stroke-width="9" stroke-linecap="butt"/>`; if (lo != null) s += `<circle class="dotp" ${d((o.from || 0) + .8)} cx="${a}" cy="70" r="9" fill="${lop ? '#2a2358' : col}" stroke="${col}" stroke-width="3"/>`; if (hi != null) s += `<circle class="dotp" ${d((o.from || 0) + 1)} cx="${b}" cy="70" r="9" fill="${hip ? '#2a2358' : col}" stroke="${col}" stroke-width="3"/>`; if (lo == null) s += `<path d="M18 62 L6 70 L18 78z" fill="${col}"/>`; if (hi == null) s += `<path d="M${Wd - 18} 62 L${Wd - 6} 70 L${Wd - 18} 78z" fill="${col}"/>`; }
    (o.jumps || []).forEach(([a, b, lab, c], k) => { const mid = (x(a) + x(b)) / 2, i = (o.from || 0) + k * 1.3; s += `<path class="arc" ${d(i)} d="M${x(a)} 58 Q${mid} ${o.up ? 6 : 14} ${x(b)} 58" fill="none" stroke="${c || col}" stroke-width="3.5" stroke-linecap="round" marker-end="url(#${id})"/>`; if (lab != null) s += X.txt(mid, o.up ? 22 : 30, lab, { s: 15, f: c || Y, i: i + .6 }); });
    (o.marks || []).forEach(([v, c, lab], k) => { const i = (o.from || 0) + (o.jumps ? o.jumps.length * 1.3 : 0) + k * .8; s += `<circle class="dotp" ${d(i)} cx="${x(v)}" cy="70" r="10" fill="${c || Y}"/>`; if (lab != null) s += X.txt(x(v), 44, lab, { s: 15, f: c || Y, i: i + .3 }); });
    return X.svg(Wd, 120, s);
  };

  /* fraction bars: rows of [numerator, denominator, colour] */
  X.fbars = (rows, o = {}) => {
    const w = 400, x0 = 96, h = 36, g = 16; let s = '';
    rows.forEach(([n, dn, c], r) => { const y = 8 + r * (h + g), i = (o.from || 0) + r * (o.gap || 1.2); s += X.txt(40, y + h / 2 + 6, o.names ? o.names[r] : `${n}/${dn}`, { s: 20, i }); for (let k = 0; k < dn; k++) s += `<rect class="enter" ${d(i + k * .08)} x="${x0 + k * w / dn}" y="${y}" width="${w / dn - 2}" height="${h}" rx="5" fill="${k < n ? (c || [P, K, Y, G, B][r % 5]) : 'rgba(255,255,255,.12)'}" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/>`; });
    return X.svg(510, 16 + rows.length * (h + g), s);
  };

  /* bar chart */
  X.bars = (data, o = {}) => {
    const Wd = 520, H = 210, n = data.length, mx = o.max || Math.max(...data.map(a => a[1])), stp = o.step || (mx <= 10 ? 2 : mx <= 20 ? 5 : mx <= 50 ? 10 : Math.pow(10, Math.floor(Math.log10(mx))) / (mx / Math.pow(10, Math.floor(Math.log10(mx))) < 3 ? 2 : 1)), top = 20, base = H - 46, step = (Wd - 70) / n, bw = Math.min(56, step - 12); let s = '';
    for (let v = 0; v <= mx + 1e-9; v += stp) { const y = base - v / mx * (base - top); s += `<line x1="54" y1="${y}" x2="${Wd - 8}" y2="${y}" stroke="rgba(255,255,255,.2)"/><text x="48" y="${y + 5}" text-anchor="end" font-size="13" fill="currentColor">${v}</text>`; }
    data.forEach(([l, v, c], k) => { const bx = 62 + k * step + (step - bw) / 2, bh = v / mx * (base - top), i = (o.from || 0) + k * .5; s += `<rect class="xgrow" ${d(i)} x="${bx}" y="${base - bh}" width="${bw}" height="${bh}" rx="4" fill="${c || [P, K, B, G, O, Y][k % 6]}"/>`; if (o.vals !== false) s += X.txt(bx + bw / 2, base - bh - 6, v, { s: 14, i: i + .6 }); s += `<text x="${bx + bw / 2}" y="${base + 20}" text-anchor="middle" font-size="${n > 6 ? 11 : 14}" fill="currentColor">${l}</text>`; });
    if (o.title) s += X.txt(Wd / 2, H - 4, o.title, { s: 14, f: Y });
    return X.svg(Wd, H, s);
  };

  /* general graph */
  X.plot = (o = {}) => {
    const Wd = o.w || 420, H = o.h || 300, m = 40, x0 = o.xmin == null ? -5 : o.xmin, x1 = o.xmax == null ? 5 : o.xmax, y0 = o.ymin == null ? -5 : o.ymin, y1 = o.ymax == null ? 5 : o.ymax, gx = o.gx || 1, gy = o.gy || 1, id = 'xc' + (uid++);
    const X_ = v => m + (v - x0) / (x1 - x0) * (Wd - m - 12), Y_ = v => H - m - (v - y0) / (y1 - y0) * (H - m - 12); let s = `<clipPath id="${id}"><rect x="${m}" y="12" width="${Wd - m - 12}" height="${H - m - 12}"/></clipPath>`;
    for (let v = Math.ceil(x0 / gx) * gx; v <= x1 + 1e-9; v += gx) s += `<line x1="${X_(v)}" y1="12" x2="${X_(v)}" y2="${H - m}" stroke="rgba(255,255,255,.14)"/>`;
    for (let v = Math.ceil(y0 / gy) * gy; v <= y1 + 1e-9; v += gy) s += `<line x1="${m}" y1="${Y_(v)}" x2="${Wd - 12}" y2="${Y_(v)}" stroke="rgba(255,255,255,.14)"/>`;
    const ax = x0 <= 0 && x1 >= 0 ? X_(0) : m, ay = y0 <= 0 && y1 >= 0 ? Y_(0) : H - m; s += `<line x1="${m}" y1="${ay}" x2="${Wd - 12}" y2="${ay}" stroke="currentColor" stroke-width="2.5"/><line x1="${ax}" y1="12" x2="${ax}" y2="${H - m}" stroke="currentColor" stroke-width="2.5"/>`;
    const lx = o.lx || gx, ly = o.ly || gy;
    for (let v = Math.ceil(x0 / lx) * lx; v <= x1 + 1e-9; v += lx) if (Math.abs(v) > 1e-9 || ax === m) s += `<text x="${X_(v)}" y="${ay + 16 > H - 8 ? H - 8 : ay + 16}" text-anchor="middle" font-size="11" fill="currentColor">${f1(v)}</text>`;
    for (let v = Math.ceil(y0 / ly) * ly; v <= y1 + 1e-9; v += ly) if (Math.abs(v) > 1e-9 || ay === H - m) s += `<text x="${ax - 6}" y="${Y_(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${f1(v)}</text>`;
    if (o.xl) s += X.txt(Wd / 2, H - 4, o.xl, { s: 13, f: Y }); if (o.yl) s += `<text x="12" y="${H / 2}" transform="rotate(-90 12 ${H / 2})" text-anchor="middle" font-size="13" font-weight="700" fill="${Y}">${o.yl}</text>`;
    (o.fns || []).forEach((fn, k) => { const pts = []; for (let i = 0; i <= 160; i++) { const xv = x0 + (x1 - x0) * i / 160, yv = fn.f(xv); if (isFinite(yv)) pts.push(`${f1(X_(xv))},${f1(Y_(Math.max(y0 - 50, Math.min(y1 + 50, yv))))}`); } s += `<polyline class="edge" pathLength="1" ${d((o.from || 0) + k * 1.2 + (fn.i || 0))} clip-path="url(#${id})" points="${pts.join(' ')}" fill="none" stroke="${fn.c || [Y, K, G, B][k % 4]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"${fn.dash ? ' stroke-dasharray="8 6"' : ''}/>`; });
    (o.segs || []).forEach(([a, b, c2, e, col, i], k) => { s += X.line(X_(a), Y_(b), X_(c2), Y_(e), { c: col || Y, w: 4, i: i == null ? (o.from || 0) + k * .9 : i }); });
    (o.pts || []).forEach(([a, b, col, lab, i], k) => { const t = i == null ? (o.from || 0) + 1 + k * .45 : i; s += X.dot(X_(a), Y_(b), { fill: col || K, r: 6, i: t }); if (lab) s += X.txt(X_(a) + 9, Y_(b) - 9, lab, { s: 13, a: 'start', f: col || K, i: t + .2 }); });
    (o.labels || []).forEach(([a, b, t, col, i]) => { s += X.txt(X_(a), Y_(b), t, { s: 14, f: col || Y, i: i == null ? (o.from || 0) + 2 : i }); });
    return X.svg(Wd, H, s, o.mw || 440);
  };

  /* clock */
  X.clock = (h, m, o = {}) => {
    const c = 110, r = 92; let s = `<circle cx="${c}" cy="${c}" r="${r}" fill="rgba(255,255,255,.1)" stroke="currentColor" stroke-width="4"/>`;
    for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, l = k % 5 ? 4 : 9; s += `<line x1="${c + (r - 3) * Math.sin(a)}" y1="${c - (r - 3) * Math.cos(a)}" x2="${c + (r - 3 - l) * Math.sin(a)}" y2="${c - (r - 3 - l) * Math.cos(a)}" stroke="currentColor" stroke-width="${k % 5 ? 1 : 2.5}"/>`; }
    for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; s += `<text x="${c + 68 * Math.sin(a)}" y="${c - 68 * Math.cos(a) + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${k}</text>`; if (o.five) s += `<text x="${c + 106 * Math.sin(a)}" y="${c - 106 * Math.cos(a) + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="${Y}">${k * 5 === 60 ? 0 : k * 5}</text>`; }
    const ma = m * 6 * Math.PI / 180, ha = ((h % 12) * 30 + m * .5) * Math.PI / 180;
    s += X.line(c, c, c + 50 * Math.sin(ha), c - 50 * Math.cos(ha), { c: K, w: 7, i: o.from == null ? .3 : o.from }) + X.line(c, c, c + 76 * Math.sin(ma), c - 76 * Math.cos(ma), { c: Y, w: 4.5, i: (o.from || 0) + 1 }) + `<circle cx="${c}" cy="${c}" r="6" fill="currentColor"/>`;
    return X.svg(220, 220, s, o.mw || 230);
  };

  /* flat shapes (names are drawn in a 100 x 90 cell) */
  const SH = { triangle: [[50, 8], [92, 80], [8, 80]], square: [[18, 14], [82, 14], [82, 78], [18, 78]], rectangle: [[6, 24], [94, 24], [94, 68], [6, 68]], pentagon: [[50, 6], [92, 36], [76, 82], [24, 82], [8, 36]], hexagon: [[28, 8], [72, 8], [94, 45], [72, 82], [28, 82], [6, 45]], octagon: [[34, 6], [66, 6], [92, 32], [92, 64], [66, 86], [34, 86], [8, 64], [8, 32]], rhombus: [[50, 6], [94, 45], [50, 84], [6, 45]], kite: [[50, 4], [86, 34], [50, 86], [14, 34]], parallelogram: [[26, 22], [96, 22], [74, 70], [4, 70]], trapezium: [[30, 20], [70, 20], [94, 70], [6, 70]], 'right triangle': [[14, 12], [14, 80], [88, 80]] };
  X.shapes = (list, o = {}) => {
    const n = list.length, cw = 112, Wd = Math.max(n, 1) * cw; let s = '';
    list.forEach((nm, k) => { const ox = k * cw + 6, i = (o.from || 0) + k * (o.gap || .9), col = (o.cols || [P, K, G, B, O, Y])[k % 6]; if (nm === 'circle' || nm === 'oval') s += `<${'ellipse'} class="enter" ${d(i)} cx="${ox + 50}" cy="48" rx="${nm === 'oval' ? 46 : 40}" ry="${nm === 'oval' ? 30 : 40}" fill="${col}" fill-opacity=".45" stroke="currentColor" stroke-width="3"/>`; else if (nm === 'star') s += X.poly(Array.from({ length: 10 }, (_, j) => { const a = j * Math.PI / 5 - Math.PI / 2, r = j % 2 ? 18 : 44; return [ox + 50 + r * Math.cos(a), 50 + r * Math.sin(a)]; }), { i, fill: col + '77' }); else s += X.poly(SH[nm].map(([a, b]) => [ox + a, b]), { i, fill: col + '77' }); s += X.txt(ox + 50, 112, (o.names || list)[k], { s: 14, i: i + .4 }); });
    return X.svg(Wd, 124, s, Math.min(560, Wd * 1.3));
  };
  X.regular = (n, o = {}) => {
    const cx = 100, cy = 92, r = 70, off = n === 4 ? Math.PI / 4 : 0, pts = Array.from({ length: n }, (_, k) => [cx + r * Math.sin(k * 2 * Math.PI / n + off), cy - r * Math.cos(k * 2 * Math.PI / n + off)]); let s = X.poly(pts, { i: o.from || 0, fill: (o.col || P) + '66' });
    if (o.count !== false) pts.forEach((p, k) => { const q = pts[(k + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - cx, dy = my - cy, l = Math.hypot(dx, dy); s += X.txt(mx + dx / l * 15, my + dy / l * 15 + 5, k + 1, { s: 14, f: Y, i: (o.from || 0) + .8 + k * .45 }); });
    if (o.axes) pts.forEach((p, k) => { const q = n % 2 ? [(pts[(k + (n + 1) / 2 | 0) % n][0] + pts[(k + (n - 1) / 2 | 0) % n][0]) / 2, (pts[(k + (n + 1) / 2 | 0) % n][1] + pts[(k + (n - 1) / 2 | 0) % n][1]) / 2] : null; if (n % 2 ? true : k < n / 2) { const e = n % 2 ? q : pts[k + n / 2]; s += X.line(p[0], p[1], e[0], e[1], { c: Y, w: 2.5, dash: '6 5', i: (o.from || 0) + 1 + k * .6 }); } });
    if (o.axes && n % 2 === 0) for (let k = 0; k < n / 2; k++) { const a = pts[k], b = pts[(k + 1) % n], c2 = pts[k + n / 2], e = pts[(k + 1 + n / 2) % n], m1 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m2 = [(c2[0] + e[0]) / 2, (c2[1] + e[1]) / 2]; s += X.line(m1[0], m1[1], m2[0], m2[1], { c: Y, w: 2.5, dash: '6 5', i: (o.from || 0) + 1 + (n / 2 + k) * .6 }); }
    return X.svg(200, 184, s, o.mw || 240);
  };

  /* solid shapes as picture tiles */
  X.tiles = (list, o = {}) => `<div class="xtiles">${list.map(([e, n, sub], k) => `<div class="xtile xr" ${d((o.from || 0) + k * (o.gap || .9))}><span>${e}</span><b>${n}</b>${sub ? `<small>${sub}</small>` : ''}</div>`).join('')}</div>`;

  /* isometric cuboid. o.hi: 'face' | 'edge' | 'vertex' | 'units' | 'dims' */
  X.cuboid = (l, w, h, o = {}) => {
    const sx = (x, y) => (x - y) * .866, sy = (x, y, z) => (x + y) * .5 - z, pts = [[0, 0, 0], [l, 0, 0], [l, w, 0], [0, w, 0], [0, 0, h], [l, 0, h], [l, w, h], [0, w, h]], all = pts.map(p => [sx(p[0], p[1]), sy(p[0], p[1], p[2])]);
    const minx = Math.min(...all.map(a => a[0])), maxx = Math.max(...all.map(a => a[0])), miny = Math.min(...all.map(a => a[1])), maxy = Math.max(...all.map(a => a[1])), Wd = 360, H = 250, u = Math.min((Wd - 100) / (maxx - minx), (H - 70) / (maxy - miny)), ox = Wd / 2 - (minx + maxx) / 2 * u, oy = H / 2 - (miny + maxy) / 2 * u + 4;
    const P2 = (x, y, z) => [ox + sx(x, y) * u, oy + sy(x, y, z) * u]; let s = '';
    const face = (q, c, i) => X.poly(q.map(p => P2(...p)), { fill: c, i, c: '#fff', w: 2.5 });
    const top = [[0, 0, h], [l, 0, h], [l, w, h], [0, w, h]], right = [[l, 0, 0], [l, w, 0], [l, w, h], [l, 0, h]], left = [[0, w, 0], [l, w, 0], [l, w, h], [0, w, h]];
    const hi = o.hi, fc = hi === 'face' ? [P + 'bb', P + '55', P + '55'] : hi === 'volume' ? ['rgba(255,224,138,.55)', 'rgba(143,121,242,.5)', 'rgba(108,182,255,.5)'] : [P + '99', K + '88', B + '88'];
    if (hi === 'hidden') s += [[0, 0, 0, 0, 0, h], [0, 0, 0, l, 0, 0], [0, 0, 0, 0, w, 0]].map(e => X.line(...P2(e[0], e[1], e[2]), ...P2(e[0] + e[3], e[1] + e[4], e[2] + e[5]), { c: Y, w: 2, dash: '5 5', i: .3 })).join('');
    s += face(left, fc[1], 0) + face(right, fc[2], .3) + face(top, fc[0], .6);
    if (hi === 'units' || hi === 'volume') { for (let i = 1; i < l; i++) { s += X.line(...P2(i, 0, h), ...P2(i, w, h), { c: '#fff', w: 1.2, nodraw: 1 }) + X.line(...P2(i, w, 0), ...P2(i, w, h), { c: '#fff', w: 1.2, nodraw: 1 }); } for (let j = 1; j < w; j++) { s += X.line(...P2(0, j, h), ...P2(l, j, h), { c: '#fff', w: 1.2, nodraw: 1 }) + X.line(...P2(l, j, 0), ...P2(l, j, h), { c: '#fff', w: 1.2, nodraw: 1 }); } for (let k = 1; k < h; k++) { s += X.line(...P2(0, w, k), ...P2(l, w, k), { c: '#fff', w: 1.2, nodraw: 1 }) + X.line(...P2(l, 0, k), ...P2(l, w, k), { c: '#fff', w: 1.2, nodraw: 1 }); } }
    if (hi === 'vertex') [[0, 0, h], [l, 0, h], [l, w, h], [0, w, h], [l, 0, 0], [l, w, 0], [0, w, 0], [0, 0, 0]].forEach((p, k) => { const q = P2(...p); s += X.dot(q[0], q[1], { r: 7, fill: k < 7 ? Y : 'rgba(255,224,138,.35)', i: 1 + k * .6 }); });
    if (hi === 'edge') [[[0, 0, h], [l, 0, h]], [[l, 0, h], [l, w, h]], [[l, w, h], [0, w, h]], [[0, w, h], [0, 0, h]], [[l, 0, 0], [l, w, 0]], [[0, w, 0], [l, w, 0]], [[l, 0, 0], [l, 0, h]], [[l, w, 0], [l, w, h]], [[0, w, 0], [0, w, h]]].forEach((e, k) => { s += X.line(...P2(...e[0]), ...P2(...e[1]), { c: Y, w: 5, i: 1 + k * .55 }); });
    if (hi === 'dims' || o.dims) { const a = P2(0, w, 0), b = P2(l, w, 0), c = P2(l, 0, 0), e = P2(l, w, h), tt = (p, q, t, dx, dy, i) => X.txt((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, t, { s: 17, f: Y, i }); s += tt(a, b, o.dims ? o.dims[0] : 'length', -16, 18, 1.5) + tt(b, c, o.dims ? o.dims[1] : 'width', 24, 18, 2.4) + tt(b, e, o.dims ? o.dims[2] : 'height', 28, 6, 3.3); }
    return X.svg(Wd, H, s, o.mw || 380);
  };

  /* angles */
  X.angle = (deg, o = {}) => {
    const vx = 70, vy = 82, L = 66, r = o.r || 30, rad = deg * Math.PI / 180, ex = vx + L * Math.cos(rad), ey = vy - L * Math.sin(rad), col = o.col || Y; let s = X.line(vx, vy, vx + L, vy, { w: 4, i: o.from || 0 }) + X.line(vx, vy, ex, ey, { w: 4, i: (o.from || 0) + .6 });
    if (deg === 90) s += `<path class="enter" ${d((o.from || 0) + 1.3)} d="M${vx + 18} ${vy} L${vx + 18} ${vy - 18} L${vx} ${vy - 18}" fill="none" stroke="${col}" stroke-width="3"/>`; else if (deg === 180) s += `<path class="arc" ${d((o.from || 0) + 1.3)} d="M${vx + r} ${vy} A${r} ${r} 0 0 0 ${vx - r} ${vy}" fill="none" stroke="${col}" stroke-width="4"/>`; else s += `<path class="arc" ${d((o.from || 0) + 1.3)} d="M${vx + r} ${vy} A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${vx + r * Math.cos(rad)} ${vy - r * Math.sin(rad)}" fill="none" stroke="${col}" stroke-width="4"/>`;
    const ma = rad / 2, tx = vx + (r + 26) * Math.cos(ma) + (deg === 180 ? 0 : 0), ty = vy - (r + 26) * Math.sin(ma) + 5; s += X.txt(deg === 180 ? vx : tx, deg === 180 ? vy - r - 12 : ty, o.label || deg + '°', { s: 17, f: col, i: (o.from || 0) + 1.8 }) + X.dot(vx, vy, { r: 4, fill: '#fff', i: o.from || 0 });
    if (o.name) s += X.txt(vx + 20, 152, o.name, { s: 15, i: (o.from || 0) + 2.2 });
    return X.svg(150, 160, s, o.mw || 200);
  };
  X.angles = (list, o = {}) => X.row(...list.map(([deg, name], k) => X.angle(deg, { name, from: (o.from || 0) + k * 2.2, label: o.nolabel ? '' : undefined, mw: 170 })));

  /* mirror and symmetry */
  X.mirror = (pts, o = {}) => {
    const Wd = 520, H = 220, ax = Wd / 2, vert = o.axis !== 'h', M_ = p => vert ? [Wd - p[0], p[1]] : [p[0], H - p[1]]; let s = X.line(vert ? ax : 10, vert ? 8 : H / 2, vert ? ax : Wd - 10, vert ? H - 8 : H / 2, { c: Y, w: 3, dash: '8 6', i: 0 });
    s += X.poly(pts, { i: .4, fill: P + '99' }); (o.link || [0]).forEach((k, j) => { const a = pts[k], b = M_(a); s += X.line(a[0], a[1], b[0], b[1], { c: 'rgba(255,255,255,.55)', w: 1.8, dash: '3 5', i: 1.4 + j * .5 }) + X.dot(a[0], a[1], { r: 4, i: 1.2, fill: Y }); });
    s += X.poly(pts.map(M_), { i: 2.4, fill: K + '99' });
    return X.svg(Wd, H, s);
  };
  X.circle = (show, o = {}) => {
    const cx = 180, cy = 110, r = 84, rad = a => a * Math.PI / 180, pt = a => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))]; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(143,121,242,.18)" stroke="currentColor" stroke-width="3.5"/>`, i = 0; const nx = () => (i += 1.4) - 1.4;
    show.forEach(k => { const t = (o.from || 0) + nx(); if (k === 'centre') s += X.dot(cx, cy, { r: 6, i: t }) + X.txt(cx - 6, cy + 20, 'centre', { s: 13, a: 'end', i: t + .2 });
      if (k === 'radius') { const p = pt(35); s += X.line(cx, cy, p[0], p[1], { c: K, w: 4, i: t }) + X.txt(p[0] + 8, p[1] - 4, 'radius', { s: 14, f: K, a: 'start', i: t + .6 }); }
      if (k === 'diameter') { const a = pt(200), b = pt(20); s += X.line(a[0], a[1], b[0], b[1], { c: Y, w: 4, i: t }) + X.txt(a[0] - 8, a[1] + 20, 'diameter', { s: 14, f: Y, a: 'end', i: t + .6 }); }
      if (k === 'chord') { const a = pt(150), b = pt(290); s += X.line(a[0], a[1], b[0], b[1], { c: G, w: 4, i: t }) + X.txt(cx, pt(290)[1] + 22, 'chord', { s: 14, f: G, i: t + .6 }); }
      if (k === 'arc') { const a = pt(60), b = pt(120); s += `<path class="arc" ${d(t)} d="M${a[0]} ${a[1]} A${r} ${r} 0 0 0 ${b[0]} ${b[1]}" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/>` + X.txt(cx, cy - r - 12, 'arc', { s: 14, f: O, i: t + .6 }); }
      if (k === 'sector') { const a = pt(10), b = pt(70); s += `<path class="enter" ${d(t)} d="M${cx} ${cy} L${a[0]} ${a[1]} A${r} ${r} 0 0 0 ${b[0]} ${b[1]} Z" fill="${B}aa" stroke="#fff" stroke-width="2.5"/>` + X.txt(cx + 52, cy - 26, 'sector', { s: 14, i: t + .6 }); }
      if (k === 'segment') { const a = pt(215), b = pt(325); s += `<path class="enter" ${d(t)} d="M${a[0]} ${a[1]} A${r} ${r} 0 0 0 ${b[0]} ${b[1]} Z" fill="${G}aa" stroke="#fff" stroke-width="2.5"/>` + X.txt(cx, cy + 66, 'segment', { s: 14, i: t + .6 }); }
      if (k === 'tangent') { const p = pt(0); s += X.line(p[0], p[1] - 70, p[0], p[1] + 70, { c: K, w: 4, i: t }) + X.txt(p[0] + 8, p[1] - 76, 'tangent', { s: 14, f: K, a: 'start', i: t + .6 }); }
      if (k === 'circumference') s += `<circle class="edge" pathLength="1" ${d(t)} cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${Y}" stroke-width="7"/>` + X.txt(cx, cy - 2, 'circumference', { s: 14, f: Y, i: t + .8 }); });
    return X.svg(380, 220, s, o.mw || 400);
  };

  /* compass rose */
  X.compass = (n8, o = {}) => {
    const c = 110, r = 80; let s = `<circle cx="${c}" cy="${c}" r="${r}" fill="rgba(255,255,255,.08)" stroke="currentColor" stroke-width="3"/>`; const dirs = n8 ? ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] : ['N', 'E', 'S', 'W'];
    dirs.forEach((dn, k) => { const a = (n8 ? k * 45 : k * 90) * Math.PI / 180, on = o.hi === dn, i = (o.from || 0) + k * .55, long = dn.length === 1; s += X.line(c, c, c + (r - 6) * Math.sin(a), c - (r - 6) * Math.cos(a), { c: on ? K : (long ? Y : 'rgba(255,255,255,.55)'), w: long ? 5 : 3, i }) + X.txt(c + (r + 18) * Math.sin(a), c - (r + 18) * Math.cos(a) + 6, dn, { s: long ? 20 : 15, f: on ? K : (long ? Y : '#fff'), i: i + .3 }); });
    return X.svg(220, 220, s, o.mw || 250);
  };

  /* probability helpers */
  X.pscale = (marks, o = {}) => {
    const x = v => 40 + v * 480; let s = `<line x1="30" y1="70" x2="530" y2="70" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`;
    marks.forEach(([v, lab, c, sub], k) => { const i = (o.from || 0) + k * .9, up = k % 2 === 0; s += `<circle class="dotp" ${d(i)} cx="${x(v)}" cy="70" r="9" fill="${c || Y}"/>` + X.txt(x(v), up ? 42 : 102, lab, { s: 14, f: c || Y, i: i + .2 }) + (sub ? X.txt(x(v), up ? 24 : 120, sub, { s: 12, i: i + .3, w: 600 }) : ''); });
    return X.svg(560, 136, s);
  };
  X.spinner = (cols, o = {}) => {
    const n = cols.length, cx = 100, cy = 100, r = 80; let s = ''; cols.forEach((c, k) => { const a0 = k / n * 2 * Math.PI - Math.PI / 2, a1 = (k + 1) / n * 2 * Math.PI - Math.PI / 2; s += `<path class="enter" ${d((o.from || 0) + k * .3)} d="M${cx} ${cy} L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z" fill="${c}" stroke="#17133A" stroke-width="3"/>`; });
    s += `<polygon points="100,6 90,-8 110,-8" fill="#fff" transform="translate(0 14)"/><circle cx="${cx}" cy="${cy}" r="7" fill="#fff"/>`; return X.svg(200, 200, s, o.mw || 230);
  };
  X.tree = (root, branches, o = {}) => {
    /* branches: [[label, prob, [[label, prob, result]...]]] */
    const Wd = 540, n = branches.length, m = branches.reduce((a, b) => a + b[2].length, 0), H = Math.max(210, m * 54 + 20); let s = X.txt(30, H / 2 + 5, root, { s: 15, f: Y, i: 0 }), yy = 0; const rows = [];
    branches.forEach(([lab, p, kids], k) => { const y0 = yy; kids.forEach(() => { rows.push(10 + 27 + yy * 54); yy++; }); const mid = (rows[rows.length - kids.length] + rows[rows.length - 1]) / 2, i = (o.from || 0) + k * 2.4; s += X.line(46, H / 2, 190, mid, { c: P, w: 3, i }) + X.txt(110, (H / 2 + mid) / 2 - 8, p, { s: 14, i: i + .4 }) + X.txt(200, mid + 5, lab, { s: 15, f: P, a: 'start', i: i + .6 }); kids.forEach(([l2, p2, res], j) => { const y = rows[rows.length - kids.length + j], i2 = i + 1 + j * .6; s += X.line(250, mid, 350, y, { c: B, w: 3, i: i2 }) + X.txt(300, (mid + y) / 2 - 6, p2, { s: 13, i: i2 + .3 }) + X.txt(358, y + 5, `${l2}${res ? ' = ' + res : ''}`, { s: 14, a: 'start', f: res ? Y : '#fff', i: i2 + .5 }); }); });
    return X.svg(Wd, H, s);
  };
  X.machineBox = X.machine;

  /* measuring: ruler / scale with a pointer */
  X.scalebar = (min, max, o = {}) => {
    const Wd = 560, x = v => 30 + (v - min) / (max - min) * (Wd - 60), maj = o.major || 1, sub = o.sub || 10; let s = `<rect x="14" y="40" width="${Wd - 28}" height="56" rx="6" fill="rgba(255,224,138,.25)" stroke="${Y}" stroke-width="2.5"/>`;
    for (let v = min; v <= max + 1e-9; v += maj) { s += `<line x1="${x(v)}" y1="40" x2="${x(v)}" y2="78" stroke="${Y}" stroke-width="2.5"/><text x="${x(v)}" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${f1(v)}</text>`; if (v < max - 1e-9) for (let j = 1; j < sub; j++) { const vv = v + maj * j / sub; s += `<line x1="${x(vv)}" y1="40" x2="${x(vv)}" y2="${j === sub / 2 ? 64 : 54}" stroke="${Y}" stroke-width="1.5"/>`; } }
    if (o.bar != null) s += `<rect class="xgrowx" ${d(o.from || 0)} x="${x(min)}" y="6" width="${x(o.bar) - x(min)}" height="18" rx="5" fill="${K}"/>`; if (o.point != null) s += `<path class="enter" ${d((o.from || 0) + 1)} d="M${x(o.point)} 40 l-9 -18 h18z" fill="${K}"/>` + X.txt(x(o.point) + 16, 22, o.label || '', { s: 16, f: K, a: 'start', i: (o.from || 0) + 1.5 });
    return X.svg(Wd, 112, s);
  };
  X.jug = (max, stepv, value, o = {}) => {
    const H = 200, ox = 70, y = v => 20 + (1 - v / max) * (H - 30); let s = `<rect x="${ox + 70}" y="${y(value)}" width="100" height="${H - 10 - y(value)}" rx="4" fill="${B}" class="xgrow" ${d(o.from || 0)}/><rect x="${ox + 70}" y="20" width="100" height="${H - 30}" rx="8" fill="none" stroke="currentColor" stroke-width="4"/>`;
    for (let v = 0; v <= max + 1e-9; v += stepv) { const major = Math.abs(v / (stepv * 2) - Math.round(v / (stepv * 2))) < 1e-6; s += `<line x1="${ox + 170}" y1="${y(v)}" x2="${ox + (major ? 150 : 158)}" y2="${y(v)}" stroke="currentColor" stroke-width="2"/>` + (major ? `<text x="${ox + 180}" y="${y(v) + 5}" font-size="14" font-weight="700" fill="currentColor">${f1(v)}</text>` : ''); }
    s += `<line class="edge" ${d((o.from || 0) + 1)} pathLength="1" x1="${ox + 24}" y1="${y(value)}" x2="${ox + 70}" y2="${y(value)}" stroke="${K}" stroke-width="4"/>` + X.txt(ox + 20, y(value) + 5, o.label || '', { s: 15, f: K, a: 'end', i: (o.from || 0) + 1.5 });
    return X.svg(380, H + 10, s, o.mw || 340);
  };

  /* fractions / ratio: coloured counters */
  X.counters = (a, b, o = {}) => X.mix([[o.ea || '🔴', a], [o.eb || '🔵', b]], o);

  /* tally */
  X.tally = (rows, o = {}) => {
    const H = rows.length * 46 + 10; let s = ''; rows.forEach(([lab, n], r) => { const y = 36 + r * 46, i = (o.from || 0) + r * 1.4; s += X.txt(14, y + 5, lab, { s: 17, a: 'start', i }); let x = 130; for (let g = 0; g < Math.ceil(n / 5); g++) { const m = Math.min(5, n - g * 5); for (let j = 0; j < Math.min(m, 4); j++) s += X.line(x + j * 9, y - 16, x + j * 9, y + 14, { c: '#fff', w: 3.5, i: i + .3 + (g * 5 + j) * .12 }); if (m === 5) s += X.line(x - 6, y + 10, x + 40, y - 12, { c: Y, w: 3.5, i: i + .3 + (g * 5 + 4) * .12 }); x += 56; } if (o.totals) s += X.txt(500, y + 5, n, { s: 18, f: Y, i: i + 1 }); }); return X.svg(540, H, s);
  };

  /* nested sets for types of number */
  X.nested = (labels, o = {}) => { let s = ''; const n = labels.length, Wd = 520, H = 60 + n * 34; labels.forEach(([l, ex], k) => { const inset = k * 30, i = (o.from || 0) + k * 1.2; s += `<rect class="enter" ${d(i)} x="${8 + inset}" y="${8 + k * 28}" width="${Wd - 16 - inset * 2}" height="${H - 16 - k * 56}" rx="${22 - k * 2}" fill="${[P, K, B, G, O, Y][k % 6]}${'33'}" stroke="${[P, K, B, G, O, Y][k % 6]}" stroke-width="2.5"/>` + X.txt(Wd / 2, 32 + k * 28, `${l}${ex ? '  ' + ex : ''}`, { s: 14, i: i + .3 }); }); return X.svg(Wd, H, s); };

  /* dot plot */
  X.dotplot = (data, min, max, o = {}) => { const Wd = 540, x = v => 30 + (v - min) / (max - min) * (Wd - 60); let s = `<line x1="14" y1="150" x2="${Wd - 14}" y2="150" stroke="currentColor" stroke-width="3"/>`; for (let v = min; v <= max; v++) s += `<line x1="${x(v)}" y1="144" x2="${x(v)}" y2="156" stroke="currentColor" stroke-width="2"/><text x="${x(v)}" y="174" text-anchor="middle" font-size="14" fill="currentColor">${v}</text>`; let k = 0; data.forEach(([v, n]) => { for (let j = 0; j < n; j++) s += X.dot(x(v), 134 - j * 20, { r: 8, fill: [P, K, B, G][v % 4], i: (o.from || 0) + (k++) * .35 }); }); return X.svg(Wd, 186, s); };


  /* coins and notes: [label, kind] kind = 'c' coin (default) or 'n' note; sizes follow the label */
  X.coins = (list, o = {}) => {
    const per = o.per || 6, gap = 82, rows = Math.ceil(list.length / per), Wd = Math.min(list.length, per) * gap + 20; let s = '';
    list.forEach(([lab, kind, col], k) => { const cx = 50 + (k % per) * gap, cy = 44 + Math.floor(k / per) * 86, i = (o.from || 0) + k * (o.gap || .6), big = /^(5|10)p$|^1$|^2$/.test(lab) ? 1 : 0; const c = col || (/^1p$|^2p$/.test(lab) ? '#E59B5A' : kind === 'n' ? G : /^\$/.test(lab) ? Y : '#D5DBE5');
      s += kind === 'n' ? `<rect class="enter" ${d(i)} x="${cx - 36}" y="${cy - 22}" width="72" height="44" rx="6" fill="${c}" stroke="#17133A" stroke-width="2.5"/>` : `<circle class="enter" ${d(i)} cx="${cx}" cy="${cy}" r="${/^2p$|^10p$/.test(lab) ? 30 : 26}" fill="${c}" stroke="#17133A" stroke-width="3"/>`;
      s += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#17133A" class="enter" ${d(i + .1)}>${lab}</text>`; });
    return X.svg(Wd, rows * 86 + 8, s, Math.min(560, Wd * 1.3));
  };


  /* bar model: parts [[label, size, colour]], total label above */
  X.model = (parts, total, o = {}) => {
    const x0 = 20, w = 480, tot = parts.reduce((a, p) => a + (+p[1] || 0), 0) || 1; let x = x0, s = '';
    parts.forEach(([lab, v, col], k) => { const ww = w * (+v || 0) / tot, i = (o.from || 0) + k * .9; s += `<rect class="enter" ${d(i)} x="${f1(x)}" y="52" width="${f1(ww - 3)}" height="50" rx="8" fill="${col || [P, K, B, G, O][k % 5]}" stroke="#17133A" stroke-width="2.5"/>` + X.txt(x + (ww - 3) / 2, 84, lab, { s: 20, f: dark(col || [P, K, B, G, O][k % 5]), i: i + .2 }); x += ww; });
    s += `<path class="arc" ${d((o.from || 0) + parts.length * .9)} d="M${x0} 44 v-10 h${w - 3} v10" fill="none" stroke="${Y}" stroke-width="3"/>` + X.txt(x0 + (w - 3) / 2, 24, total, { s: 22, f: Y, i: (o.from || 0) + parts.length * .9 + .5 });
    return X.svg(520, 116, s);
  };


  /* net: list of [col, row, label?, colour?] unit squares; extra svg can be added with o.extra */
  X.net = (cells, o = {}) => {
    const u = o.u || 52, mc = Math.max(...cells.map(a => a[0])) + 1, mr = Math.max(...cells.map(a => a[1])) + 1; let s = '';
    cells.forEach(([cx, cy, lb, col], k) => { const i = (o.from || 0) + k * (o.gap || .6); s += `<rect class="enter" ${d(i)} x="${10 + cx * u}" y="${10 + cy * u}" width="${(o.w || 1) * u}" height="${(o.h || 1) * u}" fill="${col || [P, K, B, G, O, Y][k % 6]}" stroke="#fff" stroke-width="2.5"/>`; if (lb != null) s += X.txt(10 + cx * u + u / 2, 10 + cy * u + u / 2 + 6, lb, { s: 17, f: dark(col || [P, K, B, G, O, Y][k % 6]), i: i + .2 }); });
    return X.svg(mc * u + 20, mr * u + 20, s + (o.extra || ''), o.mw || 340);
  };

  /* big readable label */
  X.big = (t, i = 0) => `<div class="bigline" style="--i:${f1(i)}">${t}</div>`;
})();
