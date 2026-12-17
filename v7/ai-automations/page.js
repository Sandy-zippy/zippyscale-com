// AI automations page: hero highlight, the lead board demo, accordion captions, two 3D scenes.
import { reduced, whenNear } from '../js/core.js';

/* 01 hero: a bar cell outlines its group of recipes on the real screen */
const shot = document.querySelector('[data-hero-shot]');
if (shot) {
  const hl = shot.querySelector('.ah-hl');
  const cells = [...document.querySelectorAll('.ah-cell[data-hl]')];
  cells.forEach(c => c.addEventListener('click', () => {
    const on = c.getAttribute('aria-pressed') !== 'true';
    cells.forEach(x => x.setAttribute('aria-pressed', 'false'));
    if (!on) { shot.classList.remove('has-hl'); return; }
    c.setAttribute('aria-pressed', 'true');
    const [x, y, w, h] = c.dataset.hl.split(',');
    Object.assign(hl.style, { left: x + '%', top: y + '%', width: w + '%', height: h + '%' });
    shot.classList.add('has-hl');
  }));
  cells.forEach(c => c.setAttribute('aria-pressed', 'false'));
}

/* 06 accordion: the caption under the still follows the open line */
document.querySelectorAll('.jb-acc').forEach(acc => {
  const cap = acc.querySelector('[data-still-cap]');
  acc.querySelectorAll('.acc-q').forEach(q => q.addEventListener('click', () => { if (q.getAttribute('aria-expanded') === 'true') cap.textContent = q.dataset.cap; }));
});

/* 04 the lead board: an example board built from the live column names */
const board = document.querySelector('[data-leadboard]');
if (board) leadBoard(board);
function leadBoard(root) {
  const rowsEl = root.querySelector('[data-rows]'), log = root.querySelector('[data-log]');
  const chips = [...root.querySelectorAll('.chip[data-f]')];
  const SECT = [['Dental', 'Dental'], ['Optometry / Eyecare', 'Eyecare'], ['Veterinary', 'Veterinary'], ['Physiotherapy / Chiro / Massage', 'Rehab'], ['Med Spa / Wellness', 'Wellness']];
  const rows = [
    { w: 64, s: 0, ok: true, first: 'Sent today', call: 'Booked' },
    { w: 48, s: 1, ok: true, first: 'Sent tonight', call: '' },
    { w: 72, s: 2, ok: false, first: '', call: '' },
    { w: 56, s: 3, ok: true, first: 'Sent Monday', call: 'No-show' },
    { w: 60, s: 4, ok: true, first: 'Sent Tuesday', call: 'Rebooked' },
    { w: 44, s: -1, ok: true, first: '', call: '' },
  ];
  let filter = 'all', made = 0;
  const status = r => r.s < 0 ? 'New' : !r.first ? 'Sorted' : !r.call ? 'Emailed' : r.call === 'Done' ? 'Done' : r.call;
  const say = t => { const li = document.createElement('li'); li.textContent = t; li.className = 'new'; log.prepend(li); while (log.children.length > 5) log.lastChild.remove(); };
  const cell = (lab, html) => `<span class="cell" role="cell"><span class="lab">${lab}</span>${html}</span>`;
  function draw(fresh) {
    rowsEl.innerHTML = '';
    rows.forEach((r, k) => {
      const d = document.createElement('div'); d.className = 'lb-row' + (fresh === r ? ' fresh' : ''); d.setAttribute('role', 'row');
      const sec = r.s < 0 ? '<span class="pill wait">Reading</span>' : `<span class="pill sector">${SECT[r.s][0]}</span>`;
      const grp = r.s < 0 ? '<span class="pill wait">Waiting</span>' : `<span class="pill group">${SECT[r.s][1]}</span>`;
      const ok = `<span class="pill ${r.ok ? 'yes' : 'no'}">${r.ok ? 'Yes' : 'Do not email'}</span>`;
      const first = r.first ? `<span class="pill yes">${r.first}</span>` : `<span class="pill wait">${r.ok ? 'Waiting' : 'Not sent'}</span>`;
      const call = r.s < 0 || !r.first ? '<span class="pill wait">Not booked</span>' : `<button type="button" class="pill call" data-k="${k}" data-s="${r.call || 'Book'}" aria-label="Call status ${r.call || 'not booked'}. Click to change.">${r.call || 'Book a call'}</button>`;
      d.innerHTML = `<span role="cell"><span class="lb-name" style="--w:${r.w}%"></span><span class="sr-only">Example lead</span></span>` + cell('Project sector', sec) + cell('Clinic group', grp) + cell('Email OK', ok) + cell('First email', first) + cell('Call status', call);
      d.hidden = !(filter === 'all' || status(r) === filter);
      rowsEl.appendChild(d);
    });
  }
  const NEXT = { '': 'Booked', Booked: 'No-show', 'No-show': 'Rebooked', Rebooked: 'Done', Done: 'Booked' };
  rowsEl.addEventListener('click', e => {
    const b = e.target.closest('button.call'); if (!b) return;
    const r = rows[+b.dataset.k]; r.call = NEXT[r.call];
    const g = SECT[r.s][1];
    if (r.call === 'Booked') { say(`Call status changed to Booked. Confirmation sent.`); say(`Reminders set: the day before, and shortly before.`); }
    if (r.call === 'No-show') say(`${g} lead marked No-show. Rebook email sent.`);
    if (r.call === 'Rebooked') say(`Rebooked. A new confirmation went out.`);
    if (r.call === 'Done') say(`Call done. Reminders cleared.`);
    draw(r);
  });
  chips.forEach(c => c.addEventListener('click', () => { filter = c.dataset.f; chips.forEach(x => x.setAttribute('aria-pressed', x === c)); draw(); }));
  root.querySelector('[data-add]').addEventListener('click', () => {
    const r = { w: 40 + (made * 13) % 36, s: -1, ok: made % 3 !== 2, first: '', call: '' };
    const s = [2, 0, 4, 1, 3][made % 5]; made++;
    rows.unshift(r); if (rows.length > 7) rows.pop();
    if (filter !== 'all' && filter !== 'New') { filter = 'all'; chips.forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'all')); }
    say('New lead created on the board.'); draw(r);
    const t = reduced ? 0 : 900;
    setTimeout(() => { r.s = s; say(`AI read the enquiry. Project sector: ${SECT[s][0]}.`); say(`Rule moved it to Clinic group: ${SECT[s][1]}.`); draw(r); }, t);
    setTimeout(() => {
      if (r.ok) { r.first = 'Sent just now'; say('Email OK is Yes. First email sent with Gmail.'); }
      else say('Email OK is Do not email. Nothing sent.');
      draw(r);
    }, t * 2);
  });
  draw();
}

/* 3D scenes, started when near */
const flow = document.querySelector('[data-flow-scene]');
if (flow) whenNear(flow, () => import('./scene-flow.js').then(m => m.default(flow)));
const order = document.querySelector('[data-order-scene]');
if (order) whenNear(order, () => import('./scene-order.js').then(m => m.default(order)));
