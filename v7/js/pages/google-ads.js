// Google ads page script: hero pan, tabs, and this page's two 3D scenes.
import { motionOn, whenNear } from '../core.js';
import { tabs } from './ads-kit.js';

// 01 hero: the report pans up as you scroll (still at rest)
const pan = document.querySelector('.gh-pan'), gh = document.querySelector('.gh');
if (pan && motionOn()) {
  let ticking = false;
  const upd = () => { ticking = false; const img = pan.querySelector('img'); const max = Math.max(0, img.getBoundingClientRect().width - pan.parentElement.clientWidth); gh.style.setProperty('--pan', Math.min(max, scrollY * 1.1).toFixed(1)); };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
}
document.querySelectorAll('[data-tabs]').forEach(tabs);
const scenes = { 'account-rooms': './scene-account-rooms.js', 'search-route': './scene-search-route.js' };
document.querySelectorAll('[data-scene]').forEach(el => { const m = scenes[el.dataset.scene]; if (m) whenNear(el, () => import(m).then(x => x.default(el))); });
