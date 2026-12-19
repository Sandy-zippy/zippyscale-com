// AI automations 05: order in, invoice out, on a deep blue ground.
// Borrowed from the clinic builder labs project case (pinned 3D model on blue, one tagged step per scroll stop).
// A message on a phone becomes three item chips at the reader, the chips slot into the accounts ledger,
// and an invoice sheet travels back out to the phone. No names, prices or quantities anywhere.
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, pin, mix } from '../js/scene3d.js';
import { clamp, ease } from '../js/core.js';

export default function orderScene(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 30, exposure: 1.1 });
  const { scene, camera } = S;
  const lime = new THREE.Color(C.lime);
  const tint = [];
  const tm = c => { const m = mat(c, { unique: true }); m.userData.base = new THREE.Color(c); return m; };

  // board
  scene.add(mesh(box(-10, -.4, -6, 20, .4, 12), mat(C.cloud), { edges: true, edgeOpacity: .3 }));
  const gm = mat('#d9e3e6');
  for (let x = -9; x < 10; x++) scene.add(mesh(box(x - .01, 0, -6, .02, .005, 12), gm, { cast: false }));
  for (let z = -5; z < 6; z++) scene.add(mesh(box(-10, 0, z - .01, 20, .005, .02), gm, { cast: false }));

  // route: a raised track between the four stations
  const P = { phone: new THREE.Vector3(-7, 1.6, 1.2), reader: new THREE.Vector3(-2.2, .9, -1.6), ledger: new THREE.Vector3(3.2, .7, 1.4), out: new THREE.Vector3(7.2, .9, -2.4) };
  const curve = new THREE.CatmullRomCurve3([P.phone, new THREE.Vector3(-5, .6, -1.5), P.reader, new THREE.Vector3(0, .5, 2.6), P.ledger]);
  scene.add(mesh(new THREE.TubeGeometry(curve, 80, .07, 8), mat(C.jet), { cast: false }));

  // 01 phone with messages
  const phoneM = tm(C.jet); tint.push([phoneM]);
  const ph = new THREE.Group(); ph.position.set(-7, 0, 1.2); ph.rotation.y = .35; scene.add(ph);
  ph.add(mesh(box(-1, 0, -.15, 2, 3.8, .3), phoneM));
  ph.add(mesh(box(-.85, .3, .151, 1.7, 3.2, .02), mat(C.aqua), { cast: false }));
  const bubbles = [[-.7, 2.7, 1.1], [-.7, 2.1, 1.3], [-.2, 1.5, .9]].map(([x, y, w]) => { const b = mesh(box(0, 0, 0, w, .42, .06), mat('#ffffff'), { cast: false }); b.position.set(x, y, .17); ph.add(b); return b; });
  const inv2 = mesh(box(0, 0, 0, 1.1, .42, .06), mat(C.lime), { cast: false }); inv2.position.set(-.35, .9, .17); ph.add(inv2);

  // 02 reader: a ring over a chip
  const readM = tm(C.jet); tint.push([readM]);
  const rd = new THREE.Group(); rd.position.set(-2.2, 0, -1.6); scene.add(rd);
  rd.add(mesh(box(-1, 0, -1, 2, .5, 2), readM));
  rd.add(mesh(box(-.6, .5, -.6, 1.2, .06, 1.2), mat(C.electric)));
  const ring = mesh(new THREE.TorusGeometry(1.1, .12, 12, 48).translate(0, 2.2, 0), mat(C.lime)); rd.add(ring);
  rd.add(mesh(new THREE.CylinderGeometry(.06, .06, 1.1, 8).translate(0, 1.05, 0), mat(C.jet)));

  // 03 ledger: the accounts system as a slab with rows
  const ledM = tm('#ffffff'); tint.push([ledM]);
  const lg = new THREE.Group(); lg.position.set(3.2, 0, 1.4); lg.rotation.y = -.12; scene.add(lg);
  lg.add(mesh(box(-2.2, 0, -1.8, 4.4, .35, 3.6), ledM, { edges: true, edgeOpacity: .5 }));
  lg.add(mesh(box(-2.2, .35, -1.8, 4.4, .06, .5), mat(C.jet)));
  const rows = [0, 1, 2, 3].map(i => { const m = mat('#e6ebe8', { unique: true }); const r = mesh(box(-1.9, .35, -1.1 + i * .7, 3.8, .08, .5), m, { cast: false }); lg.add(r); return m; });

  // 04 invoice sheet
  const sheetM = tm('#ffffff'); tint.push([sheetM]);
  const sh = new THREE.Group(); scene.add(sh);
  sh.add(mesh(box(-.8, 0, -1.1, 1.6, .05, 2.2), sheetM, { edges: true, edgeOpacity: .5 }));
  sh.add(mesh(box(-.6, .05, -.9, .8, .03, .25), mat(C.electric), { cast: false }));
  [-.4, -.1, .2, .5].forEach(z => sh.add(mesh(box(-.6, .05, z, 1.2, .02, .1), mat('#c7cbc6'), { cast: false })));

  // the order: a message card that splits into three item chips
  const chips = [0, 1, 2].map(() => { const c = mesh(box(-.3, 0, -.2, .6, .25, .4), mat(C.lime), { edges: true, edgeOpacity: .5 }); scene.add(c); return c; });

  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const tag = pin(host, tagEl, new THREE.Vector3());
  const names = [...(sec ? sec.querySelectorAll('[data-step] h3') : [])].map(h => h.textContent.trim());
  const anchors = [new THREE.Vector3(-7, 4.4, 1.2), new THREE.Vector3(-2.2, 3.7, -1.6), new THREE.Vector3(3.2, 1.6, 1.4), new THREE.Vector3(6.8, 2.6, -1.4)];

  const phone = () => S.w < 768;
  let last = sec && sec._story ? sec._story : { q: 0 }, active = -1;
  function frame(d) {
    const n = 4, q = d.static ? 1 : d.q, y = d.static ? 3.99 : Math.min(q * n, n - .001);
    const az = THREE.MathUtils.degToRad(phone() ? 62 + q * 12 : -20 + q * 22), el = THREE.MathUtils.degToRad(phone() ? 52 : 46 - q * 8), dist = phone() ? 50 : 31;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(S.w, S.h, phone() ? 0 : -S.w * .2, phone() ? S.h * .04 : 0, S.w, S.h);
    const a = Math.floor(y), f = y - a;
    tint.forEach((ms, k) => { const on = k === a ? clamp(1 - Math.abs(f - .5) * 1.2 + .3) : 0; ms.forEach(m => m.color.copy(m.userData.base).lerp(lime, on * .5)); });
    // messages pop in on step 1
    bubbles.forEach((b, k) => { const s = ease(clamp(y * 3 - k * .7)); b.scale.set(s, s, 1); });
    // chips: together at the phone, travel to the reader, fan out, then slot into ledger rows
    const travel = ease(clamp((y - .9) / .7)), split = ease(clamp((y - 1.55) / .4)), toLedger = ease(clamp((y - 2.05) / .75));
    chips.forEach((c, k) => {
      const onCurve = curve.getPoint(mix(0, .5, travel));
      const fanned = P.reader.clone().add(new THREE.Vector3((k - 1) * 1.1 * split, 1.5 * split + .2, 0));
      let p = y < 1.55 ? onCurve.clone().add(new THREE.Vector3((k - 1) * .2, k * .02, 0)) : fanned;
      if (y >= 2.05) { const tgt = lg.localToWorld(new THREE.Vector3(0, .5, -1.1 + k * .7 + .25)); const mid = curve.getPoint(mix(.5, 1, toLedger)); p = fanned.clone().lerp(mid, Math.min(1, toLedger * 1.2)).lerp(tgt, ease(clamp((toLedger - .6) / .4))); }
      c.position.copy(p); c.rotation.y = y >= 2.05 ? mix(0, -.12, toLedger) : 0;
      c.visible = y > .6;
      rows[k].color.set(toLedger > .9 ? C.lime : '#e6ebe8');
    });
    // invoice: rises off the ledger and travels out to the phone
    const out = ease(clamp((y - 3.05) / .8));
    const from = lg.localToWorld(new THREE.Vector3(0, .6, 0)), to = new THREE.Vector3(-4.6, 2.6, 3.4);
    sh.position.copy(from.clone().lerp(to, out)).add(new THREE.Vector3(0, Math.sin(out * Math.PI) * 2.2, 0));
    sh.rotation.set(-out * .5, out * .6, 0);
    sh.visible = y > 2.9;
    inv2.scale.set(clamp((out - .85) / .15), clamp((out - .85) / .15), 1); inv2.visible = out > .85;
    S.render();
    const act = Math.max(0, Math.min(3, a));
    if (act !== active) { active = act; tagEl.textContent = names[act] || ''; }
    if (act === 3 && sh.visible) tag.point.copy(sh.position).add(new THREE.Vector3(0, 1.2, 0)); else tag.point.copy(anchors[act]);
    tag.place(S, -30, -40);
    host.style.setProperty('--tag', d.static ? '1' : clamp(y / .2).toFixed(3));
  }
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  if (sec && sec._static) last = { static: true, q: 1 };
  frame(last);
}
