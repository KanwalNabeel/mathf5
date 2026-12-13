/* Generators part 4: word problems, measures, charts, grids, speed, proportion, geometry theorems, finance. */
(() => {
  const { ri, pick, shuffle, gcd, Q, num } = M, F = M.fam;
  const NAMES = ['Mia', 'Omar', 'Zara', 'Leo', 'Aisha', 'Ben', 'Priya', 'Sam', 'Nora', 'Yusuf'];
  const THINGS = [['apples', '🍎'], ['stickers', '⭐'], ['marbles', '🔮'], ['books', '📚'], ['pencils', '✏️'], ['cards', '🃏']];
  const opts = (ans, pool) => shuffle([ans, ...shuffle(pool.filter(x => x !== ans)).slice(0, 3)]);
  const P = n => String(n).replace('-', '−');
  const barSVG = (labels, vals, step = 1) => { const mx = Math.ceil(Math.max(...vals) / step) * step + step, H = 150, W = 40 + labels.length * 52; let s = ''; for (let v = 0; v <= mx; v += step) { const y = 160 - v / mx * H; s += `<line x1="34" y1="${y}" x2="${W}" y2="${y}" stroke="currentColor" opacity=".2"/><text x="28" y="${y + 4}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`; } labels.forEach((l, i) => { const h = vals[i] / mx * H; s += `<rect x="${44 + i * 52}" y="${160 - h}" width="36" height="${h}" rx="4" fill="var(--accent)"/><text x="${62 + i * 52}" y="176" text-anchor="middle" font-size="12" fill="currentColor">${l}</text>`; }); return `<svg viewBox="0 0 ${W + 10} 184" width="${Math.min(380, W + 10)}" style="color:var(--ink)">${s}</svg>`; };
  M.barSVG = barSVG;
  const rulerSVG = len => { let s = `<rect x="10" y="10" width="${len * 28}" height="22" rx="4" fill="var(--accent)"/><rect x="2" y="40" width="${12 * 28 + 16}" height="34" fill="var(--card)" stroke="currentColor"/>`; for (let i = 0; i <= 12; i++) s += `<line x1="${10 + i * 28}" y1="40" x2="${10 + i * 28}" y2="${i % 5 === 0 ? 62 : 54}" stroke="currentColor"/><text x="${10 + i * 28}" y="86" text-anchor="middle" font-size="11" fill="currentColor">${i}</text>`; return `<svg viewBox="0 0 360 94" width="360" style="color:var(--ink);max-width:100%">${s}</svg>`; };
  const shadeSVG = (n, d) => `<svg viewBox="0 0 ${d * 36 + 8} 44" width="${Math.min(320, d * 36 + 8)}">${Array.from({ length: d }, (_, i) => `<rect x="${4 + i * 36}" y="4" width="34" height="34" fill="${i < n ? 'var(--accent)' : 'var(--soft)'}" stroke="currentColor" stroke-width="2"/>`).join('')}</svg>`;

  F.wp = p => {
    const lvl = p.lvl || 1, nm = pick(NAMES), nm2 = pick(NAMES.filter(x => x !== nm)), [it, em] = pick(THINGS), maxN = p.max || 20;
    const k = p.mode || pick(lvl === 1 ? ['add', 'sub', 'diff'] : lvl === 2 ? ['mul', 'div', 'groups'] : ['two1', 'two2', 'two3']);
    const a = ri(5, maxN), b = ri(2, Math.min(maxN, a - 1));
    if (k === 'add') return Q(`${nm} has <b>${a}</b> ${it} ${em}. ${nm2} gives ${nm} <b>${b}</b> more. How many ${it} does ${nm} have now?`, 'num', a + b, { hint: 'Giving more means the number gets bigger. Add.', steps: [`${a} + ${b} = ${a + b}`] });
    if (k === 'sub') return Q(`${nm} has <b>${a}</b> ${it} ${em} and gives <b>${b}</b> to ${nm2}. How many does ${nm} have left?`, 'num', a - b, { hint: 'Giving away means fewer left. Subtract.', steps: [`${a} − ${b} = ${a - b}`] });
    if (k === 'diff') return Q(`${nm} has <b>${a}</b> ${it} and ${nm2} has <b>${b}</b>. How many <b>more</b> does ${nm} have?`, 'num', a - b, { hint: '“How many more” means find the difference. Subtract.', steps: [`${a} − ${b} = ${a - b}`] });
    const g = ri(2, 9), n = ri(2, 9);
    if (k === 'mul') return Q(`There are <b>${g}</b> bags with <b>${n}</b> ${it} ${em} in each bag. How many ${it} are there altogether?`, 'num', g * n, { hint: 'Equal groups: multiply the number of groups by how many in each.', steps: [`${g} × ${n} = ${g * n}`] });
    if (k === 'div') return Q(`${nm} shares <b>${g * n}</b> ${it} equally between <b>${g}</b> friends. How many does each friend get?`, 'num', n, { hint: 'Sharing equally means divide.', steps: [`${g * n} ÷ ${g} = ${n}`] });
    if (k === 'groups') return Q(`${nm} puts <b>${g * n}</b> ${it} into bags of <b>${n}</b>. How many bags does ${nm} fill?`, 'num', g, { hint: 'How many groups of ' + n + ' fit into ' + g * n + '? Divide.', steps: [`${g * n} ÷ ${n} = ${g}`] });
    if (k === 'two1') { const c = ri(2, Math.max(3, a + b - 1)); return Q(`${nm} has <b>${a}</b> ${it}. ${nm} buys <b>${b}</b> more, then gives away <b>${c}</b>. How many are left?`, 'num', a + b - c, { hint: 'Do it in two steps: add first, then subtract.', steps: [`${a} + ${b} = ${a + b}`, `${a + b} − ${c} = ${a + b - c}`] }); }
    if (k === 'two2') { const c = ri(1, 9); return Q(`There are <b>${g}</b> boxes with <b>${n}</b> ${it} in each. ${nm} takes <b>${c}</b> out. How many ${it} remain?`, 'num', g * n - c, { hint: 'Multiply first to find the total, then subtract.', steps: [`${g} × ${n} = ${g * n}`, `${g * n} − ${c} = ${g * n - c}`] }); }
    const pr = ri(2, 9), q = ri(2, 6), note = Math.ceil((pr * q + 1) / 10) * 10; return Q(`A pen costs <b>$${pr}</b>. ${nm} buys <b>${q}</b> pens and pays with a <b>$${note}</b> note. How much change does ${nm} get ($)?`, 'num', note - pr * q, { hint: 'Find the total cost first, then take it from what was paid.', steps: [`${q} × ${pr} = ${pr * q}`, `${note} − ${pr * q} = ${note - pr * q}`] });
  };

  F.meas2 = p => {
    const mode = p.mode;
    if (mode === 'ruler') { const L = ri(2, 11); return Q(`Read the length of the bar in <b>cm</b>.<div class="figure">${rulerSVG(L)}</div>`, 'num', L, { hint: 'Line up the left end with 0. Read the number at the right end.', steps: [`The bar ends at ${L}, so it is ${L} cm long.`] }); }
    if (mode === 'unit') { const B = [['the length of a pencil', 'cm'], ['the height of a door', 'm'], ['the distance from London to Paris', 'km'], ['the mass of an apple', 'g'], ['the mass of a school bag', 'kg'], ['the water in a bath', 'litres'], ['a spoonful of medicine', 'ml'], ['the width of a thumbnail', 'mm'], ['the length of a football pitch', 'm']], b = pick(B); return Q(`Which unit is best for measuring <b>${b[0]}</b>?`, 'choice', b[1], { options: opts(b[1], ['mm', 'cm', 'm', 'km', 'g', 'kg', 'ml', 'litres'].filter(u => (['cm', 'm', 'km', 'mm'].includes(b[1]) ? ['mm', 'cm', 'm', 'km'] : ['g', 'kg'].includes(b[1]) ? ['g', 'kg', 'ml', 'cm'] : ['ml', 'litres', 'g', 'cm']).includes(u))), show: b[1], hint: 'Picture how big it is. Small things use small units.', steps: [`${b[0]} is best measured in ${b[1]}.`] }); }
    if (mode === 'compare') { const m = ri(1, 4), cm = ri(50, 450), big = m * 100 > cm; return Q(`Which is longer: <b>${m} m</b> or <b>${cm} cm</b>?`, 'choice', big ? `${m} m` : `${cm} cm`, { options: [`${m} m`, `${cm} cm`], show: big ? `${m} m` : `${cm} cm`, hint: 'Change both to the same unit first. 1 m = 100 cm.', steps: [`${m} m = ${m * 100} cm`, `${m * 100} cm and ${cm} cm: ${big ? m * 100 : cm} is bigger.`] }); }
    if (mode === 'perimL') { const a = ri(6, 12), b = ri(5, 10), c = ri(2, a - 2), d = ri(2, b - 2); return Q(`An L-shape is made by cutting a ${c} cm by ${d} cm corner out of a <b>${a} cm by ${b} cm</b> rectangle. What is its perimeter (cm)?`, 'num', 2 * (a + b), { hint: 'Cutting a corner out keeps the perimeter the same as the original rectangle. Try drawing it.', steps: [`Perimeter = 2 × (${a} + ${b}) = ${2 * (a + b)}`] }); }
    if (mode === 'areaL') { const a = ri(6, 12), b = ri(5, 10), c = ri(2, a - 2), d = ri(2, b - 2); return Q(`A ${a} cm by ${b} cm rectangle has a ${c} cm by ${d} cm rectangle cut out of one corner. What is the area left (cm²)?`, 'num', a * b - c * d, { hint: 'Big area minus the part cut out.', steps: [`${a} × ${b} = ${a * b}`, `${c} × ${d} = ${c * d}`, `${a * b} − ${c * d} = ${a * b - c * d}`] }); }
    if (mode === 'cap') { const l = ri(2, 9), ml = l * 1000 + ri(0, 4) * 250; return Q(`A jug holds <b>${ml} ml</b>. How many <b>litres</b> is that? <small>(decimal)</small>`, 'num', ml / 1000, { hint: '1000 ml = 1 litre. Divide by 1000.', steps: [`${ml} ÷ 1000 = ${ml / 1000}`] }); }
  };

  F.chart = p => {
    const L = shuffle(['Cat', 'Dog', 'Fish', 'Bird', 'Rabbit', 'Frog']).slice(0, ri(3, 5)), v = L.map(() => ri(2, 12)), step = p.step || 2, ch = `<div class="figure">${barSVG(L, v, step)}</div>`, k = p.mode || pick(['read', 'most', 'diff', 'total']);
    if (k === 'read') { const i = ri(0, L.length - 1); return Q(`The bar chart shows pets owned by a class. How many children have a <b>${L[i]}</b>?${ch}`, 'num', v[i], { hint: 'Find the bar, then read across to the scale.', steps: [`The ${L[i]} bar reaches ${v[i]}.`] }); }
    if (k === 'most') { const mx = Math.max(...v); if (v.filter(x => x === mx).length > 1) return F.chart(p); return Q(`Which pet is the <b>most popular</b>?${ch}`, 'choice', L[v.indexOf(mx)], { options: L, show: L[v.indexOf(mx)], hint: 'The tallest bar is the most popular.', steps: [`${L[v.indexOf(mx)]} has the tallest bar (${mx}).`] }); }
    if (k === 'diff') { const i = 0, j = 1; if (v[i] === v[j]) return F.chart(p); const hi = Math.max(v[i], v[j]), lo = Math.min(v[i], v[j]); return Q(`How many <b>more</b> children chose ${L[v[i] > v[j] ? i : j]} than ${L[v[i] > v[j] ? j : i]}?${ch}`, 'num', hi - lo, { hint: 'Read both bars and subtract.', steps: [`${hi} − ${lo} = ${hi - lo}`] }); }
    return Q(`How many children were asked <b>altogether</b>?${ch}`, 'num', v.reduce((a, b) => a + b, 0), { hint: 'Add up all the bars.', steps: [`${v.join(' + ')} = ${v.reduce((a, b) => a + b, 0)}`] });
  };

  F.coord = p => {
    const k = p.mode || 'quad', x = ri(-8, 8) || 3, y = ri(-8, 8) || -4;
    if (k === 'quad') { const q = x > 0 && y > 0 ? '1st' : x < 0 && y > 0 ? '2nd' : x < 0 ? '3rd' : '4th'; return Q(`In which <b>quadrant</b> is the point (${P(x)}, ${P(y)})?`, 'choice', q, { options: ['1st', '2nd', '3rd', '4th'], show: q, hint: 'Quadrants go anticlockwise from top-right: 1st (+,+), 2nd (−,+), 3rd (−,−), 4th (+,−).', steps: [`x is ${x > 0 ? 'positive' : 'negative'} and y is ${y > 0 ? 'positive' : 'negative'}: ${q} quadrant.`] }); }
    if (k === 'translate') { const dx = ri(-5, 5), dy = ri(-5, 5); return Q(`Translate the point (${P(x)}, ${P(y)}) by <b>${P(dx)}</b> across (right is positive) and <b>${P(dy)}</b> up. What are the new coordinates? <small>(write like 3, −2)</small>`, 'pair', [x + dx, y + dy], { show: `(${P(x + dx)}, ${P(y + dy)})`, hint: 'Add the across move to x and the up move to y.', steps: [`x: ${P(x)} + ${P(dx)} = ${P(x + dx)}`, `y: ${P(y)} + ${P(dy)} = ${P(y + dy)}`] }); }
    if (k === 'reflectX') return Q(`Reflect (${P(x)}, ${P(y)}) in the <b>x-axis</b>. <small>(write like 3, −2)</small>`, 'pair', [x, -y], { show: `(${P(x)}, ${P(-y)})`, hint: 'A reflection in the x-axis flips up and down: y changes sign.', steps: [`x stays ${P(x)}, y becomes ${P(-y)}.`] });
    if (k === 'reflectY') return Q(`Reflect (${P(x)}, ${P(y)}) in the <b>y-axis</b>. <small>(write like 3, −2)</small>`, 'pair', [-x, y], { show: `(${P(-x)}, ${P(y)})`, hint: 'A reflection in the y-axis flips left and right: x changes sign.', steps: [`x becomes ${P(-x)}, y stays ${P(y)}.`] });
    if (k === 'rot') return Q(`Rotate (${P(x)}, ${P(y)}) by <b>180°</b> about the origin. <small>(write like 3, −2)</small>`, 'pair', [-x, -y], { show: `(${P(-x)}, ${P(-y)})`, hint: 'A half turn about the origin changes the sign of both coordinates.', steps: [`(${P(x)}, ${P(y)}) → (${P(-x)}, ${P(-y)})`] });
    return Q(`A point is <b>${Math.abs(x)}</b> units ${x >= 0 ? 'right' : 'left'} and <b>${Math.abs(y)}</b> units ${y >= 0 ? 'up' : 'down'} from the origin. What are its coordinates? <small>(write like 3, −2)</small>`, 'pair', [x, y], { show: `(${P(x)}, ${P(y)})`, hint: 'Coordinates are (across, up). Left and down are negative.', steps: [`(${P(x)}, ${P(y)})`] });
  };

  F.turn = p => {
    const D = ['North', 'East', 'South', 'West'], i = ri(0, 3), k = pick(p.mode ? [p.mode] : ['quarter', 'half', 'three']), cw = Math.random() < .6, n = k === 'quarter' ? 1 : k === 'half' ? 2 : 3, ans = D[(i + (cw ? n : 4 - n)) % 4];
    return Q(`You face <b>${D[i]}</b>. You turn <b>${k === 'quarter' ? 'a quarter turn' : k === 'half' ? 'a half turn' : 'three-quarters of a turn'}</b> ${cw ? 'clockwise' : 'anticlockwise'}. Which way do you face now?`, 'choice', ans, { options: D, show: ans, hint: 'Clockwise is the way clock hands move. A quarter turn is 90°.', steps: [`${n * 90}° ${cw ? 'clockwise' : 'anticlockwise'} from ${D[i]} gives ${ans}.`] });
  };

  F.fcomp = p => {
    const k = p.mode || pick(['shaded', 'compare', 'equal']);
    if (k === 'shaded') { let d, n; do { d = ri(3, 10); n = ri(1, d - 1); } while (gcd(n, d) !== 1); return Q(`What fraction of the bar is shaded? <small>(write like 3/8)</small>${shadeSVG(n, d)}`, 'frac', n / d, { allowDecimal: false, show: `${n}/${d}`, hint: 'Count the shaded parts for the top and all the parts for the bottom.', steps: [`${n} shaded out of ${d} equal parts = ${n}/${d}`] }); }
    if (k === 'compare') { let a, b, c, d; do { b = ri(2, 9); d = ri(2, 9); a = ri(1, b - 1); c = ri(1, d - 1); } while (a * d === b * c || b === d); const big = a * d > b * c ? `${a}/${b}` : `${c}/${d}`; return Q(`Which fraction is <b>bigger</b>: ${a}/${b} or ${c}/${d}?`, 'choice', big, { options: [`${a}/${b}`, `${c}/${d}`], show: big, hint: 'Make the denominators the same, or change both to decimals.', steps: [`${a}/${b} = ${(a / b).toFixed(2)}`, `${c}/${d} = ${(c / d).toFixed(2)}`, `${big} is bigger.`] }); }
    const n = ri(1, 4), d = n + ri(1, 4), m = ri(2, 4), ans = `${n * m}/${d * m}`, o = new Set([ans]); while (o.size < 4) o.add(`${ri(1, 9)}/${ri(2, 12)}`); return Q(`Which fraction is <b>equal</b> to ${n}/${d}?`, 'choice', ans, { options: shuffle([...o]), show: ans, hint: 'Multiply the top and the bottom by the same number.', steps: [`${n}×${m} = ${n * m}, ${d}×${m} = ${d * m}`] });
  };

  F.mental = p => {
    const k = p.mode || pick(['near', 'comp100', 'x10', 'd10', 'x100', 'dbl2', 'half2', 'make10']);
    if (k === 'near') { const n = ri(3, 9); return Q(`Use doubles to work out <b>${n} + ${n + 1}</b>.`, 'num', 2 * n + 1, { hint: `Double ${n}, then add 1.`, steps: [`Double ${n} = ${2 * n}`, `${2 * n} + 1 = ${2 * n + 1}`] }); }
    if (k === 'comp100') { const n = ri(1, 19) * 5; return Q(`${n} + ? = <b>100</b>`, 'num', 100 - n, { hint: 'Count up to the next ten, then to 100.', steps: [`100 − ${n} = ${100 - n}`] }); }
    if (k === 'x10') { const n = ri(2, 99); return Q(`${n} × 10 = ?`, 'num', n * 10, { hint: 'Each digit moves one place left. Put a 0 in the ones place.', steps: [`${n} × 10 = ${n * 10}`] }); }
    if (k === 'd10') { const n = ri(2, 99); return Q(`${n * 10} ÷ 10 = ?`, 'num', n, { hint: 'Each digit moves one place right.', steps: [`${n * 10} ÷ 10 = ${n}`] }); }
    if (k === 'x100') { const n = ri(2, 99); return Q(`${n} × 100 = ?`, 'num', n * 100, { hint: 'Each digit moves two places left.', steps: [`${n} × 100 = ${n * 100}`] }); }
    if (k === 'dbl2') { const n = ri(12, 49); return Q(`<b>Double</b> ${n}.`, 'num', 2 * n, { hint: `Double the tens and double the ones, then add.`, steps: [`Double ${Math.floor(n / 10) * 10} = ${Math.floor(n / 10) * 20}`, `Double ${n % 10} = ${2 * (n % 10)}`, `${Math.floor(n / 10) * 20} + ${2 * (n % 10)} = ${2 * n}`] }); }
    if (k === 'half2') { const n = ri(6, 49) * 2; return Q(`Find <b>half</b> of ${n}.`, 'num', n / 2, { hint: 'Halve the tens and halve the ones.', steps: [`${n} ÷ 2 = ${n / 2}`] }); }
    const a = ri(5, 9), b = ri(3, 9), c = 10 - a; return Q(`Use “make ten” to work out <b>${a} + ${b}</b>.`, 'num', a + b, { hint: `Split ${b}: ${a} + ${c} = 10, then add the ${b - c} that is left.`, steps: [`${a} + ${c} = 10`, `10 + ${b - c} = ${a + b}`] });
  };

  F.numvar = p => {
    const k = p.mode || 'orderBig';
    if (k === 'orderBig') { const a = new Set(); while (a.size < 4) a.add(ri(1000, 99999)); const v = [...a], desc = Math.random() < .5, s = [...v].sort((x, y) => desc ? y - x : x - y); return Q(`Put in order, <b>${desc ? 'biggest' : 'smallest'} first</b>: ${v.join(', ')}. <small>(write like 3, 5, 8)</small>`, 'pair', s, { show: s.join(', '), hint: 'Compare the number of digits first, then the leftmost digits.', steps: [s.join(', ')] }); }
    if (k === 'negOrder') { const a = new Set(); while (a.size < 4) a.add(ri(-9, 9)); const v = [...a], s = [...v].sort((x, y) => x - y); return Q(`Order from <b>smallest to biggest</b>: ${v.map(P).join(', ')}. <small>(write like −3, 0, 2)</small>`, 'pair', s, { show: s.map(P).join(', '), hint: 'The further left on a number line, the smaller. −9 is smaller than −1.', steps: [s.map(P).join(', ')] }); }
    if (k === 'roman') { const R = [[1, 'I'], [4, 'IV'], [5, 'V'], [9, 'IX'], [10, 'X'], [14, 'XIV'], [19, 'XIX'], [20, 'XX'], [40, 'XL'], [50, 'L'], [90, 'XC'], [100, 'C']]; const r = pick(R); return Q(`What number is the Roman numeral <b>${r[1]}</b>?`, 'num', r[0], { hint: 'I = 1, V = 5, X = 10, L = 50, C = 100. A smaller letter before a bigger one is taken away.', steps: [`${r[1]} = ${r[0]}`] }); }
    const n = ri(p.min || 10000, p.max || 999999), s = String(n), pos = ri(0, s.length - 1), d = +s[pos], v = d * Math.pow(10, s.length - 1 - pos), name = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'][s.length - 1 - pos];
    if (d === 0) return F.numvar(p); return Q(`In <b>${n.toLocaleString('en-US')}</b>, what is the value of the digit <b>${d}</b> in the ${name} place?`, 'num', v, { hint: 'Value = digit × place value.', steps: [`${d} in the ${name} place is worth ${v}.`] });
  };

  F.prop = p => {
    const k = p.mode || pick(['unit', 'best', 'recipe']), n = ri(2, 6), c = ri(2, 9) * n, m = ri(2, 8);
    if (k === 'unit') return Q(`<b>${n}</b> notebooks cost <b>$${c}</b>. How much do <b>${m}</b> notebooks cost ($)?`, 'num', c / n * m, { hint: 'Find the cost of one first, then multiply.', steps: [`1 notebook = ${c} ÷ ${n} = ${c / n}`, `${m} notebooks = ${c / n} × ${m} = ${c / n * m}`] });
    if (k === 'recipe') { const f = ri(2, 4), a = ri(1, 6) * 50; return Q(`A recipe for <b>${f}</b> people uses <b>${a * f} g</b> of flour. How much flour is needed for <b>${f * 3}</b> people (g)?`, 'num', a * f * 3, { hint: 'The number of people is multiplied by 3, so multiply the flour by 3.', steps: [`${f * 3} ÷ ${f} = 3`, `${a * f} × 3 = ${a * f * 3}`] }); }
    const pa = ri(2, 5), qa = pa * ri(2, 4), pb = pa + ri(1, 3), qb = pb * ri(2, 4); const ua = qa / pa, ub = qb / pb; if (Math.abs(ua - ub) < .01) return F.prop(p); const best = ua < ub ? 'A' : 'B'; return Q(`Which is the <b>better buy</b>? A: ${pa} items for $${qa}. B: ${pb} items for $${qb}.`, 'choice', best, { options: ['A', 'B'], show: best, hint: 'Work out the price of one item for each, then compare.', steps: [`A: ${qa} ÷ ${pa} = ${ua.toFixed(2)} each`, `B: ${qb} ÷ ${pb} = ${ub.toFixed(2)} each`, `${best} is cheaper per item.`] });
  };

  F.speed = p => {
    const k = p.mode || pick(['s', 'd', 't']), sp = ri(2, 12) * 5, t = ri(2, 6), d = sp * t;
    if (k === 's') return Q(`A car travels <b>${d} km</b> in <b>${t} hours</b>. What is its average speed (km/h)?`, 'num', sp, { hint: 'Speed = distance ÷ time.', steps: [`${d} ÷ ${t} = ${sp}`] });
    if (k === 'd') return Q(`A cyclist rides at <b>${sp} km/h</b> for <b>${t} hours</b>. How far does she go (km)?`, 'num', d, { hint: 'Distance = speed × time.', steps: [`${sp} × ${t} = ${d}`] });
    return Q(`A train travels <b>${d} km</b> at <b>${sp} km/h</b>. How long does it take (hours)?`, 'num', t, { hint: 'Time = distance ÷ speed.', steps: [`${d} ÷ ${sp} = ${t}`] });
  };

  F.seqG = p => {
    const k = p.mode || pick(['geo', 'quad', 'tn', 'tt']);
    if (k === 'geo') { const a = ri(1, 4), r = pick([2, 3, 5]); return Q(`Find the next term: <b>${a}, ${a * r}, ${a * r * r}, ${a * r ** 3}, …</b>`, 'num', a * r ** 4, { hint: 'Each term is multiplied by the same number. Divide to find it.', steps: [`${a * r} ÷ ${a} = ${r}`, `${a * r ** 3} × ${r} = ${a * r ** 4}`] }); }
    if (k === 'quad') { const a = ri(1, 3), b = ri(0, 4), c = ri(0, 5), t = n => a * n * n + b * n + c; return Q(`The nth term of a sequence is <b>${a === 1 ? '' : a}n² ${b ? '+ ' + b + 'n ' : ''}+ ${c}</b>. Find the 5th term.`.replace(/\+ 0$/, ''), 'num', t(5), { hint: 'Replace n with 5. Square first.', steps: [`n² = 25`, `${a}×25 + ${b}×5 + ${c} = ${t(5)}`] }); }
    if (k === 'tn') { const a = ri(2, 7), b = ri(-5, 9), n = ri(10, 30); return Q(`The nth term of a sequence is <b>${a}n ${b < 0 ? '−' : '+'} ${Math.abs(b)}</b>. Find the <b>${n}th</b> term.`, 'num', a * n + b, { hint: `Replace n with ${n}.`, steps: [`${a} × ${n} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${a * n + b}`] }); }
    const a = ri(1, 5), b = ri(1, 5), v = [a, b]; for (let i = 0; i < 4; i++) v.push(v[i] + v[i + 1]); return Q(`Each term is the <b>sum of the two before it</b>: ${v.slice(0, 5).join(', ')}, … What is the next term?`, 'num', v[5], { hint: 'Add the last two terms.', steps: [`${v[3]} + ${v[4]} = ${v[5]}`] });
  };

  F.graphs = p => {
    const k = p.mode || 'yval', m = ri(-4, 5) || 2, c = ri(-6, 8), x = ri(-3, 4);
    if (k === 'yval') return Q(`Find <b>y</b> when <b>x = ${P(x)}</b> on the line <b>y = ${M.poly([m, c])}</b>.`, 'num', m * x + c, { hint: 'Replace x with the number.', steps: [`y = ${m} × ${P(x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${P(m * x + c)}`] });
    if (k === 'xint') { const r = ri(-6, 6) || 2, mm = ri(1, 4); return Q(`Where does <b>y = ${M.poly([mm, -mm * r])}</b> cross the <b>x-axis</b>? <small>(give the x value)</small>`, 'num', r, { hint: 'On the x-axis y = 0. Solve for x.', steps: [`0 = ${M.poly([mm, -mm * r])}`, `x = ${P(r)}`] }); }
    if (k === 'perp') { const mm = pick([2, 4, 5, -2, -4]); return Q(`A line has gradient <b>${P(mm)}</b>. What is the gradient of a line <b>perpendicular</b> to it? <small>(decimal)</small>`, 'num', -1 / mm, { tol: 1e-3, hint: 'Perpendicular gradient = −1 ÷ gradient (flip it and change the sign).', steps: [`−1 ÷ ${P(mm)} = ${num(-1 / mm)}`] }); }
    const h = ri(-5, 5), kk = ri(-6, 6); return Q(`What are the coordinates of the <b>turning point</b> of y = (x ${h < 0 ? '+' : '−'} ${Math.abs(h) || 0})² ${kk < 0 ? '−' : '+'} ${Math.abs(kk)}? <small>(write like 3, −2)</small>`, 'pair', [h, kk], { show: `(${P(h)}, ${P(kk)})`, hint: 'y = (x − a)² + b has its turning point at (a, b).', steps: [`The turning point is (${P(h)}, ${P(kk)}).`] });
  };

  F.angp = p => {
    const k = p.mode || pick(['alt', 'corr', 'co', 'iso', 'ext']), a = ri(4, 16) * 10;
    if (k === 'alt') return Q(`Two parallel lines are cut by a transversal. One angle is <b>${a}°</b>. What is the <b>alternate</b> angle (°)?`, 'num', a, { hint: 'Alternate angles (Z shape) are equal.', steps: [`Alternate angles are equal: ${a}°.`] });
    if (k === 'corr') return Q(`Two parallel lines are cut by a transversal. One angle is <b>${a}°</b>. What is the <b>corresponding</b> angle (°)?`, 'num', a, { hint: 'Corresponding angles (F shape) are equal.', steps: [`Corresponding angles are equal: ${a}°.`] });
    if (k === 'co') return Q(`Two parallel lines are cut by a transversal. One angle is <b>${a}°</b>. What is the <b>co-interior</b> angle on the same side (°)?`, 'num', 180 - a, { hint: 'Co-interior angles (C shape) add up to 180°.', steps: [`180 − ${a} = ${180 - a}`] });
    if (k === 'iso') { const b = ri(3, 8) * 10; return Q(`An isosceles triangle has a top angle of <b>${180 - 2 * b}°</b>. What is each <b>base angle</b> (°)?`, 'num', b, { hint: 'Base angles are equal. Share what is left of 180°.', steps: [`180 − ${180 - 2 * b} = ${2 * b}`, `${2 * b} ÷ 2 = ${b}`] }); }
    const x = ri(3, 10) * 10, y = ri(3, 10) * 10; return Q(`In a triangle, two interior angles are ${x}° and ${y}°. What is the <b>exterior angle</b> next to the third angle (°)?`, 'num', x + y, { hint: 'An exterior angle equals the sum of the two opposite interior angles.', steps: [`${x} + ${y} = ${x + y}`] });
  };

  F.circ = p => {
    const k = p.mode || pick(['semi', 'centre', 'cyclic', 'tangent']), a = ri(3, 8) * 10;
    if (k === 'semi') return Q(`An angle is drawn in a <b>semicircle</b>. What size is it (°)?`, 'num', 90, { hint: 'The angle in a semicircle is always a right angle.', steps: ['Angle in a semicircle = 90°.'] });
    if (k === 'centre') return Q(`An angle at the circumference is <b>${a}°</b>. What is the angle at the <b>centre</b> on the same arc (°)?`, 'num', 2 * a, { hint: 'The angle at the centre is twice the angle at the circumference.', steps: [`2 × ${a} = ${2 * a}`] });
    if (k === 'cyclic') return Q(`A cyclic quadrilateral has an angle of <b>${a + 30}°</b>. What is the <b>opposite</b> angle (°)?`, 'num', 180 - a - 30, { hint: 'Opposite angles in a cyclic quadrilateral add up to 180°.', steps: [`180 − ${a + 30} = ${150 - a}`] });
    return Q(`A tangent touches a circle at point A. What angle does it make with the <b>radius</b> at A (°)?`, 'num', 90, { hint: 'A tangent is perpendicular to the radius at the point of contact.', steps: ['The angle is 90°.'] });
  };

  F.bear = p => {
    const k = p.mode || 'back', b = ri(1, 17) * 20; if (k === 'back') return Q(`The bearing of B from A is <b>${String(b).padStart(3, '0')}°</b>. What is the bearing of A from B (°)?`, 'num', (b + 180) % 360, { hint: 'Add 180° (or subtract 180° if the total passes 360°).', steps: [`${b} ${b < 180 ? '+' : '−'} 180 = ${(b + 180) % 360}`] });
    const D = [['North', 0], ['East', 90], ['South', 180], ['West', 270], ['North-East', 45], ['South-West', 225]], d = pick(D); return Q(`What is the bearing of <b>${d[0]}</b>? <small>(degrees)</small>`, 'num', d[1], { hint: 'Bearings are measured clockwise from North.', steps: [`${d[0]} = ${d[1]}°`] });
  };

  F.sa = p => {
    const k = p.mode || pick(['cuboid', 'sphere', 'cone', 'sector', 'volk']);
    if (k === 'cuboid') { const l = ri(2, 8), w = ri(2, 6), h = ri(2, 6); return Q(`Find the <b>surface area</b> of a cuboid ${l} cm × ${w} cm × ${h} cm (cm²).`, 'num', 2 * (l * w + l * h + w * h), { hint: 'Find the area of each pair of faces: 2(lw + lh + wh).', steps: [`2 × (${l * w} + ${l * h} + ${w * h}) = ${2 * (l * w + l * h + w * h)}`] }); }
    if (k === 'sphere') { const r = ri(1, 6); return Q(`Find the <b>volume</b> of a sphere with radius <b>${r} cm</b>. Use π = 3.14 and give 2 d.p. <small>(volume = 4/3 π r³)</small>`, 'num', +(4 / 3 * 3.14 * r ** 3).toFixed(2), { tol: .02, hint: 'Volume = 4/3 × π × r³.', steps: [`r³ = ${r ** 3}`, `4/3 × 3.14 × ${r ** 3} = ${(4 / 3 * 3.14 * r ** 3).toFixed(2)}`] }); }
    if (k === 'cone') { const r = ri(2, 6), h = ri(3, 9); return Q(`Find the <b>volume</b> of a cone with radius ${r} cm and height ${h} cm. Use π = 3.14, 2 d.p. <small>(⅓πr²h)</small>`, 'num', +(3.14 * r * r * h / 3).toFixed(2), { tol: .02, hint: 'A cone is one third of the cylinder with the same base and height.', steps: [`3.14 × ${r * r} × ${h} ÷ 3 = ${(3.14 * r * r * h / 3).toFixed(2)}`] }); }
    if (k === 'sector') { const r = ri(2, 9), a = pick([45, 60, 90, 120, 180]); return Q(`Find the <b>area</b> of a sector with radius ${r} cm and angle ${a}°. Use π = 3.14, 2 d.p.`, 'num', +(a / 360 * 3.14 * r * r).toFixed(2), { tol: .02, hint: 'Sector = (angle ÷ 360) × πr².', steps: [`${a}/360 × 3.14 × ${r * r} = ${(a / 360 * 3.14 * r * r).toFixed(2)}`] }); }
    const f = pick([2, 3, 4]), v = ri(2, 9); return Q(`Two similar solids have lengths in the ratio 1 : ${f}. The small one has volume <b>${v} cm³</b>. What is the volume of the large one (cm³)?`, 'num', v * f ** 3, { hint: 'Volume scales by the length scale factor cubed.', steps: [`${f}³ = ${f ** 3}`, `${v} × ${f ** 3} = ${v * f ** 3}`] });
  };

  F.fin = p => {
    const k = p.mode || pick(['simple', 'profit', 'exchange', 'tax']);
    if (k === 'simple') { const P0 = ri(2, 20) * 100, r = ri(2, 8), t = ri(2, 5); return Q(`Find the <b>simple interest</b> on $${P0} at ${r}% per year for ${t} years ($).`, 'num', P0 * r * t / 100, { hint: 'Simple interest = principal × rate × years ÷ 100.', steps: [`${P0} × ${r} × ${t} ÷ 100 = ${P0 * r * t / 100}`] }); }
    if (k === 'profit') { const c = ri(2, 20) * 10, pp = pick([10, 20, 25, 50]), s = c * (100 + pp) / 100; return Q(`A shop buys an item for <b>$${c}</b> and sells it for <b>$${s}</b>. What is the <b>percentage profit</b>?`, 'num', pp, { hint: 'Profit % = profit ÷ cost price × 100.', steps: [`Profit = ${s} − ${c} = ${s - c}`, `${s - c} ÷ ${c} × 100 = ${pp}`] }); }
    if (k === 'exchange') { const r = pick([2, 3, 4, 5]), a = ri(2, 20) * 10; return Q(`$1 = ${r} local coins. How many coins do you get for <b>$${a}</b>?`, 'num', a * r, { hint: 'Multiply by the exchange rate.', steps: [`${a} × ${r} = ${a * r}`] }); }
    const a = ri(2, 20) * 10, t = pick([5, 10, 20]); return Q(`A meal costs <b>$${a}</b> before ${t}% tax. What is the <b>total</b> with tax ($)?`, 'num', a * (100 + t) / 100, { hint: `Multiply by ${1 + t / 100}.`, steps: [`${a} × ${1 + t / 100} = ${a * (100 + t) / 100}`] });
  };

  F.nt = p => {
    const k = p.mode || pick(['lpf', 'cnt', 'root', 'surd', 'bounds', 'dens']);
    if (k === 'lpf') { const pr = [2, 3, 5, 7, 11, 13], a = pick(pr), b = pick(pr), c = pick(pr), n = a * a * b * c, lg = Math.max(a, b, c); return Q(`What is the <b>largest prime factor</b> of ${n}?`, 'num', lg, { hint: 'Break it into prime factors by dividing by 2, 3, 5, 7…', steps: [`${n} = ${[a, a, b, c].sort((x, y) => x - y).join(' × ')}`, `Largest: ${lg}`] }); }
    if (k === 'cnt') { const a = pick([2, 3]), b = pick([5, 7]), x = ri(1, 3), y = ri(1, 2), n = a ** x * b ** y; let d = 0; for (let i = 1; i <= n; i++) if (n % i === 0) d++; return Q(`How many <b>factors</b> does ${n} have?`, 'num', d, { hint: 'Write n = p^a × q^b. The number of factors is (a+1)(b+1).', steps: [`${n} = ${a}^${x} × ${b}^${y}`, `(${x}+1)(${y}+1) = ${d}`] }); }
    if (k === 'root') { const b = pick([8, 27, 64, 125]), r = Math.round(Math.cbrt(b)); return Q(`Work out <b>${b}<sup>1/3</sup></b> (the cube root of ${b}).`, 'num', r, { hint: 'The power 1/3 means cube root: what number times itself three times gives it?', steps: [`${r} × ${r} × ${r} = ${b}`] }); }
    if (k === 'surd') { const a = ri(2, 6), n = pick([2, 3, 5, 6]); return Q(`√${a * a * n} can be written as <b>a√${n}</b>. Find a.`, 'num', a, { hint: `Pull out the square factor: ${a * a * n} = ${a * a} × ${n}.`, steps: [`√${a * a} = ${a}`, `√${a * a * n} = ${a}√${n}`] }); }
    if (k === 'bounds') { const v = ri(30, 90) / 10, up = Math.random() < .5; return Q(`A length is <b>${v} cm</b>, correct to <b>1 decimal place</b>. What is its <b>${up ? 'upper' : 'lower'} bound</b>?`, 'num', +(v + (up ? .05 : -.05)).toFixed(2), { hint: 'The measurement could be up to half of the last place value higher or lower.', steps: [`Half of 0.1 = 0.05`, `${v} ${up ? '+' : '−'} 0.05 = ${(v + (up ? .05 : -.05)).toFixed(2)}`] }); }
    const m = ri(2, 9) * 10, v = ri(2, 5) * 5; return Q(`A block has mass <b>${m} g</b> and volume <b>${v} cm³</b>. Find its <b>density</b> (g/cm³).`, 'num', m / v, { tol: 1e-3, hint: 'Density = mass ÷ volume.', steps: [`${m} ÷ ${v} = ${num(m / v)}`] });
  };

  F.prob2 = p => {
    const k = p.mode || pick(['or', 'norepl', 'relf', 'tree']);
    if (k === 'or') { const a = ri(1, 4), b = ri(1, 4), t = 12; return Q(`A fair spinner has ${t} equal sections: ${a} red, ${b} blue, the rest green. Find P(red <b>or</b> blue). <small>(fraction)</small>`, 'frac', (a + b) / t, { allowDecimal: false, show: `${M.simp(a + b, t)[0]}/${M.simp(a + b, t)[1]}`, hint: 'For events that cannot both happen, add the probabilities.', steps: [`${a}/${t} + ${b}/${t} = ${a + b}/${t}`] }); }
    if (k === 'norepl') { const r = ri(2, 5), b = ri(2, 5), t = r + b, [sn, sd] = M.simp(r * (r - 1), t * (t - 1)); return Q(`A bag has ${r} red and ${b} blue counters. Two are taken <b>without replacement</b>. Find P(both red). <small>(fraction)</small>`, 'frac', r * (r - 1) / (t * (t - 1)), { allowDecimal: false, show: sd === 1 ? '1' : `${sn}/${sd}`, hint: 'After taking one red, there is one fewer red and one fewer counter.', steps: [`${r}/${t} × ${r - 1}/${t - 1} = ${r * (r - 1)}/${t * (t - 1)}`] }); }
    if (k === 'relf') { const n = pick([20, 40, 50, 100]), x = ri(2, n / 2 - 1); return Q(`A coin is tossed ${n} times and lands heads <b>${x}</b> times. What is the <b>relative frequency</b> of heads? <small>(decimal)</small>`, 'num', +(x / n).toFixed(3), { tol: 1e-3, hint: 'Relative frequency = number of successes ÷ number of trials.', steps: [`${x} ÷ ${n} = ${num(x / n)}`] }); }
    const a = pick([2, 3, 4, 5]), b = a + ri(1, 3), [sn, sd] = M.simp(a, b); return Q(`The probability of rain on Monday is <b>${a}/${b}</b>. Rain on Tuesday is independent with the same probability. Find P(rain on <b>both</b> days). <small>(fraction)</small>`, 'frac', a * a / (b * b), { allowDecimal: false, show: `${M.simp(a * a, b * b)[0]}/${M.simp(a * a, b * b)[1]}`, hint: 'Independent events: multiply.', steps: [`${a}/${b} × ${a}/${b} = ${a * a}/${b * b}`] });
  };
})();
