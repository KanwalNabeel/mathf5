/* Drawn scenes for the "See it" chapter: Grades 4, 5 and 6 topics that did not have one yet. */
(() => {
  const X = M.X, V = M.V, S = X.S, c = X.c;
  const T = (id, fn) => { const R = M.rich[id] = M.rich[id] || {}; if (!R.scene) R.scene = fn; };
  const eq = (parts, i = 0) => V.eq(parts, i);
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const lab = (t, i = 0) => X.cap(t, i);
  const st = (...h) => X.stack(...h);
  const em = (e, i = 0) => X.big(e, i);
  const col = (h, t, o) => X.table(h, t, o);
  const rg = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const svgPath = (d, o = {}) => `<path class="edge" pathLength="1" style="--i:${o.i || 0}" d="${d}" fill="none" stroke="${o.c || c.Y}" stroke-width="${o.w || 5}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ---------------- GRADE 4 ---------------- */
  T('g4-parity', () => [
    S('An odd number is some pairs with one left over. Seven is three pairs and one extra. Five is two pairs and one extra.', X.row(st(X.mix([['⭐', 6], ['🌟', 1]], { gap: .3 }), lab('7 = 3 pairs + 1', 2.5)), st(X.mix([['🔷', 4], ['🔶', 1]], { gap: .3, from: 3 }), lab('5 = 2 pairs + 1', 5)))),
    S('Add two odd numbers and the two left-overs join to make one more pair. So odd plus odd is even. Seven plus five is twelve.', st(X.mix([['⭐', 6], ['🌟', 1], ['🔷', 4], ['🔶', 1]], { gap: .25 }), eq(['7 + 5', '=', '12', 'even'], 3))),
    S('Add an even and an odd number and there is still one left over. So even plus odd is odd. Six plus three is nine.', eq(['6 + 3', '=', '9', 'odd'], 0)),
    S('Here are all three rules together.', col(['Adding', 'Answer'], [['even + even', 'even'], ['odd + odd', 'even'], ['even + odd', 'odd']], { gap: .9 }))]);

  T('g4-x10', () => [
    S('Each place is worth ten times the place to its right. Multiplying by ten moves every digit one place to the left. Three hundred and forty-five times ten is three thousand four hundred and fifty.', col(['Th', 'H', 'T', 'O'], [['', 3, 4, 5], [3, 4, 5, 0]], { gap: 1.2 })),
    S('Multiplying by a hundred moves the digits two places. Seven times a hundred is seven hundred.', col(['Th', 'H', 'T', 'O'], [['', '', '', 7], ['', 7, 0, 0]], { gap: 1.2 })),
    S('Dividing does the opposite. The digits move right. Four thousand five hundred divided by a hundred is forty-five.', col(['Th', 'H', 'T', 'O'], [[4, 5, 0, 0], ['', '', 4, 5]], { gap: 1.2 })),
    S('The zeros hold the empty places. They are not just added on, they show that the digits really moved.', X.cards([6, '×10', 60, '×10', 600], { gap: .8, sm: 1 }))]);

  T('g4-divis', () => [
    S('You can tell if a number divides by two, five or ten by looking at its last digit. Even last digits divide by two. Last digits of zero or five divide by five. A last digit of zero divides by ten.', col(['Divides by', 'Last digit'], [['2', '0 2 4 6 8'], ['5', '0 or 5'], ['10', '0']], { gap: 1 })),
    S('For twenty-five, fifty and a hundred, look at the last two digits. A hundred divides by all of them, so only the last two digits matter.', col(['Divides by', 'Last two digits'], [['25', '00 25 50 75'], ['50', '00 or 50'], ['100', '00']], { gap: 1 })),
    S('Test one hundred and seventy-five. The last two digits are seventy-five, so it divides by twenty-five. Seven times twenty-five is one hundred and seventy-five.', eq(['175 ÷ 25', '=', '7'], 0)),
    S('Test three hundred and forty. It ends in zero, so it divides by two, five and ten.', X.chips(['340 ÷ 2 ✓', '340 ÷ 5 ✓', '340 ÷ 10 ✓'], { gap: .9, col: c.G }))]);

  T('g4-square', () => [
    S('A square number is a number multiplied by itself. These are perfect squares of dots: one, four, nine and sixteen.', X.row(X.cells(['#'], { u: 26, mw: 70 }), X.cells(['##', '##'], { u: 26, mw: 90, from: 1 }), X.cells(['###', '###', '###'], { u: 26, mw: 110, from: 2 }), X.cells(['####', '####', '####', '####'], { u: 26, mw: 130, from: 3.5 }))),
    S('One times one is one. Two times two is four. Three times three is nine. Four times four is sixteen.', X.chips(['1 × 1 = 1', '2 × 2 = 4', '3 × 3 = 9', '4 × 4 = 16'], { gap: .8 })),
    S('To get to the next square, add the next odd number. One, plus three, plus five, plus seven.', X.cards([1, 4, 9, 16, 25], { sep: ['+3', '+5', '+7', '+9'], gap: .7, sm: 1 })),
    S('We write squares with a little two. Five squared is twenty-five.', eq(['5²', '=', '5 × 5', '=', '25'], 0))]);

  T('g4-equivfrac', () => [
    S('Cut every slice in half and you have twice as many slices, but the amount is the same. One half is equal to two quarters, and four eighths.', X.fbars([[1, 2], [2, 4], [4, 8]], { gap: 1.2 })),
    S('To make an equivalent fraction, multiply the top and the bottom by the same number. One half times two on both is two quarters.', X.cards(['1/2', '2/4'], { sep: '×2 top and bottom ➜', gap: 1.2 })),
    S('To compare two thirds and three quarters, change both to twelfths. Two thirds is eight twelfths, and three quarters is nine twelfths.', X.fbars([[8, 12], [9, 12]], { names: ['2/3', '3/4'], gap: 1.5 })),
    S('Nine twelfths is more than eight twelfths, so three quarters is bigger than two thirds.', eq(['3/4', '>', '2/3'], 0))]);

  T('g4-percent', () => [
    S('Per cent means out of every hundred. This hundred square has thirty-seven squares shaded, so thirty-seven per cent.', X.hundred({ hi: rg(1, 37), gap: .08, nums: false })),
    S('The whole square is one hundred per cent. Half of it is fifty per cent, and a quarter is twenty-five per cent.', X.row(X.hundred({ hi: rg(1, 50), gap: .03, nums: false, mw: 190 }), X.hundred({ hi: rg(1, 25), gap: .04, col: c.K, nums: false, mw: 190, from: 1.5 }))),
    S('Some percentages are worth remembering as fractions.', col(['Percentage', 'Fraction'], [['50%', '1/2'], ['25%', '1/4'], ['75%', '3/4'], ['10%', '1/10']], { gap: .9 })),
    S('A percentage is just a fraction with a denominator of a hundred. Thirty-seven per cent is thirty-seven hundredths.', eq(['37%', '=', '37/100'], 0))]);

  const prism = `${X.poly([[40, 70], [110, 70], [110, 160], [40, 160]], { i: 0, fill: c.P + '99' })}${X.poly([[110, 70], [180, 70], [180, 160], [110, 160]], { i: .5, fill: c.K + '99' })}${X.poly([[180, 70], [250, 70], [250, 160], [180, 160]], { i: 1, fill: c.B + '99' })}${X.poly([[110, 70], [180, 70], [145, 12]], { i: 1.6, fill: c.G + 'bb' })}${X.poly([[110, 160], [180, 160], [145, 218]], { i: 2.1, fill: c.O + 'bb' })}`;
  const pyramid = `${X.poly([[110, 110], [170, 110], [170, 170], [110, 170]], { i: 0, fill: c.P + '99' })}${X.poly([[110, 110], [170, 110], [140, 52]], { i: .6, fill: c.K + '99' })}${X.poly([[170, 110], [170, 170], [228, 140]], { i: 1.1, fill: c.B + '99' })}${X.poly([[170, 170], [110, 170], [140, 228]], { i: 1.6, fill: c.G + '99' })}${X.poly([[110, 170], [110, 110], [52, 140]], { i: 2.1, fill: c.O + '99' })}`;
  T('g4-nets', () => [
    S('A net is a solid shape folded out flat. Each face of the solid is one flat shape in the net. A cube has six square faces.', X.net([[1, 0, 1], [0, 1, 2], [1, 1, 3], [2, 1, 4], [3, 1, 5], [1, 2, 6]])),
    S('A triangular prism has two triangles and three rectangles. The three rectangles sit in a row, with a triangle on each end.', X.svg(290, 230, prism, 300)),
    S('A square-based pyramid has one square and four triangles. The triangles fold up from the edges of the square.', X.svg(280, 240, pyramid, 300)),
    S('To check a net, count the faces and name their shapes. They must match the solid, and fold up without overlapping.', X.chips(['cube: 6 squares', 'prism: 2 triangles + 3 rectangles', 'pyramid: 1 square + 4 triangles'], { gap: 1 }))]);

  T('g4-compass8', () => [
    S('Between north, east, south and west are four more directions: north-east, south-east, south-west and north-west.', X.compass(true)),
    S('North-east is halfway between north and east. Each step around the circle is an eighth of a turn, which is forty-five degrees.', X.compass(true, { hi: 'NE' }) + lab('45° each step', 2)),
    S('Go clockwise from north: north, north-east, east, south-east, south, south-west, west, north-west.', X.chips(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], { gap: .55 })),
    S('If you face north and turn an eighth of a turn clockwise, you face north-east. Turn another quarter and you face south-east.', X.cards(['N', 'NE', 'SE'], { sep: ['⅛ turn', '¼ turn'], gap: 1, sm: 1 }))]);

  const triGrid = (n, m, u, o = {}) => { let s = '', k = 0; for (let r = 0; r < m; r++) for (let q = 0; q < n * 2; q++) { const x = 10 + q * u / 2, y = 10 + r * u * .866, up = (q + r) % 2 === 0, p = up ? [[x, y + u * .866], [x + u, y + u * .866], [x + u / 2, y]] : [[x, y], [x + u, y], [x + u / 2, y + u * .866]]; s += X.poly(p, { i: (o.from || 0) + (k++) * .05, fill: (up ? c.P : c.K) + 'aa', c: '#fff', w: 2 }); } return X.svg(n * u + u / 2 + 20, m * u * .866 + 20, s, 340); };
  T('g4-tess', () => [
    S('Shapes tessellate when they fit together with no gaps and no overlaps. Squares tessellate. Four right angles meet at each point, and four times ninety is three hundred and sixty.', st(X.cells(['abab', 'baba', 'abab'], { u: 40, gap: .1 }), eq(['4 × 90°', '=', '360°'], 2.5))),
    S('Equilateral triangles tessellate too. Six sixty-degree angles meet at each point, and that makes three hundred and sixty.', st(triGrid(3, 3, 80), eq(['6 × 60°', '=', '360°'], 2))),
    S('Circles can not tessellate. However you place them, gaps are left between them.', X.svg(300, 180, [[70, 60], [150, 60], [230, 60], [110, 130], [190, 130]].map((p, k) => `<circle class="enter" style="--i:${k * .5}" cx="${p[0]}" cy="${p[1]}" r="40" fill="${[c.P, c.K, c.B, c.G, c.O][k]}66" stroke="#fff" stroke-width="3"/>`).join(''), 340)),
    S('Regular pentagons do not tessellate either. Three of them meet with a gap, because three times one hundred and eight is only three hundred and twenty-four.', eq(['3 × 108°', '=', '324°', '≠ 360°'], 0))]);

  T('g4-scales', () => [
    S('To read a scale, first work out what each small mark is worth. Here zero to one hundred is split into four equal parts.', X.scalebar(0, 100, { major: 100, sub: 4 })),
    S('A hundred divided by four is twenty-five, so each mark is worth twenty-five. The marks are twenty-five, fifty and seventy-five.', X.scalebar(0, 100, { major: 100, sub: 4, point: 75, label: '75' }) + eq(['100 ÷ 4', '=', '25'], 1)),
    S('Now read this jug. Each mark between zero and five hundred millilitres is a hundred. The water is at three hundred millilitres.', X.jug(500, 100, 300, { label: '300 ml' })),
    S('Count the marks from zero, and multiply by what each one is worth. Three marks of a hundred is three hundred.', X.cards(['3 marks', '× 100', '300 ml'], { gap: .9, sm: 1 }))]);

  T('g4-dotplot', () => [
    S('To collect data, start with a question. We asked: how many pets do you have? Then we write down each answer.', X.chips(['0', '1', '1', '2', '1', '0', '2', '3', '1', '2'], { gap: .4 })),
    S('Make a dot above the number line for each answer. Dots stack when answers are the same.', X.dotplot([[0, 2], [1, 4], [2, 3], [3, 1]], 0, 4)),
    S('The tallest stack is the most common answer. One pet is the most common, with four dots.', X.dotplot([[0, 2], [1, 4], [2, 3], [3, 1]], 0, 4, { from: 0 }) + lab('most common: 1 pet', 2)),
    S('Gaps and shape show the pattern. Most children have only a few pets, and nobody has four or more.', X.chips(['tallest stack = most common', 'gaps stand out'], { gap: 1 }))]);

  /* ---------------- GRADE 5 ---------------- */
  T('g5-x1000', () => [
    S('For decimals, the decimal point stays where it is, and the digits move. Multiplying by ten moves each digit one place left. Three point four five times ten is thirty-four point five.', X.cards(['3.45', '34.5'], { sep: '×10 ➜', gap: 1.2 })),
    S('Times a hundred moves two places, and times a thousand moves three. Three point four five times a hundred is three hundred and forty-five. Times a thousand is three thousand four hundred and fifty.', X.cards(['3.45', '345', '3450'], { sep: ['×100 ➜', '×10 ➜'], gap: 1.2, sm: 1 })),
    S('Dividing moves the digits the other way. Four point five divided by a hundred is nought point nought four five.', X.cards(['4.5', '0.045'], { sep: '÷100 ➜', gap: 1.2 })),
    S('Count the zeros in ten, a hundred or a thousand. That tells you how many places to move.', col(['Number', 'Zeros', 'Places'], [['10', 1, 1], ['100', 2, 2], ['1000', 3, 3]], { gap: .9 }))]);

  T('g5-rounddec', () => [
    S('To round to the nearest whole number, look at the tenths digit. Twelve point seven is between twelve and thirteen. The tenths digit is seven, so it is closer to thirteen.', X.nl(12, 13, { step: .1, every: 5, marks: [[12.7, c.Y]], range: [12.7, 13], from: 0 })),
    S('Twelve point three is closer to twelve. The tenths digit is three, so we round down.', X.nl(12, 13, { step: .1, every: 5, marks: [[12.3, c.Y]], range: [12, 12.3], from: 0 })),
    S('Twelve point five is exactly halfway. We always round halfway numbers up, to thirteen.', X.nl(12, 13, { step: .1, every: 5, marks: [[12.5, c.Y]], jumps: [[12.5, 13, 'round up']] })),
    S('Rule: look at the tenths digit. Five or more rounds up. Less than five stays the same.', col(['Tenths digit', 'What happens'], [['0 to 4', 'round down'], ['5 to 9', 'round up']], { gap: 1 }))]);

  T('g5-decadd', () => [
    S('To add decimals, line up the decimal points, so tenths sit under tenths and hundredths under hundredths. Add three point four five and twelve point six.', col(['T', 'O', '.', 't', 'h'], [['', 3, '.', 4, 5], [1, 2, '.', 6, '']], { gap: .8 })),
    S('Fill the empty place with a zero. It does not change the value, and it keeps the columns tidy.', col(['T', 'O', '.', 't', 'h'], [['', 3, '.', 4, 5], [1, 2, '.', 6, 0]], { gap: .8 })),
    S('Now add from the right. Five plus zero is five. Four plus six is ten, so write nought and carry one. Three plus two plus one is six. And one.', col(['T', 'O', '.', 't', 'h'], [['', 3, '.', 4, 5], [1, 2, '.', 6, 0], [1, 6, '.', 0, 5]], { gap: .6, hi: 2 })),
    S('The answer is sixteen point nought five. Subtracting works the same way, with the points lined up.', eq(['3.45 + 12.60', '=', '16.05'], 0))]);

  T('g5-unitfrac', () => [
    S('A unit fraction has one on top. Multiplying one quarter by three counts three of the same-sized pieces, which gives three quarters.', X.fbars([[1, 4], [3, 4]], { gap: 1.3 })),
    S('Dividing one quarter by two cuts each quarter into two smaller pieces. Each piece is one eighth.', X.fbars([[1, 4], [1, 8]], { gap: 1.3 })),
    S('Multiplying makes more pieces of the same size, so the top number grows. Dividing makes smaller pieces, so the bottom number grows.', X.chips(['×: top number grows', '÷: bottom number grows'], { gap: 1.2 })),
    S('Remember: one quarter times three is three quarters, and one quarter divided by two is one eighth.', ls('1/4 × 3 = 3/4', '1/4 ÷ 2 = 1/8'))]);

  T('g5-cmpfdp', () => [
    S('To compare fractions, decimals and percentages, change them all to the same form. Percentages are a handy common form. One quarter is twenty-five per cent, and nought point two five.', col(['Fraction', 'Decimal', 'Percentage'], [['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'], ['1/10', '0.1', '10%']], { gap: .9 })),
    S('Which is biggest: nought point six, three fifths, or sixty-five per cent? Change them all to percentages.', col(['Value', 'As a percentage'], [['0.6', '60%'], ['3/5', '60%'], ['65%', '65%']], { gap: 1 })),
    S('Sixty-five per cent is the biggest. Nought point six and three fifths are equal.', st(X.nl(0, 1, { step: .1, every: 1, marks: [[.6, c.P], [.65, c.K]] }), lab('0.6 and 3/5 are at 60%; the pink dot is 65%', 1.5))),
    S('Put them in order, smallest first: ten per cent, one quarter, nought point six, three quarters.', X.cards(['10%', '1/4', '0.6', '3/4'], { sep: '<', gap: .9, sm: 1 }))]);

  T('g5-divis48', () => [
    S('A hundred divides by four, so for four, only the last two digits matter. Three hundred and sixteen: the last two digits are sixteen, and sixteen divides by four.', eq(['316', '➜', '16 ÷ 4 = 4', '✓'], 0)),
    S('A thousand divides by eight, so for eight, check the last three digits. Two thousand one hundred and thirty-six: the last three digits are one thirty-six, and that divides by eight.', eq(['2136', '➜', '136 ÷ 8 = 17', '✓'], 0)),
    S('Now a number that fails. Four hundred and twenty-two ends in twenty-two, and twenty-two does not divide by four.', eq(['422', '➜', '22 ÷ 4 = 5.5', '✗'], 0)),
    S('Four: last two digits. Eight: last three digits.', col(['Test for', 'Look at'], [['4', 'last 2 digits'], ['8', 'last 3 digits']], { gap: 1 }))]);

  T('g5-ratio1', () => [
    S('A ratio compares one part with another part. Mix one jug of juice with three jugs of water. The ratio of juice to water is one to three.', st(X.mix([['🧃', 1], ['💧', 3]], { gap: .6 }), eq(['juice : water', '=', '1 : 3'], 3))),
    S('A proportion compares one part with the whole. There are four jugs altogether, and one is juice. So one out of four, or one quarter, is juice.', X.model([['juice', 1, c.Y], ['water', 3, c.B]], '4 jugs altogether')),
    S('Ratios can be scaled. Two jugs of juice with six of water makes the same mixture, with the same taste.', X.row(st(X.mix([['🧃', 1], ['💧', 3]], { gap: .2 }), lab('1 : 3')), X.big('=', 1), st(X.mix([['🧃', 2], ['💧', 6]], { gap: .2, from: 1.5 }), lab('2 : 6', 2.5)))),
    S('Same ratio, same proportion. One quarter is juice either way.', eq(['1/4', '=', '2/8'], 0))]);

  const L5 = ['aa...', 'aa...', 'aa...', 'bbbbb', 'bbbbb'];
  T('g5-compound', () => [
    S('A compound shape is made of simpler shapes. Split this L-shape into two rectangles. Find the area of each, then add.', X.cells(L5, { u: 40, gap: .1 })),
    S('The tall rectangle is two by three, which is six. The wide rectangle is five by two, which is ten.', ls('2 × 3 = 6', '5 × 2 = 10')),
    S('Six plus ten makes sixteen square units. Areas add up because the rectangles do not overlap.', st(eq(['6 + 10', '=', '16 square units'], 0))),
    S('Perimeter is the walk round the outside. Only the outer edges count, and the line between the rectangles is not part of it. This walk is the same as round a five by five square: twenty units.', st(X.cells(L5, { u: 36, gap: .03 }), eq(['5 + 5 + 5 + 5', '=', '20 units'], 1.5)))]);

  T('g5-cubenet', () => [
    S('A cube can be unfolded into six squares. This cross shape is one net of a cube.', X.net([[1, 0, ''], [0, 1, ''], [1, 1, ''], [2, 1, ''], [3, 1, ''], [1, 2, '']])),
    S('When it folds, squares that are two apart in a straight row end up opposite each other. The same colours are opposite faces.', X.net([[1, 0, '', c.K], [0, 1, '', c.B], [1, 1, '', c.G], [2, 1, '', c.B], [3, 1, '', c.G], [1, 2, '', c.K]], { gap: .5 })),
    S('Not every pattern of six squares folds into a cube. These squares would overlap when folded.', X.net([[0, 0, ''], [1, 0, ''], [2, 0, ''], [0, 1, ''], [1, 1, ''], [2, 1, '']], { gap: .3 })),
    S('There are eleven different nets of a cube. To check one, imagine folding it, or look for pairs two apart in a row.', X.chips(['11 different nets', '6 squares', 'no overlaps'], { gap: 1 }))]);

  T('g5-angtypes', () => [
    S('Angles come in types. An acute angle is smaller than a right angle. A right angle is exactly ninety degrees. An obtuse angle is bigger than ninety degrees, but smaller than a straight line.', X.row(X.angle(35, { name: 'acute' }), X.angle(90, { name: 'right', from: 2.2 }), X.angle(130, { name: 'obtuse', from: 4.4 }))),
    S('A straight angle is one hundred and eighty degrees, a straight line. A reflex angle is bigger than a straight line, and less than a full turn.', X.row(X.angle(180, { name: 'straight' }), X.angle(250, { name: 'reflex', from: 2.4 }))),
    S('The types are ranges between two landmarks: a quarter turn of ninety degrees, and a half turn of one hundred and eighty degrees.', col(['Type', 'Size'], [['acute', 'less than 90°'], ['right', '90°'], ['obtuse', '90° to 180°'], ['straight', '180°'], ['reflex', 'more than 180°']], { gap: .8 })),
    S('Look at an angle of one hundred and twenty degrees. It is bigger than ninety, and smaller than one eighty, so it is obtuse.', X.angle(120, { name: 'obtuse', mw: 240 }))]);

  T('g5-zones', () => [
    S('The Earth turns, so the sun rises at different times around the world. Clocks are set to match local daylight, so different places have different times.', X.row(st(X.clock(12, 0, { mw: 170 }), lab('London 12:00')), X.big('🌍', 1), st(X.clock(7, 0, { mw: 170, from: 1.5 }), lab('New York 7:00', 2)))),
    S('New York is five hours behind London. When it is twelve noon in London, it is seven in the morning in New York. If a place is behind, subtract.', eq(['12:00 − 5 h', '=', '07:00'], 0)),
    S('Dubai is four hours ahead of London. If a place is ahead, add. When it is noon in London, it is four in the afternoon in Dubai.', eq(['12:00 + 4 h', '=', '16:00'], 0)),
    S('Ahead means add, and behind means subtract. Always check which way the time change goes.', X.chips(['ahead: add hours', 'behind: subtract hours'], { gap: 1.2 }))]);

  T('g5-chance', () => [
    S('This fair spinner has five equal sections: three are red, one is blue, and one is green. Count the sections of each colour.', X.spinner([c.K, c.K, c.K, c.B, c.G])),
    S('Red has three sections, and blue has one. More ways to happen means more likely, so red is more likely than blue.', st(X.spinner([c.K, c.K, c.K, c.B, c.G], { mw: 160 }), lab('red: 3 out of 5  ·  blue: 1 out of 5', 1))),
    S('Blue and green each have one section, so they are equally likely.', X.chips(['blue: 1 out of 5', 'green: 1 out of 5', 'equally likely'], { gap: .9 })),
    S('Over many spins, the colour with more sections is picked more often. Fewer spins can look different, but many spins show the pattern.', X.tally([['Red', 6], ['Blue', 2], ['Green', 2]], { totals: true }))]);

  /* ---------------- GRADE 6 ---------------- */
  T('g6-x1000', () => [
    S('Multiplying by ten, a hundred or a thousand moves the digits left. Four hundred and fifty-two times a thousand is four hundred and fifty-two thousand.', X.cards(['452', '452 000'], { sep: '×1000 ➜', gap: 1.2 })),
    S('With decimals it is the same. The decimal point stays still, and the digits move. Nought point nought seven two times a thousand is seventy-two.', X.cards(['0.072', '72'], { sep: '×1000 ➜', gap: 1.2 })),
    S('Dividing moves the digits right. Four thousand five hundred divided by a thousand is four point five.', X.cards(['4500', '4.5'], { sep: '÷1000 ➜', gap: 1.2 })),
    S('Each zero in the power of ten is one place. A thousand has three zeros, so three places.', X.chips(['10: 1 place', '100: 2 places', '1000: 3 places'], { gap: .9 }))]);

  T('g6-divis', () => [
    S('A number divides by three if the sum of its digits does. Take four hundred and fifty-six. Four plus five plus six is fifteen, and fifteen divides by three.', eq(['4 + 5 + 6', '=', '15', '➜', '÷ 3 ✓'], 0)),
    S('For nine, the digit sum must divide by nine. Seven hundred and thirty-eight: seven plus three plus eight is eighteen, and eighteen divides by nine.', eq(['7 + 3 + 8', '=', '18', '➜', '÷ 9 ✓'], 0)),
    S('For six, the number must divide by two and by three. One hundred and thirty-two is even, and one plus three plus two is six. So it divides by six.', X.chips(['132 is even ✓', '1 + 3 + 2 = 6 ✓', '÷ 6 ✓'], { gap: 1, col: c.G })),
    S('Digit sum tests work because ten, a hundred and a thousand are each one more than a multiple of nine.', col(['Test for', 'Check'], [['3', 'digit sum divides by 3'], ['9', 'digit sum divides by 9'], ['6', 'even and divides by 3']], { gap: 1 }))]);

  T('g6-simplest', () => [
    S('Six eighths can be grouped into bigger pieces. Join the pieces in pairs, and you get three quarters. The amount has not changed.', X.fbars([[6, 8], [3, 4]], { gap: 1.5 })),
    S('To simplify, divide the top and bottom by their highest common factor. For twelve eighteenths, the highest common factor is six.', X.cards(['12/18', '2/3'], { sep: '÷6 top and bottom ➜', gap: 1.2 })),
    S('You can also do it in steps. Twelve eighteenths, divide by two to get six ninths, then divide by three to get two thirds.', X.cards(['12/18', '6/9', '2/3'], { sep: ['÷2 ➜', '÷3 ➜'], gap: 1.1, sm: 1 })),
    S('A fraction is in simplest form when the top and bottom share no factor except one. Two thirds is simplest.', eq(['2/3', '✓ simplest form'], 0))]);

  T('g6-longmd', () => [
    S('To multiply twenty-four by thirty-six, break it into parts. Multiply each part of one number by each part of the other.', col(['×', '30', '6'], [['20', 600, 120], ['4', 120, 24]], { gap: 1.2 })),
    S('Add the four answers. Six hundred, plus one hundred and twenty, plus one hundred and twenty, plus twenty-four. The total is eight hundred and sixty-four.', ls('600 + 120 + 120 + 24', '= 864')),
    S('Long division asks how many groups of the divisor fit. Take seven hundred and fifty-six divided by twelve. Twelve times sixty is seven hundred and twenty.', eq(['12 × 60', '=', '720'], 0)),
    S('Seven fifty-six take away seven twenty leaves thirty-six, and twelve times three is thirty-six. So sixty plus three, which is sixty-three.', ls('756 − 720 = 36', '36 ÷ 12 = 3', '756 ÷ 12 = 63'))]);

  T('g6-quads', () => [
    S('A quadrilateral has four sides. We sort them by equal sides, parallel sides, angles, symmetry and diagonals.', X.shapes(['square', 'rectangle', 'rhombus', 'parallelogram', 'kite', 'trapezium'], { gap: .7 })),
    S('A square has four equal sides, two pairs of parallel sides, and four right angles. A rectangle has opposite sides equal and four right angles.', col(['Shape', 'Equal sides', 'Parallel', 'Right ∠'], [['square', '4', '2 pairs', '4'], ['rectangle', '2 pairs', '2 pairs', '4'], ['rhombus', '4', '2 pairs', '0'], ['kite', '2 pairs', '0', '0'], ['trapezium', '—', '1 pair', '—']], { gap: .8 })),
    S('A square meets every rule for a rectangle and every rule for a rhombus. So a square is a special rectangle and a special rhombus.', X.chips(['square ⊂ rectangle', 'square ⊂ rhombus'], { gap: 1.2 })),
    S('Look at the diagonals. In a rectangle they are equal. In a rhombus they cross at right angles. In a square, both are true.', X.svg(300, 150, X.poly([[40, 20], [260, 20], [260, 130], [40, 130]], { i: 0, fill: c.B + '55' }) + X.line(40, 20, 260, 130, { c: c.Y, w: 4, i: 1 }) + X.line(260, 20, 40, 130, { c: c.K, w: 4, i: 1.6 })))]);

  T('g6-circle', () => [
    S('The radius goes from the centre to the edge of the circle. The diameter goes right across, through the centre.', X.circle(['centre', 'radius', 'diameter'])),
    S('A diameter is two radii in a straight line, so it is always twice the radius. If the radius is five centimetres, the diameter is ten.', eq(['d', '=', '2 × r', '=', '10 cm'], 0)),
    S('The circumference is the distance all the way round the circle.', X.circle(['circumference'])),
    S('A chord joins two points on the circle. An arc is part of the circumference. A diameter is the longest chord.', X.circle(['chord', 'arc', 'diameter']))]);

  T('g6-rtri', () => {
    const rect = `<g transform="translate(50,0)">${X.poly([[40, 40], [40, 140], [220, 140]], { i: 0, fill: c.P + 'aa' })}${X.poly([[40, 40], [220, 40], [220, 140]], { i: 1.5, fill: c.K + '88' })}${X.txt(130, 158, 'base', { s: 15, f: c.Y, i: 2.5 })}${X.txt(26, 94, 'h', { s: 17, f: c.Y, a: 'end', i: 2.5 })}</g>`;
    return [
      S('A right-angled triangle has one square corner. Here is one with a base and a height.', X.svg(330, 170, '<g transform="translate(50,0)">' + X.poly([[40, 40], [40, 140], [220, 140]], { i: 0, fill: c.P + 'aa' }) + X.txt(130, 158, 'base', { s: 15, f: c.Y, i: 1 }) + X.txt(26, 94, 'height', { s: 15, f: c.Y, a: 'end', i: 1 }) + '</g>', 360)),
      S('Make a copy, turn it, and fit it on the long side. The two triangles make a rectangle.', X.svg(330, 170, rect, 360)),
      S('The rectangle has area base times height. The triangle is half of it. So the area is base times height, divided by two.', eq(['A', '=', 'b × h ÷ 2'], 0)),
      S('Try base eight and height six. Eight times six is forty-eight, and half of that is twenty-four square units.', eq(['8 × 6 ÷ 2', '=', '24'], 0))];
  });

  T('g6-nets', () => [
    S('The surface area of a solid is the total area of all its faces. A net lays every face flat so we can see them. A cuboid has six faces.', X.cuboid(4, 3, 2, { hi: 'face', dims: ['4', '3', '2'] })),
    S('Opposite faces match, so there are three pairs. Top and bottom are four by three. Front and back are four by two. The two sides are three by two.', col(['Pair', 'Each face', 'Both faces'], [['top, bottom', '4 × 3 = 12', 24], ['front, back', '4 × 2 = 8', 16], ['two sides', '3 × 2 = 6', 12]], { gap: 1 })),
    S('Add the three pairs: twenty-four, plus sixteen, plus twelve. The surface area is fifty-two square centimetres.', eq(['24 + 16 + 12', '=', '52 cm²'], 0)),
    S('Always measure surface area in square units, because it is area.', X.chips(['cm²', 'm²'], { gap: 1 }))]);

  const rot = (n, k, i) => { const cx = 60, cy = 60, r = 42, a = k * 360 / n * Math.PI / 180, off = n === 4 ? Math.PI / 4 : 0, pts = Array.from({ length: n }, (_, j) => [cx + r * Math.sin(j * 2 * Math.PI / n + a + off), cy - r * Math.cos(j * 2 * Math.PI / n + a + off)]); return X.svg(120, 120, X.poly(pts, { i, fill: c.P + '88' }) + X.dot(pts[0][0], pts[0][1], { r: 8, i: i + .3, fill: c.Y }), 110); };
  T('g6-rotsym', () => [
    S('A shape has rotational symmetry if it looks the same after turning. Follow the yellow corner as we turn a square by quarter turns. It fits its outline four times in one full turn.', X.row(...[0, 1, 2, 3].map(k => rot(4, k, k * 1.1)))),
    S('An equilateral triangle matches after each third of a turn, so it fits three times. Its order of rotational symmetry is three.', X.row(...[0, 1, 2].map(k => rot(3, k, k * 1.1)))),
    S('The order is how many times a shape matches itself in one full turn. Every shape matches at least once, after the full turn.', col(['Shape', 'Order'], [['square', 4], ['equilateral triangle', 3], ['rectangle', 2], ['parallelogram', 2], ['kite', 1]], { gap: .8 })),
    S('A shape with order one has no rotational symmetry, because it only matches after the full turn.', eq(['order 1', '=', 'no rotational symmetry'], 0))]);

  const protractor = (deg, o = {}) => {
    const cx = 150, cy = 140, r = 120; let s = `<path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="rgba(255,255,255,.1)" stroke="currentColor" stroke-width="3"/>`;
    for (let a = 0; a <= 180; a += 10) { const rad = a * Math.PI / 180, x1 = cx + r * Math.cos(rad), y1 = cy - r * Math.sin(rad), x2 = cx + (r - (a % 30 ? 8 : 14)) * Math.cos(rad), y2 = cy - (r - (a % 30 ? 8 : 14)) * Math.sin(rad); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2"/>`; if (a % 30 === 0) s += `<text x="${cx + (r - 32) * Math.cos(rad)}" y="${cy - (r - 32) * Math.sin(rad) + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${a}</text>`; }
    const ra = deg * Math.PI / 180; s += X.line(cx - r - 10, cy, cx + r + 10, cy, { c: '#fff', w: 3, i: 0 }) + X.line(cx, cy, cx + (r + 10) * Math.cos(ra), cy - (r + 10) * Math.sin(ra), { c: c.K, w: 4, i: o.from || 1 }) + X.dot(cx, cy, { r: 5, fill: '#fff', i: 0 }) + X.txt(cx, cy + 30, deg + '°', { s: 22, f: c.Y, i: (o.from || 1) + 1 });
    return X.svg(300, 180, s, 380);
  };
  T('g6-measang', () => [
    S('A protractor measures angles. Put its centre on the corner of the angle, and line up the zero line with one arm.', protractor(0, { from: 99 }).replace(/<line class="edge"[^>]*stroke="#FF6B9A"[^>]*\/>/, '')),
    S('Read the number where the other arm crosses the scale. Start at the zero on your first arm, and follow that scale. This angle is fifty degrees.', protractor(50)),
    S('A protractor has two scales that run in opposite directions. Use the one that starts at zero on your arm.', protractor(130)),
    S('To draw an angle, mark the angle size, then join it to the corner. Always check that your answer looks sensible: this angle is bigger than a right angle, so it is obtuse.', X.angle(130, { name: 'obtuse, 130°', mw: 260 }))]);

  T('g6-dectime', () => [
    S('One point five hours means one hour and a half. A half of an hour is thirty minutes, so that is one hour thirty minutes.', eq(['1.5 h', '=', '1 h 30 min'], 0)),
    S('To change the decimal part into minutes, multiply it by sixty. Nought point two five hours times sixty is fifteen minutes.', eq(['0.25 × 60', '=', '15 min'], 0)),
    S('Two point seven five hours is two hours, and nought point seven five times sixty is forty-five minutes.', col(['Decimal', 'Hours and minutes'], [['2.75 h', '2 h 45 min'], ['3.5 h', '3 h 30 min'], ['0.5 h', '30 min'], ['1.25 h', '1 h 15 min']], { gap: .9 })),
    S('Going the other way, divide the minutes by sixty. Forty-five minutes is three quarters of an hour, nought point seven five.', eq(['45 ÷ 60', '=', '0.75 h'], 0))]);

  T('g6-exclusive', () => [
    S('Two events are mutually exclusive if they can not both happen at once. When you roll a dice, getting a five and getting a six are mutually exclusive.', X.chips(['roll a 5', 'roll a 6', 'can not both happen'], { gap: 1, col: c.K })),
    S('Rolling an even number and rolling more than three are not mutually exclusive. A four or a six can do both.', X.chips(['even: 2, 4, 6', 'more than 3: 4, 5, 6', 'both: 4 and 6'], { gap: 1 })),
    S('A few trials can jump about. If we roll a dice ten times, we might get a six three times. After hundreds of rolls, the proportions settle near one in six.', col(['Rolls', 'Sixes', 'Proportion'], [['10', 3, '0.30'], ['100', 19, '0.19'], ['1000', 168, '0.17']], { gap: 1 })),
    S('The more trials we do, the closer we get to the true chance, which is one sixth, about nought point one seven.', eq(['1/6', '≈', '0.17'], 0))]);

  T('g6-scatter', () => {
    const base = { xmin: 0, xmax: 10, ymin: 0, ymax: 10, gx: 2, gy: 2, w: 420, h: 300 };
    const pts = [[1, 1.5], [2, 2.5], [3, 2], [4, 4], [5, 4.5], [6, 6], [7, 6.5], [8, 8], [9, 8.5]].map(p => [p[0], p[1], c.K]);
    return [
      S('A scatter graph plots pairs of values. Each dot is one pair. Here, each dot shows one day: the temperature across, and the ice creams sold up.', X.plot({ ...base, pts, xl: 'temperature', yl: 'ice creams sold' })),
      S('Look at the pattern. The dots drift upwards. A hotter day goes with more ice creams sold. This is positive correlation.', X.plot({ ...base, pts, segs: [[0.5, 1, 9.5, 9, c.Y, 1]], xl: 'temperature', yl: 'ice creams sold' })),
      S('If the dots drift downwards, bigger values of one go with smaller values of the other. That is negative correlation.', X.plot({ ...base, pts: pts.map(p => [p[0], 10 - p[1], c.B]), segs: [[0.5, 9, 9.5, 1, c.Y, 1]], xl: 'temperature', yl: 'hot drinks sold' })),
      S('If the dots are scattered with no pattern, there is no correlation. The two things are not linked.', X.plot({ ...base, pts: [[1, 5], [2, 8], [3, 2], [4, 6], [5, 9], [6, 3], [7, 7], [8, 1], [9, 5]].map(p => [p[0], p[1], c.G]), xl: 'shoe size', yl: 'test score' }))];
  });
})();
