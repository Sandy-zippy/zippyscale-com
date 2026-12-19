// Facebook ads page script: hero strip drift, audience chips, retargeting picker, the $250 to $70 drop, the 3D stack.
import { motionOn, whenNear, onProgress, clamp } from '../core.js';

// 01 hero: the strip of real ads drifts sideways as you scroll (still at rest)
const fh = document.querySelector('.fh'), strip = document.querySelector('.fh-ads');
if (fh && strip && motionOn()) {
  let t = false;
  const upd = () => { t = false; const max = Math.max(0, strip.scrollWidth - innerWidth); fh.style.setProperty('--sx', Math.min(max, scrollY * .5).toFixed(1)); };
  addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true });
}

// one-of-many switcher: buttons [data-k=i] with aria-pressed, panels [data-k-panel=i] with data-off
function switcher(root, btnSel, panelSel, key) {
  const bs = [...root.querySelectorAll(btnSel)], ps = [...root.querySelectorAll(panelSel)];
  const pick = i => { bs.forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === String(i))); ps.forEach(p => p.toggleAttribute('data-off', p.dataset[key + 'Panel'] !== String(i) && p.dataset[key + 'View'] !== String(i))); };
  bs.forEach(b => b.addEventListener('click', () => pick(b.dataset[key])));
  pick(0);
}
document.querySelectorAll('[data-aud-root]').forEach(r => switcher(r, '[data-aud]', '[data-aud-panel]', 'aud'));
document.querySelectorAll('[data-rp-root]').forEach(r => switcher(r, '[data-rp]', '[data-rp-view]', 'rp'));

// 03 the drop: after the wall fills with 250 squares, 180 go out and 70 stay
const fw = document.querySelector('.fw');
if (fw && motionOn() && innerWidth >= 900 && innerHeight >= 600) {
  onProgress(fw, p => { const c = clamp((p - .27) / .14); fw.style.setProperty('--cut', c.toFixed(3)); fw.classList.toggle('cut', c > .5); }, { smooth: .14 });
}

// 04 stack: layer cards and tags follow the story (4 tags, 3 layer cards; the ad set card holds for Audience and Placement)
const sk = document.querySelector('.sk');
if (sk) {
  const cards = [...sk.querySelectorAll('[data-sk]')], tags = [...sk.querySelectorAll('[data-sk-tag]')];
  const map = [0, 1, 1, 2];
  let cur = -1;
  const set = i => { if (i === cur) return; cur = i; cards.forEach((c, k) => c.classList.toggle('on', k === map[i])); tags.forEach((t, k) => { t.classList.toggle('tag--on', k === i); t.classList.toggle('done', k < i); }); };
  sk.addEventListener('story', e => set(e.detail.static ? 3 : e.detail.i));
  set(0);
}
const scenes = { 'account-stack': './scene-account-stack.js' };
document.querySelectorAll('[data-scene]').forEach(el => { const m = scenes[el.dataset.scene]; if (m) whenNear(el, () => import(m).then(x => x.default(el))); });
