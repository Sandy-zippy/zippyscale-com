// Website and branding 08: one team, no handoffs. Own scene: a page model that is designed (wire blocks and the
// colour set), then written (headlines, lines, the button), then built and launched (phone copy, the form wired to the
// CRM, the live light). Step tag pinned to the part that changed.
// Borrowed from the clinic builder millwork page: a 3D model beside three numbered steps.
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, pin } from '../js/scene3d.js';
import { clamp, ease } from '../js/core.js';

export default function pageModel(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 28 });
  const { scene, camera } = S;
  host.classList.add('live');

  scene.add(mesh(box(-8, -.25, -2.2, 16, .25, 5.6), mat('#ffffff'), { edges: true, edgeOpacity: .3 }));
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: .14 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -.26; catcher.receiveShadow = true; scene.add(catcher);
  // the page frame (always there: it is the job)
  const frameM = mat('#ffffff', { unique: true });
  scene.add(mesh(box(-4, 0, -.25, 8, 5.3, .25), frameM, { edges: true, edgeOpacity: .5 }));
  scene.add(mesh(box(-.6, -.25, -.6, 1.2, .25, .5), mat(C.jet)));

  const layers = [];
  const layer = build => { const g = new THREE.Group(); const mats = []; const m = (c, o = {}) => { const x = mat(c, { ...o, unique: true, transparent: true }); x.userData.base = new THREE.Color(c); x.userData.op = x.opacity; mats.push(x); return x; }; const extra = build(g, m) || {}; scene.add(g); const L = { g, mats, ...extra }; layers.push(L); return L; };
  const wire = (g, m, x, y, w, h) => g.add(mesh(box(x, y, 0, w, h, .06), m(C.aqua, { opacity: .35 }), { edges: true, edgeColor: C.electric, edgeOpacity: .9, cast: false }));

  // 01 Designed: layout blocks as wire, the colour set beside the page
  layer((g, m) => {
    wire(g, m, -3.7, 4.55, 7.4, .45);
    wire(g, m, -3.7, 2.55, 4.3, 1.8); wire(g, m, .8, 2.55, 2.9, 1.8);
    [-3.7, -1.2, 1.3].forEach(x => wire(g, m, x, 1.0, 2.4, 1.35));
    wire(g, m, -3.7, .25, 7.4, .55);
    [[C.electric, 0], [C.aqua, 1], [C.lime, 2], [C.jet, 3]].forEach(([c, i]) => g.add(mesh(new THREE.CylinderGeometry(.42, .42, .22, 32).translate(5.4 + (i % 2) * 1.05, .11 + 0, -1.2 + Math.floor(i / 2) * 1.05), m(c))));
  });
  // 02 Written: headlines, lines and the button on the blocks
  layer((g, m) => {
    const ink = m(C.jet), grey = m('#b8bdb9'), z = .07;
    g.add(mesh(box(-3.5, 4.65, z, .9, .25, .04), ink));
    [-.4, .5, 1.4, 2.3].forEach(x => g.add(mesh(box(x, 4.72, z, .6, .1, .03), grey, { cast: false })));
    g.add(mesh(box(-3.5, 3.75, z, 3.5, .32, .05), ink)); g.add(mesh(box(-3.5, 3.3, z, 2.6, .32, .05), ink));
    g.add(mesh(box(-3.5, 3.0, z, 3.2, .09, .03), grey, { cast: false }));
    g.add(mesh(box(-3.5, 2.7, z, 1.3, .22, .06), m(C.lime), { edges: true, edgeOpacity: .6 }));
    g.add(mesh(box(.9, 2.65, z, 2.7, 1.6, .05), m(C.electric)));
    [-3.7, -1.2, 1.3].forEach(x => { g.add(mesh(box(x + .1, 1.85, z, 2.2, .4, .04), m(C.aqua))); g.add(mesh(box(x + .1, 1.55, z, 1.7, .12, .03), ink, { cast: false })); g.add(mesh(box(x + .1, 1.3, z, 2.0, .08, .03), grey, { cast: false })); });
    g.add(mesh(box(-3.5, .4, z, 1.6, .25, .04), m('#ffffff'), { edges: true, edgeOpacity: .5 })); g.add(mesh(box(-1.7, .4, z, 1.6, .25, .04), m('#ffffff'), { edges: true, edgeOpacity: .5 }));
    g.add(mesh(box(2.2, .38, z, 1.3, .3, .06), m(C.lime), { edges: true, edgeOpacity: .6 }));
  });
  // 03 Built and launched: the phone version, the form wired to the CRM, the live light
  const L2 = layer((g, m) => {
    const ph = new THREE.Group(); ph.position.set(5.6, 0, 1.4); ph.rotation.y = -.35; g.add(ph);
    ph.add(mesh(box(-.85, 0, -.1, 1.7, 3.4, .2), m(C.jet, { roughness: .35 })));
    ph.add(mesh(box(-.72, 2.6, .1, 1.44, .55, .02), m(C.electric), { cast: false }));
    ph.add(mesh(box(-.72, 2.25, .1, 1.1, .14, .02), m(C.cloud), { cast: false }));
    ph.add(mesh(box(-.72, 1.25, .1, 1.44, .85, .02), m(C.aqua), { cast: false }));
    ph.add(mesh(box(-.72, .8, .1, .8, .22, .02), m(C.lime), { cast: false }));
    const crm = new THREE.Group(); crm.position.set(-6.2, 0, 1.3); g.add(crm);
    [0, 1, 2].forEach(i => { crm.add(mesh(box(-1, i * .62, -.8, 2, .58, 1.6), m(i === 2 ? C.cloud : '#ffffff'), { edges: true, edgeOpacity: .5 })); crm.add(mesh(box(-.35, i * .62 + .22, .8, .7, .14, .04), m(C.jet))); });
    crm.add(mesh(box(-1, 1.86, -.8, 2, .12, 1.6), m(C.lime)));
    const from = new THREE.Vector3(-3.95, .52, .04), to = new THREE.Vector3(-5.6, 1.4, 1.1);
    const len = from.distanceTo(to);
    const pipe = mesh(new THREE.CylinderGeometry(.07, .07, len, 12).translate(0, len / 2, 0), m(C.electric), { cast: false });
    pipe.position.copy(from); pipe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize()); g.add(pipe);
    const lamp = mesh(new THREE.SphereGeometry(.26, 20, 14).translate(3.55, 5.6, 0), m(C.lime, { emissive: C.lime, emissiveIntensity: .6 })); g.add(lamp);
    return { ph, pipe, lamp };
  });

  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const anchors = [[-3.7, 5.1, 0], [-1.6, 4.2, .2], [3.55, 6.1, 0]].map(a => new THREE.Vector3(...a));
  const tag = pin(host, tagEl, anchors[0].clone());
  const names = sec ? [...sec.querySelectorAll('[data-step-tag]')].map(t => t.textContent.replace(/^\s*\d+\s*/, '').trim()) : [];
  const electric = new THREE.Color(C.electric);
  let active = -1;

  function frame(d) {
    const n = layers.length, st = !!d.static, u = st ? 1 : d.q;
    const y = Math.min(u * n, n - .001);
    const narrow = S.w / S.h < 1;
    const az = THREE.MathUtils.degToRad(-24 + u * 34), el = THREE.MathUtils.degToRad(22 - u * 4), dist = (narrow ? 34 : 24) - u * 2;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, 2.4 + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(0, 2.3, .4);
    layers.forEach((L, i) => {
      const r = st ? 1 : ease(clamp((y - i + .1) / .6));
      L.g.position.z = (1 - r) * 1.6; L.g.position.y = (1 - r) * .8; L.g.visible = r > .01;
      const tint = st ? 0 : clamp(1 - Math.max(0, y - i - .85) / .35);
      L.mats.forEach(mt => { mt.color.copy(mt.userData.base).lerp(electric, tint * .2 * (i === 2 ? 0 : 1)); mt.opacity = r * mt.userData.op; });
    });
    // wire fades back once the written layer is in; launch grows the pipe and lights the lamp
    const f1 = st ? 1 : ease(clamp(y - 1)); layers[0].mats.forEach(mt => { if (mt.userData.op < 1) mt.opacity = mt.userData.op * (1 - f1 * .8); });
    const f2 = st ? 1 : ease(clamp(y - 2));
    L2.pipe.scale.set(1, Math.max(.001, f2), 1);
    L2.ph.position.y = (1 - clamp(f2 * 1.4)) * -1.2;
    L2.lamp.material.emissiveIntensity = .2 + f2 * 1.2;
    S.render();
    const a = Math.min(n - 1, Math.max(0, Math.floor(y)));
    if (a !== active) { active = a; tagEl.textContent = names[a] || ''; }
    tag.point.copy(anchors[a]); { const [px, py, pz] = S.project(tag.point); const x = Math.min(Math.max(8, px + (-20)), S.w - tagEl.offsetWidth - 8); tagEl.style.transform = `translate(${x.toFixed(1)}px, ${(py + (-36)).toFixed(1)}px)`; tagEl.style.visibility = pz > 1 ? "hidden" : ""; }
    host.style.setProperty('--tag', st ? 0 : clamp((y - .05) / .3).toFixed(3));
  }
  let last = sec && sec._static ? { static: true } : (sec && sec._story) || { q: 0 };
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => { S.resize(); frame(last); });
  frame(last);
}
