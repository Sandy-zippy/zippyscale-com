// Shared helpers. No dependencies.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = t => 1 - (1 - t) ** 3;            // ease-out cubic
export const easeIO = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
export const lerp = (a, b, t) => a + (b - a) * t;
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const pad = n => String(n).padStart(2, '0');
export const root = new URL('../', import.meta.url);   // site root, works from any page depth
export const href = p => new URL(p, root).href;

// Is the pinned (motion) version on? Set once on <html> by site.js.
export const motionOn = () => document.documentElement.classList.contains('motion');

/* Scroll progress for a tall section with a sticky child.
   p = 0 when the section top hits the viewport top, 1 when its bottom hits the viewport bottom.
   fn(p) is called with a smoothed value (scrub feel), only while it changes. */
const subs = [];
let running = false;
function frame() {
  running = false;
  const vh = innerHeight;
  for (const s of subs) {
    const r = s.el.getBoundingClientRect();
    const span = Math.max(1, r.height - vh);
    s.target = clamp(-r.top / span);
    const d = s.target - s.p;
    if (Math.abs(d) > 0.0004 || s.first) { s.p += s.first ? d : d * s.k; s.first = false; s.fn(s.p, s); running = true; }
    else if (s.p !== s.target) { s.p = s.target; s.fn(s.p, s); }
  }
  if (running) requestAnimationFrame(frame);
}
const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
addEventListener('scroll', kick, { passive: true });
addEventListener('resize', () => { subs.forEach(s => s.onResize && s.onResize()); subs.forEach(s => (s.first = true)); kick(); });
export function onProgress(el, fn, { smooth = 0.16, onResize } = {}) {
  const s = { el, fn, k: smooth, p: 0, target: 0, first: true, onResize };
  subs.push(s); kick(); return s;
}
export const refresh = () => { subs.forEach(s => (s.first = true)); kick(); };

// Reveal once when an element enters (never hides text when JS is off).
export function reveals(scope = document) {
  const els = scope.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(e => io.observe(e));
}

// Run fn once when el is within `margin` of the viewport (lazy start for heavy scenes).
export function whenNear(el, fn, margin = '1200px') {
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: `${margin} 0px` });
  io.observe(el);
}
