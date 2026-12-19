// Work index + case pages. Loaded after ../js/site.js (which starts the shared components).
// Everything here is still at rest and moves only with scroll or hover; reduced motion gets the end state.
import { onProgress, clamp, ease, motionOn } from '../core.js';

const M = motionOn();

// opener: the real screen rises a little as you start scrolling
document.querySelectorAll('.cs-open').forEach(sec => { if (M) onProgress(sec, p => sec.style.setProperty('--rise', ease(clamp(p * 2)).toFixed(3))); });

// lead paragraph read slowly: words go from grey to black as it crosses the screen (clinic builder case "story")
document.querySelectorAll('.reveal-words').forEach(el => {
  if (!M) return;
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w => `<span>${w}</span>`).join(' ');
  const spans = [...el.children];
  const upd = () => {
    const r = el.getBoundingClientRect(), vh = innerHeight;
    const p = clamp((vh * .82 - r.top) / (r.height + vh * .3));
    spans.forEach((s, k) => s.style.setProperty('--w', clamp(p * spans.length * 1.15 - k).toFixed(2)));
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
});

// pinned stories: swap the stage visual with the step
document.querySelectorAll('.cs-pin').forEach(sec => {
  const vis = [...sec.querySelectorAll('.swap>[data-v]')];
  if (!vis.length) return;
  let cur = -1;
  const set = i => { if (i === cur) return; cur = i; vis.forEach((v, k) => v.classList.toggle('on', +v.dataset.v === i)); };
  set(0);
  sec.addEventListener('story', e => set(e.detail.i));
});

// booking sheet: a frame walks down the rows
document.querySelectorAll('.sheet-scan').forEach(f => { if (M) onProgress(f.closest('section'), p => f.style.setProperty('--y', ease(clamp((p - .15) / .7)).toFixed(3))); });

// next case: the band grows to the full width as it comes in (clinic builder case "next project")
document.querySelectorAll('.cs-next').forEach(sec => {
  const nx = sec.querySelector('.nx'); if (!nx || !M) return;
  const upd = () => {
    const r = nx.getBoundingClientRect(), vh = innerHeight;
    const p = clamp((vh - r.top) / (vh * .8));
    const g = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 24;
    nx.style.setProperty('--inset', `${((1 - ease(p)) * Math.max(g, innerWidth * .08)).toFixed(1)}px`);
    nx.style.setProperty('--nz', (1.06 - .06 * ease(p)).toFixed(4));
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
});

// work index: the tilted wall drifts with scroll
document.querySelectorAll('.tilt').forEach(t => { if (M) onProgress(t.closest('section'), p => t.style.setProperty('--drift', p.toFixed(4)), { smooth: .1 }); });

// work index: filter by service and by trade
document.querySelectorAll('[data-filter]').forEach(root => {
  const chips = [...root.querySelectorAll('.chip[data-f]')], cards = [...root.querySelectorAll('.card')], none = root.querySelector('.wk-none');
  const apply = () => {
    const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true');
    const want = { s: on.filter(c => c.dataset.g === 's').map(c => c.dataset.f), t: on.filter(c => c.dataset.g === 't').map(c => c.dataset.f) };
    let shown = 0;
    cards.forEach(c => {
      const s = c.dataset.s.split(' '), t = c.dataset.t;
      const ok = (!want.s.length || want.s.some(x => s.includes(x))) && (!want.t.length || want.t.includes(t));
      c.hidden = !ok; if (ok) shown++;
    });
    if (none) none.hidden = shown > 0;
  };
  chips.forEach(c => c.addEventListener('click', () => {
    const was = c.getAttribute('aria-pressed') === 'true';
    chips.filter(x => x.dataset.g === c.dataset.g).forEach(x => x.setAttribute('aria-pressed', 'false'));
    c.setAttribute('aria-pressed', String(!was)); apply();
  }));
});

// 3D model for the real estate case (separate scene, never the home hero)
const model = document.querySelector('[data-scene="case-path"]');
if (model) import('./case-path.js').then(m => m.default(model));
