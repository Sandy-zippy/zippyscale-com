// Facebook ads 04: the account as a stack of three plates over a tracking base.
// Campaign (objective) on top, ad set (audience, placements) in the middle, ad (creative, a real ad) at the bottom,
// tracking pins under all three. The stack opens up and the active layer lifts, tinted, with its tag.
// Borrowed from the clinic builder telehealth page: a 3D model beside a numbered list, one part lit per item.
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, texture, pin } from '../scene3d.js';
import { clamp, ease, href } from '../core.js';
import { textTex, fontsReady, card } from './ads-kit.js';

export default async function accountStack(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  await fontsReady();
  const S = makeScene(host, { fov: 30 });
  const { scene, camera } = S;
  const adTex = await texture(href(host.dataset.ad));
  const electric = new THREE.Color(C.electric);
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.ShadowMaterial({ opacity: .12 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -.01; catcher.receiveShadow = true; scene.add(catcher);

  const W = 12, Dp = 8;
  const mk = (c) => { const m = mat(c, { unique: true }); m.userData.base = new THREE.Color(c); return m; };
  // tracking base: a dark plate with lime pins and thin posts rising into the stack
  const base = new THREE.Group(); scene.add(base);
  base.add(mesh(box(-W / 2 - .4, 0, -Dp / 2 - .4, W + .8, .3, Dp + .8), mat(C.jet, { roughness: .5 })));
  [[-5, -3], [5, -3], [-5, 3], [5, 3], [0, -3.4], [0, 3.4]].forEach(([x, z]) => {
    base.add(mesh(new THREE.SphereGeometry(.24, 18, 14).translate(x, .5, z), mat(C.lime, { roughness: .4 })));
  });
  const baseLab = textTex(['Tracking'], { w: 512, h: 128, size: 52, bg: '#D6E164', bw: 6, radius: 64, pad: 40, mono: true });
  const bl = card(baseLab, 2.4, .6); bl.rotation.x = -Math.PI / 2; bl.position.set(-W / 2 + 1.6, .32, Dp / 2 - .1); base.add(bl);

  const plates = [];
  const plate = (y, color, build) => {
    const g = new THREE.Group(); g.userData.y = y; scene.add(g);
    const m = mk(color); g.add(mesh(box(-W / 2, 0, -Dp / 2, W, .26, Dp), m, { edges: true, edgeOpacity: .5 }));
    const mats = [m]; build(g, c => { const x = mk(c); mats.push(x); return x; });
    plates.push({ g, mats }); return g;
  };
  // layer 01 campaign: the objective, one lime target with a phone and a form on it, "never likes" left aside
  plate(8.2, '#ffffff', (g, M) => {
    const t = new THREE.Group(); t.position.set(0, .26, 0); g.add(t);
    [[2.4, '#ffffff'], [1.7, C.electric], [1.0, '#ffffff'], [.4, C.lime]].forEach(([r, c], i) => t.add(mesh(new THREE.CylinderGeometry(r, r, .1 + i * .06, 48), M(c), { edges: false })));
    const ph = mesh(box(-.35, 0, -.06, .7, 1.3, .12), M(C.jet)); ph.position.set(3.8, .26, -1.2); ph.rotation.y = -.3; g.add(ph);
    const fm = mesh(box(-.6, 0, -.4, 1.2, .08, .8), M(C.lime)); fm.position.set(3.6, .26, 1.4); g.add(fm);
  });
  // layer 02 ad set: people (the audience) on the left, three placements standing on the right
  const people = [], frames = [];
  plate(4.4, '#ffffff', (g, M) => {
    for (let i = 0; i < 14; i++) {
      const p = new THREE.Group(); const x = -4.8 + (i % 5) * .95 + (Math.floor(i / 5) % 2) * .45, z = -2.6 + Math.floor(i / 5) * 1.6;
      p.position.set(x, .26, z); const on = i % 3 !== 1;
      p.add(mesh(new THREE.CylinderGeometry(.22, .28, .7, 16).translate(0, .35, 0), M(on ? C.electric : '#c9cfcd')));
      p.add(mesh(new THREE.SphereGeometry(.2, 16, 12).translate(0, .92, 0), M(on ? C.electric : '#c9cfcd')));
      g.add(p); people.push(p);
    }
    [[1.6, 1.25, 1.56], [3.1, .9, 1.6], [4.4, .9, 1.6]].forEach(([x, w, h], i) => {
      const f = new THREE.Group(); f.position.set(x, .26, -.4); f.rotation.y = -.15; g.add(f);
      f.add(mesh(box(-w / 2, 0, -.05, w, h * (i ? 1.75 : 1.25), .1), M('#ffffff'), { edges: true, edgeOpacity: .6 }));
      f.add(mesh(box(-w / 2 + .08, .12, .051, w - .16, h * (i ? 1.75 : 1.25) - .4, .01), M(i === 0 ? C.aqua : i === 1 ? C.lime : C.aqua), { cast: false }));
      frames.push(f);
    });
  });
  // layer 03 ad: the creative, a real ad standing up, its first line and its button laid in front
  plate(.6, '#ffffff', (g, M) => {
    const f = new THREE.Group(); f.position.set(1.2, .26, -.6); f.rotation.y = -.12; g.add(f);
    f.add(mesh(box(-1.55, 0, -.08, 3.1, 3.8, .16), M('#ffffff'), { edges: true, edgeOpacity: .6 }));
    const face = card(adTex, 2.9, 3.62); face.position.set(0, 1.9, .085); f.add(face);
    g.add(mesh(box(-4.8, .26, -1.2, 3.2, .1, .5), M(C.jet)));
    g.add(mesh(box(-4.8, .26, -.4, 2.2, .1, .5), M('#c9cfcd')));
    g.add(mesh(box(-4.8, .26, .8, 1.8, .22, .7), M(C.lime), { edges: true, edgeOpacity: .6 }));
  });
  // index 0 = campaign (top), 1 = ad set, 2 = ad

  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const tag = pin(host, tagEl, new THREE.Vector3());
  const names = [...sec.querySelectorAll('[data-step-tag]')].map(t => t.textContent.trim());
  const layerOf = [2, 1, 1, 0].map(i => i); // tag -> plate index in build order before reverse
  const isPhone = () => S.w < 900;
  let active = -1;
  function frame(d) {
    const n = 4, u = d.static ? 1 : d.q, x = d.static ? n - 1 : Math.min(u * n, n - .001), i = Math.floor(x);
    const L = [0, 1, 1, 2][i]; // plate lit for this tag
    const fL = d.static ? 2 : Math.min(2, [0, 1, 1, 2][i] + (i === 0 || i === 2 ? ease(clamp((x - i - .75) / .25)) : 0));
    plates.forEach((P, k) => {
      const open = d.static ? 1 : ease(clamp(u * 4 + .25));
      const above = clamp(fL - k + 1) * (k < fL ? 1 : 0); // plates above the lit one move up out of the way
      P.g.position.y = P.g.userData.y * (.6 + .4 * open) + (d.static ? 0 : above * 3.2);
      const tint = d.static ? 0 : (k === L ? .22 : 0);
      P.mats.forEach(m => m.color.copy(m.userData.base).lerp(electric, m.userData.base.getHex() === 0xffffff ? tint : 0));
    });
    // placement frames pop when the Placement tag is on; people gather when Audience is on
    frames.forEach((f, k) => { const on = d.static || i >= 2; f.scale.setScalar(on ? 1 : .001); f.visible = on; });
    people.forEach((p, k) => { p.position.y = .26 + (!d.static && i === 1 && k % 3 !== 1 ? .25 : 0); });
    const az = THREE.MathUtils.degToRad(-30 + u * 20), el = THREE.MathUtils.degToRad(22), dist = isPhone() ? 50 : 40;
    const look = new THREE.Vector3(0, d.static ? 4.6 : 7.2 - fL * 2.6, 0);
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, look.y + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(look);
    camera.setViewOffset(S.w, S.h, isPhone() ? 0 : -S.w * .17, 0, S.w, S.h);
    S.render();
    if (i !== active) { active = i; tagEl.textContent = names[i] || ''; }
    const P = plates[L].g; tag.point.set(W / 2 - .5, P.position.y + 1.4, -Dp / 2 + .5); tag.place(S, 0, -20);
    tagEl.style.opacity = d.static ? 0 : 1;
  }
  let last = sec._story || (sec._static ? { static: true } : { q: 0 });
  sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  frame(last);
}
