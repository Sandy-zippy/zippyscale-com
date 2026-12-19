// Landing pages: page scripts. Shared components start from ../js/site.js; this file only adds what this page needs.
import { clamp, ease, motionOn, reduced } from '../js/core.js';
import { THREE, C, hasWebGL, makeScene, mat, mesh, texture, pin } from '../js/scene3d.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// story.js may start before or after this file: follow its events, and read its state once it has run.
function follow(sec, fn) {
  if (!sec) return;
  sec.addEventListener('story', e => fn(e.detail));
  const kick = () => { if (sec._story) fn(sec._story); else if (sec.classList.contains('is-static')) fn({ p: 1, q: 1, i: 0, f: 1, n: 1, static: true }); else requestAnimationFrame(kick); };
  kick();
}
// progress of an element through the viewport (0 entering at the bottom, 1 leaving at the top)
const through = el => { const r = el.getBoundingClientRect(); return clamp((innerHeight - r.top) / (innerHeight + r.height)); };

/* ---------- 01 hero: the real page scrolls inside the frames, desktop first, then phone ---------- */
(() => {
  const sec = $('.lph'); if (!sec) return;
  const [dv, pv] = $$('.lph-view', sec); const [ds, ps] = $$('.lph-strip', sec);
  const set = (a, b) => {
    ds.style.transform = `translateY(${(-(ds.offsetHeight - dv.offsetHeight) * ease(a)).toFixed(1)}px)`;
    ps.style.transform = `translateY(${(-(ps.offsetHeight - pv.offsetHeight) * ease(b)).toFixed(1)}px)`;
  };
  let pinned = false;
  follow(sec, d => { if (d.static) return; pinned = true; const x = d.q * 2; set(clamp(x), clamp(x - 1)); });
  const onScroll = () => { if (pinned || !motionOn()) return; const t = clamp((through(sec) - .1) / .6); set(t, t); };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
})();

/* ---------- 02 wall: drifts with the scroll, nothing moves at rest ---------- */
(() => {
  const w = $('[data-lpw]'); if (!w || !motionOn()) return;
  const plane = $('.lpw-plane', w);
  const f = () => plane.style.setProperty('--dy', `${((.5 - through(w)) * 160).toFixed(1)}px`);
  addEventListener('scroll', f, { passive: true }); f();
})();

/* ---------- 03 where the visitor leaves: a 3D phone with the usual page, four numbered callouts, then the fixed page ---------- */
function drawUsual(cv, load) {
  const W = cv.width, H = cv.height, g = cv.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
  // top: progress bar that never finishes
  g.fillStyle = '#e4e6e3'; g.fillRect(0, 0, W, 10); g.fillStyle = C.electric; g.fillRect(0, 0, W * (.08 + .3 * load), 10);
  // nav: a logo and a menu of links that lead away
  g.fillStyle = '#c8ccc7'; g.beginPath(); g.arc(58, 66, 26, 0, 7); g.fill();
  g.fillStyle = '#d9dcd8'; for (let k = 0; k < 4; k++) g.fillRect(118 + k * 118, 58, 92, 14);
  g.fillStyle = '#9aa09a'; for (let k = 0; k < 3; k++) g.fillRect(W - 76, 50 + k * 12, 40, 5);
  // hero: a stock photo and a line that could be anyone's
  const hg = g.createLinearGradient(0, 120, 0, 560); hg.addColorStop(0, '#b9c3c4'); hg.addColorStop(1, '#8f9b9d');
  g.fillStyle = hg; g.fillRect(0, 120, W, 440);
  g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.arc(W * .72, 260, 120, 0, 7); g.fill(); g.beginPath(); g.ellipse(W * .72, 520, 190, 120, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#ffffff'; g.font = '600 64px "Instrument Sans", system-ui, sans-serif'; g.textBaseline = 'top';
  ['Quality care', 'you can trust'].forEach((t, i) => g.fillText(t, 48, 300 + i * 70));
  g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(48, 460, 420, 14); g.fillRect(48, 486, 330, 14);
  // where proof should be: an empty box
  g.setLineDash([12, 10]); g.strokeStyle = '#b5bab4'; g.lineWidth = 3; g.strokeRect(36, 600, W - 72, 150); g.setLineDash([]);
  // the long form: every question up front
  g.fillStyle = '#c3c7c2'; g.fillRect(36, 790, 300, 22);
  for (let k = 0; k < 8; k++) { const y = 838 + k * 62; g.fillStyle = '#d6d9d5'; g.fillRect(36, y, 120 + (k * 37) % 90, 10); g.strokeStyle = '#c9cdc8'; g.lineWidth = 3; g.strokeRect(36, y + 18, W - 72, 34); }
  g.fillStyle = '#c9cdc8'; g.fillRect(36, 1342, W - 72, 56);
  // slow on a phone: the rest has not loaded
  const sk = '#eceeeb'; g.fillStyle = sk;
  for (let k = 0; k < 3; k++) g.fillRect(36 + k * 232, 1428, 204, 150 * (1 - load * .2));
  g.save(); g.translate(W / 2, 1500); g.rotate(load * 9); g.strokeStyle = '#7d847d'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 34, 0, 4.4); g.stroke(); g.restore();
}

