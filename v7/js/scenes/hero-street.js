// Home hero: a Vancouver street block, seen like an architect's model.
// Asked: a phone on the street types the question. Found: the phone shows the real landing page and
// the business it found lifts out of the block in Lime. Booked: a week of calendar slots rises beside it
// and one slot locks in, with the reminder already on its way.
// Borrowed from the clinic builder home hero (blueprint plate, camera drops in, tags Designed / Built / Walk in).
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, texture, pin, rng, smooth, mix } from '../scene3d.js';
import { clamp, ease, href } from '../core.js';

export default async function heroStreet(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 28 });
  const { scene, camera } = S;
  host.classList.add('live');
  const R = rng(11);

  // ---------- ground: blocks, streets, lane marks ----------
  const ground = new THREE.Group(); scene.add(ground);
  ground.add(mesh(box(-30, -.4, -22, 60, .4, 44), mat(C.cloud), { cast: false }));
  const shadowCatcher = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: .12 }));
  shadowCatcher.rotation.x = -Math.PI / 2; shadowCatcher.position.y = -.41; shadowCatcher.receiveShadow = true; scene.add(shadowCatcher);
  const asphalt = mat('#c9ccc8'), curb = mat('#dfe2de'), lane = mat('#f7f6f2', { emissive: '#f7f6f2', emissiveIntensity: .2 });
  // streets every 10 units both ways
  for (const x of [-15, -5, 5, 15]) { ground.add(mesh(box(x - 1.3, 0, -22, 2.6, .02, 44), asphalt, { cast: false })); for (let z = -21; z < 22; z += 2.2) ground.add(mesh(box(x - .05, .021, z, .1, .01, 1), lane, { cast: false })); }
  for (const z of [-12, -2, 8, 18]) { ground.add(mesh(box(-30, 0, z - 1.3, 60, .02, 2.6), asphalt, { cast: false })); for (let x = -29; x < 30; x += 2.2) ground.add(mesh(box(x, .021, z - .05, 1, .01, .1), lane, { cast: false })); }

  // ---------- buildings: Cloud model with window bands and thin Jet edges ----------
  const wall = mat('#f6f5f1'), wall2 = mat('#e8ebe7'), glass = mat('#9ccfd2', { roughness: .25, metalness: .1 }), roof = mat('#dcdfdb');
  const city = new THREE.Group(); scene.add(city);
  const blocksX = [[-28.6, -16.3], [-13.7, -6.3], [-3.7, 3.7], [6.3, 13.7], [16.3, 28.6]], blocksZ = [[-21, -13.3], [-10.7, -3.3], [-.7, 6.7], [9.3, 16.7]];
  const reserved = (x, z) => (x > 6 && x < 14 && z > -1 && z < 7) || (x > -4 && x < 4 && z > -1 && z < 7); // business lot + phone plaza
  for (const [x0, x1] of blocksX) for (const [z0, z1] of blocksZ) {
    for (let x = x0 + .3; x < x1 - 1.6; x += 2.4 + R() * .6) for (let z = z0 + .3; z < z1 - 1.6; z += 2.6 + R() * .8) {
      if (reserved(x + 1, z + 1)) continue;
      const w = 1.6 + R() * .8, d = 1.8 + R() * .8, far = Math.hypot(x, z) / 30;
      const h = (R() < .18 ? 5 + R() * 7 : 1.2 + R() * 2.6) * (1 - far * .3);
      const b = mesh(box(x, 0, z, w, h, d), R() < .5 ? wall : wall2, { edges: true, edgeOpacity: .18 });
      city.add(b);
      for (let y = .8; y < h - .3; y += .9) city.add(mesh(box(x - .01, y, z + .2, w + .02, .32, d - .4), glass, { cast: false }));
      city.add(mesh(box(x + .15, h, z + .15, w - .3, .08, d - .3), roof, { cast: false }));
    }
  }
  // trees along the streets
  const leaf = mat('#7fb08a'), trunk = mat('#8a7a66');
  for (let k = 0; k < 46; k++) {
    const onX = R() < .5, s = [-15, -5, 5, 15][Math.floor(R() * 4)], t = -20 + R() * 40;
    const x = onX ? s + (R() < .5 ? -1.6 : 1.6) : t, z = onX ? t : [-12, -2, 8, 18][Math.floor(R() * 4)] + (R() < .5 ? -1.6 : 1.6);
    if (reserved(x, z)) continue;
    const tr = mesh(new THREE.CylinderGeometry(.05, .07, .5, 6).translate(x, .25, z), trunk); city.add(tr);
    city.add(mesh(new THREE.IcosahedronGeometry(.42 + R() * .2, 1).translate(x, .85, z), leaf));
  }
  // North Shore mountains behind, in an aqua haze
  const mtnMat = new THREE.MeshStandardMaterial({ color: '#a9d6d8', roughness: 1, flatShading: true });
  const mtn = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 5), mtnMat);
  for (const [x, h, r] of [[-26, 9, 10], [-12, 12, 12], [4, 10, 11], [18, 13, 12], [30, 9, 9]]) { const m = mtn.clone(); m.scale.set(r, h, r * .5); m.position.set(x, h / 2 - .4, -36); scene.add(m); }

  // ---------- the asker: a phone standing in the plaza ----------
  const PH = new THREE.Vector3(-.2, 0, 2.6);
  const phone = new THREE.Group(); phone.position.copy(PH); phone.rotation.y = .38; scene.add(phone);
  phone.add(mesh(new THREE.BoxGeometry(1.5, 3.1, .16).translate(0, 1.6, 0), mat(C.jet, { roughness: .4 })));
  const qCan = document.createElement('canvas'); qCan.width = 640; qCan.height = 1386;
  const qTex = new THREE.CanvasTexture(qCan); qTex.colorSpace = THREE.SRGBColorSpace;
  const screenQ = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.94), new THREE.MeshBasicMaterial({ map: qTex, transparent: true }));
  screenQ.position.set(0, 1.6, .085); phone.add(screenQ);
  const pageTex = await texture(href(host.dataset.pageTex));
  const screenP = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.94), new THREE.MeshBasicMaterial({ map: pageTex, transparent: true, opacity: 0 }));
  screenP.position.set(0, 1.6, .086); phone.add(screenP);
  const question = host.dataset.question || '';
  let typed = -1;
  function drawQuestion(nChars) {
    if (nChars === typed) return; typed = nChars;
    const g = qCan.getContext('2d'), W = qCan.width, H = qCan.height;
    g.fillStyle = C.cloud; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(10,10,10,.08)'; g.fillRect(40, 80, W - 80, 4);
    // search field
    g.fillStyle = '#ffffff'; g.strokeStyle = C.jet; g.lineWidth = 4;
    const r = 26, x = 40, y = 160, w = W - 80, h = 300;
    g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.stroke();
    g.fillStyle = C.jet; g.font = '600 46px "Instrument Sans", system-ui, sans-serif';
    const words = question.slice(0, nChars).split(' '); let line = '', ly = y + 80;
    for (const wd of words) { const t = line ? line + ' ' + wd : wd; if (g.measureText(t).width > w - 60) { g.fillText(line, x + 30, ly); line = wd; ly += 58; } else line = t; }
    g.fillText(line, x + 30, ly);
    if (nChars < question.length) { const cw = g.measureText(line).width; g.fillRect(x + 34 + cw, ly - 40, 4, 50); }
    // keyboard hint rows
    g.fillStyle = 'rgba(10,10,10,.06)';
    for (let rr = 0; rr < 4; rr++) for (let k = 0; k < 9; k++) { g.beginPath(); g.roundRect(46 + k * 61, 900 + rr * 104, 52, 84, 10); g.fill(); }
    qTex.needsUpdate = true;
  }
  drawQuestion(0);

  // ---------- the business it found: lifts out of its block in Lime ----------
  const BZ = new THREE.Vector3(10, 0, 3);
  const biz = new THREE.Group(); biz.position.copy(BZ); scene.add(biz);
  const bizMat = mat(C.cloud, { unique: true });
  const bizBody = mesh(box(-1.8, 0, -1.6, 3.6, 2.4, 3.2), bizMat, { edges: true, edgeOpacity: .5 }); biz.add(bizBody);
  biz.add(mesh(box(-1.81, .25, -1.2, 3.62, 1.2, 2.4), glass, { cast: false }));
  const awn = mesh(box(-1.9, 2.4, -1.7, 3.8, .14, 3.4), mat(C.lime, { unique: true })); biz.add(awn);
  const bizRoof = mesh(box(-1.5, 2.54, -1.3, 3, .1, 2.6), roof, { cast: false }); biz.add(bizRoof);

  // ---------- the calendar: a week of slots, one locks in ----------
  const CAL = new THREE.Vector3(5.8, 0, 5.2);
  const cal = new THREE.Group(); cal.position.copy(CAL); cal.rotation.y = -.12; scene.add(cal);
  cal.add(mesh(box(-2.2, 0, -1.5, 4.4, .08, 3.0), mat('#ffffff'), { edges: true, edgeOpacity: .4, cast: false }));
  const slots = [], slotMat = mat(C.cloud, { unique: true }), slotOn = mat(C.lime, { unique: true });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    const s = mesh(box(-2.05 + c * .6, 0, -1.35 + r * .7, .5, .1, .58), slotMat, { edges: true, edgeOpacity: .3 });
    s.userData.delay = (r * 7 + c) / 28; cal.add(s); slots.push(s);
  }
  const booked = slots[3 + 7 * 1]; booked.material = slotOn;
  const env = new THREE.Group(); cal.add(env);
  env.add(mesh(box(-.35, 0, -.25, .7, .06, .5), mat(C.electric, { unique: true })));
  env.position.set(0, 1.2, -.36);

  // ---------- labels pinned in the scene (the step tags) ----------
  const tags = [...(sec ? sec.querySelectorAll('[data-step-tag]') : [])].map(t => t.textContent.trim());
  const mk = (txt) => { const s = document.createElement('span'); s.className = 'tag scene-tag'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = txt; return s; };
  const pins = [
    pin(host, mk(tags[0] || ''), new THREE.Vector3(PH.x, 3.6, PH.z)),
    pin(host, mk(tags[1] || ''), new THREE.Vector3(BZ.x, 4.0, BZ.z)),
    pin(host, mk(tags[2] || ''), new THREE.Vector3(CAL.x + .1, 1.7, CAL.z - .2)),
  ];

  // ---------- camera path, keyed to the story progress ----------
  const phoneW = () => S.w < 768;
  const keys = () => phoneW()
    ? [[[-2, 34, 30], [2, 0, 0]], [[-3.5, 8, 12.5], [0, 1.8, 2.4]], [[1, 13, 19], [6, 1.2, 2.6]], [[6.5, 9.5, 14], [7.4, .6, 4.4]]]
    : [[[-6, 30, 30], [4, 0, 1]], [[-4.5, 7.5, 12], [-.6, 1.7, 2.6]], [[-1, 11, 17], [5.2, 1.4, 2.4]], [[3.5, 9, 14.5], [7, .7, 4.2]]];
  const look = new THREE.Vector3(), pos = new THREE.Vector3();
  function frame(d) {
    const q = d.static ? 1 : d.q, x = q * 3; // 0..3 across Asked, Found, Booked
    const K = keys(), k = Math.min(2, Math.floor(x)), t = smooth(clamp(x - k));
    const a = K[k], b = K[k + 1];
    pos.set(mix(a[0][0], b[0][0], t), mix(a[0][1], b[0][1], t), mix(a[0][2], b[0][2], t));
    look.set(mix(a[1][0], b[1][0], t), mix(a[1][1], b[1][1], t), mix(a[1][2], b[1][2], t));
    camera.position.copy(pos); camera.lookAt(look);
    camera.setViewOffset(S.w, S.h, phoneW() ? 0 : -S.w * (host.closest('.is-static') ? .0 : .19), phoneW() && !host.closest('.is-static') ? -S.h * .2 : 0, S.w, S.h);
    // Asked: type the question
    drawQuestion(Math.round(question.length * clamp((x - .1) / .75)));
    // Found: page replaces the question, the business lifts and turns Lime
    const f = ease(clamp((x - 1.05) / .6));
    screenP.material.opacity = f; screenQ.material.opacity = 1 - f * .98;
    biz.position.y = f * .6; bizBody.scale.y = 1 + f * .35; bizRoof.position.y = f * 2.4 * .35; awn.position.y = f * 2.4 * .35;
    bizMat.color.set(C.cloud).lerp(new THREE.Color(C.lime), f * .85);
    // Booked: slots rise one by one, the booked one lifts, the reminder hovers above it
    const b2 = clamp((x - 2.0) / .7);
    slots.forEach(s => { const u = ease(clamp((b2 - s.userData.delay * .6) / .4)); s.scale.y = Math.max(.01, u); s.visible = u > .01; });
    const lock = ease(clamp((x - 2.55) / .35));
    booked.position.y = lock * .35; booked.scale.y = Math.max(.01, ease(clamp((b2 - booked.userData.delay * .6) / .4))) * (1 + lock * 2);
    env.visible = lock > .02; env.position.x = 0; env.position.z = -.36; env.position.y = .9 + lock * .4; env.rotation.y = lock * .5;
    S.render();
    const act = Math.min(2, Math.floor(x));
    pins.forEach((p, i) => { p.el.style.setProperty('--o', i === act && x > .05 ? 1 : 0); p.el.classList.toggle('tag--on', i === act); p.place(S, -40, -20); });
  }
  let last = sec && sec._story ? sec._story : { q: 0 };
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  if (document.fonts) document.fonts.ready.then(() => { typed = -1; frame(last); });
  frame(last);
}
