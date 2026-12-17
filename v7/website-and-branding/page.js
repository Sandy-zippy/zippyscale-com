// Website and branding page behaviour. Shared components start from ../js/site.js.
import { onProgress, motionOn, whenNear, clamp } from '../js/core.js';

if (motionOn()) {
  // 01: the home screen starts tilted back and lies flat as you scroll in
  document.querySelectorAll('[data-tilt]').forEach(sec => {
    const shot = sec.querySelector('.wb-shot');
    const upd = () => { const r = shot.getBoundingClientRect(); const t = clamp((r.top - innerHeight * .25) / (innerHeight * .6)); shot.style.setProperty('--tilt', t.toFixed(3)); };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  });
  // 07: crops float at different speeds
  document.querySelectorAll('.wb-close').forEach(sec => {
    const cl = [...sec.querySelectorAll('[data-par]')];
    const upd = () => { if (innerWidth < 900) { cl.forEach(c => c.style.setProperty('--py', 0)); return; } const r = sec.getBoundingClientRect(); const p = clamp((innerHeight - r.top) / (innerHeight + r.height)) - .5; cl.forEach(c => c.style.setProperty('--py', (p * +c.dataset.par * 2).toFixed(1))); };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  });
  // 09: the next site grows to full width
  document.querySelectorAll('[data-grow]').forEach(sec => {
    const upd = () => { const r = sec.getBoundingClientRect(); const g = clamp((innerHeight - r.top) / (innerHeight * .9)); sec.style.setProperty('--grow', g.toFixed(3)); };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  });
} else document.querySelectorAll('[data-grow]').forEach(s => s.style.setProperty('--grow', 1));

// 08: the page model
document.querySelectorAll('[data-scene="page-model"]').forEach(h => whenNear(h, () => import('./page-model.js').then(m => m.default(h))));
