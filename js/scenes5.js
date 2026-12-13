/* Drawn scenes for the "See it" chapter: Grade 7 and Grade 8 topics that did not have one yet. */
(() => {
  const X = M.X, V = M.V, S = X.S, c = X.c;
  const T = (id, fn) => { const R = M.rich[id] = M.rich[id] || {}; if (!R.scene) R.scene = fn; };
  const eq = (parts, i = 0) => V.eq(parts, i);
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const lab = (t, i = 0) => X.cap(t, i);
  const st = (...h) => X.stack(...h);
  const col = (h, t, o) => X.table(h, t, o);
  const rg = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* grid with shapes, y up. items: {poly,c,i} {line,c,dash,i,w} {dot,c,lab,i} {txt,c,i} {arrow,c,i} */
  const GR = (nx, ny, u, items = [], o = {}) => {
    const x0 = o.x0 || 0, y0 = o.y0 || 0, ml = 30, mb = 26, W = ml + (nx - x0) * u + 14, H = mb + (ny - y0) * u + 14, px = x => ml + (x - x0) * u, py = y => H - mb - (y - y0) * u; let s = '';
    for (let x = x0; x <= nx; x++) s += `<line x1="${px(x)}" y1="${py(y0)}" x2="${px(x)}" y2="${py(ny)}" stroke="rgba(255,255,255,.15)"/>` + (x % (o.step || 1) === 0 ? `<text x="${px(x)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>` : '');
    for (let y = y0; y <= ny; y++) s += `<line x1="${px(x0)}" y1="${py(y)}" x2="${px(nx)}" y2="${py(y)}" stroke="rgba(255,255,255,.15)"/>` + (y % (o.step || 1) === 0 ? `<text x="${px(x0) - 8}" y="${py(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>` : '');
    s += `<line x1="${px(x0)}" y1="${py(0)}" x2="${px(nx)}" y2="${py(0)}" stroke="currentColor" stroke-width="2.5"/><line x1="${px(0)}" y1="${py(y0)}" x2="${px(0)}" y2="${py(ny)}" stroke="currentColor" stroke-width="2.5"/>`;
    items.forEach((it, k) => { const i = it.i == null ? .3 + k * .7 : it.i;
      if (it.poly) s += X.poly(it.poly.map(p => [px(p[0]), py(p[1])]), { i, fill: (it.c || c.P) + '99' });
      if (it.line) s += X.line(px(it.line[0]), py(it.line[1]), px(it.line[2]), py(it.line[3]), { c: it.c || c.Y, w: it.w || 3, dash: it.dash, i });
      if (it.arrow) { const [a, b, e, f] = it.arrow, A = px(a), B = py(b), C = px(e), D = py(f), an = Math.atan2(D - B, C - A), h = 11; s += X.line(A, B, C, D, { c: it.c || c.Y, w: 4, i }) + `<polygon class="enter" style="--i:${i + .6}" points="${C},${D} ${C - h * Math.cos(an - .45)},${D - h * Math.sin(an - .45)} ${C - h * Math.cos(an + .45)},${D - h * Math.sin(an + .45)}" fill="${it.c || c.Y}"/>`; }
      if (it.dot) s += X.dot(px(it.dot[0]), py(it.dot[1]), { r: 6, fill: it.c || c.Y, i }) + (it.lab ? X.txt(px(it.dot[0]) + 9, py(it.dot[1]) - 9, it.lab, { s: 14, f: it.c || c.Y, a: 'start', i: i + .2 }) : '');
      if (it.txt) s += X.txt(px(it.txt[0]), py(it.txt[1]), it.txt[2], { s: 14, f: it.c || c.Y, i }); });
    return X.svg(W, H, s, o.mw || 380);
  };

  X.GR = GR;

  /* ---------------- GRADE 7 ---------------- */
  T('g7-order', () => [
    S('Always work in the same order, so everyone gets the same answer. Brackets first, then indices, then multiply and divide, then add and subtract.', col(['Step', 'What to do'], [[1, 'Brackets'], [2, 'Indices (powers)'], [3, '× and ÷, left to right'], [4, '+ and −, left to right']], { gap: .9 })),
    S('Take two plus three times four. Multiplication comes before addition. Three times four is twelve, then add two. The answer is fourteen.', ls('2 + 3 × 4', '= 2 + 12', '= 14')),
    S('Put brackets round two plus three, and they come first. Five times four is twenty.', ls('(2 + 3) × 4', '= 5 × 4', '= 20')),
    S('Multiply and divide have equal rank, so work from left to right. Twelve divided by three times two is four times two, which is eight.', ls('12 ÷ 3 × 2', '= 4 × 2', '= 8'))]);

  T('g7-roots', () => [
    S('A square number is a number times itself. Here are four, nine and sixteen as squares of dots.', X.row(X.cells(['##', '##'], { u: 24 }), X.cells(['###', '###', '###'], { u: 24, from: 1 }), X.cells(['####', '####', '####', '####'], { u: 24, from: 2 }))),
    S('A square root asks: which number times itself gives this? The square root of sixteen is four, because four times four is sixteen. Squaring and square rooting undo each other.', X.cards(['4', '16', '4'], { sep: ['square ➜', '√ ➜'], gap: 1.1 })),
    S('A cube number is a number used three times. Two cubed is two times two times two, which is eight. Three cubed is twenty-seven.', X.chips(['2³ = 2 × 2 × 2 = 8', '3³ = 3 × 3 × 3 = 27'], { gap: 1 })),
    S('A cube root asks which number used three times gives this. The cube root of twenty-seven is three.', col(['Number', 'Square', 'Cube'], [[1, 1, 1], [2, 4, 8], [3, 9, 27], [4, 16, 64], [5, 25, 125]], { gap: .8 }))]);

  T('g7-pow10', () => [
    S('To multiply by ten, a hundred or a thousand, move the digits to the left. Two point three four times a hundred is two hundred and thirty-four.', X.cards(['2.34', '234'], { sep: '×100 ➜', gap: 1.2 })),
    S('To divide, move the digits to the right. Forty-five divided by a thousand is nought point nought four five.', X.cards(['45', '0.045'], { sep: '÷1000 ➜', gap: 1.2 })),
    S('To round to two decimal places, keep two digits after the point. The third digit decides. In three point four six eight, the third digit is eight, so the six goes up to a seven.', st(col(['', '.', '1st', '2nd', '3rd'], [['3', '.', 4, 6, 8]], { gap: .6 }), eq(['3.468', '≈', '3.47'], 1.5))),
    S('If the third digit is four or less, the second digit stays the same. Three point four six two rounds to three point four six.', eq(['3.462', '≈', '3.46'], 0))]);

  T('g7-fdp', () => [
    S('Fractions, decimals and percentages are three ways to write the same number. Three quarters is nought point seven five, and seventy-five per cent.', X.cards(['3/4', '0.75', '75%'], { sep: '=', gap: 1 })),
    S('A fraction is a division. To get the decimal, divide the top by the bottom. Three divided by four is nought point seven five.', eq(['3 ÷ 4', '=', '0.75'], 0)),
    S('To turn a decimal into a percentage, multiply by a hundred. Nought point seven five times a hundred is seventy-five per cent.', eq(['0.75 × 100', '=', '75%'], 0)),
    S('Here are the most useful ones to remember.', col(['Fraction', 'Decimal', 'Percentage'], [['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['1/5', '0.2', '20%'], ['1/10', '0.1', '10%'], ['1/3', '0.333…', '33.3%']], { gap: .8 }))]);

  T('g7-decops', () => [
    S('To multiply decimals, work in tenths. Three point six times four is thirty-six tenths times four.', X.mix([['🟦', 3], ['🟨', 6]], { gap: .25 }) + eq(['36 tenths × 4', '=', '144 tenths'], 1.5)),
    S('A hundred and forty-four tenths is fourteen point four. So three point six times four is fourteen point four.', eq(['3.6 × 4', '=', '14.4'], 0)),
    S('When both numbers are decimals, multiply as whole numbers first. Then count the decimal places in the question, and put the same number in the answer. Point three times point two: three times two is six, with two decimal places, so nought point nought six.', ls('3 × 2 = 6', '0.3 × 0.2 = 0.06')),
    S('Adding and subtracting works with the points lined up. Estimate to check: three point six times four is about four times four, which is sixteen, so fourteen point four makes sense.', eq(['3.6 × 4', '≈', '4 × 4 = 16', '✓'], 0))]);

  T('g7-ratsimp', () => [
    S('A ratio says how many of one thing for each of another. Six red to twelve blue is the same mixture as one red to two blue.', st(X.mix([['🔴', 6], ['🔵', 12]], { gap: .12 }), eq(['6 : 12', '=', '1 : 2'], 3))),
    S('To simplify, divide every part by the same number. Divide six and twelve by six, and you get one and two.', X.cards(['6 : 12', '1 : 2'], { sep: '÷6 each part ➜', gap: 1.2 })),
    S('For eighteen to twenty-four, the biggest number that divides both is six. So the simplest ratio is three to four.', X.cards(['18 : 24', '3 : 4'], { sep: '÷6 ➜', gap: 1.2 })),
    S('To compare ratios, write them as fractions with the same bottom. Two to three, and three to five. Two thirds is ten fifteenths, and three fifths is nine fifteenths, so two to three has the larger share.', col(['Ratio', 'As a fraction', 'Over 15'], [['2 : 3', '2/3', '10/15'], ['3 : 5', '3/5', '9/15']], { gap: 1 }))]);

  T('g7-write', () => [
    S('In algebra, a letter stands for a number that can change. If n is the number of sweets in a bag, then three bags have three n sweets.', X.row(st(X.big('🍬 n', 0)), X.big('+', 1), X.big('🍬 n', 1.5), X.big('+', 2.5), X.big('🍬 n', 3))),
    S('Four more than three times n. Start with three times n, then add four. That is three n plus four.', X.model([['3 × n', 3, c.P], ['4', 1, c.Y]], '3n + 4')),
    S('If n is five, the expression three n plus four is three times five, plus four, which is nineteen.', ls('n = 5', '3n + 4 = 3 × 5 + 4 = 19')),
    S('Here are some common words and how to write them.', col(['In words', 'In algebra'], [['5 more than n', 'n + 5'], ['3 less than n', 'n − 3'], ['twice n', '2n'], ['n shared by 4', 'n ÷ 4'], ['n squared', 'n²']], { gap: .8 }))]);

  T('g7-interval', () => [
    S('An inequality describes a whole range of numbers. x greater than three means every number above three, but not three itself. The open dot leaves three out.', X.nl(0, 8, { range: [3, null, true] })),
    S('x less than or equal to five includes five. The filled dot shows that the end value is included.', X.nl(0, 8, { range: [null, 5, false, false] })),
    S('Two inequalities can be combined. Minus one less than x, less than or equal to four, goes between an open dot at minus one and a filled dot at four.', X.nl(-3, 6, { range: [-1, 4, true, false] })),
    S('Open dot means the end is not included. Filled dot means it is included.', col(['Symbol', 'Meaning', 'Dot'], [['<  >', 'not included', 'open ○'], ['≤  ≥', 'included', 'filled ●']], { gap: 1 }))]);

  T('g7-funcm', () => [
    S('A function machine takes an input, does the same thing every time, and gives an output. This machine multiplies by three, then adds two.', X.machine('×3, +2', [['1', '5'], ['2', '8'], ['5', '17']])),
    S('Put in four. Four times three is twelve, and add two is fourteen.', ls('4 × 3 = 12', '12 + 2 = 14')),
    S('To go backwards, undo each step in the reverse order, like taking off shoes before socks. Add two became subtract two. Times three becomes divide by three.', X.cards(['×3', '+2'], { sep: '➜', gap: 1 }) + X.cards(['÷3', '−2'], { sep: '⬅', gap: 2, from: 1.5 })),
    S('The output is twenty-six. Subtract two to get twenty-four, then divide by three. The input was eight.', ls('26 − 2 = 24', '24 ÷ 3 = 8'))]);

  const tri = (pts, cc, i, dx = 0, dy = 0) => X.poly(pts.map(p => [p[0] + dx, p[1] + dy]), { i, fill: cc + '99' });
  T('g7-congruent', () => [
    S('A regular polygon has equal sides and equal angles. A regular pentagon has five equal sides, and five equal angles.', X.row(X.regular(3, { count: false }), X.regular(5, { count: false, from: 1.5 }), X.regular(6, { count: false, from: 3 }))),
    S('Congruent shapes are exactly the same shape and size. If one can be slid, turned or flipped to fit exactly on the other, they are congruent.', X.svg(420, 140, tri([[20, 110], [90, 110], [50, 40]], c.P, 0) + tri([[20, 110], [90, 110], [50, 40]], c.K, 1.2, 160, 0) + X.txt(135, 80, '≅', { s: 36, i: 2 }), 440)),
    S('Every matching side and every matching angle is equal. Flipped shapes are still congruent.', X.svg(420, 140, tri([[20, 110], [90, 110], [50, 40]], c.P, 0) + tri([[330, 110], [260, 110], [300, 40]], c.K, 1.2) + X.txt(175, 80, '≅', { s: 36, i: 2 }), 440)),
    S('A bigger copy of a shape is not congruent. It has the same angles, but the sides are different.', X.svg(420, 140, tri([[20, 110], [90, 110], [50, 40]], c.P, 0) + tri([[160, 120], [300, 120], [230, 10]], c.K, 1.2) + X.txt(130, 80, '≠', { s: 36, i: 2 }), 440))]);

  T('g7-areaunits', () => [
    S('One square centimetre is a square ten millimetres by ten millimetres. Inside it there are ten rows of ten small squares.', X.cells(Array(10).fill('#'.repeat(10)), { u: 16, gap: .03, count: false })),
    S('Ten times ten is a hundred. So one square centimetre is a hundred square millimetres.', eq(['1 cm²', '=', '100 mm²'], 0)),
    S('A square metre is a hundred centimetres by a hundred centimetres. It holds a hundred times a hundred, which is ten thousand little squares.', eq(['1 m²', '=', '100 × 100', '=', '10 000 cm²'], 0)),
    S('Area units are not the same as length units. A length changes by ten, but an area changes by ten times ten.', col(['Change', 'Multiply by'], [['cm² to mm²', '100'], ['m² to cm²', '10 000'], ['km² to m²', '1 000 000']], { gap: 1 }))]);

  T('g7-cuboid', () => [
    S('One layer of a cuboid holds length times width cubes. This one is four by three, which is twelve cubes.', X.cuboid(4, 3, 1, { hi: 'units', dims: ['4', '3', '1'] })),
    S('There are as many layers as the height. Two layers of twelve make twenty-four cubes. Volume is length times width times height.', st(X.cuboid(4, 3, 2, { hi: 'volume', dims: ['4', '3', '2'] }), eq(['4 × 3 × 2', '=', '24 cm³'], 2))),
    S('Surface area is the area of all six faces. They come in three matching pairs. Top and bottom are twelve each, front and back are eight each, and the sides are six each.', col(['Pair', 'Area each', 'Total'], [['top, bottom', 12, 24], ['front, back', 8, 16], ['two sides', 6, 12]], { gap: 1 })),
    S('Add them: twenty-four plus sixteen plus twelve is fifty-two square centimetres. Volume is in cubic units, and surface area is in square units.', ls('V = 24 cm³', 'A = 52 cm²'))]);

  const cyl = `<ellipse cx="80" cy="36" rx="48" ry="16" fill="${c.B}88" stroke="#fff" stroke-width="3"/><path d="M32 36 V116 A48 16 0 0 0 128 116 V36" fill="${c.P}77" stroke="#fff" stroke-width="3"/>`;
  T('g7-views', () => [
    S('A solid can be drawn from the front, the side and the top. Each view is a flat shape. This is a cylinder.', X.svg(160, 150, cyl, 200)),
    S('From the top, a cylinder looks like a circle.', X.svg(200, 130, `<circle class="enter" cx="100" cy="65" r="50" fill="${c.B}88" stroke="#fff" stroke-width="3"/>`, 190) + lab('plan (top view)', 1)),
    S('From the front, it looks like a rectangle. The side view is a rectangle too.', X.svg(300, 130, `<rect class="enter" x="40" y="10" width="90" height="100" fill="${c.P}88" stroke="#fff" stroke-width="3"/><rect class="enter" style="--i:1" x="170" y="10" width="90" height="100" fill="${c.K}88" stroke="#fff" stroke-width="3"/>`, 320) + lab('front view and side view', 1.5)),
    S('Looking straight at a face hides all the depth. A cone from the front is a triangle, and from the top it is a circle.', X.row(X.svg(120, 110, tri([[10, 100], [110, 100], [60, 10]], c.G, 0), 120), X.svg(120, 110, `<circle class="enter" style="--i:1" cx="60" cy="55" r="46" fill="${c.G}88" stroke="#fff" stroke-width="3"/>`, 120)))]);

  T('g7-symm', () => [
    S('A line of symmetry is a mirror line. A square has four lines of symmetry.', X.regular(4, { axes: true, count: false })),
    S('An equilateral triangle has three lines of symmetry, and a regular hexagon has six. A regular shape has as many lines as it has sides.', X.row(X.regular(3, { axes: true, count: false, mw: 190 }), X.regular(6, { axes: true, count: false, mw: 190, from: 2.5 }))),
    S('Rotational symmetry is about turning. A square matches itself four times in one full turn, so its order is four.', col(['Shape', 'Lines', 'Rotation order'], [['square', 4, 4], ['rectangle', 2, 2], ['equilateral triangle', 3, 3], ['parallelogram', 0, 2]], { gap: .9 })),
    S('A parallelogram has no lines of symmetry, but it still has rotational symmetry of order two.', X.shapes(['parallelogram'], { names: ['0 lines, order 2'] }))]);

  T('g7-anglesum', () => [
    S('Angles round a point add up to three hundred and sixty degrees. Here, a hundred and twenty plus a hundred and fifty plus ninety makes a full turn.', X.svg(260, 200, `<circle cx="130" cy="100" r="80" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2"/>${X.line(130, 100, 210, 100, { w: 4, i: 0 })}${X.line(130, 100, 130 + 80 * Math.cos(2.0944), 100 - 80 * Math.sin(2.0944), { w: 4, i: 1 })}${X.line(130, 100, 130, 180, { w: 4, i: 2 })}${X.txt(168, 72, '120°', { s: 15, f: c.K, i: 3 })}${X.txt(86, 120, '150°', { s: 15, f: c.G, i: 3.4 })}${X.txt(168, 140, '90°', { s: 15, f: c.B, i: 3.8 })}`, 300)),
    S('Any four-sided shape is the same. Draw a diagonal and it splits into two triangles. Each triangle has a hundred and eighty degrees.', X.svg(300, 170, X.poly([[30, 20], [270, 40], [240, 150], [60, 130]], { i: 0, fill: c.P + '55' }) + X.line(30, 20, 240, 150, { c: c.Y, w: 3, dash: '8 6', i: 1 }), 320)),
    S('Two triangles make three hundred and sixty degrees. So the angles in any quadrilateral add up to three hundred and sixty.', eq(['180° + 180°', '=', '360°'], 0)),
    S('Use it to find a missing angle. Three angles are ninety, ninety and a hundred and ten. They add to two ninety, and three sixty take away two ninety leaves seventy.', ls('90 + 90 + 110 = 290', '360 − 290 = 70°'))]);

  T('g7-scale', () => [
    S('A scale tells you what a length on a map means in real life. Here, one centimetre on the map is five kilometres.', X.scalebar(0, 4, { major: 1, sub: 5, bar: 1, from: 0 }) + lab('1 cm on the map = 5 km', 2)),
    S('To go from the map to real life, multiply. A road that is three centimetres long on the map is three times five, which is fifteen kilometres.', eq(['3 cm × 5', '=', '15 km'], 0)),
    S('To go back, divide. A town thirty kilometres away is thirty divided by five, which is six centimetres on the map.', eq(['30 km ÷ 5', '=', '6 cm'], 0)),
    S('On a coordinate grid, points with the same x or the same y are easy to measure between. A is at two, three, and B is at seven, three. They are five units apart.', GR(8, 5, 36, [{ dot: [2, 3], lab: 'A', c: c.K }, { dot: [7, 3], lab: 'B', c: c.B }, { line: [2, 3, 7, 3], c: c.Y, i: 1.5 }]))]);

  T('g7-transform', () => {
    const base = [[1, 1], [3, 1], [1, 3]], sh = (d1, d2) => base.map(p => [p[0] + d1, p[1] + d2]);
    return [
      S('A translation slides a shape without turning or flipping it. This triangle moves four to the right and one up.', GR(9, 5, 36, [{ poly: base, c: c.P }, { arrow: [1, 1, 5, 2], c: c.Y, i: 1 }, { poly: sh(4, 1), c: c.K, i: 1.8 }])),
      S('A reflection flips a shape over a mirror line. Every corner is the same distance from the line, on the other side.', GR(9, 4, 36, [{ poly: base, c: c.P }, { line: [5, 0, 5, 4], c: c.Y, dash: '8 6', i: .8 }, { poly: base.map(p => [10 - p[0], p[1]]), c: c.K, i: 1.6 }])),
      S('A rotation turns a shape about a point. This triangle turns a quarter turn anticlockwise about the origin.', GR(4, 4, 34, [{ poly: [[1, 1], [3, 1], [3, 2]], c: c.P }, { dot: [0, 0], c: c.Y, lab: 'centre', i: .6 }, { poly: [[-1, 1], [-1, 3], [-2, 3]], c: c.K, i: 1.2 }], { x0: -3 })),
      S('An enlargement changes the size. Reflections, rotations and translations keep the shape congruent. An enlargement multiplies every length by the scale factor, and keeps the angles.', X.svg(420, 140, tri([[20, 110], [70, 110], [45, 60]], c.P, 0) + tri([[150, 120], [250, 120], [200, 20]], c.K, 1.2) + X.txt(110, 80, '×2', { s: 26, f: c.Y, i: 1 }), 440))];
  });

  T('g7-sample', () => [
    S('A sample is a part of the whole group, which is called the population. Here, ten of the thirty children are chosen for a survey.', X.mix([['🔵', 10], ['⚪', 20]], { gap: .12 })),
    S('A sample should be big enough, and chosen fairly. Asking only the first ten children in the lunch queue is not fair, because they might all be sporty.', X.chips(['big enough', 'chosen at random', 'not just friends'], { gap: .9, col: c.G })),
    S('Small samples swing wildly by chance. Larger, random samples look more like the whole population.', col(['Sample size', 'Result: likes football'], [['5', '4 out of 5  (80%)'], ['50', '31 out of 50  (62%)'], ['500', '298 out of 500  (60%)']], { gap: 1 })),
    S('The whole population in this survey has sixty per cent football fans. The bigger the sample, the closer we get to sixty.', eq(['5', '→', '50', '→', '500', '→', '60%'], 0))]);

  T('g7-probscale', () => [
    S('Probability runs from zero, which is impossible, to one, which is certain. A half is an even chance.', X.pscale([[0, 'impossible', c.K, '0'], [.5, 'even chance', c.Y, '1/2'], [1, 'certain', c.G, '1']])),
    S('For equally likely outcomes, probability is the number of ways you want, divided by the total number of outcomes.', eq(['P', '=', 'wanted ÷ total'], 0)),
    S('Roll a six-sided dice. Two of the six outcomes are a five or a six. So the probability of five or six is two out of six, which simplifies to one third.', st(X.mix([['⚪', 4], ['🟡', 2]], { gap: .2 }), eq(['2/6', '=', '1/3'], 1.5))),
    S('A probability is never less than zero or more than one. If you get a different answer, check your working.', X.pscale([[0, '0', c.K], [.33, '1/3', c.Y], [1, '1', c.G]]))]);

  /* ---------------- GRADE 8 ---------------- */
  T('g8-order', () => [
    S('With powers and roots, the order is: brackets first, then indices and roots, then multiply and divide, then add and subtract.', col(['Step', 'What to do'], [[1, 'Brackets'], [2, 'Indices and roots'], [3, '× and ÷'], [4, '+ and −']], { gap: .9 })),
    S('Take two plus three squared, times two. Square first: three squared is nine. Then multiply by two, which is eighteen. Then add two to get twenty.', ls('2 + 3² × 2', '= 2 + 9 × 2', '= 2 + 18', '= 20')),
    S('The root sign works like a bracket. Square root of nine plus sixteen: work out the inside first. Twenty-five, and the root is five.', ls('√(9 + 16)', '= √25', '= 5')),
    S('Be careful. Square root of nine plus square root of sixteen is different. It is three plus four, which is seven.', ls('√9 + √16', '= 3 + 4', '= 7'))]);

  T('g8-types', () => [
    S('Numbers belong to families that fit inside each other. Natural numbers are one, two, three and so on. They sit inside the integers, which include zero and negatives. The integers sit inside the rational numbers.', X.nested([['Rational numbers', '½, 0.75, −2.5'], ['Integers', '−3, 0, 5'], ['Natural numbers', '1, 2, 3']])),
    S('Seven is natural, so it is also an integer. And seven is seven over one, so it is rational too.', X.chips(['7: natural ✓', 'integer ✓', 'rational ✓'], { gap: .8, col: c.G })),
    S('A rational number is any number you can write as a fraction of two integers. Minus two point five is minus five over two. But the square root of two and pi can not be written as fractions. They are irrational.', col(['Number', 'Nat.', 'Int.', 'Rat.'], [['5', '✓', '✓', '✓'], ['−3', '', '✓', '✓'], ['0.75', '', '', '✓'], ['√2', '', '', '']], { gap: .8 })),
    S('Irrational numbers have decimals that never end and never repeat.', eq(['√2', '=', '1.41421356…'], 0))]);

  T('g8-negpow', () => [
    S('A negative number squared is positive. Two negatives multiplied make a positive. Minus three squared in brackets is minus three times minus three, which is nine.', eq(['(−3)²', '=', '(−3) × (−3)', '=', '9'], 0)),
    S('A negative cubed stays negative. Minus two times minus two is four, and four times minus two is minus eight.', eq(['(−2)³', '=', '4 × (−2)', '=', '−8'], 0)),
    S('Powers of minus two go back and forth: minus two, four, minus eight, sixteen. Even powers are positive and odd powers are negative.', X.cards(['−2', '4', '−8', '16'], { sep: ['²', '³', '⁴'], gap: .9, sm: 1 })),
    S('Careful with brackets. Minus three squared without brackets means the minus is applied after, so it is minus nine, but in brackets it is positive nine.', ls('−3² = −9', '(−3)² = 9'))]);

  T('g8-x01', () => [
    S('Nought point one is one tenth. Multiplying by nought point one finds a tenth of the number. That is the same as dividing by ten.', X.cards(['50', '5'], { sep: '× 0.1  (÷ 10) ➜', gap: 1.2 })),
    S('Dividing by nought point one asks how many tenths fit into the number. Three wholes hold thirty tenths.', X.fbars([[10, 10], [10, 10], [10, 10]], { gap: .8 })),
    S('So dividing by nought point one is the same as multiplying by ten. Three divided by nought point one is thirty.', X.cards(['3', '30'], { sep: '÷ 0.1  (× 10) ➜', gap: 1.2 })),
    S('Nought point nought one is one hundredth. Multiplying by it divides by a hundred, and dividing by it multiplies by a hundred.', col(['Operation', 'Same as'], [['× 0.1', '÷ 10'], ['÷ 0.1', '× 10'], ['× 0.01', '÷ 100'], ['÷ 0.01', '× 100']], { gap: .9 }))]);

  T('g8-sigfig', () => [
    S('Significant figures count the digits that carry meaning. Counting starts at the first non-zero digit. The number nought point nought nought four seven has two significant figures.', col(['Number', 'Significant figures'], [['0.0047', '2'], ['4700', '2'], ['0.0305', '3'], ['2.50', '3']], { gap: .9 })),
    S('To round to two significant figures, find the second significant figure. Three point eight four seven: the second figure is eight. Look at the next digit, a four, so it stays. Three point eight.', X.cards(['3.847', '3.8'], { sep: '2 s.f. ➜', gap: 1.2 })),
    S('For nought point nought nought four seven eight, the first significant figure is the four. Rounding to two gives nought point nought nought four eight.', X.cards(['0.00478', '0.0048'], { sep: '2 s.f. ➜', gap: 1.2 })),
    S('For big numbers, fill the gaps with zeros. Seventy-three thousand four hundred and sixty rounds to seventy-three thousand to two significant figures.', X.cards(['73 460', '73 000'], { sep: '2 s.f. ➜', gap: 1.2 }))]);

  T('g8-recur', () => [
    S('Some fractions give decimals that repeat for ever. One third is nought point three, three, three, and on and on.', eq(['1/3', '=', '0.333…'], 0)),
    S('Why does it repeat? Divide one by three. Each time, you have a remainder of one, so the same step happens again and again.', ls('10 ÷ 3 = 3, remainder 1', '10 ÷ 3 = 3, remainder 1', '10 ÷ 3 = 3, remainder 1')),
    S('A dot over the digit shows it repeats. One sixth is nought point one six six, written with a dot over the six. One seventh repeats a block of six digits.', col(['Fraction', 'Decimal'], [['1/3', '0.3̇'], ['1/6', '0.16̇'], ['2/9', '0.2̇'], ['1/7', '0.142857 repeating']], { gap: .9 })),
    S('A fraction in simplest form ends if its bottom number has only two and five as prime factors. Otherwise it repeats.', col(['Fraction', 'Bottom', 'Decimal'], [['3/8', '2 × 2 × 2', 'ends: 0.375'], ['2/5', '5', 'ends: 0.4'], ['5/6', '2 × 3', 'repeats'], ['4/7', '7', 'repeats']], { gap: .9 }))]);

  T('g8-mixed', () => [
    S('To calculate with mixed numbers, first change them to improper fractions. Two and a half is five halves.', st(X.fbars([[2, 2], [2, 2], [1, 2]], { gap: .5 }), eq(['2½', '=', '5/2'], 3))),
    S('Multiplying: one and a half times two and a half. That is three halves times five halves, which is fifteen quarters, or three and three quarters.', ls('3/2 × 5/2', '= 15/4', '= 3¾')),
    S('Dividing by a fraction asks how many of it fit in. How many quarters are there in one and a half? Six.', X.fbars([[6, 4]], { gap: .6 }) + eq(['1½ ÷ ¼', '=', '6'], 1.5)),
    S('That is the same as multiplying by the fraction turned upside down. Three halves times four over one is twelve over two, which is six.', ls('3/2 ÷ 1/4', '= 3/2 × 4/1', '= 12/2 = 6'))]);

  T('g8-ratio3', () => [
    S('Make the units match before you simplify. Two metres to fifty centimetres: change the two metres to two hundred centimetres. Now it is two hundred to fifty, which is four to one.', ls('2 m : 50 cm', '= 200 : 50', '= 4 : 1')),
    S('To share sixty in the ratio two to three to five, first add the parts. Two plus three plus five is ten equal shares.', X.model([['2', 2, c.P], ['3', 3, c.K], ['5', 5, c.B]], '60 shared')),
    S('One share is sixty divided by ten, which is six.', eq(['60 ÷ 10', '=', '6'], 0)),
    S('Now multiply. Two shares is twelve, three shares is eighteen, and five shares is thirty. Check: twelve plus eighteen plus thirty is sixty.', X.cards([12, 18, 30], { sep: ['+', '+'], gap: .9 }))]);

  T('g8-mxc', () => {
    const base = { xmin: -2, xmax: 6, ymin: -2, ymax: 10, gx: 1, gy: 2, w: 420, h: 320, mw: 420 };
    return [
      S('A straight line has the equation y equals m x plus c. Here is y equals two x plus one.', X.plot({ ...base, fns: [{ f: x => 2 * x + 1 }] })),
      S('m is the gradient. Each time x goes up by one, y goes up by two. So the gradient is two.', X.plot({ ...base, fns: [{ f: x => 2 * x + 1 }], segs: [[1, 3, 2, 3, c.K, 1.4], [2, 3, 2, 5, c.G, 2]], labels: [[1.5, 2.3, '+1', c.K, 1.6], [2.8, 4, '+2', c.G, 2.2]] })),
      S('c is where the line crosses the y-axis. When x is zero, only c is left. Here the line crosses at one.', X.plot({ ...base, fns: [{ f: x => 2 * x + 1 }], pts: [[0, 1, c.K, 'c = 1', 1]] })),
      S('Lines with the same m are parallel. Changing c moves the line up or down, without changing its steepness.', X.plot({ ...base, fns: [{ f: x => 2 * x + 1 }, { f: x => 2 * x - 1, c: c.K }, { f: x => 2 * x + 3, c: c.G }] }))];
  });

  T('g8-realgraph', () => {
    const o = { xmin: 0, xmax: 6, ymin: 0, ymax: 8, gx: 1, gy: 2, w: 420, h: 300, mw: 440, xl: 'time (hours)', yl: 'distance (km)' };
    const segs = [[0, 0, 2, 6, c.Y, 0], [2, 6, 3, 6, c.K, 1.2], [3, 6, 6, 0, c.G, 2.4]];
    return [
      S('A distance–time graph tells a story. Time goes across, distance goes up. Here someone walks away from home.', X.plot({ ...o, segs: [segs[0]] })),
      S('The steepness of the graph shows the speed. The gradient is distance divided by time. Six kilometres in two hours is three kilometres per hour.', X.plot({ ...o, segs: [segs[0]], labels: [[2.6, 3, '3 km/h', c.Y, 1.5]] })),
      S('A flat part means no distance is covered. The walker has stopped for an hour.', X.plot({ ...o, segs: segs.slice(0, 2), labels: [[2.5, 6.8, 'stopped', c.K, 2.2]] })),
      S('A line going down means coming back towards home. Six kilometres in three hours is two kilometres per hour, so the walk home was slower.', X.plot({ ...o, segs, labels: [[2.6, 3, '3 km/h', c.Y, 1.5], [2.5, 6.8, 'stopped', c.K, 1.8], [4.9, 4, '2 km/h', c.G, 3]] }))];
  });

  T('g8-func', () => [
    S('A function turns an input into an output using a rule. This one is: double it, then subtract one.', X.machine('×2, −1', [['3', '5'], ['5', '9'], ['10', '19']])),
    S('Write the rule using x. The output is two x minus one. If x is seven, the output is two times seven minus one, which is thirteen.', ls('f(x) = 2x − 1', 'f(7) = 2 × 7 − 1 = 13')),
    S('To go backwards, undo each operation in reverse order. Output seventeen: add one to get eighteen, then halve it. The input was nine.', ls('17 + 1 = 18', '18 ÷ 2 = 9')),
    S('Check by putting nine into the function. Two times nine is eighteen, and eighteen minus one is seventeen. It works.', eq(['9', '→', '17', '✓'], 0))]);

  T('g8-interval', () => [
    S('An inequality describes a range. x greater than two is every number above two, shown with an open dot because two is not included.', X.nl(-2, 8, { range: [2, null, true] })),
    S('x less than or equal to four includes four, so the dot is filled.', X.nl(-2, 8, { range: [null, 4, false, false] })),
    S('A closed interval includes both ends. An open interval leaves both out. A mixed one includes one end only.', st(X.nl(-2, 8, { range: [1, 6, false, false] }), lab('1 ≤ x ≤ 6', 1.5))),
    S('Match the sign to the dot: less than or greater than uses an open dot, and with the line below uses a filled dot.', col(['Written', 'Left end', 'Right end'], [['1 < x < 6', '○', '○'], ['1 ≤ x ≤ 6', '●', '●'], ['1 ≤ x < 6', '●', '○']], { gap: .9 }))]);

  T('g8-quadh', () => [
    S('Quadrilaterals form a family tree. Every square is a rectangle, and every square is a rhombus.', X.nested([['Quadrilaterals', ''], ['Parallelograms', ''], ['Rectangles and rhombuses', ''], ['Squares', '']])),
    S('Every rectangle and every rhombus is a parallelogram, because they have two pairs of parallel sides.', X.shapes(['parallelogram', 'rectangle', 'rhombus', 'square'], { gap: .8 })),
    S('A shape belongs to a family if it has all of that family’s properties, even if it has extra ones. A square has all the properties of a rectangle, plus equal sides.', col(['Shape', 'Is it a rectangle?', 'Is it a rhombus?'], [['square', 'yes', 'yes'], ['rectangle', 'yes', 'only if square'], ['rhombus', 'only if square', 'yes']], { gap: .9 })),
    S('A kite and a trapezium are quadrilaterals too, but they are not parallelograms.', X.shapes(['kite', 'trapezium'], { gap: .9 }))]);

  T('g8-circum', () => [
    S('Pi is the circumference divided by the diameter, about three point one four. This is the same for every circle.', st(X.circle(['diameter']), lab('circumference ÷ diameter ≈ 3.14', 1.5))),
    S('Unroll the circumference. It is a bit more than three diameters long, which is why pi is about three point one four.', X.svg(420, 110, [0, 1, 2].map(k => `<rect class="xgrowx" style="--i:${k * .9}" x="${20 + k * 110}" y="30" width="106" height="30" rx="6" fill="${[c.P, c.K, c.B][k]}"/>`).join('') + `<rect class="xgrowx" style="--i:2.8" x="350" y="30" width="15" height="30" rx="4" fill="${c.Y}"/>` + X.txt(190, 90, 'd  ·  d  ·  d  ·  0.14 d', { s: 15, f: c.Y, i: 3 }), 440)),
    S('So the circumference is pi times the diameter. A circle with a diameter of ten centimetres has a circumference of about thirty-one point four centimetres.', ls('C = π × d', 'C = 3.14 × 10 = 31.4 cm')),
    S('The diameter is twice the radius, so C equals two pi r too.', eq(['C', '=', 'π d', '=', '2π r'], 0))]);

  T('g8-miles', () => [
    S('A mile is longer than a kilometre. Five miles is about eight kilometres.', X.nl(0, 8, { step: 1, every: 1, marks: [[8, c.Y, '8 km']] }) + lab('5 miles ≈ 8 km', 1.5)),
    S('To change miles into kilometres, multiply by eight and divide by five. Ten miles is sixteen kilometres.', X.cards(['10 miles', '16 km'], { sep: '× 8 ÷ 5 ➜', gap: 1.2 })),
    S('To change kilometres into miles, do the opposite. Multiply by five and divide by eight. Forty kilometres is twenty-five miles.', X.cards(['40 km', '25 miles'], { sep: '× 5 ÷ 8 ➜', gap: 1.2 })),
    S('The same journey has fewer miles than kilometres, so check that your answer goes in the right direction.', col(['Miles', 'Kilometres'], [[5, 8], [10, 16], [25, 40], [50, 80]], { gap: .9 }))]);

  T('g8-euler', () => [
    S('Count the corners, the faces and the edges of a cube. A cube has eight vertices, six faces and twelve edges.', X.cuboid(2, 2, 2, { hi: 'vertex' }) + col(['V', 'F', 'E'], [[8, 6, 12]], { gap: 1.2 })),
    S('Now add the vertices and the faces, and take away the edges. Eight plus six minus twelve is two.', eq(['8 + 6 − 12', '=', '2'], 0)),
    S('It works for every solid with flat faces. Euler’s formula says vertices plus faces minus edges is always two.', col(['Solid', 'V', 'F', 'E', 'V + F − E'], [['cube', 8, 6, 12, 2], ['triangular prism', 6, 5, 9, 2], ['square pyramid', 5, 5, 8, 2], ['tetrahedron', 4, 4, 6, 2]], { gap: .8 })),
    S('You can use it to find a missing number. A solid with six vertices and eight faces has edges equal to six plus eight minus two, which is twelve.', eq(['E', '=', '6 + 8 − 2', '=', '12'], 0))]);

  T('g8-saprism', () => [
    S('To find the surface area of a prism, find the area of every face and add them. A sketch of the net shows every face once.', X.net([[1, 0, 'A', c.G], [0, 1, 'B', c.P], [1, 1, 'C', c.P], [2, 1, 'D', c.P], [1, 2, 'E', c.G]])),
    S('This triangular prism has two triangles and three rectangles. The triangles have a base of six and a height of four. Each is six times four, divided by two, which is twelve.', eq(['6 × 4 ÷ 2', '=', '12 cm² each'], 0)),
    S('The three rectangles are each ten long. Their widths are six, five and five, so their areas are sixty, fifty and fifty.', col(['Face', 'Area'], [['two triangles', '2 × 12 = 24'], ['rectangle 6 × 10', 60], ['rectangle 5 × 10', 50], ['rectangle 5 × 10', 50]], { gap: .9 })),
    S('Add everything: twenty-four plus sixty plus fifty plus fifty. The surface area is a hundred and eighty-four square centimetres.', eq(['24 + 60 + 50 + 50', '=', '184 cm²'], 0))]);

  T('g8-angext', () => {
    const base = `${X.poly([[40, 140], [200, 140], [120, 30]], { i: 0, fill: c.P + '44' })}${X.line(200, 140, 290, 140, { c: '#fff', w: 4, i: .8 })}<path class="arc" style="--i:1.4" d="M222 140 A22 22 0 0 0 214 122" fill="none" stroke="${c.K}" stroke-width="5"/>`;
    return [
      S('Extend one side of a triangle to make an exterior angle. The exterior angle is outside the triangle.', X.svg(330, 170, base + X.txt(258, 126, 'exterior', { s: 13, f: c.K, i: 1.8 }), 360)),
      S('The outside angle and the inside angle next to it make a hundred and eighty degrees, because they sit on a straight line.', X.svg(330, 170, base + X.txt(168, 130, 'inside', { s: 13, f: c.Y, i: 1.2 }) + X.txt(258, 126, 'exterior', { s: 13, f: c.K, i: 1.8 }), 360) + eq(['inside + exterior', '=', '180°'], 2.5)),
      S('The three inside angles also make a hundred and eighty. So the exterior angle must equal the other two inside angles added together.', eq(['exterior', '=', 'a + b'], 0)),
      S('Example: the two opposite angles are fifty and sixty degrees. The exterior angle is a hundred and ten degrees.', ls('50° + 60°', '= 110°'))];
  });

  T('g8-construct', () => {
    const pb = `${X.line(60, 120, 260, 120, { c: '#fff', w: 4, i: 0 })}${X.dot(60, 120, { r: 5, fill: c.Y, i: 0 })}${X.dot(260, 120, { r: 5, fill: c.Y, i: 0 })}`;
    const arcs = `<path class="arc" style="--i:.8" d="M160 40 A110 110 0 0 1 160 200" fill="none" stroke="${c.P}" stroke-width="3"/><path class="arc" style="--i:1.6" d="M160 40 A110 110 0 0 0 160 200" fill="none" stroke="${c.K}" stroke-width="3"/>`;
    return [
      S('A perpendicular bisector cuts a line in half at ninety degrees. Start with a line segment, and set your compasses to more than half its length.', X.svg(320, 240, pb, 340)),
      S('Draw an arc from each end. Keep the compass setting the same each time. The arcs cross above and below the line.', X.svg(320, 240, pb + arcs, 340)),
      S('Join the two crossing points. This line cuts the segment in half, at ninety degrees.', X.svg(320, 240, pb + arcs + X.line(160, 40, 160, 200, { c: c.Y, w: 4, i: 2.4 }), 340)),
      S('It works because the compass arcs keep the distance equal. Every point on the bisector is exactly as far from one end as from the other. An angle bisector is built the same way: it cuts an angle into two equal halves.', X.svg(320, 180, X.line(60, 150, 280, 150, { w: 4, i: 0 }) + X.line(60, 150, 84, 12, { w: 4, i: .5 }) + `<path class="arc" style="--i:1.2" d="M100 150 A40 40 0 0 0 108 116" fill="none" stroke="${c.K}" stroke-width="4"/>` + X.line(60, 150, 175, 54, { c: c.Y, w: 4, dash: '8 6', i: 2 }) + X.txt(205, 60, 'bisector', { s: 15, f: c.Y, i: 2.5 }) + X.txt(120, 138, '40° | 40°', { s: 12, f: c.K, i: 2.6 }), 340))];
  });

  T('g8-midvec', () => [
    S('The midpoint is halfway between two points. Take A at two, two, and B at eight, six.', GR(9, 7, 34, [{ dot: [2, 2], lab: 'A', c: c.K }, { dot: [8, 6], lab: 'B', c: c.B }, { line: [2, 2, 8, 6], c: c.Y, dash: '8 6', i: 1.2 }])),
    S('Average the x values and average the y values. Two plus eight, divided by two, is five. Two plus six, divided by two, is four.', ls('x: (2 + 8) ÷ 2 = 5', 'y: (2 + 6) ÷ 2 = 4')),
    S('The midpoint is at five, four.', GR(9, 7, 34, [{ dot: [2, 2], lab: 'A', c: c.K }, { dot: [8, 6], lab: 'B', c: c.B }, { line: [2, 2, 8, 6], c: c.Y, dash: '8 6', i: 0 }, { dot: [5, 4], lab: 'M (5, 4)', c: c.G, i: .6 }])),
    S('A vector says how far to move. This vector moves six to the right and four up. It is written as a column: six over four.', GR(9, 7, 34, [{ arrow: [2, 2, 8, 6], c: c.Y }, { txt: [5, 1.4, '+6 across', c.Y], i: 1 }, { txt: [8.4, 3.6, '+4 up', c.Y], i: 1.3 }]))]);

  T('g8-enlarge', () => {
    const t1 = [[1, 1], [2, 1], [1, 3]], t2 = t1.map(p => [p[0] * 2, p[1] * 2]);
    return [
      S('An enlargement has a centre and a scale factor. Here is a triangle, and the centre of enlargement is the origin.', GR(6, 7, 34, [{ poly: t1, c: c.P }, { dot: [0, 0], c: c.Y, lab: 'centre', i: .6 }])),
      S('Measure from the centre to each corner. Multiply each distance by the scale factor. With scale factor two, each corner moves twice as far along its line from the centre.', GR(6, 7, 34, [{ poly: t1, c: c.P }, { line: [0, 0, 2, 6], c: c.Y, dash: '6 5', i: .6 }, { line: [0, 0, 4, 2], c: c.Y, dash: '6 5', i: .9 }, { line: [0, 0, 2, 2], c: c.Y, dash: '6 5', i: 1.2 }, { dot: [0, 0], c: c.Y, i: 0 }])),
      S('Join up the new corners. The new triangle is twice as wide and twice as tall.', GR(6, 7, 34, [{ poly: t1, c: c.P }, { poly: t2, c: c.K, i: .6 }, { dot: [0, 0], c: c.Y, i: 0 }])),
      S('Every length doubles, and the angles stay the same. The shape is similar, but not congruent.', col(['', 'Original', 'Enlarged ×2'], [['base', 1, 2], ['height', 2, 4], ['angles', 'same', 'same']], { gap: .9 }))];
  });

  T('g8-stemleaf', () => [
    S('A stem-and-leaf diagram keeps every value. The stem holds the tens, and the leaves hold the ones. Here are some test scores: twenty-three, twenty-five, thirty-one, thirty-four, thirty-four, forty-two.', X.chips(['23', '25', '31', '34', '34', '42'], { gap: .5 })),
    S('Write the tens down the left as the stem. Put each ones digit next to its stem, in order.', col(['Stem', 'Leaves'], [[2, '3 5'], [3, '1 4 4'], [4, '2']], { gap: 1.2 })),
    S('Always add a key, so that readers know what the numbers mean. Here, two stem three means twenty-three.', X.chips(['Key: 2 | 3 means 23'], { col: c.Y })),
    S('Turn it on its side and it looks like a bar chart, but it keeps every original value. The longest row is the most common group, which is the thirties.', col(['Stem', 'Leaves', 'Count'], [[2, '3 5', 2], [3, '1 4 4', 3], [4, '2', 1]], { gap: .9, hi: 1 }))]);

  T('g8-compare', () => [
    S('To compare two sets of data, use an average and the range. Two teams scored these points: Team A had six, seven, seven, eight and eight. Team B had two, five, seven, nine and twelve.', col(['Team', 'Scores'], [['A', '6  7  7  8  8'], ['B', '2  5  7  9  12']], { gap: 1 })),
    S('Both teams have a mean of seven. The average tells us about the typical value, and here it is the same.', col(['Team', 'Mean'], [['A', 7.2], ['B', 7]], { gap: 1 })),
    S('The range tells us about the spread. Team A has a range of two. Team B has a range of ten.', col(['Team', 'Range'], [['A', '8 − 6 = 2'], ['B', '12 − 2 = 10']], { gap: 1 })),
    S('A small range means results are close together, so Team A is more consistent. Team B is more spread out.', X.chips(['smaller range = more consistent', 'higher mean = higher typical value'], { gap: 1 }))]);

  T('g8-compevent', () => [
    S('Something either happens or it does not. So the probability of not A is one minus the probability of A.', eq(['P(not A)', '=', '1 − P(A)'], 0)),
    S('If the chance of rain is zero point three, the chance of no rain is nought point seven.', X.model([['rain 0.3', 3, c.B], ['no rain 0.7', 7, c.Y]], 'total 1')),
    S('For two dice, list all the pairs in a table. There are six times six, which is thirty-six equally likely pairs.', col(['', 1, 2, 3, 4, 5, 6], [[1, 2, 3, 4, 5, 6, 7], [2, 3, 4, 5, 6, 7, 8], [3, 4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8, 9, 10], [5, 6, 7, 8, 9, 10, 11], [6, 7, 8, 9, 10, 11, 12]], { gap: .25 })),
    S('A total of seven appears six times, so the probability is six out of thirty-six, which is one sixth. The probability of not seven is five sixths.', ls('P(7) = 6/36 = 1/6', 'P(not 7) = 1 − 1/6 = 5/6'))]);
})();
