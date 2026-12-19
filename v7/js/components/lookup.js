// Click a number, see the source (borrowed from the research store "Type the lot. See the lab report.").
// <div data-lookup> button.lk-tile[data-src="0"][data-box="x,y,w,h" in %] ; .lk-view > figure.lk-src (one per source image) ; .lk-box ; [data-lk-label]
export default function lookup(root) {
  const tiles = [...root.querySelectorAll('.lk-tile')], srcs = [...root.querySelectorAll('.lk-src')];
  const label = root.querySelector('[data-lk-label]');
  const pick = t => {
    tiles.forEach(x => x.setAttribute('aria-pressed', x === t));
    const s = +t.dataset.src; srcs.forEach((f, k) => f.classList.toggle('on', k === s));
    const box = srcs[s].querySelector('.lk-box'), [x, y, w, h] = t.dataset.box.split(',');
    Object.assign(box.style, { left: x + '%', top: y + '%', width: w + '%', height: h + '%' });
    box.classList.remove('ping'); void box.offsetWidth; box.classList.add('ping');
    if (label) label.textContent = t.dataset.label;
  };
  tiles.forEach(t => t.addEventListener('click', () => pick(t)));
  pick(tiles[0]);
}