async function phoneRisks(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  await document.fonts.ready;
  const S = makeScene(host, { fov: 26 }); const { scene, camera } = S;
  const W = 3.2, H = 6.7, D = .34, SW = 2.94, SH = 6.36;
  // body: rounded slab
  const shape = new THREE.Shape(); const r = .42, x0 = -W / 2, y0 = -H / 2;
  shape.moveTo(x0 + r, y0); shape.lineTo(x0 + W - r, y0); shape.quadraticCurveTo(x0 + W, y0, x0 + W, y0 + r); shape.lineTo(x0 + W, y0 + H - r); shape.quadraticCurveTo(x0 + W, y0 + H, x0 + W - r, y0 + H);
  shape.lineTo(x0 + r, y0 + H); shape.quadraticCurveTo(x0, y0 + H, x0, y0 + H - r); shape.lineTo(x0, y0 + r); shape.quadraticCurveTo(x0, y0, x0 + r, y0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 3, curveSegments: 10 }); geo.translate(0, 0, -D / 2);
  const phone = new THREE.Group(); scene.add(phone);
  phone.add(mesh(geo, mat(C.jet, { roughness: .35, metalness: .2 })));
  const cv = document.createElement('canvas'); cv.width = 740; cv.height = 1600; drawUsual(cv, 0);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const badM = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
  const bad = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), badM); bad.position.z = D / 2 + .056; phone.add(bad);
  const ft = await texture(new URL(host.dataset.fixed, location.href).href);
  const fixM = new THREE.MeshBasicMaterial({ map: ft, transparent: true, opacity: 0, toneMapped: false });
  const fix = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), fixM); fix.position.z = D / 2 + .06; phone.add(fix);
  phone.add(mesh(new THREE.BoxGeometry(.9, .16, .02).translate(0, SH / 2 - .14, D / 2 + .065), mat(C.jet)));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .16 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -H / 2 - .9; floor.receiveShadow = true; scene.add(floor);
  phone.rotation.set(.06, -.36, .02);
  // callouts pinned to the screen, step tags matching the cards
  const tags = $$('.lpx-step .tag', sec).slice(0, 4).map(t => t.innerHTML);
  const spots = [1.9, .55, -.85, -2.62];
  const pins = spots.map((y, k) => { const el = document.createElement('span'); el.className = 'ph-pin'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = tags[k] || ''; const p = pin(host, el, new THREE.Vector3(1.5, y, D / 2)); return p; });
  const world = new THREE.Vector3();
  const focus = [1.9, .55, -.85, -2.62, 0];
  const isPhone = () => S.w < 768;
  let last = { q: 0, i: 0, f: 0, n: 5 };
  function frame(d) {
    last = d;
    const n = 5, x = d.static ? 0 : Math.min(d.q * n, n - .0001), i = Math.floor(x), f = x - i;
    const k = ease(clamp((f - .55) / .45));
    const fy = d.static ? 0 : focus[i] + (focus[Math.min(n - 1, i + 1)] - focus[i]) * (i < n - 1 ? k : 0);
    const zoom = d.static ? 21 : (i < 4 ? 17 : 21) + (i === 3 ? (1 - k) * 0 : 0) + (i === 3 ? k * 6.5 : 0);
    const ph = isPhone();
    phone.rotation.y = -.36 + (i === 4 ? ease(clamp(f / .6)) * .3 : 0);
    const cy = ph ? 0 : fy, cz = ph ? 31 + (i === 4 ? 0 : 0) : zoom;
    camera.position.set(ph ? 0 : 1.2, cy * .9 + .3, cz);
    camera.lookAt(0, cy, 0);
    camera.setViewOffset(S.w, S.h, ph ? 0 : -S.w * .2, ph ? S.h * .1 : 0, S.w, S.h);
    camera.updateProjectionMatrix();
    // the page loads a little, then stalls (step 04)
    const load = i === 3 ? f : i > 3 ? 1 : 0; drawUsual(cv, load); tex.needsUpdate = true;
    const fin = d.static ? 0 : (i === 4 ? ease(clamp(f / .5)) : 0);
    fixM.opacity = fin; badM.opacity = 1 - fin;
    phone.updateMatrixWorld();
    pins.forEach((p, k) => {
      p.point.set(ph ? .15 : 1.5, spots[k], D / 2).applyMatrix4(phone.matrixWorld);
      p.place(S, ph ? 0 : 10, -14);
      p.el.classList.toggle('on', !d.static && k === i);
      p.el.classList.toggle('off', !d.static && k !== i);
      p.el.style.opacity = d.static ? 1 : (1 - fin) * (k === i ? 1 : .35);
    });
    S.render();
  }
  follow(sec, frame);
  addEventListener('resize', () => frame(last));
}
$$('[data-scene="phone-risks"]').forEach(h => phoneRisks(h));

