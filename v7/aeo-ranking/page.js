// AEO ranking page behaviour. Shared components start from ../js/site.js; this adds the page's own parts.
import { onProgress, motionOn, whenNear } from '../js/core.js';

// 02: list item lights its callout on the drawn answer
document.querySelectorAll('[data-checks]').forEach(root => {
  const btns = [...root.querySelectorAll('.ck-i')], pins = [...root.querySelectorAll('.ck-pin')], xs = [...root.querySelectorAll('.ck-x')];
  const pick = i => {
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    pins.forEach(p => p.classList.toggle('on', +p.dataset.p === i));
    xs.forEach(x => x.classList.toggle('on', +x.dataset.x === i));
  };
  btns.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('mouseenter', () => pick(i)); b.addEventListener('focus', () => pick(i)); });
  pick(0);
});

// 01: the mosaic columns drift apart a little while the hero scrolls away (scroll only, never on its own)
if (motionOn()) document.querySelectorAll('[data-drift]').forEach(m => {
  const kids = [...m.children]; const sp = [-30, 40, 10, -20, 25];
  const hero = m.closest('section');
  onProgress(hero, p => kids.forEach((k, i) => k.style.setProperty('--dy', (p * sp[i % sp.length]).toFixed(1))));
});

// 05: the week scene
document.querySelectorAll('[data-scene="aeo-week"]').forEach(h => whenNear(h, () => import('./aeo-week.js').then(m => m.default(h))));
