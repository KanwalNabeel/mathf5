/* Core helpers, answer parsing and marking. Plain script: defines global M. */
const M = {};
M.ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
M.pick = a => a[M.ri(0, a.length - 1)];
M.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = M.ri(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
M.gcd = (a, b) => b ? M.gcd(b, a % b) : Math.abs(a);
M.lcm = (a, b) => a / M.gcd(a, b) * b;
M.frac = (n, d) => `<span class="fr"><i>${n}</i><b>${d}</b></span>`;
M.simp = (n, d) => { const g = M.gcd(n, d) || 1; return [n / g, d / g]; };
M.num = n => { const r = Math.round(n * 1e6) / 1e6; return String(r).replace('-', '−'); };
M.eq = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

/* ---------- parse a typed number: 12, -3.5, 3/4, 1 1/2, 45%, £12, 1,200 ---------- */
M.parseNum = s => {
  if (s == null) return NaN;
  s = String(s).trim().replace(/[−–]/g, '-').replace(/[£$€%,]/g, '').replace(/\s*(cm|m|km|mm|kg|g|ml|l|°|degrees|units|sq|squared|cubed)\w*$/i, '').trim();
  if (!s) return NaN;
  let m;
  if ((m = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/))) { const v = +m[2] + m[3] / m[4]; return m[1] ? -v : v; }
  if ((m = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/))) return +m[2] === 0 ? NaN : m[1] / m[2];
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
  return NaN;
};

/* ---------- tiny algebra parser (one variable, any letter) ---------- */
M.parseExpr = src => {
  let s = String(src).toLowerCase().replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '');
  if (!s) return null;
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; toks.push({ t: 'n', v: parseFloat(s.slice(i, j)) }); i = j; }
    else if (/[a-z]/.test(c)) { toks.push({ t: 'v' }); i++; }
    else if ('+-*/^()'.includes(c)) { toks.push({ t: c }); i++; }
    else return null;
  }
  const out = []; // implicit multiplication
  toks.forEach((tk, k) => {
    const p = out[out.length - 1];
    if (p && (p.t === 'n' || p.t === 'v' || p.t === ')') && (tk.t === 'n' || tk.t === 'v' || tk.t === '(') && !(p.t === 'n' && tk.t === 'n')) out.push({ t: '*' });
    out.push(tk);
  });
  let pos = 0; const peek = () => out[pos] && out[pos].t;
  const fns = {
    expr() { let l = fns.term(); while (peek() === '+' || peek() === '-') { const op = out[pos++].t; const r = fns.term(); const a = l; l = op === '+' ? x => a(x) + r(x) : x => a(x) - r(x); } return l; },
    term() { let l = fns.unary(); while (peek() === '*' || peek() === '/') { const op = out[pos++].t; const r = fns.unary(); const a = l; l = op === '*' ? x => a(x) * r(x) : x => a(x) / r(x); } return l; },
    unary() { if (peek() === '-') { pos++; const f = fns.unary(); return x => -f(x); } if (peek() === '+') { pos++; return fns.unary(); } return fns.pow(); },
    pow() { const b = fns.atom(); if (peek() === '^') { pos++; const e = fns.unary(); return x => Math.pow(b(x), e(x)); } return b; },
    atom() {
      const tk = out[pos++]; if (!tk) throw 0;
      if (tk.t === 'n') return () => tk.v;
      if (tk.t === 'v') return x => x;
      if (tk.t === '(') { const f = fns.expr(); if (peek() !== ')') throw 0; pos++; return f; }
      throw 0;
    },
  };
  try { const f = fns.expr(); if (pos !== out.length) return null; return f; } catch (e) { return null; }
};
M.sameExpr = (a, b) => {
  const fa = M.parseExpr(a), fb = M.parseExpr(b); if (!fa || !fb) return false;
  for (const x of [-3.1, -1.7, 0.4, 1.3, 2.9, 4.7]) { const u = fa(x), v = fb(x); if (!isFinite(u) || !isFinite(v) || Math.abs(u - v) > 1e-6 * Math.max(1, Math.abs(v))) return false; }
  return true;
};

