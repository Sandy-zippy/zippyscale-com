// Home section 05: the campaign board. A separate scene from the hero, never the hero reused.
// A board plate fills in, one layer per step: Research notes, Creative panels (real concept ads),
// the Landing page, Launch phones, Follow-up calendar and mail. The active layer is tinted Electric
// and carries the step tag. At the end a real screen opens through a circle.
// Borrowed from the clinic builder home "From first sketch to first patient" build scene (layers drop in per step).
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, texture, pin, smooth, mix } from '../scene3d.js';
import { clamp, ease, href } from '../core.js';

export default async function campaignBoard(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 30 });
  const { scene, camera } = S;
  host.classList.add('live');
  const BW = 16, BD = 10; // board size

  // board: a thick plate with a printed grid, like a pinned planning wall laid flat
  const board = new THREE.Group(); scene.add(board);
  board.add(mesh(box(-BW / 2 - .3, -.36, -BD / 2 - .3, BW + .6, .36, BD + .6), mat('#ffffff'), { edges: true, edgeOpacity: .35 }));
  const gridM = mat('#cfe3e4', { cast: false });
  for (let x = -BW / 2 + 1; x < BW / 2; x++) board.add(mesh(box(x - .01, 0, -BD / 2, .02, .006, BD), gridM, { cast: false }));
  for (let z = -BD / 2 + 1; z < BD / 2; z++) board.add(mesh(box(-BW / 2, 0, z - .01, BW, .006, .02), gridM, { cast: false }));
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: .14 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -.37; catcher.receiveShadow = true; scene.add(catcher);

  const tex = await Promise.all((host.dataset.ads || '').split(',').filter(Boolean).map(u => texture(href(u))));
  const layers = [];
  const layer = (build) => { const g = new THREE.Group(); const mats = []; const m = (c, o = {}) => { const x = mat(c, { ...o, unique: true, transparent: true }); x.userData.base = new THREE.Color(c); mats.push(x); return x; }; build(g, m); scene.add(g); layers.push({ g, mats }); return g; };

  // 01 Research: enquiry cards, question slips and a magnifier, top left of the board
  layer((g, m) => {
    const card = m('#ffffff'), ink = m('#c7cbc6'), slip = m(C.aqua);
    [[-7.2, -4.2, .1], [-5.6, -4.4, -.12], [-7.0, -2.6, -.06], [-5.4, -2.8, .14], [-3.9, -4.1, .05]].forEach(([x, z, r], i) => {
      const c = mesh(box(-.7, 0, -.5, 1.4, .05, 1), i === 4 ? slip : card, { edges: true, edgeOpacity: .4 }); c.position.set(x, i * .012, z); c.rotation.y = r; g.add(c);
      for (let l = 0; l < 3; l++) { const ln = mesh(box(-.55, .051, -.32 + l * .22, l === 2 ? .6 : 1.0, .01, .08), ink, { cast: false }); c.add(ln); }
    });
    const ring = mesh(new THREE.TorusGeometry(.55, .09, 12, 40).rotateX(Math.PI / 2).translate(-3.6, .4, -2.3), m(C.jet, { roughness: .4 }));
    g.add(ring); g.add(mesh(new THREE.CylinderGeometry(.08, .08, 1, 10).rotateZ(Math.PI / 2.6).translate(-2.85, .3, -1.95), m(C.jet)));
    // keyword bars (no numbers): how often each question comes up
    [1.2, 2.0, .8, 1.6].forEach((h, i) => g.add(mesh(box(-7.6 + i * .5, 0, -1.2, .34, h * .5, .34), m(i === 1 ? C.lime : '#ffffff'), { edges: true, edgeOpacity: .4 })));
  });
  // 02 Creative: three concept ads standing like proofs on the wall
  layer((g, m) => {
    tex.slice(0, 3).forEach((t, i) => {
      const fr = new THREE.Group(); fr.position.set(-1.6 + i * 2.1, 0, -3.6); fr.rotation.y = (i - 1) * -.12; g.add(fr);
      fr.add(mesh(box(-.92, 0, -.06, 1.84, 2.3, .12), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.12 * (t && t.image ? Math.min(1, (t.image.height / t.image.width) / 1.25) : 1)), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      face.material.userData.keep = true; face.position.set(0, 1.15, .065); fr.add(face); g.userData.faces = (g.userData.faces || []).concat(face);
      fr.add(mesh(box(-.5, 0, .06, 1, .05, .5), m(C.jet)));
    });
  });
  // 03 Landing page: one long page lying on the board, hero, proof, one short form
  layer((g, m) => {
    const p = new THREE.Group(); p.position.set(4.6, 0, -3.9); p.rotation.y = -.08; g.add(p);
    p.add(mesh(box(-1.5, 0, 0, 3, .08, 6.6), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
    p.add(mesh(box(-1.35, .08, .15, 2.7, .12, 1.6), m(C.electric)));
    p.add(mesh(box(-1.35, .08, .2, 1.6, .16, .22), m(C.cloud)));
    [2.0, 2.35, 2.7].forEach(z => p.add(mesh(box(-1.35, .08, z, 2.2, .04, .14), m('#c7cbc6'), { cast: false })));
    [0, 1, 2].forEach(i => p.add(mesh(box(-1.35 + i * .92, .08, 3.15, .82, .1, .9), m('#e6ebe8'), { edges: true, edgeOpacity: .3 })));
    p.add(mesh(box(-1.35, .08, 4.35, 2.7, .1, 1.5), m(C.aqua), { edges: true, edgeOpacity: .35 }));
    p.add(mesh(box(-1.1, .18, 5.3, 1.4, .16, .4), m(C.lime), { edges: true, edgeOpacity: .5 }));
  });
  // 04 Launch: phones go live with the ad in the feed, tracking pins on the board
  layer((g, m) => {
    [[-4.4, 1.6, .25], [-2.7, 1.9, -.05], [-1.0, 1.7, -.3]].forEach(([x, z, r]) => {
      const ph = new THREE.Group(); ph.position.set(x, 0, z); ph.rotation.y = r; g.add(ph);
      ph.add(mesh(box(-.5, 0, -.06, 1, 2.0, .12), m(C.jet, { roughness: .35 })));
      ph.add(mesh(box(-.43, .55, .061, .86, 1.05, .01), m(C.aqua), { cast: false }));
      ph.add(mesh(box(-.43, .2, .061, .86, .25, .01), m(C.cloud), { cast: false }));
      ph.add(mesh(box(-.43, 1.68, .061, .4, .14, .01), m(C.lime), { cast: false }));
    });
    [[-6.6, 3.6], [-5.6, 4.2], [.6, 3.8], [1.6, 4.3]].forEach(([x, z]) => { g.add(mesh(new THREE.CylinderGeometry(.06, .06, .7, 8).translate(x, .35, z), m(C.jet))); g.add(mesh(new THREE.SphereGeometry(.2, 16, 12).translate(x, .78, z), m(C.lime))); });
  });
  // 05 Follow-up: the week's calendar fills, mail goes out, a reminder rises
  layer((g, m) => {
    const cal = new THREE.Group(); cal.position.set(4.5, 0, 3.0); g.add(cal);
    cal.add(mesh(box(-2.4, 0, -1.6, 4.8, .08, 3.2), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const on = (r * 6 + c) % 5 === 1; cal.add(mesh(box(-2.2 + c * .74, .08, -1.4 + r * .72, .64, on ? .22 : .06, .6), m(on ? C.lime : C.cloud), { edges: true, edgeOpacity: .3 })); }
    [[.8, 0], [1.3, .25], [1.8, .5]].forEach(([y, s], i) => { const e = mesh(box(-.55, 0, -.38, 1.1, .1, .76), m(C.electric)); e.position.set(7.0 - i * .25, y, 1.0 + s); e.rotation.y = .3 - i * .15; g.add(e); });
  });

  // step tag pinned to the active layer
  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const anchors = [[-5.8, .9, -3.4], [.5, 2.9, -3.6], [4.6, .9, -1.2], [-2.7, 2.6, 1.9], [4.5, 1.1, 2.2]].map(a => new THREE.Vector3(...a));
  const tag = pin(host, tagEl, anchors[0]);
  const names = [...(sec ? sec.querySelectorAll('[data-step] h3') : [])].map(h => h.textContent.trim());
  const finalEl = host.querySelector('.bd-final');
  const center = new THREE.Vector3(1, .5, 0);

  const isPhone = () => S.w < 768;
  const electric = new THREE.Color(C.electric);
  let active = -1;
  function frame(d) {
    const n = layers.length, y = Math.min((d.static ? 1 : d.q) * n, n - .001);
    const u = d.static ? 1 : d.q;
    const az = THREE.MathUtils.degToRad(-34 + u * 26), el = THREE.MathUtils.degToRad(48 - u * 10), dist = (isPhone() ? 40 : 33) - u * 4;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(S.w, S.h, isPhone() ? 0 : -S.w * .19, isPhone() ? S.h * .16 : 0, S.w, S.h);
    layers.forEach((L, i) => {
      const r = ease(clamp((y - i + .15) / .75));
      L.g.position.y = (1 - r) * (2 + i * 1.1); L.g.visible = r > .01;
      const tint = (r > 0 ? clamp(1 - Math.max(0, y - i - .85) / .35) : 0);
      L.mats.forEach(mt => { mt.color.copy(mt.userData.base).lerp(electric, tint * .55); mt.opacity = r; mt.visible = r > .01; });
      (L.g.userData.faces || []).forEach(f => { f.material.opacity = r; f.visible = r > .01; });
    });
    S.render();
    const a = Math.min(n - 1, Math.max(0, Math.floor(y)));
    if (a !== active) { active = a; tagEl.textContent = names[a] || ''; }
    tag.point.copy(anchors[a]).setY(anchors[a].y + layers[a].g.position.y);
    tag.place(S, -30, -40);
    const fin = d.static ? 0 : ease(clamp((y - n + .05) / .8));
    host.style.setProperty('--tag', (clamp((y - .05) / .3) * (1 - fin)).toFixed(3));
    if (finalEl) { const [cx, cy] = S.project(center); finalEl.style.setProperty('--f', fin.toFixed(3)); finalEl.style.setProperty('--fx', `${clamp(cx / S.w * 100, 20, 80).toFixed(1)}%`); finalEl.style.setProperty('--fy', `${clamp(cy / S.h * 100, 20, 80).toFixed(1)}%`); finalEl.style.visibility = fin > .001 ? 'visible' : 'hidden'; }
  }
  let last = sec && sec._story ? sec._story : { q: 0 };
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  frame(last);
}
