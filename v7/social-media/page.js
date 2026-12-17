// Social media page: hero phone swipes with the story, carousel viewer, month board, check pins.
import { clamp, ease } from '../js/core.js';

/* 01 hero: one slide per story step; the swipe happens at the end of each step */
const hero = document.querySelector('.sh[data-story]');
if (hero) {
  const track = hero.querySelector('[data-track]'), dots = [...hero.querySelectorAll('[data-dot]')];
  const set = x => { track.style.setProperty('--sx', x.toFixed(4)); const k = Math.round(x); dots.forEach((d, i) => d.classList.toggle('on', i === k)); };
  hero.addEventListener('story', e => { const d = e.detail; if (d.static) return set(0); set(Math.min(d.n - 1, d.i + ease(clamp((d.f - .55) / .45)) * (d.i < d.n - 1 ? 1 : 0))); });
  set(0);
}

/* 02 carousel viewer: thumbnails, Next, two sets */
const v = document.querySelector('[data-viewer]');
if (v) {
  const sets = [...v.querySelectorAll('[data-sets] span')].map(s => ({ src: s.dataset.src.split('|'), w: s.dataset.w, h: s.dataset.h, name: s.dataset.name }));
  const thumbs = v.querySelector('.cv-thumbs'), main = v.querySelector('[data-main]');
  const nEl = v.querySelector('[data-n]'), ofEl = v.querySelector('[data-of]');
  const chips = [...v.querySelectorAll('[data-set]')], infos = [...v.querySelectorAll('[data-info]')];
  let si = 0, k = 0;
  const show = (i, first) => {
    k = i; const s = sets[si];
    const go = () => { main.src = s.src[k]; main.width = s.w; main.height = s.h; main.alt = `${s.name}, slide ${k + 1} of ${s.src.length}`; main.classList.remove('swap'); };
    if (first) go(); else { main.classList.add('swap'); setTimeout(go, 160); }
    nEl.textContent = k + 1; ofEl.textContent = s.src.length;
    [...thumbs.children].forEach((b, j) => b.setAttribute('aria-current', j === k));
  };
  const build = () => {
    thumbs.innerHTML = '';
    sets[si].src.forEach((u, j) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Slide ${j + 1}`); b.innerHTML = `<img src="${u}" alt="" width="${sets[si].w}" height="${sets[si].h}" loading="lazy">`; b.addEventListener('click', () => show(j)); thumbs.appendChild(b); });
    infos.forEach((x, j) => x.hidden = j !== si);
  };
  chips.forEach(c => c.addEventListener('click', () => { si = +c.dataset.set; chips.forEach(x => x.setAttribute('aria-pressed', x === c)); build(); show(0); }));
  v.querySelector('[data-next]').addEventListener('click', () => show((k + 1) % sets[si].src.length));
  build(); show(0, true);
}

/* 04 the month: post types placed on weekdays, no dates */
const m = document.querySelector('[data-month]');
if (m) {
  const plan = [
    ['job', '', 'q', '', 'ppl', '', ''],
    ['', 'q', '', 'job', '', 'time', ''],
    ['job', '', 'ppl', '', 'q', '', ''],
    ['', 'job', '', 'q', '', '', 'time'],
  ];
  const weeks = m.querySelector('[data-weeks]');
  weeks.innerHTML = plan.map(w => `<div class="mn-week">${w.map(t => `<span class="mn-day">${t ? `<span class="mn-post ${t}"><i></i><i></i></span>` : ''}</span>`).join('')}</div>`).join('');
  const btns = [...m.querySelectorAll('.mn-type')];
  btns.forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    btns.forEach(x => x.setAttribute('aria-pressed', x === b && on));
    if (on) m.dataset.on = b.dataset.t; else delete m.dataset.on;
  }));
}

/* 05 checks: a card lights its pin on the drawing */
const c = document.querySelector('[data-checks]');
if (c) {
  const cards = [...c.querySelectorAll('.ck-card')], pins = [...c.querySelectorAll('.ck-pin')];
  const pick = i => { cards.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); pins.forEach((p, j) => p.classList.toggle('on', j === i)); };
  cards.forEach((x, i) => { x.addEventListener('click', () => pick(i)); x.addEventListener('mouseenter', () => pick(i)); x.addEventListener('focus', () => pick(i)); });
  pick(0);
}
