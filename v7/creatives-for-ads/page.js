// Creatives for ads: page scripts. Shared components start from ../js/site.js; this file only adds what this page needs.
import { clamp, ease, motionOn } from '../js/core.js';
import { THREE, C, hasWebGL, makeScene, mat, mesh, texture, pin } from '../js/scene3d.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// story.js may start before or after this file: follow its events, and read its state once it has run.
function follow(sec, fn) {
  if (!sec) return;
  sec.addEventListener('story', e => fn(e.detail));
  const kick = () => { if (sec._story) fn(sec._story); else if (sec.classList.contains('is-static')) fn({ p: 1, q: 1, i: 0, f: 1, n: 1, static: true }); else if (!sec.classList.contains('is-pinned')) requestAnimationFrame(kick); };
  kick();
}

/* ---------- 01 hero: the optometrist ad leaves the hero and drops into its tile in the wall (one image, moved) ---------- */
(() => {
  const img = $('.crh .fly'), from = $('[data-fly-from]'), to = $('[data-fly-to]');
  if (!img || !from || !to) return;
  let on = false, dx = 0, dy = 0, s = 1, end = 1;
  const measure = () => {
    img.style.transform = '';
    on = motionOn() && innerWidth >= 960;
    if (!on) { to.classList.remove('is-filled'); return; }
    const fr = from.getBoundingClientRect(), tr = to.getBoundingClientRect();
    dx = tr.left - fr.left; dy = tr.top - fr.top; s = tr.width / fr.width;
    end = Math.max(1, tr.top + scrollY - innerHeight * .28);
    update();
  };
  const update = () => {
    if (!on) return;
    const t = ease(clamp(scrollY / end));
    img.style.transform = `translate(${(dx * t).toFixed(1)}px, ${(dy * t).toFixed(1)}px) scale(${(1 + (s - 1) * t).toFixed(4)})`;
    to.classList.toggle('is-filled', t > .2);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  document.fonts.ready.then(measure);
  measure();
})();

/* ---------- 03 through the lens: a lens slides over the usual ad, then opens to the whole concept ---------- */
(() => {
  const sec = $('.ln'); if (!sec) return;
  const st = $('.ln-stage', sec);
  follow(sec, d => {
    if (d.static) return;
    const x = d.q * 2;
    if (x < 1) {
      const a = ease(clamp(x / .9));
      st.style.setProperty('--x', `${(26 + 46 * a).toFixed(2)}%`);
      st.style.setProperty('--y', `${(34 + 18 * Math.sin(a * Math.PI)).toFixed(2)}%`);
      st.style.setProperty('--r', '22%');
      st.style.setProperty('--ro', '1');
    } else {
      const k = ease(clamp((x - 1) / .7));
      st.style.setProperty('--x', `${(72 - 22 * k).toFixed(2)}%`);
      st.style.setProperty('--y', `${(34 + 16 * k).toFixed(2)}%`);
      st.style.setProperty('--r', `${(22 + 52 * k).toFixed(2)}%`);
      st.style.setProperty('--ro', (1 - k).toFixed(3));
    }
  });
})();

/* ---------- 04 motion, frame by frame: a 3D film strip, the camera moves to each frame in turn ---------- */
async function filmStrip(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const urls = host.dataset.frames.split(',');
  const S = makeScene(host, { fov: 28, shadows: false }); const { scene, camera } = S;
  const FW = 3.2, FH = 4, GAP = .62, STEP = FW + GAP, N = urls.length;
  const strip = new THREE.Group(); scene.add(strip);
  const len = N * STEP + 1.6, BH = FH + 1.5;
  strip.add(mesh(new THREE.BoxGeometry(len, BH, .08), mat('#1d1f1f', { roughness: .6 })));
  // sprocket holes along both edges
  const holeG = new THREE.PlaneGeometry(.26, .34), holeM = new THREE.MeshBasicMaterial({ color: C.cloud, toneMapped: false, transparent: true, opacity: .85 });
  for (let x = -len / 2 + .35; x < len / 2 - .2; x += .58) for (const y of [BH / 2 - .38, -BH / 2 + .38]) { const h = new THREE.Mesh(holeG, holeM); h.position.set(x, y, .045); strip.add(h); }
  const xs = urls.map((u, k) => (k - (N - 1) / 2) * STEP);
  const tex = await Promise.all(urls.map(u => texture(new URL(u, location.href).href)));
  const mats = tex.map((t, k) => {
    if (t) { const a = t.image.width / t.image.height, want = FW / FH; if (a > want) { t.repeat.set(want / a, 1); t.offset.set((1 - want / a) / 2, 0); } else { t.repeat.set(1, a / want); t.offset.set(0, 1 - a / want); } }
    const m = new THREE.MeshBasicMaterial({ map: t, color: '#ffffff', toneMapped: false });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), m); p.position.set(xs[k], 0, .05); strip.add(p);
    return m;
  });
  strip.rotation.set(0, -.32, 0);
  const tags = $$('.fs-step .tag', sec).map(t => t.innerHTML);
  const el = document.createElement('span'); el.className = 'tag fs-tag'; el.setAttribute('aria-hidden', 'true');
  const label = pin(host, el, new THREE.Vector3());
  const world = new THREE.Vector3(), aim = new THREE.Vector3();
  let last = null;
  function frame(d) {
    if (!d || d.static) return;
    last = d;
    const n = N, x = Math.min(d.q * n, n - .0001), i = Math.floor(x), f = x - i;
    const k = ease(clamp((f - .62) / .38));
    const fx = xs[i] + (i < n - 1 ? (xs[i + 1] - xs[i]) * k : 0);
    strip.updateMatrixWorld();
    world.set(fx, 0, 0).applyMatrix4(strip.matrixWorld);
    const narrow = S.w < 1200;
    camera.position.set(world.x + 1.4, .3, world.z + (narrow ? 19 : 16.5));
    aim.copy(world); camera.lookAt(aim);
    camera.setViewOffset(S.w, S.h, -S.w * .21, S.h * .02, S.w, S.h);
    camera.updateProjectionMatrix();
    const cur = k > .5 && i < n - 1 ? i + 1 : i;
    mats.forEach((m, j) => m.color.setScalar(j === cur ? 1 : .32));
    el.innerHTML = tags[cur] || '';
    label.point.set(xs[cur] - FW / 2, FH / 2 + .05, .06).applyMatrix4(strip.matrixWorld);
    label.place(S, 0, -42);
    S.render();
  }
  follow(sec, frame);
  addEventListener('resize', () => last && frame(last));
}
$$('[data-scene="film-strip"]').forEach(h => filmStrip(h));
