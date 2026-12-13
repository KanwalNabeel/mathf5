/* Drawn scenes for the "See it" chapter: Grade 9 and Grade 10 topics that did not have one yet. */
(() => {
  const X = M.X, V = M.V, S = X.S, c = X.c, GR = X.GR;
  const T = (id, fn) => { const R = M.rich[id] = M.rich[id] || {}; if (!R.scene) R.scene = fn; };
  const eq = (parts, i = 0) => V.eq(parts, i);
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const lab = (t, i = 0) => X.cap(t, i);
  const st = (...h) => X.stack(...h);
  const col = (h, t, o) => X.table(h, t, o);
  const tri = (pts, cc, i, dx = 0, dy = 0) => X.poly(pts.map(p => [p[0] + dx, p[1] + dy]), { i, fill: cc + '99' });

  /* ---------------- GRADE 9 ---------------- */
  T('g9-irrational', () => [
    S('A rational number can be written as a fraction of two whole numbers. An irrational number can not. The square root of two and pi are irrational.', X.nested([['Real numbers', ''], ['Rational', '½, 0.75, −3'], ['Integers', '']]) + lab('irrational: √2, π  (outside the rational set)', 3)),
    S('The decimals of an irrational number never end and never repeat. The square root of two begins one point four one four two one three five six, and goes on for ever with no pattern.', eq(['√2', '=', '1.41421356…'], 0)),
    S('To estimate a square root, find the square numbers on either side. The square root of twenty is between sixteen and twenty-five, so it is between four and five.', X.nl(4, 5, { step: .1, every: 5, marks: [[4.47, c.Y, '√20']] }) + eq(['4² = 16', '<', '20', '<', '5² = 25'], 1.5)),
    S('Twenty is closer to twenty-five than to sixteen, so the root is closer to five. Four point five squared is twenty point two five, so the root of twenty is about four point four seven.', eq(['4.5²', '=', '20.25'], 0))]);

  T('g9-pow10', () => [
    S('A negative power of ten counts places the other way. Ten to the minus one is one tenth. Ten to the minus two is one hundredth.', col(['Power', 'Value'], [['10³', '1000'], ['10²', '100'], ['10¹', '10'], ['10⁰', '1'], ['10⁻¹', '0.1'], ['10⁻²', '0.01'], ['10⁻³', '0.001']], { gap: .5 })),
    S('Multiplying by ten to the minus two is the same as dividing by a hundred. Four hundred and fifty times ten to the minus two is four point five.', X.cards(['450', '4.5'], { sep: '× 10⁻² ➜', gap: 1.2 })),
    S('Ten to the minus three is one over ten cubed, which is one over a thousand.', eq(['10⁻³', '=', '1/10³', '=', '1/1000'], 0)),
    S('Each step down in the table divides by ten. That is why ten to the zero is one, and the pattern carries on into negative powers.', X.cards(['100', '10', '1', '0.1', '0.01'], { sep: '÷10', gap: .7, sm: 1 }))]);

  T('g9-recur', () => [
    S('To tell whether a fraction ends or repeats, look at the bottom number once the fraction is in simplest form. Three eighths gives a decimal that ends: nought point three seven five.', ls('3 ÷ 8 = 0.375', 'the decimal ends')),
    S('Two sevenths repeats. When you divide, only a limited number of remainders are possible, so one must come back, and the digits then repeat.', eq(['2/7', '=', '0.285714 285714…'], 0)),
    S('Here is the rule. If the bottom number has only prime factors of two and five, the decimal ends. Any other prime factor makes it repeat.', col(['Fraction', 'Bottom factors', 'Decimal'], [['3/8', '2 × 2 × 2', 'ends'], ['7/20', '2 × 2 × 5', 'ends'], ['5/6', '2 × 3', 'repeats'], ['2/7', '7', 'repeats']], { gap: .9 })),
    S('Write a repeating digit with a dot above it. Five sixths is nought point eight three, with the dot over the three.', eq(['5/6', '=', '0.83̇'], 0))]);

  T('g9-fracs', () => [
    S('To add fractions, use a common denominator. One third plus one quarter: both become twelfths.', X.fbars([[4, 12], [3, 12]], { names: ['1/3', '1/4'], gap: 1.2 })),
    S('Four twelfths plus three twelfths is seven twelfths.', ls('1/3 + 1/4', '= 4/12 + 3/12', '= 7/12')),
    S('To multiply, multiply the tops and the bottoms. Cancel common factors first to make it easier. Three quarters times eight ninths: the eight and four cancel, and the three and nine cancel.', ls('3/4 × 8/9', '= (3 × 8)/(4 × 9)', '= 24/36 = 2/3')),
    S('To divide, turn the second fraction upside down and multiply. Dividing by a half asks how many halves fit, so it doubles.', ls('2/3 ÷ 1/2', '= 2/3 × 2/1', '= 4/3 = 1⅓'))]);

  T('g9-decs', () => [
    S('Estimate first, then calculate. For three point nine times six point one, round to four times six, which is twenty-four.', eq(['3.9 × 6.1', '≈', '4 × 6', '=', '24'], 0)),
    S('To multiply, ignore the points. Thirty-nine times sixty-one is two thousand three hundred and seventy-nine.', ls('39 × 61 = 2379')),
    S('Count the decimal places in the question. There are two, so the answer has two decimal places. That gives twenty-three point seven nine, close to the estimate of twenty-four.', eq(['3.9 × 6.1', '=', '23.79', '✓'], 0)),
    S('To divide by a decimal, multiply both numbers by ten, or a hundred, to make the divisor whole. Seven point two divided by nought point four is seventy-two divided by four, which is eighteen.', ls('7.2 ÷ 0.4', '= 72 ÷ 4', '= 18'))]);

  T('g9-propinv', () => {
    const o = { xmin: 0, xmax: 6, ymin: 0, ymax: 12, gx: 1, gy: 2, w: 380, h: 280, mw: 400 };
    return [
      S('In direct proportion, both quantities go up together. If one pen costs two pounds, then three pens cost six pounds. The cost divided by the number of pens stays the same.', col(['Pens', 1, 2, 3, 4], [['Cost (£)', 2, 4, 6, 8], ['Cost ÷ pens', 2, 2, 2, 2]], { gap: .8 })),
      S('A direct proportion graph is a straight line through the origin.', X.plot({ ...o, fns: [{ f: x => 2 * x }] })),
      S('In inverse proportion, one goes up while the other comes down. If three workers take twelve days, then six workers take six days. The number of workers times the days stays the same.', col(['Workers', 1, 2, 3, 6], [['Days', 36, 18, 12, 6], ['Workers × days', 36, 36, 36, 36]], { gap: .8 })),
      S('An inverse proportion graph is a curve that falls, and never touches the axes.', X.plot({ ...o, ymax: 12, xmin: 0, fns: [{ f: x => 12 / x }] }))];
  });

  T('g9-ratio', () => [
    S('Ratios can describe parts of a whole. Share a hundred and twenty pounds between Ana and Ben in the ratio five to three. Add the parts, to get eight shares.', X.model([['Ana 5', 5, c.P], ['Ben 3', 3, c.K]], '£120')),
    S('One share is a hundred and twenty divided by eight, which is fifteen. Ana gets five times fifteen, and Ben gets three times fifteen.', ls('120 ÷ 8 = 15', 'Ana: 5 × 15 = £75', 'Ben: 3 × 15 = £45')),
    S('Sometimes you know one part. Red to blue is three to five, and there are twenty-one red counters. Twenty-one is three shares, so one share is seven.', ls('3 shares = 21', '1 share = 7', 'blue = 5 × 7 = 35')),
    S('A ratio also gives fractions of the whole. Five to three means five eighths for Ana and three eighths for Ben. Check that the fractions add to one.', col(['Person', 'Share', 'Fraction'], [['Ana', 5, '5/8'], ['Ben', 3, '3/8'], ['Total', 8, '1']], { gap: 1 }))]);

  T('g9-algfrac', () => [
    S('A letter stands for a number, so every fraction rule still holds. To simplify, cancel common factors. Six x over nine is the same as two x over three, after dividing by three.', X.cards(['6x/9', '2x/3'], { sep: '÷3 ➜', gap: 1.2 })),
    S('Only factors of the whole top and the whole bottom can be cancelled. First factorise. x squared plus three x, over x, becomes x times x plus three, over x.', ls('(x² + 3x)/x', '= x(x + 3)/x', '= x + 3')),
    S('You can not cancel parts that are added. x plus three over x is not the same as three. The x on top is only part of the sum.', eq(['(x + 3)/x', '≠', '3'], 0)),
    S('To add algebraic fractions, find a common denominator, just like numbers. One over x, plus one over y, is y plus x, all over x y.', ls('1/x + 1/y', '= y/xy + x/xy', '= (x + y)/xy'))]);

  T('g9-denom', () => [
    S('When the unknown is underneath, multiply both sides by the denominator. Take twelve over x equals three.', eq(['12/x', '=', '3'], 0)),
    S('Multiplying both sides by x keeps the equation balanced and removes the fraction. Now it is twelve equals three x.', ls('12/x = 3', '12 = 3x')),
    S('Divide both sides by three. x is four.', ls('12 = 3x', 'x = 4')),
    S('Check by putting four back in. Twelve over four is three, so it works. When the equation has a sum on the bottom, multiply by the whole bottom, in brackets.', ls('12/4 = 3 ✓', '5/(x + 1) = 1  ➜  5 = x + 1  ➜  x = 4'))]);

  T('g9-quadseq', () => [
    S('A linear sequence goes up by the same amount each time. This one goes up by three. Its first differences are all three.', X.cards([2, 5, 8, 11, 14], { sep: '+3', gap: .6, sm: 1 })),
    S('Now look at a quadratic sequence. Two, five, ten, seventeen, twenty-six. The first differences are three, five, seven and nine, and they are not constant.', X.cards([2, 5, 10, 17, 26], { sep: ['+3', '+5', '+7', '+9'], gap: .6, sm: 1 })),
    S('The second differences are all two. When the second differences are constant, the nth term involves n squared. A second difference of two means the term starts with n squared.', X.cards([3, 5, 7, 9], { sep: '+2', gap: .8, sm: 1 }) + lab('second differences: +2, +2, +2', 3)),
    S('Subtract n squared from each term and see what is left. Two minus one is one, five minus four is one. It is always one, so the nth term is n squared plus one.', col(['n', 1, 2, 3, 4], [['n²', 1, 4, 9, 16], ['term', 2, 5, 10, 17], ['term − n²', 1, 1, 1, 1]], { gap: .8 }))]);

  T('g9-func', () => [
    S('A function takes an input, applies a rule, and gives an output. This function is: square it, then add three.', X.machine('square, +3', [['1', '4'], ['2', '7'], ['4', '19']])),
    S('In function notation, f of x is x squared plus three. f of five means put five in. Five squared is twenty-five, plus three is twenty-eight.', ls('f(x) = x² + 3', 'f(5) = 25 + 3 = 28')),
    S('To reverse it, undo each step backwards. Output twenty-eight: subtract three to get twenty-five, then take the square root. The input is five.', ls('28 − 3 = 25', '√25 = 5')),
    S('A square root has two answers, five and minus five, because both square to twenty-five. So two different inputs give the same output.', X.cards(['5', '28', '−5'], { sep: ['➜', '⬅'], gap: 1 }))]);

  T('g9-parab', () => {
    const o = { xmin: -4, xmax: 4, ymin: -3, ymax: 10, gx: 1, gy: 2, w: 380, h: 300, mw: 400 };
    return [
      S('The graph of y equals x squared is a U-shaped curve called a parabola. Its lowest point is at the origin.', X.plot({ ...o, fns: [{ f: x => x * x }], pts: [[0, 0, c.K, 'lowest point', 1.5]] })),
      S('x squared is the same for x and minus x, so the curve is symmetrical about the y-axis.', X.plot({ ...o, fns: [{ f: x => x * x }], segs: [[0, -3, 0, 10, c.K, 1.4]], pts: [[2, 4, c.G, null, 2], [-2, 4, c.G, null, 2.2]] })),
      S('Adding a number moves the whole curve up. y equals x squared plus two has its lowest point at two. y equals x squared minus one moves down by one.', X.plot({ ...o, fns: [{ f: x => x * x }, { f: x => x * x + 2, c: c.K }, { f: x => x * x - 1, c: c.G }] })),
      S('So in y equals x squared plus a, the number a is where the curve crosses the y-axis, and it is the lowest point.', col(['Equation', 'Lowest point'], [['y = x²', '(0, 0)'], ['y = x² + 2', '(0, 2)'], ['y = x² − 1', '(0, −1)']], { gap: 1 }))];
  });

  T('g9-realgraph', () => {
    const o = { xmin: 0, xmax: 8, ymin: 0, ymax: 12, gx: 1, gy: 2, w: 420, h: 300, mw: 440, xl: 'minutes', yl: 'litres' };
    return [
      S('A graph can tell a story. This one shows a bath filling with water. Time goes across, and the amount of water goes up.', X.plot({ ...o, segs: [[0, 0, 4, 8, c.Y, 0]] })),
      S('The gradient is the rate. Eight litres in four minutes is two litres per minute.', X.plot({ ...o, segs: [[0, 0, 4, 8, c.Y, 0]], labels: [[1.4, 6, '2 litres/min', c.Y, 1.4]] })),
      S('A flat line means nothing is changing. The tap is off for two minutes.', X.plot({ ...o, segs: [[0, 0, 4, 8, c.Y, 0], [4, 8, 6, 8, c.K, 1]], labels: [[5, 9.5, 'tap off', c.K, 1.6]] })),
      S('Where two graphs cross, the two quantities are equal at the same time. If a second bath starts full and drains, the crossing shows the moment both have the same amount.', X.plot({ ...o, segs: [[0, 0, 6, 12, c.Y, 0], [0, 12, 6, 0, c.K, 1.2]], pts: [[3, 6, c.G, 'equal', 2.4]] }))];
  });

  T('g9-bigunits', () => [
    S('Prefixes name powers of ten, which keeps numbers short for huge and tiny things. Kilo is a thousand, mega is a million, and giga is a thousand million.', col(['Prefix', 'Means', 'Power'], [['kilo (k)', 'thousand', '10³'], ['mega (M)', 'million', '10⁶'], ['giga (G)', 'thousand million', '10⁹']], { gap: .9 })),
    S('For tiny amounts, milli is a thousandth, micro is a millionth, and nano is a thousand-millionth.', col(['Prefix', 'Means', 'Power'], [['milli (m)', 'thousandth', '10⁻³'], ['micro (µ)', 'millionth', '10⁻⁶'], ['nano (n)', 'thousand-millionth', '10⁻⁹']], { gap: .9 })),
    S('Each step is a thousand times the next. Two gigabytes is two thousand megabytes, and two million kilobytes.', X.cards(['1 GB', '1000 MB', '1 000 000 kB'], { sep: '× 1000 ➜', gap: 1, sm: 1 })),
    S('To change units, count the steps. Three hundred microseconds is three hundred millionths of a second, or three times ten to the minus four seconds.', eq(['300 µs', '=', '3 × 10⁻⁴ s'], 0))]);

  T('g9-saprism', () => [
    S('To find the surface area of a prism or a pyramid, add the areas of all the faces. A sketch of the net shows each face once.', X.net([[1, 0, 'tri', c.G], [0, 1, 'tri', c.G], [1, 1, 'sq', c.P], [2, 1, 'tri', c.G], [1, 2, 'tri', c.G]])),
    S('This square-based pyramid has a square base with sides of six centimetres, and four triangles with a height of five. The base is six times six, which is thirty-six.', eq(['6 × 6', '=', '36 cm²'], 0)),
    S('Each triangle has area six times five, divided by two, which is fifteen. There are four of them, which makes sixty.', ls('6 × 5 ÷ 2 = 15', '4 × 15 = 60')),
    S('Add the base and the triangles. Thirty-six plus sixty is ninety-six square centimetres.', eq(['36 + 60', '=', '96 cm²'], 0))]);

  T('g9-sym3d', () => [
    S('A plane of symmetry cuts a solid into two mirror-image halves. It is the three-dimensional version of a mirror line.', X.cuboid(3, 2, 2, { hi: 'faces' }) + lab('a plane cuts the cuboid in two equal halves', 1)),
    S('A cuboid with a rectangular base has three planes of symmetry. Each one is parallel to a pair of faces, and passes through the middle.', col(['Solid', 'Planes of symmetry'], [['cuboid (not a cube)', 3], ['cube', 9], ['square-based pyramid', 4], ['cylinder', 'infinitely many']], { gap: .9 })),
    S('Every point has a partner the same distance away on the other side of the plane, just like a reflection in a mirror line.', X.mirror([[40, 40], [100, 60], [80, 140]], { link: [0, 1, 2] })),
    S('A cube has nine planes: three parallel to faces, and six through opposite edges.', eq(['3 + 6', '=', '9'], 0))]);

  T('g9-construct', () => {
    const base = `${X.line(40, 150, 280, 150, { w: 4, i: 0 })}${X.dot(40, 150, { r: 5, fill: '#fff', i: 0 })}`;
    return [
      S('To construct sixty degrees, make an equilateral triangle. Draw a line, and set your compasses to a length. Draw an arc from each end of the line.', X.svg(320, 180, base + `<path class="arc" style="--i:.6" d="M40 150 A150 150 0 0 1 150 15" fill="none" stroke="${c.P}" stroke-width="3"/>`, 340)),
      S('Where the arcs cross, join the point to the line. Three equal compass lengths make an equilateral triangle, so every angle must be sixty degrees.', X.svg(320, 180, X.poly([[40, 150], [190, 150], [115, 20]], { i: 0, fill: c.P + '55' }) + X.txt(70, 138, '60°', { s: 14, f: c.Y, i: 1 }), 340)),
      S('To make thirty degrees, bisect the sixty-degree angle. Halving sixty gives thirty. To make forty-five, bisect a right angle.', X.row(X.angle(60, { name: 'bisect', mw: 200 }), X.angle(30, { name: '30°', mw: 200, from: 1.5 }))),
      S('Bisecting is done with two equal arcs, then joining where they cross. Check each angle with a protractor.', col(['Angle', 'How to make it'], [['60°', 'equilateral triangle'], ['30°', 'bisect 60°'], ['90°', 'perpendicular line'], ['45°', 'bisect 90°']], { gap: .9 }))];
  });

  T('g9-divline', () => [
    S('To go part of the way along a line, take that fraction of the change in x and the change in y. A is at one, two, and B is at seven, eight.', X.GR(8, 9, 32, [{ dot: [1, 2], lab: 'A', c: c.K }, { dot: [7, 8], lab: 'B', c: c.B }, { line: [1, 2, 7, 8], c: c.Y, i: 1 }])),
    S('The change in x is six, and the change in y is six. One third of the way is a third of each change. So move two across and two up from A.', ls('Δx = 6, Δy = 6', '⅓ of each = 2, 2')),
    S('The new point is at one plus two, two plus two. That is three, four.', X.GR(8, 9, 32, [{ line: [1, 2, 7, 8], c: c.Y, i: 0 }, { dot: [1, 2], lab: 'A', c: c.K, i: 0 }, { dot: [7, 8], lab: 'B', c: c.B, i: 0 }, { dot: [3, 4], lab: 'P (3, 4)', c: c.G, i: .8 }])),
    S('It works because x and y grow evenly along a straight line, so the same fraction applies to both.', eq(['P', '=', 'A + ⅓ (B − A)'], 0))]);

  T('g9-combo', () => {
    const t1 = [[1, 1], [3, 1], [1, 3]];
    return [
      S('A combined transformation is one transformation followed by another. Start with this triangle.', X.GR(8, 7, 32, [{ poly: t1, c: c.P }])),
      S('First, reflect it in the line x equals four.', X.GR(8, 7, 32, [{ poly: t1, c: c.P }, { line: [4, 0, 4, 7], c: c.Y, dash: '8 6', i: .6 }, { poly: t1.map(p => [8 - p[0], p[1]]), c: c.K, i: 1.2 }])),
      S('Then translate the image three units up. Always apply the second transformation to the result of the first.', X.GR(8, 7, 32, [{ poly: t1.map(p => [8 - p[0], p[1]]), c: c.K, i: 0 }, { arrow: [7, 1, 7, 4], c: c.Y, i: .5 }, { poly: t1.map(p => [8 - p[0], p[1] + 3]), c: c.G, i: 1.2 }])),
      S('Reflections, translations and rotations keep the shape and the size, so the final triangle is congruent to the first. The order matters, so check which comes first.', X.chips(['reflection', 'then translation', 'still congruent'], { gap: .9 }))];
  });

  T('g9-enlarea', () => [
    S('A square has sides of two units, and an area of four. Enlarge it by a scale factor of three.', X.row(X.cells(['##', '##'], { u: 30 }), X.cells(['######', '######', '######', '######', '######', '######'], { u: 14, from: 1.2 }))),
    S('Every length is three times bigger, so the perimeter is three times bigger. Eight becomes twenty-four.', eq(['8 × 3', '=', '24'], 0)),
    S('Both the length and the width are multiplied by three, so the area is multiplied by three times three. Four becomes thirty-six, which is nine times bigger.', eq(['4 × 3²', '=', '36'], 0)),
    S('With scale factor k, perimeter is multiplied by k, and area is multiplied by k squared.', col(['Scale factor k', 'Perimeter ×', 'Area ×'], [[2, 2, 4], [3, 3, 9], [5, 5, 25], ['½', '½', '¼']], { gap: .8 }))]);

  T('g9-bias', () => [
    S('Bias makes some answers more likely than they should be. A leading question tilts the answers. How terrible is homework? pushes people to say it is terrible.', X.chips(['How terrible is homework?', 'How do you feel about homework?'], { gap: 1.2 })),
    S('A one-sided sample is biased too. If you survey only people leaving a football match about their favourite sport, most will say football.', X.mix([['⚽', 9], ['🎾', 1]], { gap: .2 }) + lab('sample: only fans at a football match', 2)),
    S('A graph can mislead too. If the axis does not start at zero, a small difference looks huge. These two bars are twenty-one and twenty-two, but they do not look similar.', X.svg(300, 190, `<line x1="50" y1="160" x2="280" y2="160" stroke="currentColor" stroke-width="3"/><line x1="50" y1="10" x2="50" y2="160" stroke="currentColor" stroke-width="3"/><text x="42" y="164" text-anchor="end" font-size="13" fill="currentColor">20</text><text x="42" y="88" text-anchor="end" font-size="13" fill="currentColor">21</text><text x="42" y="18" text-anchor="end" font-size="13" fill="currentColor">22</text><rect class="xgrowx" x="90" y="84" width="60" height="76" fill="${c.P}"/><rect class="xgrowx" style="--i:.6" x="180" y="10" width="60" height="150" fill="${c.K}"/>` + X.txt(120, 180, 'A: 21', { s: 14, i: 1 }) + X.txt(210, 180, 'B: 22', { s: 14, i: 1 }), 340) + lab('axis starts at 20, not 0: B looks twice as tall', 1.5)),
    S('Always ask how the data was collected, who was asked, and whether the graph starts at zero.', X.chips(['who was asked?', 'what was the question?', 'does the axis start at 0?'], { gap: .9, col: c.G }))]);

  T('g9-grouped', () => [
    S('Grouped data puts values into classes. Here are the heights of twenty plants, in classes of ten centimetres.', col(['Height (cm)', 'Frequency'], [['0 to 10', 4], ['10 to 20', 8], ['20 to 30', 6], ['30 to 40', 2]], { gap: .9 })),
    S('The exact values are lost, so use the middle of each class. The midpoints are five, fifteen, twenty-five and thirty-five.', col(['Class', 'Midpoint', 'Frequency'], [['0 to 10', 5, 4], ['10 to 20', 15, 8], ['20 to 30', 25, 6], ['30 to 40', 35, 2]], { gap: .9 })),
    S('Multiply each midpoint by its frequency, then add. Twenty, a hundred and twenty, a hundred and fifty, and seventy make three hundred and sixty. Divide by twenty to get an estimated mean of eighteen.', ls('20 + 120 + 150 + 70 = 360', '360 ÷ 20 = 18 cm')),
    S('A frequency polygon plots each frequency at its midpoint, and joins the points with straight lines.', X.plot({ xmin: 0, xmax: 40, ymin: 0, ymax: 10, gx: 10, gy: 2, w: 420, h: 280, mw: 440, xl: 'height (cm)', yl: 'frequency', segs: [[5, 4, 15, 8, c.Y, 0], [15, 8, 25, 6, c.Y, .6], [25, 6, 35, 2, c.Y, 1.2]], pts: [[5, 4, c.K, null, .2], [15, 8, c.K, null, .8], [25, 6, c.K, null, 1.4], [35, 2, c.K, null, 2]] }))]);

  T('g9-indep', () => [
    S('Mutually exclusive events can not happen together. When you roll a dice, rolling a one and rolling a two are mutually exclusive. To find the chance of one or the other, add the probabilities.', ls('P(1 or 2)', '= 1/6 + 1/6 = 1/3')),
    S('If events can not happen together, no outcome is counted twice, so adding is safe.', X.mix([['1️⃣', 1], ['2️⃣', 1]], { gap: .5 })),
    S('Independent events do not affect each other. A coin flip does not change the next dice roll. To find the chance of both, multiply. The chance of a head and a six is one half times one sixth.', ls('P(head and 6)', '= 1/2 × 1/6 = 1/12')),
    S('Add for or with mutually exclusive events. Multiply for and with independent events.', col(['Words', 'Operation'], [['A or B (can not both happen)', 'add'], ['A and B (independent)', 'multiply']], { gap: 1 }))]);

  /* ---------------- GRADE 10 ---------------- */
  T('g10-types', () => [
    S('Numbers belong to families. Natural numbers count, integers include negatives and zero, and rational numbers are fractions of integers. Irrational numbers sit outside them.', X.nested([['Real numbers', ''], ['Rational', '½, 0.75'], ['Integers', '−3, 0'], ['Natural', '1, 2, 3']])),
    S('Prime numbers have exactly two factors, one and themselves. Two, three, five, seven and eleven are prime. One is not prime, because it has only one factor.', X.chips(['2', '3', '5', '7', '11', '13'], { gap: .5, col: c.G })),
    S('Square numbers come from multiplying a number by itself, and cube numbers from using it three times.', col(['n', 1, 2, 3, 4, 5], [['square', 1, 4, 9, 16, 25], ['cube', 1, 8, 27, 64, 125]], { gap: .8 })),
    S('Classify a number by asking questions. Is it a whole number? Is it a fraction of integers? If it has an endless, non-repeating decimal, it is irrational.', col(['Number', 'Type'], [['−7', 'integer, rational'], ['0.6̇', 'rational'], ['√3', 'irrational'], ['π', 'irrational']], { gap: .9 }))]);

  T('g10-order', () => [
    S('To put fractions, decimals and percentages in order, change them all to the same form. Decimals are easiest to compare. Three fifths is nought point six. Sixty-five per cent is nought point six five.', col(['Value', 'As a decimal'], [['3/5', '0.6'], ['65%', '0.65'], ['0.605', '0.605'], ['5/8', '0.625']], { gap: .9 })),
    S('Compare place by place. All start with nought point six, so compare the next digits: nought, nought, two and five.', X.nl(0.6, 0.66, { step: .01, every: 5, marks: [[0.6, c.K], [0.605, c.G], [0.625, c.B], [0.65, c.Y]] })),
    S('Order from smallest to largest: nought point six, nought point six nought five, nought point six two five, nought point six five.', X.cards(['3/5', '0.605', '5/8', '65%'], { sep: '<', gap: .8, sm: 1 })),
    S('For fractions with different denominators, you can also use a common denominator, but converting to decimals is often quicker with a calculator.', X.chips(['same form', 'compare digit by digit'], { gap: 1 }))]);

  T('g10-ops', () => [
    S('The four operations are add, subtract, multiply and divide. When there are several in one calculation, follow the order: brackets, indices, multiply and divide, then add and subtract.', col(['Step', 'What to do'], [[1, 'Brackets'], [2, 'Indices'], [3, '× and ÷'], [4, '+ and −']], { gap: .9 })),
    S('Calculate with negative numbers carefully. Two negatives multiplied make a positive. Minus four times minus three is twelve.', eq(['(−4) × (−3)', '=', '12'], 0)),
    S('With fractions, use a common denominator to add. One half plus one third is three sixths plus two sixths, which is five sixths.', ls('1/2 + 1/3', '= 3/6 + 2/6', '= 5/6')),
    S('Mixed calculations. Work out two plus three times four minus six divided by two. Multiply and divide first. That is two plus twelve minus three, which is eleven.', ls('2 + 3 × 4 − 6 ÷ 2', '= 2 + 12 − 3', '= 11'))]);

  T('g10-estimate', () => [
    S('To estimate, round each number to one significant figure, then calculate. The size of each number is kept, and the arithmetic is easy to do in your head.', X.cards(['4.87', '5'], { sep: '1 s.f. ➜', gap: 1.2 })),
    S('Estimate fifty-one point two times three point nine over nought point four nine. Round to fifty, four, and nought point five.', ls('51.2 × 3.9 ÷ 0.49', '≈ 50 × 4 ÷ 0.5')),
    S('Two hundred divided by nought point five is four hundred. So the answer should be near four hundred.', eq(['200 ÷ 0.5', '=', '400'], 0)),
    S('Use an estimate to check your calculator answer. If the calculator says four point one, or forty-one, something went wrong.', X.chips(['estimate ≈ 400', 'calculator: 407.5 ✓'], { gap: 1.2, col: c.G }))]);

  T('g10-ratio', () => [
    S('A ratio compares quantities. Simplify by dividing every part by a common factor. Twenty-four to thirty-six is two to three, dividing by twelve.', X.cards(['24 : 36', '2 : 3'], { sep: '÷12 ➜', gap: 1.2 })),
    S('To share a quantity in a ratio, add the parts to find the number of shares. Share a hundred and fifty in the ratio two to three.', X.model([['2', 2, c.P], ['3', 3, c.K]], '150')),
    S('One share is a hundred and fifty divided by five, which is thirty. The parts are sixty and ninety.', ls('150 ÷ 5 = 30', '2 × 30 = 60', '3 × 30 = 90')),
    S('Proportion means that two quantities keep the same ratio. If eight pens cost six pounds, then twelve pens cost nine pounds.', col(['Pens', 8, 12], [['Cost (£)', 6, 9], ['£ per pen', 0.75, 0.75]], { gap: 1 }))]);

  T('g10-calc', () => [
    S('A calculator follows the order of operations. For a fraction, the whole top and the whole bottom each need brackets. To work out twelve plus eight over two plus six, press brackets round both.', eq(['(12 + 8) ÷ (2 + 6)', '=', '2.5'], 0)),
    S('Without brackets, the calculator does twelve plus eight divided by two plus six. Division goes first, giving twelve plus four plus six, which is twenty-two.', ls('12 + 8 ÷ 2 + 6', '= 12 + 4 + 6 = 22 ✗')),
    S('Do not round until the end. Rounding early builds up errors. Keep every digit on screen, and round only the final answer.', X.chips(['keep all digits', 'round at the end'], { gap: 1.2, col: c.G })),
    S('Use the answer key for the last answer, and the fraction and power keys carefully. Always check that the answer is sensible.', X.chips(['brackets for top and bottom', 'estimate to check'], { gap: 1.2 }))]);

  T('g10-zones', () => [
    S('The Earth turns, so clocks in different places show different times. A place east of you is ahead, and a place west of you is behind.', X.row(st(X.clock(12, 0, { mw: 170 }), lab('London 12:00')), X.big('🌍', 1), st(X.clock(4, 0, { mw: 170, from: 1.5 }), lab('Dubai 16:00', 2)))),
    S('Dubai is four hours ahead of London. Add four hours. When it is noon in London, it is sixteen hundred in Dubai.', eq(['12:00 + 4 h', '=', '16:00'], 0)),
    S('New York is five hours behind London. Subtract five hours. A meeting at ten in London is five in the morning in New York.', eq(['10:00 − 5 h', '=', '05:00'], 0)),
    S('For a flight, work in one time zone. A flight leaves London at nine, and takes seven hours. In London time it lands at sixteen hundred. If the destination is five hours behind London, the local time is eleven.', ls('09:00 + 7 h = 16:00', '16:00 − 5 h = 11:00 local'))]);

  T('g10-money', () => [
    S('The exchange rate says how many units of the new currency one unit of the old currency buys. If one pound buys one point two five euros, the rate is one point two five.', eq(['£1', '=', '€1.25'], 0)),
    S('To convert pounds to euros, multiply by the rate. Eighty pounds is eighty times one point two five, which is a hundred euros.', eq(['80 × 1.25', '=', '€100'], 0)),
    S('To convert back, divide. A hundred and fifty euros is a hundred and fifty divided by one point two five, which is a hundred and twenty pounds.', eq(['150 ÷ 1.25', '=', '£120'], 0)),
    S('More units of the new currency means multiply, and going back means divide. Check that your answer makes sense. At this rate you should get more euros than pounds.', X.chips(['£ → €: multiply', '€ → £: divide'], { gap: 1.2 }))]);

  T('g10-realgraph', () => {
    const o = { xmin: 0, xmax: 40, ymin: 0, ymax: 100, gx: 10, gy: 20, w: 420, h: 300, mw: 440 };
    return [
      S('A conversion graph changes one unit into another. This one converts miles into kilometres. Go up from the miles, across to the line, and read the kilometres.', X.plot({ ...o, segs: [[0, 0, 40, 64, c.Y, 0]], xl: 'miles', yl: 'kilometres' })),
      S('Read it like this: twenty-five miles, go up to the line, then across. It is about forty kilometres.', X.plot({ ...o, segs: [[0, 0, 40, 64, c.Y, 0], [25, 0, 25, 40, c.K, 1.2], [25, 40, 0, 40, c.K, 1.8]], pts: [[25, 40, c.G, '25 miles ≈ 40 km', 2.4]], xl: 'miles', yl: 'kilometres' })),
      S('A travel graph shows distance against time. The gradient is the speed, because speed is distance divided by time.', X.plot({ xmin: 0, xmax: 4, ymin: 0, ymax: 120, gx: 1, gy: 20, w: 400, h: 300, mw: 420, segs: [[0, 0, 2, 100, c.Y, 0], [2, 100, 3, 100, c.K, 1], [3, 100, 4, 0, c.G, 2]], xl: 'hours', yl: 'km' })),
      S('A steeper line means faster. A flat line means stopped. A line going down means returning. Here the first part is fifty kilometres per hour.', eq(['100 km ÷ 2 h', '=', '50 km/h'], 0))];
  });

  T('g10-sketch', () => {
    const o = { xmin: -4, xmax: 4, ymin: -4, ymax: 8, gx: 1, gy: 2, w: 380, h: 290, mw: 400 };
    return [
      S('To sketch a graph you only need its shape and key points. A straight line, like y equals x plus one, crosses the y-axis at one.', X.plot({ ...o, fns: [{ f: x => x + 1 }], pts: [[0, 1, c.K, '(0, 1)', 1.2]] })),
      S('y equals x squared is a U-shaped curve, symmetric about the y-axis, with its lowest point at the origin.', X.plot({ ...o, fns: [{ f: x => x * x }], pts: [[0, 0, c.K, null, 1.2]] })),
      S('y equals x cubed rises from bottom left to top right, passing through the origin. It has an S shape.', X.plot({ ...o, ymin: -8, ymax: 8, fns: [{ f: x => x * x * x / 4, c: c.G }] })),
      S('y equals one over x has two separate branches and never touches the axes.', X.plot({ ...o, fns: [{ f: x => 1 / x, c: c.B }] }))];
  });

  T('g10-terms', () => [
    S('Exam questions use exact words for geometry. An acute angle is less than ninety degrees. A reflex angle is more than a hundred and eighty.', X.row(X.angle(40, { name: 'acute' }), X.angle(250, { name: 'reflex', from: 1.5 }))),
    S('Parallel lines never meet. Perpendicular lines meet at ninety degrees. Alternate angles are equal on parallel lines.', col(['Word', 'Meaning'], [['parallel', 'same direction, never meet'], ['perpendicular', 'at 90°'], ['vertex', 'a corner'], ['bisect', 'cut in half']], { gap: .9 })),
    S('Shapes have names. A polygon has straight sides. A regular polygon has equal sides and angles. Solids have faces, edges and vertices.', X.shapes(['triangle', 'pentagon', 'hexagon', 'octagon'], { gap: .8 })),
    S('Learn the words, and a short question can describe a diagram exactly.', X.chips(['hypotenuse', 'chord', 'tangent', 'sector', 'congruent'], { gap: .6 }))]);

  T('g10-construct', () => {
    const pb = `${X.line(50, 120, 270, 120, { c: '#fff', w: 4, i: 0 })}${X.dot(50, 120, { r: 5, fill: c.Y, i: 0 })}${X.dot(270, 120, { r: 5, fill: c.Y, i: 0 })}`;
    const arcs = `<path class="arc" style="--i:.8" d="M160 30 A120 120 0 0 1 160 210" fill="none" stroke="${c.P}" stroke-width="3"/><path class="arc" style="--i:1.6" d="M160 30 A120 120 0 0 0 160 210" fill="none" stroke="${c.K}" stroke-width="3"/>`;
    return [
      S('Constructions use only a ruler and compasses. To bisect a line, set the compasses to more than half the length.', X.svg(320, 240, pb, 340)),
      S('Draw an arc from each end with the same setting. The arcs cross above and below the line.', X.svg(320, 240, pb + arcs, 340)),
      S('Join the crossing points. This is the perpendicular bisector. Every point on it is the same distance from both ends.', X.svg(320, 240, pb + arcs + X.line(160, 30, 160, 210, { c: c.Y, w: 4, i: 2.4 }), 340)),
      S('Always keep your construction arcs. They show how you made it, and they are part of the answer.', X.chips(['keep the arcs', 'same compass setting', 'sharp pencil'], { gap: .9 }))];
  });

  T('g10-scale', () => [
    S('A scale drawing is a smaller copy. The scale one to fifty means one centimetre on the drawing is fifty centimetres in real life.', X.scalebar(0, 4, { major: 1, sub: 5, bar: 1 }) + lab('1 : 50', 1.5)),
    S('To go from the drawing to real life, multiply. A wall that is six centimetres on the drawing is six times fifty, which is three hundred centimetres, or three metres.', eq(['6 × 50', '=', '300 cm', '=', '3 m'], 0)),
    S('To go from real life to the drawing, divide. A door of two metres, which is two hundred centimetres, is four centimetres on the drawing.', eq(['200 ÷ 50', '=', '4 cm'], 0)),
    S('For a map scale of one to fifty thousand, one centimetre is half a kilometre. Convert units at the end.', eq(['1 cm', '=', '50 000 cm', '=', '0.5 km'], 0))]);

  T('g10-symm', () => [
    S('A shape has line symmetry if a mirror line splits it into two matching halves. A square has four lines of symmetry.', X.regular(4, { axes: true, count: false })),
    S('A regular polygon has as many lines of symmetry as it has sides. A regular hexagon has six.', X.regular(6, { axes: true, count: false })),
    S('Rotational symmetry is about turning. The order is how many times a shape fits itself in one full turn. A rectangle has order two.', col(['Shape', 'Lines', 'Order'], [['square', 4, 4], ['rectangle', 2, 2], ['rhombus', 2, 2], ['parallelogram', 0, 2], ['isosceles triangle', 1, 1]], { gap: .8 })),
    S('Letters can have symmetry too. The letter H has two lines of symmetry, and rotational symmetry of order two.', X.big('H', 0) + lab('2 lines, order 2', 1))]);

  T('g10-units', () => [
    S('Lengths change by ten, a hundred or a thousand. A kilometre is a thousand metres, and a metre is a hundred centimetres.', X.cards(['1 km', '1000 m', '100 000 cm'], { sep: ['× 1000 ➜', '× 100 ➜'], gap: 1, sm: 1 })),
    S('Area units change by the square of the length factor. One square metre is a hundred by a hundred square centimetres, which is ten thousand.', eq(['1 m²', '=', '10 000 cm²'], 0)),
    S('Volume units change by the cube. One cubic metre is a hundred cubed, which is one million cubic centimetres. One litre is a thousand cubic centimetres.', eq(['1 m³', '=', '1 000 000 cm³'], 0)),
    S('For mass, one kilogram is a thousand grams, and one tonne is a thousand kilograms.', col(['Quantity', 'Conversion'], [['length', '1 m = 100 cm'], ['area', '1 m² = 10 000 cm²'], ['volume', '1 litre = 1000 cm³'], ['mass', '1 kg = 1000 g']], { gap: .9 }))]);

  T('g10-classify', () => [
    S('Data can be categorical or numerical. Categorical data is described in words, like eye colour. Numerical data is numbers.', col(['Type', 'Example'], [['categorical', 'favourite colour'], ['numerical', 'height, shoe size']], { gap: 1 })),
    S('Numerical data can be discrete or continuous. Discrete data is counted and takes separate values, like the number of pets.', X.dotplot([[0, 2], [1, 4], [2, 3], [3, 1]], 0, 4)),
    S('Continuous data is measured and can take any value in a range, like height or time. It can have decimals.', X.nl(150, 160, { step: 1, every: 5, range: [152, 158, false, false] }) + lab('any height between 152 and 158 cm', 1.5)),
    S('Ask: can I count it, or do I measure it? Counting means discrete. Measuring means continuous.', col(['Data', 'Type'], [['number of goals', 'discrete'], ['time to run 100 m', 'continuous'], ['shoe size', 'discrete'], ['weight', 'continuous']], { gap: .9 }))]);

  T('g10-scatter', () => {
    const base = { xmin: 0, xmax: 10, ymin: 0, ymax: 10, gx: 2, gy: 2, w: 420, h: 300 };
    const pts = [[1, 1.5], [2, 2.5], [3, 2], [4, 4], [5, 4.5], [6, 6], [7, 6.5], [8, 8], [9, 8.5]].map(p => [p[0], p[1], c.K]);
    return [
      S('A scatter diagram plots pairs of values. Here each dot is a student: hours of revision across, test score up.', X.plot({ ...base, pts, xl: 'revision hours', yl: 'score' })),
      S('The dots drift upwards. That is positive correlation: more revision goes with a higher score.', X.plot({ ...base, pts, segs: [[0.5, 1, 9.5, 9, c.Y, 1]], xl: 'revision hours', yl: 'score' })),
      S('A line of best fit goes through the middle of the points, with about as many above as below. Use it to estimate, for example, the score for six and a half hours.', X.plot({ ...base, pts, segs: [[0.5, 1, 9.5, 9, c.Y, 0], [6.5, 0, 6.5, 6.3, c.G, 1], [6.5, 6.3, 0, 6.3, c.G, 1.5]], xl: 'revision hours', yl: 'score' })),
      S('Take care. Correlation does not mean cause. And do not use the line far outside the data. Ice cream sales and sunburn rise together, but ice cream does not cause sunburn.', X.chips(['correlation ≠ cause', 'stay inside the data'], { gap: 1.2, col: c.G }))];
  });
})();
