// Real estate coaching case, section 04: the path from ad to booked call as a 3D funnel model.
// Four tiers, one per stop: the ads (a ring of phones), the page, the follow-up (mail, video, webinar seats),
// the booked calls (a calendar that fills). Calls drop through the middle; the active tier is tinted Electric
// and carries its step tag. At the last stop the two allowed numbers appear as callouts on the model.
// Borrowed from the clinic builder labs project case "numbers on the model" (pinned model with callouts).
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, pin } from '../scene3d.js';
import { clamp, ease } from '../core.js';

export default function casePath(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 30 });
  const { scene, camera } = S;
  const tiers = [], electric = new THREE.Color(C.electric);
  const Y = [6.6, 4.4, 2.2, 0], R = [5.2, 4.1, 3.1, 2.4];
  const tier = (i, build) => {
    const g = new THREE.Group(); g.position.y = Y[i]; scene.add(g);
    const mats = []; const m = (c, o = {}) => { const x = mat(c, { ...o, unique: true }); x.userData.base = new THREE.Color(c); mats.push(x); return x; };
    g.add(mesh(new THREE.CylinderGeometry(R[i], R[i] * .96, .22, 64), m('#ffffff'), { edges: true, edgeOpacity: .3 }));
    build(g, m); tiers.push({ g, mats }); return g;
  };
  // centre post
  scene.add(mesh(new THREE.CylinderGeometry(.08, .08, Y[0] + .4, 12).translate(0, Y[0] / 2, 0), mat(C.jet)));
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .12 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.12; shadow.receiveShadow = true; scene.add(shadow);

  // 01 the ads: a ring of phones, each playing a video ad cut from the coach
  tier(0, (g, m) => {
    const body = m(C.jet, { roughness: .35 }), scr = m(C.aqua), play = m(C.lime);
    for (let k = 0; k < 9; k++) {
      const a = k / 9 * Math.PI * 2 + .2, ph = new THREE.Group();
      ph.position.set(Math.cos(a) * (R[0] - .9), .11, Math.sin(a) * (R[0] - .9)); ph.rotation.y = -a + Math.PI / 2; g.add(ph);
      ph.add(mesh(box(-.38, 0, -.05, .76, 1.4, .1), body));
      ph.add(mesh(box(-.32, .12, .051, .64, 1.16, .01), scr, { cast: false }));
      ph.add(mesh(new THREE.ConeGeometry(.15, .26, 3).rotateZ(-Math.PI / 2).translate(.03, .7, .08), play, { cast: false }));
    }
  });
  // 02 the page: one promise, one ask
  tier(1, (g, m) => {
    const p = new THREE.Group(); p.position.set(.6, .11, -.4); p.rotation.y = -.35; g.add(p);
    p.add(mesh(box(-1.3, 0, -1.8, 2.6, .1, 3.6), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
    p.add(mesh(box(-1.15, .1, -1.65, 2.3, .12, 1.1), m(C.electric)));
    [-.3, .05].forEach(z => p.add(mesh(box(-1.15, .1, z, 1.9, .04, .16), m('#c7cbc6'), { cast: false })));
    p.add(mesh(box(-1.15, .1, .6, 1.3, .2, .45), m(C.lime), { edges: true, edgeOpacity: .5 }));
  });
  // 03 the follow-up: a sales video, webinar seats, emails
  tier(2, (g, m) => {
    const scr = new THREE.Group(); scr.position.set(-.9, .11, -.9); scr.rotation.y = .5; g.add(scr);
    scr.add(mesh(box(-.9, 0, -.06, 1.8, 1.2, .12), m(C.jet)));
    scr.add(mesh(box(-.8, .1, .061, 1.6, 1.0, .01), m(C.aqua), { cast: false }));
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) g.add(mesh(new THREE.CylinderGeometry(.16, .16, .3, 14).translate(-.4 + c * .45 + r * .2, .26, .5 + r * .5), m(C.cloud), { edges: true, edgeOpacity: .3 }));
    [0, 1, 2].forEach(k => { const e = mesh(box(-.45, 0, -.3, .9, .08, .6), m(C.electric)); e.position.set(1.5, .12 + k * .11, -.2 + k * .05); e.rotation.y = .2 * k; g.add(e); });
  });
  // 04 the booked calls: a calendar that fills
  const cells = [];
  tier(3, (g, m) => {
    g.add(mesh(box(-1.7, .11, -1.3, 3.4, .1, 2.6), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const cm = m(C.cloud); const cell = mesh(box(-1.55 + c * .64, .21, -1.15 + r * .6, .54, .06, .48), cm, { edges: true, edgeOpacity: .25 });
      cell.userData.m = cm; cell.userData.k = ((r * 5 + c) * 7) % 20 / 20; g.add(cell); cells.push(cell);
    }
  });
  // calls dropping through the middle
  const drops = [...Array(10)].map(() => { const s = mesh(new THREE.SphereGeometry(.17, 16, 12), mat(C.lime)); scene.add(s); return s; });

  // tags and callouts
  const names = [...(sec ? sec.querySelectorAll('[data-step] .h3') : [])].map(h => h.textContent.trim());
  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on'; tagEl.setAttribute('aria-hidden', 'true');
  const tag = pin(host, tagEl, new THREE.Vector3());
  const c1 = host.querySelector('[data-callout="calls"]'), c2 = host.querySelector('[data-callout="cost"]');
  const p1 = c1 && pin(host, c1, new THREE.Vector3(3.6, .2, 2.6)), p2 = c2 && pin(host, c2, new THREE.Vector3(-4.2, 2.4, -1));
  const lime = new THREE.Color(C.lime);

  let active = -1, last = sec && sec._story ? sec._story : { q: sec && sec.classList.contains('is-static') ? 1 : 0, static: sec && sec.classList.contains('is-static') };
  function frame(d) {
    const st = d.static || (sec && sec.classList.contains('is-static'));
    const q = st ? 1 : d.q, n = 4, y = Math.min(q * n, n - .001), a = Math.floor(y);
    const phone = S.w < 600;
    const az = THREE.MathUtils.degToRad(-30 + q * 40), el = THREE.MathUtils.degToRad(30 - q * 6), dist = phone ? 36 : 31;
    const ty = st ? 3.0 : 4.6 - q * 3.6;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, ty + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(0, ty, 0);
    tiers.forEach((T, i) => {
      const r = st ? 1 : ease(clamp((y - i + .3) / .6));
      T.g.scale.setScalar(.6 + .4 * r);
      const tint = st ? 0 : (i === a ? 1 - clamp((y - i - .8) / .2) : 0);
      T.mats.forEach(mt => { if (!mt.userData.base) return; mt.color.copy(mt.userData.base).lerp(electric, tint * .45); });
    });
    const fill = st ? 1 : clamp((y - 3) / .9);
    cells.forEach(c => c.userData.m.color.set(C.cloud).lerp(lime, clamp((fill - c.userData.k) * 6)));
    drops.forEach((s, k) => { const t = (q * 3 + k / drops.length) % 1; s.position.set(Math.sin(k * 2.4) * .35, Y[0] + .8 - t * (Y[0] + .6), Math.cos(k * 2.4) * .35); s.visible = !st && q > .02 && q < .98; });
    S.render();
    if (a !== active) { active = a; tagEl.textContent = names[a] || ''; }
    tag.point.set(-R[a] * .9, Y[a] + .9, R[a] * .3); tag.place(S, -60, -16); tagEl.style.opacity = st || a === 3 ? 0 : 1;
    const co = st ? 1 : clamp((y - 3.2) / .5);
    [[p1, c1], [p2, c2]].forEach(([p, el]) => { if (!p) return; p.place(S, -el.offsetWidth / 2, -el.offsetHeight / 2); el.style.opacity = co.toFixed(3); });
  }
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => { S.resize(); frame(last); });
  frame(last);
}