/* ---------- marking: returns {ok, msg} ---------- */
M.mark = (q, raw) => {
  const input = String(raw == null ? '' : raw).trim();
  if (!input) return { ok: false, empty: true, msg: 'Type an answer first.' };
  const diag = ex => (q.diagnose && q.diagnose(ex, input)) || null;
  switch (q.kind) {
    case 'choice': return { ok: input === String(q.answer), msg: diag(input) };
    case 'num': {
      const v = M.parseNum(input); if (isNaN(v)) return { ok: false, msg: 'That doesn’t look like a number. Try digits like 12 or 3/4.' };
      return M.eq(v, q.answer, q.tol || 1e-6) ? { ok: true } : { ok: false, msg: diag(v) };
    }
    case 'frac': case 'mixed': {
      const v = M.parseNum(input); if (isNaN(v)) return { ok: false, msg: 'Write a fraction like 3/4' + (q.kind === 'mixed' ? ' or a mixed number like 1 1/2.' : '.') };
      if (!M.eq(v, q.answer)) return { ok: false, msg: diag(v) };
      const m = input.replace(/[−–]/g, '-').match(/(\d+)\s*\/\s*(\d+)\s*$/);
      if (m && M.gcd(+m[1], +m[2]) !== 1) return { ok: false, msg: 'Right value, but it can be simplified further. Divide top and bottom by their common factor.' };
      if (q.kind === 'mixed' && m && +m[1] >= +m[2]) return { ok: false, msg: 'Right value. Now write it as a whole number plus a proper fraction.' };
      if (q.kind === 'frac' && /^-?\d+\.\d+$/.test(input) && !q.allowDecimal) return { ok: false, msg: 'Right value. Write it as a fraction this time.' };
      return { ok: true };
    }
    case 'expr': {
      if (!M.parseExpr(input)) return { ok: false, msg: 'I can’t read that. Use symbols like 3x + 2 or x^2 - 5.' };
      if (!M.sameExpr(input, q.answer)) return { ok: false, msg: diag(input) };
      if (q.needParen && (input.match(/\(/g) || []).length < q.needParen) return { ok: false, msg: 'Equivalent, but not factorised. Your answer should use brackets.' };
      if (q.noParen && /\(/.test(input)) return { ok: false, msg: 'Equivalent, but brackets are still there. Expand and collect terms.' };
      return { ok: true };
    }
    case 'eq': { // y = ...
      const r = input.toLowerCase().replace(/\s+/g, '').replace(/^y=/, '');
      if (!M.parseExpr(r)) return { ok: false, msg: 'Write it like y = 2x + 1.' };
      return M.sameExpr(r, q.answer) ? { ok: true } : { ok: false, msg: diag(r) };
    }
    case 'set': { // list of numbers in any order
      const parts = input.replace(/[−–]/g, '-').replace(/\band\b|\bor\b|x\s*=/gi, ',').split(/[,;\s]+/).filter(Boolean).map(M.parseNum);
      if (!parts.length || parts.some(isNaN)) return { ok: false, msg: 'Give numbers separated by commas, like 2, -3.' };
      const a = [...new Set(parts.map(n => +n.toFixed(6)))].sort((x, y) => x - y), b = q.answer.slice().sort((x, y) => x - y);
      return a.length === b.length && a.every((v, i) => M.eq(v, b[i], q.tol || 1e-6)) ? { ok: true } : { ok: false, msg: diag(a) };
    }
    case 'pair': { // ordered list of numbers
      const parts = (input.replace(/[−–]/g, '-').match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g) || []).map(M.parseNum);
      return parts.length === q.answer.length && parts.every((v, i) => M.eq(v, q.answer[i], q.tol || 1e-6)) ? { ok: true } : { ok: false, msg: diag(parts) };
    }
    case 'xy': {
      const g = k => { const m = input.replace(/[−–]/g, '-').match(new RegExp(k + '\\s*=\\s*(-?[\\d./]+)', 'i')); return m ? M.parseNum(m[1]) : NaN; };
      const x = g('x'), y = g('y');
      if (isNaN(x) || isNaN(y)) return { ok: false, msg: 'Write both answers like x = 2, y = 3.' };
      return M.eq(x, q.answer.x) && M.eq(y, q.answer.y) ? { ok: true } : { ok: false, msg: diag({ x, y }) };
    }
    case 'ineq': {
      const n = s => s.toLowerCase().replace(/\s+/g, '').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/=</g, '<=').replace(/=>/g, '>=');
      return n(input) === n(q.answer) ? { ok: true } : { ok: false, msg: diag(input) };
    }
    case 'ratio': {
      const p = input.replace(/\s+/g, '').split(':').map(M.parseNum);
      if (p.length !== q.answer.length || p.some(isNaN)) return { ok: false, msg: 'Write the ratio like 2:3.' };
      return p.every((v, i) => M.eq(v, q.answer[i])) ? { ok: true } : { ok: false, msg: diag(p) };
    }
  }
  return { ok: false };
};

/* ---------- after a wrong answer: show their answer, the right answer and why ---------- */
M.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* the correct answer, ready to show */
M.ansText = q => {
  if (q.show) return q.show;
  const a = q.answer, f = v => typeof v === 'number' ? M.num(v) : M.esc(v);
  if (typeof a === 'number') return M.num(a);
  if (Array.isArray(a)) return a.map(f).join(q.kind === 'ratio' ? ' : ' : ', ');
  if (a && typeof a === 'object') return `x = ${M.num(a.x)}, y = ${M.num(a.y)}`;
  return q.kind === 'choice' ? String(a) : M.esc(a);
};

/* a plain-words reason for a number that is wrong in a common way (only said when it is true) */
M.slip = (q, raw) => {
  if (!['num', 'frac', 'mixed'].includes(q.kind) || typeof q.answer !== 'number') return '';
  const v = M.parseNum(raw), a = q.answer;
  if (isNaN(v) || !isFinite(a) || a === 0 || M.eq(v, a)) return '';
  if (M.eq(v, -a)) return 'The size is right, but the sign is wrong.';
  if (M.eq(v, a * 10)) return 'Your answer is 10 times too big. Check the place value or the decimal point.';
  if (M.eq(v, a / 10)) return 'Your answer is 10 times too small. Check the place value or the decimal point.';
  if (M.eq(v, a * 100)) return 'Your answer is 100 times too big. Check the place value or the decimal point.';
  if (M.eq(v, a / 100)) return 'Your answer is 100 times too small. Check the place value or the decimal point.';
  if (Math.abs(Math.abs(v - a) - 1) < 1e-9) return 'You were out by exactly 1, so check your last step.';
  return '';
};

M.wrongBox = (q, raw, r) => {
  const mine = q.kind === 'choice' ? String(raw) : M.esc(String(raw).trim().slice(0, 80)), why = (r && r.msg) || M.slip(q, raw);
  return `<div class="wrongbox"><div class="wr"><span>Your answer</span><b class="bad">${mine}</b></div><div class="wr"><span>Correct answer</span><b class="good">${M.ansText(q)}</b></div>${why ? `<p class="wr-note"><b>What went wrong.</b> ${why}</p>` : ''}<div class="wr-why"><b>Why.</b> ${q.hint}<br><b>Working.</b><ol class="steps">${q.steps.map(s => `<li>${s}</li>`).join('')}</ol></div></div>`;
};
