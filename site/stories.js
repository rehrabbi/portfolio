/* The three long stories (problem, wall, fix), told inside their case files. Read by cases.js. */
(() => {
  const ln = (n, html) => `<div class="ln" data-n="${n}"><span>${html}</span></div>`;
  const thumbs = flag => {
    const FLAG = [3, 8, 10, 15, 17, 20, 22, 27, 29], VIEWS = [412, 88, 230, 51, 674, 129, 305, 97, 763, 18, 540, 66, 241, 389, 72, 610, 153, 47, 820, 264, 35, 498, 117, 702, 93, 356, 181, 529, 61, 447];
    return `<div class="st-thumbs${flag ? ' flagged' : ''}">${VIEWS.map((v, i) => `<div class="st-th${FLAG.includes(i) ? ' f' : ''}"><i></i><b>${v}K views</b></div>`).join('')}</div>`;
  };
  const board = () => {
    const sq = [];
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) sq.push(`<div class="sq${(r + f) % 2 ? ' d' : ''}" data-sq="${'abcdefgh'[f] + (8 - r)}"></div>`);
    return `<div class="st-chess"><div class="st-board">${sq.join('')}<div class="mate">checkmate</div></div>
      <div class="st-pgn"><span>1.</span><span data-m="0">e4</span><span data-m="1">e5</span><span>2.</span><span data-m="2">Bc4</span><span data-m="3">Nc6</span><span>3.</span><span data-m="4">Qh5</span><span data-m="5">Nf6??</span><span>4.</span><span data-m="6">Qxf7#</span><span></span></div></div>`;
  };

  // pieces for the chess step; played move by move when the step opens
  function chess(el, reduce) {
    const b = el.querySelector('.st-board'); if (!b) return;
    b.querySelectorAll('.pc').forEach(p => p.remove());
    const glyph = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }, setup = { a1: 'wr', b1: 'wn', c1: 'wb', d1: 'wq', e1: 'wk', f1: 'wb', g1: 'wn', h1: 'wr', a8: 'br', b8: 'bn', c8: 'bb', d8: 'bq', e8: 'bk', f8: 'bb', g8: 'bn', h8: 'br' };
    'abcdefgh'.split('').forEach(f => { setup[f + '2'] = 'wp'; setup[f + '7'] = 'bp'; });
    const pos = s => ({ left: 'abcdefgh'.indexOf(s[0]) * 12.5 + '%', top: (8 - +s[1]) * 12.5 + '%' }), live = {};
    Object.entries(setup).forEach(([s, c]) => { const p = document.createElement('div'); p.className = 'pc ' + c[0]; p.textContent = glyph[c[1]]; Object.assign(p.style, pos(s)); b.appendChild(p); live[s] = p; });
    const MOVES = [['e2', 'e4'], ['e7', 'e5'], ['f1', 'c4'], ['b8', 'c6'], ['d1', 'h5'], ['g8', 'f6'], ['h5', 'f7']], spans = el.querySelectorAll('[data-m]'), mate = b.querySelector('.mate'), king = b.querySelector('[data-sq="e8"]');
    const finish = () => { king.classList.add('hit'); mate.style.opacity = 1; };
    mate.style.opacity = 0; king.classList.remove('hit');
    if (reduce || !window.gsap) {
      MOVES.forEach(([from, to]) => { const p = live[from]; if (live[to]) live[to].remove(); Object.assign(p.style, pos(to)); live[to] = p; delete live[from]; });
      spans.forEach(s => s.classList.toggle('on', s.dataset.m === '6')); return finish();
    }
    const tl = gsap.timeline({ delay: .5 });
    MOVES.forEach(([from, to], i) => {
      const p = live[from], cap = live[to];
      tl.call(() => spans.forEach(s => s.classList.toggle('on', +s.dataset.m === i)), null, i * .62)
        .to(p, { ...pos(to), duration: .45, ease: 'power3.inOut' }, i * .62);
      if (cap) tl.to(cap, { opacity: 0, scale: .2, rotation: 90, duration: .25 }, i * .62 + .3);
      live[to] = p; delete live[from];
    });
    tl.call(finish).fromTo(mate, { scale: 2 }, { scale: 1, duration: .35, ease: 'back.out(2)' });
    el._tl = tl;
  }

  // a running count, e.g. a stock balance going negative
  function count(el, reduce) {
    const n = el.querySelector('[data-count]'); if (!n) return;
    const seq = n.dataset.count.split(',').map(Number), set = v => { n.textContent = v; n.classList.toggle('neg', v < 0); };
    if (reduce || !window.gsap) return set(seq[seq.length - 1]);
    set(seq[0]); const tl = gsap.timeline({ delay: .6 });
    seq.slice(1).forEach((v, i) => tl.call(() => { set(v); gsap.fromTo(n, { scale: 1.25 }, { scale: 1, duration: .3 }); }, null, .9 * (i + 1)));
    el._tl = tl;
  }

  window.STORIES = {
    sentinelops: [
      { k: 'the problem', h: 'Every record has to know <em>who is allowed</em> to see it.',
        p: 'A security app for tracking incidents. Three roles, one policy layer, and every decision written to an audit trail.',
        facts: [['3', 'roles'], ['1', 'policy layer'], ['100%', 'of decisions audited']],
        vis: `<div class="win st-code"><div class="win-h"><span><b>sentinelops</b> / authz / policy.go</span><span>Go</span></div><div class="code">
${ln(1, '<span class="c">// Package authz decides who may touch which record.</span>')}${ln(2, '<span class="k">package</span> authz')}${ln(3, ' ')}
${ln(4, '<span class="c">// Can runs at load time, once per record.</span>')}${ln(5, '<span class="k">func</span> <span class="f">Can</span>(actor <span class="t">User</span>, rec <span class="t">Record</span>, act <span class="t">Action</span>) <span class="t">bool</span> {')}
${ln(6, '    <span class="k">if</span> actor.Role == <span class="t">Admin</span> {')}${ln(7, '        <span class="k">return</span> <span class="f">audit</span>(actor, rec, act, <span class="n">true</span>)')}${ln(8, '    }')}
${ln(9, '    <span class="k">if</span> rec.OwnerID == actor.ID || rec.<span class="f">Assigned</span>(actor) {')}${ln(10, '        <span class="k">return</span> <span class="f">audit</span>(actor, rec, act, act != <span class="t">Delete</span>)')}${ln(11, '    }')}
${ln(12, '    <span class="k">return</span> <span class="f">audit</span>(actor, rec, act, <span class="n">false</span>) <span class="c">// denied by default</span>')}${ln(13, '}')}</div></div>` },
      { k: 'the wall', h: 'Two pull requests, <em>both reverted.</em>',
        p: 'First I copied the same check into every handler. Then I put one gate in front of every route. Two reverts in a row, so I stopped adding checks and asked who owns the rule.',
        vis: `<div class="st-prs">
          <div class="win st-pr"><div class="win-h"><span>#12 · attempt-01</span><span class="state rev">reverted</span></div><h4>Check permissions in every handler</h4><div class="st-diff"><div class="add">if u.Role != "admin" { return 403 }</div><div class="add">// forgot the check here</div></div><p class="rv">Same rule copied <b>14 times</b>. One miss and a record leaks.</p></div>
          <div class="win st-pr"><div class="win-h"><span>#14 · attempt-02</span><span class="state rev">reverted</span></div><h4>One middleware in front of everything</h4><div class="st-diff"><div class="add">r.With(RequireRole("analyst")).Get(...)</div><div class="add">// FAIL analyst can read INC-190</div></div><p class="rv">It knows the <b>route</b>, not the <b>record</b>. An analyst saw admin data.</p></div>
          <div class="win st-pr ok"><div class="win-h"><span>#17 · attempt-03</span><span class="state mrg">merged</span></div><h4>Check access per object, the moment it loads</h4><div class="st-diff"><div class="add">if !authz.Can(u, rec, Read) { return ErrForbidden }</div></div><p class="rv">One rule, one place. <b>Approved.</b></p></div>
        </div>` },
      { k: 'the fix', h: 'It <em>clicked.</em>',
        p: 'Access is decided per record, in one place, and refused unless proven. Every handler asks the same question, and the answer is written once.',
        vis: `<div class="win st-log"><div class="win-h"><span><b>zsh</b> · make build</span><span>sentinelops</span></div><div class="body">
          <div><span class="p">$</span> make build</div><div>▸ compiling authz/policy.go</div><div>▸ running 48 tests</div>
          <div>&nbsp; <span class="okk">✓</span> admin can read any incident</div><div>&nbsp; <span class="okk">✓</span> analyst reads assigned only</div>
          <div>&nbsp; <span class="okk">✓</span> analyst denied INC-190 <span class="p">(403)</span></div><div>&nbsp; <span class="okk">✓</span> every decision audited</div>
          <div class="big"><span class="okk">✓ build passed</span> in 3.2s</div></div></div>
          <img class="st-shot" src="shot-sentinel-dash.jpg" alt="SentinelOps dashboard" loading="lazy">` },
    ],
    inventory: [
      { k: 'the problem', h: 'Every box has an expiry date, and <em>the books must match the shelves.</em>',
        p: 'A pharma warehouse that ran on paper. Receiving, QA, FEFO picking, dispatch, counts and batch trace became a system the database itself keeps honest.',
        facts: [['15', 'warehouse SOPs'], ['262', 'commits'], ['0', 'negative stock']],
        vis: `<div class="win st-ledger"><div class="win-h"><span><b>stock card</b> · LOT A2611 · exp 2027-03-15</span><span>79 on hand</span></div>
          <div class="hd"><span>date</span><span>document</span><span>in</span><span>out</span><span>balance</span></div>
          <div class="r"><span>Aug 21</span><span>RR-0412 receiving</span><span class="in">+120</span><span></span><span>120</span></div>
          <div class="r"><span>Aug 21</span><span>FIR-0390 QA accept</span><span></span><span></span><span>120</span></div>
          <div class="r"><span>Aug 25</span><span>SO-1188 dispatch</span><span></span><span class="out">−24</span><span>96</span></div>
          <div class="r"><span>Aug 29</span><span>EV-031 event release</span><span></span><span class="out">−12</span><span>84</span></div>
          <div class="r"><span>Sep 02</span><span>RT-0077 return</span><span class="in">+2</span><span></span><span>86</span></div>
          <div class="r"><span>Sep 05</span><span>SO-1197 dispatch</span><span></span><span class="out">−6</span><span>80</span></div>
          <div class="r"><span>Sep 12</span><span>CC-014 cycle count</span><span></span><span class="out">−1</span><span>79</span></div>
          <div class="ft c">-- balance is calculated from the log, never typed in</div></div>` },
      { k: 'the wall', h: 'The screens <em>looked fine.</em>',
        p: 'Then I reviewed the database itself and found three bugs no screen would ever show. Two sales in the same second pushed a batch below zero. Two deliveries with the same expiry merged into one batch. And expiry ran on UTC, a day behind Manila before 8 AM.',
        vis: `<div class="st-race"><div class="lh"><span>T1 · order SO-1201</span><span>T2 · order SO-1202</span></div>
          <div class="lanes"><div class="stp" style="grid-column:1">read balance → <b>5</b></div><div class="stp" style="grid-column:2">read balance → <b>5</b></div>
          <div class="stp" style="grid-column:1">5 ≥ 4 ✓ · insert sale <b>−4</b></div><div class="stp bad" style="grid-column:2">5 ≥ 4 ✓ · insert sale <b>−4</b></div></div>
          <div class="bal"><span class="mono-s">LOT A2611 · on hand</span><b data-count="5,1,-3">5</b></div>
          <p class="cap">Both orders checked the same old number. <em class="a">They had to take turns.</em></p></div>`, fx: count },
      { k: 'the fix', h: 'The database <em>keeps the books.</em>',
        p: 'Balances are calculated from a movement log that is never overwritten. Every rule lives in the database, so even a buggy screen cannot corrupt stock.',
        vis: `<div class="win st-code"><div class="win-h"><span><b>0007_integrity.sql</b></span><span>PostgreSQL</span></div><div class="code">
${ln(1, '<span class="c">-- each sale waits its turn on the batch</span>')}${ln(2, '<span class="k">select</span> qty <span class="k">from</span> batches <span class="k">where</span> id = $1 <span class="k">for update</span>;')}
${ln(3, '<span class="k">if</span> qty &lt; $2 <span class="k">then raise</span> <span class="s">\'not enough stock\'</span>; <span class="k">end if</span>;')}${ln(4, '<span class="k">insert into</span> transactions <span class="p">(...)</span>; <span class="c">-- append only</span>')}</div></div>
          <div class="win st-fefo"><div class="win-h"><span><b>FEFO</b> · pick 24 for SO-1203</span><span>first expired, first out</span></div><div class="body">
          <div class="fb"><span>A2609</span><span class="p">exp 2026-12-02</span><i><u style="--w:100%"></u></i><span>10 / 10</span></div>
          <div class="fb"><span>A2611</span><span class="p">exp 2027-03-15</span><i><u style="--w:47%"></u></i><span>14 / 30</span></div>
          <div class="fb"><span>A2702</span><span class="p">exp 2027-08-01</span><i><u style="--w:0%"></u></i><span>0 / 40</span></div></div></div>
          <div class="win st-tests"><div class="win-h"><span><b>integrity_tests.sql</b></span><span>5 / 5</span></div><div class="body">
          <div><span>no negative stock</span><span class="okk">pass</span></div><div><span>transactions are immutable</span><span class="okk">pass</span></div>
          <div><span>QA before sale</span><span class="okk">pass</span></div><div><span>FEFO allocation</span><span class="okk">pass</span></div><div><span>one batch per lot</span><span class="okk">pass</span></div></div></div>` },
    ],
    cib: [
      { k: 'the problem', h: 'Fake crowds, <em>real views.</em>',
        p: 'Groups of YouTube accounts acting together to look like organic opinion. I wanted a tool that spots the coordination and explains why it flagged it. The catch: there is no labeled data, and every account looks normal on its own.',
        vis: `${thumbs(false)}<p class="st-cap c">// 30 accounts. which ones are working together?</p>` },
      { k: 'stepping away', h: 'See the board, <em>not the square.</em>',
        p: 'Looking at one account, nothing seems off. Chess taught me this long before the thesis did. Stare at one square long enough and you miss what the whole board is doing.',
        vis: board(), fx: chess },
      { k: 'the fix', h: 'Look at <em>the crowd.</em>',
        p: 'One account looks normal. Nine accounts posting the same words within four minutes do not. Isolation Forest finds the odd group, and SHAP explains why it was flagged.',
        vis: `${thumbs(true)}<span class="st-flag">flagged · 9 accounts · posted within 4 min</span>
          <div class="win st-shap"><div class="win-h"><span><b>explain</b> · cluster_07.json</span><span>shap values</span></div><div class="body">
          <div class="bar"><span>upload_time_gap</span><i style="--w:92%"></i><span class="v">0.41</span></div><div class="bar"><span>shared_phrases</span><i style="--w:74%"></i><span class="v">0.33</span></div>
          <div class="bar"><span>account_age_days</span><i style="--w:42%"></i><span class="v">0.19</span></div><div class="bar"><span>comment_burst</span><i style="--w:16%"></i><span class="v">0.07</span></div></div></div>` },
    ],
  };
})();
