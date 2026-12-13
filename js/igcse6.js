/* IGCSE: right-angled trigonometry (E6.2, E6.3) and sequences (E2.7), plus syllabus tags for every other Grade 10 topic. */
(() => {
  const { ri, pick } = M;
  const { Q, N } = M.cam, S = M.X.S, X = M.X, c = X.c, V = M.V;
  const D = x => x * Math.PI / 180, R = x => x * 180 / Math.PI;
  const r1 = x => Math.round(x * 10) / 10;
  const OPT = { tol: 0.051 };
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const upgrade = (id, gen, share = 0.75) => { const t = M.topics[id], old = M.fam[t.fam], key = id + '-x'; M.fam[key] = p => Math.random() < share ? gen() : old(p); t.fam = key; };

  /* ====================================================== RIGHT-ANGLED TRIGONOMETRY */
  /* right angle at B; angle at A is the marked angle. Sides: opposite = BC, adjacent = AB, hypotenuse = AC */
  const rt = (o = {}) => {
    const A = [50, 210], B = [330, 210], C = [330, 60], hl = o.hl || [], col = k => hl.includes(k) ? c.K : '#fff';
    let s = X.poly([A, B, C], { fill: 'rgba(255,255,255,.07)', c: '#fff', w: 3 });
    s += `<polyline points="${B[0] - 16},${B[1]} ${B[0] - 16},${B[1] - 16} ${B[0]},${B[1] - 16}" fill="none" stroke="#fff" stroke-width="2"/>`;
    s += X.txt(34, 228, 'A', { s: 18, f: c.Y }) + X.txt(346, 230, 'B', { s: 18, f: c.Y }) + X.txt(346, 56, 'C', { s: 18, f: c.Y });
    if (o.opp) s += X.txt(352, 140, o.opp, { s: 17, f: col('opp'), a: 'start', i: 1 });
    if (o.adj) s += X.txt(190, 238, o.adj, { s: 17, f: col('adj'), i: 1.4 });
    if (o.hyp) s += X.txt(170, 118, o.hyp, { s: 17, f: col('hyp'), a: 'end', i: 1.8 });
    if (o.ang) s += X.txt(112, 202, o.ang, { s: 16, f: c.G, i: 2.2 });
    return X.svg(440, 260, s, 430);
  };
  const T = (say, o, extra) => S(say, rt(o), extra);

  upgrade('g10-trig', () => {
    const t = pick([0, 1, 2, 3, 4, 5, 6]), ang = ri(20, 70), len = ri(5, 30);
    if (t === 0) { const v = len * Math.sin(D(ang)); return N(`In a right-angled triangle, the hypotenuse is <b>${len} cm</b> and one angle is <b>${ang}°</b>. Find the length of the side <b>opposite</b> this angle, to 1 decimal place.`, r1(v), 'Opposite and hypotenuse: use sine. sin = opposite ÷ hypotenuse.', [`sin ${ang}° = opposite ÷ ${len}`, `opposite = ${len} × sin ${ang}°`, `= ${r1(v)} cm`], OPT); }
    if (t === 1) { const v = len * Math.cos(D(ang)); return N(`In a right-angled triangle, the hypotenuse is <b>${len} cm</b> and one angle is <b>${ang}°</b>. Find the length of the side <b>adjacent</b> to this angle, to 1 decimal place.`, r1(v), 'Adjacent and hypotenuse: use cosine. cos = adjacent ÷ hypotenuse.', [`cos ${ang}° = adjacent ÷ ${len}`, `adjacent = ${len} × cos ${ang}°`, `= ${r1(v)} cm`], OPT); }
    if (t === 2) { const v = len * Math.tan(D(ang)); return N(`In a right-angled triangle, the side adjacent to an angle of <b>${ang}°</b> is <b>${len} cm</b>. Find the length of the <b>opposite</b> side, to 1 decimal place.`, r1(v), 'Opposite and adjacent: use tangent. tan = opposite ÷ adjacent.', [`tan ${ang}° = opposite ÷ ${len}`, `opposite = ${len} × tan ${ang}°`, `= ${r1(v)} cm`], OPT); }
    if (t === 3) { const v = len / Math.sin(D(ang)); return N(`In a right-angled triangle, the side <b>opposite</b> an angle of <b>${ang}°</b> is <b>${len} cm</b>. Find the length of the <b>hypotenuse</b>, to 1 decimal place.`, r1(v), 'Use sine, then rearrange: hypotenuse = opposite ÷ sin θ.', [`sin ${ang}° = ${len} ÷ hypotenuse`, `hypotenuse = ${len} ÷ sin ${ang}°`, `= ${r1(v)} cm`], OPT); }
    if (t === 4) { const o = ri(3, 15), a = ri(o + 1, 20), v = R(Math.atan(o / a)); return N(`In a right-angled triangle, the side opposite angle θ is <b>${o} cm</b> and the side adjacent to θ is <b>${a} cm</b>. Find angle θ, to 1 decimal place.`, r1(v), 'Use tan θ = opposite ÷ adjacent, then the inverse tangent.', [`tan θ = ${o} ÷ ${a} = ${(o / a).toFixed(4)}`, `θ = tan⁻¹(${(o / a).toFixed(4)})`, `θ = ${r1(v)}°`], OPT); }
    if (t === 5) { const d = ri(15, 80), a = ri(20, 55), h = d * Math.tan(D(a)); return N(`From a point <b>${d} m</b> from the base of a tower on level ground, the angle of elevation of the top is <b>${a}°</b>. Find the height of the tower, to 1 decimal place.`, r1(h), 'Draw a right-angled triangle. The height is opposite the angle, the distance is adjacent. Use tan.', [`tan ${a}° = height ÷ ${d}`, `height = ${d} × tan ${a}°`, `= ${r1(h)} m`], OPT); }
    const L = ri(4, 12), base = ri(1, L - 2), v = R(Math.acos(base / L)); return N(`A ladder of length <b>${L} m</b> leans against a vertical wall. The foot of the ladder is <b>${base} m</b> from the wall on level ground. Find the angle the ladder makes with the ground, to 1 decimal place.`, r1(v), 'The foot distance is adjacent to the angle, the ladder is the hypotenuse. Use cos.', [`cos θ = ${base} ÷ ${L}`, `θ = cos⁻¹(${(base / L).toFixed(4)})`, `θ = ${r1(v)}°`], OPT);
  });

  M.addDeep('g10-trig', {
    code: 'E6.2, E6.3', tier: 'Core and Extended',
    goals: ['Label the opposite, adjacent and hypotenuse relative to an angle', 'Choose sin, cos or tan using SOH CAH TOA', 'Find missing sides, including when the unknown is on the bottom', 'Find missing angles with the inverse functions', 'Solve angle of elevation and depression problems', 'Use exact values for 30°, 45° and 60°'],
    idea: ['In a right-angled triangle, the ratio of two sides depends only on the angle. Sine, cosine and tangent give those ratios.',
      'To use them, label the sides from the viewpoint of the angle: opposite is across from it, adjacent is next to it and the hypotenuse is the longest side.',
      'SOH CAH TOA reminds us which two sides go with which ratio.'],
    build: () => [
      T('This triangle has a right angle at B. We look at angle A. The hypotenuse is always opposite the right angle, so A C is the hypotenuse. The side opposite angle A, across from it, is B C. The side next to angle A is A B, the adjacent.', { opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse', ang: 'θ' }),
      S('The three ratios have a memory aid. S O H: sine equals opposite over hypotenuse. C A H: cosine equals adjacent over hypotenuse. T O A: tangent equals opposite over adjacent.', X.table(['', 'Ratio', 'Uses'], [['SOH', 'sin θ = O ÷ H', 'opposite, hypotenuse'], ['CAH', 'cos θ = A ÷ H', 'adjacent, hypotenuse'], ['TOA', 'tan θ = O ÷ A', 'opposite, adjacent']], { gap: 1 })),
      S('To choose the ratio, write down the two sides involved: the one you know and the one you want. Suppose we know the hypotenuse is twelve and the angle is thirty-five degrees, and we want the opposite. Opposite and hypotenuse means sine.', rt({ opp: 'x = ?', hyp: '12', ang: '35°', hl: ['opp'] })),
      S('Write sine thirty-five equals x over twelve. To get x, multiply both sides by twelve. So x is twelve times sine thirty-five, which is six point eight eight.', ls('sin 35° = x ÷ 12', 'x = 12 × sin 35°', 'x = 6.88')),
      S('Now the unknown is the hypotenuse. The opposite side is eight, and the angle is forty degrees. Sine of forty equals eight over h. This time the unknown is on the bottom of the fraction.', rt({ opp: '8', hyp: 'h = ?', ang: '40°', hl: ['hyp'] })),
      S('Swap h and sine forty. Divide by sine forty. So h equals eight over sine forty, which is twelve point four four.', ls('sin 40° = 8 ÷ h', 'h = 8 ÷ sin 40°', 'h = 12.4')),
      S('To find an angle, the unknown angle is inside the ratio. Suppose the opposite is seven and the adjacent is nine. That is tangent. Then use the inverse function, tan to the minus one.', rt({ opp: '7', adj: '9', ang: 'θ = ?', hl: ['ang'] })),
      S('Tangent theta equals seven over nine. Theta equals inverse tangent of seven ninths, which is thirty-seven point nine degrees.', ls('tan θ = 7 ÷ 9', 'θ = tan⁻¹(7 ÷ 9)', 'θ = 37.9°')),
      S('Angle of elevation. The angle of elevation is the angle upward from the horizontal to the line of sight. From a point forty metres from a tower, the angle of elevation of the top is thirty-two degrees. The height is opposite the angle, the distance is adjacent. So use tangent.', ls('tan 32° = h ÷ 40', 'h = 40 × tan 32°', 'h = 25.0 m')),
      S('The angle of depression is the angle downwards from the horizontal. It equals the angle of elevation from the other end, because they are alternate angles.', X.big('depression = elevation', 0)),
      S('Some angles have exact values that you must know. For thirty degrees, sine is a half. For forty-five, sine and cosine are root two over two and tangent is one. For sixty, sine is root three over two and cosine is a half.', X.table(['θ', 'sin θ', 'cos θ', 'tan θ'], [['30°', '1/2', '√3/2', '1/√3'], ['45°', '√2/2', '√2/2', '1'], ['60°', '√3/2', '1/2', '√3']], { gap: 1 })),
      S('On a non-calculator paper, you use these. If the hypotenuse is twelve and the angle is sixty, the adjacent side is twelve times cosine sixty, which is six. The opposite side is twelve times root three over two, which is six root three.', ls('adjacent = 12 cos 60° = 6', 'opposite = 12 sin 60° = 6√3'))
    ],
    method: ['Draw and label the triangle, or add the right angle to the diagram.',
      'From the angle you use, label the sides: opposite, adjacent, hypotenuse.',
      'Decide which two sides are involved: the one you know and the one you want.',
      'Choose sin, cos or tan with SOH CAH TOA and write the ratio with the numbers in.',
      'To find a side, rearrange. If the unknown is on the bottom, swap it with the trig value.',
      'To find an angle, use sin⁻¹, cos⁻¹ or tan⁻¹.',
      'Check your answer: the hypotenuse is always the longest side.'],
    exam: [
      { q: 'ABC is a right-angled triangle with the right angle at B. AB = 8.4 cm and angle BAC = 36°.<br>Calculate the length of <b>BC</b>.', marks: 3, calc: true,
        steps: [{ w: 'BC is opposite A. AB is adjacent. Use tan.', say: 'B C is opposite angle A, and A B is adjacent. Opposite and adjacent means tangent.' },
          { w: 'tan 36° = BC ÷ 8.4', say: 'Write the ratio with the numbers in.', m: 'M1', why: 'for a correct trig ratio, tan 36° = BC/8.4' },
          { w: 'BC = 8.4 × tan 36°', say: 'Multiply both sides by eight point four.', m: 'M1', why: 'for rearranging correctly' },
          { w: 'BC = 6.10 cm', say: 'The answer is six point one oh centimetres.', m: 'A1', why: 'for 6.10 (6.102…)' }],
        ans: 'BC = 6.10 cm' },
      { q: 'ABC is a right-angled triangle with the right angle at B. AB = 7.5 cm and AC = 12.5 cm.<br>Calculate the size of angle <b>BAC</b>.', marks: 3, calc: true,
        steps: [{ w: 'AB is adjacent, AC is the hypotenuse. Use cos.', say: 'A B is next to the angle, and A C is the longest side. Adjacent and hypotenuse means cosine.' },
          { w: 'cos A = 7.5 ÷ 12.5 = 0.6', say: 'Write cosine A equals seven point five over twelve point five.', m: 'M1', why: 'for cos A = 7.5/12.5' },
          { w: 'A = cos⁻¹(0.6)', say: 'Use the inverse function.', m: 'M1', why: 'for the use of cos⁻¹' },
          { w: 'A = 53.1°', say: 'The angle is fifty-three point one degrees.', m: 'A1', why: 'for 53.1° (53.13…)' }],
        ans: 'angle BAC = 53.1°' },
      { q: 'From a point A on level ground, the angle of elevation of the top of a tower is 28°. A is 45 m from the base of the tower.<br>(a) Calculate the height of the tower. [2]<br>(b) The point B is 20 m closer to the tower than A. Calculate the angle of elevation of the top of the tower from B. [3]', marks: 5, calc: true,
        steps: [{ w: '(a) h = 45 × tan 28°', say: 'Part a. The height is opposite the angle and the distance is adjacent, so tangent.', m: 'M1', why: 'for 45 × tan 28° or tan 28° = h/45' },
          { w: 'h = 23.9 m', say: 'Forty-five times tangent twenty-eight is twenty-three point nine metres.', m: 'A1', why: 'for 23.9 (23.92…)' },
          { w: '(b) distance from B = 45 − 20 = 25 m', say: 'Part b. B is twenty metres closer, so the distance is twenty-five metres.', m: 'B1', why: 'for 25' },
          { w: 'tan θ = 23.92 ÷ 25', say: 'Now use tangent again, with the unrounded height.', m: 'M1', why: 'for tan θ = their height ÷ 25' },
          { w: 'θ = 43.7°', say: 'Inverse tangent gives forty-three point seven degrees.', m: 'A1', why: 'for 43.7° (43.7…)' }],
        ans: '(a) 23.9 m   (b) 43.7°' },
      { q: 'ABC is a right-angled triangle with the right angle at B. Angle BAC = 60° and AC = 12 cm. Do not use a calculator.<br>Find the exact value of (a) AB, (b) BC.', marks: 3, calc: false,
        steps: [{ w: '(a) AB = 12 cos 60°', say: 'A B is adjacent to the angle, so we use cosine.', m: 'M1', why: 'for 12 cos 60°' },
          { w: 'AB = 12 × ½ = 6 cm', say: 'Cosine sixty is a half.', m: 'A1', why: 'for 6' },
          { w: '(b) BC = 12 sin 60° = 12 × √3/2 = 6√3 cm', say: 'B C is opposite, so use sine. Sine sixty is root three over two. Twelve times that is six root three.', m: 'B1', why: 'for 6√3' }],
        ans: '(a) 6 cm   (b) 6√3 cm' },
      { q: 'A ship sails 25 km on a bearing of 060°.<br>How far north and how far east of its starting point is the ship now?', marks: 4, calc: true, video: false,
        steps: [{ w: 'North = 25 cos 60°', say: 'The bearing is measured from north, so the north distance is adjacent to the angle.', m: 'M1', why: 'for 25 cos 60°' },
          { w: '= 12.5 km', say: 'Cosine sixty is a half.', m: 'A1', why: 'for 12.5' },
          { w: 'East = 25 sin 60°', say: 'The east distance is opposite the angle.', m: 'M1', why: 'for 25 sin 60°' },
          { w: '= 21.7 km', say: 'Twenty-five times root three over two is twenty-one point six five.', m: 'A1', why: 'for 21.7 (21.65…)' }],
        ans: '12.5 km north, 21.7 km east' }
    ],
    mistakes: [
      { say: 'Labelling the sides from the wrong angle. The opposite and adjacent change when you change the angle.', wrong: 'opposite = the side at the bottom, always', right: 'opposite = the side across from the angle you are using' },
      { say: 'When the unknown is on the bottom, multiplying instead of dividing.', wrong: 'sin 40° = 8 ÷ h → h = 8 × sin 40°', right: 'h = 8 ÷ sin 40°' },
      { say: 'Calculator in the wrong mode.', wrong: 'sin 30 = −0.988 (radians)', right: 'sin 30° = 0.5 (degrees)' },
      { say: 'Using the inverse function on the wrong side, or forgetting it.', wrong: 'θ = tan(7 ÷ 9)', right: 'θ = tan⁻¹(7 ÷ 9)' }],
    tips: ['Write SOH CAH TOA at the top of your answer space before you start. It takes two seconds.',
      'Label O, A and H on the diagram in pencil.',
      'Always check the answer is sensible: a leg must be shorter than the hypotenuse.',
      'Do not round until the very end. Use the stored value on the calculator.',
      'For non-calculator questions, the angle will be 30°, 45° or 60°. Learn the exact values.',
      'In bearings problems, bearings are measured clockwise from north. Draw a north line at each point.']
  });

  /* ====================================================== SEQUENCES */
  const nth = (a, b, cc) => `${a === 1 ? '' : a}n² ${b < 0 ? '−' : '+'} ${Math.abs(b)}n ${cc < 0 ? '−' : '+'} ${Math.abs(cc)}`;
  upgrade('g10-seq', () => {
    const t = pick([0, 1, 2, 3, 4, 5]);
    if (t === 0) { const d = ri(2, 9), a0 = ri(-3, 9), first = a0 + d; return Q(`Find the nth term of the sequence <b>${[0, 1, 2, 3].map(i => first + i * d).join(', ')}, …</b> in the form <b>dn + e</b>. Give d, then e.`, 'pair', [d, a0], { show: `${d}, ${a0}`, hint: 'd is the common difference. Then e is the first term minus d.', steps: [`Common difference = ${d}, so d = ${d}`, `e = ${first} − ${d} = ${a0}`, `nth term = ${d}n ${a0 < 0 ? '−' : '+'} ${Math.abs(a0)}`] }); }
    if (t === 1 || t === 2) { const a = pick([1, 2, 3, 4]), b = ri(-5, 6), cc = ri(-4, 7), f = n => a * n * n + b * n + cc, terms = [1, 2, 3, 4, 5].map(f);
      return Q(`Find the nth term of the quadratic sequence <b>${terms.join(', ')}, …</b>. Write it as <b>an² + bn + c</b>. Give a, b, c in that order.`, 'pair', [a, b, cc], { show: `${a}, ${b}, ${cc}`, hint: 'Find the second difference. a is half of it. Subtract an² from each term to leave a linear sequence.', steps: [`First differences: ${terms.slice(1).map((v, i) => v - terms[i]).join(', ')}`, `Second difference = ${2 * a}, so a = ${a}`, `Subtract ${a}n²: ${terms.map((v, i) => v - a * (i + 1) * (i + 1)).join(', ')}`, `This is ${b}n ${cc < 0 ? '−' : '+'} ${Math.abs(cc)}`, `nth term = ${nth(a, b, cc)}`] }); }
    if (t === 3) { const a = pick([2, 3, 4]), cc = ri(-5, 5), n = ri(3, 9), v = a * n * n + cc; return N(`The nth term of a sequence is <b>${a}n² ${cc < 0 ? '−' : '+'} ${Math.abs(cc)}</b>. One term is <b>${v}</b>. Which term (the value of n) is it?`, n, 'Set the nth term equal to the value and solve for n. n must be a positive whole number.', [`${a}n² ${cc < 0 ? '−' : '+'} ${Math.abs(cc)} = ${v}`, `${a}n² = ${v - cc}`, `n² = ${(v - cc) / a}`, `n = ${n}`]); }
    if (t === 4) { const a = ri(1, 5), r = pick([2, 3, 4, 2, 3]), n = ri(5, 7), v = a * Math.pow(r, n - 1); return N(`A geometric sequence starts <b>${a}, ${a * r}, ${a * r * r}, …</b> Find the <b>${n}th</b> term.`, v, 'Each term is the last term times the common ratio. The nth term is a × r^(n−1).', [`Ratio r = ${r}`, `${n}th term = ${a} × ${r}^${n - 1}`, `= ${v}`]); }
    const a = ri(1, 5), b = ri(2, 6), terms = [a, b]; for (let i = 2; i < 8; i++) terms.push(terms[i - 1] + terms[i - 2]);
    return N(`In a sequence each term is the <b>sum of the two terms before it</b>. The first two terms are <b>${a}</b> and <b>${b}</b>. Find the <b>7th</b> term.`, terms[6], 'Add the two previous terms each time.', terms.slice(0, 7).map((v, i) => `Term ${i + 1} = ${v}`));
  });

  M.addDeep('g10-seq', {
    code: 'E2.7', tier: 'Core and Extended',
    goals: ['Find the nth term of a linear sequence', 'Find the nth term of a quadratic sequence using second differences', 'Use geometric sequences and their common ratio', 'Test whether a number is a term of a sequence', 'Continue a sequence from a rule'],
    idea: ['A sequence is a list of numbers that follows a rule. The nth term formula lets you find any term without listing all the ones before.',
      'In a linear sequence, the terms go up by the same amount each time. In a quadratic sequence, the differences themselves go up by the same amount.',
      'In a geometric sequence, each term is multiplied by the same number.'],
    build: () => [
      S('Take seven, eleven, fifteen, nineteen. The terms go up by four each time. This number is the common difference. The nth term begins with four n.', ls('7, 11, 15, 19', 'difference = 4', 'nth term = 4n + …')),
      S('To find what comes after four n, compare with the sequence four n itself: four, eight, twelve, sixteen. Our sequence is always three more. So the nth term is four n plus three.', ls('4n:  4, 8, 12, 16', 'sequence:  7, 11, 15, 19', 'nth term = 4n + 3')),
      S('To find the fiftieth term, put fifty in place of n. Four times fifty plus three is two hundred and three.', ls('50th term = 4 × 50 + 3 = 203')),
      S('Now a quadratic sequence. Five, fourteen, twenty-seven, forty-four. The differences are not constant. They are nine, thirteen, seventeen. But those differences have a constant difference of four. This is the second difference.', X.table(['Term', '5', '14', '27', '44'], [['1st difference', '', '9', '13', '17'], ['2nd difference', '', '', '4', '4']], { gap: 1 })),
      S('The coefficient of n squared is half the second difference. Half of four is two. So the nth term starts with two n squared.', ls('a = 4 ÷ 2 = 2', 'nth term = 2n² + …')),
      S('Subtract two n squared from each term. Two n squared gives two, eight, eighteen, thirty-two. Our sequence minus these is three, six, nine, twelve. That is three n.', ls('2n²:  2, 8, 18, 32', 'sequence − 2n²:  3, 6, 9, 12', '= 3n')),
      S('So the nth term is two n squared plus three n. Check with the first term. Two plus three is five. Correct. Check the third. Eighteen plus nine is twenty-seven. Correct.', ls('nth term = 2n² + 3n', 'n = 3: 18 + 9 = 27 ✓')),
      S('Now a geometric sequence. Three, six, twelve, twenty-four. We multiply by two each time. The common ratio is two. The nth term is the first term times the ratio to the power n minus one.', ls('ratio r = 2', 'nth term = 3 × 2^(n − 1)')),
      S('The tenth term is three times two to the power nine. Two to the nine is five hundred and twelve. Three times that is fifteen hundred and thirty-six.', ls('10th term = 3 × 2⁹ = 3 × 512 = 1536')),
      S('To test whether a number is in a sequence, set the nth term equal to it. Is one hundred a term of three n squared minus two? Then three n squared equals one hundred and two. So n squared is thirty-four. Thirty-four is not a square number, so n is not a whole number. One hundred is not in the sequence.', ls('3n² − 2 = 100', 'n² = 34', 'n is not a whole number'))
    ],
    method: ['Find the first differences. If they are constant, the sequence is linear: the nth term starts with dn.',
      'If the first differences are not constant, find the second differences. If they are constant, the sequence is quadratic.',
      'For a quadratic, a is half of the second difference.',
      'Subtract an² from the terms. The remaining sequence is linear. Find its nth term.',
      'For a geometric sequence, find the ratio by dividing a term by the one before it.',
      'To test for a term, set the formula equal to the number and solve. n must be a positive whole number.',
      'Check by substituting n = 1, 2 and 3.'],
    exam: [
      { q: 'Here are the first four terms of a sequence: 7, 11, 15, 19.<br>(a) Find the nth term. [2]<br>(b) Find the 50th term. [1]', marks: 3, calc: false,
        steps: [{ w: '(a) common difference = 4', say: 'Part a. The terms go up by four each time.', m: 'M1', why: 'for 4n seen' },
          { w: 'nth term = 4n + 3', say: 'Four n gives four, eight, twelve, sixteen. We need three more.', m: 'A1', why: 'for 4n + 3' },
          { w: '(b) 4(50) + 3 = 203', say: 'Part b. Replace n with fifty.', m: 'B1', why: 'for 203' }],
        ans: '(a) 4n + 3   (b) 203' },
      { q: 'Here are the first four terms of a sequence: 5, 14, 27, 44.<br>Find an expression for the nth term.', marks: 4, calc: false,
        steps: [{ w: '1st differences: 9, 13, 17.  2nd difference: 4', say: 'Find the differences and then the differences of those.', m: 'M1', why: 'for the first differences, or the second difference = 4' },
          { w: 'a = 4 ÷ 2 = 2', say: 'The coefficient of n squared is half the second difference.', m: 'M1', why: 'for 2n² seen' },
          { w: 'sequence − 2n²: 3, 6, 9, 12 = 3n', say: 'Subtract two n squared from each term to leave three, six, nine, twelve.', m: 'M1', why: 'for a correct linear sequence 3, 6, 9, 12 or 3n' },
          { w: 'nth term = 2n² + 3n', say: 'Combine the two parts.', m: 'A1', why: 'for 2n² + 3n' }],
        ans: '2n² + 3n' },
      { q: 'The nth term of a sequence is 3n² − 2.<br>(a) Show that 100 is not a term. [2]<br>(b) One term of the sequence is 73. Find n. [2]', marks: 4, calc: true,
        steps: [{ w: '(a) 3n² − 2 = 100, n² = 34', say: 'Part a. Set the formula equal to one hundred and solve.', m: 'M1', why: 'for 3n² − 2 = 100 or n² = 34' },
          { w: '√34 = 5.83… not an integer', say: 'The square root of thirty-four is not a whole number. Since n must be a positive integer, one hundred is not a term.', m: 'A1', why: 'for a conclusion that n is not an integer' },
          { w: '(b) 3n² − 2 = 73, 3n² = 75, n² = 25', say: 'Part b. Add two and divide by three.', m: 'M1', why: 'for n² = 25 or equivalent' },
          { w: 'n = 5', say: 'We take the positive root only, because n is a term number.', m: 'A1', why: 'for n = 5' }],
        ans: '(a) n² = 34, not a square   (b) n = 5' },
      { q: 'The first four terms of a geometric sequence are 3, 6, 12, 24.<br>Find the 10th term.', marks: 3, calc: true,
        steps: [{ w: 'common ratio = 6 ÷ 3 = 2', say: 'Each term is double the last. The common ratio is two.', m: 'B1', why: 'for r = 2' },
          { w: '10th term = 3 × 2⁹', say: 'The nth term is the first times the ratio to the power n minus one.', m: 'M1', why: 'for 3 × 2⁹ or 3 × 2^(n−1) with n = 10' },
          { w: '= 1536', say: 'Two to the nine is five hundred and twelve. Three times five twelve is fifteen hundred and thirty-six.', m: 'A1', why: 'for 1536' }],
        ans: '1536' },
      { q: 'The second term of a geometric sequence is 12. The fifth term is 96.<br>Find the first term and the common ratio.', marks: 4, calc: true, video: false,
        steps: [{ w: 'ar = 12 and ar⁴ = 96', say: 'Write the two terms in terms of a and r.', m: 'M1', why: 'for ar = 12 and ar⁴ = 96' },
          { w: 'ar⁴ ÷ ar = r³ = 96 ÷ 12 = 8', say: 'Divide the second equation by the first to eliminate a.', m: 'M1', why: 'for dividing to get r³ = 8' },
          { w: 'r = 2', say: 'The cube root of eight is two.', m: 'A1', why: 'for r = 2' },
          { w: 'a = 12 ÷ 2 = 6', say: 'Then a is twelve divided by two, which is six.', m: 'A1', why: 'for a = 6' }],
        ans: 'a = 6, r = 2' }
    ],
    mistakes: [
      { say: 'Using the common difference as the coefficient of n in a quadratic sequence.', wrong: '5, 14, 27, 44: nth term = 9n + …', right: 'second difference 4, so a = 2: nth term = 2n² + …' },
      { say: 'Forgetting that a is half of the second difference.', wrong: 'second difference 4, so 4n²', right: 'second difference 4, so 2n²' },
      { say: 'Using the wrong power in the geometric formula.', wrong: '10th term = 3 × 2¹⁰', right: '10th term = 3 × 2⁹' },
      { say: 'Accepting a decimal or negative n. The term number must be a positive whole number.', wrong: 'n = 5.83 so 100 is the 5.83th term', right: 'n is not a whole number, so 100 is not a term' }],
    tips: ['Write the differences underneath the sequence in a small table. It makes the second difference easy to see.',
      'After finding a formula, test n = 1 and n = 2 against the given terms. It is the quickest check.',
      'For a geometric sequence, divide, do not subtract, to find the ratio.',
      'If a question says "show that", you must include the reason: for example, "n² = 34 which is not a square number".',
      'Use brackets for your calculator: 3 × 2 ^ 9. Do not type 3 × 2 ^ 9 as (3×2)^9.']
  });

  /* ====================================================== SYLLABUS TAGS FOR EVERY OTHER GRADE 10 TOPIC */
  const tags = { 'g10-sets': 'E1.2', 'g10-idx': 'E1.7, E2.4', 'g10-roots': 'E1.3', 'g10-fin': 'E1.13, E1.16', 'g10-bounds': 'E1.10', 'g10-mens': 'E5.3, E5.4', 'g10-vec': 'E7.2, E7.3', 'g10-dist': 'E3.4', 'g10-bear': 'E4.3, E4.4', 'g10-mf': 'E9.3', 'g10-ind': 'E8.3', 'g10-subject': 'E2.2',
    'g10-graph': 'E2.10', 'g10-types': 'E1.1', 'g10-order': 'E1.4, E1.5', 'g10-ops': 'E1.6', 'g10-std': 'E1.8', 'g10-estimate': 'E1.9', 'g10-ratio': 'E1.11', 'g10-rates': 'E1.12', 'g10-pct': 'E1.13', 'g10-calc': 'E1.14', 'g10-time': 'E1.15', 'g10-zones': 'E1.15', 'g10-money': 'E1.16',
    'g10-collect': 'E2.2', 'g10-expand': 'E2.2', 'g10-factor': 'E2.2', 'g10-indices': 'E2.4', 'g10-linear': 'E2.5', 'g10-ineq': 'E2.6', 'g10-realgraph': 'E2.9', 'g10-sketch': 'E2.11', 'g10-coords': 'E3.1', 'g10-grad': 'E3.3', 'g10-lines': 'E3.5, E3.6',
    'g10-terms': 'E4.1', 'g10-construct': 'E4.2', 'g10-scale': 'E4.3', 'g10-symm': 'E4.5', 'g10-angles': 'E4.6', 'g10-units': 'E5.1', 'g10-area': 'E5.2', 'g10-compound': 'E5.5', 'g10-prism': 'E5.4', 'g10-pyth': 'E6.1', 'g10-transform': 'E7.1',
    'g10-probintro': 'E8.1, E8.2', 'g10-expected': 'E8.2', 'g10-classify': 'E9.1', 'g10-averages': 'E9.3', 'g10-charts': 'E9.4', 'g10-scatter': 'E9.5' };
  Object.entries(tags).forEach(([id, code]) => { if (M.topics[id] && !M.deep[id]) M.tag(id, code, 'Core and Extended'); });

  M.reindex();
})();
