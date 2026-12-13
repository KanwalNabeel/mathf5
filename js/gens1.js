/* Question generators, part 1: number, fractions, decimals, percentages, ratio. Each returns a question object. */
(() => {
  const { ri, pick, gcd, lcm, frac, shuffle, num } = M;
  const Q = (prompt, kind, answer, o = {}) => Object.assign({ prompt, kind, answer, steps: [], hint: '' }, o);
  const F = M.fam = M.fam || {};
  M.Q = Q;
  const sg = n => n < 0 ? `(−${-n})` : `${n}`;
  const g3 = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  M.sg = sg; M.g3 = g3;

  F.count = p => {
    const max = p.max || 20, mode = p.mode || pick(['after', 'before', 'between']);
    if (mode === 'after') { const n = ri(0, max - 1); return Q(`What number comes <b>after</b> ${n}?`, 'num', n + 1, { hint: 'Count on one more.', steps: [`After ${n} comes ${n + 1}.`] }); }
    if (mode === 'before') { const n = ri(1, max); return Q(`What number comes <b>before</b> ${n}?`, 'num', n - 1, { hint: 'Count back one.', steps: [`Before ${n} comes ${n - 1}.`] }); }
    const n = ri(0, max - 2); return Q(`What number is <b>between</b> ${n} and ${n + 2}?`, 'num', n + 1, { hint: 'It is one more than the smaller number.', steps: [`${n}, ${n + 1}, ${n + 2}: the middle one is ${n + 1}.`] });
  };

  F.add = p => {
    const a = ri(p.min || 0, p.max), b = ri(p.min || 0, p.max), ans = a + b, big = p.max >= 100;
    return Q(`${g3(a)} + ${g3(b)} = ?`, 'num', ans, {
      hint: big ? 'Line up the digits. Add the ones, then tens, then hundreds, carrying when you reach 10.' : 'Try counting on from the bigger number.',
      steps: [`${a} + ${b} = ${ans}`],
      diagnose: v => v === Math.abs(a - b) ? 'That’s the answer to a subtraction. Check the + sign.' : (Math.abs(v - ans) === 10 || Math.abs(v - ans) === 1) ? 'So close. Check your carrying.' : null,
    });
  };
  F.sub = p => {
    let a = ri(p.min || 0, p.max), b = ri(p.min || 0, p.max); if (b > a) [a, b] = [b, a];
    const ans = a - b;
    return Q(`${g3(a)} − ${g3(b)} = ?`, 'num', ans, {
      hint: 'Count back, or think “what do I add to ' + b + ' to get ' + a + '?”.', steps: [`${a} − ${b} = ${ans}`],
      diagnose: v => v === a + b ? 'You added. This question is a subtraction.' : (Math.abs(v - ans) === 10) ? 'Careful with borrowing from the tens.' : null,
    });
  };
  F.mul = p => {
    const a = p.tables ? pick(p.tables) : ri(...(p.a || [2, 9])), b = ri(...(p.b || [1, 12])), ans = a * b;
    return Q(`${a} × ${b} = ?`, 'num', ans, {
      hint: `Think of ${b} groups of ${a}, or use the ${a} times table.`, steps: [`${a} × ${b} = ${ans}`],
      diagnose: v => v === a + b ? `You added. Multiplication means ${b} groups of ${a}.` : (v === ans + a || v === ans - a || v === ans + b || v === ans - b) ? 'One group out. Check your times table.' : null,
    });
  };
  F.div = p => {
    const b = ri(...(p.b || [2, 9])), c = ri(...(p.c || [1, 12])), a = b * c;
    return Q(`${a} ÷ ${b} = ?`, 'num', c, { hint: `How many ${b}s fit into ${a}? Use the ${b} times table backwards.`, steps: [`${b} × ${c} = ${a}, so ${a} ÷ ${b} = ${c}.`], diagnose: v => v === a * b ? 'That’s multiplying. Division splits into equal groups.' : null });
  };
  F.divRem = p => {
    const b = ri(3, 9); let a; do { a = ri(b * 2, b * 12); } while (a % b === 0);
    return Q(`${a} ÷ ${b}. What is the <b>remainder</b>?`, 'num', a % b, { hint: `Find the biggest multiple of ${b} that fits in ${a}. What is left over?`, steps: [`${b} × ${Math.floor(a / b)} = ${b * Math.floor(a / b)}, and ${a} − ${b * Math.floor(a / b)} = ${a % b}.`] });
  };
  F.missing = p => {
    if (p.op === 'mul') { const a = ri(2, 9), c = ri(2, 10); return Q(`${a} × ? = ${a * c}`, 'num', c, { hint: `Divide ${a * c} by ${a}.`, steps: [`${a * c} ÷ ${a} = ${c}`] }); }
    const t = p.total, a = ri(0, t); return Q(`${a} + ? = ${t}`, 'num', t - a, { hint: `What do you add to ${a} to make ${t}?`, steps: [`${t} − ${a} = ${t - a}`] });
  };

  F.compare = p => {
    const t = p.type || 'int', big = Math.random() < .5;
    if (t === 'frac') {
      let n1, d1, n2, d2; do { d1 = ri(2, 8); d2 = ri(2, 8); n1 = ri(1, d1 - 1); n2 = ri(1, d2 - 1); } while (n1 * d2 === n2 * d1);
      const A = `${n1}/${d1}`, B = `${n2}/${d2}`, bigger = n1 * d2 > n2 * d1 ? A : B, smaller = bigger === A ? B : A;
      return Q(`Which fraction is <b>${big ? 'greater' : 'smaller'}</b>: ${frac(n1, d1)} or ${frac(n2, d2)}?`, 'choice', big ? bigger : smaller, { options: [A, B], show: big ? bigger : smaller,
        hint: 'Write both with the same denominator, then compare the numerators.', steps: [`Common denominator ${d1 * d2}: ${n1 * d2}/${d1 * d2} and ${n2 * d1}/${d1 * d2}.`] });
    }
    let a, b;
    if (t === 'dec') { do { a = ri(10, 99) / 10; b = Math.random() < .5 ? ri(10, 99) / 100 : ri(100, 990) / 100; } while (a === b); }
    else { do { a = ri(0, p.max || 20); b = ri(0, p.max || 20); } while (a === b); }
    const w = big ? Math.max(a, b) : Math.min(a, b);
    return Q(`Which number is <b>${big ? 'greater' : 'smaller'}</b>: ${num(a)} or ${num(b)}?`, 'choice', num(w), { options: [num(a), num(b)], show: num(w), hint: t === 'dec' ? 'Compare the whole numbers first, then tenths, then hundredths.' : 'The number that comes later when counting is greater.', steps: [`${num(a)} and ${num(b)}: ${num(w)} is ${big ? 'greater' : 'smaller'}.`] });
  };

  F.seq = p => {
    const step = pick(p.steps || [2, 5, 10]), down = p.neg && Math.random() < .5;
    const start = down ? step * ri(6, 10) : step * ri(0, 4), t = [0, 1, 2, 3].map(i => start + (down ? -1 : 1) * step * i), ans = start + (down ? -1 : 1) * step * 4;
    return Q(`Continue the pattern: ${t.join(', ')}, ?`, 'num', ans, { hint: `Look at the gap between numbers: it is always ${step}.`, steps: [`The pattern ${down ? 'goes down' : 'goes up'} by ${step}: ${t[3]} ${down ? '−' : '+'} ${step} = ${ans}.`] });
  };
  F.nth = p => {
    const d = ri(2, 7) * (p.neg && Math.random() < .4 ? -1 : 1), a = ri(1, 12), t = [0, 1, 2, 3].map(i => a + d * i), b = a - d;
    if (p.mode === 'term') { const n = ri(8, 20); return Q(`The sequence ${t.join(', ')}, … has nth term ${d}n ${b < 0 ? '−' : '+'} ${Math.abs(b)}. Find the ${n}th term.`, 'num', d * n + b, { hint: `Replace n with ${n}.`, steps: [`${d} × ${n} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${d * n + b}`] }); }
    const ans = `${d}n${b >= 0 ? '+' : ''}${b}`;
    return Q(`Find the <b>nth term</b> of: ${t.join(', ')}, …`, 'expr', ans, { show: ans.replace('+', ' + ').replace(/(\d)-/, '$1 − '), hint: 'The nth term is (common difference) × n, then adjust to match the first term.', steps: [`Common difference = ${d}, so start with ${d}n.`, `When n = 1, ${d}n = ${d} but the first term is ${a}, so add ${b}.`, `nth term = ${d}n ${b < 0 ? '−' : '+'} ${Math.abs(b)}`] });
  };

  F.placeValue = p => {
    const len = p.digits || 3; let digs; do { digs = Array.from({ length: len }, () => ri(0, 9)); } while (digs[0] === 0 || new Set(digs).size < len);
    const N = +digs.join(''), pos = ri(0, len - 1), d = digs[len - 1 - pos] || digs[0], idx = digs.indexOf(d), power = len - 1 - idx;
    return Q(`What is the value of the digit <b>${d}</b> in <b>${g3(N)}</b>?`, 'num', d * Math.pow(10, power), { hint: 'Each place is ten times bigger than the one on its right: ones, tens, hundreds, thousands…', steps: [`${d} is in the ${['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands'][power]} place, so its value is ${d * Math.pow(10, power)}.`] });
  };
  F.round = p => {
    if (p.dp) { const n = ri(1000, 99999), d = Array.isArray(p.dp) ? pick(p.dp) : p.dp, div = Math.pow(10, 3 - d), ans = Math.floor((n + div / 2) / div) / Math.pow(10, d); return Q(`Round <b>${(n / 1000).toFixed(3)}</b> to <b>${d} decimal place${d > 1 ? 's' : ''}</b>.`, 'num', ans, { hint: 'Look at the next digit. 5 or more: round up. 4 or less: stay.', steps: [`The answer is ${ans}.`] }); }
    const to = pick(p.to || [10]), x = ri(p.min || 11, p.max || 999), ans = Math.floor((x + to / 2) / to) * to;
    return Q(`Round <b>${g3(x)}</b> to the nearest <b>${to}</b>.`, 'num', ans, { hint: `Which multiple of ${to} is closest? If it’s exactly halfway, round up.`, steps: [`${g3(x)} is between ${g3(Math.floor(x / to) * to)} and ${g3(Math.floor(x / to) * to + to)}, nearer ${g3(ans)}.`] });
  };

  F.numprops = p => {
    const mode = p.mode || pick(['multiple', 'prime', 'evenodd']);
    const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    if (mode === 'multiple') { const k = ri(2, 9), n = ri(3, 12); return Q(`What is the <b>${n}th multiple</b> of ${k}?`, 'num', k * n, { hint: `Multiples of ${k}: ${[1, 2, 3, 4].map(i => k * i).join(', ')}…`, steps: [`${n} × ${k} = ${n * k}`] }); }
    if (mode === 'evenodd') { const n = ri(1, 99); return Q(`Is <b>${n}</b> even or odd?`, 'choice', n % 2 ? 'odd' : 'even', { options: ['even', 'odd'], show: n % 2 ? 'odd' : 'even', hint: 'Look at the last digit. Even numbers end in 0, 2, 4, 6 or 8.', steps: [`${n} ends in ${n % 10}, so it is ${n % 2 ? 'odd' : 'even'}.`] }); }
    if (mode === 'factors') { const n = pick([6, 8, 10, 12, 14, 15, 16, 18, 20, 24, 28, 30, 36]), f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return Q(`How many <b>factors</b> does ${n} have?`, 'num', f.length, { hint: 'Find pairs that multiply to make ' + n + '.', steps: [`Factors of ${n}: ${f.join(', ')} (${f.length} factors).`] }); }
    if (mode === 'factorOf') { const n = pick([12, 18, 20, 24, 30, 36, 42, 48, 60]), fs = [], nf = []; for (let i = 2; i < n; i++) (n % i === 0 ? fs : nf).push(i); const f = pick(fs), wrong = shuffle(nf).slice(0, 3); return Q(`Which of these is a <b>factor</b> of ${n}?`, 'choice', String(f), { options: shuffle([f, ...wrong]).map(String), show: String(f), hint: `A factor divides ${n} exactly, with no remainder.`, steps: [`${n} ÷ ${f} = ${n / f}, so ${f} is a factor.`] }); }
    const primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], p0 = pick(primes), comps = []; while (comps.length < 3) { const c = ri(10, 50); if (!isP(c) && !comps.includes(c)) comps.push(c); }
    return Q('Which of these is a <b>prime number</b>?', 'choice', String(p0), { options: shuffle([p0, ...comps]).map(String), show: String(p0), hint: 'A prime has exactly two factors: 1 and itself.', steps: [`${p0} can only be divided by 1 and ${p0}.`] });
  };
  F.hcflcm = p => {
    if (p.mode === 'lcm') { const a = ri(2, 12), b = ri(2, 12), l = lcm(a, b); return Q(`Find the <b>lowest common multiple (LCM)</b> of ${a} and ${b}.`, 'num', l, { hint: `List multiples of each until you find the first one they share.`, steps: [`Multiples of ${a}: ${[1, 2, 3, 4, 5].map(i => a * i).join(', ')}…`, `LCM = ${l}`] }); }
    let x, y; do { x = ri(2, 7); y = ri(2, 7); } while (gcd(x, y) !== 1 || x === y); const g = ri(2, 9);
    return Q(`Find the <b>highest common factor (HCF)</b> of ${g * x} and ${g * y}.`, 'num', g, { hint: 'List the factors of each number and find the biggest one they share.', steps: [`Both ${g * x} and ${g * y} divide by ${g}, and no larger number works. HCF = ${g}.`] });
  };
  F.neg = p => {
    const m = p.max || 10, op = pick(p.ops || ['+', '-']); let a = ri(-m, m), b = ri(-m, m); if (!a) a = 3; if (!b) b = -2;
    if (p.mode === 'temp') { const t = ri(-8, 5), c = ri(2, 9); return Q(`The temperature is ${t < 0 ? '−' : ''}${Math.abs(t)}°C. It falls by ${c}°C. What is the new temperature (°C)?`, 'num', t - c, { hint: 'Picture a thermometer or number line and move down.', steps: [`${t} − ${c} = ${t - c}`] }); }
    const ans = op === '+' ? a + b : op === '-' ? a - b : a * b, sym = op === '-' ? '−' : op === '*' ? '×' : '+';
    const rule = op === '*' ? 'Same signs give a positive answer, different signs give a negative.' : op === '-' ? 'Subtracting a negative is the same as adding a positive.' : 'Adding a negative moves left on the number line.';
    return Q(`${sg(a)} ${sym} ${sg(b)} = ?`, 'num', ans, { hint: rule, steps: [rule, `${sg(a)} ${sym} ${sg(b)} = ${num(ans)}`], diagnose: v => Math.abs(v) === Math.abs(ans) && v !== ans ? 'The size is right but check the sign.' : null });
  };
  F.powers = p => {
    const mode = p.mode || 'square';
    if (mode === 'square') { const n = ri(2, p.max || 12); return Q(`${n}² = ?`, 'num', n * n, { hint: `${n}² means ${n} × ${n}.`, steps: [`${n} × ${n} = ${n * n}`], diagnose: v => v === 2 * n ? `That is ${n} × 2. Squaring means ${n} × ${n}.` : null }); }
    if (mode === 'cube') { const n = ri(2, 6); return Q(`${n}³ = ?`, 'num', n ** 3, { hint: `${n}³ means ${n} × ${n} × ${n}.`, steps: [`${n} × ${n} = ${n * n}, then × ${n} = ${n ** 3}`], diagnose: v => v === 3 * n ? `That is ${n} × 3. Cubing means ${n} × ${n} × ${n}.` : null }); }
    if (mode === 'root') { const n = ri(2, 15); return Q(`√${n * n} = ?`, 'num', n, { hint: 'What number multiplied by itself gives this?', steps: [`${n} × ${n} = ${n * n}, so √${n * n} = ${n}.`] }); }
    if (mode === 'indexMul') { const a = ri(2, 9), m = ri(2, 6), n = ri(2, 6); return Q(`${a}<sup>${m}</sup> × ${a}<sup>${n}</sup> = ${a}<sup>?</sup>`, 'num', m + n, { hint: 'When multiplying powers of the same base, add the indices.', steps: [`${m} + ${n} = ${m + n}`] }); }
    if (mode === 'indexDiv') { const a = ri(2, 9), n = ri(2, 5), m = n + ri(1, 5); return Q(`${a}<sup>${m}</sup> ÷ ${a}<sup>${n}</sup> = ${a}<sup>?</sup>`, 'num', m - n, { hint: 'When dividing powers of the same base, subtract the indices.', steps: [`${m} − ${n} = ${m - n}`] }); }
    if (mode === 'indexPow') { const a = ri(2, 9), m = ri(2, 5), n = ri(2, 4); return Q(`(${a}<sup>${m}</sup>)<sup>${n}</sup> = ${a}<sup>?</sup>`, 'num', m * n, { hint: 'A power of a power: multiply the indices.', steps: [`${m} × ${n} = ${m * n}`] }); }
    if (mode === 'negIndex') { const a = pick([2, 3, 4, 5, 10]), n = ri(1, 3); return Q(`${a}<sup>−${n}</sup> = ? (as a fraction or decimal)`, 'num', 1 / Math.pow(a, n), { tol: 1e-4, hint: `A negative index means “one over”: ${a}<sup>−${n}</sup> = 1 ÷ ${a}<sup>${n}</sup>.`, steps: [`1 ÷ ${a ** n} = ${num(1 / a ** n)}`] }); }
    if (mode === 'zero') { const a = ri(2, 50); return Q(`${a}<sup>0</sup> = ?`, 'num', 1, { hint: 'Any non-zero number to the power 0 equals 1.', steps: ['Any number to the power 0 is 1.'] }); }
    if (mode === 'stdform') {
      if (Math.random() < .5) { const m = ri(11, 99) / 10, n = ri(2, 6); return Q(`Write ${m} × 10<sup>${n}</sup> as an ordinary number.`, 'num', Math.round(m * Math.pow(10, n)), { hint: `Move the decimal point ${n} places to the right.`, steps: [`${m} × ${10 ** n} = ${Math.round(m * 10 ** n)}`] }); }
      const n = ri(-5, 7), m = ri(11, 99) / 10, v = m * Math.pow(10, n), s = n >= 0 ? g3(Math.round(v)) : v.toFixed(-n + 1).replace(/0+$/, '');
      return Q(`Write <b>${s}</b> in standard form, <i>a</i> × 10<sup>n</sup>. What is <b>n</b>?`, 'num', n, { hint: 'Move the decimal point until you have a number between 1 and 10. Count the moves. Big numbers have positive n, small numbers negative.', steps: [`${s} = ${m} × 10<sup>${n}</sup>, so n = ${n}.`] });
    }
  };
  F.order = p => {
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 9); const T = [
      [`${a} + ${b} × ${c}`, a + b * c, (a + b) * c, 'Multiply before you add.'],
      [`(${a} + ${b}) × ${c}`, (a + b) * c, a + b * c, 'Brackets first.'],
      [`${a * b} ÷ ${b} + ${c}`, a + c, a * b / (b + c), 'Divide before you add.'],
      [`${b * c + a + 1} − ${b} × ${c}`, a + 1, (b * c + a + 1 - b) * c, 'Multiply before you subtract.'],
      [`${a} + ${b}² × ${c}`, a + b * b * c, (a + b * b) * c, 'Powers first, then multiply, then add.'],
      [`${a} × ${b} + ${c} × ${d}`, a * b + c * d, (a * b + c) * d, 'Do both multiplications before adding.'],
    ]; const t = p.lvl === 1 ? pick(T.slice(0, 2)) : pick(T);
    return Q(`${t[0]} = ?`, 'num', t[1], { hint: `BIDMAS: Brackets, Indices, Division/Multiplication, Addition/Subtraction. ${t[3]}`, steps: [t[3], `Answer: ${t[1]}`], diagnose: v => t[2] !== null && v === t[2] ? 'You worked left to right. Remember the order: BIDMAS.' : null });
  };

  /* ---------- fractions ---------- */
  F.frac = p => {
    const mode = p.mode || 'equiv';
    if (mode === 'equiv') { const d = ri(2, 8), n = ri(1, d - 1), k = ri(2, 6); return Q(`${frac(n, d)} = ${frac('?', d * k)}`, 'num', n * k, { hint: `The denominator was multiplied by ${k}. Do the same to the numerator.`, steps: [`${d} × ${k} = ${d * k}, so ${n} × ${k} = ${n * k}.`] }); }
    if (mode === 'simplify') { let n, d; do { d = ri(2, 9); n = ri(1, d - 1); } while (gcd(n, d) !== 1); const k = ri(2, 8); return Q(`Write ${frac(n * k, d * k)} in its <b>simplest form</b>.`, 'frac', n / d, { allowDecimal: false, show: `${n}/${d}`, hint: 'Divide the top and bottom by the same number, as many times as you can.', steps: [`Divide both by ${k}: ${n * k} ÷ ${k} = ${n}, ${d * k} ÷ ${k} = ${d}.`, `Simplest form: ${n}/${d}`] }); }
    if (mode === 'ofAmount') { const d = pick(p.dens || [2, 3, 4, 5, 10]), n = ri(1, d - 1), amt = d * ri(2, 12); return Q(`Find ${frac(n, d)} of ${amt}.`, 'num', amt / d * n, { hint: `Divide by the denominator (${d}), then multiply by the numerator (${n}).`, steps: [`${amt} ÷ ${d} = ${amt / d}`, `${amt / d} × ${n} = ${amt / d * n}`] }); }
    if (mode === 'add' || mode === 'sub') {
      const d = ri(3, 12); let n1 = ri(1, d - 1), n2 = ri(1, d - 1); if (mode === 'sub' && n2 > n1) [n1, n2] = [n2, n1];
      const r = mode === 'add' ? n1 + n2 : n1 - n2; if (r === 0) return F.frac(p);
      return Q(`${frac(n1, d)} ${mode === 'add' ? '+' : '−'} ${frac(n2, d)} = ?`, 'frac', r / d, { allowDecimal: false, show: `${M.simp(r, d).join('/')}`, hint: 'The denominators are the same, so just work with the numerators. Then simplify.', steps: [`${n1} ${mode === 'add' ? '+' : '−'} ${n2} = ${r}, so the answer is ${r}/${d}.`, 'Simplify if you can.'], diagnose: v => (mode === 'add' && Math.abs(v - (n1 + n2) / (2 * d)) < 1e-9) ? 'Keep the denominator the same. Only add the numerators.' : null });
    }
    if (mode === 'addUnlike' || mode === 'subUnlike') {
      const pairs = [[2, 3], [2, 5], [3, 4], [2, 4], [3, 6], [4, 6], [3, 5], [5, 10], [2, 6], [4, 5]]; const [d1, d2] = pick(pairs); let n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1);
      const sub = mode === 'subUnlike'; if (sub && n1 / d1 <= n2 / d2) { [n1, n2] = [n2, n1]; if (n1 >= d1 || n2 >= d2) return F.frac(p); if (n1 / d1 <= n2 / d2) return F.frac(p); }
      const L = lcm(d1, d2), a = n1 * (L / d1), b = n2 * (L / d2), r = sub ? a - b : a + b; if (r <= 0) return F.frac(p);
      const [sn, sd] = M.simp(r, L);
      return Q(`${frac(n1, d1)} ${sub ? '−' : '+'} ${frac(n2, d2)} = ? <small>(simplest form)</small>`, 'frac', r / L, { allowDecimal: false, show: sd === 1 ? `${sn}` : (sn > sd ? `${Math.floor(sn / sd)} ${sn % sd}/${sd}` : `${sn}/${sd}`), hint: 'Find a common denominator first (the LCM of the two denominators).', steps: [`Common denominator = ${L}`, `${n1}/${d1} = ${a}/${L} and ${n2}/${d2} = ${b}/${L}`, `${a} ${sub ? '−' : '+'} ${b} = ${r}, so ${r}/${L} = ${sn}/${sd}`], diagnose: v => Math.abs(v - (sub ? (n1 - n2) / (d1 - d2 || 1) : (n1 + n2) / (d1 + d2))) < 1e-9 ? 'Don’t add the denominators. Find a common denominator first.' : null });
    }
    if (mode === 'mul') { const d1 = ri(2, 7), d2 = ri(2, 7), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1), [sn, sd] = M.simp(n1 * n2, d1 * d2); return Q(`${frac(n1, d1)} × ${frac(n2, d2)} = ? <small>(simplest form)</small>`, 'frac', n1 * n2 / (d1 * d2), { allowDecimal: false, show: sd === 1 ? `${sn}` : `${sn}/${sd}`, hint: 'Multiply the numerators, multiply the denominators, then simplify.', steps: [`${n1} × ${n2} = ${n1 * n2}`, `${d1} × ${d2} = ${d1 * d2}`, `${n1 * n2}/${d1 * d2} = ${sn}/${sd}`] }); }
    if (mode === 'div') { const d1 = ri(2, 7), d2 = ri(2, 7), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1), [sn, sd] = M.simp(n1 * d2, d1 * n2); return Q(`${frac(n1, d1)} ÷ ${frac(n2, d2)} = ? <small>(simplest form)</small>`, 'frac', n1 * d2 / (d1 * n2), { allowDecimal: false, show: sd === 1 ? `${sn}` : (sn > sd ? `${Math.floor(sn / sd)} ${sn % sd}/${sd}` : `${sn}/${sd}`), hint: 'Keep, Change, Flip: keep the first fraction, change ÷ to ×, flip the second.', steps: [`${n1}/${d1} × ${d2}/${n2}`, `= ${n1 * d2}/${d1 * n2} = ${sn}/${sd}`] }); }
    if (mode === 'toImp') { let w = ri(1, 5), d, n; do { d = ri(2, 8); n = ri(1, d - 1); } while (gcd(n, d) !== 1); return Q(`Write ${w}${frac(n, d)} as an <b>improper fraction</b>.`, 'frac', (w * d + n) / d, { allowDecimal: false, show: `${w * d + n}/${d}`, hint: 'Multiply the whole number by the denominator, then add the numerator.', steps: [`${w} × ${d} + ${n} = ${w * d + n}`, `Answer: ${w * d + n}/${d}`] }); }
    if (mode === 'toMixed') { let d, n; do { d = ri(2, 8); n = ri(1, d - 1); } while (gcd(n, d) !== 1); const w = ri(1, 5), top = w * d + n; return Q(`Write ${frac(top, d)} as a <b>mixed number</b>. <small>(like 2 1/3)</small>`, 'mixed', top / d, { show: `${w} ${n}/${d}`, hint: `How many whole ${d}s fit into ${top}? What is left over?`, steps: [`${top} ÷ ${d} = ${w} remainder ${n}`, `Answer: ${w} ${n}/${d}`] }); }
    if (mode === 'toDec') { const d = pick([2, 4, 5, 8, 10, 20, 25, 50]), n = ri(1, d - 1); return Q(`Write ${frac(n, d)} as a <b>decimal</b>.`, 'num', n / d, { hint: 'Divide the numerator by the denominator.', steps: [`${n} ÷ ${d} = ${num(n / d)}`] }); }
    if (mode === 'toPct') { const d = pick([2, 4, 5, 10, 20, 25, 50, 100]), n = ri(1, d - 1); return Q(`Write ${frac(n, d)} as a <b>percentage</b>. <small>(just the number)</small>`, 'num', n / d * 100, { hint: 'Make the denominator 100, or work out n ÷ d × 100.', steps: [`${n} ÷ ${d} = ${num(n / d)}`, `${num(n / d)} × 100 = ${num(n / d * 100)}%`] }); }
  };

  /* ---------- decimals ---------- */
  const D = (n, dp) => (n / Math.pow(10, dp)).toFixed(dp);
  F.dec = p => {
    const mode = p.mode || 'add', dp = p.dp || 1, sc = Math.pow(10, dp);
    if (mode === 'add' || mode === 'sub') { let A = ri(11, 999), B = ri(11, 999); if (mode === 'sub' && B > A) [A, B] = [B, A]; const r = mode === 'add' ? A + B : A - B; return Q(`${D(A, dp)} ${mode === 'add' ? '+' : '−'} ${D(B, dp)} = ?`, 'num', r / sc, { hint: 'Line up the decimal points, then add or subtract column by column.', steps: [`${D(A, dp)} ${mode === 'add' ? '+' : '−'} ${D(B, dp)} = ${D(r, dp)}`] }); }
    if (mode === 'mulInt') { const A = ri(11, 99), k = ri(2, 9); return Q(`${D(A, 1)} × ${k} = ?`, 'num', A * k / 10, { hint: `Ignore the decimal: ${A} × ${k}. Then put the decimal point back.`, steps: [`${A} × ${k} = ${A * k}`, `One decimal place: ${D(A * k, 1)}`] }); }
    if (mode === 'mulDec') { const A = ri(2, 9), B = ri(2, 9); return Q(`${D(A, 1)} × ${D(B, 1)} = ?`, 'num', A * B / 100, { hint: 'Multiply the digits (ignoring the decimals). Count the decimal places in total.', steps: [`${A} × ${B} = ${A * B}`, `Two decimal places in total: ${D(A * B, 2)}`] }); }
    if (mode === 'divInt') { const r = ri(11, 99), k = ri(2, 9); return Q(`${D(r * k, 1)} ÷ ${k} = ?`, 'num', r / 10, { hint: `Divide as normal and keep the decimal point in line.`, steps: [`${r * k} ÷ ${k} = ${r}`, `${D(r * k, 1)} ÷ ${k} = ${D(r, 1)}`] }); }
    if (mode === 'scale') { const x = ri(11, 999) / pick([10, 100]), op = pick(['×', '÷']), f = pick([10, 100, 1000]), r = op === '×' ? x * f : x / f; return Q(`${x} ${op} ${f} = ?`, 'num', +r.toFixed(8), { hint: `${op === '×' ? 'Multiplying' : 'Dividing'} by ${f} moves the decimal point ${String(f).length - 1} place${f > 10 ? 's' : ''} ${op === '×' ? 'right' : 'left'}.`, steps: [`Answer: ${+r.toFixed(8)}`] }); }
  };

  /* ---------- percentages ---------- */
  F.pct = p => {
    const mode = p.mode || 'of';
    if (mode === 'of') { const pc = pick(p.pcts || [10, 20, 25, 50, 5, 15, 30, 40, 75]), amt = ri(2, 40) * 20; return Q(`Find <b>${pc}%</b> of ${amt}.`, 'num', pc * amt / 100, { hint: `Find 10% by dividing by 10, then build up, or work out ${pc} ÷ 100 × ${amt}.`, steps: [`${pc}% = ${pc}/100`, `${amt} × ${pc} ÷ 100 = ${pc * amt / 100}`] }); }
    if (mode === 'express') { const y = pick([10, 20, 25, 50, 100]), x = ri(1, y - 1); return Q(`Write ${x} out of ${y} as a <b>percentage</b>. <small>(just the number)</small>`, 'num', x * 100 / y, { hint: `Work out ${x} ÷ ${y}, then multiply by 100.`, steps: [`${x}/${y} × 100 = ${num(x * 100 / y)}%`] }); }
    if (mode === 'increase' || mode === 'decrease') { const inc = mode === 'increase', pc = pick([5, 10, 20, 25, 50]), pr = ri(2, 30) * 20, r = pr * (100 + (inc ? pc : -pc)) / 100; return Q(`A price of ${pr} is ${inc ? 'increased' : 'reduced'} by <b>${pc}%</b>. What is the new price?`, 'num', r, { hint: `Find ${pc}% of ${pr}, then ${inc ? 'add it on' : 'take it off'}. Or multiply by ${num((100 + (inc ? pc : -pc)) / 100)}.`, steps: [`${pc}% of ${pr} = ${pr * pc / 100}`, `${pr} ${inc ? '+' : '−'} ${pr * pc / 100} = ${r}`] }); }
    if (mode === 'reverse') { const pc = pick([10, 20, 25, 50]), orig = ri(2, 40) * 20, up = Math.random() < .5, fin = orig * (100 + (up ? pc : -pc)) / 100; return Q(`After a ${pc}% ${up ? 'increase' : 'discount'}, the price is <b>${fin}</b>. What was the <b>original</b> price?`, 'num', orig, { hint: `The final price is ${100 + (up ? pc : -pc)}% of the original. Divide by ${100 + (up ? pc : -pc)}, then multiply by 100.`, steps: [`${fin} ÷ ${100 + (up ? pc : -pc)} = ${num(fin / (100 + (up ? pc : -pc)))}`, `× 100 = ${orig}`], diagnose: v => Math.abs(v - fin * (100 + (up ? -pc : pc)) / 100) < .01 ? 'You took the percentage off the final price. Use the reverse method: divide by the multiplier.' : null }); }
    if (mode === 'compound') { const r = pick([10, 20]), P = 100 * ri(2, 20), ans = P * Math.pow(1 + r / 100, 2); return Q(`${P} is invested at ${r}% compound interest per year. How much is it worth after 2 years?`, 'num', +ans.toFixed(2), { tol: 1e-4, hint: `Multiply by ${1 + r / 100} for each year.`, steps: [`${P} × ${1 + r / 100} = ${num(P * (1 + r / 100))}`, `× ${1 + r / 100} = ${num(ans)}`], diagnose: v => Math.abs(v - (P + P * r * 2 / 100)) < .01 ? 'That’s simple interest. With compound interest, year 2 earns interest on the interest too.' : null }); }
  };

  /* ---------- ratio ---------- */
  F.ratio = p => {
    const mode = p.mode || 'simplify';
    if (mode === 'simplify') { let a, b; do { a = ri(1, 9); b = ri(1, 9); } while (gcd(a, b) !== 1 || a === b); const k = ri(2, 8); return Q(`Simplify the ratio <b>${a * k} : ${b * k}</b>.`, 'ratio', [a, b], { show: `${a}:${b}`, hint: 'Divide both numbers by the same number, as far as you can.', steps: [`Divide both by ${k}: ${a}:${b}.`] }); }
    if (mode === 'share') { let a, b; do { a = ri(1, 7); b = ri(1, 7); } while (a === b || gcd(a, b) !== 1); const u = ri(2, 12), tot = (a + b) * u, big = Math.random() < .5, ans = (big ? Math.max(a, b) : Math.min(a, b)) * u; return Q(`Share ${tot} in the ratio <b>${a} : ${b}</b>. How much is the ${big ? 'larger' : 'smaller'} share?`, 'num', ans, { hint: 'Add the parts, divide the total by that to find one part, then multiply.', steps: [`${a} + ${b} = ${a + b} parts`, `${tot} ÷ ${a + b} = ${u} per part`, `${big ? Math.max(a, b) : Math.min(a, b)} × ${u} = ${ans}`] }); }
    if (mode === 'scale') { const base = pick([2, 3, 4, 5]), per = ri(2, 9), mult = ri(2, 6), item = pick(['eggs', 'cups of flour', 'tomatoes', 'cookies']); return Q(`A recipe for ${base} people uses ${base * per} ${item}. How many ${item} are needed for <b>${base * mult}</b> people?`, 'num', base * per * mult, { hint: `${base * mult} is ${mult} times ${base}, so multiply the amounts by ${mult}.`, steps: [`${base * mult} ÷ ${base} = ${mult}`, `${base * per} × ${mult} = ${base * per * mult}`] }); }
    if (mode === 'rate') { const v = ri(3, 12), t = ri(2, 6), n = ri(2, 8); if (Math.random() < .5) return Q(`${t} pens cost ${v * t}. How much do <b>${t + n}</b> pens cost?`, 'num', v * (t + n), { hint: 'Find the cost of 1 pen first.', steps: [`${v * t} ÷ ${t} = ${v} for one pen`, `${v} × ${t + n} = ${v * (t + n)}`] }); const s = ri(30, 90); return Q(`A car travels ${s * t} km in ${t} hours at a constant speed. What is its speed in km/h?`, 'num', s, { hint: 'Speed = distance ÷ time.', steps: [`${s * t} ÷ ${t} = ${s}`] }); }
  };
})();
