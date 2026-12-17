// Pinned scroll story with step tags.
// <section data-story data-lead="0.1" data-minw="768" style="--n:3"> ... <div class="story-stick"> ... [data-step] x n ... [data-story-i]
// Adds .is-pinned (sticky stage, steps crossfade) or .is-static (steps stacked) to the section.
// Every frame it dispatches `story` with {p, q, i, f, n} so a 3D scene or anything else can follow along.
import { onProgress, clamp, motionOn, pad } from '../core.js';
export default function story(sec) {
  const steps = [...sec.querySelectorAll('[data-step]')];
  const tags = [...sec.querySelectorAll('[data-step-tag]')];
  const counter = sec.querySelector('[data-story-i]');
  const n = steps.length || tags.length || 1;
  const minw = +(sec.dataset.minw || 0);
  if (!motionOn() || innerWidth < minw) { sec.classList.add('is-static'); sec._static = true; sec.dispatchEvent(new CustomEvent('story', { detail: { p: 1, q: 1, i: n - 1, f: 1, n, static: true } })); return; }
  sec.classList.add('is-pinned');
  const lead = +(sec.dataset.lead || 0), tail = +(sec.dataset.tail || 0);
  let cur = -1;
  onProgress(sec, p => {
    const q = clamp((p - lead) / Math.max(.0001, 1 - lead - tail));
    const x = Math.min(q * n, n - .0001), i = Math.floor(x);
    sec.style.setProperty('--p', p.toFixed(4)); sec.style.setProperty('--q', q.toFixed(4));
    if (i !== cur) {
      steps.forEach((s, k) => s.classList.toggle('on', k === i));
      tags.forEach((t, k) => { t.classList.toggle('tag--on', k === i); t.classList.toggle('done', k < i); });
      if (counter) counter.textContent = pad(i + 1);
      cur = i;
    }
    tags.forEach((t, k) => t.style.setProperty('--f', clamp(x - k).toFixed(3)));
    const d = { p, q, i, f: x - i, n }; sec._story = d;
    sec.dispatchEvent(new CustomEvent('story', { detail: d }));
  });
}
