/* IGCSE Extended, part 2: sine rule, cosine rule, area of a triangle, trigonometric graphs and equations (E6.4, E6.5). */
(() => {
  const { ri, pick } = M;
  const { Q, N } = M.cam, A = M.add, S = M.X.S, X = M.X, c = X.c, V = M.V;
  const D = x => x * Math.PI / 180, R = x => x * 180 / Math.PI;
  const r1 = x => Math.round(x * 10) / 10;
  const sinD = x => Math.sin(D(x)), cosD = x => Math.cos(D(x));
  const OPT = { tol: 0.051 };
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));

  /* A triangle drawn with a, b, c opposite A, B, C. Pass text for any side or angle. */
  const tri = (o = {}) => {
    const P = { A: [230, 40], B: [48, 214], C: [380, 214] }, hl = o.hl || [];
    const col = k => hl.includes(k) ? c.K : '#fff';
    let s = X.poly([P.A, P.B, P.C], { fill: 'rgba(255,255,255,.07)', c: '#fff', w: 3 });
    s += X.txt(230, 28, 'A', { s: 20, f: c.Y }) + X.txt(30, 234, 'B', { s: 20, f: c.Y }) + X.txt(398, 234, 'C', { s: 20, f: c.Y });
    if (o.a) s += X.txt(214, 242, o.a, { s: 17, f: col('a'), i: 1 });
    if (o.b) s += X.txt(322, 118, o.b, { s: 17, f: col('b'), a: 'start', i: 1.4 });
    if (o.c) s += X.txt(124, 118, o.c, { s: 17, f: col('c'), a: 'end', i: 1.8 });
    if (o.A) s += X.txt(230, 76, o.A, { s: 15, f: col('A'), i: 2.2 });
    if (o.B) s += X.txt(96, 204, o.B, { s: 15, f: col('B'), i: 2.6 });
    if (o.C) s += X.txt(336, 204, o.C, { s: 15, f: col('C'), i: 3 });
    return X.svg(440, 260, s, 430);
  };
  const T = (say, o, extra) => S(say, tri(o), extra);

  const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹';

  /* ====================================================== SINE RULE */
  A(10, 'g10-e-sine', 'g', 'The sine rule', 'In any triangle, a ÷ sin A = b ÷ sin B = c ÷ sin C. Use it when you know a side and the angle opposite it.',
    { i: '📐', l: 'Surveyors find the width of a river or the height of a cliff by measuring one baseline and two angles. They then use the sine rule.',
      w: 'In every triangle the bigger an angle is, the longer the side opposite it. The sine rule says this link is exact: each side divided by the sine of its opposite angle gives the same number for all three sides.',
      m: 'Match each side with the angle opposite it. Side a faces angle A, not B. Always check your calculator is in degree mode.',
      r: ['Side a is opposite angle A, side b is opposite B, side c is opposite C.', 'To find a side: a / sin A = b / sin B. Put the unknown on top.', 'To find an angle: sin A / a = sin B / b. Put the unknown on top.', 'You need a matching pair: a side and the angle opposite it.', 'An angle found with sin⁻¹ can be acute or obtuse. Check the triangle makes sense.'],
      k: ['opposite', 'sine rule', 'bearing', 'obtuse'] },
    () => {
      const t = pick([0, 0, 1, 1, 2]);
      if (t === 0) { const Aa = ri(30, 70), Bb = ri(40, 80), a = ri(6, 20), v = a * sinD(Bb) / sinD(Aa);
        return N(`In triangle ABC, angle A = ${Aa}°, angle B = ${Bb}° and BC = ${a} cm. Find AC, to 1 decimal place.`, r1(v), 'BC is opposite angle A. AC is opposite angle B. Use b ÷ sin B = a ÷ sin A.', [`BC = a = ${a}, angle A = ${Aa}°. AC = b, angle B = ${Bb}°`, `b ÷ sin ${Bb}° = ${a} ÷ sin ${Aa}°`, `b = ${a} × sin ${Bb}° ÷ sin ${Aa}°`, `AC = ${r1(v)} cm`], OPT); }
      if (t === 1) { const Aa = ri(35, 80), a = ri(9, 20), b = ri(5, a - 1), s = b * sinD(Aa) / a, B = R(Math.asin(s));
        return N(`In triangle ABC, angle A = ${Aa}°, BC = ${a} cm and AC = ${b} cm. Angle B is acute. Find angle B, to 1 decimal place.`, r1(B), 'Put the unknown angle on top: sin B ÷ b = sin A ÷ a. Then use sin⁻¹.', [`sin B ÷ ${b} = sin ${Aa}° ÷ ${a}`, `sin B = ${b} × sin ${Aa}° ÷ ${a} = ${s.toFixed(4)}`, `B = sin⁻¹(${s.toFixed(4)})`, `Angle B = ${r1(B)}°`], OPT); }
      const Aa = ri(30, 60), Bb = ri(40, 70), Cc = 180 - Aa - Bb, c2 = ri(8, 18), v = c2 * sinD(Aa) / sinD(Cc);
      return N(`In triangle ABC, angle A = ${Aa}°, angle B = ${Bb}° and AB = ${c2} cm. Find BC, to 1 decimal place.`, r1(v), 'Find the third angle first. AB is opposite angle C. BC is opposite angle A.', [`Angle C = 180° − ${Aa}° − ${Bb}° = ${Cc}°`, `BC ÷ sin ${Aa}° = ${c2} ÷ sin ${Cc}°`, `BC = ${c2} × sin ${Aa}° ÷ sin ${Cc}°`, `BC = ${r1(v)} cm`], OPT);
    });

  M.addDeep('g10-e-sine', {
    code: 'E6.5', tier: 'Extended',
    goals: ['Label a triangle with a, b, c opposite A, B, C', 'Use the sine rule to find a missing side', 'Use the sine rule to find a missing angle', 'Explain why a missing angle might have two answers', 'Use the sine rule in worded and bearing problems', 'Show clear working for full marks'],
    idea: ['Right-angled trigonometry only works when there is a 90° angle. The sine rule works in every triangle.',
      'In a triangle, the largest angle faces the longest side. The sine rule turns this into an exact equation.',
      'Always name the sides with small letters opposite the capital angle: a faces A, b faces B and c faces C.',
      'You need a matching pair, one side with its opposite angle, plus one more piece of information.'],
    build: () => [
      T('Here is triangle A B C. We name each side with a small letter, using the same letter as the angle it faces. Side a is opposite angle A, side b is opposite angle B, and side c is opposite angle C.', { a: 'a', b: 'b', c: 'c', A: 'A', B: 'B', C: 'C' }),
      T('Look at angle A, at the top. The side opposite it is the one that does not touch it. That is the bottom side, a. Always check this before you start.', { a: 'a', A: 'A', hl: ['a', 'A'] }),
      S('The sine rule says that each side divided by the sine of its opposite angle gives the same value, all around the triangle.', ls('a ÷ sin A = b ÷ sin B = c ÷ sin C')),
      S('We never need all three parts. We pick the two that contain our unknown and the matching pair we know.', ls('a / sin A = b / sin B')),
      T('Example. Angle A is forty-eight degrees. Angle B is sixty-five degrees. Side a is twelve centimetres. We want side b. The matching pair is a and A. The unknown side b goes with angle B.', { a: '12 cm', b: 'b = ?', A: '48°', B: '65°', hl: ['b'] }),
      S('Write the sine rule with the unknown on top. b over sine sixty-five equals twelve over sine forty-eight. Having the unknown on top means we only need to multiply, not divide, at the end.', ls('b / sin 65° = 12 / sin 48°')),
      S('Multiply both sides by sine sixty-five. Then use the calculator to get the answer, keeping the full number until the last step.', ls('b = 12 × sin 65° ÷ sin 48°', 'b = 12 × 0.9063 ÷ 0.7431', 'b = 14.6 cm')),
      S('To find an angle, turn the rule upside down, so that the sines are on top. Then the unknown is on top again. Sine B over b equals sine A over a.', ls('sin B / b = sin A / a')),
      T('Example. Side a is nine point two. Side b is seven point five. Angle A is seventy-two degrees. We want angle B.', { a: '9.2', b: '7.5', A: '72°', B: 'B = ?', hl: ['B'] }),
      S('Sine B equals seven point five times sine seventy-two, divided by nine point two. That is zero point seven seven five. Now use inverse sine on the calculator to get the angle.', ls('sin B = 7.5 × sin 72° ÷ 9.2', 'sin B = 0.7753', 'B = sin⁻¹(0.7753) = 50.8°')),
      S('A warning. The sine of fifty point eight is the same as the sine of its supplement, one hundred and twenty-nine point two. So there can be two possible triangles. This is called the ambiguous case.', ls('sin 50.8° = sin 129.2°')),
      S('When is the second angle possible? Only if the three angles still fit inside one hundred and eighty degrees. In the example, angle A is seventy-two. Seventy-two plus one hundred and twenty-nine is more than one hundred and eighty. So only the acute answer works.', ls('72° + 129.2° = 201.2° > 180°', 'so B = 50.8° only')),
      S('Another general fact helps. The side opposite the larger angle is longer. Here a is longer than b, so angle A is bigger than angle B. That also tells you B is acute.', X.big('longer side ⟷ larger angle', 0))
    ],
    method: ['Sketch the triangle if there is no diagram. Label the sides a, b, c opposite A, B, C.',
      'Write down the known matching pair: a side and the angle opposite it.',
      'If you only have two angles, find the third one first. The angles add up to one hundred and eighty degrees.',
      'To find a side, write a over sine A equals b over sine B, with the unknown on top.',
      'To find an angle, write sine A over a equals sine B over b, with the unknown on top.',
      'Rearrange, enter the whole calculation in one go, and round only at the end.',
      'For an angle, ask: could it be obtuse? Check that the angles still add up to less than one hundred and eighty.'],
    exam: [
      { q: 'ABC is a triangle. Angle A = 48°, angle B = 65° and BC = 12 cm.<br>Calculate the length of <b>AC</b>.', marks: 3, calc: true,
        steps: [{ w: 'BC is opposite A, AC is opposite B', say: 'First match the sides with the angles. B C faces angle A. A C faces angle B. So we have a matching pair, twelve and forty-eight degrees.' },
          { w: 'AC / sin 65° = 12 / sin 48°', say: 'Write the sine rule with the unknown on top.', m: 'M1', why: 'for a correct statement of the sine rule with the correct sides and angles' },
          { w: 'AC = 12 × sin 65° ÷ sin 48°', say: 'Multiply by sine sixty-five to get A C on its own.', m: 'M1', why: 'for rearranging correctly to find AC' },
          { w: 'AC = 14.6 cm', say: 'Type this into the calculator in one go. The answer is fourteen point six three, which rounds to fourteen point six centimetres.', m: 'A1', why: 'for 14.6 (14.63…)' }],
        ans: 'AC = 14.6 cm' },
      { q: 'In triangle ABC, BC = 9.2 cm, AC = 7.5 cm and angle A = 72°. Angle B is acute.<br>Calculate angle <b>B</b>.', marks: 3, calc: true,
        steps: [{ w: 'sin B / 7.5 = sin 72° / 9.2', say: 'A C is opposite B, and B C is opposite A. Put the unknown angle on top: sine B over seven point five equals sine seventy-two over nine point two.', m: 'M1', why: 'for a correct sine rule statement' },
          { w: 'sin B = 7.5 × sin 72° ÷ 9.2 = 0.7753', say: 'Multiply by seven point five to get sine B equals zero point seven seven five.', m: 'M1', why: 'for rearranging to sin B = …' },
          { w: 'B = sin⁻¹(0.7753) = 50.8°', say: 'Now use inverse sine. The answer is fifty point eight degrees.', m: 'A1', why: 'for 50.8° (50.83…)' }],
        ans: 'B = 50.8°' },
      { q: 'In triangle ABC, AB = 14 cm, angle ACB = 38° and angle ABC = 100°.<br>Calculate the length of <b>AC</b>.', marks: 3, calc: true,
        steps: [{ w: 'AB is opposite C (38°). AC is opposite B (100°)', say: 'Careful matching here. The side A B is opposite angle C. The side A C is opposite angle B. The obtuse angle B of one hundred degrees is allowed. The sine rule still works.' },
          { w: 'AC / sin 100° = 14 / sin 38°', say: 'Write the rule with A C on top.', m: 'M1', why: 'for a correct statement of the sine rule' },
          { w: 'AC = 14 × sin 100° ÷ sin 38°', say: 'Rearrange by multiplying by sine one hundred.', m: 'M1', why: 'for the correct rearrangement' },
          { w: 'AC = 22.4 cm', say: 'The calculator gives twenty-two point three nine. So A C is twenty-two point four centimetres. It is the longest side, which fits with the largest angle being opposite it.', m: 'A1', why: 'for 22.4 (22.39…)' }],
        ans: 'AC = 22.4 cm' },
      { q: 'A, B and C are points on level ground. AB = 80 m, angle BAC = 42° and angle ABC = 105°.<br>(a) Find angle ACB. [1]<br>(b) Calculate the distance <b>BC</b>. [3]', marks: 4, calc: true,
        steps: [{ w: '(a) ACB = 180° − 42° − 105° = 33°', say: 'Part a. The angles in a triangle add to one hundred and eighty. Subtract forty-two and one hundred and five to get thirty-three degrees.', m: 'B1', why: 'for 33°' },
          { w: '(b) BC / sin 42° = 80 / sin 33°', say: 'Part b. B C is opposite angle A, which is forty-two degrees. A B is opposite angle C, thirty-three degrees. That is the matching pair.', m: 'M1', why: 'for a correct sine rule statement' },
          { w: 'BC = 80 × sin 42° ÷ sin 33°', say: 'Multiply by sine forty-two.', m: 'M1', why: 'for the correct rearrangement' },
          { w: 'BC = 98.3 m', say: 'That gives ninety-eight point two nine, so ninety-eight point three metres.', m: 'A1', why: 'for 98.3 (98.28…)' }],
        ans: '(a) 33°   (b) BC = 98.3 m' },
      { q: 'In triangle ABC, angle A = 30°, BC = 5 cm and AC = 8 cm.<br>Angle B can be acute or obtuse. Find both possible values of angle B.', marks: 3, calc: true,
        steps: [{ w: 'sin B / 8 = sin 30° / 5', say: 'A C is opposite angle B and B C is opposite angle A. Write sine B over eight equals sine thirty over five.', m: 'M1', why: 'for a correct sine rule statement' },
          { w: 'sin B = 8 × 0.5 ÷ 5 = 0.8', say: 'Sine thirty is a half. So sine B equals eight times a half, divided by five, which is zero point eight.' },
          { w: 'B = 53.1°', say: 'The calculator gives fifty-three point one degrees for the acute angle.', m: 'A1', why: 'for 53.1°' },
          { w: 'B = 180° − 53.1° = 126.9°', say: 'The obtuse angle has the same sine. Subtract from one hundred and eighty to get one hundred and twenty-six point nine. Check: thirty plus one hundred and twenty-six point nine is less than one hundred and eighty, so this triangle exists.', m: 'A1', why: 'for 126.9°' }],
        ans: 'B = 53.1° or 126.9°' }
    ],
    mistakes: [
      { say: 'The commonest slip is pairing a side with the wrong angle. The side must face the angle.', wrong: 'a / sin B = b / sin A', right: 'a / sin A = b / sin B<br>Each side with its opposite angle.' },
      { say: 'Calculators must be in degree mode. If your answers look odd, check the little D at the top of the screen.', wrong: 'sin 65° = 0.8268 (radian mode)', right: 'sin 65° = 0.9063 (degree mode)' },
      { say: 'Rounding early causes lost accuracy marks. Keep the full calculator value until the end.', wrong: 'sin 48° = 0.74, then 12 × 0.91 ÷ 0.74 = 14.76', right: 'Use the whole calculation: 14.6' },
      { say: 'When finding an angle, put the sines on top so you can multiply. Putting them underneath makes you divide in a confusing way.', wrong: '7.5 / sin B = 9.2 / sin 72° gives a messy rearrangement', right: 'sin B / 7.5 = sin 72° / 9.2' }],
    tips: ['Draw a sketch and label the sides, even if there is a diagram. It takes ten seconds and stops mismatches.',
      'Write the sine rule first. Writing it with the correct numbers inside earns the first method mark even if you slip later.',
      'If you are given two angles, find the third one before you start. This is often worth a mark on its own.',
      'The word "obtuse" or the phrase "can be acute or obtuse" tells you the ambiguous case is in play. Give both answers.',
      'Store full calculator values and round only the final answer. Give angles to 1 decimal place and lengths to 3 significant figures unless told otherwise.',
      'Use the sine rule when you have a matching pair. If you have two sides and the angle between them, you need the cosine rule instead.']
  });

  /* ====================================================== COSINE RULE */
  A(10, 'g10-e-cosine', 'g', 'The cosine rule', 'a² = b² + c² − 2bc cos A finds a side when you know two sides and the angle between them. Rearranged, it finds an angle from three sides.',
    { i: '🧭', l: 'Two ships leave a port on different bearings. The cosine rule tells you how far apart they are after they have sailed.',
      w: 'The cosine rule is Pythagoras’ theorem with a correction. When the angle is 90°, cos A = 0 and the correction disappears. For other angles it adds or subtracts the right amount.',
      m: 'Work out 2bc cos A as one product before you subtract. Do not subtract first and then multiply.',
      r: ['a² = b² + c² − 2bc cos A, where A is the angle between b and c.', 'Use it for two sides and the angle between (SAS) or three sides (SSS).', 'For an angle: cos A = (b² + c² − a²) ÷ 2bc.', 'If cos A is negative, A is obtuse.', 'Take the square root at the end when finding a side.'],
      k: ['included angle', 'cosine rule', 'obtuse', 'bearing'] },
    () => {
      const t = pick([0, 1, 1, 2]);
      if (t === 0) { const b = ri(5, 14), c2 = ri(5, 14), Aa = ri(30, 110), v = Math.sqrt(b * b + c2 * c2 - 2 * b * c2 * cosD(Aa));
        return N(`In triangle ABC, AC = ${b} cm, AB = ${c2} cm and angle A = ${Aa}°. Find BC, to 1 decimal place.`, r1(v), 'The angle A is between sides AC and AB, so use a² = b² + c² − 2bc cos A.', [`a² = ${b}² + ${c2}² − 2 × ${b} × ${c2} × cos ${Aa}°`, `a² = ${(b * b + c2 * c2 - 2 * b * c2 * cosD(Aa)).toFixed(2)}`, `a = √ = ${v.toFixed(3)}`, `BC = ${r1(v)} cm`], OPT); }
      let a, b, c2; do { a = ri(5, 15); b = ri(5, 15); c2 = ri(5, 15); } while (a + b <= c2 || a + c2 <= b || b + c2 <= a);
      const which = pick(['A', 'B', 'C']), sides = { A: [a, b, c2], B: [b, a, c2], C: [c2, a, b] }[which], [o, p, q] = sides, ang = R(Math.acos((p * p + q * q - o * o) / (2 * p * q))), nm = { A: 'BC', B: 'AC', C: 'AB' }, others = { A: ['AC', 'AB'], B: ['BC', 'AB'], C: ['BC', 'AC'] }[which];
      return N(`Triangle ABC has ${nm[which]} = ${o} cm, ${others[0]} = ${p} cm and ${others[1]} = ${q} cm. Find angle ${which}, to 1 decimal place.`, r1(ang), `Angle ${which} is opposite ${nm[which]}. Use cos ${which} = (${p}² + ${q}² − ${o}²) ÷ (2 × ${p} × ${q}).`, [`cos ${which} = (${p * p} + ${q * q} − ${o * o}) ÷ ${2 * p * q}`, `cos ${which} = ${((p * p + q * q - o * o) / (2 * p * q)).toFixed(4)}`, `Angle ${which} = cos⁻¹(…) = ${r1(ang)}°`], OPT);
    });

  M.addDeep('g10-e-cosine', {
    code: 'E6.5', tier: 'Extended',
    goals: ['Decide when to use the cosine rule rather than the sine rule', 'Use a² = b² + c² − 2bc cos A to find a side', 'Rearrange the rule to find an angle from three sides', 'Recognise an obtuse angle from a negative cosine', 'Solve problems with bearings using the cosine rule'],
    idea: ['The sine rule needs a matching pair. If you have two sides and the angle between them, there is no matching pair, so the sine rule cannot start.',
      'The cosine rule is built for that case. It also works when you know all three sides and need an angle.',
      'It looks like Pythagoras with an extra term. When the angle is ninety degrees the extra term is zero and we get Pythagoras back.'],
    build: () => [
      T('Two sides are known, b and c, and the angle between them, angle A. We want the side a that faces this angle. There is no side with a known matching angle, so the sine rule cannot start.', { a: 'a = ?', b: '8.4', c: '6.7', A: '58°', hl: ['a'] }),
      S('This is what the cosine rule is for. The side we want, squared, equals b squared plus c squared, minus two b c cosine A.', ls('a² = b² + c² − 2bc cos A')),
      S('Compare it with Pythagoras. For a right angle, cosine of ninety is zero. The last term vanishes and we get a squared equals b squared plus c squared.', ls('A = 90°: cos 90° = 0', 'a² = b² + c²')),
      S('Now the example. Substitute the numbers. b is eight point four, c is six point seven, and the angle is fifty-eight degrees.', ls('a² = 8.4² + 6.7² − 2 × 8.4 × 6.7 × cos 58°')),
      S('Work out the squares and the product separately. Seventy point five six plus forty-four point eight nine, minus one hundred and twelve point five six times zero point five three.', ls('a² = 70.56 + 44.89 − 112.56 × 0.5299', 'a² = 115.45 − 59.65 = 55.80')),
      S('Finally take the square root. The side a is seven point four seven centimetres. Do the whole subtraction before you square root.', ls('a = √55.80 = 7.47 cm')),
      S('To find an angle from three sides, rearrange the rule. Cosine A equals b squared plus c squared minus a squared, all over two b c.', ls('cos A = (b² + c² − a²) ÷ 2bc')),
      T('Example. The sides are nine, seven and twelve. We want the largest angle, which is opposite the twelve.', { a: '12', b: '7', c: '9', C: '?' }),
      S('Let the angle be the one opposite twelve. Cosine of the angle equals nine squared plus seven squared minus twelve squared, over two times nine times seven.', ls('cos θ = (81 + 49 − 144) ÷ (2 × 9 × 7)', 'cos θ = −14 ÷ 126 = −0.1111')),
      S('The cosine is negative, so the angle is obtuse. Inverse cosine on the calculator gives ninety-six point four degrees. A negative cosine is a useful check.', ls('θ = cos⁻¹(−0.1111) = 96.4°'))
    ],
    method: ['Decide which rule to use. Two sides and the angle between them, or three sides, means the cosine rule.',
      'Label the triangle. The side or angle you want is a or A, and the other two sides are b and c.',
      'To find a side, write a² = b² + c² − 2bc cos A and substitute.',
      'Calculate the product 2bc cos A first, then do the subtraction, and take the square root at the end.',
      'To find an angle, use cos A = (b² + c² − a²) ÷ 2bc with the side opposite the angle as a.',
      'Check: the longest side faces the largest angle. A negative cosine means an obtuse angle.',
      'Give lengths to 3 significant figures and angles to 1 decimal place.'],
    exam: [
      { q: 'In triangle ABC, AB = 6.7 cm, AC = 8.4 cm and angle BAC = 58°.<br>Calculate <b>BC</b>.', marks: 4, calc: true,
        steps: [{ w: 'BC² = 8.4² + 6.7² − 2(8.4)(6.7) cos 58°', say: 'We know two sides and the angle between them, so we use the cosine rule. B C is the side opposite angle A.', m: 'M2', why: 'for a correct cosine rule with all values substituted (M1 for one error)' },
          { w: 'BC² = 55.8…', say: 'Work out the squares and the product. Seventy point five six plus forty-four point eight nine, minus about fifty-nine point six five, gives fifty-five point eight.', m: 'A1', why: 'for 55.8 (55.80…)' },
          { w: 'BC = 7.47 cm', say: 'Take the square root to get seven point four seven centimetres.', m: 'A1', why: 'for 7.47 (7.470…)' }],
        ans: 'BC = 7.47 cm' },
      { q: 'The sides of triangle PQR are PQ = 9 cm, QR = 7 cm and PR = 12 cm.<br>Calculate angle <b>PQR</b>.', marks: 4, calc: true,
        steps: [{ w: 'PR is opposite Q', say: 'Angle P Q R is at Q, so the side opposite it is P R, twelve centimetres. That side plays the role of a.' },
          { w: 'cos Q = (9² + 7² − 12²) ÷ (2 × 9 × 7)', say: 'Write the cosine rule rearranged for an angle, with twelve squared being subtracted.', m: 'M2', why: 'for a correct rearranged cosine rule with values substituted' },
          { w: 'cos Q = −14 ÷ 126 = −0.111…', say: 'Eighty-one plus forty-nine minus one hundred and forty-four is minus fourteen. Divide by one hundred and twenty-six.', m: 'A1', why: 'for −0.111… or −1/9' },
          { w: 'Q = 96.4°', say: 'Inverse cosine gives ninety-six point four degrees. It is obtuse because the cosine was negative.', m: 'A1', why: 'for 96.4° (96.38…)' }],
        ans: 'angle PQR = 96.4°' },
      { q: 'A boat leaves a port P and sails 12 km on a bearing of 040°. A second boat leaves P and sails 9 km on a bearing of 110°.<br>How far apart are the boats?', marks: 5, calc: true,
        steps: [{ w: 'Angle between the paths = 110° − 40° = 70°', say: 'The paths leave the port on bearings forty degrees and one hundred and ten degrees. The angle between them is the difference, seventy degrees.', m: 'B1', why: 'for 70°' },
          { w: 'd² = 12² + 9² − 2(12)(9) cos 70°', say: 'We have two sides and the angle between them. Use the cosine rule, with d the distance between the boats.', m: 'M2', why: 'for a correct cosine rule with substitution' },
          { w: 'd² = 144 + 81 − 73.9 = 151.1', say: 'Two times twelve times nine is two hundred and sixteen, times cosine seventy gives seventy-three point nine. One forty-four plus eighty-one minus that is one hundred and fifty-one point one.', m: 'A1', why: 'for 151 (151.1…)' },
          { w: 'd = 12.3 km', say: 'Take the square root. The boats are twelve point three kilometres apart.', m: 'A1', why: 'for 12.3 (12.29…)' }],
        ans: '12.3 km' },
      { q: 'In triangle ABC, AB = 7.2 cm, BC = 9.1 cm and AC = 11.5 cm.<br>Find the size of the <b>largest</b> angle.', marks: 4, calc: true,
        steps: [{ w: 'Largest angle is B, opposite AC (11.5 cm)', say: 'The largest angle faces the longest side. The longest side is A C, so the largest angle is at B.', m: 'B1', why: 'for identifying B (or the side AC) as the one to use' },
          { w: 'cos B = (7.2² + 9.1² − 11.5²) ÷ (2 × 7.2 × 9.1)', say: 'Use the rearranged rule with eleven point five squared subtracted.', m: 'M1', why: 'for a correct rearranged cosine rule' },
          { w: 'cos B = 0.0183…', say: 'Fifty-one point eight four plus eighty-two point eight one minus one hundred and thirty-two point two five is two point four, over one hundred and thirty-one point oh four.' },
          { w: 'B = 89.0°', say: 'The inverse cosine gives eighty-nine point oh degrees. It is just under ninety, so almost a right angle.', m: 'A2', why: 'for 89.0° (A1 for an answer of 88.9° or 89 from rounding)' }],
        ans: 'B = 89.0°' }
    ],
    mistakes: [
      { say: 'Mixing up the order of operations. Multiply two b c cos A first, then subtract it. Do not subtract and then multiply.', wrong: '(b² + c² − 2bc) × cos A', right: 'b² + c² − (2bc × cos A)' },
      { say: 'Forgetting to take the square root at the end of a side calculation.', wrong: 'BC = 55.8', right: 'BC = √55.8 = 7.47' },
      { say: 'Using the cosine rule with the wrong side as a. The side a must be opposite the angle A you use.', wrong: 'a is any side', right: 'a faces A: it is the one not touching the angle.' },
      { say: 'Entering the calculation in pieces and rounding. This loses marks on accuracy.', wrong: 'rounding 2bc cos A to 60 before subtracting', right: 'keep the full value on the calculator' }],
    tips: ['Two sides with the angle between them, or three sides: cosine rule. A matching side and angle: sine rule. Say this to yourself every time.',
      'Write the formula first. A correct formula with substituted numbers usually earns two method marks.',
      'The largest angle faces the longest side. If your answer breaks this, check your work.',
      'In bearings questions, start by drawing a north line at each point and work out the angle inside the triangle. Use the fact that angles on a straight line add to 180 and co-interior angles add to 180.',
      'For angles, use the rearranged form with the squares of the two adjacent sides first.',
      'Do not round until the last line. Give 3 significant figures for lengths, 1 decimal place for angles.']
  });

  /* ====================================================== AREA OF A TRIANGLE */
  A(10, 'g10-e-area', 'g', 'Area of a triangle: ½ab sin C', 'Area = ½ × a × b × sin C, where C is the angle between sides a and b. It works when the height is not given.',
    { i: '🔺', l: 'Land surveyors find the area of an irregular plot by splitting it into triangles. They measure two sides and the angle between them.',
      w: 'The usual area is half base times height. If you know two sides and the angle between them, the height is side × sin of the angle. Substituting that gives the formula.',
      m: 'The angle must be the one between the two sides you use. Using any other angle gives the wrong area.',
      r: ['Area = ½ × a × b × sin C.', 'C is the angle between the sides a and b.', 'To find an angle: sin C = 2 × area ÷ (ab).', 'To find a side, divide 2 × area by b sin C.', 'Use sin⁻¹ and check whether the angle is acute or obtuse.'],
      k: ['included angle', 'area', 'sine'] },
    () => {
      const t = pick([0, 0, 1, 2]);
      if (t === 0) { const a = ri(5, 15), b = ri(5, 15), C = ri(25, 150), v = .5 * a * b * sinD(C);
        return N(`Triangle ABC has AC = ${b} cm, BC = ${a} cm and angle C = ${C}°. Find its area, in cm², to 1 decimal place.`, r1(v), 'The angle is between the two sides. Use ½ × a × b × sin C.', [`Area = ½ × ${a} × ${b} × sin ${C}°`, `= ${(.5 * a * b).toFixed(1)} × ${sinD(C).toFixed(4)}`, `Area = ${r1(v)} cm²`], OPT); }
      if (t === 1) { const a = ri(6, 14), b = ri(6, 14), C = ri(25, 85), ar = .5 * a * b * sinD(C), arR = Math.round(ar * 10) / 10, s = 2 * arR / (a * b);
        if (s >= 1) return M.makeQuestion(M.topics['g10-e-area']);
        const ans = r1(R(Math.asin(s)));
        return N(`Triangle ABC has an area of ${arR} cm², AC = ${b} cm and BC = ${a} cm. Angle C is acute. Find angle C, to 1 decimal place.`, ans, 'Rearrange: sin C = 2 × area ÷ (a × b). Then use sin⁻¹.', [`${arR} = ½ × ${a} × ${b} × sin C`, `sin C = ${2 * arR} ÷ ${a * b} = ${s.toFixed(4)}`, `C = sin⁻¹(${s.toFixed(4)}) = ${ans}°`], OPT); }
      const a = ri(6, 14), C = ri(30, 80), b = ri(6, 14), ar = Math.round(.5 * a * b * sinD(C) * 10) / 10, v = 2 * ar / (a * sinD(C));
      return N(`Triangle ABC has an area of ${ar} cm², BC = ${a} cm and angle C = ${C}°. Find AC, to 1 decimal place.`, r1(v), 'Rearrange: AC = 2 × area ÷ (BC × sin C).', [`${ar} = ½ × ${a} × AC × sin ${C}°`, `AC = ${2 * ar} ÷ (${a} × ${sinD(C).toFixed(4)})`, `AC = ${r1(v)} cm`], OPT);
    });

  M.addDeep('g10-e-area', {
    code: 'E6.5', tier: 'Extended',
    goals: ['Use area = ½ab sin C when the height is not known', 'Know which angle to use: the one between the two sides', 'Rearrange the formula to find an angle or a side', 'Combine the area formula with the sine or cosine rule', 'Find the area of a triangle given three sides'],
    idea: ['Normally the area of a triangle is half the base times the height. But often the height is not given.',
      'Suppose we know two sides and the angle between them. We can find the height using sine.',
      'This gives a neat formula that needs no height at all: half a b sine C.'],
    build: () => [
      T('Take a triangle with two sides a and b around angle C. If we draw the perpendicular height from the top to the base a, we get a right-angled triangle.', { a: 'a', b: 'b', C: 'C' }),
      S('In that right-angled triangle, the height is the hypotenuse b times sine C. The hypotenuse is b and the height is opposite the angle C.', ls('height = b sin C')),
      S('Now use half base times height. The base is a and the height is b sine C.', ls('Area = ½ × a × (b sin C)')),
      S('So the area of a triangle is half a b sine C. It uses two sides and the angle between them. It works for acute angles and obtuse angles, because the sine of an obtuse angle is positive.', X.big('Area = ½ ab sin C', 0)),
      S('Example. Two sides are seven and nine and the angle between them is forty degrees. Multiply a half by seven by nine, then by sine forty.', ls('Area = ½ × 7 × 9 × sin 40°', '= 31.5 × 0.6428', '= 20.2 cm²')),
      S('Now go the other way. The area is thirty, two sides are ten and eight, and the angle between them is acute. Write the formula with the numbers in.', ls('30 = ½ × 10 × 8 × sin C', '30 = 40 sin C')),
      S('Divide by forty to get sine C equals zero point seven five. Inverse sine gives forty-eight point six degrees.', ls('sin C = 0.75', 'C = 48.6°')),
      S('Notice that the word acute matters. Sine of one hundred and thirty-one point four is also zero point seven five. Without the word acute, there are two possible angles.', ls('180° − 48.6° = 131.4°')),
      S('With three sides and no angle, first use the cosine rule to find one angle, then the area formula. This two-step method appears often in exams.', X.cards(['3 sides', 'cosine rule ➜ angle', 'area formula ➜ area'], { sep: '➜', gap: 1.2 }))
    ],
    method: ['Identify the two sides and check that the angle you use is between them.',
      'Write Area = ½ × a × b × sin C and substitute the values.',
      'Work out the whole product on the calculator and give the answer in square units.',
      'To find the angle, rearrange to sin C = 2 × area ÷ (a × b) and use sin⁻¹.',
      'To find a side, rearrange to side = 2 × area ÷ (other side × sin C).',
      'If you know three sides, use the cosine rule to get an angle first, then the area formula.'],
    exam: [
      { q: 'Triangle ABC has AB = 7 cm, BC = 9 cm and angle ABC = 40°.<br>Calculate the area of the triangle.', marks: 2, calc: true,
        steps: [{ w: 'Area = ½ × 7 × 9 × sin 40°', say: 'The angle is between the sides seven and nine, so we can use half a b sine C.', m: 'M1', why: 'for ½ × 7 × 9 × sin 40°' },
          { w: 'Area = 20.2 cm²', say: 'Thirty-one point five times zero point six four three is twenty point two. Do not forget the units, square centimetres.', m: 'A1', why: 'for 20.2 (20.24…)' }],
        ans: '20.2 cm²' },
      { q: 'The area of triangle PQR is 30 cm². PQ = 10 cm and PR = 8 cm. Angle QPR is acute.<br>Calculate angle <b>QPR</b>.', marks: 3, calc: true,
        steps: [{ w: '30 = ½ × 10 × 8 × sin P', say: 'The angle at P is between the sides ten and eight. Substitute into the area formula.', m: 'M1', why: 'for a correct area equation' },
          { w: 'sin P = 0.75', say: 'Half of ten times eight is forty. So forty sine P equals thirty, and sine P is zero point seven five.', m: 'A1', why: 'for sin P = 0.75 or 3/4' },
          { w: 'P = 48.6°', say: 'Use inverse sine. The word acute means we take the answer from the calculator.', m: 'A1', why: 'for 48.6° (48.59…)' }],
        ans: 'angle QPR = 48.6°' },
      { q: 'The sides of a triangle are 11 cm, 13 cm and 15 cm.<br>Calculate the area of the triangle.', marks: 5, calc: true,
        steps: [{ w: 'cos C = (11² + 13² − 15²) ÷ (2 × 11 × 13)', say: 'We know all three sides but no angle. Pick the largest side, fifteen, as the side opposite angle C and use the rearranged cosine rule.', m: 'M2', why: 'for a correct cosine rule with values substituted (M1 for one error)' },
          { w: 'cos C = 65 ÷ 286 → C = 76.9°', say: 'A hundred and twenty-one plus a hundred and sixty-nine minus two twenty-five is sixty-five, over two eighty-six. The angle is seventy-six point nine degrees.', m: 'A1', why: 'for C = 76.9° (76.86…)' },
          { w: 'Area = ½ × 11 × 13 × sin 76.9°', say: 'The angle C is between the sides eleven and thirteen. Use half a b sine C.', m: 'M1', why: 'for a correct area calculation using their angle' },
          { w: 'Area = 69.6 cm²', say: 'The area is sixty-nine point six square centimetres.', m: 'A1', why: 'for 69.6 (69.63…)' }],
        ans: '69.6 cm²' },
      { q: 'Triangle ABC has an area of 36 cm². BC = 12 cm and angle C = 50°.<br>Calculate the length of <b>AC</b>.', marks: 3, calc: true,
        steps: [{ w: '36 = ½ × 12 × AC × sin 50°', say: 'The angle C is between the sides B C and A C. Substitute into the area formula.', m: 'M1', why: 'for a correct area equation' },
          { w: 'AC = 72 ÷ (12 sin 50°)', say: 'Double the area, then divide by twelve times sine fifty.', m: 'M1', why: 'for rearranging correctly' },
          { w: 'AC = 7.83 cm', say: 'Twelve times sine fifty is nine point one nine. Seventy-two divided by that is seven point eight three centimetres.', m: 'A1', why: 'for 7.83 (7.83…)' }],
        ans: 'AC = 7.83 cm' }
    ],
    mistakes: [
      { say: 'Using an angle that is not between the two sides. The angle must sit between them.', wrong: 'Area = ½ × AB × BC × sin A', right: 'Area = ½ × AB × BC × sin B (angle B is between AB and BC)' },
      { say: 'Forgetting the half.', wrong: 'Area = 7 × 9 × sin 40°', right: 'Area = ½ × 7 × 9 × sin 40°' },
      { say: 'Leaving off the units, or using cm for an area. Areas are in square units.', wrong: '20.2 cm', right: '20.2 cm²' },
      { say: 'Using base × height when no height is given, or using the sloping side as the height.', wrong: 'Area = ½ × 7 × 9', right: 'Use the sine formula when you are given an angle, not a height.' }],
    tips: ['If the question gives you two sides and an angle between them and asks for an area, think half a b sine C straight away.',
      'If the area is given and you need an angle, rearrange to sine C and watch for the word acute or obtuse.',
      'Three sides and no angle: cosine rule first, then area. Label which side is opposite which angle.',
      'Show the substitution in the formula. Method marks are given for it.',
      'Questions often have a part (a) using the cosine rule and a part (b) using the area. Use your part (a) answer, but if it is wrong you still get method marks.']
  });

  /* ====================================================== TRIG GRAPHS AND EQUATIONS */
  const sinPlot = (fn, opts = {}) => X.plot({ xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5, gx: 90, gy: .5, lx: 90, w: 430, h: 300, mw: 440, fns: [{ f: fn, c: c.K }], ...opts });
  const sup2 = n => String(n).split('').map(d => sup[+d]).join('');
  const sol = (f, k) => {
    if (f === 'sin') { const x1 = R(Math.asin(k)); return [180 - x1, x1 < 0 ? x1 + 360 : x1].sort((p, q) => p - q); }
    if (f === 'cos') { const x1 = R(Math.acos(k)); return [x1, 360 - x1]; }
    const x1 = R(Math.atan(k)); return k > 0 ? [x1, x1 + 180] : [x1 + 180, x1 + 360];
  };
  const lin = (a, f, b) => `${a === 1 ? '' : a} ${f} x${b === 0 ? '' : b < 0 ? ` − ${-b}` : ` + ${b}`}`.trim();

  A(10, 'g10-e-trigeq', 'g', 'Trigonometric graphs and equations', 'The graphs of sin x, cos x and tan x repeat. Use their symmetry to find every solution between 0° and 360°.',
    { i: '🌊', l: 'Tides, sound waves and alternating current all follow sine or cosine curves. The graphs show how they rise and fall.',
      w: 'A calculator gives one answer for sin x = 0.5. The graph shows there is a second one. Sine and cosine cross any level twice in one cycle, and tangent crosses it twice in 360°.',
      m: 'Do not stop at the calculator’s answer. In 0° to 360°, sine and cosine equations normally have two solutions, and so do tangent equations.',
      r: ['sin and cos have a maximum of 1 and a minimum of −1. They repeat every 360°.', 'tan repeats every 180° and has asymptotes at 90° and 270°.', 'sin x = k: x and 180° − x.', 'cos x = k: x and 360° − x.', 'tan x = k: x and x + 180°.'],
      k: ['asymptote', 'period', 'amplitude', 'solution'] },
    () => {
      const f = pick(['sin', 'cos', 'tan', 'sin', 'cos']);
      let a, b, k, cc;
      if (f === 'tan') { k = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); a = pick([2, 3, 5]); b = pick([-3, -2, -1, 0, 1, 2, 3]); cc = a * k + b; }
      else { k = pick([-.75, -.5, -.25, .25, .5, .75]); a = 4; b = pick([-3, -2, -1, 0, 1, 2, 3]); cc = a * k + b; }
      const s = sol(f, k).map(r1);
      return Q(`Solve <b>${lin(a, f, b)} = ${cc}</b> for 0° ≤ x ≤ 360°. Give your two answers in order, smallest first, to 1 decimal place.`, 'pair', s,
        { tol: 0.051, show: s.join(', '), hint: `First get ${f} x on its own. Then use the calculator for one answer and the graph's symmetry for the other.`,
          steps: [`${a === 1 ? '' : a + ' '}${f} x = ${cc - b}`, `${f} x = ${k}`, `Calculator: ${f}⁻¹(${k}) = ${r1(R(f === 'sin' ? Math.asin(k) : f === 'cos' ? Math.acos(k) : Math.atan(k)))}°`, f === 'sin' ? 'The second solution is 180° minus the first (and add 360° if the first is negative).' : f === 'cos' ? 'The second solution is 360° minus the first.' : 'The second solution is 180° more than the first (use 180° and 360° added if the first is negative).', `x = ${s[0]}° or ${s[1]}°`] });
    });

  M.addDeep('g10-e-trigeq', {
    code: 'E6.4', tier: 'Extended',
    goals: ['Sketch y = sin x, y = cos x and y = tan x for 0° to 360°', 'State key features: maximum, minimum, period and asymptotes', 'Solve sin x = k, cos x = k and tan x = k in a given range', 'Solve equations such as 4 sin x − 1 = 2', 'Use a graph to read off solutions and count them'],
    idea: ['In a right-angled triangle, the angles are between 0 and 90 degrees. The graphs let us use any angle up to 360 degrees and beyond.',
      'The sine graph is a smooth wave. It starts at zero, rises to one, falls to minus one and returns to zero after 360 degrees.',
      'The cosine graph is the same wave starting from the top. The tangent graph is quite different: it has breaks at 90 and 270 degrees.',
      'Because these graphs repeat and have symmetry, one calculator answer gives all the others.'],
    build: () => [
      S('Start with the sine graph. At zero degrees, sine is zero. At ninety degrees it reaches its maximum of one. At one hundred and eighty it is back to zero, and at two hundred and seventy it hits minus one.', sinPlot(x => sinD(x))),
      S('The graph is symmetrical. The value at forty-five degrees is the same as the value at one hundred and thirty-five. The curve is mirror image about the line x equals ninety.', sinPlot(x => sinD(x), { segs: [[90, -1.5, 90, 1.5, c.G, 0]], pts: [[45, sinD(45), c.G, '', 1], [135, sinD(135), c.G, '', 1.4]] })),
      S('The cosine graph has the same shape, but it starts at one. It is the sine curve shifted ninety degrees to the left. It crosses zero at ninety and two hundred and seventy.', sinPlot(x => cosD(x))),
      S('Tangent is different. It goes from zero up to infinity as the angle approaches ninety degrees. There is a vertical break there, called an asymptote. The graph then restarts from minus infinity, passing through zero at one hundred and eighty.', X.plot({ xmin: 0, xmax: 360, ymin: -4, ymax: 4, gx: 90, gy: 1, w: 430, h: 300, mw: 440, fns: [{ f: x => Math.abs(x - 90) < .5 || Math.abs(x - 270) < .5 ? NaN : Math.tan(D(x)), c: c.K }], segs: [[90, -4, 90, 4, c.G, 0], [270, -4, 270, 4, c.G, 0]] })),
      S('Here is how to solve sine x equals zero point five. The calculator gives thirty degrees. The graph shows a second place where the curve is at zero point five, on the other side of the peak.', sinPlot(x => sinD(x), { segs: [[0, .5, 360, .5, c.G, 0]], pts: [[30, .5, c.K, '30°', 1], [150, .5, c.K, '150°', 1.4]] })),
      S('By symmetry about ninety degrees, the second solution is one hundred and eighty minus thirty, which is one hundred and fifty. So x is thirty or one hundred and fifty.', ls('x = 30°', 'x = 180° − 30° = 150°')),
      S('For cosine, the curve is symmetrical about one hundred and eighty. Cosine x equals zero point five gives sixty on the calculator. The second solution is three hundred and sixty minus sixty.', ls('cos x = 0.5', 'x = 60°  or  x = 360° − 60° = 300°')),
      S('For tangent, the graph repeats every one hundred and eighty degrees. Tangent x equals two gives sixty-three point four. The next solution is one hundred and eighty more.', ls('tan x = 2', 'x = 63.4°  or  x = 63.4° + 180° = 243.4°')),
      S('Negative values need care. Sine x equals minus zero point five. The calculator gives minus thirty degrees, which is outside the range. The solutions are in the third and fourth quarters, at two hundred and ten and three hundred and thirty.', sinPlot(x => sinD(x), { segs: [[0, -.5, 360, -.5, c.G, 0]], pts: [[210, -.5, c.K, '210°', 1], [330, -.5, c.K, '330°', 1.4]] })),
      S('To solve an equation like four sine x minus one equals two, first get sine on its own. Add one, then divide by four.', ls('4 sin x − 1 = 2', '4 sin x = 3', 'sin x = 0.75')),
      S('Then x is forty-eight point six degrees from the calculator. And the second solution is one hundred and eighty minus forty-eight point six, which is one hundred and thirty-one point four degrees.', ls('x = 48.6°', 'x = 180° − 48.6° = 131.4°'))
    ],
    method: ['Get the trig function on its own: add or subtract first, then divide.',
      'Use the calculator to find the first solution with sin⁻¹, cos⁻¹ or tan⁻¹.',
      'For sin x = k: the other solution is 180° − x. If k is negative, the solutions are in 180° to 360°.',
      'For cos x = k: the other solution is 360° − x.',
      'For tan x = k: add 180° to the first solution.',
      'Check that every answer is in the range 0° to 360°. Add or subtract 360° if needed.',
      'Check with a quick sketch of the graph: how many times does the line y = k cross the curve?'],
    exam: [
      { q: 'Solve <b>4 sin x − 1 = 2</b> for 0° ≤ x ≤ 360°.', marks: 3, calc: true,
        steps: [{ w: '4 sin x = 3, sin x = 0.75', say: 'First get sine x on its own. Add one to both sides, then divide by four. Sine x equals zero point seven five.', m: 'M1', why: 'for sin x = 0.75 (or 3/4)' },
          { w: 'x = 48.6°', say: 'Inverse sine gives forty-eight point six degrees.', m: 'A1', why: 'for 48.6° (48.59…)' },
          { w: 'x = 180° − 48.6° = 131.4°', say: 'The sine graph is symmetrical about ninety degrees, so the other solution is one hundred and eighty minus forty-eight point six.', m: 'A1', why: 'for 131.4° (131.41…)' }],
        ans: 'x = 48.6° or 131.4°' },
      { q: 'Solve <b>3 tan x = −4</b> for 0° ≤ x ≤ 360°.', marks: 3, calc: true,
        steps: [{ w: 'tan x = −4/3', say: 'Divide both sides by three. Tangent x equals minus four thirds.', m: 'M1', why: 'for tan x = −4/3 or −1.33…' },
          { w: 'calculator: −53.1°', say: 'The calculator gives minus fifty-three point one, which is outside the range. Tangent repeats every one hundred and eighty degrees, so add one hundred and eighty to get into the range.' },
          { w: 'x = 126.9°', say: 'Minus fifty-three point one plus one hundred and eighty is one hundred and twenty-six point nine.', m: 'A1', why: 'for 126.9° (126.87…)' },
          { w: 'x = 306.9°', say: 'Add one hundred and eighty again to get three hundred and six point nine.', m: 'A1', why: 'for 306.9° (306.87…)' }],
        ans: 'x = 126.9° or 306.9°' },
      { q: 'Solve <b>2 cos x + 1 = 0</b> for 0° ≤ x ≤ 360°.', marks: 3, calc: false,
        steps: [{ w: 'cos x = −1/2', say: 'Subtract one, then divide by two. Cosine x equals minus a half.', m: 'M1', why: 'for cos x = −½' },
          { w: 'x = 120°', say: 'Cosine one hundred and twenty is minus a half. This is a known exact value; the calculator gives the same.', m: 'A1', why: 'for 120°' },
          { w: 'x = 360° − 120° = 240°', say: 'The cosine graph is symmetrical about one hundred and eighty, so the other solution is three hundred and sixty minus one hundred and twenty.', m: 'A1', why: 'for 240°' }],
        ans: 'x = 120° or 240°' },
      { q: 'The sketch shows the graph of y = sin x for 0° ≤ x ≤ 360°.<br>(a) Write down the number of solutions of sin x = 0.3 in this range. [1]<br>(b) Write down the number of solutions of sin x = −1 in this range. [1]<br>(c) Write down the value of x for which sin x = 1. [1]', marks: 3, calc: false, video: false,
        steps: [{ w: '(a) 2', say: 'A horizontal line at zero point three crosses the sine curve twice.', m: 'B1', why: 'for 2' },
          { w: '(b) 1', say: 'Minus one is the minimum. The line only touches the curve once, at two hundred and seventy degrees.', m: 'B1', why: 'for 1' },
          { w: '(c) 90°', say: 'The maximum is at ninety degrees.', m: 'B1', why: 'for 90°' }],
        ans: '(a) 2   (b) 1   (c) 90°' },
      { q: 'Solve <b>5 sin x + 2 = 0</b> for 0° ≤ x ≤ 360°.', marks: 4, calc: true,
        steps: [{ w: 'sin x = −0.4', say: 'Subtract two, then divide by five. Sine x equals minus zero point four.', m: 'M1', why: 'for sin x = −0.4' },
          { w: 'calculator: −23.6°', say: 'The calculator gives minus twenty-three point six. This is outside the range.', m: 'B1', why: 'for −23.6° seen (or equivalent)' },
          { w: 'x = 180° + 23.6° = 203.6°', say: 'In the third quarter, the angle is one hundred and eighty plus the acute angle twenty-three point six.', m: 'A1', why: 'for 203.6° (203.57…)' },
          { w: 'x = 360° − 23.6° = 336.4°', say: 'In the fourth quarter, the angle is three hundred and sixty minus twenty-three point six.', m: 'A1', why: 'for 336.4° (336.43…)' }],
        ans: 'x = 203.6° or 336.4°' }
    ],
    mistakes: [
      { say: 'Giving only the calculator answer. In a 0° to 360° range, most equations have two solutions.', wrong: 'sin x = 0.5, so x = 30°', right: 'x = 30° or x = 150°' },
      { say: 'Using the wrong symmetry. Sine uses one hundred and eighty minus, cosine uses three hundred and sixty minus.', wrong: 'cos x = 0.5: x = 60° or 120°', right: 'cos x = 0.5: x = 60° or 300°' },
      { say: 'Giving a negative angle. If your calculator gives a negative angle, add three hundred and sixty or one hundred and eighty as appropriate to bring it into range.', wrong: 'tan x = −1: x = −45°', right: 'x = 135° or 315°' },
      { say: 'Dividing before getting the trig function on its own. Isolate the function first.', wrong: '4 sin x − 1 = 2: sin x = 2 − 1 ÷ 4', right: '4 sin x = 3, then sin x = 0.75' }],
    tips: ['Always draw a quick sketch of the graph. It shows how many solutions to expect and where.',
      'Check your calculator is in degree mode. It is one of the most common causes of lost marks.',
      'Sketch questions: label 90, 180, 270 and 360 on the x-axis and 1 and −1 on the y-axis. Mark where the curve crosses the axes.',
      'tan graphs: draw dotted vertical lines at 90° and 270°. The curve never touches them.',
      'If a question says "for 0° ≤ x ≤ 360°", you must check every solution is inside the range.',
      'Exact values (sin 30° = ½, cos 60° = ½, tan 45° = 1) can be given without a calculator on non-calculator papers.']
  });

  M.reindex();
})();
