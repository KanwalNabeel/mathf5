/* IGCSE: deeper lessons and exam-level practice for existing topics. Quadratics, simultaneous equations, functions, circle theorems (E2.5, E2.13, E4.7, E4.8). */
(() => {
  const { ri, pick } = M;
  const { Q, N } = M.cam, S = M.X.S, X = M.X, c = X.c, V = M.V;
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const sp = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n];
  const sg = (n, first) => first ? (n < 0 ? '−' : '') + (Math.abs(n) === 1 ? '' : Math.abs(n)) : (n < 0 ? ' − ' : ' + ') + (Math.abs(n) === 1 ? '' : Math.abs(n));
  const quad = (a, b, cc) => `${sg(a, true)}x² ${b === 0 ? '' : sg(b) + 'x'} ${cc === 0 ? '' : (cc < 0 ? '− ' : '+ ') + Math.abs(cc)}`.replace(/\s+/g, ' ').trim();
  /* swap the question maker of an existing topic: some new exam-level questions, some of the old ones */
  const upgrade = (id, gen, share = 0.75) => { const t = M.topics[id], old = M.fam[t.fam], key = id + '-x'; M.fam[key] = p => Math.random() < share ? gen() : old(p); t.fam = key; };

  /* ====================================================== QUADRATIC EQUATIONS */
  upgrade('g10-quad', () => {
    const t = pick([0, 1, 2, 3, 4, 5]);
    if (t === 0) { const p = pick([2, 2, 3]), q = pick([-5, -3, -1, 1, 3, 5, 7]), s = pick([-4, -3, -2, -1, 1, 2, 3, 4]), a = p, b = p * s + q, cc = q * s;
      const roots = [-q / p, -s]; if (roots.some(x => !isFinite(x))) return null; if (p === 3 && q % 3 !== 0) return null;
      return Q(`Solve <b>${quad(a, b, cc)} = 0</b>. Give both answers, as fractions or decimals.`, 'set', roots, { show: roots.map(x => Number.isInteger(x) ? x : x.toString()).join(', '), hint: `Factorise into (${p}x + ${q})(x + ${s}), then set each bracket to zero.`, steps: [`Factorise: (${p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)})(x ${s < 0 ? '−' : '+'} ${Math.abs(s)}) = 0`, `${p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)} = 0 gives x = ${-q / p}`, `x ${s < 0 ? '−' : '+'} ${Math.abs(s)} = 0 gives x = ${-s}`] }); }
    if (t === 1 || t === 2) { let b, cc, disc; do { b = ri(-7, 7); cc = ri(-9, 6); disc = b * b - 4 * cc; } while (disc <= 0 || Number.isInteger(Math.sqrt(disc)) || b === 0);
      const x1 = (-b - Math.sqrt(disc)) / 2, x2 = (-b + Math.sqrt(disc)) / 2, ans = [r2(x1), r2(x2)];
      return Q(`Solve <b>${quad(1, b, cc)} = 0</b> using the quadratic formula. Give both answers correct to 2 decimal places, smaller first.`, 'pair', ans, { tol: 0.0051, show: ans.join(', '), hint: 'x = (−b ± √(b² − 4ac)) ÷ 2a. Write a, b and c first, putting negative numbers in brackets.', steps: [`a = 1, b = ${b}, c = ${cc}`, `b² − 4ac = ${b * b} − ${4 * cc} = ${disc}`, `x = (${-b} ± √${disc}) ÷ 2`, `x = ${ans[0]} or x = ${ans[1]}`] }); }
    if (t === 3) { const h = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), k = ri(-9, 9), b = 2 * h, cc = h * h + k;
      return Q(`Write <b>${quad(1, b, cc)}</b> in the form <b>(x + a)² + b</b>. Give the two numbers a and b, in that order.`, 'pair', [h, k], { show: `${h}, ${k}`, hint: 'Halve the number in front of x. That is a. Then b is what is left over: c − a².', steps: [`Half of ${b} is ${h}, so a = ${h}`, `(x ${h < 0 ? '−' : '+'} ${Math.abs(h)})² = x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x + ${h * h}`, `b = ${cc} − ${h * h} = ${k}`] }); }
    if (t === 4) { const x0 = ri(3, 12), k = ri(1, 6), area = x0 * (x0 + k);
      return N(`A rectangle has a length of <b>(x + ${k}) cm</b> and a width of <b>x cm</b>. Its area is <b>${area} cm²</b>. Find the value of x.`, x0, 'Write x(x + k) = area, rearrange to equal zero and solve. Reject any negative answer.', [`x(x + ${k}) = ${area}`, `x² + ${k}x − ${area} = 0`, `(x + ${x0 + k})(x − ${x0}) = 0`, `x = ${x0} (x cannot be negative)`]); }
    const r = ri(2, 9), cc = r * r; return Q(`Solve <b>x² − ${cc} = 0</b>. Give both answers.`, 'set', [r, -r], { show: `${r}, ${-r}`, hint: 'x² = number, so x is the positive or negative square root.', steps: [`x² = ${cc}`, `x = ±${r}`] });
  });

  M.addDeep('g10-quad', {
    code: 'E2.5', tier: 'Core and Extended',
    goals: ['Solve quadratic equations by factorising, including when the x² term has a number in front', 'Use the quadratic formula and give answers to a stated accuracy', 'Complete the square and use it to solve equations', 'Form and solve quadratic equations from worded problems', 'Reject answers that do not fit the situation'],
    idea: ['A quadratic equation has an x² term. It can have two answers, one answer or none.',
      'There are three methods: factorising, the formula and completing the square. Factorising is quickest when it works. The formula always works.',
      'The key fact behind factorising is this: if two numbers multiply to give zero, then at least one of them is zero.'],
    build: () => [
      S('Take x squared plus five x plus six equals zero. We look for two numbers that multiply to six and add to five. Those are two and three.', ls('x² + 5x + 6 = 0', 'numbers: 2 and 3', '2 × 3 = 6,  2 + 3 = 5')),
      S('So the expression factorises into x plus two, times x plus three. The equation says this product is zero. So one of the brackets must be zero.', ls('(x + 2)(x + 3) = 0', 'x + 2 = 0  or  x + 3 = 0', 'x = −2  or  x = −3')),
      S('When the number in front of x squared is not one, we use a slightly longer method. Take two x squared plus five x minus three. Multiply the outer numbers, two times minus three, which gives minus six.', ls('2x² + 5x − 3 = 0', 'a × c = 2 × (−3) = −6')),
      S('Find two numbers that multiply to minus six and add to five. Those are six and minus one. Split the middle term using those numbers.', ls('6 and −1', '2x² + 6x − x − 3 = 0')),
      S('Now factorise in pairs. From the first pair, take out two x. From the second pair, take out minus one. Both leave the same bracket, x plus three.', ls('2x(x + 3) − 1(x + 3) = 0', '(2x − 1)(x + 3) = 0', 'x = ½  or  x = −3')),
      S('When the expression will not factorise, use the formula. For a x squared plus b x plus c equals zero, x equals minus b, plus or minus the square root of b squared minus four a c, all over two a.', ls('x = (−b ± √(b² − 4ac)) ÷ 2a')),
      S('Example. Three x squared minus four x minus five equals zero. Here a is three, b is minus four and c is minus five. Put each into brackets, especially the negatives.', ls('x = (−(−4) ± √((−4)² − 4(3)(−5))) ÷ (2 × 3)', 'x = (4 ± √76) ÷ 6')),
      S('The square root of seventy-six is eight point seven two. So x is four plus that, over six, or four minus that, over six. That gives two point one two, or minus zero point seven eight six.', ls('x = 2.12  or  x = −0.786')),
      S('Completing the square rewrites x squared plus six x minus seven as a bracket squared plus a number. Halve the six to get three. Then x plus three all squared gives x squared plus six x plus nine. We have to subtract the extra nine.', ls('x² + 6x − 7 = (x + 3)² − 9 − 7', '= (x + 3)² − 16')),
      S('This makes it easy to solve. Set it to zero and take the square root of both sides, remembering both signs. The solutions are x equals minus three plus or minus four.', ls('(x + 3)² = 16', 'x + 3 = ±4', 'x = 1  or  x = −7')),
      S('In worded problems, form the equation first. A rectangle is x plus five long and x wide, with an area of eighty-four. Multiply out, move everything to one side, and factorise.', ls('x(x + 5) = 84', 'x² + 5x − 84 = 0', '(x + 12)(x − 7) = 0')),
      S('That gives x equals minus twelve or seven. A length cannot be negative, so we reject minus twelve. The width is seven centimetres. Always check that your answer makes sense.', X.big('reject x = −12, so x = 7', 0))
    ],
    method: ['Rearrange so the equation equals zero, with the x² term first.',
      'Try to factorise. Look for two numbers that multiply to a × c and add to b.',
      'If it will not factorise, or the question says "to 2 decimal places", use the formula. Write a, b, c and keep the brackets.',
      'For "completing the square", halve the x coefficient for the bracket, then subtract the square of that half.',
      'In a worded problem, define x, form the equation and solve.',
      'Reject any answer that is impossible, such as a negative length, and say why.',
      'Check by substituting your answers back into the original equation.'],
    exam: [
      { q: 'Solve <b>2x² + 5x − 3 = 0</b> by factorising.', marks: 3, calc: false,
        steps: [{ w: '(2x − 1)(x + 3) = 0', say: 'Multiply the outside numbers, two times minus three, to get minus six. Find two numbers that multiply to minus six and add to five: six and minus one. Split the middle term, then factorise in pairs. The factors are two x minus one, and x plus three.', m: 'M2', why: 'for the correct factorisation (M1 for a factorisation giving two of the three terms correct)' },
          { w: 'x = ½  or  x = −3', say: 'Set each bracket to zero. Two x minus one equals zero gives x equals a half. X plus three equals zero gives x equals minus three.', m: 'A1', why: 'for both solutions' }],
        ans: 'x = ½ or x = −3' },
      { q: 'Solve <b>3x² − 4x − 5 = 0</b>. Give your answers correct to 3 significant figures.', marks: 4, calc: true,
        steps: [{ w: 'x = (4 ± √(16 + 60)) ÷ 6', say: 'This will not factorise nicely, and the question asks for 3 significant figures, so use the formula. A is three, b is minus four and c is minus five. Minus b is plus four. The discriminant is sixteen plus sixty.', m: 'M2', why: 'for a correct substitution into the formula (M1 for one slip such as a sign error)' },
          { w: 'x = (4 ± √76) ÷ 6', say: 'Sixteen plus sixty is seventy-six.', m: 'A1', why: 'for √76 seen' },
          { w: 'x = 2.12  or  x = −0.786', say: 'Four plus eight point seven two, over six, is two point one two. Four minus eight point seven two, over six, is minus zero point seven eight six.', m: 'A1', why: 'for both answers: 2.12 and −0.786' }],
        ans: 'x = 2.12 or x = −0.786' },
      { q: '(a) Write <b>x² − 8x + 3</b> in the form <b>(x + a)² + b</b>. [2]<br>(b) Hence solve <b>x² − 8x + 3 = 0</b>. Give your answers in the form <b>p ± √q</b>. [3]', marks: 5, calc: false,
        steps: [{ w: '(a) (x − 4)² − 13', say: 'Part a. Half of minus eight is minus four. Squaring gives sixteen, but we only have three, so we subtract thirteen.', m: 'B2', why: 'for (x − 4)² − 13 (B1 for (x − 4)² or for b = −13)' },
          { w: '(b) (x − 4)² = 13', say: 'Part b. Set the completed square form equal to zero and move thirteen across.', m: 'M1', why: 'for (x − 4)² = 13' },
          { w: 'x − 4 = ±√13', say: 'Take the square root of both sides, including the plus and minus.', m: 'M1', why: 'for taking square roots with ±' },
          { w: 'x = 4 ± √13', say: 'Add four to both sides. The answer is four plus or minus root thirteen.', m: 'A1', why: 'for 4 ± √13' }],
        ans: '(a) (x − 4)² − 13   (b) x = 4 ± √13' },
      { q: 'A rectangle has a length of (x + 5) cm and a width of x cm. The area of the rectangle is 84 cm².<br>(a) Show that x² + 5x − 84 = 0. [2]<br>(b) Solve the equation and find the perimeter of the rectangle. [4]', marks: 6, calc: false, video: false,
        steps: [{ w: '(a) x(x + 5) = 84', say: 'Area is length times width.', m: 'M1', why: 'for x(x + 5) = 84' },
          { w: 'x² + 5x − 84 = 0', say: 'Expand the bracket and subtract eighty-four from both sides.', m: 'A1', why: 'for expanding and rearranging to the given form' },
          { w: '(b) (x + 12)(x − 7) = 0', say: 'We need two numbers that multiply to minus eighty-four and add to five: twelve and minus seven.', m: 'M1', why: 'for a correct factorisation' },
          { w: 'x = 7 (reject −12)', say: 'A width cannot be negative, so x is seven.', m: 'A1', why: 'for x = 7 with −12 rejected' },
          { w: 'Length = 12, width = 7', say: 'The length is seven plus five, twelve.', m: 'M1', why: 'for finding the length' },
          { w: 'Perimeter = 2(12 + 7) = 38 cm', say: 'Perimeter is twice length plus width, thirty-eight centimetres.', m: 'A1', why: 'for 38' }],
        ans: '(b) x = 7, perimeter 38 cm' }
    ],
    mistakes: [
      { say: 'Not rearranging to equal zero before factorising.', wrong: 'x² + 5x = 14 → x(x + 5) = 14, so x = 14 or x + 5 = 14', right: 'x² + 5x − 14 = 0 → (x + 7)(x − 2) = 0' },
      { say: 'Sign errors in the formula. Put negative numbers in brackets.', wrong: 'b = −4: −b = −4', right: '−b = −(−4) = +4' },
      { say: 'In completing the square, forgetting to subtract the square of the half.', wrong: 'x² + 6x − 7 = (x + 3)² − 7', right: '(x + 3)² − 9 − 7 = (x + 3)² − 16' },
      { say: 'Giving a negative answer for a length without rejecting it.', wrong: 'x = 7 or x = −12', right: 'x = 7, since a length cannot be negative' }],
    tips: ['Set the equation to zero first. Every method starts from there.',
      'Use the formula when you see "give your answer to 2 decimal places", "3 significant figures" or "in surd form".',
      'Check discriminants: if b² − 4ac is negative, there are no real solutions.',
      'On a calculator paper, you can check a solution by using the equation solver or substituting into the original.',
      'In worded problems, show the equation you form. Many marks are for the equation, not just for solving it.',
      'Always state both solutions unless one is rejected, and write the reason when you reject.']
  });

  /* ====================================================== SIMULTANEOUS EQUATIONS */
  const lin = (a, b, cc) => `${sg(a, true)}x ${sg(b)}y = ${cc}`;
  upgrade('g10-simul', () => {
    const t = pick([0, 1, 2]);
    if (t === 0) { let x, y, a, b, cc, d; do { x = ri(-5, 6); y = ri(-5, 6); a = ri(2, 6); b = ri(-5, 5); cc = ri(2, 6); d = ri(-5, 5); } while (!b || !d || a * d === b * cc || x === 0 && y === 0 || Math.abs(a * d - b * cc) < 2);
      const e1 = lin(a, b, a * x + b * y), e2 = lin(cc, d, cc * x + d * y);
      return Q(`Solve the simultaneous equations:<br><b>${e1}</b><br><b>${e2}</b>`, 'xy', { x, y }, { show: `x = ${x}, y = ${y}`, hint: 'Multiply one or both equations so that one letter has the same number in front, then add or subtract.', steps: [`Make the x coefficients equal: multiply the first equation by ${cc} and the second by ${a}`, 'Subtract or add to eliminate x, then solve for y', `x = ${x}, y = ${y}`] }); }
    const x1 = ri(-4, 3), x2 = x1 + ri(1, 5), m = pick([-2, -1, 1, 2, 3]), k = ri(-4, 5), pp = m - (x1 + x2), qq = k + x1 * x2, y1 = m * x1 + k, y2 = m * x2 + k;
    return Q(`Solve the simultaneous equations <b>y = ${m === 1 ? '' : m === -1 ? '−' : m}x ${k < 0 ? '−' : '+'} ${Math.abs(k)}</b> and <b>y = ${quad(1, pp, qq)}</b>. Give your answers as x, y, x, y, with the smaller x first.`, 'pair', [x1, y1, x2, y2], { show: `${x1}, ${y1}, ${x2}, ${y2}`, hint: 'Set the two expressions for y equal to get a quadratic in x. Solve it, then find each y from the line.', steps: ['Set the two expressions for y equal', 'Rearrange to a quadratic equal to zero and factorise', `x = ${x1} or ${x2}`, `y = ${y1} when x = ${x1}; y = ${y2} when x = ${x2}`] });
  });

  M.addDeep('g10-simul', {
    code: 'E2.5', tier: 'Core and Extended',
    goals: ['Solve two linear simultaneous equations by elimination', 'Solve by substitution when one letter is already isolated', 'Solve a linear and a quadratic equation together', 'Understand the solutions as the points where graphs cross', 'Check solutions in both equations'],
    idea: ['Two equations with two unknowns can be solved together because each equation is a condition that both unknowns must meet.',
      'On a graph, each equation is a line or curve. The solutions are the points where they cross.',
      'Elimination removes one letter. Substitution replaces one letter. For a line and a curve, substitution is the usual method.'],
    build: () => [
      S('Here are two equations. Three x plus two y equals twelve. Five x minus two y equals four. Look at the y terms. They are plus two y and minus two y, opposites. If we add the equations, the y terms vanish.', ls('3x + 2y = 12', '5x − 2y = 4', '8x = 16')),
      S('Divide by eight to get x equals two. Now substitute x equals two into either original equation. Three times two plus two y equals twelve. So two y is six and y is three.', ls('x = 2', '3(2) + 2y = 12', 'y = 3')),
      S('Always check in the other equation. Five times two minus two times three is ten minus six, which is four. Correct.', ls('5(2) − 2(3) = 4 ✓')),
      S('Sometimes the coefficients are not matched. Take two x plus three y equals thirteen and five x minus four y equals minus two. Multiply the first equation by four and the second by three. Now both have twelve y, with opposite signs.', ls('(×4)  8x + 12y = 52', '(×3)  15x − 12y = −6')),
      S('Add the equations. Twenty-three x equals forty-six. So x equals two. Substitute back to find y equals three.', ls('23x = 46', 'x = 2', '2(2) + 3y = 13  ⇒  y = 3')),
      S('If the signs of the matched terms are the same, subtract the equations instead. If they are different, add. This is a common source of slips, so always check the signs.', X.cards(['same signs ➜ subtract', 'different signs ➜ add'], { gap: 1.2 })),
      S('Now a line and a curve. y equals x plus one, and x squared plus y squared equals twenty-five. The first equation gives y directly, so replace y in the second equation by x plus one.', ls('x² + (x + 1)² = 25')),
      S('Expand the bracket carefully. X plus one squared is x squared plus two x plus one. Collect terms, and rearrange to equal zero.', ls('x² + x² + 2x + 1 = 25', '2x² + 2x − 24 = 0', 'x² + x − 12 = 0')),
      S('Factorise. x plus four times x minus three equals zero. So x is minus four or three. Substitute each x into the line to find y: minus three, and four.', ls('(x + 4)(x − 3) = 0', 'x = −4:  y = −3', 'x = 3:  y = 4')),
      S('Always pair each x with the correct y. The solutions are the points minus four, minus three, and three, four. These are the places where the line meets the circle.', X.plot({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, gx: 2, gy: 2, w: 430, h: 300, mw: 440, fns: [{ f: x => x + 1, c: c.K }, { f: x => Math.sqrt(Math.max(0, 25 - x * x)), c: c.G }, { f: x => -Math.sqrt(Math.max(0, 25 - x * x)), c: c.G }], pts: [[3, 4, c.Y, '(3, 4)', 1], [-4, -3, c.Y, '(−4, −3)', 1.4]] }))
    ],
    method: ['Label the equations (1) and (2).',
      'For linear pairs, multiply to match the coefficients of one letter. Add if the signs differ, subtract if they are the same.',
      'Solve for the first letter. Substitute into an original equation to find the second.',
      'For a line and a curve, rewrite the line as y = … or x = … and substitute into the curve.',
      'Expand and collect to form a quadratic equal to zero. Solve it.',
      'Find the other letter for each solution, using the linear equation.',
      'Write each pair of answers together, and check in both equations.'],
    exam: [
      { q: 'Solve the simultaneous equations<br><b>3x + 2y = 12</b><br><b>5x − 2y = 4</b>', marks: 3, calc: false,
        steps: [{ w: 'Add: 8x = 16', say: 'The y terms are plus two y and minus two y. They are opposites, so adding the equations eliminates y.', m: 'M1', why: 'for a correct method to eliminate one variable' },
          { w: 'x = 2', say: 'Divide by eight.', m: 'A1', why: 'for x = 2' },
          { w: '3(2) + 2y = 12, y = 3', say: 'Substitute x equals two into the first equation. Six plus two y is twelve, so y is three.', m: 'A1', why: 'for y = 3' }],
        ans: 'x = 2, y = 3' },
      { q: 'Solve the simultaneous equations<br><b>2x + 3y = 13</b><br><b>5x − 4y = −2</b>', marks: 5, calc: false,
        steps: [{ w: '(×4) 8x + 12y = 52,  (×3) 15x − 12y = −6', say: 'The y coefficients are three and minus four. Multiply the first by four and the second by three so both have twelve y.', m: 'M1', why: 'for multiplying to match coefficients of one variable' },
          { w: 'Add: 23x = 46', say: 'The signs are different, so we add.', m: 'M1', why: 'for adding or subtracting correctly' },
          { w: 'x = 2', say: 'Divide by twenty-three.', m: 'A1', why: 'for x = 2' },
          { w: '2(2) + 3y = 13', say: 'Substitute into the first equation to find y.', m: 'M1', why: 'for substituting their x' },
          { w: 'y = 3', say: 'Three y is nine, so y is three.', m: 'A1', why: 'for y = 3' }],
        ans: 'x = 2, y = 3' },
      { q: 'Solve the simultaneous equations<br><b>y = x + 1</b><br><b>x² + y² = 25</b>', marks: 6, calc: false,
        steps: [{ w: 'x² + (x + 1)² = 25', say: 'Replace y in the second equation with x plus one.', m: 'M1', why: 'for substituting y = x + 1' },
          { w: '2x² + 2x − 24 = 0', say: 'Expand x plus one squared and collect the terms.', m: 'A1', why: 'for 2x² + 2x − 24 = 0 or equivalent' },
          { w: 'x² + x − 12 = 0,  (x + 4)(x − 3) = 0', say: 'Divide by two to simplify and then factorise.', m: 'M1', why: 'for solving their quadratic by a valid method' },
          { w: 'x = −4 or x = 3', say: 'The solutions for x are minus four and three.', m: 'A1', why: 'for both x values' },
          { w: 'y = x + 1: y = −3, y = 4', say: 'Use the linear equation to find each y. It is simpler than using the circle.', m: 'M1', why: 'for finding at least one y' },
          { w: '(−4, −3) and (3, 4)', say: 'Pair the answers. Minus four goes with minus three, and three goes with four.', m: 'A1', why: 'for both correct pairs' }],
        ans: 'x = −4, y = −3 and x = 3, y = 4' },
      { q: 'The curve y = x² − 3x + 1 and the line y = x − 2 intersect at two points.<br>Find the coordinates of the points of intersection.', marks: 5, calc: false, video: false,
        steps: [{ w: 'x² − 3x + 1 = x − 2', say: 'At intersections the y values are equal.', m: 'M1', why: 'for equating the two expressions' },
          { w: 'x² − 4x + 3 = 0', say: 'Collect all terms on one side.', m: 'A1', why: 'for x² − 4x + 3 = 0' },
          { w: '(x − 1)(x − 3) = 0', say: 'Factorise.', m: 'M1', why: 'for a valid method to solve' },
          { w: 'x = 1, x = 3', say: 'Two solutions for x.', m: 'A1', why: 'for both x values' },
          { w: 'y = −1 and y = 1', say: 'Use the line to find y. At x equals one, y is minus one. At x equals three, y is one. The points are one, minus one and three, one.', m: 'A1', why: 'for (1, −1) and (3, 1)' }],
        ans: '(1, −1) and (3, 1)' }
    ],
    mistakes: [
      { say: 'Adding when you should subtract, or the other way round.', wrong: 'same signs: 4y and 4y → add → 8y', right: 'same signs → subtract → 0' },
      { say: 'Only multiplying one side of an equation.', wrong: '(×4) 8x + 12y = 13', right: '(×4) 8x + 12y = 52' },
      { say: 'Expanding a squared bracket incorrectly.', wrong: '(x + 1)² = x² + 1', right: '(x + 1)² = x² + 2x + 1' },
      { say: 'Giving the x values only, or pairing the wrong x and y.', wrong: 'x = 3 or −4', right: '(3, 4) and (−4, −3)' }],
    tips: ['Number the equations and write what you do to each, such as "(1) × 4". It helps the examiner follow you.',
      'Check your answer in the equation you did not use to find the second letter.',
      'For line and curve, substitute the linear equation into the other. It is almost always easier.',
      'Remember (a + b)² has three terms. Write it as (a + b)(a + b) if you are not sure.',
      'The quadratic you get may have a common factor. Divide it out before factorising.',
      'Expect two pairs of solutions for a line and a circle or parabola. If you only get one, check your work.']
  });

  /* ====================================================== FUNCTIONS */
  const xs = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : a}x${b === 0 ? '' : b < 0 ? '-' + Math.abs(b) : '+' + b}`;
  const xshow = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : a}x${b === 0 ? '' : b < 0 ? ' − ' + Math.abs(b) : ' + ' + b}`;
  upgrade('g10-func', () => {
    const t = pick([0, 1, 2, 3, 4]);
    if (t === 0) { const a = ri(2, 5), b = ri(-6, 6), cc = ri(2, 4), d = ri(-5, 5); return Q(`f(x) = ${xshow(a, b)} and g(x) = ${xshow(cc, d)}. Write fg(x) in the form <b>px + q</b>.`, 'expr', xs(a * cc, a * d + b), { show: xshow(a * cc, a * d + b), hint: 'fg(x) means f(g(x)). Replace x in f by the whole of g(x).', steps: [`fg(x) = f(${xshow(cc, d)})`, `= ${a}(${xshow(cc, d)}) ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `= ${xshow(a * cc, a * d + b)}`] }); }
    if (t === 1) { const a = ri(2, 5), b = ri(-6, 6); return Q(`f(x) = ${xshow(a, b)}. Find <b>f⁻¹(x)</b>.`, 'expr', `(x${b < 0 ? '+' + Math.abs(b) : b > 0 ? '-' + b : ''})/${a}`, { show: `(x ${b < 0 ? '+' : '−'} ${Math.abs(b)}) ÷ ${a}`.replace(' − 0', ''), hint: 'Write y = f(x), swap x and y, then make y the subject.', steps: [`y = ${xshow(a, b)}`, 'Swap: x = ' + xshow(a, b).replace('x', 'y'), `Rearrange: y = (x ${b < 0 ? '+' : '−'} ${Math.abs(b)}) ÷ ${a}`] }); }
    if (t === 2) { const a = ri(2, 4), b = ri(-3, 3), k = ri(1, 6), n = ri(1, 4); return Q(`f(x) = x² + ${k} and g(x) = ${xshow(a, b)}. Find fg(x) and expand your answer.`, 'expr', `(${xs(a, b)})^2+${k}`, { noParen: true, show: `${a * a}x² ${2 * a * b < 0 ? '−' : '+'} ${Math.abs(2 * a * b)}x + ${b * b + k}`.replace('1x²', 'x²'), hint: 'Replace x in x² + k by g(x), then expand the squared bracket.', steps: [`fg(x) = (${xshow(a, b)})² + ${k}`, `= ${a * a}x² ${2 * a * b < 0 ? '−' : '+'} ${Math.abs(2 * a * b)}x + ${b * b} + ${k}`] }); }
    if (t === 3) { const x1 = ri(-3, 2), x2 = x1 + ri(1, 4), m = pick([1, 2, 3]), k = ri(-3, 4), p = ri(-4, 4), q = k + x1 * x2;
      const pp = m - (x1 + x2); return Q(`f(x) = ${xshow(m, k)} and g(x) = ${quad(1, pp, q)}. Solve <b>f(x) = g(x)</b>. Give both answers.`, 'set', [x1, x2], { show: `${x1}, ${x2}`, hint: 'Set the two expressions equal, move everything to one side, and factorise.', steps: [`${xshow(m, k)} = ${quad(1, pp, q)}`, `x² ${(pp - m) < 0 ? '−' : '+'} ${Math.abs(pp - m)}x ${(q - k) < 0 ? '−' : '+'} ${Math.abs(q - k)} = 0`, `x = ${x1} or ${x2}`] }); }
    const a = ri(2, 9); return N(`f(x) = 1 ÷ (x − ${a}). Which value of x must be excluded from the domain of f?`, a, 'You cannot divide by zero. Which x makes the bottom zero?', [`x − ${a} = 0`, `x = ${a}`]);
  });

  M.addDeep('g10-func', {
    code: 'E2.13', tier: 'Extended',
    goals: ['Use function notation f(x), and evaluate f(a)', 'Find composite functions such as fg(x)', 'Find inverse functions f⁻¹(x)', 'State values excluded from a domain', 'Solve equations such as f(x) = g(x)'],
    idea: ['A function is a machine. You put a number in, the rule is applied, and one number comes out.',
      'f of x equals two x plus three means: double the input and add three. The input is x, the output is f of x.',
      'Functions can be joined, and they can be reversed. These are called composite and inverse functions.'],
    build: () => [
      S('Here is a function machine. f of x equals two x plus three. Put in four. Double it to get eight, add three to get eleven. So f of four is eleven.', ls('f(x) = 2x + 3', 'f(4) = 2(4) + 3 = 11')),
      S('Now two machines in a row. Let g of x be x squared. To find f g of x, first apply g, then apply f to the result. The function nearest to x goes first.', ls('fg(x) = f(g(x))', 'g first, then f')),
      S('Example. f of x is two x plus three. g of x is x squared. For f g of x, replace x in f by x squared. That gives two x squared plus three.', ls('fg(x) = f(x²) = 2x² + 3')),
      S('Order matters. For g f of x, apply f first, then g. Replace x in g by two x plus three. That gives two x plus three, all squared, which is four x squared plus twelve x plus nine.', ls('gf(x) = g(2x + 3) = (2x + 3)²', '= 4x² + 12x + 9')),
      S('So f g and g f are different. Never assume they are the same.', X.big('fg(x) ≠ gf(x)', 0)),
      S('An inverse function undoes a function. If f doubles and adds three, then f inverse subtracts three and halves. We find it by writing y equals f of x, swapping x and y, then rearranging.', ls('y = 2x + 3', 'swap:  x = 2y + 3', 'y = (x − 3) ÷ 2')),
      S('So f inverse of x equals x minus three, over two. Check: f inverse of eleven is eight over two, which is four. This is the number we put in originally.', ls('f⁻¹(x) = (x − 3) ÷ 2', 'f⁻¹(11) = 4 ✓')),
      S('Graphically, the graph of f inverse is the reflection of the graph of f in the line y equals x.', X.plot({ xmin: -2, xmax: 8, ymin: -2, ymax: 8, gx: 2, gy: 2, w: 430, h: 300, mw: 440, fns: [{ f: x => 2 * x + 3 - 4, c: c.K }, { f: x => (x + 1) / 2, c: c.G }, { f: x => x, c: 'rgba(255,255,255,.5)', dash: '5 5' }] })),
      S('Some functions cannot accept every input. One over x minus three cannot have x equal to three, because that would divide by zero. We say three is excluded from the domain.', ls('g(x) = 1 ÷ (x − 3)', 'x ≠ 3')),
      S('Finally, to solve f of x equals g of x, set the two expressions equal. If f of x is two x plus one and g of x is x squared minus three, we get a quadratic to solve.', ls('2x + 1 = x² − 3', 'x² − 2x − 4 = 0', 'x = 1 ± √5'))
    ],
    method: ['For f(a), replace every x in f by a, using brackets for negative numbers.',
      'For fg(x), write f(g(x)) and replace x in f by the whole of g(x). Work from the inside out.',
      'For f⁻¹(x), write y = f(x), swap x and y, then make y the subject.',
      'To check an inverse, test f(f⁻¹(x)) = x with a simple number.',
      'For the domain, find values that make a denominator zero or a square root of a negative number.',
      'For f(x) = g(x), set the two expressions equal and rearrange to equal zero.'],
    exam: [
      { q: 'f(x) = 3x − 5 and g(x) = x².<br>(a) Find f(4). [1]<br>(b) Find fg(x). [1]<br>(c) Find gf(x) and expand it. [2]', marks: 4, calc: false,
        steps: [{ w: '(a) f(4) = 3(4) − 5 = 7', say: 'Part a. Replace x with four. Twelve minus five is seven.', m: 'B1', why: 'for 7' },
          { w: '(b) fg(x) = 3x² − 5', say: 'Part b. Put x squared in place of x in f.', m: 'B1', why: 'for 3x² − 5' },
          { w: '(c) gf(x) = (3x − 5)²', say: 'Part c. Now g of f. Replace x in g by three x minus five.', m: 'M1', why: 'for (3x − 5)² or 9x² … seen' },
          { w: '= 9x² − 30x + 25', say: 'Expand carefully. Three x times three x is nine x squared. The cross terms are two times three x times minus five, which is minus thirty x. Then plus twenty-five.', m: 'A1', why: 'for 9x² − 30x + 25' }],
        ans: '(a) 7   (b) 3x² − 5   (c) 9x² − 30x + 25' },
      { q: 'f(x) = (x + 2) ÷ 5. Find <b>f⁻¹(x)</b>.', marks: 3, calc: false,
        steps: [{ w: 'y = (x + 2) ÷ 5', say: 'Write y equals f of x.', m: 'M1', why: 'for a correct first step such as swapping x and y' },
          { w: 'Swap: x = (y + 2) ÷ 5, 5x = y + 2', say: 'Swap the letters x and y, then multiply by five.', m: 'M1', why: 'for 5x = y + 2 or equivalent' },
          { w: 'f⁻¹(x) = 5x − 2', say: 'Subtract two to make y the subject.', m: 'A1', why: 'for 5x − 2' }],
        ans: 'f⁻¹(x) = 5x − 2' },
      { q: 'f(x) = 2x + 1 and g(x) = x² − 3.<br>Solve <b>f(x) = g(x)</b>. Give your answers correct to 3 significant figures.', marks: 4, calc: true,
        steps: [{ w: '2x + 1 = x² − 3', say: 'Set the two expressions equal.', m: 'M1', why: 'for equating f(x) and g(x)' },
          { w: 'x² − 2x − 4 = 0', say: 'Move everything to one side.', m: 'A1', why: 'for x² − 2x − 4 = 0' },
          { w: 'x = (2 ± √(4 + 16)) ÷ 2', say: 'This does not factorise, so use the formula. A is one, b is minus two, c is minus four.', m: 'M1', why: 'for a correct use of the formula' },
          { w: 'x = 3.24 or x = −1.24', say: 'Two plus root twenty, over two, is three point two four. Two minus root twenty, over two, is minus one point two four.', m: 'A1', why: 'for both answers' }],
        ans: 'x = 3.24 or x = −1.24' },
      { q: 'g(x) = 1 ÷ (x − 3), x ≠ 3.<br>(a) Explain why x = 3 is not allowed. [1]<br>(b) Find g⁻¹(x). [3]', marks: 4, calc: false, video: false,
        steps: [{ w: '(a) division by zero', say: 'If x is three, the bottom is zero and we cannot divide by zero.', m: 'B1', why: 'for a reference to dividing by zero' },
          { w: '(b) y = 1/(x − 3), x = 1/(y − 3)', say: 'Write y equals g of x and swap.', m: 'M1', why: 'for swapping x and y' },
          { w: 'x(y − 3) = 1, y − 3 = 1/x', say: 'Multiply by y minus three and then divide by x.', m: 'M1', why: 'for a correct step' },
          { w: 'g⁻¹(x) = 1/x + 3', say: 'Add three.', m: 'A1', why: 'for 1/x + 3' }],
        ans: '(a) cannot divide by 0   (b) g⁻¹(x) = 1/x + 3' }
    ],
    mistakes: [
      { say: 'Working in the wrong order for fg(x). The function next to x goes first.', wrong: 'fg(x): apply f first', right: 'fg(x): apply g first, then f' },
      { say: 'Squaring a bracket incorrectly when expanding.', wrong: '(3x − 5)² = 9x² − 25', right: '(3x − 5)² = 9x² − 30x + 25' },
      { say: 'Confusing the inverse with the reciprocal.', wrong: 'f⁻¹(x) = 1 ÷ f(x)', right: 'f⁻¹ reverses the function; it is not 1 ÷ f(x)' },
      { say: 'Forgetting to swap x and y, or swapping and not rearranging.', wrong: 'y = 2x + 3 → y = (x − 3)/2 without a swap step', right: 'show the swap: x = 2y + 3, then rearrange for y' }],
    tips: ['Always use brackets when substituting. They prevent sign slips.',
      'Write fg(x) = f(g(x)) first. It is the first step in the working.',
      'Check an inverse with a number: pick x = 2, find f(2), then put the result into your inverse. You should get 2.',
      'A function and its inverse reflect in y = x. If asked to sketch, draw this line.',
      'The domain is the set of allowed inputs; the range is the set of outputs.',
      'On a calculator paper, use the equation solver or quadratic formula for f(x) = g(x).']
  });

  /* ====================================================== CIRCLE THEOREMS */
  /* a circle with named points on the rim at given angles (degrees, anticlockwise from 3 o'clock) */
  const circ = (o = {}) => {
    const cx = 200, cy = 140, r = 100, pt = d => [cx + r * Math.cos(d * Math.PI / 180), cy - r * Math.sin(d * Math.PI / 180)];
    const P = Object.assign({}, ...Object.entries(o.pts || {}).map(([k, d]) => ({ [k]: pt(d) })), o.O ? { O: [cx, cy] } : {}, o.free || {});
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/>`;
    (o.lines || []).forEach(([a, b, col, i, dash]) => { s += X.line(...P[a], ...P[b], { c: col || '#fff', w: col ? 4 : 2.5, i, dash, nodraw: i == null }); });
    Object.entries(P).forEach(([k, p]) => { const dx = p[0] - cx, dy = p[1] - cy, n = Math.hypot(dx, dy) || 1; s += X.dot(p[0], p[1], { r: 4.5, fill: c.Y, i: 0 }) + X.txt(p[0] + (k === 'O' ? 12 : dx / n * 16), p[1] + (k === 'O' ? 16 : dy / n * 16 + 5), k, { s: 16, f: c.Y }); });
    (o.marks || []).forEach(([x, y, t, col, i]) => s += X.txt(x, y, t, { s: 14, f: col || c.G, i }));
    return X.svg(400, 280, s, 420);
  };

  upgrade('g10-circ', () => {
    const t = pick([0, 1, 2, 3, 4, 5, 6, 7]), x = ri(20, 70);
    if (t === 0) return N(`A, B and C are points on a circle with centre O. Angle ACB = <b>${x}°</b>. Find angle <b>AOB</b>.`, 2 * x, 'The angle at the centre is twice the angle at the circumference, when both stand on the same arc AB.', [`Angle at centre = 2 × ${x}°`, `AOB = ${2 * x}°`]);
    if (t === 1) return N(`A, B and C are points on a circle with centre O. Angle AOB = <b>${2 * x}°</b>. Find angle <b>ACB</b>, where C is on the major arc.`, x, 'The angle at the circumference is half the angle at the centre.', [`${2 * x}° ÷ 2 = ${x}°`]);
    if (t === 2) return N(`PQRS is a cyclic quadrilateral. Angle PQR = <b>${x + 60}°</b>. Find angle <b>PSR</b>.`, 180 - x - 60, 'Opposite angles of a cyclic quadrilateral add up to 180°.', [`PSR = 180° − ${x + 60}°`, `= ${180 - x - 60}°`]);
    if (t === 3) return N(`AB is a diameter of a circle and C is on the circumference. Angle CAB = <b>${x}°</b>. Find angle <b>CBA</b>.`, 90 - x, 'The angle in a semicircle (angle ACB) is 90°. Then use the angles in a triangle.', [`ACB = 90° (angle in a semicircle)`, `CBA = 180° − 90° − ${x}° = ${90 - x}°`]);
    if (t === 4) return N(`PA is a tangent to a circle with centre O. A is on the circle. Angle AOP = <b>${x}°</b>. Find angle <b>APO</b>.`, 90 - x, 'The tangent meets the radius at 90°, so triangle OAP has a right angle at A.', [`OAP = 90° (tangent ⟂ radius)`, `APO = 180° − 90° − ${x}° = ${90 - x}°`]);
    if (t === 5) { const h = 2 * ri(15, 40); return N(`OA and OB are radii of a circle with centre O. Angle AOB = <b>${h}°</b>. Find angle <b>OAB</b>.`, (180 - h) / 2, 'Triangle OAB is isosceles because OA = OB. The base angles are equal.', [`OAB + OBA = 180° − ${h}° = ${180 - h}°`, `OAB = ${180 - h}° ÷ 2 = ${(180 - h) / 2}°`]); }
    if (t === 6) return N(`PA and PB are tangents to a circle with centre O. A and B are on the circle. Angle AOB = <b>${x + 90}°</b>. Find angle <b>APB</b>.`, 180 - x - 90, 'In the quadrilateral OAPB, the angles at A and B are 90° (tangent ⟂ radius). The angles add to 360°.', [`OAP = OBP = 90°`, `APB = 360° − 90° − 90° − ${x + 90}°`, `= ${90 - x}°`]);
    return N(`TA is a tangent to a circle at A. B and C are points on the circle. Angle TAB = <b>${x}°</b>. Find angle <b>ACB</b>, where C is in the alternate segment.`, x, 'The alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.', [`ACB = TAB (alternate segment)`, `= ${x}°`]);
  });

  M.addDeep('g10-circ', {
    code: 'E4.7, E4.8', tier: 'Core and Extended',
    goals: ['State and use the angle at the centre theorem', 'Use angles in the same segment, in a semicircle and in a cyclic quadrilateral', 'Use tangent properties, including equal tangents and tangent ⟂ radius', 'Use the alternate segment theorem and the chord-bisector theorem', 'Give clear reasons in the correct wording'],
    idea: ['Circle theorems are facts about angles and lines in circles. You learn them as a set, and then combine them to solve problems.',
      'In exams, you must name the theorem. A correct angle with no reason often earns no marks.',
      'Most questions need two or three steps: spot a theorem, use triangle facts, then use another theorem.'],
    build: () => [
      S('The first theorem. The angle at the centre is twice the angle at the circumference, when both are on the same arc. Here, angle A O B is twice angle A C B.', circ({ pts: { A: 210, B: 330, C: 90 }, O: true, lines: [['A', 'O', c.K, .2], ['B', 'O', c.K, .4], ['A', 'C', c.G, .6], ['B', 'C', c.G, .8]] })),
      S('If the angle at the circumference is fifty-four degrees, the angle at the centre is one hundred and eight. Remember, we need to be talking about the same arc, A B.', ls('ACB = 54°', 'AOB = 2 × 54° = 108°', 'angle at the centre is twice the angle at the circumference')),
      S('Angles in the same segment are equal. Any two angles at the circumference standing on the same chord, on the same side, are the same size.', circ({ pts: { A: 200, B: 340, C: 70, D: 120 }, lines: [['A', 'C', c.G, .2], ['B', 'C', c.G, .4], ['A', 'D', c.K, .6], ['B', 'D', c.K, .8]] })),
      S('The angle in a semicircle is a right angle. If the chord is a diameter, the angle at the circumference is ninety degrees. This comes from the first theorem: the angle at the centre is one hundred and eighty.', circ({ pts: { A: 180, B: 0, C: 65 }, O: true, lines: [['A', 'B', '#fff', .1], ['A', 'C', c.G, .3], ['B', 'C', c.G, .5]] })),
      S('Opposite angles of a cyclic quadrilateral add up to one hundred and eighty degrees. A cyclic quadrilateral has all four corners on the circle.', circ({ pts: { A: 200, B: 340, C: 40, D: 140 }, lines: [['A', 'B', c.G, .1], ['B', 'C', c.G, .3], ['C', 'D', c.G, .5], ['D', 'A', c.G, .7]] })),
      S('A tangent touches the circle at exactly one point. The tangent is perpendicular to the radius at that point. So the angle between them is ninety degrees.', circ({ pts: { A: 270 }, O: true, free: { T: [310, 240] }, lines: [['O', 'A', c.K, .2], ['A', 'T', c.G, .4]] })),
      S('Two tangents drawn from the same outside point are equal in length. The line from the outside point to the centre bisects the angle between the tangents.', circ({ pts: { A: 54, B: 306 }, O: true, free: { P: [370, 140] }, lines: [['O', 'A', c.K, .1], ['O', 'B', c.K, .2], ['P', 'A', c.G, .3], ['P', 'B', c.G, .5]] })),
      S('The alternate segment theorem. The angle between a tangent and a chord equals the angle in the alternate segment, that is, on the other side of the chord.', circ({ pts: { A: 270, B: 20, C: 140 }, free: { T: [320, 240] }, lines: [['A', 'T', c.G, .2], ['A', 'B', c.K, .3], ['A', 'C', c.K, .5], ['B', 'C', c.K, .7]] })),
      S('Finally, the perpendicular from the centre to a chord bisects the chord. This gives a right-angled triangle with the radius as its hypotenuse. We can use Pythagoras to find unknown lengths.', circ({ pts: { A: 150, B: 30 }, O: true, free: { M: [200, 90] }, lines: [['A', 'B', c.G, .2], ['O', 'M', c.K, .4], ['O', 'A', '#fff', .6]] })),
      S('To combine theorems, look at the angles one at a time. For example, if the angle at the circumference is fifty-four, the centre angle is one hundred and eight. The triangle O A B is isosceles, because O A and O B are both radii. The base angles are thirty-six degrees.', ls('AOB = 108°', 'OAB = (180° − 108°) ÷ 2 = 36°'))
    ],
    method: ['Write any given angles on the diagram. Mark equal radii.',
      'Look for the standard shapes: a centre, a diameter, a tangent, or a four-sided shape in a circle.',
      'Apply one theorem at a time, and write the angle and the reason.',
      'Use triangle facts, such as angles sum to 180°, and isosceles triangles from two radii.',
      'Check your answers make sense: angles in a triangle must add to 180°, in a quadrilateral to 360°.',
      'Write the reason in full, using the standard wording.'],
    exam: [
      { q: 'A, B and C are points on a circle, centre O. Angle ACB = 54°.<br>(a) Find angle AOB. Give a reason. [2]<br>(b) Find angle OAB. [2]', marks: 4, calc: false,
        steps: [{ w: '(a) AOB = 2 × 54° = 108°', say: 'Part a. The angle at the centre is twice the angle at the circumference, standing on the same arc.', m: 'B1', why: 'for 108°' },
          { w: 'reason: angle at the centre = 2 × angle at the circumference', say: 'The reason is needed too. Write it in full.', m: 'B1', why: 'for the reason' },
          { w: '(b) OA = OB (radii), so triangle OAB is isosceles', say: 'Part b. O A and O B are both radii, so triangle O A B is isosceles.', m: 'M1', why: 'for recognising the isosceles triangle or equal base angles' },
          { w: 'OAB = (180° − 108°) ÷ 2 = 36°', say: 'The two base angles share what is left of one hundred and eighty. One hundred and eighty minus one hundred and eight is seventy-two. Half is thirty-six.', m: 'A1', why: 'for 36°' }],
        ans: '(a) 108° (angle at the centre is twice the angle at the circumference)   (b) 36°' },
      { q: 'PQRS is a cyclic quadrilateral. Angle PQR = 105° and angle QRS = 88°.<br>(a) Find angle PSR. Give a reason. [2]<br>(b) Find angle QPS. Give a reason. [2]', marks: 4, calc: false,
        steps: [{ w: '(a) PSR = 180° − 105° = 75°', say: 'Part a. P Q R and P S R are opposite angles of the cyclic quadrilateral. They add up to one hundred and eighty.', m: 'B1', why: 'for 75°' },
          { w: 'reason: opposite angles of a cyclic quadrilateral add up to 180°', say: 'State the theorem as your reason.', m: 'B1', why: 'for the reason' },
          { w: '(b) QPS = 180° − 88° = 92°', say: 'Part b. Q P S is opposite angle Q R S. Again they add up to one hundred and eighty.', m: 'B1', why: 'for 92°' },
          { w: 'reason: opposite angles of a cyclic quadrilateral add up to 180°', say: 'The same reason applies.', m: 'B1', why: 'for the reason' }],
        ans: '(a) 75°   (b) 92° (opposite angles of a cyclic quadrilateral are supplementary)' },
      { q: 'TA is a tangent to a circle at A. B is another point on the circle. C is a point in the alternate segment. Angle TAB = 62°. O is the centre of the circle.<br>(a) Find angle ACB. Give a reason. [2]<br>(b) Find angle OAB. [2]', marks: 4, calc: false,
        steps: [{ w: '(a) ACB = 62°', say: 'Part a. The angle between a tangent and a chord equals the angle in the alternate segment.', m: 'B1', why: 'for 62°' },
          { w: 'reason: alternate segment theorem', say: 'Name the theorem as the reason.', m: 'B1', why: 'for the reason (alternate segment)' },
          { w: '(b) OAT = 90° (tangent ⟂ radius)', say: 'Part b. The radius O A meets the tangent at a right angle.', m: 'M1', why: 'for OAT = 90°' },
          { w: 'OAB = 90° − 62° = 28°', say: 'Take away the sixty-two degrees from the right angle. This gives twenty-eight degrees.', m: 'A1', why: 'for 28°' }],
        ans: '(a) 62° (alternate segment)   (b) 28°' },
      { q: 'PA and PB are tangents to a circle, centre O, at A and B. Angle AOB = 130°.<br>Find angle APB. Give reasons for your working.', marks: 4, calc: false, video: false,
        steps: [{ w: 'OAP = OBP = 90°', say: 'Each tangent is perpendicular to the radius at the point of contact.', m: 'B1', why: 'for 90° at A or B' },
          { w: 'reason: tangent ⟂ radius', say: 'Give the reason.', m: 'B1', why: 'for the reason' },
          { w: 'APB = 360° − 90° − 90° − 130°', say: 'Angles in a quadrilateral add up to three hundred and sixty.', m: 'M1', why: 'for using the angle sum of a quadrilateral' },
          { w: '= 50°', say: 'The answer is fifty degrees.', m: 'A1', why: 'for 50°' }],
        ans: '50°' }
    ],
    mistakes: [
      { say: 'Giving no reason, or a vague one such as "circle rule". Examiners want the name of the theorem.', wrong: 'angle = 108° (circle rule)', right: 'angle at the centre is twice the angle at the circumference' },
      { say: 'Using the angle at the centre theorem when the angles do not stand on the same arc.', wrong: 'using the minor arc angle with the major arc', right: 'check both angles stand on the same arc' },
      { say: 'Mixing up the cyclic quadrilateral: it is opposite angles that add to 180°, not adjacent ones.', wrong: 'adjacent angles add to 180°', right: 'opposite angles add to 180°' },
      { say: 'Forgetting that two radii make an isosceles triangle.', wrong: 'OAB = 108°', right: 'OAB = (180° − 108°) ÷ 2 = 36°' }],
    tips: ['Mark each step on the diagram as you go: angle value in one colour, equal lengths with ticks.',
      'Learn the exact wording of each theorem. Practise writing them from memory.',
      'Look for the hidden isosceles triangle whenever two radii appear.',
      'If an angle seems impossible to find, try finding a different angle first. Circle questions chain.',
      'For a tangent, draw the radius to the point of contact immediately. It makes a right angle.',
      'Each "find and explain" part is usually two marks: one for the answer, one for the reason.']
  });

  M.reindex();
})();