/* ---------- 06 sketch to phone: wireframe, then the desktop page wipes in, then the phone ---------- */
(() => {
  const sec = $('.sk'); if (!sec) return;
  follow(sec, d => {
    if (d.static) return;
    const x = d.q * 3;
    sec.style.setProperty('--d', ease(clamp((x - .7) / .5)).toFixed(3));
    sec.style.setProperty('--ph', ease(clamp((x - 1.7) / .5)).toFixed(3));
    sec.style.setProperty('--cap', clamp((x - 2.3) / .3).toFixed(3));
  });
})();

/* ---------- 04 quiz: three taps, one fix ---------- */
(() => {
  const qz = $('[data-quiz]'); if (!qz) return;
  const steps = $$('.qz-step', qz), trail = $('.qz-trail', qz), res = $$('.qz-r', qz), cta = $('.qz-cta', qz), mail = $('[data-qz-mail]', qz);
  const ans = {};
  const result = () => ans.ask === 'none' ? 'none' : ans.traffic === 'google' ? 'google' : ans.traffic === 'facebook' ? 'facebook' : 'none';
  const show = k => {
    steps.forEach((s, j) => s.classList.toggle('on', j === k));
    const done = k >= steps.length;
    const r = done ? result() : null;
    res.forEach(p => { p.hidden = p.dataset.r !== r; });
    cta.hidden = !done;
    if (done) {
      const picked = steps.map(s => { const b = s.querySelector('[aria-pressed=true]'); return b ? b.textContent.trim() : ''; }).filter(Boolean).join(', ');
      const text = res.find(p => p.dataset.r === r).textContent.trim();
      mail.href = `mailto:sandy@zippyscale.com?subject=${encodeURIComponent('My page: ' + picked)}&body=${encodeURIComponent(text + '\n\nMy page link: ')}`;
    }
    trail.innerHTML = '';
    steps.forEach((s, j) => { const b = s.querySelector('[aria-pressed=true]'); if (!b || j >= k && !done) return; const t = document.createElement('button'); t.type = 'button'; t.innerHTML = `<b>0${j + 1}</b>${b.textContent.trim()}`; t.setAttribute('aria-label', `Change answer ${j + 1}: ${b.textContent.trim()}`); t.addEventListener('click', () => show(j)); trail.appendChild(t); });
  };
  steps.forEach((s, k) => $$('.chip', s).forEach(c => c.addEventListener('click', () => {
    $$('.chip', s).forEach(o => o.setAttribute('aria-pressed', o === c)); ans[s.dataset.q] = c.dataset.v;
    setTimeout(() => show(k + 1), reduced ? 0 : 220);
  })));
  show(0);
})();

/* ---------- 07 tabs ---------- */
$$('[data-tabs]').forEach(tb => {
  const tabs = $$('[role=tab]', tb), panels = $$('[role=tabpanel]', tb);
  const pick = (t, focus) => { tabs.forEach(o => { const on = o === t; o.setAttribute('aria-selected', on); o.setAttribute('aria-pressed', on); o.tabIndex = on ? 0 : -1; }); panels.forEach(p => { p.hidden = p.id !== t.getAttribute('aria-controls'); }); if (focus) t.focus(); };
  tabs.forEach((t, k) => { t.addEventListener('click', () => pick(t)); t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick(tabs[(k + d + tabs.length) % tabs.length], true); } }); });
});
