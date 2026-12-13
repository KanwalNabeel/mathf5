/* IGCSE Extended, part 3: cumulative frequency (E9.6), histograms (E9.7), conditional probability (E8.4). */
(() => {
  const { ri, pick, simp } = M;
  const { Q, N } = M.cam, A = M.add, S = M.X.S, X = M.X, c = X.c, V = M.V;
  const OPT = { tol: 0.051 };
  const r1 = x => Math.round(x * 10) / 10;
  const ls = (...rows) => X.stack(...rows.map((r, k) => V.eq([r], k * 1.3)));
  const F = (prompt, n, d, hint, steps, o) => { const [a, b] = simp(n, d); return Q(prompt, 'frac', n / d, Object.assign({ show: b === 1 ? String(a) : `${a}/${b}`, hint, steps }, o)); };

  /* ====================================================== CUMULATIVE FREQUENCY */
  const classes = (start, w, fr) => fr.map((f, k) => ({ lo: start + k * w, hi: start + (k + 1) * w, f }));
  const cum = cl => { let s = 0; return cl.map(k => (s += k.f)); };
  const interp = (cl, p) => { let before = 0; for (const k of cl) { if (p <= before + k.f + 1e-9) return k.lo + (p - before) / k.f * (k.hi - k.lo); before += k.f; } return cl[cl.length - 1].hi; };
  const cumAt = (cl, x) => { let before = 0; for (const k of cl) { if (x <= k.hi + 1e-9) return before + (x - k.lo) / (k.hi - k.lo) * k.f; before += k.f; } return before; };
  const tbl = (cl, unit) => `<br><i>${cl.map(k => `${k.lo} &lt; ${unit} ≤ ${k.hi}: ${k.f}`).join(' &nbsp;|&nbsp; ')}</i>`;
  const ogive = (cl, o = {}) => {
    const pts = [[cl[0].lo, 0]]; let s = 0; cl.forEach(k => { s += k.f; pts.push([k.hi, s]); });
    const f = x => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return pts[i - 1][1] + (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]) * (pts[i][1] - pts[i - 1][1]); return pts[pts.length - 1][1]; };
    return X.plot({ xmin: cl[0].lo, xmax: cl[cl.length - 1].hi, ymin: 0, ymax: s, gx: (cl[0].hi - cl[0].lo), gy: s / 4, w: 430, h: 300, mw: 440, fns: [{ f, c: c.K }], pts: pts.map(([x, y], k) => [x, y, c.K, '', .2 + k * .2]), ...o });
  };

  A(10, 'g10-e-cumfreq', 's', 'Cumulative frequency, medians and quartiles', 'A cumulative frequency graph adds up the frequencies as you go. Read the median and quartiles off the curve.',
    { i: '📈', l: 'Exam boards and health services use cumulative frequency to find, for example, the mark that 90% of people are below.',
      w: 'The median splits the data in half, so it is at the halfway point of the cumulative frequency. The quartiles split it into quarters. Reading across from the vertical axis and down to the horizontal axis gives the values.',
      m: 'Plot each cumulative frequency at the upper class boundary, not the middle of the class.',
      r: ['Cumulative frequency is a running total.', 'Plot points at the upper class boundary and join with a smooth curve.', 'Median at n/2, lower quartile at n/4, upper quartile at 3n/4.', 'Interquartile range = upper quartile − lower quartile.', 'To count values above a number, subtract its cumulative frequency from n.'],
      k: ['cumulative', 'median', 'quartile', 'interquartile range', 'percentile'] },
    () => {
      const w = pick([10, 20]), start = pick([0, 10, 20, 40]), tot = pick([40, 60, 80, 100, 120]);
      let fr; do { const wt = [ri(1, 3), ri(3, 6), ri(5, 9), ri(3, 6), ri(1, 3)]; const sw = wt.reduce((a, b) => a + b); fr = wt.map(x => Math.max(1, Math.round(x * tot / sw))); fr[2] += tot - fr.reduce((a, b) => a + b, 0); } while (fr.some(f => f < 1) || fr.reduce((a, b) => a + b) !== tot);
      const cl = classes(start, w, fr), cf = cum(cl), t = pick([0, 1, 2, 3, 4]), unit = pick(['x', 't', 'm']), tab = tbl(cl, unit);
      if (t === 0) { const k = ri(1, 3), v = cf[k]; return N(`The table shows grouped data for ${tot} values.${tab}<br>How many values are <b>${cl[k].hi} or less</b>?`, v, 'Add the frequencies up to and including that class. This is the cumulative frequency.', [`${fr.slice(0, k + 1).join(' + ')} = ${v}`]); }
      if (t === 1) { const p = tot / 2, v = interp(cl, p); return N(`The table shows grouped data for ${tot} values.${tab}<br>Use linear interpolation to estimate the <b>median</b>. Give your answer to 1 decimal place.`, r1(v), `The median is the ${tot / 2}th value. Find its class, then count how far into the class it is.`, [`Position of the median = ${tot} ÷ 2 = ${p}`, `Estimate = lower boundary + (position − cumulative before) ÷ frequency × width`, `Median ≈ ${r1(v)}`], OPT); }
      if (t === 2) { const q1 = interp(cl, tot / 4), q3 = interp(cl, 3 * tot / 4), v = q3 - q1; return N(`The table shows grouped data for ${tot} values.${tab}<br>Use linear interpolation to estimate the <b>interquartile range</b>. Give your answer to 1 decimal place.`, r1(v), `Lower quartile at ${tot / 4}th value, upper quartile at the ${3 * tot / 4}th value. Subtract.`, [`LQ = ${r1(q1)} (position ${tot / 4})`, `UQ = ${r1(q3)} (position ${3 * tot / 4})`, `IQR = ${r1(q3)} − ${r1(q1)} = ${r1(v)}`], { tol: 0.11 }); }
      if (t === 3) { const x = cl[ri(1, 3)].lo + w / 2, v = tot - cumAt(cl, x); return N(`The table shows grouped data for ${tot} values.${tab}<br>Use linear interpolation to estimate how many values are <b>greater than ${x}</b>.`, Math.round(v * 100) / 100, `Find how many are ${x} or less, then subtract from ${tot}.`, [`Number up to ${x} ≈ ${cumAt(cl, x)}`, `${tot} − ${cumAt(cl, x)} = ${v}`], OPT); }
      const pc = pick([10, 90, 80, 20]), p = tot * pc / 100, v = interp(cl, p); return N(`The table shows grouped data for ${tot} values.${tab}<br>Use linear interpolation to estimate the <b>${pc}th percentile</b>. Give your answer to 1 decimal place.`, r1(v), `The ${pc}th percentile is at ${pc}% of ${tot}, which is the ${p}th value.`, [`Position = ${pc}% of ${tot} = ${p}`, `Percentile ≈ ${r1(v)}`], OPT);
    });

  const mass = classes(40, 10, [6, 14, 30, 20, 10]);
  M.addDeep('g10-e-cumfreq', {
    code: 'E9.6', tier: 'Extended',
    goals: ['Build a cumulative frequency table from a grouped frequency table', 'Plot a cumulative frequency curve using upper class boundaries', 'Read off the median, lower quartile, upper quartile and interquartile range', 'Estimate how many values are above or below a given number', 'Find percentiles from the curve'],
    idea: ['Grouped data hides the individual values, but a cumulative frequency graph lets us estimate the median, quartiles and more.',
      'Cumulative means running total. Each point tells you how many values are up to that boundary.',
      'The graph always rises and never falls, and it ends at the total number of values.'],
    build: () => [
      S('Here is a table of masses of eighty students. To make it cumulative, we add up as we go down. Six, then six plus fourteen, which is twenty, then fifty, seventy, and finally eighty.', X.table(['Mass m (kg)', 'Frequency', 'Cumulative'], [['40 < m ≤ 50', 6, 6], ['50 < m ≤ 60', 14, 20], ['60 < m ≤ 70', 30, 50], ['70 < m ≤ 80', 20, 70], ['80 < m ≤ 90', 10, 80]], { gap: 1 })),
      S('Each cumulative frequency belongs to the upper boundary of its class. Fifty students are at most seventy kilograms, so we plot the point seventy, fifty. We also start the curve at forty, zero.', ogive(mass)),
      S('Join the points with a smooth curve. It rises steeply where the data is most tightly packed, here between sixty and seventy kilograms.', ogive(mass)),
      S('The median is the middle value. With eighty students, it is the fortieth value. Go to forty on the vertical axis, across to the curve and then straight down.', ogive(mass, { segs: [[40, 40, 66.7, 40, c.G, 0], [66.7, 40, 66.7, 0, c.G, 1]], labels: [[75, 34, 'median ≈ 66.7 kg', c.G, 1.5]] })),
      S('Interpolating gives sixty-six point seven kilograms. We went twenty values into a class of thirty, so two thirds of the way across a class of width ten.', ls('Median position = 80 ÷ 2 = 40th value', '60 + (40 − 20) ÷ 30 × 10 = 66.7')),
      S('The quartiles split the data into four equal parts. The lower quartile is at a quarter of the total, the twentieth value. The upper quartile is at three quarters, the sixtieth value.', ls('LQ at 80 ÷ 4 = 20th value', 'UQ at 3 × 80 ÷ 4 = 60th value')),
      S('The twentieth value is exactly sixty, the lower quartile. For the sixtieth value, we are ten values into a class of twenty, which is half way across the class from seventy to eighty, so seventy-five.', ls('LQ = 60 kg', 'UQ = 70 + (60 − 50) ÷ 20 × 10 = 75 kg')),
      S('The interquartile range is the spread of the middle half of the data. Subtract the lower quartile from the upper quartile. Fifteen kilograms.', ls('IQR = 75 − 60 = 15 kg')),
      S('To find how many are heavier than seventy-five kilograms, read the cumulative frequency at seventy-five, which is sixty. Subtract it from eighty to get twenty.', ls('Up to 75 kg: 60', 'Over 75 kg: 80 − 60 = 20')),
      S('Percentiles work the same way. The eightieth percentile is at eighty percent of eighty values, the sixty-fourth value, which is seventy-seven kilograms.', ls('80% of 80 = 64th value', '70 + (64 − 50) ÷ 20 × 10 = 77 kg'))
    ],
    method: ['Make a cumulative frequency column by adding the frequencies as a running total.',
      'Plot points using the upper class boundaries, with the first point at the lowest boundary and zero.',
      'Join with a smooth curve. Do not use a ruler between points.',
      'For the median, use half of n. For quartiles, use n ÷ 4 and 3n ÷ 4. For a percentile, use that percentage of n.',
      'Draw lines across from the vertical axis to the curve, then down to the horizontal axis. Show these on the graph.',
      'To find how many are above a value, subtract the cumulative frequency of that value from n.',
      'Always label the axis you read from and write your answer with units.'],
    exam: [
      { q: 'The masses of 80 students are shown.<br><span class="chips"><span>40&lt;m≤50: 6</span><span>50&lt;m≤60: 14</span><span>60&lt;m≤70: 30</span><span>70&lt;m≤80: 20</span><span>80&lt;m≤90: 10</span></span>Complete the cumulative frequency table: 6, __, __, __, __. [2]', marks: 2, calc: false,
        steps: [{ w: '6, 20, 50, 70, 80', say: 'Add as you go. Six plus fourteen is twenty. Twenty plus thirty is fifty. Fifty plus twenty is seventy. Seventy plus ten is eighty. The final value should equal the total number of students, which is a good check.', m: 'B2', why: 'for all four correct (B1 for two or three correct)' }],
        ans: '6, 20, 50, 70, 80' },
      { q: 'Use the cumulative frequency curve (or linear interpolation) for the masses above to estimate<br>(a) the median, [2]<br>(b) the interquartile range. [3]', marks: 5, calc: false,
        steps: [{ w: '(a) median position = 80 ÷ 2 = 40', say: 'The median is the middle value. There are eighty students, so the median is the fortieth.', m: 'M1', why: 'for reading at 40 on the cumulative frequency axis' },
          { w: 'median ≈ 66.7 kg', say: 'Twenty values into the class sixty to seventy, which has thirty students. Sixty plus two thirds of ten gives sixty-six point seven. Accept answers from a drawn curve between sixty-five and sixty-eight.', m: 'A1', why: 'for 66 to 68 from a curve (66.7 by interpolation)' },
          { w: '(b) LQ at 20th value = 60 kg', say: 'The lower quartile is at a quarter of eighty, the twentieth value. The cumulative frequency at sixty is exactly twenty, so the lower quartile is sixty.', m: 'B1', why: 'for LQ ≈ 60' },
          { w: 'UQ at 60th value = 75 kg', say: 'The upper quartile is at the sixtieth value. We need ten more values past fifty, in a class of twenty. That is halfway, so seventy-five.', m: 'B1', why: 'for UQ ≈ 75' },
          { w: 'IQR = 75 − 60 = 15 kg', say: 'Subtract the quartiles.', m: 'B1', why: 'for 15 (follow through from their quartiles)' }],
        ans: '(a) ≈ 66.7 kg   (b) 15 kg' },
      { q: 'Using the same data, estimate the number of students with a mass greater than 75 kg.', marks: 3, calc: false,
        steps: [{ w: 'Cumulative frequency at 75 kg ≈ 60', say: 'Read the cumulative frequency at seventy-five kilograms. It is halfway through the class seventy to eighty, which has twenty students, after fifty, so sixty.', m: 'M1', why: 'for reading at 75 kg on the curve or interpolating' },
          { w: '60 students are 75 kg or less', say: 'That gives sixty students at seventy-five kilograms or less.', m: 'A1', why: 'for 60 (accept 58 to 62 from a curve)' },
          { w: '80 − 60 = 20 students', say: 'The question asks for greater than seventy-five, so subtract from the total of eighty.', m: 'A1', why: 'for 20 (follow through from their reading)' }],
        ans: '20 students' },
      { q: '80% of the students have a mass less than <i>k</i> kg.<br>Find an estimate for <i>k</i>.', marks: 3, calc: false, video: false,
        steps: [{ w: '80% of 80 = 64', say: 'Eighty percent of eighty is sixty-four, so we read across at sixty-four.', m: 'M1', why: 'for 64' },
          { w: 'k ≈ 77', say: 'Interpolate in the class seventy to eighty. Sixty-four minus fifty is fourteen, out of twenty. That is seventy percent of ten, so seven. Seventy plus seven is seventy-seven.', m: 'M1', why: 'for a correct interpolation or reading across and down' },
          { w: 'k ≈ 77 kg', say: 'Accept readings from a curve from seventy-six to seventy-eight.', m: 'A1', why: 'for 77 (accept 76 to 78)' }],
        ans: 'k ≈ 77' }
    ],
    mistakes: [
      { say: 'Plotting at the middle of the class instead of the upper boundary.', wrong: 'plot (65, 50)', right: 'plot (70, 50)<br>the upper boundary' },
      { say: 'Reading the median from half of the horizontal axis. The median is found from half the total on the cumulative axis.', wrong: 'median = halfway along the mass axis', right: 'median = value at 40 on the vertical axis' },
      { say: 'Joining the points with straight rulers in a smooth-curve question, or ending the curve at the wrong place.', wrong: 'straight line segments', right: 'a smooth curve through all the points' },
      { say: 'Answering the number below instead of above.', wrong: 'Over 75: 60', right: 'Over 75: 80 − 60 = 20' }],
    tips: ['Add a final check: the last cumulative frequency should equal the total number of values.',
      'Use a sharp pencil, draw reading lines on the graph, and label them. Examiners need to see where your answer came from.',
      'Read the scale carefully. Axes often count in twos or fives or tens.',
      'Median is n ÷ 2, lower quartile n ÷ 4, upper quartile 3n ÷ 4. Percentiles use that percentage of n.',
      'The IQR measures the spread of the middle half of the data. It is not affected by extreme values.',
      'Accept the tolerance. Curve readings are estimates, so the mark scheme usually gives a range.']
  });

  /* ====================================================== HISTOGRAMS */
  const hist = (bars, o = {}) => {
    const W = 440, H = 270, mx = 40, my = 28, x0 = bars[0][0], x1 = bars[bars.length - 1][1], ymax = o.ymax || Math.ceil(Math.max(...bars.map(b => b[2])) * 1.15 * 2) / 2 || 1, gy = o.gy || ymax / 5;
    const px = v => mx + (v - x0) / (x1 - x0) * (W - mx - 14), py = v => H - my - v / ymax * (H - my - 16);
    let s = '';
    for (let v = 0; v <= ymax + 1e-9; v += gy) s += `<line x1="${mx}" y1="${py(v)}" x2="${W - 14}" y2="${py(v)}" stroke="rgba(255,255,255,.16)"/>` + X.txt(mx - 6, py(v) + 4, +v.toFixed(2), { s: 11, a: 'end', w: 500 });
    bars.forEach(([lo, hi, h, col], k) => { s += X.poly([[px(lo), py(0)], [px(lo), py(h)], [px(hi), py(h)], [px(hi), py(0)]], { fill: col || 'rgba(253,110,136,.55)', c: '#fff', w: 2.5, i: .2 + k * .35 }); if (o.vals) s += X.txt((px(lo) + px(hi)) / 2, py(h) - 6, o.vals[k] == null ? '' : o.vals[k], { s: 13, f: c.Y, i: .6 + k * .35 }); });
    const ticks = [...new Set(bars.flatMap(b => [b[0], b[1]]))]; ticks.forEach(v => { s += X.txt(px(v), H - my + 16, v, { s: 11, w: 500 }); });
    s += `<line x1="${mx}" y1="16" x2="${mx}" y2="${py(0)}" stroke="#fff" stroke-width="2.5"/><line x1="${mx}" y1="${py(0)}" x2="${W - 14}" y2="${py(0)}" stroke="#fff" stroke-width="2.5"/>` + X.txt(W / 2, H - 4, o.xl || 'x', { s: 13, f: c.Y }) + `<text x="12" y="${H / 2}" transform="rotate(-90 12 ${H / 2})" text-anchor="middle" font-size="12" font-weight="700" fill="${c.Y}">Frequency density</text>`;
    return X.svg(W, H, s, 440);
  };
  const age = [[0, 10, 3], [10, 20, 4.5], [20, 40, 3], [40, 70, 1.2]];

  A(10, 'g10-e-hist', 's', 'Histograms with unequal class widths', 'In a histogram the area of each bar shows the frequency. The height is the frequency density = frequency ÷ class width.',
    { i: '📊', l: 'Population statistics group ages into bands of different widths. A histogram stops wide bands from looking bigger than they really are.',
      w: 'If the classes have different widths, a taller bar does not mean more values. A wide class collects more values just by being wide. Dividing by the width makes the comparison fair, and then area stands for frequency.',
      m: 'The vertical axis is frequency density, not frequency. Always divide the frequency by the class width to get the height.',
      r: ['Frequency density = frequency ÷ class width.', 'Frequency = frequency density × class width = area of the bar.', 'There are no gaps between bars for continuous data.', 'The total frequency is the total area.', 'To estimate part of a class, take that part of the width times the height.'],
      k: ['frequency density', 'class width', 'continuous', 'histogram'] },
    () => {
      const t = pick([0, 1, 2, 3]), w = pick([5, 10, 15, 20, 25]);
      if (t === 0) { const fd = pick([0.4, 0.8, 1.2, 1.6, 2, 2.5, 3]), f = Math.round(fd * w * 100) / 100; if (!Number.isInteger(f)) return M.makeQuestion(M.topics['g10-e-hist']); return N(`A class of width <b>${w}</b> has a frequency of <b>${f}</b>. Find the <b>frequency density</b>.`, fd, 'Frequency density = frequency ÷ class width.', [`${f} ÷ ${w} = ${fd}`]); }
      if (t === 1) { const fd = pick([0.4, 0.8, 1.2, 1.6, 2, 2.5, 3, 4.5]), f = Math.round(fd * w * 100) / 100; if (!Number.isInteger(f)) return M.makeQuestion(M.topics['g10-e-hist']); return N(`In a histogram, a bar has width <b>${w}</b> and height (frequency density) <b>${fd}</b>. Find the <b>frequency</b>.`, f, 'Frequency = frequency density × class width.', [`${fd} × ${w} = ${f}`]); }
      if (t === 2) { const lo = pick([0, 10, 20, 30]), fd = pick([1, 1.5, 2, 3, 4]), part = pick([0.25, 0.5, 0.75]), cut = lo + w * part, f = fd * w; if (!Number.isInteger(f) || !Number.isInteger(cut)) return M.makeQuestion(M.topics['g10-e-hist']); const est = fd * (lo + w - cut); return N(`A histogram has a bar for the class <b>${lo} &lt; x ≤ ${lo + w}</b> with frequency density <b>${fd}</b>. Estimate the number of values <b>greater than ${cut}</b> in this class.`, est, 'The part of the class above the cut has width (top − cut). Multiply by the frequency density.', [`Width = ${lo + w} − ${cut} = ${lo + w - cut}`, `${lo + w - cut} × ${fd} = ${est}`]); }
      const ws = [pick([5, 10]), pick([10, 15]), pick([20, 25]), pick([5, 10])], hs = [pick([1, 2, 3]), pick([2, 3, 4]), pick([1, 2]), pick([2, 3])], tot = ws.reduce((a, wv, k) => a + wv * hs[k], 0);
      return N(`A histogram has four bars. Their widths are <b>${ws.join(', ')}</b> and their heights (frequency densities) are <b>${hs.join(', ')}</b>. Find the <b>total frequency</b>.`, tot, 'Find the frequency of each bar (width × height), then add them.', ws.map((wv, k) => `${wv} × ${hs[k]} = ${wv * hs[k]}`).concat([`Total = ${tot}`]));
    });

  M.addDeep('g10-e-hist', {
    code: 'E9.7', tier: 'Extended',
    goals: ['Explain why histograms with unequal widths use frequency density', 'Calculate frequency density from a frequency table', 'Find frequencies from the area of a bar', 'Draw and read a histogram', 'Estimate frequencies for part of a class'],
    idea: ['A bar chart with equal widths: taller means more. With unequal widths that rule breaks, because a wide class collects more simply by being wide.',
      'A histogram fixes this by making area stand for frequency. The height is then not frequency but frequency per unit width.',
      'That height is called frequency density. It is the quantity on the vertical axis.'],
    build: () => [
      S('Here are the ages of people at an event. The classes have different widths: ten years, ten years, twenty years and thirty years. If we drew bars with height equal to frequency, the wide classes would look unfairly big.', X.table(['Age a (years)', 'Frequency', 'Class width'], [['0 < a ≤ 10', 30, 10], ['10 < a ≤ 20', 45, 10], ['20 < a ≤ 40', 60, 20], ['40 < a ≤ 70', 36, 30]], { gap: 1 })),
      S('So we divide each frequency by its class width. This gives the frequency density, the number of people per year of age. Thirty divided by ten is three. Forty-five divided by ten is four point five.', X.table(['Age a', 'Frequency', 'Width', 'Frequency density'], [['0 < a ≤ 10', 30, 10, 3], ['10 < a ≤ 20', 45, 10, 4.5], ['20 < a ≤ 40', 60, 20, 3], ['40 < a ≤ 70', 36, 30, 1.2]], { gap: 1 })),
      S('The last two are sixty divided by twenty, which is three, and thirty-six divided by thirty, which is one point two. Now we can draw the histogram. Each bar has height equal to its frequency density and width equal to its class width.', hist(age, { ymax: 5, gy: 1, xl: 'Age (years)', vals: [3, 4.5, 3, 1.2] })),
      S('Notice there are no gaps between the bars, because the data is continuous. The vertical axis is labelled frequency density.', hist(age, { ymax: 5, gy: 1, xl: 'Age (years)' })),
      S('The key idea. Area equals frequency. Take the bar from twenty to forty. Its width is twenty and its height is three. The area is sixty, which is exactly the frequency.', ls('Area = width × height', '= 20 × 3 = 60 = frequency')),
      S('So to find a frequency from a histogram, multiply the height by the width. This is the reverse of how we found the density.', ls('frequency = frequency density × class width')),
      S('To estimate part of a class, we use part of the width. How many people are aged between twenty-five and forty? That is a width of fifteen, with height three.', ls('Width = 40 − 25 = 15', 'Number ≈ 15 × 3 = 45')),
      S('This is an estimate because we assume that the people in the class are spread evenly across it. That is the assumption behind histograms.', X.big('assume an even spread', 0)),
      S('To find the total number, add the areas of all the bars. Thirty plus forty-five plus sixty plus thirty-six is one hundred and seventy-one people.', ls('30 + 45 + 60 + 36 = 171'))
    ],
    method: ['For a table, work out the frequency density for each class: frequency ÷ class width.',
      'Draw bars with no gaps. The width is the class width and the height is the frequency density.',
      'Label the vertical axis "Frequency density" and the horizontal axis with the quantity and its units.',
      'To read a frequency from a bar: frequency = height × width.',
      'For part of a bar, use the part of the width you need multiplied by the height.',
      'For total frequency, add up all the bar areas.'],
    exam: [
      { q: 'The table shows the ages of 171 people. Work out the two missing frequency densities.<br><span class="chips"><span>0&lt;a≤10: frequency 30, density 3</span><span>10&lt;a≤20: frequency 45, density 4.5</span><span>20&lt;a≤40: frequency 60, density ?</span><span>40&lt;a≤70: frequency 36, density ?</span></span>', marks: 3, calc: false,
        steps: [{ w: 'Frequency density = frequency ÷ class width', say: 'The rule is frequency divided by class width. The first two are already done, thirty over ten is three.', m: 'M1', why: 'for dividing frequency by class width' },
          { w: '20 < a ≤ 40: 60 ÷ 20 = 3', say: 'The class twenty to forty has width twenty. Sixty divided by twenty is three.', m: 'A1', why: 'for 3' },
          { w: '40 < a ≤ 70: 36 ÷ 30 = 1.2', say: 'The class forty to seventy has width thirty, not seventy. Thirty-six divided by thirty is one point two.', m: 'A1', why: 'for 1.2' }],
        ans: '3 and 1.2' },
      { q: 'On a histogram, the bar for the class 30 &lt; t ≤ 50 has a height of 0.8.<br>Work out the frequency for this class.', marks: 2, calc: false,
        steps: [{ w: 'Width = 50 − 30 = 20', say: 'The class width is fifty minus thirty, which is twenty.', m: 'M1', why: 'for 20 seen, or 0.8 × their width' },
          { w: 'Frequency = 0.8 × 20 = 16', say: 'Frequency equals height times width, which is area. Zero point eight times twenty is sixteen.', m: 'A1', why: 'for 16' }],
        ans: '16' },
      { q: 'In a histogram, the bar for 20 &lt; a ≤ 40 has height 3.<br>Estimate the number of people with an age between 25 and 40.', marks: 2, calc: false,
        steps: [{ w: 'Width = 40 − 25 = 15', say: 'We want the part of the class from twenty-five to forty. That has width fifteen.', m: 'M1', why: 'for 15 × 3 or 3 × (a correct width)' },
          { w: '15 × 3 = 45', say: 'Multiply by the height, three, to get forty-five people.', m: 'A1', why: 'for 45' }],
        ans: '45' },
      { q: 'A histogram has these bars: 0 &lt; x ≤ 10 height 2.2; 10 &lt; x ≤ 25 height 3.4; 25 &lt; x ≤ 35 height 5; 35 &lt; x ≤ 60 height 1.6.<br>Find the total frequency.', marks: 4, calc: true, video: false,
        steps: [{ w: 'Widths: 10, 15, 10, 25', say: 'Find each class width first.', m: 'M1', why: 'for any correct class width' },
          { w: '2.2 × 10 = 22, 3.4 × 15 = 51, 5 × 10 = 50, 1.6 × 25 = 40', say: 'Multiply each width by its height to get the frequencies.', m: 'M1', why: 'for at least two products' },
          { w: '22 + 51 + 50 + 40', say: 'Add them.', m: 'M1', why: 'for adding their frequencies' },
          { w: '= 163', say: 'The total is one hundred and sixty-three.', m: 'A1', why: 'for 163' }],
        ans: '163' }
    ],
    mistakes: [
      { say: 'Using frequency as the height of a bar when the classes have different widths.', wrong: 'bar height = 36 for 40 to 70', right: 'bar height = 36 ÷ 30 = 1.2' },
      { say: 'Using the wrong class width, for example the upper boundary instead of the difference.', wrong: '36 ÷ 70', right: '36 ÷ 30 (70 − 40)' },
      { say: 'Reading the height as the frequency. The height is a density.', wrong: 'frequency = 4.5', right: 'frequency = 4.5 × 10 = 45' },
      { say: 'Leaving gaps between bars or forgetting to label the vertical axis with frequency density.', wrong: 'bar chart with gaps, axis labelled frequency', right: 'no gaps, axis labelled frequency density' }],
    tips: ['Add a frequency density column to the table and fill it in. Even if the question does not ask for it, it is the quickest route.',
      'Area = frequency. If you forget a formula, think "area of a bar = frequency" and you can rebuild it.',
      'Check that the total area equals the total number in the data.',
      'When drawing, check each bar starts where the last one ended. Class boundaries must match exactly.',
      'Estimates for part of a class assume an even spread. Write "assuming the data is evenly spread" if explaining.']
  });

  /* ====================================================== CONDITIONAL PROBABILITY */
  const bagTree = (r, b) => {
    const n = r + b, fr = (x, y) => { const [p, q] = simp(x, y); return q === 1 ? String(p) : `${p}/${q}`; };
    return X.tree('Pick 1', [['Red', `${r}/${n}`, [['Red', `${r - 1}/${n - 1}`, fr(r * (r - 1), n * (n - 1))], ['Blue', `${b}/${n - 1}`, fr(r * b, n * (n - 1))]]], ['Blue', `${b}/${n}`, [['Red', `${r}/${n - 1}`, fr(b * r, n * (n - 1))], ['Blue', `${b - 1}/${n - 1}`, fr(b * (b - 1), n * (n - 1))]]]]);
  };

  A(10, 'g10-e-condprob', 's', 'Conditional probability', 'When the first event changes the chances of the second (for example, taking items without replacement), the probabilities on the second branches change.',
    { i: '🎲', l: 'If you take a sweet from a bag and eat it, the chances for the next sweet are different. Insurance and medical tests use conditional probability all the time.',
      w: 'Taking an item out of a bag changes what is left. The chance of the next pick is the number of favourable items left divided by the number left. On a tree diagram, this shows as different fractions on the second set of branches.',
      m: 'Remember to reduce the denominator as well as the numerator. Without replacement, the total goes down by one.',
      r: ['Without replacement, the second probabilities change.', 'Multiply along branches, add between branches.', 'Check each set of branches adds to 1.', '"At least one" is often easiest as 1 − P(none).', 'For a given condition, reduce the sample space to the condition.'],
      k: ['without replacement', 'conditional', 'tree diagram', 'at least one'] },
    () => {
      const t = pick([0, 1, 2, 3, 4]), r = ri(3, 8), b = ri(2, 7), n = r + b;
      if (t === 0) return F(`A bag has ${r} red and ${b} blue counters. Two counters are taken at random <b>without replacement</b>. Find the probability that both are <b>red</b>.`, r * (r - 1), n * (n - 1), 'Multiply P(first red) by P(second red given first red).', [`P(first red) = ${r}/${n}`, `P(second red) = ${r - 1}/${n - 1}`, `${r}/${n} × ${r - 1}/${n - 1} = ${r * (r - 1)}/${n * (n - 1)}`]);
      if (t === 1) return F(`A bag has ${r} red and ${b} blue counters. Two counters are taken at random <b>without replacement</b>. Find the probability that they are <b>different colours</b>.`, 2 * r * b, n * (n - 1), 'There are two ways: red then blue, or blue then red. Add them.', [`P(red, blue) = ${r}/${n} × ${b}/${n - 1}`, `P(blue, red) = ${b}/${n} × ${r}/${n - 1}`, `Total = ${2 * r * b}/${n * (n - 1)}`]);
      if (t === 2) return F(`A bag has ${r} red and ${b} blue counters. Two counters are taken at random <b>without replacement</b>. Find the probability that <b>at least one is blue</b>.`, n * (n - 1) - r * (r - 1), n * (n - 1), 'At least one blue is 1 − P(both red).', [`P(both red) = ${r * (r - 1)}/${n * (n - 1)}`, `1 − ${r * (r - 1)}/${n * (n - 1)} = ${n * (n - 1) - r * (r - 1)}/${n * (n - 1)}`]);
      if (t === 3) { const bo = ri(8, 20), gi = ri(8, 20), cb = ri(2, bo - 2), cg = ri(2, gi - 2); return F(`In a class there are ${bo} boys and ${gi} girls. ${cb} of the boys and ${cg} of the girls play chess. One student who plays chess is chosen at random. Find the probability that this student is a <b>boy</b>.`, cb, cb + cg, 'Only the chess players matter. Out of all chess players, how many are boys?', [`Chess players = ${cb} + ${cg} = ${cb + cg}`, `P(boy) = ${cb}/${cb + cg}`]); }
      return F(`A bag has ${r} red and ${b} blue counters. Two counters are taken at random <b>without replacement</b>. Given that the first is red, find the probability that the second is also red.`, r - 1, n - 1, 'After a red counter is removed, count what is left.', [`Left: ${r - 1} red and ${b} blue`, `Total left = ${n - 1}`, `P = ${r - 1}/${n - 1}`]);
    });

  M.addDeep('g10-e-condprob', {
    code: 'E8.4', tier: 'Extended',
    goals: ['Explain what "without replacement" does to probabilities', 'Complete a tree diagram with changing second-stage probabilities', 'Calculate probabilities of combined events', 'Use 1 − P(none) for "at least" questions', 'Use tables and Venn diagrams to find a probability given a condition'],
    idea: ['With replacement, nothing changes: the same chances apply on each pick.',
      'Without replacement, the bag has fewer counters after the first pick, so the second probabilities depend on what happened first.',
      'That dependence is what conditional probability means: the probability of the second event given the first.'],
    build: () => [
      S('A bag has five red and three blue counters. Eight in total. We take two counters without putting the first one back. The first pick is easy. The chance of red is five eighths, and the chance of blue is three eighths.', bagTree(5, 3)),
      S('Now think about the second pick. If the first was red, there are only seven counters left, of which four are red and three are blue. So the chances are four sevenths and three sevenths.', bagTree(5, 3)),
      S('If the first was blue, there are seven left again, but now five are red and two are blue. The chances change to five sevenths and two sevenths. The numbers on the second branches depend on the first pick.', bagTree(5, 3)),
      S('A check. Each pair of branches that start from the same point must add to one. Four sevenths plus three sevenths is one. Five sevenths plus two sevenths is one.', ls('4/7 + 3/7 = 1', '5/7 + 2/7 = 1')),
      S('To find the probability of both red, multiply along the branches. Five eighths times four sevenths is twenty over fifty-six, which simplifies to five fourteenths.', ls('P(RR) = 5/8 × 4/7 = 20/56 = 5/14')),
      S('For different colours there are two routes. Red then blue, and blue then red. Multiply along each route, then add the two results.', ls('P(RB) = 5/8 × 3/7 = 15/56', 'P(BR) = 3/8 × 5/7 = 15/56', 'P(different) = 30/56 = 15/28')),
      S('For at least one blue, it is quicker to use the complement. The only way not to get a blue is to get two reds. So one minus five fourteenths is nine fourteenths.', ls('P(at least one blue) = 1 − P(RR)', '= 1 − 5/14 = 9/14')),
      S('Conditional probability also appears with tables. Suppose forty students, sixteen boys and twenty-four girls. Nine of the boys and ten of the girls play chess.', X.table(['', 'Chess', 'Not chess', 'Total'], [['Boys', 9, 7, 16], ['Girls', 10, 14, 24], ['Total', 19, 21, 40]], { gap: 1 })),
      S('A student is chosen from the chess players. We now ignore everyone else. There are nineteen chess players, nine of whom are boys. So the probability the student is a boy is nine nineteenths.', ls('P(boy | chess) = 9 / 19', 'not 9 / 40')),
      S('The condition shrinks the group we are choosing from. The denominator is the size of that smaller group.', X.big('the condition changes the denominator', 0))
    ],
    method: ['Decide whether the picks are with or without replacement. Without replacement, the total goes down.',
      'Draw a tree diagram. Write the probabilities on the first branches, then work out the second branches from what is left.',
      'Check that each pair of branches adds to one.',
      'Multiply along the branches for "and". Add the results of different routes for "or".',
      'For "at least one", try 1 − P(none).',
      'For conditional questions with a table, restrict your attention to the given group and divide by its total.'],
    exam: [
      { q: 'A bag contains 5 red sweets and 3 blue sweets. Two sweets are taken at random without replacement.<br>(a) Find the probability that both sweets are red. [2]<br>(b) Find the probability that the sweets are different colours. [3]', marks: 5, calc: false,
        steps: [{ w: '(a) 5/8 × 4/7', say: 'Part a. The first is red with probability five eighths. After that there are seven sweets left, of which four are red.', m: 'M1', why: 'for 5/8 × 4/7' },
          { w: '= 20/56 = 5/14', say: 'Multiply to get twenty over fifty-six and simplify to five fourteenths.', m: 'A1', why: 'for 5/14 or equivalent' },
          { w: '(b) 5/8 × 3/7 + 3/8 × 5/7', say: 'Part b. There are two routes, red then blue and blue then red.', m: 'M2', why: 'for both products added (M1 for one correct product)' },
          { w: '= 15/56 + 15/56 = 30/56', say: 'Each product is fifteen fifty-sixths. Add them.' },
          { w: '= 15/28', say: 'That simplifies to fifteen twenty-eighths.', m: 'A1', why: 'for 15/28 or equivalent' }],
        ans: '(a) 5/14   (b) 15/28' },
      { q: 'Using the same bag (5 red, 3 blue), two sweets are taken without replacement.<br>Find the probability that <b>at least one</b> sweet is blue.', marks: 3, calc: false,
        steps: [{ w: 'P(at least one blue) = 1 − P(both red)', say: 'At least one blue covers three outcomes. It is easier to use the complement, one minus the probability of no blue.', m: 'M1', why: 'for 1 − P(RR) or all three routes' },
          { w: 'P(RR) = 5/14', say: 'We found this before: five fourteenths.', m: 'A1', why: 'for P(RR) = 5/14' },
          { w: '1 − 5/14 = 9/14', say: 'One minus five fourteenths is nine fourteenths.', m: 'A1', why: 'for 9/14 or equivalent' }],
        ans: '9/14' },
      { q: 'There are 40 students in a class. 16 are boys. 9 of the boys and 10 of the girls play chess.<br>(a) A student is chosen at random from those who play chess. Find the probability that it is a boy. [2]<br>(b) A girl is chosen at random. Find the probability that she plays chess. [2]', marks: 4, calc: false,
        steps: [{ w: '(a) chess players = 9 + 10 = 19', say: 'Part a. We only choose from the chess players. There are nineteen of them.', m: 'B1', why: 'for 19 as the denominator' },
          { w: 'P(boy) = 9/19', say: 'Nine of those nineteen are boys.', m: 'B1', why: 'for 9/19' },
          { w: '(b) girls = 40 − 16 = 24', say: 'Part b. There are twenty-four girls, so we choose from twenty-four.', m: 'M1', why: 'for 24 as the denominator' },
          { w: 'P(chess) = 10/24 = 5/12', say: 'Ten of them play chess. Ten over twenty-four simplifies to five twelfths.', m: 'A1', why: 'for 10/24 or 5/12' }],
        ans: '(a) 9/19   (b) 5/12' },
      { q: 'The probability that it rains on a day is 0.3. If it rains, the probability that Ben is late is 0.6. If it does not rain, the probability that Ben is late is 0.1.<br>(a) Find the probability that it rains and Ben is late. [2]<br>(b) Find the probability that Ben is late. [3]', marks: 5, calc: false, video: false,
        steps: [{ w: '(a) 0.3 × 0.6', say: 'Multiply along the rain, late branch.', m: 'M1', why: 'for 0.3 × 0.6' },
          { w: '= 0.18', say: 'Zero point three times zero point six is zero point one eight.', m: 'A1', why: 'for 0.18' },
          { w: '(b) P(no rain, late) = 0.7 × 0.1 = 0.07', say: 'There is a second route to being late: no rain and late. The probability of no rain is zero point seven.', m: 'M1', why: 'for 0.7 × 0.1' },
          { w: '0.18 + 0.07', say: 'Add the two routes.', m: 'M1', why: 'for adding both routes' },
          { w: '= 0.25', say: 'The probability that Ben is late is zero point two five.', m: 'A1', why: 'for 0.25 or 1/4' }],
        ans: '(a) 0.18   (b) 0.25' }
    ],
    mistakes: [
      { say: 'Using the same fractions on the second branches, as if the counter was put back.', wrong: '5/8 × 5/8', right: '5/8 × 4/7<br>one fewer counter and one fewer red' },
      { say: 'Only reducing the numerator, or only the denominator.', wrong: '5/8 × 4/8', right: '5/8 × 4/7' },
      { say: 'Adding where you should multiply, or the other way round.', wrong: 'P(red and red) = 5/8 + 4/7', right: 'P(red and red) = 5/8 × 4/7' },
      { say: 'For conditional questions with a table, dividing by the overall total instead of the given group.', wrong: '9/40', right: '9/19 (out of those who play chess)' }],
    tips: ['Draw the tree even when the question does not ask for it. It stops mistakes with the second branches.',
      'Write each fraction on the branch clearly. Examiners award marks for the correct branch fractions.',
      'On non-calculator papers, leave the fractions unsimplified until the last line, then simplify. It is easier to check.',
      'The phrase "at least one" is a signal to try 1 − P(none).',
      'Look for the word "given" or "from those who". It tells you the denominator is the size of the given group.',
      'Check that the probabilities of all outcomes add up to 1.']
  });

  M.reindex();
})();
