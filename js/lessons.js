/* Interactive visual lessons: each widget draws into an element and reacts to sliders. */
M.lessons = {};
(() => {
  const C = 'currentColor';
  /* build sliders: specs [{k,label,min,max,val,step}] ; draw(values, out) */
  const widget = (el, specs, draw, note) => {
    el.innerHTML = `<div class="lw"><div class="lw-stage"></div><div class="lw-ctl"></div><div class="lw-read"></div></div>`;
    const st = el.querySelector('.lw-stage'), ct = el.querySelector('.lw-ctl'), rd = el.querySelector('.lw-read'), v = {};
    specs.forEach(s => { v[s.k] = s.val; const id = 's' + Math.random().toString(36).slice(2, 7); ct.insertAdjacentHTML('beforeend', `<label class="lw-sl" for="${id}"><span>${s.label}</span><input id="${id}" type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${s.val}"><output>${s.val}</output></label>`); const inp = ct.lastElementChild.querySelector('input'), o = ct.lastElementChild.querySelector('output'); inp.oninput = () => { v[s.k] = +inp.value; o.textContent = inp.value; go(); }; });
    const go = () => { const r = draw(v); st.innerHTML = r.svg || ''; rd.innerHTML = r.text || ''; st.classList.remove('pop'); void st.offsetWidth; st.classList.add('pop'); };
    go(); return { v, go };
  };
  const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" class="lw-svg" role="img">${inner}</svg>`;
  const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" fill="${C}" ${o}>${s}</text>`;

  M.lessons.numberline = (el, p) => {
    const mn = p.min || 0, mx = p.max || 20, mode = p.mode || 'count';
    const specs = mode === 'count' ? [{ k: 'a', label: 'Number', min: mn, max: mx, val: Math.round((mn + mx) / 2) }]
      : mode === 'skip' ? [{ k: 'step', label: 'Jump size', min: 2, max: 10, val: 5 }]
        : [{ k: 'a', label: 'Start', min: mn, max: mx > 20 ? 50 : mx, val: mode === 'sub' ? Math.min(8, mx) : 3 }, { k: 'b', label: mode === 'sub' ? 'Take away' : 'Add', min: 0, max: Math.min(mx, 12), val: 4 }];
    widget(el, specs, v => {
      const W = 560, x = n => 20 + (n - mn) / (mx - mn) * (W - 40), ticks = []; const every = mx - mn > 30 ? 5 : 1;
      for (let n = mn; n <= mx; n += every) ticks.push(`<line x1="${x(n)}" y1="70" x2="${x(n)}" y2="80" stroke="${C}"/>` + (mx - mn <= 30 || n % 10 === 0 ? t(x(n), 96, n, 'font-size="11"') : ''));
      let extra = '', text = '';
      if (mode === 'count') { extra = `<circle cx="${x(v.a)}" cy="75" r="9" fill="var(--accent)"/>` + t(x(v.a), 52, v.a, 'font-weight="700" font-size="16"'); text = `<b>${v.a}</b> is ${v.a - mn} step${v.a - mn === 1 ? '' : 's'} from ${mn}. One more is <b>${v.a + 1}</b>, one less is <b>${v.a - 1}</b>.`; }
      else if (mode === 'skip') { const pts = []; for (let n = 0; n <= mx; n += v.step) pts.push(n); extra = pts.map((n, i) => `<circle cx="${x(n)}" cy="75" r="6" fill="var(--accent)"/>` + (i ? `<path d="M${x(pts[i - 1])} 68 Q${(x(pts[i - 1]) + x(n)) / 2} 30 ${x(n)} 68" fill="none" stroke="var(--accent)" stroke-width="2"/>` : '')).join(''); text = `Counting in <b>${v.step}s</b>: ${pts.slice(0, 8).join(', ')}${pts.length > 8 ? '…' : ''}`; }
      else { const dir = mode === 'sub' ? -1 : 1, end = v.a + dir * v.b; extra = `<circle cx="${x(v.a)}" cy="75" r="7" fill="var(--muted)"/><path d="M${x(v.a)} 66 Q${(x(v.a) + x(Math.max(mn, Math.min(mx, end)))) / 2} 20 ${x(Math.max(mn, Math.min(mx, end)))} 66" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="${x(Math.max(mn, Math.min(mx, end)))}" cy="75" r="9" fill="var(--accent)"/>`; text = `${v.a} ${dir > 0 ? '+' : '−'} ${v.b} = <b>${end}</b>. Start at ${v.a} and jump ${v.b} ${dir > 0 ? 'right' : 'left'}.`; }
      return { svg: svg(W, 120, `<line x1="14" y1="75" x2="${W - 14}" y2="75" stroke="${C}" stroke-width="3" stroke-linecap="round"/>${ticks.join('')}${extra}`), text };
    });
  };

  M.lessons.tenframe = el => widget(el, [{ k: 'a', label: 'Counters on the frame', min: 0, max: 10, val: 4 }], v => {
    const cells = Array.from({ length: 10 }, (_, i) => { const x = 20 + (i % 5) * 54, y = 16 + Math.floor(i / 5) * 54; return `<rect x="${x}" y="${y}" width="48" height="48" rx="8" fill="var(--card)" stroke="${C}" stroke-width="2"/>` + `<circle cx="${x + 24}" cy="${y + 24}" r="16" fill="${i < v.a ? 'var(--accent)' : 'var(--soft)'}"/>`; }).join('');
    return { svg: svg(300, 130, cells), text: `<b>${v.a}</b> + <b>${10 - v.a}</b> = 10. They are partners that make ten.` };
  });

  M.lessons.blocks = (el, p) => {
    const specs = p.dec ? [{ k: 'o', label: 'Ones', min: 0, max: 9, val: 3 }, { k: 't', label: 'Tenths', min: 0, max: 9, val: 4 }, { k: 'h', label: 'Hundredths', min: 0, max: 9, val: 2 }] : [...(p.places === 3 ? [{ k: 'h', label: 'Hundreds', min: 0, max: 9, val: 2 }] : []), { k: 't', label: 'Tens', min: 0, max: 9, val: 4 }, { k: 'o', label: 'Ones', min: 0, max: 9, val: 7 }];
    widget(el, specs, v => {
      let x = 10, out = ''; const col = (n, w, h, c, label) => { out += t(x + 40, 16, label, 'font-size="11"'); for (let i = 0; i < n; i++) out += `<rect x="${x + (i % 3) * (w + 4)}" y="${24 + Math.floor(i / 3) * (h + 4)}" width="${w}" height="${h}" rx="3" fill="${c}" opacity=".9"/>`; x += 130; };
      if (p.dec) { col(v.o, 28, 28, 'var(--accent)', 'ones'); col(v.t, 8, 28, '#F0742B', 'tenths'); col(v.h, 8, 8, '#E0457B', 'hundredths'); }
      else { if (p.places === 3) col(v.h, 36, 36, '#7C5CFC', 'hundreds'); col(v.t, 10, 36, 'var(--accent)', 'tens'); col(v.o, 12, 12, '#F0742B', 'ones'); }
      const val = p.dec ? v.o + v.t / 10 + v.h / 100 : (v.h || 0) * 100 + v.t * 10 + v.o;
      return { svg: svg(p.dec || p.places === 3 ? 420 : 300, 170, out), text: `The number is <b>${p.dec ? val.toFixed(2) : val}</b>.` };
    });
  };

  M.lessons.fraction = (el, p) => widget(el, [{ k: 'n', label: 'Parts shaded', min: 0, max: p.d || 8, val: 3 }, { k: 'd', label: 'Equal parts', min: 1, max: p.d || 8, val: Math.min(p.d || 8, 4) }].concat(p.equiv ? [{ k: 'k', label: 'Multiply by', min: 1, max: 4, val: 2 }] : []), v => {
    if (v.n > v.d && !p.improper) v.n = v.d;
    const bar = (n, d, y, W = 440) => Array.from({ length: d }, (_, i) => `<rect x="${20 + i * W / d}" y="${y}" width="${W / d}" height="34" fill="${i < n ? 'var(--accent)' : 'var(--soft)'}" stroke="${C}" stroke-width="2"/>`).join('');
    let inner = bar(Math.min(v.n, v.d), v.d, 14) + t(240, 68, `${v.n}/${v.d}`, 'font-size="18" font-weight="700"'), h = 80, text = `<b>${v.n}</b> out of <b>${v.d}</b> equal parts is the fraction <b>${v.n}/${v.d}</b> = ${(v.n / v.d).toFixed(2)}.`;
    if (p.equiv) { inner += bar(Math.min(v.n, v.d) * v.k, v.d * v.k, 84) + t(240, 138, `${v.n * v.k}/${v.d * v.k}`, 'font-size="18" font-weight="700"'); h = 150; text += ` Same amount: <b>${v.n}/${v.d} = ${v.n * v.k}/${v.d * v.k}</b>.`; }
    if (p.improper && v.n > v.d) text += ` As a mixed number: <b>${Math.floor(v.n / v.d)} ${v.n % v.d}/${v.d}</b>.`;
    return { svg: svg(480, h, inner), text };
  });

  M.lessons.clock = el => widget(el, [{ k: 'h', label: 'Hour', min: 1, max: 12, val: 3 }, { k: 'm', label: 'Minutes', min: 0, max: 55, step: 5, val: 15 }], v => ({ svg: `<div class="lw-clock">${M.clockSVG(v.h, v.m).replace('width="140" height="140"', 'width="200" height="200"')}</div>`, text: `The time is <b>${v.h}:${String(v.m).padStart(2, '0')}</b>${v.m === 0 ? ' (o’clock)' : v.m === 30 ? ' (half past)' : v.m === 15 ? ' (quarter past)' : v.m === 45 ? ' (quarter to)' : ''}.` }));

  M.lessons.array = el => widget(el, [{ k: 'a', label: 'Groups', min: 1, max: 12, val: 4 }, { k: 'b', label: 'In each group', min: 1, max: 12, val: 5 }], v => {
    const dots = []; for (let r = 0; r < v.a; r++) for (let c = 0; c < v.b; c++) dots.push(`<circle cx="${20 + c * 28}" cy="${20 + r * 28}" r="10" fill="${r % 2 ? 'var(--accent)' : '#7C5CFC'}"/>`);
    return { svg: svg(20 + v.b * 28, 12 + v.a * 28, dots.join('')), text: `${v.a} groups of ${v.b} = ${v.a} × ${v.b} = <b>${v.a * v.b}</b>. Also ${v.b} × ${v.a} = ${v.a * v.b}.` };
  });

  M.lessons.area = (el, p) => {
    if (p.algebra) return widget(el, [{ k: 'a', label: 'Number outside', min: 2, max: 6, val: 3 }, { k: 'x', label: 'Length x', min: 1, max: 6, val: 4 }, { k: 'b', label: p.double ? 'Second part q' : 'Extra length', min: 1, max: 5, val: 2 }].concat(p.double ? [{ k: 'c', label: 'First part p', min: 1, max: 5, val: 3 }] : []), v => {
      const s = 30, W = (v.x + v.b) * s, H = (p.double ? v.x + v.c : v.a) * s;
      let inner = '', text;
      if (p.double) { inner = `<rect x="10" y="10" width="${v.x * s}" height="${v.x * s}" fill="#7C5CFC" opacity=".85"/><rect x="${10 + v.x * s}" y="10" width="${v.b * s}" height="${v.x * s}" fill="var(--accent)" opacity=".85"/><rect x="10" y="${10 + v.x * s}" width="${v.x * s}" height="${v.c * s}" fill="#F0742B" opacity=".85"/><rect x="${10 + v.x * s}" y="${10 + v.x * s}" width="${v.b * s}" height="${v.c * s}" fill="#E0457B" opacity=".85"/>` + t(10 + v.x * s / 2, 10 + v.x * s / 2, 'x²', 'fill="#fff" font-weight="700"') + t(10 + v.x * s + v.b * s / 2, 10 + v.x * s / 2, `${v.b}x`, 'fill="#fff"') + t(10 + v.x * s / 2, 10 + v.x * s + v.c * s / 2, `${v.c}x`, 'fill="#fff"') + t(10 + v.x * s + v.b * s / 2, 10 + v.x * s + v.c * s / 2, `${v.b * v.c}`, 'fill="#fff"'); text = `(x + ${v.c})(x + ${v.b}) = x² + ${v.b + v.c}x + ${v.b * v.c}. The four coloured areas are the four terms.`; }
      else { inner = `<rect x="10" y="10" width="${v.x * s}" height="${v.a * s}" fill="#7C5CFC" opacity=".85"/><rect x="${10 + v.x * s}" y="10" width="${v.b * s}" height="${v.a * s}" fill="var(--accent)" opacity=".85"/>` + t(10 + v.x * s / 2, 10 + v.a * s / 2 + 4, `${v.a}x`, 'fill="#fff" font-weight="700"') + t(10 + v.x * s + v.b * s / 2, 10 + v.a * s / 2 + 4, `${v.a * v.b}`, 'fill="#fff" font-weight="700"'); text = `${v.a}(x + ${v.b}) = ${v.a}x + ${v.a * v.b}. The big rectangle is the two small ones added together.`; }
      return { svg: svg(W + 20, H + 20, inner), text };
    });
    if (p.square) return widget(el, [{ k: 'n', label: 'Side length', min: 1, max: 10, val: 4 }], v => ({ svg: svg(v.n * 28 + 20, v.n * 28 + 20, Array.from({ length: v.n * v.n }, (_, i) => `<rect x="${10 + (i % v.n) * 28}" y="${10 + Math.floor(i / v.n) * 28}" width="26" height="26" rx="3" fill="var(--accent)" opacity=".85"/>`).join('')), text: `${v.n}² = ${v.n} × ${v.n} = <b>${v.n * v.n}</b> small squares.` }));
    if (p.trap) return widget(el, [{ k: 'a', label: 'Top side', min: 2, max: 8, val: 4 }, { k: 'b', label: 'Bottom side', min: 4, max: 12, val: 8 }, { k: 'h', label: 'Height', min: 2, max: 8, val: 4 }], v => { const s = 22, o = (v.b - v.a) / 2 * s; return { svg: svg(v.b * s + 20, v.h * s + 20, `<polygon points="${10 + o},10 ${10 + o + v.a * s},10 ${10 + v.b * s},${10 + v.h * s} 10,${10 + v.h * s}" fill="var(--accent)" opacity=".85" stroke="${C}" stroke-width="2"/>`), text: `Area = ½ × (${v.a} + ${v.b}) × ${v.h} = <b>${(v.a + v.b) * v.h / 2}</b>.` }; });
    return widget(el, [{ k: 'w', label: 'Length', min: 1, max: 12, val: 6 }, { k: 'h', label: 'Width', min: 1, max: 10, val: 4 }], v => {
      const s = 26; let inner = '';
      for (let i = 0; i < v.w; i++) for (let j = 0; j < v.h; j++) inner += `<rect x="${10 + i * s}" y="${10 + j * s}" width="${s - 2}" height="${s - 2}" rx="3" fill="${p.tri && (i / v.w + j / v.h) > 1 ? 'var(--soft)' : 'var(--accent)'}" opacity=".85"/>`;
      if (p.tri) inner += `<polygon points="10,10 ${10 + v.w * s},${10 + v.h * s} 10,${10 + v.h * s}" fill="none" stroke="${C}" stroke-width="2.5"/>`;
      return { svg: svg(v.w * s + 20, v.h * s + 20, inner), text: p.tri ? `The rectangle has area ${v.w} × ${v.h} = ${v.w * v.h}. The triangle is half: <b>${v.w * v.h / 2}</b>.` : `Perimeter = 2 × (${v.w} + ${v.h}) = <b>${2 * (v.w + v.h)}</b>. Area = ${v.w} × ${v.h} = <b>${v.w * v.h}</b> squares.` };
    });
  };

  M.lessons.angle = (el, p) => {
    if (p.mode === 'tri') return widget(el, [{ k: 'a', label: 'Angle A', min: 20, max: 100, val: 60 }, { k: 'b', label: 'Angle B', min: 20, max: 100, val: 50 }], v => ({ svg: svg(300, 140, `<polygon points="30,120 270,120 ${30 + 240 * Math.tan(0) + 100},20" fill="var(--soft)" stroke="${C}" stroke-width="2.5"/>` + t(50, 112, v.a + '°', 'fill="var(--accent)" font-weight="700"') + t(250, 112, v.b + '°', 'fill="var(--accent)" font-weight="700"') + t(130, 50, 180 - v.a - v.b + '°', 'fill="#E0457B" font-weight="700"')), text: `${v.a} + ${v.b} + ? = 180, so the third angle is <b>${180 - v.a - v.b}°</b>.` }));
    if (p.mode === 'polygon') return widget(el, [{ k: 'n', label: 'Number of sides', min: 3, max: 12, val: 6 }], v => { const pts = Array.from({ length: v.n }, (_, i) => { const a = i / v.n * 2 * Math.PI - Math.PI / 2; return `${110 + 80 * Math.cos(a)},${100 + 80 * Math.sin(a)}`; }).join(' '); return { svg: svg(220, 200, `<polygon points="${pts}" fill="var(--soft)" stroke="${C}" stroke-width="3"/>`), text: `A polygon with ${v.n} sides: interior angles add to (${v.n} − 2) × 180 = <b>${(v.n - 2) * 180}°</b>. A regular one has interior angles of <b>${((v.n - 2) * 180 / v.n).toFixed(0)}°</b>.` }; });
    return widget(el, [{ k: 'a', label: 'Angle (degrees)', min: 5, max: 355, step: 5, val: 60 }], v => {
      const r = 80, cx = 110, cy = 110, rad = v.a * Math.PI / 180, ex = cx + r * Math.cos(-rad), ey = cy + r * Math.sin(-rad), large = v.a > 180 ? 1 : 0;
      const kind = v.a < 90 ? 'acute' : v.a === 90 ? 'right' : v.a < 180 ? 'obtuse' : v.a === 180 ? 'straight' : 'reflex';
      return { svg: svg(240, 130, `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${C}" stroke-width="3"/><line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="${C}" stroke-width="3"/><path d="M${cx + 30} ${cy} A30 30 0 ${large} 0 ${cx + 30 * Math.cos(-rad)} ${cy + 30 * Math.sin(-rad)}" fill="none" stroke="var(--accent)" stroke-width="4"/>`.replace('height', 'h')), text: `<b>${v.a}°</b> is an <b>${kind}</b> angle.${p.mode === 'line' ? ` On a straight line the other angle is <b>${Math.abs(180 - v.a)}°</b>.` : ''}` };
    });
  };

  M.lessons.balance = (el, p) => {
    if (p.solve) return widget(el, [{ k: 'a', label: 'Multiplier a', min: 1, max: 9, val: 3 }, { k: 'x', label: 'Answer x', min: 1, max: 12, val: 4 }, { k: 'b', label: 'Added b', min: 0, max: 15, val: 5 }], v => {
      const c = v.a * v.x + v.b; return { svg: svg(420, 110, `<rect x="30" y="20" width="150" height="60" rx="10" fill="var(--soft)" stroke="${C}" stroke-width="2"/>${t(105, 58, `${v.a === 1 ? '' : v.a}x + ${v.b}`, 'font-size="20" font-weight="700"')}<rect x="240" y="20" width="150" height="60" rx="10" fill="var(--soft)" stroke="${C}" stroke-width="2"/>${t(315, 58, c, 'font-size="20" font-weight="700"')}${t(210, 58, '=', 'font-size="26"')}`), text: `<ol class="steps"><li>Start: ${v.a === 1 ? '' : v.a}x + ${v.b} = ${c}</li><li>Take away ${v.b} from both sides: ${v.a === 1 ? '' : v.a}x = ${c - v.b}</li><li>Divide both sides by ${v.a}: <b>x = ${v.x}</b></li></ol>` };
    });
    return widget(el, [{ k: 'a', label: 'Multiplier a', min: 1, max: 9, val: 3 }, { k: 'x', label: 'Value of x', min: 0, max: 12, val: 4 }, { k: 'b', label: 'Plus b', min: 0, max: 9, val: 2 }], v => ({ svg: svg(360, 80, `${Array.from({ length: v.a }, (_, i) => `<rect x="${12 + i * 40}" y="20" width="36" height="36" rx="8" fill="var(--accent)"/>${t(30 + i * 40, 44, v.x, 'fill="#fff" font-weight="700"')}`).join('')}`), text: `${v.a}x + ${v.b} when x = ${v.x}: ${v.a} × ${v.x} + ${v.b} = <b>${v.a * v.x + v.b}</b>. A letter is just a number that can change.` }));
  };

  M.lessons.linegraph = (el, p) => {
    const gx = (x, W = 300) => W / 2 + x * 14, gy = y => 150 - y * 14, grid = Array.from({ length: 21 }, (_, i) => `<line x1="${gx(i - 10)}" y1="10" x2="${gx(i - 10)}" y2="290" stroke="var(--line)" /><line x1="10" y1="${gy(i - 10)}" x2="290" y2="${gy(i - 10)}" stroke="var(--line)"/>`).join('') + `<line x1="10" y1="150" x2="290" y2="150" stroke="${C}" stroke-width="2"/><line x1="150" y1="10" x2="150" y2="290" stroke="${C}" stroke-width="2"/>`;
    const clip = (m, c) => { const pts = []; for (const x of [-10, 10]) pts.push([x, m * x + c]); return `<line x1="${gx(pts[0][0])}" y1="${gy(pts[0][1])}" x2="${gx(pts[1][0])}" y2="${gy(pts[1][1])}" stroke="var(--accent)" stroke-width="3.5" clip-path="url(#cp)"/>`; };
    const defs = `<defs><clipPath id="cp"><rect x="10" y="10" width="280" height="280"/></clipPath></defs>`;
    if (p.simul) return widget(el, [{ k: 'x', label: 'x', min: -5, max: 8, val: 2 }, { k: 'y', label: 'y', min: -5, max: 8, val: 3 }], v => ({ svg: svg(300, 300, defs + grid + clip(-1, v.x + v.y) + clip(0.5, v.y - 0.5 * v.x).replace('var(--accent)', '#F0742B') + `<circle cx="${gx(v.x)}" cy="${gy(v.y)}" r="7" fill="#E0457B"/>`), text: `Two lines cross at one point: <b>(${v.x}, ${v.y})</b>. That point is the solution x = ${v.x}, y = ${v.y} of both equations.` }));
    if (p.points) return widget(el, [{ k: 'x1', label: 'x₁', min: -9, max: 9, val: -4 }, { k: 'y1', label: 'y₁', min: -9, max: 9, val: -2 }, { k: 'x2', label: 'x₂', min: -9, max: 9, val: 6 }, { k: 'y2', label: 'y₂', min: -9, max: 9, val: 4 }], v => ({ svg: svg(300, 300, grid + `<line x1="${gx(v.x1)}" y1="${gy(v.y1)}" x2="${gx(v.x2)}" y2="${gy(v.y2)}" stroke="var(--accent)" stroke-width="3"/><circle cx="${gx(v.x1)}" cy="${gy(v.y1)}" r="6" fill="#7C5CFC"/><circle cx="${gx(v.x2)}" cy="${gy(v.y2)}" r="6" fill="#F0742B"/><circle cx="${gx((v.x1 + v.x2) / 2)}" cy="${gy((v.y1 + v.y2) / 2)}" r="6" fill="#E0457B"/>`), text: `Midpoint = <b>(${(v.x1 + v.x2) / 2}, ${(v.y1 + v.y2) / 2})</b>. Distance = √(${v.x2 - v.x1}² + ${v.y2 - v.y1}²) = <b>${Math.hypot(v.x2 - v.x1, v.y2 - v.y1).toFixed(2)}</b>.` }));
    widget(el, [{ k: 'm', label: 'Gradient m', min: -5, max: 5, val: 2 }, { k: 'c', label: 'y-intercept c', min: -8, max: 8, val: 1 }], v => ({ svg: svg(300, 300, defs + grid + clip(v.m, v.c) + `<circle cx="${gx(0)}" cy="${gy(v.c)}" r="6" fill="#E0457B"/>`), text: `<b>y = ${v.m}x ${v.c < 0 ? '−' : '+'} ${Math.abs(v.c)}</b>. It crosses the y-axis at ${v.c}. Every 1 step right, the line goes ${v.m >= 0 ? 'up' : 'down'} ${Math.abs(v.m)}.` }));
  };

  M.lessons.pyth = el => widget(el, [{ k: 'a', label: 'Short side a', min: 1, max: 12, val: 3 }, { k: 'b', label: 'Short side b', min: 1, max: 12, val: 4 }], v => {
    const s = 12, c = Math.hypot(v.a, v.b); return { svg: svg(300, 190, `<polygon points="20,170 ${20 + v.b * s},170 20,${170 - v.a * s}" fill="var(--soft)" stroke="${C}" stroke-width="2.5"/>` + t(20 + v.b * s / 2, 186, 'b = ' + v.b) + t(8, 170 - v.a * s / 2, 'a = ' + v.a) + t(150, 70, 'c = ' + c.toFixed(2), 'fill="var(--accent)" font-weight="700"')), text: `a² + b² = ${v.a * v.a} + ${v.b * v.b} = ${v.a * v.a + v.b * v.b}, so c = √${v.a * v.a + v.b * v.b} = <b>${c.toFixed(2)}</b>${Number.isInteger(c) ? ' (a Pythagorean triple!)' : ''}.` };
  });

  M.lessons.prob = el => widget(el, [{ k: 'r', label: 'Red', min: 0, max: 8, val: 3 }, { k: 'b', label: 'Blue', min: 0, max: 8, val: 4 }, { k: 'g', label: 'Green', min: 0, max: 8, val: 2 }], v => {
    const tot = Math.max(1, v.r + v.b + v.g), cs = [['r', '#E0457B'], ['b', '#4D7CFE'], ['g', '#17A589']]; let i = 0, inner = '';
    cs.forEach(([k, c]) => { for (let j = 0; j < v[k]; j++, i++) inner += `<circle cx="${24 + (i % 8) * 34}" cy="${24 + Math.floor(i / 8) * 34}" r="13" fill="${c}"/>`; });
    const [sn, sd] = M.simp(v.r, tot);
    return { svg: svg(300, 110, inner), text: `${tot} counters. P(red) = ${v.r}/${tot}${v.r ? ` = ${sn}/${sd}` : ''} = <b>${(v.r / tot).toFixed(2)}</b>. P(not red) = <b>${(1 - v.r / tot).toFixed(2)}</b>.` };
  });

  M.lessons.percent = el => widget(el, [{ k: 'p', label: 'Percent', min: 0, max: 100, step: 5, val: 25 }, { k: 'amt', label: 'Amount', min: 20, max: 400, step: 20, val: 200 }], v => ({ svg: svg(300, 170, Array.from({ length: 100 }, (_, i) => `<rect x="${10 + (i % 10) * 28}" y="${6 + Math.floor(i / 10) * 16}" width="26" height="14" rx="3" fill="${i < v.p ? 'var(--accent)' : 'var(--soft)'}"/>`).join('')), text: `${v.p}% = ${v.p}/100 = ${(v.p / 100).toFixed(2)}. ${v.p}% of ${v.amt} = <b>${v.p * v.amt / 100}</b>.` }));

  M.lessons.circle = el => widget(el, [{ k: 'r', label: 'Radius', min: 1, max: 10, val: 5 }], v => ({ svg: svg(260, 190, `<circle cx="130" cy="95" r="${v.r * 8}" fill="var(--soft)" stroke="${C}" stroke-width="3"/><line x1="130" y1="95" x2="${130 + v.r * 8}" y2="95" stroke="var(--accent)" stroke-width="3"/>${t(130 + v.r * 4, 88, 'r = ' + v.r, 'fill="var(--accent)" font-weight="700"')}`), text: `Circumference = 2 × 3.14 × ${v.r} = <b>${(2 * 3.14 * v.r).toFixed(2)}</b>. Area = 3.14 × ${v.r}² = <b>${(3.14 * v.r * v.r).toFixed(2)}</b>.` }));

  M.lessons.quad = el => widget(el, [{ k: 'p', label: 'Root p', min: -6, max: 6, val: 2 }, { k: 'q', label: 'Root q', min: -6, max: 6, val: -3 }], v => {
    const gx = x => 150 + x * 20, gy = y => 120 - y * 4; let d = ''; for (let x = -7; x <= 7.01; x += .25) { const y = (x - v.p) * (x - v.q); d += (d ? 'L' : 'M') + gx(x) + ' ' + Math.max(-20, Math.min(240, gy(y))); }
    return { svg: svg(300, 200, `<line x1="10" y1="120" x2="290" y2="120" stroke="${C}"/><line x1="150" y1="10" x2="150" y2="190" stroke="${C}"/><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="${gx(v.p)}" cy="120" r="6" fill="#E0457B"/><circle cx="${gx(v.q)}" cy="120" r="6" fill="#E0457B"/>`), text: `(x ${v.p <= 0 ? '+' : '−'} ${Math.abs(v.p)})(x ${v.q <= 0 ? '+' : '−'} ${Math.abs(v.q)}) = x² ${-(v.p + v.q) < 0 ? '−' : '+'} ${Math.abs(v.p + v.q)}x ${v.p * v.q < 0 ? '−' : '+'} ${Math.abs(v.p * v.q)}. The curve crosses the x-axis at <b>x = ${v.p}</b> and <b>x = ${v.q}</b>: those are the solutions.` };
  });

  M.lessons.trig = el => widget(el, [{ k: 'a', label: 'Angle θ', min: 10, max: 80, step: 5, val: 35 }], v => {
    const r = v.a * Math.PI / 180, W = 200 * Math.cos(r), H = 200 * Math.sin(r);
    return { svg: svg(300, 220, `<polygon points="20,200 ${20 + W},200 ${20 + W},${200 - H}" fill="var(--soft)" stroke="${C}" stroke-width="2.5"/>${t(20 + W / 2, 216, 'adjacent')}${t(20 + W + 4, 200 - H / 2, 'opposite', 'text-anchor="start" font-size="12"').replace('text-anchor="middle"', '')}${t(20 + W / 2 - 14, 200 - H / 2 - 6, 'hyp', 'fill="var(--accent)"')}${t(52, 194, v.a + '°', 'font-weight="700"')}`), text: `sin ${v.a}° = <b>${Math.sin(r).toFixed(3)}</b> &nbsp; cos ${v.a}° = <b>${Math.cos(r).toFixed(3)}</b> &nbsp; tan ${v.a}° = <b>${Math.tan(r).toFixed(3)}</b><br>SOH CAH TOA: sin = opp/hyp, cos = adj/hyp, tan = opp/adj.` };
  });

  M.lessons.venn = el => widget(el, [{ k: 'a', label: 'Only A', min: 0, max: 12, val: 5 }, { k: 'x', label: 'Both', min: 0, max: 10, val: 3 }, { k: 'b', label: 'Only B', min: 0, max: 12, val: 4 }, { k: 'o', label: 'Neither', min: 0, max: 10, val: 2 }], v => ({ svg: svg(320, 190, `<rect x="6" y="6" width="308" height="178" rx="12" fill="none" stroke="${C}" stroke-width="2"/><circle cx="125" cy="95" r="62" fill="#6C4CF1" opacity=".35" stroke="${C}" stroke-width="2"/><circle cx="195" cy="95" r="62" fill="#E0457B" opacity=".35" stroke="${C}" stroke-width="2"/>${t(95, 100, v.a, 'font-size="22" font-weight="700"')}${t(160, 100, v.x, 'font-size="22" font-weight="700"')}${t(225, 100, v.b, 'font-size="22" font-weight="700"')}${t(290, 172, v.o, 'font-size="18"')}${t(70, 36, 'A', 'font-weight="700"')}${t(250, 36, 'B', 'font-weight="700"')}`), text: `n(A) = ${v.a + v.x}, n(B) = ${v.b + v.x}, n(A ∩ B) = <b>${v.x}</b>. n(A ∪ B) = ${v.a + v.x} + ${v.b + v.x} − ${v.x} = <b>${v.a + v.b + v.x}</b>. Total with neither = ${v.a + v.b + v.x + v.o}.` }));

  M.lessons.share = el => widget(el, [{ k: 'n', label: 'Things to share', min: 4, max: 40, val: 25 }, { k: 'g', label: 'Groups', min: 2, max: 9, val: 4 }], v => { const q = Math.floor(v.n / v.g), r = v.n % v.g; let i = 0, s = ''; for (let g = 0; g < v.g; g++) { s += `<rect x="${8 + g * 62}" y="10" width="56" height="${12 + Math.ceil(q / 2) * 22}" rx="8" fill="var(--soft)" stroke="${C}"/>`; for (let j = 0; j < q; j++, i++) s += `<circle cx="${22 + g * 62 + (j % 2) * 26}" cy="${32 + Math.floor(j / 2) * 22}" r="9" fill="var(--accent)"/>`; } for (let j = 0; j < r; j++) s += `<circle cx="${20 + j * 24}" cy="${60 + Math.ceil(q / 2) * 22}" r="9" fill="#E0457B"/>`; return { svg: svg(Math.max(320, 16 + v.g * 62), 100 + Math.ceil(q / 2) * 22, s), text: `${v.n} ÷ ${v.g} = <b>${q}</b> remainder <b>${r}</b>. Each group gets ${q}; ${r} pink ${r === 1 ? 'one is' : 'ones are'} left over.` }; });

  M.lessons.factors = el => widget(el, [{ k: 'n', label: 'Number', min: 2, max: 48, val: 12 }], v => { const fs = []; for (let i = 1; i <= v.n; i++) if (v.n % i === 0) fs.push(i); const pairs = fs.filter(f => f * f <= v.n); let s = '', y = 6; pairs.forEach(f => { const w = v.n / f, c = Math.min(8, 220 / w); const cs = Math.min(14, 300 / Math.max(w, f)); s += Array.from({ length: f * w }, (_, i) => `<rect x="${10 + (i % w) * cs}" y="${y + Math.floor(i / w) * cs}" width="${cs - 2}" height="${cs - 2}" rx="2" fill="var(--accent)" opacity=".85"/>`).join('') + t(10 + w * cs + 36, y + f * cs / 2 + 4, `${f} × ${w}`, 'text-anchor="start"'.replace('text-anchor="start"', '')); y += f * cs + 10; }); return { svg: svg(Math.max(320, 10 + 14 * 48), y + 6, s), text: `${v.n} can be made into ${pairs.length} rectangle${pairs.length > 1 ? 's' : ''}. Factors: <b>${fs.join(', ')}</b>. ${fs.length === 2 ? `Only two factors, so ${v.n} is <b>prime</b>.` : ''}` }; });

  M.lessons.ratiobar = el => widget(el, [{ k: 'a', label: 'Part A', min: 1, max: 9, val: 2 }, { k: 'b', label: 'Part B', min: 1, max: 9, val: 3 }, { k: 'tot', label: 'Total to share', min: 10, max: 100, step: 5, val: 50 }], v => { const n = v.a + v.b, W = 440, w = W / n; return { svg: svg(480, 110, Array.from({ length: n }, (_, i) => `<rect x="${20 + i * w}" y="20" width="${w - 3}" height="42" rx="6" fill="${i < v.a ? '#6C4CF1' : '#E0457B'}"/>`).join('') + t(20 + v.a * w / 2, 90, 'A', 'font-weight="700"') + t(20 + v.a * w + v.b * w / 2, 90, 'B', 'font-weight="700"')), text: `Ratio <b>${v.a} : ${v.b}</b> has ${n} equal parts. Sharing ${v.tot}: one part = ${(v.tot / n).toFixed(2).replace(/\.?0+$/, '')}, so A gets <b>${(v.tot * v.a / n).toFixed(2).replace(/\.?0+$/, '')}</b> and B gets <b>${(v.tot * v.b / n).toFixed(2).replace(/\.?0+$/, '')}</b>.` }; });

  M.lessons.mean = el => widget(el, [{ k: 'a', label: 'Value 1', min: 1, max: 12, val: 3 }, { k: 'b', label: 'Value 2', min: 1, max: 12, val: 8 }, { k: 'c', label: 'Value 3', min: 1, max: 12, val: 5 }, { k: 'd', label: 'Value 4', min: 1, max: 12, val: 10 }, { k: 'e', label: 'Value 5', min: 1, max: 12, val: 4 }], v => { const xs = [v.a, v.b, v.c, v.d, v.e], m = xs.reduce((a, b) => a + b, 0) / 5, s = [...xs].sort((a, b) => a - b); return { svg: svg(340, 170, xs.map((x, i) => `<rect x="${20 + i * 62}" y="${150 - x * 11}" width="48" height="${x * 11}" rx="6" fill="var(--accent)" opacity=".85"/>` + t(44 + i * 62, 145 - x * 11 + 2, x, 'fill="var(--ink)"')).join('') + `<line x1="10" y1="${150 - m * 11}" x2="330" y2="${150 - m * 11}" stroke="#E0457B" stroke-width="3" stroke-dasharray="6 4"/>`), text: `Mean = ${xs.join(' + ')} ÷ 5 = <b>${m.toFixed(1).replace('.0', '')}</b> (the pink line). Median = <b>${s[2]}</b>. Range = <b>${s[4] - s[0]}</b>.` }; });

  /* default: reveal a worked example step by step */
  M.lessons.worked = (el, p, topic) => {
    let q = M.makeQuestion(topic), shown = 0;
    const draw = () => { el.innerHTML = `<div class="lw worked"><div class="wq">${q.prompt}</div><ol class="steps">${q.steps.slice(0, shown).map(s => `<li>${s}</li>`).join('')}</ol><div class="lw-ctl row"><button class="btn sm" id="wNext">${shown < q.steps.length ? 'Show next step' : 'Try another example'}</button></div></div>`; el.querySelector('#wNext').onclick = () => { if (shown < q.steps.length) shown++; else { q = M.makeQuestion(topic); shown = 0; } draw(); }; };
    draw();
  };
})();
