// Screen-by-screen walk (borrowed from the clinic builder home "Picture your clinic, room by room.").
// Each stop opens out of an arch and takes the full screen; its label rises in.
// <section data-walk style="--n:5"> .wk-stick > ol.wk-rooms > li.wk-room
import { onProgress, clamp, ease, motionOn } from '../core.js';
export default function walk(sec) {
  const rooms = [...sec.querySelectorAll('.wk-room')], n = rooms.length;
  if (!motionOn() || innerWidth < 900 || innerHeight < 600) { sec.classList.add('is-static'); return; }
  sec.classList.add('is-pinned');
  onProgress(sec, p => {
    const d = p * (n - .6);
    rooms.forEach((r, k) => {
      const h = k ? ease(clamp((d - k + .6) / .6)) : 1;
      r.style.setProperty('--t', `${((1 - h) * 26).toFixed(2)}%`);
      r.style.setProperty('--x', `${((1 - h) * 38).toFixed(2)}%`);
      r.style.setProperty('--rr', `${((1 - h) * 320).toFixed(0)}px`);
      r.style.setProperty('--v', h > .001 ? 'visible' : 'hidden');
      r.style.setProperty('--z', (h < 1 ? 1.12 - .12 * h : 1).toFixed(4));
      r.style.setProperty('--c', (k ? clamp((d - k + .1) / .3) : 1).toFixed(3));
    });
  }, { smooth: .14 });
}
