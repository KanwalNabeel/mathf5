/* Drawn scenes for the "See it" chapter: Grade 1 topics that did not have one yet. */
(() => {
  const X = M.X, V = M.V, S = X.S, c = X.c;
  const T = (id, fn) => { const R = M.rich[id] = M.rich[id] || {}; if (!R.scene) R.scene = fn; };
  const rg = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const em = (e, i = 0) => X.big(e, i);

  T('g1-hundred', () => [
    S('Here is a hundred square. Every row has ten numbers. Let’s count along the top row: one, two, three, all the way to ten.', X.hundred({ hi: rg(1, 10), gap: .5 })),
    S('Now look at the end of each row: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred. We are counting in tens.', X.hundred({ hi: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], col: c.K, gap: .6 })),
    S('After twenty-nine comes thirty. When the ones reach nine, we make a new ten, and the ones start again from zero.', X.nl(26, 34, { marks: [[29, c.P], [30, c.K]], jumps: [[29, 30, 'new ten']] })),
    S('Ten tens make one hundred. That is why a hundred square has ten rows of ten.', X.stack(X.blocks(0, 10, 0), X.big('10 tens = 100', 2)))]);

  T('g1-words', () => [
    S('Every number can be written with digits, like 7, or with letters, like seven. They mean exactly the same amount.', X.stack(X.mix([['🍎', 7]], { gap: .3 }), X.row(X.big('7', 2.5), X.big('=', 3), X.big('seven', 3.5)))),
    S('Let’s say the number words from one to ten together.', X.chips(['1 one', '2 two', '3 three', '4 four', '5 five', '6 six', '7 seven', '8 eight', '9 nine', '10 ten'], { gap: .55 })),
    S('Eleven and twelve are tricky. Their words look nothing like their digits, so learn them by heart.', X.chips(['11 eleven', '12 twelve'], { gap: 1, col: c.K })),
    S('For the tens we say twenty, thirty, forty and fifty. Twenty-three means twenty and three.', X.stack(X.chips(['20 twenty', '30 thirty', '40 forty', '50 fifty'], { gap: .6 }), V.eq(['20', '+', '3', '=', '23 (twenty-three)'], 3)))]);

  T('g1-order', () => [
    S('Here are four number cards. They are all mixed up. Let’s put them in order.', X.cards([7, 2, 9, 4], { gap: .5 })),
    S('Find the smallest number first. Two is the smallest, then four, then seven, then nine. Smallest to biggest.', X.cards([2, 4, 7, 9], { sep: '<', gap: .8, hi: 0 })),
    S('We can also go the other way, from biggest to smallest: nine, seven, four, two.', X.cards([9, 7, 4, 2], { sep: '>', gap: .8, hi: 0 })),
    S('A number line helps. Numbers further to the right are bigger.', X.nl(0, 10, { marks: [[2, c.P], [4, c.K], [7, c.B], [9, c.G]] }))]);

  T('g1-share', () => [
    S('Here are eight cookies. We are going to share them fairly between two children.', X.mix([['🍪', 8]], { gap: .4 })),
    S('One for Mia, one for Sam. One for Mia, one for Sam. We keep going until they are all shared out.', X.row(X.stack(em('👧'), X.mix([['🍪', 4]], { from: .5, gap: 1.2 }), X.cap('Mia has 4', 5.5)), X.stack(em('👦'), X.mix([['🍪', 4]], { from: 1.1, gap: 1.2 }), X.cap('Sam has 4', 5.8)))),
    S('Fair sharing means everyone gets the same number. Eight shared between two is four each.', V.eq(['8', 'shared between', '2', '=', '4 each'], 0)),
    S('Grouping is a different question. Put the eight cookies into bags of two, and count how many bags you fill.', X.row(...[0, 1, 2, 3].map(k => X.stack(em('👜', k * 1.4), X.mix([['🍪', 2]], { from: k * 1.4 + .4 })))) + X.cap('4 bags', 6.5))]);

  T('g1-ordinal', () => [
    S('Three runners cross the finish line. The first runner wins gold, the second wins silver, and the third wins bronze.', X.tiles([['🥇', '1st', 'first'], ['🥈', '2nd', 'second'], ['🥉', '3rd', 'third']], { gap: 1.2 })),
    S('Ordinal numbers tell us the place in a line. Here the fourth child is fourth in the queue, and the fifth child is last.', X.tiles([['🧒', '1st'], ['👧', '2nd'], ['👦', '3rd'], ['🧒', '4th'], ['👧', '5th']], { gap: .8 })),
    S('Learn the endings: first, second and third are special. After that, we add t h: fourth, fifth, sixth.', X.chips(['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'], { gap: .55, col: c.Y })),
    S('Five tells us how many cats there are. Fifth tells us which cat. They are not the same thing.', X.stack(X.mix([['🐱', 5]], { gap: .3 }), X.cap('five cats: how many', 2), X.cap('the fifth cat: which one', 3.5)))]);

  T('g1-money', () => [
    S('These are our coins: a one pence, a two pence, a five pence and a ten pence. The number on a coin tells us its value.', X.coins([['1p'], ['2p'], ['5p'], ['10p']], { gap: 1 })),
    S('How much money is this? Start with the biggest coin: ten pence. Add five more to make fifteen. Then add two to make seventeen.', X.stack(X.coins([['10p'], ['5p'], ['2p']], { gap: 1.4 }), V.eq(['10', '+', '5', '+', '2', '=', '17p'], 3))),
    S('A five pence coin is only one coin, but it is worth five pennies. We count the value, not the number of coins.', X.row(X.coins([['5p']]), X.big('=', 1), X.coins([['1p'], ['1p'], ['1p'], ['1p'], ['1p']], { gap: .5, per: 5, from: 1.5 }))),
    S('Which two coins make seven pence? Try five pence and two pence. Five plus two is seven.', X.stack(X.coins([['5p'], ['2p']], { gap: 1 }), V.eq(['5p', '+', '2p', '=', '7p'], 2)))]);

  T('g1-sides', () => [
    S('A side is a straight edge of a flat shape. Let’s count the sides of a triangle: one, two, three.', X.regular(3, { col: c.P })),
    S('A square has four sides, a pentagon has five, and a hexagon has six. Count each one as you go.', X.row(X.regular(4, { col: c.K }), X.regular(5, { col: c.B, from: 2.5 }), X.regular(6, { col: c.G, from: 5 }))),
    S('A circle is different. It has no straight sides at all. It has one curved edge.', X.shapes(['circle'], { names: ['no straight sides'] })),
    S('Count the sides to name the shape. Three sides is a triangle, four sides is a square or rectangle, five is a pentagon, and six is a hexagon.', X.shapes(['triangle', 'square', 'pentagon', 'hexagon'], { names: ['3 sides', '4 sides', '5 sides', '6 sides'], gap: 1 }))]);

  T('g1-solids', () => [
    S('Solid shapes are things you can pick up and hold. Here are a cube, a sphere, a cylinder and a cone.', X.tiles([['🎲', 'cube', '6 flat faces'], ['⚽', 'sphere', 'no flat faces'], ['🥫', 'cylinder', '2 flat faces'], ['🍦', 'cone', '1 point']], { gap: 1.1 })),
    S('A box shape is called a cuboid. Its flat sides are called faces. Count them: a cuboid has six faces.', X.cuboid(2, 1.2, 1, { hi: 'face' })),
    S('Shapes with curved parts can roll, like a ball or a can. Shapes with only flat faces slide and stack.', X.tiles([['⚽', 'rolls'], ['🥫', 'rolls and stacks'], ['📦', 'stacks and slides']], { gap: 1.2 })),
    S('Look around your home. A dice is a cube, a tin is a cylinder, and a cereal box is a cuboid.', X.tiles([['🎲', 'dice', 'cube'], ['🥫', 'tin', 'cylinder'], ['📦', 'box', 'cuboid']], { gap: 1 }))]);

  T('g1-position', () => [
    S('Left and right depend on which way you are facing. Here are three toys in a row: a car, a bear and a balloon.', X.cards(['🚗', '🐻', '🎈'], { gap: .8 })),
    S('The bear is between the car and the balloon. The car is on the left of the bear, and the balloon is on the right.', X.stack(X.cards(['🚗', '🐻', '🎈'], { gap: .1, hi: 1 }), X.cap('🚗 is left of 🐻   ·   🎈 is right of 🐻', 1.2))),
    S('Now look up and down. The star is above the bear, and the ball is below the bear.', X.stack(em('⭐', 0), em('🐻', 1), em('⚽', 2), X.cap('above  ·  middle  ·  below', 3))),
    S('Next to, in front of, behind: these words tell us exactly where something is.', X.chips(['next to', 'in front of', 'behind', 'on top of', 'under'], { gap: .7 }))]);

  T('g1-measure', () => [
    S('We can compare how long things are. The pencil is longer than the crayon, and the crayon is shorter.', X.svg(560, 110, X.rect(20, 14, 460, 26, { fill: c.P, i: 0 }) + X.txt(500, 33, 'longer', { a: 'start', s: 16, f: c.P, i: .8 }) + X.rect(20, 62, 250, 26, { fill: c.K, i: 1 }) + X.txt(290, 81, 'shorter', { a: 'start', s: 16, f: c.K, i: 1.8 }))),
    S('We can compare how heavy things are. The elephant is heavier than the mouse, and the mouse is lighter.', X.tiles([['🐘', 'heavier'], ['🐭', 'lighter']], { gap: 1.2 })),
    S('We can compare how much a container holds. The full jug holds more water than the jug that is half full.', X.row(X.jug(4, 1, 4, { label: 'full' }), X.jug(4, 1, 2, { label: 'half', from: 1 }))),
    S('Longer, shorter, heavier, lighter, holds more, holds less. These words help us compare.', X.chips(['longer', 'shorter', 'heavier', 'lighter', 'holds more', 'holds less'], { gap: .6 }))]);

  T('g1-calendar', () => [
    S('A week has seven days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.', X.chips(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], { gap: .7 })),
    S('A year has twelve months, and they always come in the same order.', X.chips(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], { gap: .45, col: c.K })),
    S('Here is a month on a calendar. Each box is one day, and every row is one week.', X.calendar('January', 3, 31, { hi: [1], gap: .1 })),
    S('Yesterday was the day before today. Tomorrow is the day after today.', X.cards(['Yesterday', 'TODAY', 'Tomorrow'], { sep: '➜', gap: 1.1, hi: 1, sm: 1 }))]);

  T('g1-pictogram', () => [
    S('A pictogram uses pictures to show information. Here we asked children which pet they have.', X.pict([['Cats', 3, '🐱'], ['Dogs', 5, '🐶'], ['Fish', 2, '🐟']], { gap: .35 })),
    S('Count the pictures in each row. Dogs has five pictures, so five children have a dog.', X.stack(X.pict([['Cats', 3, '🐱'], ['Dogs', 5, '🐶'], ['Fish', 2, '🐟']], { gap: .12 }), X.cap('Dogs: 5 pictures', 1.5))),
    S('The row with the most pictures is the most popular. Dogs are the most popular pet. Fish are the least popular.', X.stack(X.cap('most: dogs 🐶', 0), X.cap('least: fish 🐟', 1.2))),
    S('To find how many altogether, add every row: three, plus five, plus two makes ten.', V.eq(['3', '+', '5', '+', '2', '=', '10'], 0))]);

  T('g1-likely', () => [
    S('Some things are certain, which means they will definitely happen. The sun will rise tomorrow.', X.stack(em('🌅', 0), X.cap('certain: it will happen', 1.2))),
    S('Some things are impossible. A pig can not fly, so that will never happen.', X.stack(em('🐖', 0), X.cap('impossible', 1.2))),
    S('Here is a bag with nine red balls and one blue ball. If you pick without looking, red is likely and blue is unlikely.', X.stack(X.mix([['🔴', 9], ['🔵', 1]], { gap: .3 }), X.cap('red: likely   ·   blue: unlikely', 3.5))),
    S('Let’s put the four words on a line, from impossible to certain.', X.pscale([[0, 'impossible', c.K], [.33, 'unlikely', c.O], [.66, 'likely', c.G], [1, 'certain', c.B]], { from: .3 }))]);

  T('g1-oddeven', () => [
    S('Even numbers can be shared into pairs with nothing left over. Eight stars make four pairs.', X.row(...[0, 1, 2, 3].map(k => X.stack(X.mix([['⭐', 2]], { from: k * 1.2 }))))),
    S('Odd numbers always have one left over. Seven stars make three pairs and one lonely star.', X.row(...[0, 1, 2].map(k => X.stack(X.mix([['⭐', 2]], { from: k * 1.2 }))), X.stack(X.mix([['🌟', 1]], { from: 4.2 })), X.cap('left over!', 5))),
    S('There is a quick way to tell. Look at the last digit. Even numbers end in 0, 2, 4, 6 or 8.', X.stack(X.cap('even numbers end in', 0), X.chips([0, 2, 4, 6, 8], { gap: .5, col: c.G }))),
    S('Odd numbers end in 1, 3, 5, 7 or 9. So 17 is odd and 20 is even.', X.stack(X.cap('odd numbers end in', 0), X.chips([1, 3, 5, 7, 9], { gap: .5, col: c.K }), X.cap('17 is odd   ·   20 is even', 3.5)))]);

  T('g1-add20', () => [
    S('Let’s add eight and five. Start at eight on the number line, and jump on five.', X.nl(0, 20, { jumps: [[8, 13, '+5']], marks: [[8, c.Y], [13, c.K]] })),
    S('Here is a trick: make ten first. Eight needs two more to make ten. Then there are three left to add.', V.eq(['8 + 2 = 10', '➜', '10 + 3 = 13'], 0)),
    S('Now taking away. We have twelve apples, and five are eaten. Cross out five and count what is left.', X.stack(V.items(12, '🍎', { gone: 5, gap: .5 }), X.cap('12 − 5 = 7', 6))),
    S('We can count back on the number line, too. Thirteen take away four: count back four to land on nine.', X.nl(0, 20, { jumps: [[13, 9, '−4']], marks: [[13, c.Y], [9, c.K]] }))]);

  T('g1-estimate', () => [
    S('To estimate means to make a good guess without counting every one. Here are ten marbles to help us.', X.stack(X.mix([['🔵', 10]], { gap: .2 }), X.cap('this is 10', 2.5))),
    S('Now look at this group. It looks like about two tens. So we can estimate about twenty.', X.stack(X.mix([['🔵', 19]], { gap: .15 }), X.cap('about 20?', 3.2))),
    S('Let’s count to check: there are nineteen marbles. Our estimate of twenty was very close.', V.items(19, '🔵', { nums: false, gap: .15 }) + X.cap('exactly 19', 3.5)),
    S('A good estimate is close to the real number, but it does not have to be exact.', X.stack(X.big('estimate ≈ 20', 0), X.big('count = 19', 1)))]);

  T('g1-turnshape', () => [
    S('Some shapes are flat, like a square or a circle. Some shapes are solid, like a cube or a ball.', X.tiles([['🟥', 'square', 'flat'], ['🔵', 'circle', 'flat'], ['🧊', 'cube', 'solid'], ['⚽', 'ball', 'solid']], { gap: 1 })),
    S('A flat shape lives on paper. A solid shape is something you can hold in your hand.', X.stack(X.cap('flat: you can draw it', 0), X.cap('solid: you can hold it', 1.5))),
    S('A turn can be a quarter turn, which is a corner, a half turn, which is a straight line, or a whole turn all the way round.', X.row(X.angle(90, { name: 'quarter turn', label: '¼' }), X.angle(180, { name: 'half turn', label: '½', from: 2.2 }))),
    S('If you face the door and make a half turn, you will face the other way.', X.cards(['🚪', '🔄', '🧍'], { gap: 1, sep: '➜' }))]);

  T('g1-tools', () => [
    S('Different jobs need different tools. A ruler measures length, scales measure how heavy something is, and a jug measures how much it holds.', X.tiles([['📏', 'ruler', 'length'], ['⚖️', 'scales', 'how heavy'], ['🥛', 'jug', 'how much it holds'], ['⏱️', 'timer', 'time']], { gap: 1.2 })),
    S('Let’s measure a pencil with a ruler. Line up the end of the pencil with zero, then read the number at the other end.', X.scalebar(0, 10, { major: 1, sub: 10, bar: 7, point: 7, label: '7 cm', from: 0 })),
    S('The pencil is seven centimetres long. We write that as seven c m.', X.big('7 cm', 0)),
    S('Ask yourself: what am I measuring? Then pick the matching tool.', X.table(['I am measuring…', 'I use…'], [['length', '📏 ruler'], ['how heavy', '⚖️ scales'], ['how much it holds', '🥛 jug'], ['time', '⏱️ clock']], { gap: .9 }))]);
})();
