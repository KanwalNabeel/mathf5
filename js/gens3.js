/* Generators for early-years units (Stage 1-2): words, patterns, measures, calendar, tally, likelihood. */
(() => {
  const { ri, pick, shuffle, Q } = M, F = M.fam;
  const W = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const opts = (ans, pool, ex) => shuffle([ans, ...shuffle(pool.filter(x => x !== ans && x !== ex)).slice(0, 3)]);
  const ordS = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const tallySVG = n => { let s = ''; const g = Math.floor(n / 5), r = n % 5; const one = (k, bars, slash) => `<svg class="tally" viewBox="0 0 40 28" width="40" height="28">${Array.from({ length: bars }, (_, i) => `<line x1="${6 + i * 8}" y1="3" x2="${6 + i * 8}" y2="25" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`).join('')}${slash ? '<line x1="1" y1="22" x2="37" y2="6" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>' : ''}</svg>`; for (let i = 0; i < g; i++) s += one(i, 4, true); if (r) s += one(g, r, false); return `<div class="tallies">${s}</div>`; };
  M.tallySVG = tallySVG;

  F.k1 = p => {
    const mode = p.mode;
    if (mode === 'numwords') {
      const n = ri(0, 20);
      if (Math.random() < .5) return Q(`Which number is this word? <b>${W[n]}</b>`, 'num', n, { hint: 'Say the word slowly. Think of counting up to it.', steps: [`“${W[n]}” is the number ${n}.`] });
      const o = new Set([W[n]]); while (o.size < 4) o.add(W[ri(0, 20)]);
      return Q(`Which word means the number <b>${n}</b>?`, 'choice', W[n], { options: shuffle([...o]), show: W[n], hint: 'Count up from zero in words: zero, one, two…', steps: [`${n} is written “${W[n]}”.`] });
    }
    if (mode === 'order') {
      const a = new Set(); while (a.size < 3) a.add(ri(1, 20)); const v = shuffle([...a]), s = [...a].sort((x, y) => x - y), desc = Math.random() < .4;
      const ans = desc ? s.slice().reverse() : s;
      return Q(`Put these numbers in order, <b>${desc ? 'biggest' : 'smallest'} first</b>: ${v.join(', ')}. <small>(write like 3, 5, 8)</small>`, 'pair', ans, { show: ans.join(', '), hint: `Find the ${desc ? 'biggest' : 'smallest'} number first, then the next one.`, steps: [`In order: ${ans.join(', ')}`] });
    }
    if (mode === 'teens') {
      const o = ri(1, 9);
      return Math.random() < .5 ? Q(`<b>1 ten</b> and <b>${o} ones</b> makes which number?`, 'num', 10 + o, { hint: 'A ten is 10. Add the ones on top.', steps: [`10 + ${o} = ${10 + o}`] }) : Q(`${10 + o} is 1 ten and <b>how many ones</b>?`, 'num', o, { hint: `Take away the ten: ${10 + o} − 10.`, steps: [`${10 + o} − 10 = ${o}`] });
    }
    if (mode === 'dbl') {
      const n = ri(1, 10);
      if (Math.random() < .55) return Q(`<b>Double</b> ${n}. <small>(double means two lots)</small>`, 'num', 2 * n, { hint: `Double ${n} is ${n} + ${n}.`, steps: [`${n} + ${n} = ${2 * n}`] });
      return Q(`What is <b>half</b> of ${2 * n}?`, 'num', n, { hint: `Share ${2 * n} into two equal groups. What is in each group?`, steps: [`${n} + ${n} = ${2 * n}, so half of ${2 * n} is ${n}.`] });
    }
    if (mode === 'quarter') {
      const q = ri(1, 5), n = q * 4, emo = pick(['🍪', '🍓', '🎈']);
      return Math.random() < .5 ? Q(`Share <b>${n}</b> ${emo} equally between <b>4</b> friends. What is <b>a quarter</b> of ${n}?`, 'num', q, { hint: 'A quarter is one of four equal parts.', steps: [`${n} ÷ 4 = ${q}`] }) : Q(`What is <b>half</b> of ${2 * q * 2}?`, 'num', q * 2, { hint: 'Share into two equal groups.', steps: [`Half of ${4 * q} is ${2 * q}.`] });
    }
    if (mode === 'sharing') {
      const g = pick([2, 3, 4, 5]), k = ri(2, 5), emo = pick(['🍬', '🍎', '🎈', '🍪']), who = pick(['children', 'friends', 'plates']);
      return Q(`${g * k} ${emo} are shared equally between <b>${g}</b> ${who}. How many does each get?`, 'num', k, { hint: `Deal them out one at a time to each of the ${g} ${who}.`, steps: [`${g * k} ÷ ${g} = ${k}`], show: String(k) });
    }
    if (mode === 'grouping') {
      const g = pick([2, 5, 10]), k = ri(2, 5);
      return Q(`Make groups of <b>${g}</b> from ${g * k} counters. How many groups can you make?`, 'num', k, { hint: `Count in ${g}s until you reach ${g * k}.`, steps: [`${g}, ${Array.from({ length: k - 1 }, (_, i) => g * (i + 2)).join(', ')}: that is ${k} jumps.`] });
    }
    if (mode === 'ordinal') {
      const n = ri(1, 9), o = new Set([ordS(n + 1)]); while (o.size < 4) o.add(ordS(ri(1, 12)));
      o.delete(ordS(n)); while (o.size < 4) o.add(ordS(ri(1, 12)));
      return Q(`Which position comes <b>after ${ordS(n)}</b>?`, 'choice', ordS(n + 1), { options: opts(ordS(n + 1), Array.from({ length: 12 }, (_, k) => ordS(k + 1)), ordS(n)), show: ordS(n + 1), hint: 'First, second, third, fourth… keep going in order.', steps: [`After ${ordS(n)} comes ${ordS(n + 1)}.`] });
    }
    if (mode === 'ordrace') {
      const E = ['🐶', '🐱', '🐰', '🐸', '🐼'], r = shuffle(E).slice(0, 4), k = ri(1, 4);
      return Q(`These animals finished a race in this order: ${r.map((e, i) => `<span class="big-e">${e}</span>`).join(' ')} <small>(first on the left)</small><br>Who came <b>${ordS(k)}</b>?`, 'choice', r[k - 1], { options: shuffle(r), show: r[k - 1], hint: 'Count from the left: 1st, 2nd, 3rd…', steps: [`The ${ordS(k)} animal is ${r[k - 1]}.`] });
    }
    if (mode === 'coins') {
      const a = ri(0, 2), b = ri(0, 3), c = ri(1, 4), tot = a * 5 + b * 2 + c, parts = [];
      for (let i = 0; i < a; i++) parts.push('<span class="coin c5">5p</span>'); for (let i = 0; i < b; i++) parts.push('<span class="coin c2">2p</span>'); for (let i = 0; i < c; i++) parts.push('<span class="coin c1">1p</span>');
      return Q(`How much money is this? <div class="coins">${parts.join('')}</div>`, 'num', tot, { hint: 'Count the big coins first, then the small ones. Start from the biggest value.', steps: [`${a} × 5p + ${b} × 2p + ${c} × 1p = ${a * 5} + ${b * 2} + ${c} = ${tot}p`] });
    }
    if (mode === 'pattern') {
      const E = shuffle(['🔴', '🔵', '🟢', '🟡', '🟣']), kind = pick(['AB', 'AAB', 'ABC']), unit = kind === 'AB' ? [E[0], E[1]] : kind === 'AAB' ? [E[0], E[0], E[1]] : [E[0], E[1], E[2]], len = unit.length * 2 + ri(0, 1) * unit.length + ri(1, unit.length - 1 || 1), seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]), ans = unit[len % unit.length];
      return Q(`What comes <b>next</b> in this pattern?<div class="figure">${seq.map(e => `<span>${e}</span>`).join('')}<span>❓</span></div>`, 'choice', ans, { options: shuffle(E.slice(0, 4).includes(ans) ? E.slice(0, 4) : [...E.slice(0, 3), ans]), show: ans, hint: 'Find the part that repeats, then carry it on.', steps: [`The repeating part is ${unit.join(' ')}.`, `Next is ${ans}.`] });
    }
    if (mode === 'solid') {
      const B = [['a football ⚽', 'sphere'], ['a dice 🎲', 'cube'], ['a tin can 🥫', 'cylinder'], ['an ice-cream cone 🍦', 'cone'], ['a ball 🏀', 'sphere'], ['a cereal box 📦', 'cuboid'], ['a party hat 🎉', 'cone']], b = pick(B), o = new Set([b[1]]); while (o.size < 4) o.add(pick(['sphere', 'cube', 'cylinder', 'cone', 'cuboid']));
      return Q(`Which solid shape is <b>${b[0]}</b>?`, 'choice', b[1], { options: shuffle([...o]), show: b[1], hint: 'Think: does it roll? Does it have flat faces, a point or a curved side?', steps: [`${b[0]} is shaped like a ${b[1]}.`] });
    }
    if (mode === 'position') {
      const E = shuffle(['🍎', '🍌', '🐟', '🚗', '⭐', '🎈']).slice(0, 5), k = pick(['left', 'right', 'between', 'second']);
      const row = `<div class="figure">${E.map(e => `<span>${e}</span>`).join('')}</div>`;
      if (k === 'left') return Q(`Which is on the <b>far left</b>?${row}`, 'choice', E[0], { options: shuffle(E.slice(0, 4).includes(E[0]) ? E.slice(0, 4) : E), show: E[0], hint: 'Left is the side where you write the first letter.', steps: [`The first one from the left is ${E[0]}.`] });
      if (k === 'right') return Q(`Which is on the <b>far right</b>?${row}`, 'choice', E[4], { options: shuffle([E[4], E[0], E[1], E[2]]), show: E[4], hint: 'Right is the opposite side to left.', steps: [`The last one on the right is ${E[4]}.`] });
      if (k === 'second') return Q(`Which is <b>2nd from the left</b>?${row}`, 'choice', E[1], { options: shuffle([E[1], E[0], E[2], E[4]]), show: E[1], hint: 'Count from the left: 1st, 2nd.', steps: [`The 2nd one is ${E[1]}.`] });
      return Q(`Which is <b>between</b> ${E[1]} and ${E[3]}?${row}`, 'choice', E[2], { options: shuffle([E[2], E[0], E[4], E[1] === E[2] ? E[3] : E[1]].slice(0, 4)).filter((x, i, a) => a.indexOf(x) === i), show: E[2], hint: 'Look at the one that sits in the middle of them.', steps: [`${E[2]} is between ${E[1]} and ${E[3]}.`] });
    }
    if (mode === 'compareMeasure') {
      const B = [['an elephant 🐘', 'a mouse 🐭', 'heavier'], ['a giraffe 🦒', 'a cat 🐱', 'taller'], ['a bus 🚌', 'a bike 🚲', 'longer'], ['a bath 🛁', 'a cup ☕', 'holds more'], ['a book 📘', 'a feather 🪶', 'heavier'], ['a tree 🌳', 'a flower 🌷', 'taller'], ['a snake 🐍', 'a worm 🪱', 'longer']], b = pick(B), flip = Math.random() < .5, ask = flip ? b[1] : b[0], opposite = { heavier: 'lighter', taller: 'shorter', longer: 'shorter', 'holds more': 'holds less' }[b[2]], useOpp = Math.random() < .35;
      const ans = useOpp ? b[1] : b[0];
      return Q(`Which one is <b>${useOpp ? opposite : b[2]}</b>?`, 'choice', ans, { options: shuffle([b[0], b[1]]), show: ans, hint: 'Picture both of them side by side.', steps: [`${b[0]} is ${b[2]} than ${b[1]}.`] });
    }
    if (mode === 'calendar') {
      const k = pick(['dayAfter', 'dayBefore', 'monthAfter', 'daysWeek', 'monthsYear', 'weekend']);
      if (k === 'daysWeek') return Q('How many <b>days</b> are in one week?', 'num', 7, { hint: 'Monday to Sunday.', steps: ['Mon, Tue, Wed, Thu, Fri, Sat, Sun = 7 days.'] });
      if (k === 'monthsYear') return Q('How many <b>months</b> are in one year?', 'num', 12, { hint: 'January to December.', steps: ['12 months in a year.'] });
      if (k === 'weekend') { const we = pick(['Saturday', 'Sunday']); return Q('Which day is part of the <b>weekend</b>?', 'choice', we, { options: shuffle([we, 'Monday', 'Wednesday', 'Friday']), show: we, hint: 'The weekend is the two days at the end of the week.', steps: ['The weekend is Saturday and Sunday.'] }); }
      if (k.startsWith('day')) { const i = ri(0, 6), after = k === 'dayAfter', ans = DAYS[(i + (after ? 1 : 6)) % 7], o = new Set([ans]); while (o.size < 4) o.add(pick(DAYS)); o.delete(DAYS[i]); while (o.size < 4) o.add(pick(DAYS)); return Q(`Which day comes <b>${after ? 'after' : 'before'} ${DAYS[i]}</b>?`, 'choice', ans, { options: opts(ans, DAYS, DAYS[i]), show: ans, hint: 'Say the days in order: Monday, Tuesday, Wednesday…', steps: [`The days go ${DAYS.join(', ')}.`, `${ans} is ${after ? 'after' : 'before'} ${DAYS[i]}.`] }); }
      const i = ri(0, 10), ans = MONTHS[i + 1], o = new Set([ans]); while (o.size < 4) o.add(pick(MONTHS)); o.delete(MONTHS[i]); while (o.size < 4) o.add(pick(MONTHS));
      return Q(`Which month comes <b>after ${MONTHS[i]}</b>?`, 'choice', ans, { options: opts(ans, MONTHS, MONTHS[i]), show: ans, hint: 'Say the months in order from January.', steps: [`After ${MONTHS[i]} comes ${ans}.`] });
    }
    if (mode === 'tally') { const n = ri(2, 17); return Q(`How many tally marks? ${tallySVG(n)}`, 'num', n, { hint: 'Each group with a diagonal line is 5. Count in 5s, then add the extra bars.', steps: [`${Math.floor(n / 5)} group${n >= 10 ? 's' : ''} of 5 = ${Math.floor(n / 5) * 5}, plus ${n % 5} more = ${n}`] }); }
    if (mode === 'pictogram') {
      const E = shuffle(['🍎', '🍌', '🍇', '🍓']).slice(0, 3), c = E.map(() => ri(1, 7)), t = `<table class="ft">${E.map((e, i) => `<tr><th>${e}</th><td>${'🔹'.repeat(c[i])}</td></tr>`).join('')}</table><small>🔹 = 1 child chose it</small>`;
      const k = pick(['one', 'most', 'more']);
      if (k === 'one') { const i = ri(0, 2); return Q(`This pictogram shows favourite fruit.${t}How many children chose ${E[i]}?`, 'num', c[i], { hint: 'Count the 🔹 in that row.', steps: [`There are ${c[i]} in the ${E[i]} row.`] }); }
      if (k === 'most') { const mx = Math.max(...c); if (c.filter(x => x === mx).length > 1) return F.k1(p); return Q(`This pictogram shows favourite fruit.${t}Which fruit is the <b>most popular</b>?`, 'choice', E[c.indexOf(mx)], { options: E, show: E[c.indexOf(mx)], hint: 'The longest row is the most popular.', steps: [`${E[c.indexOf(mx)]} has the most (${mx}).`] }); }
      const i = 0, j = 1; if (c[i] === c[j]) return F.k1(p); const hi = c[i] > c[j] ? i : j, lo = hi === i ? j : i; return Q(`This pictogram shows favourite fruit.${t}How many <b>more</b> chose ${E[hi]} than ${E[lo]}?`, 'num', c[hi] - c[lo], { hint: 'Count both rows, then find the difference.', steps: [`${c[hi]} − ${c[lo]} = ${c[hi] - c[lo]}`] });
    }
    if (mode === 'likely') {
      const B = [['The sun will rise tomorrow', 'certain'], ['A dropped ball falls down', 'certain'], ['It will be hot in summer', 'likely'], ['You will eat dinner today', 'likely'], ['It will snow in the desert tomorrow', 'unlikely'], ['You will win a big prize tomorrow', 'unlikely'], ['A fish will fly to the moon', 'impossible'], ['You will see a dinosaur at school today', 'impossible'], ['A cat will bark like a dog', 'impossible'], ['Tomorrow is the day after today', 'certain']], b = pick(B);
      return Q(`How likely is this? <b>${b[0]}</b>`, 'choice', b[1], { options: ['impossible', 'unlikely', 'likely', 'certain'], show: b[1], hint: 'Certain = will definitely happen. Impossible = can never happen.', steps: [`This is ${b[1]}.`] });
    }
    if (mode === 'sortShape') {
      const S = [['square', 4], ['triangle', 3], ['circle', 0], ['pentagon', 5]], s = pick(S);
      return Q(`Which shape has <b>${s[1] === 0 ? 'no straight sides' : s[1] + ' straight sides'}</b>?`, 'choice', s[0], { options: shuffle(S.map(x => x[0])), show: s[0], hint: 'Count the straight sides. A circle has a curved edge.', steps: [`A ${s[0]} has ${s[1]} straight sides.`] });
    }
  };
})();
