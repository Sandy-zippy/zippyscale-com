// Scroll-pinned type list (borrowed from the clinic builder home "Every kind of clinic. One builder.").
// The list is the navigation: as you scroll, the active name centres and its still + details swap in.
// <section data-typelist style="--n:8"> .ti-stick > ol.ti-list > li.ti-row[data-cap] > (a + .ti-m + .ti-d) ; empty .ti-band and .ti-dets ; [data-ix-i] [data-ix-cap]
import { onProgress, clamp, motionOn, pad } from '../core.js';
export default function typelist(sec) {
  const rows = [...sec.querySelectorAll('.ti-row')], n = rows.length;
  if (!motionOn() || innerWidth < 1024 || innerHeight < 640) { sec.classList.add('is-static'); return; }
  sec.classList.add('is-pinned');
  const list = sec.querySelector('.ti-list'), stick = sec.querySelector('.ti-stick');
  // each row carries its own still and details (static layout); pinned, they move into the shared band and detail slot
  const band = sec.querySelector('.ti-band'), dets = sec.querySelector('.ti-dets');
  rows.forEach(r => { const m = r.querySelector('.ti-m'), d = r.querySelector('.ti-d'); if (m && band) band.appendChild(m); if (d && dets) dets.appendChild(d); });
  const media = [...sec.querySelectorAll('.ti-m')], det = [...sec.querySelectorAll('.ti-d')];
  const ix = sec.querySelector('[data-ix-i]'), cap = sec.querySelector('[data-ix-cap]');
  let cur = -1, centres = [];
  const measure = () => { centres = rows.map(r => r.offsetTop + r.offsetHeight / 2); };
  measure(); addEventListener('resize', measure);
  document.fonts && document.fonts.ready.then(measure);
  onProgress(sec, p => {
    const yr = clamp(p / .94) * (n - 1), yb = Math.floor(yr), fr = clamp((yr - yb - .3) / .4);
    const y = Math.min(n - 1, yb + fr * fr * (3 - 2 * fr)); // dwell on each name, then glide to the next
    const i0 = Math.floor(y), f = y - i0, i1 = Math.min(n - 1, i0 + 1);
    const c = centres[i0] + (centres[i1] - centres[i0]) * f;
    list.style.transform = `translate3d(0, ${(stick.clientHeight * .5 - c).toFixed(1)}px, 0)`;
    rows.forEach((r, k) => r.style.setProperty('--a', Math.max(0, 1 - Math.abs(y - k) * 1.4).toFixed(3)));
    media.forEach((m, k) => { const o = clamp(1 - Math.abs(y - k) * 1.6); m.style.setProperty('--o', o.toFixed(3)); m.style.zIndex = Math.round(o * 100); m.style.visibility = o > 0 ? 'visible' : 'hidden'; });
    const k = Math.round(y);
    if (k !== cur) { cur = k; det.forEach((d, j) => d.classList.toggle('on', j === k)); rows.forEach((r, j) => r.classList.toggle('on', j === k)); if (ix) ix.textContent = pad(k + 1); if (cap) cap.textContent = rows[k].dataset.cap || ''; }
  }, { smooth: .14 });
}
