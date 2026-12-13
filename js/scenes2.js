/* Drawn scenes for the "See it" chapter: Grade 2 topics that did not have one yet. */
(() => {
  const X = M.X, V = M.V, S = X.S, c = X.c;
  const T = (id, fn) => { const R = M.rich[id] = M.rich[id] || {}; if (!R.scene) R.scene = fn; };
  const em = (e, i = 0) => X.big(e, i);
  const eq = (parts, i = 0) => V.eq(parts, i);
  const lab = (t, i = 0) => X.cap(t, i);
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));

  T('g2-count', () => [
    S('Numbers to one hundred follow a pattern. The first row of tens goes one to ten, and the next row carries on from eleven to twenty.', X.hundred({ sets: [[[...Array(10)].map((_, i) => i + 1), c.P], [[...Array(10)].map((_, i) => i + 11), c.K]], gap: .15 })),
    S('To compare two numbers, look at the tens first. Sixty-three has six tens. Fifty-eight has only five tens.', X.row(X.stack(X.blocks(0, 6, 3), lab('63', 4)), X.stack(X.blocks(0, 5, 8, { from: 2 }), lab('58', 6)))),
    S('Six tens is more than five tens, so sixty-three is bigger than fifty-eight. On the number line, bigger numbers are further to the right.', X.stack(eq(['63', '>', '58'], 0), X.nl(50, 70, { every: 2, marks: [[58, c.K], [63, c.Y]], from: 1.5 }))),
    S('Now put these in order, from smallest to biggest: fifty-eight, sixty-three, seventy-one, eighty-six.', X.cards([58, 63, 71, 86], { sep: '<', gap: .9 }))]);

  T('g2-sub', () => [
    S('Let’s take away twenty-three from sixty-four. First, show sixty-four with blocks: six tens and four ones.', X.stack(X.blocks(0, 6, 4), lab('64 = 6 tens and 4 ones', 3))),
    S('Take away the tens first. Twenty is two tens, so sixty-four take away twenty leaves forty-four. Then take away the three ones to reach forty-one.', X.nl(38, 66, { every: 2, jumps: [[64, 44, '−20'], [44, 41, '−3']], marks: [[64, c.Y], [41, c.K]] })),
    S('We can check by adding. Forty-one plus twenty-three should give us sixty-four back.', eq(['41', '+', '23', '=', '64'], 0)),
    S('What if there are not enough ones? Fifty-two take away seven. Break one ten into ten ones. Twelve take away seven is five, and four tens are left. The answer is forty-five.', eq(['52 − 7', '=', '45'], 0) + lab('swap a ten for ten ones', 1.5))]);

  T('g2-mental', () => [
    S('Doubles are quick facts to remember. Six and six is twelve. Double six is twelve.', X.stack(X.row(X.mix([['🟣', 6]], { gap: .25 }), X.mix([['🟡', 6]], { from: 1.8, gap: .25 })), eq(['6 + 6', '=', '12'], 3.5))),
    S('A near double is one more than a double. Six plus seven is double six, plus one. Twelve and one more is thirteen.', eq(['6 + 7', '=', '6 + 6 + 1', '=', '13'], 0)),
    S('Making ten is another strategy. To add eight and five, fill the ten frame first. Eight needs two more to make ten, and then three are left over.', X.stack(V.frame(8, 10), eq(['8 + 2 + 3', '=', '10 + 3', '=', '13'], 3))),
    S('To make one hundred from seventy, jump on thirty. So seventy and thirty make a hundred.', X.nl(0, 100, { step: 10, every: 1, jumps: [[70, 100, '+30']], marks: [[70, c.Y], [100, c.K]], fs: 12 }))]);

  T('g2-bonds', () => [
    S('We have twenty sweets and thirteen get eaten. How many are left? Cross out thirteen sweets and count the rest.', X.stack(V.items(20, '🍬', { gone: 13, gap: .25 }), lab('20 − 13 = 7', 6))),
    S('Bonds to twenty follow bonds to ten. Six plus four makes ten, so sixteen plus four makes twenty.', eq(['6 + 4 = 10', '➜', '16 + 4 = 20'], 0)),
    S('Here are some pairs that make twenty. As one number goes down, the other goes up.', X.table(['One part', 'Other part', 'Total'], [[19, 1, 20], [18, 2, 20], [17, 3, 20], [16, 4, 20], [15, 5, 20]], { gap: .6 })),
    S('Check any bond by adding both parts. Thirteen plus seven must make twenty.', X.stack(X.model([['13', 13], ['7', 7]], '20'), eq(['13 + 7', '=', '20'], 2.5)))]);

  T('g2-double', () => [
    S('To double means two lots of the same number. Double four is four plus four, which is eight.', X.stack(X.row(X.mix([['🔵', 4]], { gap: .3 }), X.mix([['🔴', 4]], { from: 1.6, gap: .3 })), eq(['2 × 4', '=', '8'], 3.2))),
    S('To double a bigger number, split it. Double twenty-four: double the twenty to get forty, double the four to get eight, then add them for forty-eight.', X.stack(eq(['20 × 2 = 40'], 0), eq(['4 × 2 = 8'], 1.5), eq(['40 + 8 = 48'], 3))),
    S('Halving is the opposite. To halve thirty-six, halve the thirty to get fifteen, halve the six to get three, then add: eighteen.', X.stack(eq(['30 ÷ 2 = 15'], 0), eq(['6 ÷ 2 = 3'], 1.5), eq(['15 + 3 = 18'], 3))),
    S('Doubling and halving undo each other. Double sixteen is thirty-two, so half of thirty-two is sixteen.', X.cards([16, 'double ➜', 32, '➜ half', 16], { gap: .8, sm: 1 }))]);

  T('g2-share', () => [
    S('Twelve cookies are shared fairly between three children. Deal them out one at a time.', X.row(...[0, 1, 2].map(k => X.stack(em(['👧', '👦', '🧒'][k]), X.mix([['🍪', 4]], { from: .5 + k * .3, gap: 1 }))))),
    S('Each child gets four. Twelve shared between three is four each. We write that as twelve divided by three equals four.', eq(['12', '÷', '3', '=', '4'], 0)),
    S('Grouping asks a different question. How many bags of four can we fill from twelve cookies?', X.row(...[0, 1, 2].map(k => X.stack(em('👜', k * 1.4), X.mix([['🍪', 4]], { from: k * 1.4 + .3, gap: .3 })))).concat(lab('3 bags', 5))),
    S('Both questions use the same sum: twelve divided by three is four, and twelve divided by four is three.', ls('12 ÷ 3 = 4', '12 ÷ 4 = 3'))]);

  T('g2-evenodd', () => [
    S('Even numbers can be split into two equal groups. Forty-six is four tens and six ones. Every ten pairs up, and so do six ones.', X.stack(X.blocks(0, 4, 6), lab('46 = even', 3))),
    S('Odd numbers always have one left over. Thirty-seven has seven ones, which make three pairs and one left.', X.stack(X.blocks(0, 3, 7), lab('37 = odd', 3))),
    S('Only the ones digit matters. If it is 0, 2, 4, 6 or 8, the number is even. If it is 1, 3, 5, 7 or 9, it is odd.', X.table(['Number', 'Last digit', 'Even or odd?'], [[12, 2, 'even'], [25, 5, 'odd'], [48, 8, 'even'], [73, 3, 'odd'], [90, 0, 'even']], { gap: .7 })),
    S('Add two even numbers and you always get an even number. Four plus six is ten.', eq(['4 + 6 = 10', '✓ even'], 0))]);

  T('g2-seq', () => [
    S('A number sequence follows a rule. Here we add two each time: two, four, six, eight, ten.', X.cards([2, 4, 6, 8, 10], { sep: '+2', gap: .8, sm: 1 })),
    S('To find the rule, look at how the numbers change. Five, ten, fifteen, twenty: each step adds five.', X.cards([5, 10, 15, 20], { sep: '+5', gap: .8 })),
    S('A sequence can go down, too. Thirty, twenty-five, twenty, fifteen: each step takes away five.', X.cards([30, 25, 20, 15], { sep: '−5', gap: .8 })),
    S('Use the rule to find a missing number. Four, eight, what, sixteen? The rule is add four, so the missing number is twelve.', X.cards([4, 8, '12', 16], { sep: '+4', gap: .9, hi: 2 }))]);

  T('g2-wp1', () => [
    S('Sam has thirty-five stickers. His friend gives him twenty-four more. How many has he now? This is an adding story.', X.model([['35', 35], ['24', 24]], '?', { from: 0 })),
    S('Add the tens, then the ones. Thirty plus twenty is fifty. Five plus four is nine. So Sam has fifty-nine stickers.', X.stack(eq(['35 + 24', '=', '59'], 0), lab('59 stickers', 2.4))),
    S('Now a taking-away story. There are fifty buns, and twenty-seven are sold. How many are left? Start with the whole and take a part away.', X.model([['27 sold', 27, c.K], ['? left', 23, c.G]], '50')),
    S('Fifty take away twenty-seven is twenty-three. Check: twenty-three plus twenty-seven makes fifty.', eq(['50 − 27', '=', '23'], 0) + lab('check: 23 + 27 = 50', 1.5))]);

  T('g2-money', () => [
    S('We have five pence, ten pence, twenty pence and fifty pence coins. Bigger numbers mean bigger values, not bigger coins.', X.coins([['5p'], ['10p'], ['20p'], ['50p']], { gap: .9 })),
    S('To find a total, start with the biggest coin. Twenty pence, plus ten pence, plus five pence makes thirty-five pence.', X.stack(X.coins([['20p'], ['10p'], ['5p']], { gap: 1.1 }), eq(['20 + 10 + 5', '=', '35p'], 3.5))),
    S('Change is what you get back. A toy costs thirty-five pence and you pay with fifty pence. Count on from thirty-five up to fifty.', X.nl(35, 50, { every: 5, jumps: [[35, 40, '+5'], [40, 50, '+10']], marks: [[35, c.Y], [50, c.K]] })),
    S('Five and ten make fifteen. Your change is fifteen pence.', X.stack(eq(['50p − 35p', '=', '15p'], 0), lab('count on to check', 1.5)))]);

  T('g2-shapes', () => [
    S('Flat shapes are named by their sides. A triangle has three, a square has four, a pentagon has five, a hexagon has six, and an octagon has eight.', X.shapes(['triangle', 'square', 'pentagon', 'hexagon', 'octagon'], { gap: .9 })),
    S('A rectangle has four sides. The two long sides match each other, and the two short sides match each other.', X.svg(380, 160, X.poly([[80, 30], [300, 30], [300, 120], [80, 120]], { i: 0, fill: c.B + '66' }) + X.txt(190, 22, 'long', { f: c.Y, i: 1 }) + X.txt(190, 148, 'long', { f: c.Y, i: 1 }) + X.txt(68, 80, 'short', { f: c.K, a: 'end', i: 2 }) + X.txt(312, 80, 'short', { f: c.K, a: 'start', i: 2 }))),
    S('A corner is where two sides meet. A rectangle has four corners, and so does a square.', X.svg(300, 150, X.poly([[40, 30], [260, 30], [260, 120], [40, 120]], { i: 0, fill: c.G + '55' }) + [[40, 30], [260, 30], [260, 120], [40, 120]].map((p, k) => X.dot(p[0], p[1], { r: 9, i: 1 + k * .7 })).join(''))),
    S('A circle has no straight sides and no corners at all. It has one curved edge.', X.shapes(['circle', 'oval'], { names: ['circle', 'oval'], gap: 1 }))]);

  T('g2-solids', () => [
    S('A solid shape has faces. A face is a flat surface. Count the six faces on this cube.', X.cuboid(1.4, 1.4, 1.4, { hi: 'face' }) + lab('6 faces', 2)),
    S('An edge is where two faces meet. A cube has twelve edges.', X.cuboid(1.4, 1.4, 1.4, { hi: 'edge' }) + lab('12 edges', 6)),
    S('A vertex, or corner, is where edges meet. A cube has eight corners.', X.cuboid(1.4, 1.4, 1.4, { hi: 'vertex' }) + lab('8 corners', 5.5)),
    S('Different solids have different numbers. A sphere has no flat faces. A cylinder has two flat faces and one curved face. A cone has one flat face and one point.', X.tiles([['⚽', 'sphere', '0 flat faces'], ['🥫', 'cylinder', '2 flat faces'], ['🍦', 'cone', '1 flat face']], { gap: 1.3 }))]);

  T('g2-symmetry', () => [
    S('A line of symmetry cuts a shape into two halves that match exactly, like a mirror. A square has four lines of symmetry.', X.regular(4, { axes: true, count: false, col: c.B, mw: 300 })),
    S('An equilateral triangle has three lines of symmetry. Each line goes from a corner to the middle of the opposite side.', X.regular(3, { axes: true, count: false, col: c.G, mw: 300 })),
    S('A rectangle has two lines of symmetry. A diagonal is not a line of symmetry, because the two halves would not match.', X.svg(300, 160, X.poly([[40, 30], [260, 30], [260, 130], [40, 130]], { i: 0, fill: c.K + '55' }) + X.line(150, 20, 150, 140, { c: c.Y, w: 3, dash: '7 5', i: 1 }) + X.line(30, 80, 270, 80, { c: c.Y, w: 3, dash: '7 5', i: 2 }))),
    S('Some shapes have no lines of symmetry at all, like this lopsided shape. Fold it and the two sides would not match.', X.svg(260, 160, X.poly([[30, 120], [90, 20], [150, 90], [230, 50], [200, 130]], { i: 0, fill: c.O + '55' }) + X.txt(130, 152, 'no lines of symmetry', { s: 14, f: c.Y, i: 1.2 })))]);

  T('g2-turns', () => [
    S('A quarter turn is one corner. Start with the clock hand pointing up at twelve. A quarter turn clockwise points it at three.', X.row(X.clock(12, 0, { mw: 170 }), X.big('➜', 1), X.clock(3, 0, { mw: 170, from: 1.5 }))),
    S('A half turn is two quarter turns. The hand points at six, straight down.', X.row(X.clock(12, 0, { mw: 170 }), X.big('➜', 1), X.clock(6, 0, { mw: 170, from: 1.5 }))),
    S('Three-quarters of a turn clockwise points at nine. A whole turn brings the hand all the way back to twelve.', X.row(X.clock(9, 0, { mw: 170 }), X.big('➜', 1), X.clock(12, 0, { mw: 170, from: 1.5 }))),
    S('Clockwise goes the way clock hands move. Anticlockwise goes the other way.', X.cards(['↻ clockwise', '↺ anticlockwise'], { gap: 1.2 }))]);

  T('g2-length', () => [
    S('We measure length with a ruler. Put zero at the start of the pencil, then read the number at the end. This pencil is nine centimetres long.', X.scalebar(0, 12, { major: 1, sub: 10, bar: 9, point: 9, label: '9 cm' })),
    S('Compare two lengths. The crayon is six centimetres, and the pencil is nine. The pencil is three centimetres longer.', X.svg(560, 110, X.rect(20, 14, 9 * 48, 26, { fill: c.P, i: 0 }) + X.txt(9 * 48 + 34, 33, '9 cm', { a: 'start', s: 17, f: c.P, i: .8 }) + X.rect(20, 62, 6 * 48, 26, { fill: c.K, i: 1 }) + X.txt(6 * 48 + 34, 81, '6 cm', { a: 'start', s: 17, f: c.K, i: 1.8 }))),
    S('For longer things, we use metres. A door is about two metres tall. One hundred centimetres make one metre.', X.stack(X.tiles([['📏', 'ruler', 'centimetres (cm)'], ['🚪', 'door', 'metres (m)']], { gap: 1 }), eq(['100 cm', '=', '1 m'], 2.5)))]);

  T('g2-units', () => [
    S('Choosing a unit means choosing a size that fits. Small lengths use centimetres, and long distances use metres.', X.table(['Measuring…', 'Best unit'], [['a pencil', 'cm'], ['a classroom', 'm'], ['a bag of flour', 'kg'], ['a spoon of sugar', 'g'], ['a cup of milk', 'ml'], ['a bucket of water', 'litres']], { gap: .8 })),
    S('Would you weigh an elephant in grams? That would be a huge number. Use kilograms, or even tonnes. And would you measure an ant in metres? Use millimetres.', X.tiles([['🐘', 'elephant', 'kilograms'], ['🐜', 'ant', 'millimetres']], { gap: 1.2 })),
    S('Ask: is it small or big? Pick the smaller unit for small things and the bigger unit for big things.', X.chips(['mm, cm: small lengths', 'm, km: big lengths', 'g: light things', 'kg: heavy things'], { gap: .9 }))]);

  T('g2-calendar', () => [
    S('A year has four seasons: spring, summer, autumn and winter. Each season lasts about three months.', X.tiles([['🌸', 'spring'], ['☀️', 'summer'], ['🍂', 'autumn'], ['❄️', 'winter']], { gap: .9 })),
    S('There are twelve months in a year. Four months have thirty days, seven have thirty-one, and February has twenty-eight.', X.chips(['Jan 31', 'Feb 28', 'Mar 31', 'Apr 30', 'May 31', 'Jun 30', 'Jul 31', 'Aug 31', 'Sep 30', 'Oct 31', 'Nov 30', 'Dec 31'], { gap: .4 })),
    S('Look at February. It has four rows of seven, which is twenty-eight days.', X.calendar('February', 2, 28, { hi: [14], gap: .08 })),
    S('Use the calendar to count on. If today is the fifth, then three days later is the eighth.', X.nl(3, 10, { jumps: [[5, 8, '+3 days']], marks: [[5, c.Y], [8, c.K]] }))]);

  T('g2-tally', () => [
    S('A tally mark is a quick way to count. Draw one line for each, and on the fifth, draw a line across the four.', X.tally([['Red', 7]], { totals: true })),
    S('We counted the colours of cars that passed. Count the tally groups in fives, then add the extras.', X.tally([['Red', 7], ['Blue', 5], ['Green', 9]], { totals: true })),
    S('Now draw it as a pictogram. Each car picture stands for one car.', X.pict([['Red', 7, '🚗'], ['Blue', 5, '🚙'], ['Green', 9, '🚕']], { gap: .15 })),
    S('Green was the most common, with nine. Altogether we saw seven plus five plus nine, which is twenty-one cars.', eq(['7 + 5 + 9', '=', '21'], 0))]);

  T('g2-bar', () => [
    S('A bar chart shows information with bars. The taller the bar, the bigger the number. This chart shows our favourite fruit.', X.bars([['Apple', 8], ['Banana', 5], ['Grape', 3], ['Pear', 6]], { max: 10, step: 2 })),
    S('To read a bar, look at the top and follow it across to the scale. The apple bar reaches eight, so eight children chose apples.', X.bars([['Apple', 8], ['Banana', 5], ['Grape', 3], ['Pear', 6]], { max: 10, step: 2, from: 0 }) + lab('Apple = 8', 2)),
    S('Compare bars. Bananas got five and grapes got three, so bananas got two more votes than grapes.', eq(['5 − 3', '=', '2'], 0) + lab('bananas: 2 more than grapes', 1.2)),
    S('To find the total number of children, add all the bars: eight, five, three and six make twenty-two.', eq(['8 + 5 + 3 + 6', '=', '22'], 0))]);

  T('g2-likely', () => [
    S('Chance tells us how likely something is. Impossible means it can never happen. Certain means it always happens.', X.pscale([[0, 'impossible', c.K], [.25, 'unlikely', c.O], [.5, 'even chance', c.Y], [.75, 'likely', c.G], [1, 'certain', c.B]], { from: .3 })),
    S('Look in this bag. There are six red balls and two blue balls. Picking red is likely, because there are more reds.', X.stack(X.mix([['🔴', 6], ['🔵', 2]], { gap: .3 }), lab('red: likely  ·  blue: unlikely', 3))),
    S('A coin has two sides, heads and tails. Each one has an even chance. Neither is more likely.', X.stack(X.spinner([c.Y, c.K]), lab('heads  ·  tails: even chance', 1.2))),
    S('Say it with words: the sun rises tomorrow is certain. Rolling a seven on a normal dice is impossible.', X.chips(['sun rises: certain', 'dice shows 7: impossible', 'coin lands heads: even chance'], { gap: 1 }))]);

  T('g2-arrays', () => [
    S('Multiplying means equal groups. Here are three bags with four apples in each bag.', X.row(...[0, 1, 2].map(k => X.stack(em('👜', k * 1.2), X.mix([['🍎', 4]], { from: k * 1.2 + .3, gap: .2 }))))),
    S('Put them in rows and we get an array: three rows of four. That is three times four.', V.array(3, 4, '🍎')),
    S('We can add the groups: four plus four plus four. That makes twelve, so three times four is twelve.', eq(['4 + 4 + 4', '=', '12', '=', '3 × 4'], 0)),
    S('Turn the array on its side: four rows of three. It still makes twelve. Four times three is the same as three times four.', X.stack(V.array(4, 3, '🍎'), eq(['4 × 3', '=', '3 × 4', '=', '12'], 2.5)))]);

  T('g2-families', () => [
    S('Three numbers can go together in a fact family. Five, seven and twelve are linked. Five and seven are the parts, and twelve is the whole.', X.model([['5', 5], ['7', 7]], '12')),
    S('Two adding facts: five plus seven is twelve, and seven plus five is twelve.', X.chips(['5 + 7 = 12', '7 + 5 = 12'], { gap: 1 })),
    S('And two taking-away facts: twelve take away five is seven, and twelve take away seven is five.', X.chips(['12 − 5 = 7', '12 − 7 = 5'], { gap: 1, col: c.K })),
    S('If you know one fact, you know all four. Use them to check your answers.', X.chips(['5 + 7 = 12', '7 + 5 = 12', '12 − 5 = 7', '12 − 7 = 5'], { gap: .5 }))]);

  T('g2-round', () => [
    S('Rounding to the nearest ten means finding which ten is closest. Look at thirty-four on the number line. It is closer to thirty than to forty.', X.nl(30, 40, { marks: [[34, c.Y, '34']], range: [30, 34], from: 0 })),
    S('Thirty-seven is closer to forty, so it rounds up to forty.', X.nl(30, 40, { marks: [[37, c.Y, '37']], range: [37, 40], from: 0 })),
    S('What about thirty-five, right in the middle? We have a rule: halfway numbers round up. So thirty-five rounds up to forty.', X.nl(30, 40, { marks: [[35, c.Y, '35']], jumps: [[35, 40, 'round up']] })),
    S('Look at the ones digit. If it is 0 to 4, round down. If it is 5 to 9, round up.', X.table(['Ones digit', 'What to do'], [['0  1  2  3  4', 'round down'], ['5  6  7  8  9', 'round up']], { gap: 1 }))]);

  T('g2-fraceq', () => [
    S('A half means one of two equal parts. Fold a shape in two, and each part is a half.', X.row(V.pie(1, 2), X.big('1/2', 1.5))),
    S('A quarter means one of four equal parts. Fold the shape in half again to make quarters.', X.row(V.pie(1, 4), X.big('1/4', 2))),
    S('Two quarters fill the same amount as one half. So one half is equal to two quarters.', X.fbars([[1, 2], [2, 4]], { gap: 1.5 })),
    S('Four quarters make a whole one, and two halves make a whole one too.', X.fbars([[2, 2], [4, 4]], { names: ['2/2', '4/4'], gap: 1.5 }))]);

  T('g2-time5', () => [
    S('The short hand shows the hour, and the long hand shows the minutes. Each number on the clock is five minutes. When the long hand points at five, it is twenty-five minutes.', X.clock(3, 25, { five: true })),
    S('When the long hand points at six, it is half past. It is half past seven, or seven thirty.', X.stack(X.clock(7, 30, { five: true, mw: 210 }), lab('half past seven', 2.2))),
    S('When the long hand points at three, it is quarter past. It is quarter past nine, or nine fifteen.', X.stack(X.clock(9, 15, { five: true, mw: 210 }), lab('quarter past nine', 2.2))),
    S('When the long hand points at nine, it is quarter to the next hour. This is quarter to five, or four forty-five.', X.stack(X.clock(4, 45, { five: true, mw: 210 }), lab('quarter to five', 2.2)))]);

  T('g2-timeunits', () => [
    S('Time has units. There are sixty seconds in a minute, sixty minutes in an hour, twenty-four hours in a day, and seven days in a week.', X.table(['Unit', 'Equals'], [['1 minute', '60 seconds'], ['1 hour', '60 minutes'], ['1 day', '24 hours'], ['1 week', '7 days'], ['1 year', '12 months']], { gap: .9 })),
    S('Choose the unit that fits. Clapping takes seconds, cleaning your teeth takes minutes, a school day takes hours, and a plant grows over weeks.', X.tiles([['👏', 'clap', 'seconds'], ['🪥', 'brush teeth', 'minutes'], ['🏫', 'school day', 'hours'], ['🌱', 'plant grows', 'weeks']], { gap: 1 })),
    S('A quarter of an hour is fifteen minutes, and half an hour is thirty minutes.', X.row(X.clock(12, 15, { mw: 160 }), X.clock(12, 30, { mw: 160, from: 1.5 })))]);

  T('g2-mirror', () => [
    S('A mirror line works like a real mirror. The reflection is the same shape, flipped to the other side of the line.', X.mirror([[70, 40], [190, 40], [190, 100], [130, 100], [130, 180], [70, 180]], { link: [0] })),
    S('Each corner is the same distance from the mirror line as its reflection. Check two corners: they are matching distances on either side.', X.mirror([[70, 40], [190, 40], [190, 100], [130, 100], [130, 180], [70, 180]], { link: [0, 3, 4] })),
    S('A mirror line can also be flat. Then the shape flips up and down, and the reflection sits below.', X.mirror([[110, 20], [260, 20], [260, 50], [190, 50], [190, 95], [110, 95]], { axis: 'h', link: [0, 3] })),
    S('To check your reflection, imagine folding the paper along the mirror line. The two shapes should land exactly on top of each other.', X.mirror([[90, 60], [210, 60], [150, 170]], { link: [0, 1, 2] }))]);

  T('g2-masscap', () => [
    S('Mass tells us how heavy something is. We measure it with scales, in grams and kilograms. A small apple is about one hundred grams.', X.tiles([['⚖️', 'scales', 'grams, kilograms'], ['🍎', 'apple', 'about 100 g'], ['🍉', 'melon', 'about 1 kg']], { gap: 1 })),
    S('Capacity tells us how much a container holds. We measure it in millilitres and litres. This jug holds five hundred millilitres, and the water is at three hundred.', X.jug(500, 100, 300, { label: '300 ml' })),
    S('A thousand grams make one kilogram, and a thousand millilitres make one litre. The word kilo means a thousand.', X.stack(eq(['1000 g', '=', '1 kg'], 0), eq(['1000 ml', '=', '1 l'], 1.5)))]);

  T('g2-circle', () => [
    S('A circle is perfectly round. It has one curved edge, no corners, and no straight sides.', X.shapes(['circle'], { names: ['circle'] })),
    S('The middle of a circle is called the centre. The distance from the centre to the edge is the radius.', X.circle(['centre', 'radius'])),
    S('A line across the circle that goes through the centre is the diameter. The diameter is twice as long as the radius.', X.circle(['centre', 'radius', 'diameter'], { from: 0 })),
    S('Look for circles around you. Clocks, coins, wheels and plates all have a circle shape.', X.tiles([['🕐', 'clock'], ['🪙', 'coin'], ['🛞', 'wheel'], ['🍽️', 'plate']], { gap: .9 }))]);

  T('g2-chance', () => [
    S('This spinner has four equal parts: two are red, one is blue, and one is green. Spin it and see which colour it lands on.', X.spinner([c.K, c.K, c.B, c.G])),
    S('Before we spin, predict. Red covers half the spinner, so red is the most likely colour. Blue and green are equally likely.', X.stack(X.spinner([c.K, c.K, c.B, c.G], { mw: 160 }), lab('red: most likely  ·  blue = green', 1))),
    S('We spin it ten times and use tally marks to record each result. Red came up five times, blue twice and green three times.', X.tally([['Red', 5], ['Blue', 2], ['Green', 3]], { totals: true })),
    S('The results do not match our prediction exactly. That is normal in a chance experiment. The more spins we do, the closer the results get.', X.chips(['10 spins: close', '100 spins: closer'], { gap: 1.2 }))]);
})();
