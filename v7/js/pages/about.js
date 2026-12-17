// About page. Step tags: 01 strip slides with scroll; 02 lines meet at the dot; 03 map follows the pinned story;
// 05 the four steps come in one after another. All still at rest; reduced motion shows the end state.
import { onProgress, clamp, ease, motionOn } from '../core.js';
const M = motionOn();
const strip = document.querySelector('.ab-strip ul');
if (strip && M) onProgress(strip.closest('section'), p => strip.style.setProperty('--slide', ease(clamp(p * 1.6)).toFixed(4)));
const fun = document.querySelector('.ab-funnel');
if (fun && M) onProgress(fun.closest('section'), p => fun.style.setProperty('--fd', ease(clamp((p - .12) / .3)).toFixed(3)));
document.querySelectorAll('.ab-map').forEach(sec => {
  const st = sec.querySelector('[data-map]');
  sec.addEventListener('story', e => { st.dataset.s = e.detail.static ? 3 : e.detail.i; });
  if (sec._story) st.dataset.s = sec._story.i;
  if (sec._static) st.dataset.s = 3;
});
