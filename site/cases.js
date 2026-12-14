/* Case files: one full-screen "file" per project, opened from Works '26 and the Shipped carousel. */
(() => {
  const CASES = {
    sentinelops: {
      title: 'SentinelOps', kind: 'Independent · 2026', file: 'sentinelops.md',
      summary: 'Invite-only incident tracking, built to learn application security by doing it. Every record knows who is allowed to see it, and every decision leaves a trail.',
      does: [
        'Log incidents and work them through to closed, with comments and an assignee',
        'Three roles, with access checked on each record, not just on each page',
        'A hash-chained audit log that shows who did what, and breaks visibly if anyone edits it',
        'Invite-only accounts, server-side sessions, and dependency and image scans on every change',
      ],
      stack: 'Go · React · PostgreSQL',
      shots: [['shot-sentinel-dash.jpg', 'Dashboard'], ['shot-sentinel-list.jpg', 'Incident list'], ['shot-sentinel-roles.jpg', 'Roles and access']],
      links: [['Open it live', 'https://sentinelops.pages.dev'], ['Source on GitHub', 'https://github.com/rehrabbi/SentinelOps']],
      loop: '#ch1',
    },
    inventory: {
      title: 'APC Inventory', kind: 'Amazing Pharma Corporation · 2026', file: 'apc-inventory.md',
      summary: 'A pharma warehouse where stock and expiry dates lived on paper. Now every delivery, QA check, order, move and count is logged, and stock is calculated from that log, so nothing is ever overwritten.',
      does: [
        'The Today screen tells the warehouse what to do first',
        'Expired and near-expiry lots are flagged, and the oldest expiry ships first',
        'Trace any lot from the supplier delivery to the customer',
        'The database itself blocks negative stock and stock that has not passed QA',
      ],
      stack: 'React 19 · Supabase · PostgreSQL',
      shots: [['shot-inventory-today.jpg', 'Today'], ['shot-inventory-expiry.jpg', 'Expiry monitor'], ['shot-inventory-trace.jpg', 'Batch trace']],
      note: 'Screenshots use made-up stock in a throwaway database.',
      loop: '#inv',
    },
    cib: {
      title: 'CIB Detection', kind: 'Thesis research · PUP · 2026', file: 'cib-detection.md',
      summary: 'A web tool that looks for groups of YouTube accounts acting together to fake organic opinion, and explains every flag in plain terms.',
      does: [
        'Measures how each account behaves: posting gaps, shared phrases, account age, bursts of comments',
        'Isolation Forest flags groups that move together, with no labeled data needed',
        'SHAP shows which signals led to each flag',
        'Runs end to end, with FastAPI and Celery workers behind a React app',
      ],
      stack: 'Isolation Forest · SHAP · FastAPI · Celery · React',
      shots: [['card-cib-mono.jpg', 'Flagged cluster']],
      links: [['Demo on GitHub', 'https://github.com/rehrabbi/cib-detection-demo']],
      note: 'The public demo is trained on synthetic data only.',
      loop: '#ch2',
    },
    amaztra: {
      title: 'AMAZTRA', kind: 'Amazing Pharma Corporation · 2026', file: 'amaztra.md',
      summary: 'A cinematic one-page site for AMAZTRA, a coffee and capsule for beauty from within, made for its launch. The brand story plays out as you scroll.',
      does: [
        'A scroll-told story from the first sip to the product',
        'Peel the label back to see what is inside',
        'Every animation has a calm version for reduced motion',
      ],
      stack: 'Vite · React 18 · custom CSS',
      shots: [['shot-amaztra-hero.jpg', 'Hero'], ['shot-amaztra-story.jpg', 'Story'], ['shot-amaztra-peel.jpg', 'Peel the label']],
      links: [['Open it live', 'https://amaztra-website.vercel.app']],
    },
    rsvp: {
      title: 'Rowena @50 RSVP', kind: 'Amazing Pharma Corporation · 2026', file: 'rowena-rsvp.md',
      summary: 'The RSVP site for a 50th birthday that doubled as the AMAZTRA product launch, with a guest list the organisers could run from their phones.',
      does: [
        'A branded form that checks Philippine mobile numbers and emails',
        'Guests get a confirmation email as soon as they reply',
        'A password-protected dashboard with the guest list, CSV export and a confirm-before-delete',
      ],
      stack: 'Vercel · Upstash Redis · Resend',
      shots: [['shot-rsvp.jpg', 'Invitation'], ['shot-rsvp-details.jpg', 'Event details']],
    },
    orderdesk: {
      title: 'APC Order Desk', kind: 'Amazing Pharma Corporation · 2026', file: 'order-desk.md',
      summary: "Partner orders come with package prices, rank discounts and repeat-order minimums. The Order Desk works all of that out as you build the order.",
      does: [
        "Pick the partner's rank and a package, or build the order line by line",
        'The discounted total updates with every change',
        'Warns when a repeat order is under the minimum',
      ],
      stack: 'Vanilla JS · Vercel',
      shots: [['shot-orderdesk.jpg', 'Package order'], ['shot-orderdesk-2.jpg', 'Tier pricing'], ['shot-orderdesk-lines.jpg', 'Order lines']],
    },
    apcis: {
      title: 'APCIS', kind: 'Amazing Pharma Corporation · 2026', file: 'apcis.md',
      summary: 'The HR system for Amazing Pharma: attendance, leave, announcements, reviews and requests in one place, for every employee, HR and management. Each role only sees what it should.',
      does: [
        'Staff clock in and out, file leave and read announcements',
        'HR sees daily and monthly attendance, runs evaluations and answers tickets',
        'Managers follow team targets and daily entries',
        'Roles for employees, department heads, HR, management and admin',
      ],
      stack: 'React · TypeScript · Vite',
      shots: [['shot-apcis-clockin.jpg', 'Clocked in'], ['shot-apcis-attendance.jpg', 'Team attendance'], ['shot-apcis-performance.jpg', 'Team performance'], ['shot-apcis-tickets.jpg', 'Tickets']],
      note: "Shown on the app's built-in mock data. No real employee data.",
    },
    salesinvoice: {
      title: 'APC Sales Invoice', kind: 'Amazing Pharma Corporation · 2026', file: 'sales-invoice.md',
      summary: 'Sales invoices and delivery receipts in the company format, where every line shows its lot number and expiry. Fill the form in once and print either one.',
      does: [
        'Fill in the partner, the package or items, and the payment',
        'Loads package quantities from the Order Desk, and every quantity stays editable',
        'Prints a sales invoice or a delivery receipt with lot and expiry on every line',
      ],
      stack: 'HTML · CSS · JS',
      shots: [['shot-salesinvoice.jpg', 'Sales invoice'], ['shot-salesinvoice-dr.jpg', 'Delivery receipt']],
      note: 'Made-up partner and order. Signatories replaced and IDs blurred.',
    },
    partners: {
      title: 'Partner applications', kind: 'Amazing Pharma Corporation · 2026', file: 'partner-desk.md',
      summary: 'Sign-up pages for people who want to resell, one for each partner rank, and a dashboard where the sales team follows up every application.',
      does: [
        'Applicants pick a package for their rank and send their details',
        "Staff see each application's status, owner and notes",
        'The sales account sees only its own applications, and management sees all of them',
      ],
      stack: 'HTML · CSS · Supabase',
      shots: [['shot-partner-packages.jpg', 'Reseller packages'], ['shot-distributor.jpg', 'Apply'], ['shot-partner-dashboard.jpg', 'Staff dashboard']],
      note: 'The dashboard shows made-up applications.',
    },
    apclinks: {
      title: 'APC Links', kind: 'Amazing Pharma Corporation · 2026', file: 'apc-links.md',
      summary: "Amazing Pharma's official link page, reached by a QR code on packaging and print.",
      does: [
        'One QR code leads to every social channel and the TikTok Shop',
        'Product links for AMAZTRA and the rest of the range',
      ],
      stack: 'HTML · CSS',
      shots: [['shot-apclinks.jpg', 'Link page']],
      links: [['Open it live', 'https://apclinks.vercel.app']],
    },
    labbook: {
      title: 'Labbook', kind: 'The Pivot Lab · 2026', file: 'labbook.md',
      summary: 'The client portal for The Pivot Lab. Clients see how their project is going, raise tickets and pick up the logins handed over to them, all in one place.',
      does: [
        'One home screen for project phases, open tickets and the vault',
        'Tickets with priorities, an assignee, attachments and internal notes the client never sees',
        'A vault for handed-over logins: encrypted on the server, a fresh emailed code to reveal one, and every reveal logged',
        'Sign-in by emailed code only, and the team side runs the ticket queue across every client',
      ],
      stack: 'Next.js · Neon · Better Auth',
      shots: [['shot-labbook.jpg', 'Client home'], ['shot-labbook-ticket.jpg', 'A ticket'], ['shot-labbook-vault.jpg', 'The vault']],
      note: 'Shown with made-up data from the design prototype. The live portal holds real client data, so it stays private.',
    },
    bsp: {
      title: 'Business Systems', kind: 'Independent · 2026', file: 'business-systems.md',
      summary: 'Twelve everyday business problems, each shown first as the mess (a spreadsheet, a group chat, a paper notebook) and then as the system that replaces it, as a working demo.',
      does: [
        'Drag the line to compare before and after',
        'Open any of the twelve and use it: inventory, attendance, orders, bookings, leave, quotes, dispatch and more',
        'Five are based on systems built for real companies, and seven are concepts',
      ],
      stack: 'React · TypeScript · Vite',
      shots: [['shot-business-systems.jpg', 'Before and after'], ['shot-bsp-inventory.jpg', 'Inventory runway'], ['shot-bsp-booking.jpg', 'Booking calendar']],
      links: [['Open it live', 'https://business-systems-portfolio.vercel.app']],
      note: 'Every person, business and record in it is made up, and nothing is saved.',
    },
    umbrista: {
      title: 'Umbrista', kind: 'Concept brand · 2026', file: 'umbrista.md',
      summary: 'An invented night café that opens at dusk, and its website: a scroll journey through the café at night, with real reservations and orders behind it.',
      does: [
        'The hero cup and every drink turn frame by frame as you scroll or drag',
        'Reserve a table, order ahead from the menu or join the mailing list',
        'Brew your own drink one choice at a time',
        "A staff view for tonight's reservations and orders, with a demo anyone can try",
      ],
      stack: 'React · GSAP · Lenis · Vercel Functions · Postgres',
      shots: [['shot-umbrista.jpg', 'Landing'], ['shot-umbrista-menu.jpg', 'Menu'], ['shot-umbrista-staff.jpg', 'Staff demo']],
      links: [['Open it live', 'https://umbrista.vercel.app'], ['Source on GitHub', 'https://github.com/rehrabbi/umbrista']],
    },
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let root, img, cap, count, thumbs, cur = null, shot = 0, lastFocus = null;

  function build() {
    root = document.createElement('div');
    root.className = 'case'; root.hidden = true;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'caseTitle');
    root.innerHTML = `
      <div class="case-bg" data-close></div>
      <div class="case-win win">
        <div class="win-h"><span><b>zsh</b> · cat cases/<span id="caseFile"></span></span><button type="button" class="case-x" data-close aria-label="Close the case file">esc ✕</button></div>
        <div class="case-body">
          <figure class="case-view">
            <div class="case-frame"><img id="caseImg" alt=""><button type="button" class="case-nav prev" aria-label="Previous screenshot">‹</button><button type="button" class="case-nav next" aria-label="Next screenshot">›</button></div>
            <figcaption><span id="caseCap"></span><i id="caseCount"></i></figcaption>
            <div class="case-thumbs" id="caseThumbs"></div>
          </figure>
          <div class="case-text">
            <span class="mono-s" id="caseKind"></span>
            <h2 id="caseTitle"></h2>
            <p id="caseSum"></p>
            <h3 class="mono-s">What it does</h3>
            <ul id="caseDoes"></ul>
            <div class="case-stack"><span class="mono-s">Stack</span><b id="caseStack"></b></div>
            <p class="case-note" id="caseNote"></p>
            <div class="case-links" id="caseLinks"></div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    img = root.querySelector('#caseImg'); cap = root.querySelector('#caseCap'); count = root.querySelector('#caseCount'); thumbs = root.querySelector('#caseThumbs');
    root.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) return close();
      if (e.target.closest('.prev')) return go(-1);
      if (e.target.closest('.next')) return go(1);
      const t = e.target.closest('[data-shot]'); if (t) return show(+t.dataset.shot);
      const l = e.target.closest('[data-loop]'); if (l) { const to = l.dataset.loop; close(); setTimeout(() => window.lenis ? window.lenis.scrollTo(document.querySelector(to)) : document.querySelector(to).scrollIntoView(), 60); }
    });
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        const f = [...root.querySelectorAll('button, a[href]')].filter(el => el.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  function show(i) {
    const s = cur.shots; shot = (i + s.length) % s.length;
    img.src = s[shot][0]; img.alt = `${cur.title}: ${s[shot][1]}`;
    cap.textContent = s[shot][1]; count.textContent = `${String(shot + 1).padStart(2, '0')} / ${String(s.length).padStart(2, '0')}`;
    [...thumbs.children].forEach((t, k) => t.setAttribute('aria-current', k === shot ? 'true' : 'false'));
    if (!reduce && window.gsap) gsap.fromTo(img, { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: .35, ease: 'power2.out' });
  }
  const go = d => cur && cur.shots.length > 1 && show(shot + d);

  function open(id) {
    const c = CASES[id]; if (!c) return;
    if (!root) build();
    cur = c; lastFocus = document.activeElement;
    root.querySelector('#caseFile').textContent = c.file;
    root.querySelector('#caseKind').textContent = c.kind;
    root.querySelector('#caseTitle').textContent = c.title;
    root.querySelector('#caseSum').textContent = c.summary;
    root.querySelector('#caseDoes').innerHTML = c.does.map(d => `<li>${esc(d)}</li>`).join('');
    root.querySelector('#caseStack').textContent = c.stack;
    const note = root.querySelector('#caseNote'); note.textContent = c.note || ''; note.hidden = !c.note;
    const links = (c.links || []).map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`);
    if (c.loop) links.unshift(`<button type="button" data-loop="${c.loop}">Read the loop ↓</button>`);
    root.querySelector('#caseLinks').innerHTML = links.join('');
    thumbs.innerHTML = c.shots.length > 1 ? c.shots.map((s, k) => `<button type="button" data-shot="${k}" aria-label="Show ${esc(s[1])}"><img src="${esc(s[0])}" alt="" loading="lazy"></button>`).join('') : '';
    root.querySelectorAll('.case-nav').forEach(b => b.hidden = c.shots.length < 2);
    show(0);
    root.hidden = false; document.documentElement.classList.add('case-open');
    window.lenis && window.lenis.stop();
    if (!reduce && window.gsap) {
      gsap.fromTo(root.querySelector('.case-bg'), { opacity: 0 }, { opacity: 1, duration: .3 });
      gsap.fromTo(root.querySelector('.case-win'), { y: 40, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: .55, ease: 'expo.out' });
      gsap.fromTo(root.querySelectorAll('.case-text > *'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: .04, duration: .4, delay: .15, ease: 'power2.out' });
    }
    root.querySelector('.case-x').focus();
  }

  function close() {
    if (!root || root.hidden) return;
    const done = () => { root.hidden = true; document.documentElement.classList.remove('case-open'); window.lenis && window.lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
    if (!reduce && window.gsap) gsap.to(root.querySelector('.case-win'), { y: 30, opacity: 0, duration: .25, ease: 'power2.in', onComplete: done });
    else done();
  }

  /* Make a set of elements open case files: click (not a drag) or Enter/Space. */
  function bind(els, idOf, labelOf) {
    els.forEach((el, i) => {
      const id = idOf(i); if (!id || !CASES[id]) return;
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', `Open the case file: ${labelOf(i)}`); el.classList.add('has-case');
      let down = null;
      el.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
      el.addEventListener('click', e => { if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return; open(id); });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(id); } });
    });
  }

  window.CASES = { open, bind, has: id => !!CASES[id] };
})();
