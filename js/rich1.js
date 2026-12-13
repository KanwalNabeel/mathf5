/* Grade 1 (Stage 1): full unit coverage with rich explanations and animated mini lessons. */
(() => {
  const V = M.V, T = (id, s, title, learn, fam, params, lesson) => ({ id, s, title, learn, fam, params: params || {}, lesson: lesson || { type: 'worked' } }), L = (type, o) => Object.assign({ type }, o || {});
  const clock = (h, m = 0) => `<div class="vclock">${M.clockSVG(h, m).replace('width="140" height="140"', 'width="220" height="220"')}</div>`;
  const row = (arr, d = 0) => `<div class="grp">${arr.map((e, k) => `<span class="itm" style="--i:${d + k * .5}">${e}</span>`).join('')}</div>`;

  const topics = [
    T('g1-count', 'n', 'Counting to 20', 'Numbers go in a fixed order, and each number is one more than the one before it.', 'count', { max: 20 }, L('numberline', { max: 20, mode: 'count' })),
    T('g1-hundred', 'n', 'Counting to 100', 'After 9 comes 10, and the tens go 10, 20, 30… all the way to 100.', 'count', { max: 100 }, L('numberline', { min: 0, max: 100, mode: 'count' })),
    T('g1-words', 'n', 'Number words', 'Every number has a name written in letters: 1 is “one”, 2 is “two”.', 'k1', { mode: 'numwords' }),
    T('g1-order', 'n', 'Putting numbers in order', 'To order numbers, find the smallest first, then the next smallest, and carry on.', 'k1', { mode: 'order' }, L('numberline', { max: 20, mode: 'count' })),
    T('g1-compare', 'n', 'Bigger and smaller', 'The number that comes later when you count is the bigger one.', 'compare', { type: 'int', max: 20 }, L('numberline', { max: 20, mode: 'count' })),
    T('g1-teens', 'n', 'Tens and ones (teen numbers)', 'A teen number is one ten plus some ones. 14 is 1 ten and 4 ones.', 'k1', { mode: 'teens' }, L('blocks', { places: 2 })),
    T('g1-add', 'n', 'Adding within 10', 'Adding means joining groups together to find how many altogether.', 'add', { min: 0, max: 10 }, L('numberline', { max: 10, mode: 'add' })),
    T('g1-sub', 'n', 'Taking away within 10', 'Taking away means starting with a group and removing some. What is left?', 'sub', { max: 10 }, L('numberline', { max: 10, mode: 'sub' })),
    T('g1-bonds', 'n', 'Number bonds to 10', 'Two numbers that join to make 10 are partners. 3 and 7 are partners.', 'missing', { total: 10 }, L('tenframe')),
    T('g1-double', 'n', 'Doubles and halves', 'Double means two lots of the same number. Half means sharing into two equal groups.', 'k1', { mode: 'dbl' }, L('array')),
    T('g1-share', 'n', 'Sharing and grouping', 'Sharing deals things out equally. Grouping makes equal groups from a big pile.', 'k1', { mode: ['sharing', 'grouping'] }, L('share')),
    T('g1-skip', 'n', 'Counting in 2s, 5s and 10s', 'Skip counting jumps the same amount each time, so you can count big groups quickly.', 'seq', { steps: [2, 5, 10] }, L('numberline', { max: 50, mode: 'skip' })),
    T('g1-ordinal', 'n', '1st, 2nd, 3rd: positions', 'Ordinal numbers tell you the position of something: first, second, third.', 'k1', { mode: ['ordinal', 'ordrace'] }),
    T('g1-quarter', 'n', 'Halves and quarters', 'A half is one of two equal parts. A quarter is one of four equal parts.', 'k1', { mode: 'quarter' }, L('fraction', { d: 4 })),
    T('g1-money', 'n', 'Coins and money', 'Coins have values. Add the values to find the total.', 'k1', { mode: 'coins' }),
    T('g1-pattern', 'a', 'Repeating patterns', 'A pattern repeats in the same order. Spot the part that repeats and you can predict what comes next.', 'k1', { mode: 'pattern' }),
    T('g1-shapes', 'g', 'Flat shapes', 'Flat shapes have sides and corners. Count the straight sides to tell them apart.', 'k1', { mode: ['sortShape'] }),
    T('g1-sides', 'g', 'How many sides?', 'A triangle has 3 sides, a square and rectangle have 4, a pentagon has 5.', 'geom', { mode: 'shape2d' }),
    T('g1-solids', 'g', 'Solid shapes', 'Solid shapes take up space. Some roll, some stack, some do both.', 'k1', { mode: 'solid' }),
    T('g1-position', 'g', 'Left, right and between', 'Words like left, right and between tell us where things are.', 'k1', { mode: 'position' }),
    T('g1-measure', 'g', 'Longer, heavier, holds more', 'We compare things by their length, weight and how much they hold.', 'k1', { mode: 'compareMeasure' }),
    T('g1-clock', 'g', 'Telling the time: o’clock', 'When the long hand points straight up at 12, it is an o’clock time. The short hand tells the hour.', 'geom', { mode: 'clock', kinds: ['00'] }, L('clock')),
    T('g1-calendar', 'g', 'Days and months', 'There are 7 days in a week and 12 months in a year, always in the same order.', 'k1', { mode: 'calendar' }),
    T('g1-tally', 's', 'Tally marks', 'Tally marks count things quickly. Four lines and a slash make a group of five.', 'k1', { mode: 'tally' }),
    T('g1-pictogram', 's', 'Pictograms', 'A pictogram uses pictures to show how many. Count the pictures to compare groups.', 'k1', { mode: 'pictogram' }),
    T('g1-likely', 's', 'Certain, likely, unlikely, impossible', 'Some things will definitely happen, some might, and some can never happen.', 'k1', { mode: 'likely' }),
  ];

  const R = M.rich;
  R['g1-count'] = {
    icon: '🔢', life: 'You count the stairs, your toys, the candles on a birthday cake, and how many friends are at the park.',
    why: 'Counting always goes in the same order. If you count each thing once and only once, the last number you say is how many there are.',
    play: 'Drag the slider to pick a number. Look at what comes just before it and just after it.',
    mistake: 'Don’t count the same thing twice, and don’t skip one. Touch or move each object as you count it.',
    recap: ['Numbers go in order: 1, 2, 3, 4…', 'Each number is one more than the number before it.', 'The last number you say tells you how many there are.'], words: ['count', 'one more', 'one less', 'number line'],
    scene: () => [
      { say: 'Let’s count the apples. Point at each one and say one number.', html: V.items(7, '🍎') },
      { say: 'One. Two. Three. Four. Five. Six. Seven.', html: V.items(7, '🍎', { nums: true, gap: 1.3 }), ms: 10500 },
      { say: 'The last number we say tells us how many. There are seven apples!', html: V.items(7, '🍎') + V.big('7 apples', 0.5) },
      { say: 'Every number is one more than the one before. Six, seven, eight. Eight is one more than seven.', html: V.line(0, 10, { dots: [[6, '#6C4CF1'], [7], [8, '#E0457B']] }) }],
  };
  R['g1-hundred'] = {
    icon: '💯', life: 'Page numbers in a book, the numbers on a bus, and the age of a very old tree all go past twenty.',
    why: 'After 9 we start a new ten. The tens are 10, 20, 30, 40, 50, 60, 70, 80, 90 and then 100. The pattern repeats each time.',
    play: 'Slide along the number line to 100. Notice that each new ten starts after a 9.',
    mistake: 'After 29 comes 30, not 210. When you reach 9 in the ones place, add one ten and start again from zero.',
    recap: ['Count in tens: 10, 20, 30… 100.', 'After 9 ones, we make a new ten.', '100 is ten tens.'], words: ['tens', 'hundred', 'next number'],
  };
  R['g1-words'] = {
    icon: '🔤', life: 'Birthday cards, recipes and story books use number words like “seven” and “twelve”.',
    why: 'Numbers have two ways to be written: with digits (7) and with letters (seven). They mean the same amount.',
    play: 'Try counting up and say each number word out loud.',
    mistake: 'Some words look nothing like their number: eleven and twelve are special. Learn them as their own words.',
    recap: ['Digits and words show the same number.', 'Eleven and twelve are special words.', 'Thirteen to nineteen end in “teen”.'], words: ['digit', 'word', 'teen'],
  };
  R['g1-order'] = {
    icon: '📶', life: 'Runners line up from first to last. Books on a shelf can go from thinnest to thickest.',
    why: 'Numbers further to the right on a number line are bigger. So smallest to biggest means reading the line from left to right.',
    play: 'Move the number along the line. Left is smaller, right is bigger.',
    mistake: 'Smallest first means start with the smallest. Biggest first means start with the biggest. Read the question twice.',
    recap: ['Left on the number line is smaller, right is bigger.', 'Smallest first: go from left to right.', 'Biggest first: go from right to left.'], words: ['order', 'smallest', 'biggest'],
  };
  R['g1-compare'] = {
    icon: '⚖️', life: 'Who has more stickers? Which bag is bigger? We compare numbers all the time.',
    why: 'If you count to a number later than another, it is bigger. 8 comes after 5, so 8 is bigger than 5.',
    play: 'Pick two numbers and see which is further along the line.',
    mistake: 'A bigger number is not always a bigger-looking written number. Compare the quantity, not the shape of the digit.',
    recap: ['Bigger = later when counting.', 'Smaller = earlier when counting.', 'Equal means the same amount.'], words: ['bigger', 'smaller', 'equal', 'more', 'fewer'],
    scene: () => [
      { say: 'Who has more apples? The red group or the blue group?', html: `<div class="two">${V.items(5, '🍎')}${V.items(8, '🍏', { from: 3 })}</div>` },
      { say: 'Line them up and match them one to one. The blue row goes on longer, so it has more.', html: `<div class="two">${V.items(5, '🍎')}${V.items(8, '🍏', { from: 0 })}</div>${V.big('8 is more than 5', 2)}` },
      { say: 'On the number line, 8 is further right than 5. Bigger numbers are further to the right.', html: V.line(0, 10, { dots: [[5, '#E0457B'], [8, '#6C4CF1']], jumps: [[5, 8]] }) }],
  };
  R['g1-teens'] = {
    icon: '🧱', life: 'A pack of ten pencils plus 4 loose ones makes 14 pencils.',
    why: 'When we have ten ones, we swap them for one ten. A teen number is 1 ten and some extra ones.',
    play: 'Change the tens and ones blocks and watch the number change.',
    mistake: '1 ten and 4 ones is 14, not 41. The ten goes first, the ones go second.',
    recap: ['10 ones make 1 ten.', 'Teen numbers = 1 ten + some ones.', '14 is 1 ten and 4 ones.'], words: ['ten', 'ones', 'teen'],
    scene: () => [
      { say: 'Here are fourteen cubes. That is a lot to count one by one.', html: V.items(14, '🟦', { gap: .5 }) },
      { say: 'Let’s join ten of them into one long stick. That is one ten.', html: `<div class="grp"><span class="itm big-stick" style="--i:0">🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦</span></div>${V.items(4, '🟦', { from: 2 })}` },
      { say: 'One ten and four ones. Ten and four make fourteen!', html: V.eq(['1 ten', '+', '4 ones', '=', '14'], 0.5) }],
  };
  R['g1-add'] = {
    icon: '➕', life: 'You have 3 sweets and your friend gives you 2 more. How many do you have now?',
    why: 'Adding puts two groups together. You can count all of them, or start from the bigger group and count on.',
    play: 'Choose a start number and how many to add. Jump along the number line.',
    mistake: 'When counting on, don’t count the number you start on. For 3 + 2, start at 3 and say 4, 5.',
    recap: ['Adding joins groups together.', 'Start from the bigger number and count on.', '3 + 2 = 2 + 3. The order doesn’t matter.'], words: ['add', 'plus', 'altogether', 'total', 'equals'],
    scene: () => [
      { say: 'You have three apples.', html: V.items(3, '🍎') },
      { say: 'Your friend gives you two more.', html: `<div class="grp">${V.items(3, '🍎').replace('<div class="grp">', '').replace('</div>', '')}${Array.from({ length: 2 }, (_, k) => `<span class="itm" style="--i:${k + 1}">🍐</span>`).join('')}</div>` },
      { say: 'Put them all together and count. Three plus two makes five.', html: V.items(5, '🍎') + V.eq(['3', '+', '2', '=', '5'], 0.5) },
      { say: 'A quick way: start at the big number, three, and jump forward two. Four, five. We land on five!', html: V.line(0, 10, { jumps: [[3, 4], [4, 5]], dots: [[3, '#6C4CF1'], [5, '#E0457B']] }) }],
  };
  R['g1-sub'] = {
    icon: '➖', life: 'You have 7 cookies and eat 3. How many are left?',
    why: 'Taking away removes some from a group. What is left is the answer. On a number line, you jump backwards.',
    play: 'Choose a start number and how many to take away. Jump backwards along the line.',
    mistake: 'Taking away makes the number smaller. If your answer is bigger than where you started, something went wrong.',
    recap: ['Taking away makes a group smaller.', 'Count back on the number line.', '7 − 3 = 4.'], words: ['take away', 'minus', 'left', 'fewer'],
    scene: () => [
      { say: 'There are seven cookies.', html: V.items(7, '🍪') },
      { say: 'Now someone eats three of them. We take three away.', html: V.items(7, '🍪', { gone: 3 }), ms: 6000 },
      { say: 'Count what is left. Four cookies. Seven minus three equals four.', html: V.items(4, '🍪') + V.eq(['7', '−', '3', '=', '4'], 0.5) },
      { say: 'On a number line, start at seven and jump back three. Six, five, four.', html: V.line(0, 10, { jumps: [[7, 6], [6, 5], [5, 4]], dots: [[7, '#6C4CF1'], [4, '#E0457B']], color: '#E0457B' }) }],
  };
  R['g1-bonds'] = {
    icon: '🤝', life: 'If you have 10 sweets and 4 are in your pocket, 6 must be in your hand.',
    why: 'Ten is made of two parts. When one part grows, the other shrinks by the same amount. That is why the pairs always add to 10.',
    play: 'Slide the counters on the ten frame. See both parts change.',
    mistake: 'Always check: add your two numbers and see if you get 10.',
    recap: ['Partners of 10: 1+9, 2+8, 3+7, 4+6, 5+5.', 'If you know one part, take it away from 10.', 'Learn these by heart. They help every sum!'], words: ['partner', 'bond', 'ten frame'],
    scene: () => [
      { say: 'A ten frame has room for ten counters. Here are three purple counters.', html: V.frame(3) },
      { say: 'The empty spaces are filled with pink counters. There are seven pink ones.', html: V.frame(3) + V.big('3 + 7 = 10', 3) },
      { say: 'Let’s try another. Six purple and four pink. Six plus four also makes ten.', html: V.frame(6) + V.big('6 + 4 = 10', 3) }],
  };
  R['g1-double'] = {
    icon: '👯', life: 'Two socks make a pair. Two shoes, two eyes, two hands: all doubles of one!',
    why: 'Double means add a number to itself. Half is the opposite: split into two equal groups. Doubling and halving undo each other.',
    play: 'Make groups of equal rows and see the total.',
    mistake: 'Half of a number is not the same as the number minus 2. Share it equally into two groups.',
    recap: ['Double 4 = 4 + 4 = 8.', 'Half of 8 = 4.', 'Doubling and halving are opposites.'], words: ['double', 'half', 'twice'],
    scene: () => [
      { say: 'Here are four balls. To double, we get the same number again.', html: V.items(4, '⚽') },
      { say: 'Four balls and four more balls. Double four is eight.', html: `${V.items(4, '⚽')}${V.items(4, '🏀', { from: 3 })}` + V.eq(['4', '+', '4', '=', '8'], 5) },
      { say: 'Half works backwards. Share eight balls into two equal groups. Four in each group.', html: `<div class="two">${V.items(4, '⚽')}${V.items(4, '🏀', { from: 1 })}</div>${V.big('Half of 8 is 4', 3)}` }],
  };
  R['g1-share'] = {
    icon: '🍪', life: 'Dealing cards, sharing sweets and handing out paper all need equal sharing.',
    why: 'Sharing means each person gets the same amount. Deal one at a time until all are gone. This is the idea of division.',
    play: 'Choose how many to share and how many groups. See if any are left over.',
    mistake: 'Equal means the same. If one friend gets more, it is not fair sharing!',
    recap: ['Share things equally, one at a time.', 'Grouping: make equal groups from a big pile.', '12 shared between 3 gives 4 each.'], words: ['share', 'equal', 'group', 'each'],
  };
  R['g1-skip'] = {
    icon: '🦘', life: 'Counting shoes in twos, fingers on hands in fives, and coins in tens saves time.',
    why: 'Skip counting is repeated adding. Counting in twos means adding 2 each time. It is how multiplication begins.',
    play: 'Change the jump size and watch the dots land on the number line.',
    mistake: 'Keep the jumps the same size. If you jump 2, then 3, then 2, it’s not skip counting.',
    recap: ['2s: 2, 4, 6, 8, 10', '5s: 5, 10, 15, 20', '10s: 10, 20, 30, 40'], words: ['skip count', 'jump', 'pattern'],
    scene: () => [
      { say: 'Let’s count in twos. We jump two spaces each time.', html: V.line(0, 20, { jumps: [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10]], dots: [[0, '#6C4CF1'], [10, '#E0457B']] }), ms: 8000 },
      { say: 'Two, four, six, eight, ten. Counting in twos is quick!', html: V.line(0, 20, { jumps: [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10], [10, 12], [12, 14]], dots: [[14, '#E0457B']] }), ms: 7000 },
      { say: 'Now count in fives. Five, ten, fifteen, twenty. Look at the last digit: it is always five or zero.', html: V.line(0, 20, { jumps: [[0, 5], [5, 10], [10, 15], [15, 20]], dots: [[20, '#E0457B']], color: '#F0742B' }), ms: 8500 }],
  };
  R['g1-ordinal'] = {
    icon: '🏅', life: 'The winner of a race comes first. The next runner is second, then third.',
    why: 'Ordinal words tell the place in a line. They end with st, nd, rd or th: 1st, 2nd, 3rd, 4th.',
    play: 'Count along and say each position.',
    mistake: 'First is not the same as one. “1” says how many, “1st” says which place.',
    recap: ['1st, 2nd, 3rd, 4th, 5th…', 'Ordinal numbers say the place, not the amount.', 'Start counting from the beginning of the line.'], words: ['first', 'second', 'third', 'last'],
  };
  R['g1-quarter'] = {
    icon: '🍕', life: 'Cut a pizza into two pieces, each is a half. Cut it again, and you have quarters.',
    why: 'To be a half or a quarter, the parts must be exactly equal in size. Two halves make a whole. Four quarters make a whole.',
    play: 'Change the number of equal parts and shade some.',
    mistake: 'Parts must be equal. Two unequal pieces are not halves.',
    recap: ['Half = 1 of 2 equal parts.', 'Quarter = 1 of 4 equal parts.', '2 halves or 4 quarters make one whole.'], words: ['half', 'quarter', 'whole', 'equal parts'],
    scene: () => [
      { say: 'Here is a whole pizza.', html: '<svg viewBox="0 0 200 170" class="vsvg"><circle class="enter" cx="100" cy="85" r="64" fill="#F6C066" stroke="currentColor" stroke-width="4"/></svg>' },
      { say: 'Cut it into two equal parts. Each part is a half.', html: '<svg viewBox="0 0 200 170" class="vsvg"><circle cx="100" cy="85" r="64" fill="#F6C066" stroke="currentColor" stroke-width="4"/><line class="edge" style="--i:0" x1="100" y1="21" x2="100" y2="149" stroke="currentColor" stroke-width="4" pathLength="1"/><path class="enter" style="--i:1" d="M100 21 A64 64 0 0 1 100 149 Z" fill="#E0457B" opacity=".6"/></svg>' + V.big('½', 1.5) },
      { say: 'Cut each half again. Now there are four equal parts. Each part is a quarter.', html: '<svg viewBox="0 0 200 170" class="vsvg"><circle cx="100" cy="85" r="64" fill="#F6C066" stroke="currentColor" stroke-width="4"/><line x1="100" y1="21" x2="100" y2="149" stroke="currentColor" stroke-width="4"/><line class="edge" style="--i:0" x1="36" y1="85" x2="164" y2="85" stroke="currentColor" stroke-width="4" pathLength="1"/><path class="enter" style="--i:1" d="M100 85 L100 21 A64 64 0 0 1 164 85 Z" fill="#6C4CF1" opacity=".6"/></svg>' + V.big('¼', 1.5) }],
  };
  R['g1-money'] = {
    icon: '🪙', life: 'When you buy something small at a shop, you pay with coins.',
    why: 'Each coin has a value: 1p, 2p, 5p, 10p. Adding the values gives the total. Start with the biggest coin to make it easy.',
    play: 'Practise counting groups of coins.',
    mistake: 'A 5p coin is worth 5 pennies, even though it is only one coin. Count the value, not the number of coins.',
    recap: ['1p, 2p, 5p, 10p are coins.', 'Count the biggest coins first.', 'Add the values to get the total.'], words: ['coin', 'penny', 'value', 'total'],
  };
  R['g1-pattern'] = {
    icon: '🎨', life: 'Zebra stripes, tiles on a floor and beads on a necklace follow patterns.',
    why: 'A pattern has a core that repeats again and again. Find the core, then you can say what comes next forever.',
    play: 'Look for the part that repeats.',
    mistake: 'Don’t just look at the last item. Find the whole part that repeats.',
    recap: ['A pattern repeats.', 'Find the core (the part that repeats).', 'Carry it on to predict the next item.'], words: ['pattern', 'repeat', 'next'],
    scene: () => [
      { say: 'Look at this pattern. Red, blue, red, blue, red…', html: row(['🔴', '🔵', '🔴', '🔵', '🔴', '❓']) },
      { say: 'The part that repeats is red, blue. That is the core.', html: row(['🔴', '🔵']) + V.big('core: 🔴🔵', 1) },
      { say: 'So what comes next? After red comes blue!', html: row(['🔴', '🔵', '🔴', '🔵', '🔴', '🔵']) }],
  };
  R['g1-shapes'] = {
    icon: '🔺', life: 'Windows, plates, road signs and books all have flat shapes.',
    why: 'Shapes are named by their sides and corners. A triangle has 3, a square 4, a pentagon 5. A circle has one curved edge and no corners.',
    play: 'Count the sides of each shape.',
    mistake: 'A square and a rectangle both have 4 sides. A square’s sides are all equal.',
    recap: ['Triangle: 3 sides.', 'Square and rectangle: 4 sides.', 'Circle: no straight sides.'], words: ['side', 'corner', 'triangle', 'square', 'circle'],
    scene: () => [
      { say: 'This is a triangle. Let’s count its sides: one, two, three. A triangle has three sides.', html: V.shape([[100, 20], [170, 140], [30, 140]]), ms: 7000 },
      { say: 'This is a square. One, two, three, four. A square has four equal sides.', html: V.shape([[50, 30], [150, 30], [150, 130], [50, 130]]), ms: 8000 },
      { say: 'A circle has no straight sides. It is round all the way.', html: '<svg viewBox="0 0 200 170" class="vsvg"><circle class="enter" cx="100" cy="85" r="60" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="6"/></svg>' + V.big('0 straight sides', 1) }],
  };
  R['g1-sides'] = { icon: '✏️', life: 'Count the sides of a stop sign, a door or a slice of toast.', why: 'The number of sides gives the shape its name: tri means 3, quad means 4, penta means 5.', play: 'Count each side carefully, starting from one corner.', mistake: 'Start at a corner and go round. Mark where you started.', recap: ['Triangle 3, square 4, pentagon 5, hexagon 6.', 'Count round the edge once.'], words: ['side', 'corner', 'edge'] };
  R['g1-solids'] = {
    icon: '🎲', life: 'A football, a dice, a tin of beans and an ice-cream cone are all solid shapes.',
    why: 'Solids have faces, edges and corners (or curved surfaces). A sphere rolls everywhere. A cube has 6 flat faces. A cylinder rolls one way and stacks. A cone has a point.',
    play: 'Think: does it roll? Does it stack?',
    mistake: 'A square is flat. A cube is solid. Don’t mix them up.',
    recap: ['Sphere: round like a ball.', 'Cube: 6 square faces.', 'Cylinder: two circles and a curved side.', 'Cone: a circle and a point.'], words: ['sphere', 'cube', 'cylinder', 'cone', 'cuboid'],
  };
  R['g1-position'] = {
    icon: '🧭', life: 'We use left and right to tell a friend which way to walk or where to find a toy.',
    why: 'Left and right depend on which way you face. When you read, you go from left to right.',
    play: 'Imagine each item and say its place.',
    mistake: 'Left and right swap if the person faces you. Think from the point of view of the one in the picture.',
    recap: ['Left, right, between, next to, behind, in front.', 'Reading goes from left to right.'], words: ['left', 'right', 'between', 'next to'],
  };
  R['g1-measure'] = {
    icon: '📏', life: 'A tall tree, a heavy bag and a full cup are all measures we compare every day.',
    why: 'We compare length (longer, shorter), weight (heavier, lighter) and capacity (holds more, holds less) by lining things up or feeling their weight.',
    play: 'Think about each pair and decide.',
    mistake: 'Bigger doesn’t always mean heavier. A big balloon is lighter than a small stone!',
    recap: ['Length: longer or shorter.', 'Weight: heavier or lighter.', 'Capacity: holds more or holds less.'], words: ['longer', 'shorter', 'heavier', 'lighter', 'capacity'],
  };
  R['g1-clock'] = {
    icon: '🕒', life: 'School starts at a certain time and dinner is at another. A clock tells you when.',
    why: 'The short hand points to the hour. The long hand points to the minutes. At o’clock, the long hand is on 12.',
    play: 'Move the hour and see the short hand move.',
    mistake: 'Don’t mix up the hands. The short, fat one is the hour hand.',
    recap: ['Long hand on 12 = o’clock.', 'Short hand shows the hour.', '3 o’clock: short hand on 3.'], words: ['hour', 'o’clock', 'hand'],
    scene: () => [
      { say: 'A clock has two hands. The short hand tells the hour. The long hand tells the minutes.', html: clock(3) },
      { say: 'When the long hand points straight up at twelve, it is an o’clock time.', html: clock(3) + V.big('long hand on 12', 1) },
      { say: 'The short hand is on three. So it is three o’clock!', html: clock(3) + V.big('3:00', 0.5) },
      { say: 'Now the short hand is on seven. It is seven o’clock.', html: clock(7) + V.big('7:00', 0.5) }],
  };
  R['g1-calendar'] = {
    icon: '📅', life: 'Birthdays, holidays and school days all live on a calendar.',
    why: 'Days repeat every week in the same order. Months repeat every year. Knowing the order lets you say what comes next.',
    play: 'Say the days in order, then the months.',
    mistake: 'The week starts on Monday here, and Saturday and Sunday are the weekend.',
    recap: ['7 days in a week.', '12 months in a year.', 'Weekend = Saturday and Sunday.'], words: ['week', 'month', 'year', 'weekend'],
  };
  R['g1-tally'] = {
    icon: '🗳️', life: 'Counting votes or how many cars drive past is quicker with tally marks.',
    why: 'Draw one line for each thing you count. On the fifth one, cross the four lines. This makes it easy to count in fives.',
    play: 'Count the groups of five first, then the extra lines.',
    mistake: 'Don’t forget that a crossed group is worth five, not four.',
    recap: ['One line = one.', 'A crossed group = 5.', 'Count in 5s, then add the extras.'], words: ['tally', 'count', 'group of five'],
    scene: () => [
      { say: 'Let’s count cars as they pass. For each car, draw one line.', html: M.tallySVG(3) },
      { say: 'On the fifth car, draw a line across the four. That group is five.', html: M.tallySVG(5) },
      { say: 'Seven cars: one group of five, and two more. Five, six, seven!', html: M.tallySVG(7) + V.big('5 + 2 = 7', 1) }],
  };
  R['g1-pictogram'] = {
    icon: '📊', life: 'A class chart showing everyone’s favourite fruit is a pictogram.',
    why: 'A pictogram uses a picture for each person or thing. The longest row shows the most.',
    play: 'Count the pictures in each row.',
    mistake: 'Check what each picture stands for. Here, one picture means one child.',
    recap: ['One picture = one thing.', 'Longest row = most.', 'Compare rows by counting or subtracting.'], words: ['pictogram', 'most', 'least', 'more'],
  };
  R['g1-likely'] = {
    icon: '🎯', life: 'Will it rain? Will the sun rise? Some things are sure, some are not.',
    why: 'We describe chance with words. Certain means it will happen. Impossible means it never will. Likely and unlikely are in between.',
    play: 'Think about each statement.',
    mistake: 'Unlikely does not mean impossible. It might still happen.',
    recap: ['Certain: will happen.', 'Likely: probably will.', 'Unlikely: probably won’t.', 'Impossible: never.'], words: ['certain', 'likely', 'unlikely', 'impossible'],
  };

  M.grades[0].topics = topics; M.grades[0].blurb = 'Counting, number bonds, shapes, patterns, time and simple data, with animated mini lessons for every topic.';
  M.reindex();
})();
