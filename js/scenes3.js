/* Drawn scenes for the "See it" chapter: Grade 3 topics that did not have one yet. */
(() => {
  const X = M.X, V = M.V, S = X.S, c = X.c;
  const T = (id, fn) => { const R = M.rich[id] = M.rich[id] || {}; if (!R.scene) R.scene = fn; };
  const eq = (parts, i = 0) => V.eq(parts, i);
  const lab = (t, i = 0) => X.cap(t, i);
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const st = (...h) => X.stack(...h);
  const em = (e, i = 0) => X.big(e, i);
  const col = (h, t, o) => X.table(h, t, o);

  T('g3-place', () => [
    S('A three-digit number has hundreds, tens and ones. Here are two hundreds, four tens and seven ones.', st(X.blocks(2, 4, 7, { labels: true }), lab('247', 4))),
    S('Each digit is worth a different amount. The two is worth two hundred, the four is worth forty, and the seven is worth seven.', eq(['200', '+', '40', '+', '7', '=', '247'], 0)),
    S('Zero holds a place. In three hundred and five there are no tens, so we write a zero in the tens place.', st(X.blocks(3, 0, 5), col(['H', 'T', 'O'], [[3, 0, 5]], { gap: .5 }))),
    S('Say the number by reading the hundreds, then the tens and ones. Two hundred and forty-seven.', X.chips(['2 hundreds', '4 tens', '7 ones'], { gap: .9 }))]);

  T('g3-order', () => [
    S('To compare three-digit numbers, start with the hundreds. Four hundred and seventy-two and four hundred and fifty-seven both have four hundreds.', X.row(st(X.blocks(4, 7, 2), lab('472', 3)), st(X.blocks(4, 5, 7, { from: 1.5 }), lab('457', 5)))),
    S('When the hundreds match, look at the tens. Seven tens is more than five tens, so four hundred and seventy-two is bigger.', eq(['472', '>', '457'], 0)),
    S('Now put these in order, smallest first: three hundred and nine, three hundred and ninety, four hundred and three, and four hundred and thirty.', X.cards([309, 390, 403, 430], { sep: '<', gap: .9 })),
    S('A number line helps. Numbers further to the right are bigger.', X.nl(300, 440, { step: 10, every: 2, fs: 11, marks: [[309, c.P], [390, c.K], [403, c.B], [430, c.G]] }))]);

  T('g3-round', () => [
    S('To round to the nearest ten, find the closest ten. Three hundred and forty-seven is between three hundred and forty and three hundred and fifty. It is closer to three hundred and fifty.', X.nl(340, 350, { marks: [[347, c.Y]], range: [347, 350], from: 0 })),
    S('To round to the nearest hundred, look at the tens digit. Three hundred and sixty-two has six tens, so it is closer to four hundred than three hundred.', X.nl(300, 400, { step: 10, every: 5, marks: [[362, c.Y]], range: [362, 400], from: 0 })),
    S('The halfway number always rounds up. Two hundred and fifty rounds up to three hundred.', X.nl(200, 300, { step: 10, every: 5, marks: [[250, c.Y]], jumps: [[250, 300, 'round up']] })),
    S('Look at the digit to the right of the place you are rounding to. Zero to four, stay the same. Five to nine, round up.', col(['Next digit', 'What happens'], [['0 1 2 3 4', 'stay the same'], ['5 6 7 8 9', 'round up']], { gap: 1 }))]);

  T('g3-add', () => [
    S('Let’s add two hundred and forty-five and one hundred and thirty-eight. Line up the hundreds, tens and ones in columns.', col(['H', 'T', 'O'], [[2, 4, 5], [1, 3, 8]], { gap: .8 })),
    S('Start with the ones. Five plus eight is thirteen. Write three, and carry one ten.', st(eq(['5 + 8', '=', '13'], 0), lab('write 3, carry 1', 1.5))),
    S('Now the tens. Four plus three plus the carried one makes eight. Then the hundreds: two plus one is three.', ls('4 + 3 + 1 = 8', '2 + 1 = 3')),
    S('The answer is three hundred and eighty-three. Check by estimating: two hundred and fifty plus one hundred and forty is about three hundred and ninety.', col(['H', 'T', 'O'], [[2, 4, 5], [1, 3, 8], ['3', '8', '3']], { gap: .6, hi: 2 }))]);

  T('g3-sub', () => [
    S('Let’s take one hundred and twenty-seven from three hundred and fifty-two. Line up the columns.', col(['H', 'T', 'O'], [[3, 5, 2], [1, 2, 7]], { gap: .8 })),
    S('Look at the ones. Two take away seven does not work, so exchange one ten for ten ones. Now we have twelve ones. Twelve take away seven is five.', st(eq(['12 − 7', '=', '5'], 0), lab('exchange a ten for ten ones', 1.5))),
    S('The tens are now four, not five. Four take away two is two. Then three hundreds take away one hundred is two hundreds.', ls('4 − 2 = 2', '3 − 1 = 2')),
    S('The answer is two hundred and twenty-five. We can check by adding: two hundred and twenty-five plus one hundred and twenty-seven makes three hundred and fifty-two.', eq(['225 + 127', '=', '352'], 0))]);

  T('g3-div', () => [
    S('Division is sharing equally. Twenty-four cookies shared into four groups. How many in each group?', X.row(...[0, 1, 2, 3].map(k => st(X.mix([['🍪', 6]], { from: k * 1.2, gap: .15 }))))),
    S('Division is the opposite of multiplication. Four groups of six make twenty-four, so twenty-four divided by four is six.', eq(['4 × 6 = 24', '➜', '24 ÷ 4 = 6'], 0)),
    S('Every times table fact gives two division facts. From six times four, we get twenty-four divided by six, and twenty-four divided by four.', X.chips(['6 × 4 = 24', '24 ÷ 6 = 4', '24 ÷ 4 = 6'], { gap: .9 })),
    S('Use an array to see it. Three rows of eight. Twenty-four divided by three is eight.', st(V.array(3, 8, '🔵'), eq(['24 ÷ 3 = 8'], 3)))]);

  T('g3-fcomp', () => [
    S('When the denominators are the same, the pieces are the same size, so the bigger numerator is bigger. Five eighths is more than three eighths.', X.fbars([[3, 8], [5, 8]], { gap: 1.2 })),
    S('When the numerators are the same, compare the pieces. Eighths are smaller than quarters, so one quarter is bigger than one eighth.', X.fbars([[1, 4], [1, 8]], { gap: 1.2 })),
    S('The bigger the denominator, the smaller each piece. One half, one quarter, one eighth: they get smaller.', X.fbars([[1, 2], [1, 4], [1, 8]], { gap: 1 })),
    S('We write it with a sign. One half is greater than one quarter.', eq(['1/2', '>', '1/4', '>', '1/8'], 0))]);

  T('g3-mental', () => [
    S('When you multiply by ten, every digit moves one place to the left, and a zero fills the gap. Seven times ten is seventy.', X.cards([7, '×10', 70], { gap: 1 })),
    S('Multiplying by a hundred moves every digit two places. Seven times a hundred is seven hundred.', X.cards([7, '×100', 700], { gap: 1 })),
    S('It works for bigger numbers too. Forty-five times ten is four hundred and fifty.', st(col(['H', 'T', 'O'], [['', 4, 5], [4, 5, 0]], { gap: 1 }), lab('digits slide left', 2.2))),
    S('Dividing is the opposite. The digits move to the right. Four hundred and fifty divided by ten is forty-five.', eq(['450 ÷ 10', '=', '45'], 0))]);

  T('g3-wp', () => [
    S('Six boxes hold eight pencils each. How many pencils are there? Draw a bar for each box.', X.model([['8', 1], ['8', 1], ['8', 1], ['8', 1], ['8', 1], ['8', 1]], '? pencils')),
    S('Equal groups mean multiplication. Six groups of eight is six times eight.', eq(['6 × 8', '=', '48'], 0)),
    S('Now a sharing problem. Thirty-five stickers are shared between five children. We divide: thirty-five divided by five.', X.model([['?', 1], ['?', 1], ['?', 1], ['?', 1], ['?', 1]], '35 stickers')),
    S('Thirty-five divided by five is seven. Each child gets seven stickers.', eq(['35 ÷ 5', '=', '7'], 0))]);

  T('g3-wp2', () => [
    S('Some problems have two steps. Maya buys three packs of stickers with five in each pack, then gives four away. How many has she now?', X.chips(['3 packs of 5', 'gives away 4', 'how many now?'], { gap: 1 })),
    S('Step one: find how many she bought. Three times five is fifteen.', X.model([['5', 1], ['5', 1], ['5', 1]], '15')),
    S('Step two: take away the four she gave away. Fifteen take away four is eleven.', X.model([['11 left', 11, c.G], ['4 given', 4, c.K]], '15')),
    S('Write both steps, then check that your answer makes sense for the story.', ls('3 × 5 = 15', '15 − 4 = 11'))]);

  T('g3-odd', () => [
    S('A pattern follows a rule. In this one, each number is four more than the one before: three, seven, eleven, fifteen.', X.cards([3, 7, 11, 15], { sep: '+4', gap: .9, sm: 1 })),
    S('Patterns can multiply, too. Two, four, eight, sixteen. Each number is double the last.', X.cards([2, 4, 8, 16], { sep: '×2', gap: .9, sm: 1 })),
    S('To use the rule, start from the last number. The next number after fifteen is fifteen plus four, which is nineteen.', X.cards([11, 15, '19'], { sep: '+4', gap: 1, hi: 2 })),
    S('Shape patterns work the same way. Each shape adds two more squares than before.', X.row(X.cells(['##'], { u: 30, mw: 120 }), X.cells(['##', '##'], { u: 30, mw: 120, from: 1.5 }), X.cells(['##', '##', '##'], { u: 30, mw: 120, from: 3 })))]);

  T('g3-area', () => [
    S('Area is the amount of flat space inside a shape. We count squares to find it. This rectangle has three rows of five squares.', X.cells(['#####', '#####', '#####'], { count: true, gap: .3, u: 46 })),
    S('Counting every square works, but multiplying is faster. Three rows of five is three times five, which is fifteen square centimetres.', st(eq(['3 × 5', '=', '15 cm²'], 0))),
    S('Count the squares in an L-shape. There are eleven squares, so the area is eleven square centimetres.', X.cells(['##...', '##...', '#####'], { count: true, gap: .3, u: 46 })),
    S('Area is measured in square units, written with a little two, like square centimetres.', X.chips(['cm²', 'm²'], { gap: 1 }))]);

  T('g3-angles', () => [
    S('An angle is a turn between two lines that meet at a point. A right angle is a quarter turn, like the corner of a book.', X.angle(90, { name: 'right angle', mw: 240 })),
    S('Some angles are smaller than a right angle. Some are bigger. We compare them with the square corner.', X.row(X.angle(40, { name: 'smaller' }), X.angle(90, { name: 'right angle', from: 2.2 }), X.angle(130, { name: 'bigger', from: 4.4 }))),
    S('Look for right angles in shapes. A rectangle has four right angles, one in each corner.', X.svg(300, 150, X.poly([[40, 30], [260, 30], [260, 120], [40, 120]], { i: 0, fill: c.G + '55' }) + [[40, 30, 1], [260, 30, 2], [260, 120, 3], [40, 120, 4]].map(([x, y, k]) => X.rect(x + (x < 150 ? 0 : -16), y + (y < 70 ? 0 : -16), 16, 16, { fill: c.Y + '99', r: 2, i: 1 + k * .5 })).join(''))),
    S('A good tool is a paper corner. Fold any paper and the corner makes a right angle you can test with.', X.chips(['smaller than a right angle', 'a right angle', 'bigger than a right angle'], { gap: 1 }))]);

  T('g3-solids', () => [
    S('Solid shapes have faces, edges and corners. A cuboid has six faces, twelve edges and eight corners.', X.cuboid(2, 1.2, 1, { hi: 'vertex' })),
    S('A net is a solid shape folded flat. This is a net of a cube. It has six squares joined along their edges.', X.net([[1, 0, 1], [0, 1, 2], [1, 1, 3], [2, 1, 4], [3, 1, 5], [1, 2, 6]])),
    S('Fold the squares up around the middle one and they make a closed box, with each face meeting the next.', X.cuboid(1.3, 1.3, 1.3, { hi: 'face' })),
    S('Other solids have different nets. A cuboid needs six rectangles. A triangular prism needs two triangles and three rectangles.', X.tiles([['📦', 'cuboid', '6 rectangles'], ['⛺', 'triangular prism', '2 triangles + 3 rectangles']], { gap: 1.2 }))]);

  T('g3-symmetry', () => [
    S('A regular pentagon has five lines of symmetry. Each goes from a corner to the middle of the opposite side.', X.regular(5, { axes: true, count: false, col: c.B, mw: 300 })),
    S('A regular hexagon has six lines of symmetry.', X.regular(6, { axes: true, count: false, col: c.G, mw: 300 })),
    S('Some letters have a line of symmetry. A, H, M and O are the same on both sides of a line.', X.chips(['A', 'H', 'M', 'O', 'T'], { gap: .6, col: c.Y })),
    S('If a shape has more than one line of symmetry, every line must cut it into two matching halves.', X.stack(X.regular(4, { axes: true, count: false, col: c.P, mw: 260 }), lab('a square: 4 lines', 2)))]);

  T('g3-clock', () => [
    S('On a clock, each number is five minutes. When the long hand points at four, it is twenty past. This clock shows twenty past two.', st(X.clock(2, 20, { five: true, mw: 230 }), lab('twenty past two', 2))),
    S('After half past, we say how many minutes to the next hour. When the long hand points at eight, it is twenty to. This is twenty to six.', st(X.clock(5, 40, { five: true, mw: 230 }), lab('twenty to six', 2))),
    S('A digital clock shows the same time with numbers. Twenty past two is two twenty.', X.row(X.clock(2, 20, { mw: 160 }), X.big('➜', 1), X.big('2:20', 1.8))),
    S('Twenty to six is five forty. The long hand shows forty minutes after five.', X.row(X.clock(5, 40, { mw: 160 }), X.big('➜', 1), X.big('5:40', 1.8)))]);

  T('g3-elapsed', () => [
    S('Elapsed time is how long something takes. A lesson starts at ten past nine and ends at five to ten.', X.row(X.clock(9, 10, { mw: 190 }), X.big('➜', 1), X.clock(9, 55, { mw: 190, from: 1.5 }))),
    S('Count on from the start. From ten past to half past is twenty minutes, and from half past to five to ten is twenty-five more.', X.nl(10, 55, { step: 5, every: 1, fs: 12, jumps: [[10, 30, '+20'], [30, 55, '+25']], marks: [[10, c.Y], [55, c.K]] })),
    S('Twenty plus twenty-five makes forty-five. The lesson lasts forty-five minutes.', eq(['20 + 25', '=', '45 minutes'], 0)),
    S('Check with the clock: the minute hand has gone from the two to the eleven, which is forty-five minutes.', X.row(X.clock(9, 10, { five: true, mw: 190 }), X.clock(9, 55, { five: true, mw: 190, from: 1 })))]);

  T('g3-units', () => [
    S('Length, mass and capacity each have two units. Short lengths use centimetres, and long ones use kilometres.', col(['Measure', 'Small unit', 'Big unit'], [['length', 'cm, m', 'km'], ['mass', 'g', 'kg'], ['capacity', 'ml', 'l']], { gap: 1 })),
    S('To change units, remember the key facts. One hundred centimetres make a metre. One thousand metres make a kilometre.', X.chips(['100 cm = 1 m', '1000 m = 1 km', '1000 g = 1 kg', '1000 ml = 1 l'], { gap: .9 })),
    S('Changing metres to centimetres means multiplying by a hundred. Three metres is three hundred centimetres.', X.cards(['3 m', '300 cm'], { sep: '×100 ➜', gap: 1 })),
    S('Changing the other way, divide. Two thousand grams is two kilograms.', X.cards(['2000 g', '2 kg'], { sep: '÷1000 ➜', gap: 1 }))]);

  T('g3-money', () => [
    S('Let’s find the total cost. A pencil costs one dollar twenty-five and a rubber costs two dollars fifty.', X.chips(['pencil $1.25', 'rubber $2.50'], { gap: 1 })),
    S('Add the dollars, then the cents. One plus two is three dollars. Twenty-five plus fifty is seventy-five cents. The total is three dollars seventy-five.', eq(['$1.25 + $2.50', '=', '$3.75'], 0)),
    S('Now work out change. You pay with a five-dollar note. Count on from three seventy-five to five dollars.', X.nl(3.75, 5, { step: .25, every: 1, fs: 12, jumps: [[3.75, 4, '+25c'], [4, 5, '+$1']], marks: [[3.75, c.Y], [5, c.K]] })),
    S('Twenty-five cents plus one dollar is one dollar twenty-five. That is your change.', eq(['$5.00 − $3.75', '=', '$1.25'], 0))]);

  T('g3-bar', () => [
    S('A bar chart can use a scale that counts in fives. Each line on the side is worth five.', X.bars([['Mon', 10], ['Tue', 15], ['Wed', 5], ['Thu', 20]], { max: 20, step: 5 })),
    S('Read the height of each bar against the scale. Tuesday is halfway between ten and twenty, so it is fifteen.', X.bars([['Mon', 10], ['Tue', 15], ['Wed', 5], ['Thu', 20]], { max: 20, step: 5 }) + lab('Tuesday = 15', 2)),
    S('A pictogram can use a key. Here each picture stands for two books, so three pictures mean six books.', X.pict([['Mon', 2, '📘'], ['Tue', 3, '📘'], ['Wed', 1, '📘']], { gap: .3 }) + lab('key: 📘 = 2 books', 2)),
    S('Use the key to read the numbers: four books, six books, and two books. We multiply the pictures by two.', ls('2 × 2 = 4', '3 × 2 = 6', '1 × 2 = 2'))]);

  T('g3-likely', () => [
    S('We can put chance on a scale from impossible to certain. In the middle is an even chance.', X.pscale([[0, 'impossible', c.K, '0'], [.25, 'unlikely', c.O], [.5, 'even chance', c.Y, '1/2'], [.75, 'likely', c.G], [1, 'certain', c.B, '1']], { from: .3 })),
    S('A normal dice has six faces. Rolling a six is one out of six. It is unlikely, because five other numbers could come up.', st(em('🎲', 0), lab('1 out of 6: unlikely', 1.2))),
    S('A bag with three red and one blue counter: red is more likely than blue, because there are more red ones.', st(X.mix([['🔴', 3], ['🔵', 1]], { gap: .4 }), lab('red: 3 out of 4', 2))),
    S('A fair coin has an even chance of heads or tails: one out of two each.', st(X.spinner([c.Y, c.K], { mw: 170 }), lab('heads 1/2   ·   tails 1/2', 1)))]);

  T('g3-unknown', () => [
    S('A box can stand for a missing number. Box plus seven equals twenty. What is in the box?', V.balance('□ + 7', '20')),
    S('Think of it as a bar. The whole is twenty, one part is seven, and the other part is the missing number.', X.model([['?', 13], ['7', 7]], '20')),
    S('Use the opposite. To find a missing part, take the known part away from the whole. Twenty take away seven is thirteen.', eq(['20 − 7', '=', '13'], 0)),
    S('Check by putting thirteen back in the box. Thirteen plus seven is twenty.', eq(['13 + 7', '=', '20 ✓'], 0))]);

  T('g3-make100', () => [
    S('Which number makes one hundred with sixty-five? Think of a bar of one hundred split in two.', X.model([['65', 65], ['?', 35]], '100')),
    S('Here is a trick. The tens add up to nine and the ones add up to ten. Six tens plus three tens is nine tens, and five plus five is ten.', ls('60 + 30 = 90', '5 + 5 = 10')),
    S('Ninety plus ten is one hundred. So sixty-five and thirty-five make a hundred.', eq(['65 + 35', '=', '100'], 0)),
    S('Practise with other pairs. Each pair makes one hundred.', col(['One part', 'Other part'], [[45, 55], [72, 28], [18, 82], [91, 9]], { gap: .7 }))]);

  T('g3-mulbig', () => [
    S('To multiply twenty-three by four, split twenty-three into twenty and three.', X.chips(['23 = 20 + 3'], { gap: 1 })),
    S('Draw a grid. Multiply each part by four: twenty times four is eighty, and three times four is twelve.', col(['×', '20', '3'], [['4', 80, 12]], { gap: 1 })),
    S('Add the two answers. Eighty plus twelve is ninety-two.', eq(['80 + 12', '=', '92'], 0)),
    S('So twenty-three times four is ninety-two. Check by estimating: twenty times four is eighty, so ninety-two is sensible.', eq(['23 × 4', '=', '92'], 0))]);

  T('g3-laws', () => [
    S('You can add in any order. Three plus five is the same as five plus three. This is true for multiplying, too.', X.row(V.array(3, 5, '🔵'), X.big('=', 1), V.array(5, 3, '🟡'))),
    S('When adding three numbers, you can group them differently. Two plus three plus four: add two and three first, or three and four first. The total is the same.', ls('(2 + 3) + 4 = 9', '2 + (3 + 4) = 9')),
    S('Splitting helps with big facts. Six times seven is six times five plus six times two.', eq(['6 × 7', '=', '6 × 5 + 6 × 2', '=', '42'], 0)),
    S('But subtraction can not be swapped. Eight take away three is not the same as three take away eight.', ls('8 − 3 = 5', '3 − 8 ≠ 5'))]);

  T('g3-fracset', () => [
    S('A fraction can be part of a group. Here are twelve counters in four equal rows of three.', X.cells(['###', '###', '###', '###'], { u: 46, gap: .12 })),
    S('One quarter of twelve is one of the four rows. One row has three counters, so one quarter of twelve is three.', X.cells(['aaa', '###', '###', '###'], { u: 46, gap: .12 })),
    S('Three quarters means three of the four rows. That is nine counters.', X.cells(['aaa', 'aaa', 'aaa', '###'], { u: 46, gap: .12 })),
    S('To find a fraction of a set, divide by the bottom number, then multiply by the top number.', ls('12 ÷ 4 = 3', '3 × 3 = 9'))]);

  T('g3-fracadd', () => [
    S('To add fractions with the same denominator, the pieces are the same size, so we can just count the pieces. Two eighths plus three eighths.', X.fbars([[2, 8], [3, 8]], { gap: 1.2 })),
    S('Two pieces and three pieces make five pieces. Five eighths.', X.fbars([[5, 8]], { gap: .5 })),
    S('We add the numerators and keep the denominator the same. The eighths do not change, we just have more of them.', eq(['2/8', '+', '3/8', '=', '5/8'], 0)),
    S('Another example: one quarter plus two quarters makes three quarters.', X.fbars([[1, 4], [2, 4], [3, 4]], { gap: 1 }))]);

  T('g3-compass', () => [
    S('A compass shows the four main directions: north, east, south and west. North is usually at the top of a map.', X.compass(false, { hi: 'N' })),
    S('Remember the order going clockwise: north, east, south, west. Never eat soggy waffles is one way to remember it.', X.chips(['N', 'E', 'S', 'W'], { gap: .8 })),
    S('Use directions to describe where things are. The tree is east of the house, and the pond is south of the house.', X.svg(320, 200, X.txt(160, 100, '🏠', { s: 38, i: 0 }) + X.txt(260, 104, '🌳', { s: 38, i: 1 }) + X.txt(160, 186, '🦆', { s: 38, i: 2 }) + X.txt(160, 40, 'N', { s: 20, f: c.Y, i: 0 }) + X.line(160, 70, 160, 50, { c: c.Y, w: 3, i: 0 }) + X.txt(212, 92, 'east', { s: 14, f: c.K, i: 1.5 }) + X.txt(130, 150, 'south', { s: 14, f: c.K, i: 2.5 }))),
    S('A quarter turn clockwise from north takes you to east. A half turn from north takes you to south.', X.cards(['N', '¼ turn', 'E', '¼ turn', 'S'], { gap: .8, sm: 1 }))]);

  T('g3-mirror', () => [
    S('To reflect a shape, find the mirror line, then measure how far each corner is from it. The reflected corner is the same distance away on the other side.', X.mirror([[70, 40], [200, 40], [200, 90], [130, 90], [130, 170]], { link: [0, 1] })),
    S('Reflect every corner the same way, then join them up. The new shape is a mirror image.', X.mirror([[70, 40], [200, 40], [200, 90], [130, 90], [130, 170]], { link: [0, 1, 2, 3, 4] })),
    S('The mirror line can also be flat. Then the shape reflects up or down.', X.mirror([[110, 20], [260, 20], [200, 90]], { axis: 'h', link: [0, 1, 2] })),
    S('Check your drawing. Corners opposite each other should be the same distance from the mirror line, and the shapes should match when folded.', X.chips(['same shape', 'same size', 'flipped over'], { gap: 1 }))]);

  T('g3-timetable', () => [
    S('A timetable shows when things happen. Here is a bus timetable. Each row is one journey, and each column is one stop.', col(['School', 'Library', 'Park'], [['8:10', '8:25', '8:40'], ['9:10', '9:25', '9:40'], ['10:10', '10:25', '10:40']], { gap: .8 })),
    S('To find a time, read across the row. The 9:10 bus from school reaches the library at 9:25.', col(['School', 'Library', 'Park'], [['8:10', '8:25', '8:40'], ['9:10', '9:25', '9:40'], ['10:10', '10:25', '10:40']], { gap: .1, hi: 1 })),
    S('To find how long a journey takes, find the difference. From school at 9:10 to the park at 9:40 is thirty minutes.', X.nl(10, 40, { step: 5, every: 1, fs: 12, jumps: [[10, 40, '30 min']], marks: [[10, c.Y], [40, c.K]] })),
    S('If you miss the 9:10 bus, the next one is at 10:10, so you wait one hour.', eq(['10:10 − 9:10', '=', '1 hour'], 0))]);
})();
