/* IGCSE Extended, part 4: 3D trigonometry (E6.6), exponential growth and decay (E1.17), vector geometry (E7.4). */
(() => {
  const { ri, pick } = M;
  const { Q, N } = M.cam, A = M.add, S = M.X.S, X = M.X, c = X.c, V = M.V;
  const D = x => x * Math.PI / 180, R = x => x * 180 / Math.PI;
  const r1 = x => Math.round(x * 10) / 10;
  const OPT = { tol: 0.051 };
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));

  /* ====================================================== 3D TRIGONOMETRY */
  /* cuboid ABCDEFGH (A front-left, B front-right, C back-right, D hidden), same projection as X.cuboid */
  const box3 = (l, w, h, o = {}) => {
    const sx = (x, y) => (x - y) * .866, sy = (x, y, z) => (x + y) * .5 - z, V3 = { A: [0, w, 0], B: [l, w, 0], C: [l, 0, 0], D: [0, 0, 0], E: [0, w, h], F: [l, w, h], G: [l, 0, h], H: [0, 0, h] };
    const all = Object.values(V3).map(p => [sx(p[0], p[1]), sy(...p)]);
    const minx = Math.min(...all.map(a => a[0])), maxx = Math.max(...all.map(a => a[0])), miny = Math.min(...all.map(a => a[1])), maxy = Math.max(...all.map(a => a[1])), Wd = 400, H = 280, u = Math.min((Wd - 110) / (maxx - minx), (H - 80) / (maxy - miny)), ox = Wd / 2 - (minx + maxx) / 2 * u, oy = H / 2 - (miny + maxy) / 2 * u;
    const P = k => { const p = V3[k]; return [ox + sx(p[0], p[1]) * u, oy + sy(...p) * u]; };
    const edge = (a, b, col, wd, dash, i) => X.line(...P(a), ...P(b), { c: col, w: wd, dash, i, nodraw: i == null });
    let s = '';
    ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG'].forEach(e => s += edge(e[0], e[1], '#fff', 2.5));
    ['CD', 'DA', 'DH', 'EH', 'GH'].forEach(e => s += edge(e[0], e[1], 'rgba(255,255,255,.55)', 2, '5 5'));
    (o.lines || []).forEach(([a, b, col, i, dash]) => s += edge(a, b, col || c.K, 4.5, dash, i == null ? .3 : i));
    if (o.right) { const [a, b, cc] = o.right, pa = P(a), pb = P(b), pc = P(cc), u1 = [(pa[0] - pb[0]), (pa[1] - pb[1])], u2 = [(pc[0] - pb[0]), (pc[1] - pb[1])], n1 = Math.hypot(...u1), n2 = Math.hypot(...u2), q = 11; s += `<polyline points="${pb[0] + u1[0] / n1 * q},${pb[1] + u1[1] / n1 * q} ${pb[0] + (u1[0] / n1 + u2[0] / n2) * q},${pb[1] + (u1[1] / n1 + u2[1] / n2) * q} ${pb[0] + u2[0] / n2 * q},${pb[1] + u2[1] / n2 * q}" fill="none" stroke="${c.G}" stroke-width="2"/>`; }
    Object.keys(V3).forEach(k => { const p = P(k), dx = { A: -14, B: 14, C: 14, D: -12, E: -14, F: 14, G: 14, H: -12 }[k], dy = { A: 16, B: 16, C: 6, D: 8, E: -8, F: -8, G: -8, H: -8 }[k]; s += X.txt(p[0] + dx, p[1] + dy, k, { s: 16, f: c.Y }); });
    (o.labels || []).forEach(([a, b, t, i, dx, dy]) => { const pa = P(a), pb = P(b); s += X.txt((pa[0] + pb[0]) / 2 + (dx || 0), (pa[1] + pb[1]) / 2 + (dy || 0), t, { s: 15, f: c.G, i: i == null ? 1 : i }); });
    return X.svg(Wd, H, s, 420);
  };
  const pyr = (o = {}) => {
    const sx = (x, y) => (x - y) * .866, sy = (x, y, z) => (x + y) * .5 - z, l = 4, w = 3, h = 3.6, V3 = { A: [0, w, 0], B: [l, w, 0], C: [l, 0, 0], D: [0, 0, 0], V: [l / 2, w / 2, h], M: [l / 2, w / 2, 0] };
    const all = Object.values(V3).map(p => [sx(p[0], p[1]), sy(...p)]);
    const minx = Math.min(...all.map(a => a[0])), maxx = Math.max(...all.map(a => a[0])), miny = Math.min(...all.map(a => a[1])), maxy = Math.max(...all.map(a => a[1])), Wd = 400, H = 280, u = Math.min((Wd - 110) / (maxx - minx), (H - 80) / (maxy - miny)), ox = Wd / 2 - (minx + maxx) / 2 * u, oy = H / 2 - (miny + maxy) / 2 * u;
    const P = k => { const p = V3[k]; return [ox + sx(p[0], p[1]) * u, oy + sy(...p) * u]; };
    const e = (a, b, col, wd, dash, i) => X.line(...P(a), ...P(b), { c: col, w: wd, dash, i, nodraw: i == null });
    let s = ['AB', 'BC', 'VA', 'VB', 'VC'].map(k => e(k[0], k[1], '#fff', 2.5)).join('') + ['CD', 'DA', 'VD'].map(k => e(k[0], k[1], 'rgba(255,255,255,.55)', 2, '5 5')).join('');
    (o.lines || []).forEach(([a, b, col, i, dash]) => s += e(a, b, col || c.K, 4.5, dash, i == null ? .3 : i));
    Object.keys(V3).forEach(k => { const p = P(k), dx = { A: -14, B: 14, C: 14, D: -12, V: 0, M: 12 }[k], dy = { A: 16, B: 16, C: 6, D: 8, V: -10, M: 16 }[k]; s += X.txt(p[0] + dx, p[1] + dy, k, { s: 16, f: c.Y }); });
    return X.svg(Wd, H, s, 420);
  };

  A(10, 'g10-e-trig3d', 'g', 'Trigonometry and Pythagoras in three dimensions', 'Find the right-angled triangle hidden inside the solid, then use Pythagoras or sin, cos and tan. Draw it separately and label it.',
    { i: '📦', l: 'Builders and engineers find the longest pole that fits in a box, or the slope of a roof edge, by finding triangles inside 3D shapes.',
      w: 'No 3D problem is really hard. Every question is solved by pulling a flat, right-angled triangle out of the solid. The skill is choosing the right one and drawing it clearly.',
      m: 'Do not use a flat triangle that has no right angle. Look for a vertical edge meeting a horizontal line. That gives the right angle.',
      r: ['Space diagonal of a cuboid: d² = l² + w² + h².', 'Find the base diagonal first, then use it with the height.', 'The angle between a line and a plane: use the line and its shadow on the plane.', 'Always sketch the right-angled triangle separately.', 'In a pyramid with a vertical apex, the height meets the base at its centre.'],
      k: ['space diagonal', 'plane', 'cuboid', 'pyramid', 'vertical'] },
    () => {
      const t = pick([0, 1, 2, 3, 4, 5]);
      if (t <= 1) { const l = ri(5, 14), w = ri(4, 12), h = ri(3, 10); const d = Math.sqrt(l * l + w * w + h * h);
        return N(`A cuboid ABCDEFGH has AB = ${l} cm, BC = ${w} cm and CG = ${h} cm. Find the length of the space diagonal <b>AG</b>, to 1 decimal place.`, r1(d), 'First find the diagonal AC of the base, then use it with CG.', [`AC² = ${l}² + ${w}² = ${l * l + w * w}`, `AG² = AC² + CG² = ${l * l + w * w} + ${h * h} = ${l * l + w * w + h * h}`, `AG = ${r1(d)} cm`], OPT); }
      if (t === 2) { const l = ri(5, 14), w = ri(4, 12), h = ri(3, 10), ac = Math.sqrt(l * l + w * w), ang = R(Math.atan(h / ac));
        return N(`A cuboid ABCDEFGH has AB = ${l} cm, BC = ${w} cm and CG = ${h} cm. Find the angle between the diagonal <b>AG</b> and the base <b>ABCD</b>, to 1 decimal place.`, r1(ang), 'The angle is GAC. In the right-angled triangle ACG, CG is opposite and AC is adjacent. Use tan.', [`AC = √(${l}² + ${w}²) = ${ac.toFixed(3)}`, `tan(GAC) = CG ÷ AC = ${h} ÷ ${ac.toFixed(3)}`, `GAC = ${r1(ang)}°`], OPT); }
      if (t === 3) { const [l, w] = pick([[6, 8], [12, 16], [10, 24], [8, 6]]), h = ri(5, 18), ac = Math.sqrt(l * l + w * w), e = Math.sqrt(ac * ac / 4 + h * h);
        return N(`VABCD is a pyramid. The base ABCD is a horizontal rectangle with AB = ${l} cm and BC = ${w} cm. The apex V is vertically above the centre of the base, at a height of ${h} cm. Find the length of the edge <b>VA</b>, to 1 decimal place.`, r1(e), 'The centre M of the base is half way along the diagonal AC. VMA is a right-angled triangle.', [`AC = √(${l}² + ${w}²) = ${r1(ac)}`, `AM = ${r1(ac / 2)}`, `VA² = ${r1(ac / 2)}² + ${h}²`, `VA = ${r1(e)} cm`], OPT); }
      if (t === 4) { const [l, w] = pick([[6, 8], [12, 16], [10, 24], [8, 6]]), h = ri(5, 18), ac = Math.sqrt(l * l + w * w), ang = R(Math.atan(h / (ac / 2)));
        return N(`VABCD is a pyramid. The base ABCD is a horizontal rectangle with AB = ${l} cm and BC = ${w} cm. The apex V is vertically above the centre of the base, at a height of ${h} cm. Find the angle between the edge <b>VA</b> and the base, to 1 decimal place.`, r1(ang), 'The angle is VAM, where M is the centre. tan = VM ÷ AM.', [`AC = ${r1(ac)}, AM = ${r1(ac / 2)}`, `tan(VAM) = ${h} ÷ ${r1(ac / 2)}`, `VAM = ${r1(ang)}°`], OPT); }
      const a = ri(20, 50), b = ri(15, 40), h = ri(10, 30), d = Math.sqrt(a * a + b * b + h * h);
      return N(`A box is ${a} cm long, ${b} cm wide and ${h} cm high. What is the length of the longest straight rod that fits inside it? Give your answer to 1 decimal place.`, r1(d), 'The longest rod is the space diagonal: √(l² + w² + h²).', [`d² = ${a}² + ${b}² + ${h}² = ${a * a + b * b + h * h}`, `d = ${r1(d)} cm`], OPT);
    });

  M.addDeep('g10-e-trig3d', {
    code: 'E6.6', tier: 'Extended',
    goals: ['Spot the right-angled triangle inside a cuboid or pyramid', 'Use Pythagoras to find a space diagonal', 'Find the angle between a line and a plane', 'Work with pyramids whose apex is above the centre', 'Sketch and label the triangle you use'],
    idea: ['Solving a 3D problem is just a matter of finding a flat right-angled triangle inside it.',
      'The right angle usually comes from a vertical edge meeting a horizontal line on the base.',
      'Redraw that triangle on its own, label the lengths you know, and the question becomes familiar.'],
    build: () => [
      S('Here is a cuboid ABCDEFGH. A B is eight centimetres, B C is six centimetres and C G is five centimetres. We want the length of the diagonal from A up to G, the longest straight line inside the box.', box3(8, 6, 5, { lines: [['A', 'G', c.K, .3]], labels: [['A', 'B', '8', 1, 0, 18], ['B', 'C', '6', 1, 20, 8], ['C', 'G', '5', 1, 16, 4]] })),
      S('We cannot use Pythagoras directly on A G, because A G is not in a right-angled triangle with known sides yet. First draw the diagonal across the base, from A to C. This lies on the flat base.', box3(8, 6, 5, { lines: [['A', 'C', c.G, .3]], right: ['A', 'B', 'C'] })),
      S('Triangle A B C is right-angled at B, with sides eight and six. So A C squared is sixty-four plus thirty-six, which is one hundred. A C is ten.', ls('AC² = 8² + 6² = 100', 'AC = 10 cm')),
      S('Now use triangle A C G. The edge C G is vertical, so it makes a right angle with A C on the base. A C is ten and C G is five.', box3(8, 6, 5, { lines: [['A', 'C', c.G, .1], ['C', 'G', c.K, .3], ['A', 'G', c.K, .5]], right: ['A', 'C', 'G'] })),
      S('Redraw it flat. A right-angled triangle with a base of ten and a height of five. The hypotenuse is A G.', X.svg(340, 180, X.poly([[40, 150], [240, 150], [240, 40]], { fill: 'rgba(255,255,255,.08)', c: '#fff' }) + X.txt(140, 172, 'AC = 10', { s: 16, f: c.G }) + X.txt(252, 100, 'CG = 5', { s: 16, f: c.G, a: 'start' }) + X.txt(120, 86, 'AG = ?', { s: 16, f: c.K }) + X.txt(30, 146, 'A', { s: 18, f: c.Y }) + X.txt(248, 170, 'C', { s: 18, f: c.Y }) + X.txt(248, 36, 'G', { s: 18, f: c.Y }), 340)),,
      S('Pythagoras again. A G squared equals one hundred plus twenty-five, which is one hundred and twenty-five. The square root is eleven point two centimetres.', ls('AG² = 10² + 5² = 125', 'AG = 11.2 cm')),
      S('A shortcut. We used the three edges in turn, so the space diagonal squared is the sum of the three squares: length squared, plus width squared, plus height squared.', X.big('d² = l² + w² + h²', 0)),
      S('Now an angle. What angle does the diagonal A G make with the base? The shadow of A G on the base is A C. So the angle between the line and the plane is angle G A C.', box3(8, 6, 5, { lines: [['A', 'C', c.G, .1], ['C', 'G', c.K, .1], ['A', 'G', c.K, .3]], right: ['A', 'C', 'G'] })),
      S('In triangle A C G, the side opposite to the angle is C G, five, and the adjacent side is A C, ten. That is tangent. Tangent of the angle is five over ten, which is a half.', ls('tan θ = opposite ÷ adjacent', 'tan θ = 5 ÷ 10')),
      S('Inverse tangent of zero point five gives twenty-six point six degrees. This is the angle between the diagonal and the base.', ls('θ = tan⁻¹(0.5) = 26.6°')),
      S('Now a pyramid. Its base is a rectangle and its apex V is straight above the centre M of the base. The vertical line V M is perpendicular to every line in the base, so it makes right angles at M.', pyr({ lines: [['V', 'M', c.K, .3, '5 5'], ['A', 'C', c.G, .6, '5 5']] })),
      S('To find an edge such as V A, use the right-angled triangle V M A. A M is half of the diagonal A C. Do not use the full diagonal here, a common slip.', pyr({ lines: [['V', 'M', c.K, .1, '5 5'], ['M', 'A', c.G, .3, '5 5'], ['V', 'A', c.K, .5]] })),
      S('So first work out A C from the base, halve it to get A M, then apply Pythagoras with the height V M. The angle between V A and the base is angle V A M.', ls('AM = ½ × AC', 'VA² = AM² + VM²', 'tan(VAM) = VM ÷ AM'))
    ],
    method: ['Read the question and identify the line or angle you are asked for.',
      'Find a right-angled triangle that contains it. The right angle is usually where a vertical edge meets the horizontal base.',
      'If you need a length in the base, such as a diagonal, find it first by Pythagoras in the flat rectangle.',
      'Redraw the triangle flat. Label every side you know and the one you want.',
      'Use Pythagoras for lengths, or sin, cos or tan for angles. Keep full calculator values.',
      'For the angle between a line and a plane, use the line and its shadow on the plane.',
      'Give lengths to 3 significant figures and angles to 1 decimal place.'],
    exam: [
      { q: 'ABCDEFGH is a cuboid. AB = 8 cm, BC = 6 cm and CG = 5 cm.<br>(a) Calculate the length of AG. [3]<br>(b) Calculate the angle between AG and the base ABCD. [2]', marks: 5, calc: true,
        steps: [{ w: '(a) AC² = 8² + 6² = 100, AC = 10', say: 'Part a. We need a right-angled triangle containing A G. First find the diagonal across the base, A C, using Pythagoras in the base rectangle.', m: 'M1', why: 'for finding AC (or AC²) from the base' },
          { w: 'AG² = AC² + CG² = 100 + 25', say: 'Now triangle A C G has a right angle at C, because C G is vertical.', m: 'M1', why: 'for using Pythagoras in a triangle with AC and CG' },
          { w: 'AG = √125 = 11.2 cm', say: 'The square root of one hundred and twenty-five is eleven point two.', m: 'A1', why: 'for 11.2 (11.18…)' },
          { w: '(b) tan GAC = CG ÷ AC = 5 ÷ 10', say: 'Part b. The angle between A G and the base is angle G A C. The side opposite is C G, the adjacent side is A C.', m: 'M1', why: 'for tan GAC = 5/10 or equivalent trig statement' },
          { w: 'GAC = 26.6°', say: 'Inverse tangent of zero point five gives twenty-six point six degrees.', m: 'A1', why: 'for 26.6° (26.56…)' }],
        ans: '(a) 11.2 cm   (b) 26.6°' },
      { q: 'VABCD is a pyramid. The base ABCD is a horizontal rectangle with AB = 12 cm and BC = 16 cm. The apex V is vertically above the centre of the base, at a height of 15 cm.<br>(a) Calculate the length of VA. [3]<br>(b) Calculate the angle between VA and the base. [2]', marks: 5, calc: true,
        steps: [{ w: '(a) AC² = 12² + 16² = 400, AC = 20, AM = 10', say: 'Part a. First the diagonal of the base. Twelve squared plus sixteen squared is four hundred, so A C is twenty. The centre M is halfway, so A M is ten.', m: 'M1', why: 'for AM = 10 (or AC = 20 seen)' },
          { w: 'VA² = 10² + 15² = 325', say: 'Triangle V M A has a right angle at M. V M is the height, fifteen.', m: 'M1', why: 'for Pythagoras with AM and VM' },
          { w: 'VA = 18.0 cm', say: 'The square root of three hundred and twenty-five is eighteen point oh.', m: 'A1', why: 'for 18.0 (18.03…)' },
          { w: '(b) tan VAM = 15 ÷ 10', say: 'Part b. The angle between V A and the base is angle V A M. The opposite side is V M and the adjacent side is A M.', m: 'M1', why: 'for tan VAM = 15/10 or equivalent' },
          { w: 'VAM = 56.3°', say: 'Inverse tangent of one point five is fifty-six point three degrees.', m: 'A1', why: 'for 56.3° (56.31…)' }],
        ans: '(a) 18.0 cm   (b) 56.3°' },
      { q: 'A rectangular box is 40 cm long, 30 cm wide and 20 cm high.<br>Calculate the length of the longest straight rod that can fit in the box.', marks: 3, calc: true,
        steps: [{ w: 'Base diagonal² = 40² + 30² = 2500', say: 'The longest rod goes from one corner to the opposite corner, the space diagonal. First find the diagonal of the base. Forty squared plus thirty squared is twenty-five hundred.', m: 'M1', why: 'for finding the base diagonal or its square' },
          { w: 'd² = 2500 + 20² = 2900', say: 'Now add the height squared. Twenty-five hundred plus four hundred is twenty-nine hundred.', m: 'M1', why: 'for adding the square of the height (or using l² + w² + h²)' },
          { w: 'd = 53.9 cm', say: 'The square root of twenty-nine hundred is fifty-three point nine centimetres.', m: 'A1', why: 'for 53.9 (53.85…)' }],
        ans: '53.9 cm' }
    ],
    mistakes: [
      { say: 'Using the full diagonal of the base in a pyramid instead of half of it.', wrong: 'VA² = AC² + VM²', right: 'VA² = AM² + VM² where AM = ½ AC' },
      { say: 'Treating a triangle in 3D as right-angled when it is not. A right angle needs a vertical edge on a horizontal line, or a rectangle’s corner.', wrong: 'triangle ABG has a right angle at A', right: 'AB ⊥ BG, check the right angle first' },
      { say: 'Using the wrong angle. The angle with the base uses the shadow of the line on the base.', wrong: 'angle GAB', right: 'angle GAC (A to G and its shadow A to C)' },
      { say: 'Not drawing the triangle. Labels on a 3D picture are easy to mix up.', wrong: 'working from the 3D picture only', right: 'redraw the right-angled triangle flat' }],
    tips: ['Spend thirty seconds on a flat sketch of each right-angled triangle. It makes the calculation easy.',
      'Mark right angles on your sketch. If you cannot find one, you are using the wrong triangle.',
      '"Angle between a line and a plane" = line and its shadow. Draw the shadow in a different colour.',
      'Keep unrounded values for the second part of the question. For example, use the exact AC when you find AG.',
      'In a pyramid with a vertical apex, the foot of the height is the centre of the base: the midpoint of the diagonals.']
  });

  /* ====================================================== EXPONENTIAL GROWTH AND DECAY */
  const money = x => Math.round(x);

  A(10, 'g10-e-expo', 'n', 'Exponential growth and decay', 'Repeated percentage change: multiply by the same multiplier each time. Growth uses 1 + r/100, decay uses 1 − r/100, and n periods gives a power n.',
    { i: '🌱', l: 'Bank savings with compound interest, a population that doubles, a car losing value each year, and radioactive decay all follow exponential patterns.',
      w: 'A percentage increase of 5% each year multiplies the amount by 1.05 every year. After n years you have multiplied n times, so the amount is the starting value times 1.05 to the power n. That is why it is called exponential: the power changes.',
      m: 'Do not multiply the percentage by the number of years. 5% for 3 years is not 15%. Use the multiplier raised to the power of the number of years.',
      r: ['Growth multiplier = 1 + r/100. Decay multiplier = 1 − r/100.', 'Amount after n periods = start × multiplier^n.', 'To go backwards, divide by the multiplier^n.', 'To find n, try values (trial and improvement) with the calculator.', 'Keep the full calculator value until the last step.'],
      k: ['multiplier', 'compound', 'depreciation', 'growth', 'decay'] },
    () => {
      const t = pick([0, 1, 2, 3, 4]), P = pick([200, 500, 800, 1000, 1500, 2000, 5000, 12000, 25000]), r = pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), n = ri(2, 10);
      if (t === 0) { const v = P * Math.pow(1 + r / 100, n); return N(`${P} is invested at <b>${r}%</b> compound interest each year. Find the value after <b>${n} years</b>, to the nearest whole number.`, money(v), `Multiply by ${1 + r / 100} for each year: P × ${1 + r / 100}^n.`, [`Multiplier = 1 + ${r}/100 = ${1 + r / 100}`, `Value = ${P} × ${1 + r / 100}^${n}`, `= ${v.toFixed(2)}`], { tol: 0.51 }); }
      if (t === 1) { const v = P * Math.pow(1 - r / 100, n); return N(`A machine is worth ${P} when new. It loses <b>${r}%</b> of its value each year. Find its value after <b>${n} years</b>, to the nearest whole number.`, money(v), `Multiply by ${1 - r / 100} for each year.`, [`Multiplier = 1 − ${r}/100 = ${1 - r / 100}`, `Value = ${P} × ${1 - r / 100}^${n}`, `= ${v.toFixed(2)}`], { tol: 0.51 }); }
      if (t === 2) { const v = P * Math.pow(1 + r / 100, n); const vv = Math.round(v); return N(`A population is ${vv} after <b>${n} years</b> of growth at <b>${r}%</b> per year. Find the population at the <b>start</b>, to the nearest whole number.`, money(vv / Math.pow(1 + r / 100, n)), `Divide by the multiplier ${1 + r / 100}, ${n} times: divide by ${1 + r / 100}^${n}.`, [`Start = ${vv} ÷ ${1 + r / 100}^${n}`, `= ${(vv / Math.pow(1 + r / 100, n)).toFixed(2)}`], { tol: 0.51 }); }
      if (t === 3) { const target = P * pick([1.5, 2, 2.5]); let k = 0, v = P; while (v < target && k < 100) { k++; v = P * Math.pow(1 + r / 100, k); } if (k > 40 || k < 3) return M.makeQuestion(M.topics['g10-e-expo']); return N(`${P} is invested at <b>${r}%</b> compound interest each year. After how many <b>whole years</b> will the value first be more than <b>${target}</b>?`, k, 'Use trial and improvement with the multiplier raised to different powers.', [`${P} × ${1 + r / 100}^${k - 1} = ${(P * Math.pow(1 + r / 100, k - 1)).toFixed(0)} (not enough)`, `${P} × ${1 + r / 100}^${k} = ${v.toFixed(0)} (more than ${target})`, `n = ${k}`]); }
      const q = pick([[1200, 1500, 3], [2000, 2600, 4], [500, 800, 5], [4000, 6000, 6]]), [a, b, nn] = q, rate = (Math.pow(b / a, 1 / nn) - 1) * 100;
      return N(`A value grows from <b>${a}</b> to <b>${b}</b> in <b>${nn} years</b> at a constant yearly percentage. Find this percentage, to 1 decimal place.`, r1(rate), `(1 + r/100)^${nn} = ${b} ÷ ${a}. Take the ${nn}th root.`, [`multiplier^${nn} = ${b / a}`, `multiplier = ${(b / a)}^(1/${nn}) = ${Math.pow(b / a, 1 / nn).toFixed(4)}`, `r = ${r1(rate)}%`], OPT);
    });

  M.addDeep('g10-e-expo', {
    code: 'E1.17', tier: 'Extended',
    goals: ['Find the multiplier for a percentage increase or decrease', 'Use start × multiplier^n for growth and decay', 'Work backwards to find the original amount', 'Find the number of periods by trial and improvement', 'Find the rate when the start, end and time are known'],
    idea: ['A one-off percentage change multiplies the amount once. Repeating the change multiplies it again and again.',
      'Multiplying repeatedly by the same number is a power. That is the heart of exponential growth and decay.',
      'The amount does not change by the same number each time. It changes by the same percentage each time.'],
    build: () => [
      S('Start with money in a bank. Two thousand pounds earns five percent interest each year. After one year it is two thousand plus five percent of two thousand, which is two thousand one hundred.', ls('2000 + 5% of 2000 = 2100')),
      S('Adding five percent is the same as multiplying by one point oh five. The multiplier equals one plus the percentage as a decimal. This is a quicker way to work, and it chains.', ls('100% + 5% = 105% = 1.05', '2000 × 1.05 = 2100')),
      S('In year two, the interest is on two thousand one hundred, not on two thousand. Multiply by one point oh five again. We now have two thousand two hundred and five.', ls('2100 × 1.05 = 2205')),
      S('Each year we multiply by the same number. After three years we have multiplied three times. We write that as two thousand times one point oh five to the power three.', ls('2000 × 1.05 × 1.05 × 1.05', '= 2000 × 1.05³ = 2315.25')),
      S('The general rule. The amount after n years equals the starting amount times the multiplier to the power n.', X.big('amount = start × multiplier^n', 0)),
      S('Decay uses the same idea. Suppose a car worth eighteen thousand loses fifteen percent of its value each year. Losing fifteen percent leaves eighty-five percent. The multiplier is zero point eight five.', ls('100% − 15% = 85% = 0.85')),
      S('After four years the car is worth eighteen thousand times zero point eight five to the power four. Enter the whole thing on the calculator. The answer is nine thousand, three hundred and ninety-six.', ls('18000 × 0.85⁴ = 9396.11')),
      S('Let us see how the amounts compare. In growth, the increases get bigger each year. In decay, the decreases get smaller. The graph curves, it is not a straight line.', X.plot({ xmin: 0, xmax: 10, ymin: 0, ymax: 4000, gx: 2, gy: 1000, w: 430, h: 300, mw: 440, fns: [{ f: x => 2000 * Math.pow(1.1, x), c: c.K }, { f: x => 2000 * Math.pow(0.9, x), c: c.G }] })),
      S('Working backwards. If the value is now four thousand after three years of five percent growth, divide by one point oh five three times. We do not subtract percentages.', ls('start = 4000 ÷ 1.05³', '= 3455.35')),
      S('To find how many years something takes, use trial and improvement. Try different powers on your calculator until you pass the target. Two thousand grows to more than three thousand when one point oh five to the power n is above one point five.', ls('1.05⁸ = 1.477 (too small)', '1.05⁹ = 1.551 (enough)', 'n = 9 years'))
    ],
    method: ['Find the multiplier. For growth, 1 plus the rate as a decimal. For decay, 1 minus the rate as a decimal.',
      'Write the amount as start × multiplier^n, with the numbers filled in.',
      'Enter the complete calculation on the calculator. Do not round the multiplier or any middle step.',
      'To find the start, divide the end value by the multiplier^n.',
      'To find n, test whole numbers and show two values that bracket the target.',
      'To find a rate, divide end by start, take the nth root, subtract 1, and multiply by 100.',
      'Round at the end and include the units.'],
    exam: [
      { q: 'The population of a town is 25 000. It increases by 3.2% each year.<br>Calculate the population after 8 years. Give your answer correct to the nearest hundred.', marks: 3, calc: true,
        steps: [{ w: 'Multiplier = 1 + 3.2/100 = 1.032', say: 'A three point two percent increase means multiplying by one point oh three two.', m: 'B1', why: 'for 1.032' },
          { w: '25 000 × 1.032⁸', say: 'Eight years means we multiply by the multiplier eight times. Use the power key on your calculator.', m: 'M1', why: 'for 25 000 × 1.032 to the power 8' },
          { w: '= 32 164.6 → 32 200', say: 'The calculator gives thirty-two thousand, one hundred and sixty-four point six. To the nearest hundred, that is thirty-two thousand two hundred.', m: 'A1', why: 'for 32 200 (32 164.6…)' }],
        ans: '32 200' },
      { q: 'A car is bought for $18 000. Its value decreases by 15% each year.<br>Calculate its value after 4 years.', marks: 3, calc: true,
        steps: [{ w: 'Multiplier = 1 − 0.15 = 0.85', say: 'A decrease of fifteen percent leaves eighty-five percent, so the multiplier is zero point eight five.', m: 'B1', why: 'for 0.85' },
          { w: '18 000 × 0.85⁴', say: 'Four years, so the power is four.', m: 'M1', why: 'for 18 000 × 0.85 to the power 4' },
          { w: '= $9 396', say: 'The calculator gives nine thousand, three hundred and ninety-six dollars, and eleven cents. We can round to nine thousand three hundred and ninety-six.', m: 'A1', why: 'for 9 396 (9 396.11…) or 9 400 if rounded sensibly' }],
        ans: '$9 396' },
      { q: '$5000 is invested at 4% compound interest each year.<br>Find the least number of whole years before the investment is worth more than $8000.', marks: 3, calc: true,
        steps: [{ w: '5000 × 1.04ⁿ > 8000', say: 'We need to find the first whole number n where the value is above eight thousand.', m: 'M1', why: 'for a correct equation or trial of 5000 × 1.04ⁿ' },
          { w: 'n = 11: 5000 × 1.04¹¹ = 7697.27', say: 'Try eleven years. The value is seven thousand, six hundred and ninety-seven. Not enough.', m: 'M1', why: 'for a trial showing a value either side of 8000' },
          { w: 'n = 12: 5000 × 1.04¹² = 8005.16', say: 'Try twelve years. The value is eight thousand and five dollars. That is just more than eight thousand. So the answer is twelve years.', m: 'A1', why: 'for 12' }],
        ans: '12 years' },
      { q: 'After 3 years of growth at 5% per year, a population is 4000.<br>Find the population at the start.', marks: 3, calc: true, video: false,
        steps: [{ w: 'start × 1.05³ = 4000', say: 'Write an equation. The start times one point oh five cubed is four thousand.', m: 'M1', why: 'for start × 1.05³ = 4000' },
          { w: 'start = 4000 ÷ 1.05³', say: 'Divide both sides to get the start.', m: 'M1', why: 'for dividing by 1.05³' },
          { w: '= 3455', say: 'The start is three thousand, four hundred and fifty-five.', m: 'A1', why: 'for 3455 (3455.35…)' }],
        ans: '3455' },
      { q: 'A mass of 200 g of a substance decays by 12% every hour.<br>Calculate the mass after 5 hours.', marks: 3, calc: true, video: false,
        steps: [{ w: 'Multiplier = 0.88', say: 'A twelve percent loss leaves eighty-eight percent.', m: 'B1', why: 'for 0.88' },
          { w: '200 × 0.88⁵', say: 'Five hours means the power is five.', m: 'M1', why: 'for 200 × 0.88 to the power 5' },
          { w: '= 105.5 g', say: 'The answer is one hundred and five point five grams.', m: 'A1', why: 'for 105.5 (105.54…)' }],
        ans: '105.5 g' }
    ],
    mistakes: [
      { say: 'Multiplying the rate by the number of years.', wrong: '5% for 3 years = 15%, so × 1.15', right: '× 1.05³' },
      { say: 'Using the wrong multiplier for decay.', wrong: '15% decrease: multiply by 1.15 or by 0.15', right: '× 0.85' },
      { say: 'Rounding the multiplier too early.', wrong: '1.032 rounded to 1.03', right: 'keep 1.032 exactly' },
      { say: 'Subtracting percentages to find the original value, instead of dividing by the multiplier.', wrong: 'original = 4000 − 5% three times', right: 'original = 4000 ÷ 1.05³' }],
    tips: ['Write the multiplier first, and write it as a decimal. This often earns a mark by itself.',
      'On the calculator, type the whole expression with brackets, for example 18000 × 0.85 ^ 4. Do not type in stages.',
      'For "how many years", show two trial values: one below the target, one above. This earns the method marks.',
      'The word "depreciates" means loses value. "Appreciates" means gains value.',
      'To check an answer, ask: should it be larger or smaller than the start? Growth is larger, decay is smaller.',
      'Give money to 2 decimal places unless the question says otherwise.']
  });

  /* ====================================================== VECTOR GEOMETRY */
  const colv = (x, y) => `(${x}, ${y})`;
  const vecPlot = (o = {}) => X.plot({ xmin: -1, xmax: 9, ymin: -1, ymax: 8, gx: 1, gy: 1, w: 430, h: 300, mw: 440, ...o });

  A(10, 'g10-e-vecgeo', 'g', 'Vector geometry and proof', 'Use position vectors, midpoints and ratios on a line. Show that lines are parallel or that points are in a straight line by comparing vectors.',
    { i: '➡️', l: 'Game designers and engineers use vectors to describe movements and positions. Vector proofs show that shapes have the properties we expect.',
      w: 'A vector tells you how to move from one point to another. Going from O to A and then A to B is the same as going straight from O to B. By writing the path from any point to any other in terms of two basic vectors, you can compare directions.',
      m: 'AB means from A to B, so AB = OB − OA. It is "end minus start", not the other way round.',
      r: ['AB = OB − OA, end minus start.', 'Midpoint of AB: OM = ½(OA + OB).', 'If AP : PB = m : n, then OP = OA + m/(m+n) × AB.', 'Parallel vectors are multiples of each other.', 'To show points A, B, C are collinear, show AB is a multiple of BC.'],
      k: ['position vector', 'parallel', 'collinear', 'magnitude', 'column vector'] },
    () => {
      const t = pick([0, 1, 2, 3, 4]), a = [ri(-4, 6), ri(-4, 6)], b = [ri(-4, 8), ri(-4, 8)];
      if (t === 0) return Q(`OA = <b>${colv(...a)}</b> and OB = <b>${colv(...b)}</b>. Find the vector <b>AB</b>. Give the two components, x then y.`, 'pair', [b[0] - a[0], b[1] - a[1]], { show: (b[0] - a[0]) + ', ' + (b[1] - a[1]), hint: 'AB = OB − OA: end minus start.', steps: [`AB = OB − OA`, `= (${b[0]} − ${a[0]}, ${b[1]} − ${a[1]})`, `= ${colv(b[0] - a[0], b[1] - a[1])}`] });
      if (t === 1) { const A2 = [a[0] * 2, a[1] * 2], B2 = [b[0] * 2, b[1] * 2]; return Q(`A is the point <b>${colv(...A2)}</b> and B is the point <b>${colv(...B2)}</b>. M is the <b>midpoint</b> of AB. Find the position vector of M. Give x then y.`, 'pair', [(A2[0] + B2[0]) / 2, (A2[1] + B2[1]) / 2], { show: ((A2[0] + B2[0]) / 2) + ', ' + ((A2[1] + B2[1]) / 2), hint: 'Add the two position vectors and halve.', steps: [`OM = ½(OA + OB)`, `= ½ ${colv(A2[0] + B2[0], A2[1] + B2[1])}`, `= ${colv((A2[0] + B2[0]) / 2, (A2[1] + B2[1]) / 2)}`] }); }
      if (t === 2) { const m = pick([1, 2, 3]), nn = pick([1, 2, 3]), k = m + nn, d = [ri(1, 3) * k, ri(-3, 3) * k], B2 = [a[0] + d[0], a[1] + d[1]], p = [a[0] + d[0] * m / k, a[1] + d[1] * m / k];
        return Q(`OA = <b>${colv(...a)}</b> and OB = <b>${colv(...B2)}</b>. The point P is on AB with <b>AP : PB = ${m} : ${nn}</b>. Find the position vector of P. Give x then y.`, 'pair', p, { show: p[0] + ', ' + p[1], hint: `P is ${m}/${k} of the way from A to B. OP = OA + (${m}/${k}) AB.`, steps: [`AB = ${colv(d[0], d[1])}`, `AP = ${m}/${k} × AB = ${colv(d[0] * m / k, d[1] * m / k)}`, `OP = OA + AP = ${colv(p[0], p[1])}`] }); }
      if (t === 3) { const trip = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), sgn = [pick([-1, 1]), pick([-1, 1])]; return N(`The vector <b>v</b> = <b>${colv(trip[0] * sgn[0], trip[1] * sgn[1])}</b>. Find the magnitude (length) of <b>v</b>.`, trip[2], 'Magnitude = √(x² + y²).', [`|v| = √(${trip[0]}² + ${trip[1]}²) = √${trip[0] ** 2 + trip[1] ** 2}`, `= ${trip[2]}`]); }
      const base = [ri(1, 4), ri(1, 4)], f = pick([2, 3]), kv = base[1] * f, tp = pick([[base[0], base[1]]]);
      return N(`The vectors <b>${colv(base[0] * f, base[1] * f)}</b> and <b>${colv(base[0], 'k')}</b> are parallel. Find the value of <b>k</b>.`, base[1], 'Parallel vectors are multiples of each other. Compare the x-components first.', [`${base[0] * f} = ${f} × ${base[0]}`, `so the second vector is multiplied by ${f}: ${f} × k = ${base[1] * f}`, `k = ${base[1]}`]);
    });

  M.addDeep('g10-e-vecgeo', {
    code: 'E7.4', tier: 'Extended',
    goals: ['Write AB as OB − OA', 'Find a midpoint or a point dividing a line in a ratio', 'Write a vector in terms of a and b by following a path', 'Show that two lines are parallel', 'Show that three points lie on a straight line', 'Find the magnitude of a column vector'],
    idea: ['A vector is a movement. The vector AB is the movement from A to B.',
      'Going from A to B can be done by going back to the origin, then out to B. That gives AB equals minus OA plus OB.',
      'Once you can describe every point by a position vector, midpoints, ratios and parallel lines turn into short calculations.'],
    build: () => [
      S('Here are two points. A is at two, one and B is at six, four. The vector O A takes us from the origin to A. The vector O B takes us from the origin to B.', vecPlot({ segs: [[0, 0, 2, 1, c.K, 0], [0, 0, 6, 4, c.G, .4]], pts: [[2, 1, c.K, 'A (2, 1)', .2], [6, 4, c.G, 'B (6, 4)', .6]] })),
      S('To get from A to B, go back from A to the origin, then out to B. Going back is minus O A. So A B equals minus O A plus O B, which we write as O B minus O A: the end minus the start.', ls('AB = −OA + OB = OB − OA')),
      S('With numbers, take six, four, minus two, one. The result is four, three. So the movement from A to B is four across and three up.', vecPlot({ segs: [[0, 0, 2, 1, c.K, 0], [0, 0, 6, 4, c.G, .2], [2, 1, 6, 4, '#fff', .5]], pts: [[2, 1, c.K, '', .1], [6, 4, c.G, '', .2]] })),
      S('Now the midpoint M of A B. Start at A, then go half way along A B. So O M equals O A plus a half of A B. Simplify, and we get half of O A plus O B.', ls('OM = OA + ½AB', '= OA + ½(OB − OA)', '= ½(OA + OB)')),
      S('Check with numbers. Add two, one and six, four to get eight, five. Half of that is four, two and a half. The midpoint is exactly in the middle.', ls('OM = ½(8, 5) = (4, 2.5)')),
      S('For a ratio, suppose P is on A B with A P to P B equal to two to one. Then A P is two thirds of the way from A to B. The total number of parts is three.', ls('AP : PB = 2 : 1', 'AP = ⅔ AB')),
      S('So O P equals O A plus two thirds of A B. With A at two, one and A B being four, three, the point P is at two plus eight thirds, and one plus two.', ls('OP = OA + ⅔AB', '= (2, 1) + ⅔(4, 3)', '= (4⅔, 3)')),
      S('Now the proof questions use letters. Say O A is a and O B is b. M is the midpoint of O A and N is the midpoint of O B. We want to show M N is parallel to A B.', ls('OA = a, OB = b', 'OM = ½a, ON = ½b')),
      S('M N is the movement from M to N, end minus start. That is half b minus half a, which is half of b minus a.', ls('MN = ON − OM = ½b − ½a', '= ½(b − a)')),
      S('And A B, end minus start, is b minus a. So M N is half of A B. A multiple of another vector means the two are parallel, and also M N is half the length. That completes the proof.', ls('AB = b − a', 'MN = ½AB  ⇒  MN ∥ AB'))
    ],
    method: ['Name the basic vectors, usually OA = a and OB = b.',
      'To go from one point to another, write a path of known vectors and add them. Going backwards along a vector gives the negative.',
      'AB = OB − OA. Always end minus start.',
      'For a ratio, find the fraction of the way along, then add that fraction of the line to the starting point.',
      'To show parallel, write both vectors and show one is a multiple of the other.',
      'To show collinear (in a straight line), show two vectors that share a point are multiples of each other.',
      'Write a short concluding sentence in words: "so MN is parallel to AB".'],
    exam: [
      { q: 'In triangle OAB, OA = <b>a</b> and OB = <b>b</b>. P is the point on AB such that AP : PB = 2 : 1.<br>Find OP in terms of <b>a</b> and <b>b</b>. Give your answer in its simplest form.', marks: 3, calc: false,
        steps: [{ w: 'AB = b − a', say: 'First the vector A B. End minus start, so b minus a.', m: 'B1', why: 'for AB = b − a' },
          { w: 'AP = ⅔(b − a)', say: 'A P to P B is two to one, so A P is two thirds of A B.', m: 'M1', why: 'for ⅔ AB' },
          { w: 'OP = a + ⅔(b − a) = ⅓a + ⅔b', say: 'O P is O A followed by A P. Expand: a minus two thirds a gives one third a. So one third a plus two thirds b.', m: 'A1', why: 'for ⅓a + ⅔b or (a + 2b)/3' }],
        ans: 'OP = ⅓a + ⅔b' },
      { q: 'OAB is a triangle. OA = <b>a</b> and OB = <b>b</b>. M is the midpoint of OA and N is the midpoint of OB.<br>Show that MN is parallel to AB.', marks: 3, calc: false,
        steps: [{ w: 'OM = ½a, ON = ½b', say: 'The midpoints give half of each vector.', m: 'B1', why: 'for OM = ½a and ON = ½b' },
          { w: 'MN = ON − OM = ½b − ½a = ½(b − a)', say: 'M N is end minus start.', m: 'M1', why: 'for MN = ½b − ½a' },
          { w: 'AB = b − a, so MN = ½AB, parallel', say: 'A B is b minus a. So M N is a half of A B. A multiple of the same vector, so the two lines are parallel.', m: 'A1', why: 'for AB = b − a and a statement that MN is a multiple of AB so they are parallel' }],
        ans: 'MN = ½AB, so they are parallel' },
      { q: 'OA = <b>a</b> and OB = <b>b</b>. The point P has position vector OP = ¼<b>a</b> + ¾<b>b</b>.<br>Show that P lies on the line AB and find the ratio AP : PB.', marks: 4, calc: false,
        steps: [{ w: 'AP = OP − OA = ¼a + ¾b − a = ¾b − ¾a', say: 'Work out A P as end minus start. The a terms combine to give minus three quarters a.', m: 'M1', why: 'for AP = OP − OA' },
          { w: 'AP = ¾(b − a) = ¾AB', say: 'Take out the common factor three quarters.', m: 'A1', why: 'for ¾(b − a)' },
          { w: 'AP is a multiple of AB and A is common, so P is on AB', say: 'The vector A P is a multiple of A B and they share the point A. So A, P and B are on a straight line.', m: 'B1', why: 'for a valid conclusion' },
          { w: 'AP : PB = 3 : 1', say: 'A P is three quarters of A B, so P B is the remaining quarter. The ratio is three to one.', m: 'A1', why: 'for 3 : 1' }],
        ans: 'P is on AB with AP : PB = 3 : 1' },
      { q: '<b>p</b> = (3, −2) and <b>q</b> = (−1, 4).<br>Find |2<b>p</b> − <b>q</b>|, correct to 1 decimal place.', marks: 3, calc: true,
        steps: [{ w: '2p − q = (6, −4) − (−1, 4)', say: 'Double p, then subtract q.', m: 'M1', why: 'for a correct method to find 2p − q' },
          { w: '= (7, −8)', say: 'Six minus minus one is seven. Minus four minus four is minus eight.', m: 'A1', why: 'for (7, −8)' },
          { w: '|2p − q| = √(7² + (−8)²) = √113 = 10.6', say: 'The magnitude is the square root of forty-nine plus sixty-four, which is the square root of one hundred and thirteen, ten point six.', m: 'A1', why: 'for 10.6 (10.63…)' }],
        ans: '10.6' }
    ],
    mistakes: [
      { say: 'Getting AB the wrong way round.', wrong: 'AB = OA − OB', right: 'AB = OB − OA' },
      { say: 'Mixing up the ratio direction. AP : PB = 2 : 1 means P is two thirds of the way from A.', wrong: 'AP = ½ AB', right: 'AP = ⅔ AB' },
      { say: 'Not giving a conclusion in a proof. Always finish with a short statement saying what is shown.', wrong: 'MN = ½(b − a) (stops)', right: 'MN = ½AB, so MN is parallel to AB' },
      { say: 'Forgetting that to show three points are in a straight line, the vectors must share a point.', wrong: 'AB ∥ CD, so A, B, C are collinear', right: 'AB = k BC (they share B)' }],
    tips: ['Write the answer in terms of a and b with the smallest brackets you can. "Simplest form" means collected terms.',
      'Mark the points and vectors on a sketch, even a rough one. It prevents direction errors.',
      'Use end minus start every time. It never lets you down.',
      'For "show that" questions, every line of working earns marks. Write all steps.',
      'Magnitude uses Pythagoras: |(x, y)| = √(x² + y²). The negative signs disappear because of the squares.',
      'Use a column vector check on your algebra by testing with simple numbers.']
  });

  M.reindex();
})();
