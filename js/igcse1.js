/* IGCSE Extended, part 1: calculus (E2.12). Each topic has a question maker and a deep lesson. */
(() => {
  const { ri, pick, num } = M;
  const { Q, N } = M.cam, A = M.add, S = M.X.S, X = M.X, c = X.c;
  const E = (prompt, answer, hint, steps, o) => Q(prompt, 'expr', answer, Object.assign({ show: answer.replace(/\^(\d)/g, (m, d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).replace(/-/g, '−'), hint, steps }, o));
  const sup = n => n === 1 ? '' : (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
  /* a polynomial as [[coefficient, power], ...] */
  const body = (a, p) => p === 0 ? String(a) : (a === 1 ? '' : String(a)) + 'x' + sup(p);
  const show = terms => terms.filter(t => t[0] !== 0).map(([k, p], i) => (i === 0 ? (k < 0 ? '−' : '') : (k < 0 ? ' − ' : ' + ')) + body(Math.abs(k), p)).join('');
  const ascii = terms => terms.filter(t => t[0] !== 0).map(([k, p], i) => (i === 0 ? (k < 0 ? '-' : '') : (k < 0 ? '-' : '+')) + (p === 0 ? Math.abs(k) : (Math.abs(k) === 1 ? '' : Math.abs(k)) + 'x' + (p === 1 ? '' : '^' + p))).join('');
  const deriv = terms => terms.filter(t => t[1] > 0).map(([k, p]) => [k * p, p - 1]);
  const at = (terms, x) => terms.reduce((s, [k, p]) => s + k * Math.pow(x, p), 0);
  const termStep = ([k, p]) => p === 0 ? `${k} → 0` : p === 1 ? `${show([[k, 1]])} → ${k}` : `${show([[k, p]])} → ${k} × ${p} × x${sup(p - 1) || '⁰'} = ${show([[k * p, p - 1]])}`;
  const pre = t => `<b>${show(t)}</b>`;

  /* ---------------------------------------------------------------- differentiating */
  A(10, 'g10-e-diff', 'a', 'Differentiation: the gradient function', 'Multiply by the power, then reduce the power by 1. The result, dy/dx, gives the gradient at any point on the curve.',
    { i: '🚀', l: 'Speed is the gradient of a distance-time graph. Differentiation gives the speed at an exact moment, not just an average.',
      w: 'A curve has a different steepness at every point. Zoom in on one point and the curve looks straight. The gradient of that tiny straight piece is the gradient of the curve there. Working this out for x² gives 2x, for x³ gives 3x², and the same pattern holds for every power.',
      m: 'Do not forget to reduce the power by 1. The derivative of x³ is 3x², not 3x³. A number on its own differentiates to 0.',
      r: ['dy/dx is the gradient function.', 'axⁿ becomes a × n × xⁿ⁻¹.', 'x becomes 1, and a number on its own becomes 0.', 'Differentiate term by term.', 'For the gradient at a point, substitute the x value into dy/dx.'],
      k: ['derivative', 'differentiate', 'gradient', 'tangent'] },
    () => {
      const t = pick([0, 0, 1, 1, 2]);
      if (t === 0) { const ps = pick([[4, 2, 1], [3, 2, 0], [5, 3, 1], [4, 1, 0], [3, 1, 0], [5, 2, 0], [4, 3, 2]]); const tm = ps.map(p => [pick([-1, 1, 1, 2, 3, 4, 5, 6, 7]) * (Math.random() < .3 ? -1 : 1), p]); tm[0][0] = Math.abs(tm[0][0]); const d = deriv(tm);
        return E(`Differentiate <b>y = ${show(tm)}</b>. Give dy/dx.`, ascii(d), 'Multiply each number by its power, then reduce the power by 1. A number on its own becomes 0.', [...tm.map(termStep), `dy/dx = ${show(d)}`]); }
      if (t === 1) { const tm = [[ri(1, 4), 3], [pick([-3, -2, 1, 2, 3]), 2], [ri(1, 6), 1], [ri(1, 9), 0]], x = pick([-2, -1, 1, 2, 3]), d = deriv(tm), v = at(d, x);
        return N(`Find the gradient of the curve <b>y = ${show(tm)}</b> at the point where <b>x = ${x}</b>.`, v, 'Differentiate first, then put the x value into dy/dx.', [`dy/dx = ${show(d)}`, `At x = ${x}: ${d.map(([k, p]) => p === 0 ? `${k}` : `${k}(${x})${sup(p)}`).join(' + ')}`, `Gradient = ${v}`]); }
      const a = pick([1, 2, 3]), b = pick([-6, -4, -2, 2, 4, 6]), x0 = ri(-3, 4), m = 2 * a * x0 + b, tm = [[a, 2], [b, 1], [ri(1, 9), 0]];
      return N(`The gradient of the curve <b>y = ${show(tm)}</b> is <b>${m}</b> at one point. Find the <b>x-coordinate</b> of that point.`, x0, 'Differentiate, then set dy/dx equal to the gradient and solve.', [`dy/dx = ${show(deriv(tm))}`, `${2 * a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${m}`, `x = ${x0}`]);
    });

  M.addDeep('g10-e-diff', {
    code: 'E2.12', tier: 'Extended',
    goals: ['Explain what the gradient of a curve means', 'Differentiate terms of the form axⁿ using the rule', 'Differentiate expressions with up to three or four terms', 'Find the gradient of a curve at a given point', 'Find where a curve has a given gradient', 'Use dy/dx and f′(x) notation correctly'],
    idea: ['On a straight line, the gradient is the same everywhere. On a curve, the steepness keeps changing, so the gradient depends on where you are.',
      'The gradient at a point on a curve is the gradient of the tangent there. A tangent is the straight line that just touches the curve at that point.',
      'Differentiation is a fast rule that gives a formula for the gradient at every point. That formula is called the derivative.',
      'We write the derivative of y as d y by d x. If the function is written f of x, the derivative is f dash of x.'],
    build: () => {
      const o = { xmin: 0, xmax: 4, ymin: 0, ymax: 10, gx: 1, gy: 2, w: 400, h: 290, mw: 420 };
      return [
        S('Look at the curve y equals x squared. At x equals one, a straight line touches the curve at just one point. That line is the tangent. Its steepness is the gradient of the curve at that point.', X.plot({ ...o, fns: [{ f: x => x * x }], segs: [[.5, 0, 2.5, 4, c.K, 2]], pts: [[1, 1, c.K, '(1, 1)', 1.5]] })),
        S('At x equals two the curve is steeper. The tangent here rises four units for every one unit along.', X.plot({ ...o, fns: [{ f: x => x * x }], segs: [[.5, 0, 2.5, 4, c.K, 0], [1, 0, 3, 8, c.G, 2]], pts: [[1, 1, c.K, '', 0], [2, 4, c.G, '(2, 4)', 1.5]] })),
        S('Let us write down what we found. The tangent at x equals one has gradient two. At x equals two it has gradient four. Here are more values, worked out the same way.', X.table(['x', 'Gradient of y = x²'], [[0, 0], [1, 2], [2, 4], [3, 6], [4, 8]], { gap: .9 })),
        S('Look for the pattern. Each gradient is exactly double the x value. So for y equals x squared, the gradient at any point is two x.', V2('y = x²', 'gradient = 2x')),
        S('The same thing happens with other powers. For x cubed, the gradient function is three x squared. For x to the four, it is four x cubed.', X.table(['Curve', 'Gradient function'], [['x²', '2x'], ['x³', '3x²'], ['x⁴', '4x³'], ['x⁵', '5x⁴']], { gap: 1 })),
        S('Here is the rule. Bring the power down to the front as a multiplier, then reduce the power by one. We call this differentiating.', X.cards(['xⁿ', 'n × xⁿ⁻¹'], { sep: 'differentiate ➜', gap: 1.4 })),
        S('If there is a number in front, it stays and multiplies as well. Take five x cubed. Multiply five by three to get fifteen, and reduce the power to two. The derivative is fifteen x squared.', ls('y = 5x³', 'dy/dx = 5 × 3 × x²', 'dy/dx = 15x²')),
        S('What about x on its own? The graph of y equals seven x is a straight line with gradient seven. The rule agrees: seven times one is seven, and x to the power zero is one.', ls('y = 7x', 'dy/dx = 7 × 1 × x⁰', 'dy/dx = 7')),
        S('A number on its own, like nine, is a flat horizontal line. A flat line has gradient zero, so a number on its own differentiates to zero and disappears.', ls('y = 9', 'dy/dx = 0')),
        S('When there are several terms, differentiate each one separately. Take four x cubed, minus six x squared, plus five x, minus eight.', ls('y = 4x³ − 6x² + 5x − 8', 'dy/dx = 12x² − 12x + 5 − 0')),
        S('The gradient at a particular point is found by substituting its x value into dy by dx. At x equals two, twelve times four, minus twelve times two, plus five.', ls('dy/dx = 12x² − 12x + 5', 'at x = 2: 12 × 4 − 12 × 2 + 5', '= 48 − 24 + 5 = 29')),
        S('So at x equals two this curve has gradient twenty-nine. It is rising steeply there, because the gradient is a large positive number.', X.big('gradient = 29', 0))
      ];
    },
    method: ['Write each term as a number times a power of x. Remember x is x to the one, and a plain number has x to the zero.',
      'For each term, multiply the number in front by the power. Then reduce the power by one.',
      'A term that is just a number disappears, because its gradient is zero.',
      'Write the result as d y by d x, or f dash of x, keeping each sign with its term.',
      'If the question asks for the gradient at a point, substitute the x value into your derivative. Show the substitution.',
      'If the question gives the gradient and asks for x, set d y by d x equal to that gradient and solve.',
      'To find the y coordinate of a point, always substitute back into the original equation, not the derivative.'],
    exam: [
      { q: 'Differentiate <b>y = 5x⁴ − 3x² + 7x − 9</b>.', marks: 3, calc: false,
        steps: [{ w: 'Term 1: 5x⁴ → 5 × 4 × x³ = 20x³', say: 'Take the first term, five x to the four. Multiply five by four to get twenty, and reduce the power from four to three. That gives twenty x cubed.', m: 'M1', why: 'for differentiating at least one term correctly, multiplying by the power and reducing the power by one' },
          { w: 'Term 2: −3x² → −3 × 2 × x = −6x', say: 'Next, minus three x squared. Multiply minus three by two to get minus six, and the power drops from two to one. That gives minus six x.' },
          { w: 'Term 3: 7x → 7', say: 'Then seven x. Seven times one is seven, and x to the zero is one. So this term becomes just seven.', m: 'A1', why: 'for three terms correct' },
          { w: 'Term 4: −9 → 0', say: 'The last term, minus nine, is just a number. Its gradient is zero, so it disappears.' },
          { w: 'dy/dx = 20x³ − 6x + 7', say: 'Now put the derivative together, keeping each sign with its term.', m: 'A1', why: 'for the fully correct derivative' }],
        ans: 'dy/dx = 20x³ − 6x + 7' },
      { q: 'The curve has equation <b>y = 2x³ − 9x² + 12x + 1</b>.<br>(a) Find <b>dy/dx</b>. [2]<br>(b) Find the gradient of the curve at the point where <b>x = 3</b>. [2]', marks: 4, calc: false,
        steps: [{ w: '(a) 2x³ → 6x²', say: 'Part a. Differentiate each term. Two x cubed becomes six x squared.', m: 'M1', why: 'for differentiating at least one term correctly' },
          { w: '−9x² → −18x,  12x → 12,  1 → 0', say: 'Minus nine x squared becomes minus eighteen x. Twelve x becomes twelve. The one on its own disappears.' },
          { w: 'dy/dx = 6x² − 18x + 12', say: 'So d y by d x equals six x squared, minus eighteen x, plus twelve.', m: 'A1', why: 'for the correct derivative' },
          { w: '(b) x = 3: 6(3)² − 18(3) + 12', say: 'Part b. We want the gradient where x is three, so substitute three into the derivative. Remember to square the three before multiplying.', m: 'M1', why: 'for substituting x = 3 into their derivative' },
          { w: '= 54 − 54 + 12 = 12', say: 'Six times nine is fifty-four. Eighteen times three is fifty-four. Fifty-four minus fifty-four is zero, and zero plus twelve is twelve.', m: 'A1', why: 'for 12' }],
        ans: '(a) 6x² − 18x + 12   (b) gradient = 12' },
      { q: 'Find the coordinates of the points on the curve <b>y = x³ − 6x</b> where the gradient is <b>21</b>.', marks: 5, calc: true,
        steps: [{ w: 'dy/dx = 3x² − 6', say: 'First differentiate. Differentiating x cubed gives three x squared. Differentiating minus six x gives minus six.', m: 'M1', why: 'for differentiating, with 3x² seen' },
          { w: '3x² − 6 = 21', say: 'The gradient is twenty-one, so set the derivative equal to twenty-one. We are not putting twenty-one into y. We are putting it equal to d y by d x.', m: 'M1', why: 'for setting their derivative equal to 21' },
          { w: '3x² = 27,  x² = 9', say: 'Add six to both sides to get three x squared equals twenty-seven. Divide by three to get x squared equals nine.' },
          { w: 'x = 3 or x = −3', say: 'Take the square root, remembering both the positive and the negative. There are two points on the curve with this gradient.', m: 'A1', why: 'for both x values' },
          { w: 'x = 3: y = 27 − 18 = 9.  x = −3: y = −27 + 18 = −9', say: 'To find y, substitute each x into the original equation. Three cubed is twenty-seven, minus eighteen, gives nine. Minus three cubed is minus twenty-seven, plus eighteen, gives minus nine.', m: 'M1', why: 'for substituting into the original equation, not into the derivative' },
          { w: 'Points: (3, 9) and (−3, −9)', say: 'Write both answers as coordinates.', m: 'A1', why: 'for both coordinate pairs' }],
        ans: '(3, 9) and (−3, −9)' },
      { q: 'f(x) = 4x³ − x² + 6.<br>Find <b>f′(x)</b> and the value of <b>f′(−1)</b>.', marks: 3, calc: false,
        steps: [{ w: '4x³ → 12x²,  −x² → −2x,  6 → 0', say: 'Differentiate each term. Four x cubed becomes twelve x squared. Minus x squared becomes minus two x. The six disappears.', m: 'M1', why: 'for one term correct' },
          { w: 'f′(x) = 12x² − 2x', say: 'So f dash of x is twelve x squared, minus two x.', m: 'A1', why: 'for f′(x) = 12x² − 2x' },
          { w: 'f′(−1) = 12(−1)² − 2(−1) = 12 + 2 = 14', say: 'Now substitute minus one. Minus one squared is positive one, so the first term is twelve. Minus two times minus one is plus two. The total is fourteen.', m: 'A1', why: 'for 14 (a common slip is to get −10 by squaring wrongly)' }],
        ans: 'f′(x) = 12x² − 2x,  f′(−1) = 14' },
      { q: 'The gradient of the curve <b>y = ax² + 5x</b> is <b>17</b> when <b>x = 2</b>. Find the value of <b>a</b>.', marks: 4, calc: false,
        steps: [{ w: 'ax² → 2ax,  5x → 5', say: 'Differentiate. The letter a is just a number, so it stays. A x squared becomes two a x. Five x becomes five.', m: 'M1', why: 'for 2ax or 5 seen' },
          { w: 'dy/dx = 2ax + 5', say: 'So d y by d x equals two a x plus five.', m: 'A1', why: 'for 2ax + 5' },
          { w: '2a(2) + 5 = 17', say: 'The gradient is seventeen when x is two. Substitute x equals two into the derivative and set it equal to seventeen.', m: 'M1', why: 'for substituting x = 2 and equating to 17' },
          { w: '4a = 12,  a = 3', say: 'Four a plus five equals seventeen. Subtract five to get four a equals twelve, so a equals three.', m: 'A1', why: 'for a = 3' }],
        ans: 'a = 3' },
      { q: 'The curve <b>y = x² − 8x + 5</b> has a gradient of zero at one point. Find the coordinates of this point.', marks: 5, calc: true,
        steps: [{ w: 'x² → 2x,  −8x → −8,  5 → 0', say: 'Differentiate the curve term by term. X squared becomes two x. Minus eight x becomes minus eight. The five disappears.', m: 'M1', why: 'for differentiating' },
          { w: 'dy/dx = 2x − 8', say: 'That is the gradient function.', m: 'A1', why: 'for 2x − 8' },
          { w: '2x − 8 = 0', say: 'Gradient of zero means the tangent is flat. Set the derivative equal to zero.', m: 'M1', why: 'for setting their derivative equal to 0' },
          { w: 'x = 4', say: 'Add eight and divide by two to get x equals four.', m: 'A1', why: 'for x = 4' },
          { w: 'y = 4² − 8(4) + 5 = 16 − 32 + 5 = −11', say: 'Substitute x equals four into the original equation to find y. Sixteen minus thirty-two plus five is minus eleven.', m: 'A1', why: 'for y = −11' }],
        ans: '(4, −11)' }
    ],
    mistakes: [
      { say: 'The most common slip is forgetting to reduce the power. The derivative of x cubed is three x squared, not three x cubed.', wrong: 'x³ → 3x³', right: 'x³ → 3x²<br>Reduce the power by 1.' },
      { say: 'A number on its own differentiates to zero. Students often leave it in.', wrong: 'y = x² + 9 → dy/dx = 2x + 9', right: 'dy/dx = 2x<br>The 9 disappears.' },
      { say: 'Another slip is changing the power but forgetting to multiply by the old power.', wrong: '4x³ → 4x²', right: '4x³ → 12x²<br>4 × 3 = 12' },
      { say: 'When you substitute a negative x, be careful with the squaring. Minus two squared is positive four, not negative four.', wrong: '3x² at x = −2 gives 3 × −4 = −12', right: '3 × (−2)² = 3 × 4 = 12' },
      { say: 'To find the y coordinate, students sometimes substitute into d y by d x. That only gives a gradient.', wrong: 'y = dy/dx at x = 3', right: 'Substitute x into the original equation y = …' }],
    tips: ['Write dy by dx on the left when you differentiate. Examiners expect to see the notation. If the function is f of x, write f dash of x.',
      'Differentiate term by term, and keep each term’s sign with it. Mark the signs before you start.',
      'When you are given a gradient, set d y by d x equal to it. Do not put the number into y.',
      'Show the substitution when finding a gradient at a point. The substitution line often carries a method mark.',
      'On a non-calculator paper the numbers are chosen to be friendly. If you get an ugly fraction, check your differentiation.',
      'After finding x, substitute it into the original equation to get y. Check by seeing if the point is sensible on a sketch.']
  });

  M.reindex();

  /* small drawing helpers used above */
  function V2(a, b) { return X.stack(M.V.eq([a], 0), M.V.eq(['➜', b], 1)); }
  function ls(...rows) { return X.stack(...rows.map((r, k) => M.V.eq([r], k * 1.3))); }
})();
