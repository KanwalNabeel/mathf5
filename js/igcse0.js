/* IGCSE deep lessons: a longer, exam-focused lesson format, and the "Exam questions" tab.

   A deep lesson is registered with M.deep[id] = {
     code: 'E2.12', tier: 'Extended' | 'Core',
     goals: [..],                       what the student will be able to do
     idea: [..],                        extra "big idea" sentences (plain text, spoken)
     build: () => [M.X.S(say, html)],   drawn scenes that build the idea slowly
     method: [..],                      the named method, one step per line
     mistakes: [{ say, wrong, right }], typical errors with the fix
     tips: [..],                        exam technique for this topic
     exam: [{ q, marks, calc, video, steps: [{ w, say, m, why }], ans }]
   }
   Mark codes: M = method mark, A = accuracy mark, B = independent mark. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = s => String(s).replace(/<span class="fr"><i>(.*?)<\/i><b>(.*?)<\/b><\/span>/g, ' $1 over $2 ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const card = (title, body) => `<div class="vcard"><h4>${title}</h4>${body}</div>`;
  const list = (items, newest) => `<ul class="vlist">${items.map((x, i) => `<li class="${i === newest ? 'new' : ''}">${x}</li>`).join('')}</ul>`;
  const mk = m => `<span class="mk mk${m[0]}">${m}</span>`;
  const paper = (D, q) => q.calc ? 'Calculator allowed' : 'No calculator';

  M.deep = M.deep || {};
  M.igcse = M.igcse || {};
  M.addDeep = (id, spec) => { M.deep[id] = spec; M.igcse[id] = { code: spec.code, tier: spec.tier || 'Extended' }; };
  M.tag = (id, code, tier) => { M.igcse[id] = { code, tier: tier || 'Extended' }; };
  M.badge = id => { const g = M.igcse[id]; if (!g) return ''; return `<p class="syl"><b>Cambridge IGCSE 0580 · ${esc(g.code)}</b> · ${esc(g.tier)}${M.deep[id] ? ' · full exam course' : ''}</p>`; };

  /* ---- the deep video lesson ---- */
  const base = M.fullLesson;
  M.fullLesson = t => {
    const D = M.deep[t.id]; if (!D) return base(t);
    const B = base(t), by = ch => B.filter(s => s.ch === ch), out = [];
    const add = (ch, say, html, extra) => out.push({ ch, say, html, extra: extra || 0 });
    const g = M.igcse[t.id] || {};

    add('Start', `Hello! In this lesson we are learning about ${plain(t.title)}. This is an exam lesson, so we will go slowly, work through real exam-style questions, and see exactly where the marks come from.`, `<div class="vtitle">${esc(t.title)}</div>`);
    add('Start', `This topic is in the Cambridge I G C S E Mathematics syllabus, code ${g.code}, at ${g.tier} level. Pause whenever you like.`, card('Where it sits in the syllabus', list([`Syllabus code ${g.code}`, `${g.tier} content`, 'Examined in the calculator and non-calculator papers'], -1)), 1500);
    add('Start', 'By the end of this lesson you will be able to do all of these things.', card('What you will learn', list(D.goals, -1)), 2500);
    by('Start').slice(2).forEach(s => out.push(s));
    by('Words').forEach(s => out.push(s));

    by('Big idea').forEach(s => out.push(s));
    if (D.idea) D.idea.forEach((s, i) => add('Big idea', s, card('The big idea', list(D.idea.slice(0, i + 1), i)), 2000));
    by('Why it works').forEach(s => out.push(s));

    const drawn = D.build ? D.build() : (M.rich[t.id] && M.rich[t.id].scene ? M.rich[t.id].scene() : []);
    drawn.forEach(s => add('Build it', s.say, s.html, (s.extra || 0) + 1500));

    if (D.method) {
      add('Method', 'Now let us turn the idea into a method you can use in the exam, one step at a time.', `<div class="vtitle">The method</div>`);
      D.method.forEach((s, i) => add('Method', `Step ${i + 1}. ${s}`, card('The method', `<ol class="vsteps">${D.method.slice(0, i + 1).map((x, j) => `<li class="${j === i ? 'new' : ''}">${x}</li>`).join('')}</ol>`), 2000));
    }

    const vids = (D.exam || []).filter(q => q.video !== false).slice(0, 3);
    vids.forEach((q, n) => {
      const ch = `Exam question ${n + 1}`, head = `<div class="exh">Exam question ${n + 1} · ${q.marks} marks · ${paper(D, q)}</div>`, shell = body => `<div class="exq">${head}<div class="exbody">${q.q}</div>${body || ''}</div>`;
      if (n === 0) add(ch, 'Exam marks come in three kinds. M marks are method marks: you earn them for setting the question up correctly, even if you make a slip later. A marks are accuracy marks: you earn them for correct answers, but only after a correct method. B marks are for a single correct fact or value.', card('How marks work', list([`${mk('M1')} a correct method`, `${mk('A1')} an accurate answer from a correct method`, `${mk('B1')} an independent correct fact`], -1)), 3500);
      add(ch, `${n === 0 ? 'Here is our first exam question.' : n === 1 ? 'Here is the second exam question.' : 'And here is the third.'} It is worth ${q.marks} marks, and ${q.calc ? 'you may use a calculator' : 'you may not use a calculator'}. Read it carefully.`, shell(), 2500 + plain(q.q).length * 30);
      const rows = [];
      q.steps.forEach((s, k) => {
        rows.push(`<li class="${'new'}"><span class="w">${s.w}</span>${s.m ? mk(s.m) : ''}</li>`);
        const shown = q.steps.slice(0, k + 1).map((x, j) => `<li class="${j === k ? 'new' : ''}"><span class="w">${x.w}</span>${x.m ? mk(x.m) : ''}</li>`).join('');
        add(ch, s.say, shell(`<ol class="exw">${shown}</ol>`), 2200);
      });
      const all = q.steps.map(x => `<li><span class="w">${x.w}</span>${x.m ? mk(x.m) : ''}</li>`).join('');
      add(ch, `So the answer is ${plain(q.ans)}.`, shell(`<ol class="exw">${all}</ol><div class="bigline exans" style="--i:0">✅ ${q.ans}</div>`), 1500);
      const marked = q.steps.filter(s => s.m && s.why);
      if (marked.length) add(ch, `Here is where the ${q.marks} marks came from. ${marked.map(s => `${s.m.replace(/(\d)/, ' $1')}: ${plain(s.why)}.`).join(' ')}`, shell(`<ul class="exwhy">${marked.map(s => `<li>${mk(s.m)} ${s.why}</li>`).join('')}</ul>`), 3000);
    });

    const mis = D.mistakes || [];
    if (mis.length) {
      mis.forEach((m, i) => {
        add('Watch out', m.say, card('Watch out', `<div class="wr"><div class="no"><b>✗ Not this</b><div>${m.wrong}</div></div><div class="yes"><b>✓ Do this</b><div>${m.right}</div></div></div>`), 3500);
      });
    } else by('Watch out').forEach(s => out.push(s));

    if (D.tips && D.tips.length) {
      add('Exam tips', 'Now some exam technique for this topic. These small habits are where students gain or lose marks.', `<div class="vtitle">Exam tips</div>`);
      D.tips.forEach((s, i) => add('Exam tips', `Tip ${i + 1}. ${s}`, card('Exam tips', list(D.tips.slice(0, i + 1), i)), 2000));
    }

    by('Your turn').forEach(s => out.push(s));
    by('Recap').forEach(s => out.push(s));
    return out;
  };

  /* ---- the "Exam questions" tab ---- */
  const KEY = 'mathly.exam';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const save = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } };

  M.examTab = (pane, t) => {
    const D = M.deep[t.id], qs = D.exam || [], st = load();
    const total = qs.reduce((a, q) => a + q.marks, 0);
    pane.innerHTML = `<div class="exintro"><h2>Exam-style questions</h2><p>${qs.length} questions, ${total} marks. Write your full working on paper first, as you would in the exam. Then open the mark scheme and give yourself the marks. Be strict: a mark is only earned when the working is there.</p><p class="note"><span class="mk mkM">M1</span> method mark &nbsp; <span class="mk mkA">A1</span> accuracy mark &nbsp; <span class="mk mkB">B1</span> independent mark</p></div>
      ${qs.map((q, k) => `<section class="exc" data-k="${k}"><div class="exh">Question ${k + 1} · ${q.marks} marks · ${paper(D, q)}</div><div class="exbody">${q.q}</div>
      <button class="btn sm ghost showms" aria-expanded="false">Show mark scheme</button>
      <div class="ms" hidden><ol class="exw">${q.steps.map(s => `<li><span class="w">${s.w}</span>${s.m ? mk(s.m) : ''}${s.why ? `<small>${s.why}</small>` : ''}</li>`).join('')}</ol><div class="exans">Answer: <b>${q.ans}</b></div>
      <label class="self">Marks you earned: <select aria-label="Marks you earned for question ${k + 1}">${Array.from({ length: q.marks + 1 }, (_, v) => `<option value="${v}" ${st[t.id + '#' + k] === v ? 'selected' : ''}>${v}</option>`).join('')}</select> out of ${q.marks}</label></div></section>`).join('')}
      <div class="exsum" id="exsum"></div>`;
    const sum = () => { const s = load(); let got = 0, done = 0; qs.forEach((q, k) => { const v = s[t.id + '#' + k]; if (v != null) { got += v; done += q.marks; } }); pane.querySelector('#exsum').innerHTML = done ? `<b>Your score so far: ${got} out of ${done} marks (${Math.round(got / done * 100)}%).</b>` : ''; };
    pane.querySelectorAll('.exc').forEach(sec => {
      const k = +sec.dataset.k, btn = sec.querySelector('.showms'), ms = sec.querySelector('.ms');
      btn.onclick = () => { const open = ms.hidden; ms.hidden = !open; btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Hide mark scheme' : 'Show mark scheme'; };
      sec.querySelector('select').onchange = e => { const s = load(); s[t.id + '#' + k] = +e.target.value; save(s); sum(); };
    });
    sum();
  };
})();
