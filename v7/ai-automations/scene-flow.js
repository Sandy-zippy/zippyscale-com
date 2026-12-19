// AI automations 02: the follow-up flow as an exploded stack, one plate per part, every part labelled.
// Borrowed from the pet robot open-source LP "The hardware, in the open" (exploded drawing with leader lines),
// run as a pinned story: the stack opens, the camera rides down it, the active part slides out and its label lights.
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, pin, mix } from '../js/scene3d.js';
import { clamp, ease } from '../js/core.js';

export default function flowScene(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 28 });
  const { scene, camera } = S;
  const names = (host.dataset.labels || '').split('|');
  const W = 7, D = 4.4, T = .34;
  const plates = [];
  const lime = new THREE.Color(C.lime), white = new THREE.Color('#ffffff');

  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: .1 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -18; catcher.receiveShadow = true; scene.add(catcher);

  const make = (k, deco) => {
    const g = new THREE.Group(); scene.add(g);
    const top = mat('#ffffff', { unique: true });
    g.add(mesh(box(-W / 2, 0, -D / 2, W, T, D), top, { edges: true, edgeOpacity: .5 }));
    // screw posts at the corners, like a hardware plate
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(mesh(new THREE.CylinderGeometry(.09, .09, .5, 10).translate(a * (W / 2 - .35), .1, b * (D / 2 - .35)), mat(C.jet))));
    const d = new THREE.Group(); d.position.y = T; g.add(d); deco(d);
    plates.push({ g, top, k });
  };
  const ink = mat('#c7cbc6'), jet = mat(C.jet), aqua = mat(C.aqua), elec = mat(C.electric), lim = mat(C.lime), cloud = mat(C.cloud);
  // Trigger: an enquiry form card with a send button
  make(0, d => { d.add(mesh(box(-1.6, 0, -1.3, 3.2, .1, 2.6), cloud, { edges: true, edgeOpacity: .4 })); [-.8, -.3, .2].forEach(z => d.add(mesh(box(-1.3, .1, z, 2.6, .05, .3), ink, { cast: false }))); d.add(mesh(box(-1.3, .1, .75, 1.2, .18, .38), lim, { edges: true })); });
  // AI step: a chip with pins that reads the enquiry
  make(1, d => { d.add(mesh(box(-1, 0, -1, 2, .45, 2), jet)); d.add(mesh(box(-.6, .45, -.6, 1.2, .06, 1.2), elec)); for (let i = 0; i < 5; i++) { d.add(mesh(box(-1.25, .1, -.85 + i * .4, .25, .08, .12), ink)); d.add(mesh(box(1, .1, -.85 + i * .4, .25, .08, .12), ink)); } });
  // Rule: three lanes (dental, eyecare, vet) with a card in each
  make(2, d => { [-1.9, 0, 1.9].forEach((x, i) => { d.add(mesh(box(x - .8, 0, -1.6, 1.6, .06, 3.2), i === 1 ? aqua : cloud, { edges: true, edgeOpacity: .35 })); d.add(mesh(box(x - .5, .06, -.4 + i * .4, 1, .12, .7), i === 1 ? elec : mat('#ffffff'), { edges: true, edgeOpacity: .4 })); }); });
  // Check: a consent switch
  make(3, d => { d.add(mesh(box(-1.6, 0, -.6, 3.2, .3, 1.2), cloud, { edges: true, edgeOpacity: .4 })); d.add(mesh(new THREE.CylinderGeometry(.48, .48, .3, 24).rotateX(Math.PI / 2).rotateX(Math.PI / 2).translate(.85, .5, 0), lim)); d.add(mesh(box(-1.3, .3, -.15, 1.4, .05, .3), ink)); });
  // Gmail: an envelope going out
  make(4, d => { const e = new THREE.Group(); e.position.set(0, .05, 0); d.add(e); e.add(mesh(box(-1.5, 0, -1, 3, .35, 2), mat('#ffffff'), { edges: true, edgeOpacity: .5 })); const flap = new THREE.Mesh(new THREE.ConeGeometry(1.75, .6, 4, 1).rotateY(Math.PI / 4).scale(1.2, .3, .8).translate(0, .45, -.2), elec); flap.castShadow = true; e.add(flap); });
  // Reminders: a bell and two pins on a day strip
  make(5, d => { for (let i = 0; i < 7; i++) d.add(mesh(box(-2.9 + i * .84, 0, .5, .72, .08, .9), i === 4 || i === 5 ? lim : cloud, { edges: true, edgeOpacity: .3 })); d.add(mesh(new THREE.SphereGeometry(.62, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, .25, -.8), jet)); d.add(mesh(box(-.8, 0, -1.5, 1.6, .25, 1.4), jet)); d.add(mesh(new THREE.SphereGeometry(.14, 12, 10).translate(0, 1, -.8), lim)); });
  // No-show: a calendar block with a loop arrow back to it
  make(6, d => { d.add(mesh(box(-1.4, 0, -1.2, 2.2, .5, 2.4), cloud, { edges: true, edgeOpacity: .45 })); d.add(mesh(box(-1.4, .5, -1.2, 2.2, .05, .5), elec)); const t = new THREE.Mesh(new THREE.TorusGeometry(.75, .1, 10, 40, Math.PI * 1.5).rotateX(Math.PI / 2).translate(1.9, .4, 0), lim); t.castShadow = true; d.add(t); d.add(mesh(new THREE.ConeGeometry(.22, .45, 12).rotateZ(Math.PI / 2).translate(1.9, .4, -.75), lim)); });

  // labels with leader lines, alternating sides
  const labs = plates.map((p, i) => {
    const el = document.createElement('span'); const left = i % 2 === 0;
    el.className = 'fl-lab' + (left ? ' l' : ''); el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<b></b><span>${names[i] || ''}</span>`;
    return { left, p: pin(host, el, new THREE.Vector3(left ? -W / 2 - .2 : W / 2 + .2, 0, 0)) };
  });

  const phone = () => S.w < 768;
  const N = plates.length;
  let last = sec && sec._story ? sec._story : { q: 0, i: 0, f: 0 };
  function frame(d) {
    const stat = !!d.static, q = stat ? 1 : d.q;
    const x = stat ? N - 1 : Math.min(q * N, N - .001);
    const open = stat ? 1 : ease(clamp(q * 3.2));
    const gap = mix(.75, 2.5, open);
    const ys = plates.map((_, k) => (N - 1 - k) * gap);
    plates.forEach((pl, k) => {
      const on = clamp(1 - Math.abs(x - .5 - k) * 1.6);
      pl.g.position.set(on * (labs[k].left ? -.9 : .9), ys[k] + on * .25, 0);
      pl.g.rotation.y = on * (labs[k].left ? .08 : -.08);
      pl.top.color.copy(white).lerp(lime, on * .85);
      labs[k].p.point.set((labs[k].left ? -W / 2 - .3 : W / 2 + .3) + pl.g.position.x, pl.g.position.y + T / 2, 0);
    });
    // camera rides down the stack with the active part
    const a = clamp(x - .5, 0, N - 1), lo = Math.floor(a), fr = a - lo;
    const ty = mix(ys[lo], ys[Math.min(N - 1, lo + 1)], fr);
    const az = THREE.MathUtils.degToRad(-28 + q * 34), el = THREE.MathUtils.degToRad(24 - q * 6), dist = (phone() ? 30 : 23) + (1 - open) * 4;
    const target = new THREE.Vector3(0, mix((N - 1) * gap / 2, ty, open), 0);
    camera.position.set(target.x + Math.sin(az) * Math.cos(el) * dist, target.y + Math.sin(el) * dist, target.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(target);
    camera.setViewOffset(S.w, S.h, phone() ? 0 : -S.w * .06, phone() ? S.h * .02 : -S.h * .02, S.w, S.h);
    S.sun.position.set(target.x - 14, target.y + 22, 12); S.sun.target.position.copy(target); S.sun.target.updateMatrixWorld();
    catcher.position.y = -2;
    S.render();
    const act = Math.min(N - 1, Math.max(0, Math.floor(x)));
    labs.forEach((L, k) => {
      const el2 = L.p.el; el2.classList.toggle('on', k === act);
      const h = el2.offsetHeight, w = el2.offsetWidth;
      L.p.place(S, L.left ? -w : 0, -h / 2);
      el2.style.setProperty('--o', (k === act ? 1 : clamp(.85 - Math.abs(k - act) * .22, .15, .7)).toFixed(2));
    });
  }
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  if (sec && sec._static) last = { static: true, q: 1 };
  frame(last);
}
