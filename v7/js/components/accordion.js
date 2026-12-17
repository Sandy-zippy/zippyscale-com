// Accordion, optionally with stills: <div data-accordion> with .acc-item > button.acc-q[data-still="i"] + .acc-a
// and an optional .acc-still holding <img> per item. data-single = only one open at a time.
export default function accordion(root) {
  const items = [...root.querySelectorAll('.acc-q')];
  const stills = [...root.querySelectorAll('.acc-still img')];
  const single = root.hasAttribute('data-single');
  const show = q => { const i = +(q.dataset.still ?? -1); if (i >= 0) stills.forEach((s, k) => s.classList.toggle('on', k === i)); };
  items.forEach((q, i) => {
    const a = q.nextElementSibling; if (!a.id) a.id = `acc-${Math.random().toString(36).slice(2, 8)}`;
    q.setAttribute('aria-controls', a.id);
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') !== 'true';
      if (single) items.forEach(o => o !== q && o.setAttribute('aria-expanded', 'false'));
      q.setAttribute('aria-expanded', open); if (open) show(q);
    });
  });
  const first = items.find(q => q.getAttribute('aria-expanded') === 'true'); if (first) show(first);
}
