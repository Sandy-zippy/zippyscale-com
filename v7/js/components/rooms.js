// Work slides that open out of a scatter of thumbnails (borrowed from the clinic builder home "Clinics we built.").
// Title splits apart, thumbs fly off, the first slide grows from the window to full screen, the rest wipe up one by one.
// <section data-rooms style="--n:4"> .rm-stick > h2.rm-title>span*2 ; .rm-scatter > .rm-th* + .rm-win ; ol.rm-list > li.rm-slide ; .rm-top [data-rm-i] .rm-bar>b*n
import { onProgress, clamp, ease, motionOn, pad } from '../core.js';
export default function rooms(sec) {
  const slides = [...sec.querySelectorAll('.rm-slide')], n = slides.length;
  if (!motionOn() || innerWidth < 900 || innerHeight < 600) { sec.classList.add('is-static'); return; }
  sec.classList.add('is-pinned');
  const stick = sec.querySelector('.rm-stick'), win = sec.querySelector('.rm-win');
  const thumbs = [...sec.querySelectorAll('.rm-th')], halves = [...sec.querySelectorAll('.rm-title span')];
  const bars = [...sec.querySelectorAll('.rm-bar b')], ix = sec.querySelector('[data-rm-i]'), top = sec.querySelector('.rm-top');
  const intro = 1.2, total = intro + n - .4;
  let up = -1;
  onProgress(sec, p => {
    const v = p * total, a = ease(clamp(v / intro));
    const S = stick.getBoundingClientRect(), Wn = win.getBoundingClientRect();
    const t = (Wn.top - S.top) * (1 - a), l = (Wn.left - S.left) * (1 - a), r = (S.right - Wn.right) * (1 - a), b = (S.bottom - Wn.bottom) * (1 - a);
    slides[0].style.clipPath = a < 1 ? `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round ${(14 * (1 - a)).toFixed(1)}px)` : '';
    slides[0].style.setProperty('--cap', clamp(v / intro * 2 - 1).toFixed(3));
    slides[0].style.opacity = clamp((a - .3) / .3).toFixed(3); // the window opens once the title halves have moved off
    thumbs.forEach(th => { const dx = th.offsetLeft + th.offsetWidth / 2 - S.width / 2, dy = th.offsetTop + th.offsetHeight / 2 - S.height / 2; th.style.transform = `translate(${(dx * a * .9).toFixed(1)}px, ${(dy * a * .9).toFixed(1)}px) scale(${(1 + a * .6).toFixed(3)})`; th.style.opacity = (1 - a).toFixed(3); });
    halves.forEach((h, k) => { h.style.transform = `translateX(${((k ? 1 : -1) * a * 45).toFixed(2)}vw)`; h.style.opacity = (1 - a).toFixed(3); });
    top.style.setProperty('--ui', a.toFixed(3)); sec.style.setProperty('--ui', a.toFixed(3));
    const H = Math.max(0, v - intro), w = Math.min(n - 1, Math.floor(H)), f = H - w, wipe = w < n - 1 ? clamp((f - .55) / .45) : 0;
    const now = wipe >= .5 ? w + 1 : w;
    if (now !== up) { slides.forEach((s, k) => s.classList.toggle('up', k === now)); up = now; if (ix) ix.textContent = pad(now + 1); }
    slides.forEach((s, k) => {
      const entering = k === w + 1 && wipe > 0;
      if (entering) { s.style.zIndex = 3; s.style.clipPath = `inset(${((1 - ease(wipe)) * 100).toFixed(2)}% 0 0 0)`; }
      else if (k !== 0 || a >= 1) { s.style.zIndex = k === w ? 2 : ''; if (k !== w || !wipe) s.style.clipPath = ''; }
      s.classList.toggle('on', k === w || entering);
      s.style.setProperty('--z', (1.08 - .08 * clamp((H - k + (k ? .2 : 1)) / 1.2)).toFixed(4));
    });
    bars.forEach((bb, k) => bb.style.setProperty('--f', clamp(H - k + (k === n - 1 ? .4 : 0)).toFixed(3)));
  }, { smooth: .14 });
}
