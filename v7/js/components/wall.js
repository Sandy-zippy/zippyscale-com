// Proof wall (borrowed from the clinic builder home "100+ clinics" wall).
// The wall fills the screen, falls back, one huge number lands, the facts come in, then the real source slides up.
// Two kinds of wall: image tiles (ul.wl-tiles > li > img) or counted cells (data-count="912" on the section and an
// empty .wl-cells: one cell per unit, so the wall IS the number).
// <section data-wall [data-count]> .wl-stick > (.wl-tiles | .wl-cells) ; .wl-copy > .wl-big + .wl-right > .wl-text + .wl-end
import { onProgress, clamp, ease, motionOn } from '../core.js';
export default function wall(sec) {
  const cellsEl = sec.querySelector('.wl-cells'), n = +(sec.dataset.count || 0);
  if (cellsEl && n) {
    const f = document.createDocumentFragment();
    for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.style.setProperty('--k', ((i * 7919 % n) / n).toFixed(4)); f.appendChild(c); }
    cellsEl.appendChild(f);
    const fit = () => { const W = cellsEl.clientWidth || innerWidth, H = cellsEl.clientHeight || innerHeight; cellsEl.style.setProperty('--cols', Math.max(12, Math.round(Math.sqrt(n * W / H)))); };
    fit(); addEventListener('resize', fit);
  }
  if (!motionOn() || innerWidth < 900 || innerHeight < 600) { sec.classList.add('is-static'); sec.style.setProperty('--fill', 1); return; }
  sec.classList.add('is-pinned');
  if (cellsEl) cellsEl.dispatchEvent(new Event('resize'));
  const stick = sec.querySelector('.wl-stick'), tiles = [...sec.querySelectorAll('.wl-tiles li')];
  const cols = +(sec.dataset.cols || 7), rows = Math.ceil(tiles.length / cols), gap = 6;
  const text = sec.querySelector('.wl-text'), end = sec.querySelector('.wl-end');
  onProgress(sec, p => {
    const back = clamp((p - .3) / .18);
    if (tiles.length) {
      const W = stick.clientWidth, H = stick.clientHeight, cw = (W - gap * (cols + 1)) / cols, ch = (H - gap * (rows + 1)) / rows;
      sec.style.setProperty('--cw', cw.toFixed(1) + 'px'); sec.style.setProperty('--ch', ch.toFixed(1) + 'px');
      tiles.forEach((t, k) => {
        const r = Math.floor(k / cols), inRow = r === rows - 1 ? tiles.length - r * cols : cols;
        const x = gap + (cols - inRow) * (cw + gap) / 2 + (k % cols) * (cw + gap), y = gap + r * (ch + gap);
        const z = ease(clamp(p / .3 * 1.5 - k / tiles.length * .5));
        t.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + (1 - z) * 48).toFixed(1)}px, 0)`;
        t.style.opacity = (z * (1 - .88 * back)).toFixed(3);
      });
    }
    sec.style.setProperty('--fill', clamp(p / .28).toFixed(4));
    sec.style.setProperty('--back', back.toFixed(3));
    const big = ease(clamp((p - .3) / .2)), txt = ease(clamp((p - .46) / .14)), fin = ease(clamp((p - .72) / .16));
    sec.style.setProperty('--bo', big.toFixed(3));
    sec.style.setProperty('--to', (txt * (1 - fin)).toFixed(3));
    sec.style.setProperty('--eo', fin.toFixed(3));
    text.style.visibility = txt * (1 - fin) > .02 ? 'visible' : 'hidden';
    end.style.visibility = fin > .02 ? 'visible' : 'hidden';
  }, { smooth: .14 });
}
