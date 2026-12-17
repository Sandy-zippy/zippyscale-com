// Helpers for the Google ads and Facebook ads pages (page scripts only; the shared system stays untouched).
import { THREE } from '../scene3d.js';
import { onProgress, motionOn } from '../core.js';

// Canvas text texture: lines of text on a coloured card. o: {w,h,bg,fg,size,font,pad,strike,lh,align,radius,border}
export function textTex(lines, o = {}) {
  const { w = 1024, h = 256, bg = '#F0EEE9', fg = '#0A0A0A', size = 64, font = '600', fam = '"Instrument Sans", system-ui, sans-serif', pad = 48, strike = false, lh = 1.25, border = '#0A0A0A', bw = 6, radius = 36, mono = false, valign = 'middle', bars = 0 } = o;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = bg; rr(x, bw / 2, bw / 2, w - bw, h - bw, radius); x.fill();
  if (bw) { x.lineWidth = bw; x.strokeStyle = border; rr(x, bw / 2, bw / 2, w - bw, h - bw, radius); x.stroke(); }
  x.fillStyle = fg; x.textBaseline = 'middle';
  x.font = `${mono ? '500' : font} ${size}px ${mono ? '"IBM Plex Mono", ui-monospace, monospace' : fam}`;
  const L = [].concat(lines); const tot = L.length * size * lh;
  let y = valign === 'top' ? pad + size * lh / 2 : (h - tot) / 2 + size * lh / 2;
  L.forEach(t => {
    let s = size; x.font = `${mono ? '500' : font} ${s}px ${mono ? '"IBM Plex Mono", ui-monospace, monospace' : fam}`;
    while (x.measureText(t).width > w - pad * 2 && s > 18) { s -= 2; x.font = `${mono ? '500' : font} ${s}px ${mono ? '"IBM Plex Mono", ui-monospace, monospace' : fam}`; }
    x.fillText(t, pad, y);
    if (strike) { const tw = x.measureText(t).width; x.fillStyle = strike; x.fillRect(pad - 6, y - 3, tw + 12, 6); x.fillStyle = fg; }
    y += size * lh;
  });
  for (let i = 0; i < bars; i++) { x.fillStyle = 'rgba(10,10,10,.14)'; rr(x, pad, y - size * .2 + i * 34, (w - pad * 2) * (i % 2 ? .6 : .9), 16, 8); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
export const fontsReady = () => Promise.all([document.fonts.load('600 40px "Instrument Sans"'), document.fonts.load('500 40px "IBM Plex Mono"')]).catch(() => {});

// A flat plane carrying a texture, standing (or lying) in the scene.
export function card(tex, w, h, { basic = true, opacity = 1 } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity }) : new THREE.MeshStandardMaterial({ map: tex, transparent: true }));
  return m;
}

// Tabs: [data-tabs] > [role=tablist] > [role=tab][aria-controls] ; panels carry data-off when hidden.
export function tabs(root) {
  const ts = [...root.querySelectorAll('[role=tab]')];
  const pick = t => ts.forEach(o => { const on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; const p = document.getElementById(o.getAttribute('aria-controls')); p.toggleAttribute('data-off', !on); p.hidden = false; });
  ts.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => { const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (k) { const n = ts[(i + k + ts.length) % ts.length]; n.focus(); pick(n); } });
  });
  pick(ts.find(t => t.getAttribute('aria-selected') === 'true') || ts[0]);
}

// Scroll-linked value for a non-pinned element (0 when its top meets the viewport bottom, 1 when its bottom leaves the top).
export function through(el, fn) {
  if (!motionOn()) return fn(0);
  const spacer = { getBoundingClientRect: () => { const r = el.getBoundingClientRect(); return { top: r.top - innerHeight, height: r.height + innerHeight }; } };
  onProgress(spacer, fn, { smooth: .12 });
}
