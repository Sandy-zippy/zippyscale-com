// Floating card tunnel (borrowed from the clinic builder home "Find a clinic like yours").
// Cards fly from deep space toward the reader as the section scrolls; chips filter the cards.
// <section data-tunnel> .tn-stick > .tn-stage > a.tn-card[data-ind] ; .tn-title with .chip[data-ind] and [data-tn-result]
import { onProgress, clamp, motionOn } from '../core.js';
export default function tunnel(sec) {
  const all = [...sec.querySelectorAll('.tn-card')];
  const title = sec.querySelector('.tn-title');
  const chips = [...sec.querySelectorAll('.chip[data-ind]')];
  const results = [...sec.querySelectorAll('[data-tn-result]')];
  let cards = all, P = 0;
  const pick = ind => {
    chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.ind === ind));
    results.forEach(r => (r.hidden = r.dataset.tnResult !== ind));
    sec.classList.toggle('has-pick', !!ind);
    all.forEach(c => c.classList.toggle('dim', !!ind && c.dataset.ind !== ind));
    cards = ind ? [...all.filter(c => c.dataset.ind === ind), ...all.filter(c => c.dataset.ind !== ind)] : all;
    if (motionOn()) render(P);
  };
  chips.forEach(c => c.addEventListener('click', () => pick(c.getAttribute('aria-pressed') === 'true' ? '' : c.dataset.ind)));
  if (!motionOn() || innerWidth < 900) { sec.classList.add('is-static'); return; }
  sec.classList.add('is-pinned');
  const geo = all.map((c, k) => { const a = k * 137.5 * Math.PI / 180; return { c: Math.cos(a), s: Math.sin(a), rx: .3 + k % 3 * .07, ry: .27 + k % 2 * .08 }; });
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('pointermove', e => { mouse.tx = (e.clientX / innerWidth - .5) * 2; mouse.ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  function render(p) {
    P = p; const W = innerWidth, H = innerHeight, phone = W < 768;
    mouse.x += (mouse.tx - mouse.x) * .12; mouse.y += (mouse.ty - mouse.y) * .12;
    const far = phone ? -1200 : -1700, near = phone ? 380 : 520, par = phone ? 0 : 36;
    const step = .82 / Math.max(cards.length - 1, 1);
    cards.forEach((card, k) => {
      const g = geo[all.indexOf(card)];
      const start = -.5 + k * step, t = clamp((p - start) / .6);
      const z = far + (near - far) * t;
      const o = t <= 0 || t >= 1 ? 0 : t < .1 ? t / .1 : t > .9 ? (1 - t) / .1 : 1;
      let x = g.c * W * g.rx * (phone ? .75 : 1) - mouse.x * par, y = g.s * H * g.ry - mouse.y * par;
      if (phone) { y = Math.sign(g.s || 1) * Math.max(Math.abs(y), H * .3); x = clamp(x, -W * .3, W * .3); }
      card.style.opacity = (o * (card.classList.contains('dim') ? .18 : 1)).toFixed(3);
      card.style.visibility = o > .01 ? '' : 'hidden';
      card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px)`;
      card.tabIndex = o > .5 ? 0 : -1;
    });
    const a = Math.min(p / .3, 1);
    title.style.transform = `scale(${(.9 + .1 * a).toFixed(4)})`;
  }
  onProgress(sec, render, { smooth: .14 });
  const tick = () => { if (Math.abs(mouse.tx - mouse.x) > .002 || Math.abs(mouse.ty - mouse.y) > .002) { const r = sec.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) render(P); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
