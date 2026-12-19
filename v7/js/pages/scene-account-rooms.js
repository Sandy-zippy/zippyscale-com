// Google ads 02: the account as a floor plan. Each campaign is a room, ad groups are booths inside,
// real search terms hang on the walls, and blocked searches sit outside the door with the reason.
// Borrowed from the clinic builder labs project case: a pinned 3D plan, one numbered callout per step.
// Data: the real campaigns, ad groups and terms from the account structure render (assets-v5).
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, pin } from '../scene3d.js';
import { clamp, ease } from '../core.js';
import { textTex, fontsReady, card } from './ads-kit.js';

const ROOMS = [
  { name: 'Search · Dental', x: -11, w: 6.4, groups: ['Dental Clinic Construction', 'Dental Construction', 'Dental Office Build Out', 'Dental Office Renovation'],
    terms: ['dental clinic construction', 'dental office contractors', 'dental office designers', 'dental office renovation'] },
  { name: 'Search · Clinic design', x: -4, w: 6.4, groups: ['Dental Design', 'Medical Office Design', 'Pharmacy + Vet Design', 'Physio Clinic Design'],
    terms: ['dental office waiting area', 'consult room design', 'pharmacy millwork', 'physiotherapy interior design'] },
  { name: 'Search · Clinic build', x: 3, w: 8.4, groups: ['Build A Medical Clinic', 'Clinic Design Build', 'Healthcare Facility Construction', 'Long Term Care Construction', 'Medical Clinic Construction', 'Medical Clinic Renovation', 'Medical Construction', 'Pharmacy'],
    terms: ['can i open a physiotherapy clinic', 'medical clinic designs', 'medical facility construction', 'care home construction'] },
];
const NEG = ['clinic building standard (by code)', 'modular systems', 'hospital', 'jobs', 'do-it-yourself'];
const D = 7, WH = 1.9, T = .16;

export default async function accountRooms(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  await fontsReady();
  const S = makeScene(host, { fov: 28 });
  const { scene, camera } = S;
  const electric = new THREE.Color(C.electric);

  // floor plate
  scene.add(mesh(box(-11.8, -.3, -4.6, 23.8, .3, 13.2), mat('#ffffff'), { edges: true, edgeOpacity: .3 }));
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.ShadowMaterial({ opacity: .12 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -.31; catcher.receiveShadow = true; scene.add(catcher);

  const layers = [0, 1, 2, 3].map(() => ({ g: new THREE.Group(), mats: [], faces: [] }));
  layers.forEach(L => scene.add(L.g));
  const M = (L, c, o = {}) => { const m = mat(c, { ...o, unique: true, transparent: true }); m.userData.base = new THREE.Color(c); layers[L].mats.push(m); return m; };
  const z0 = -4;

  // 01 campaigns: three rooms, floor tint + walls with a door gap on the front wall
  const anchors = [];
  ROOMS.forEach((R, ri) => {
    const g = layers[0].g, wallM = M(0, '#ffffff'), floorM = M(0, ri === 2 ? '#d9eef0' : '#e7f3f3');
    g.add(mesh(box(R.x, 0, z0, R.w, .04, D), floorM, { cast: false }));
    g.add(mesh(box(R.x, 0, z0, R.w, WH, T), wallM, { edges: true }));                 // back
    g.add(mesh(box(R.x, 0, z0, T, WH, D), wallM, { edges: true }));                   // left
    g.add(mesh(box(R.x + R.w - T, 0, z0, T, WH, D), wallM, { edges: true }));         // right
    const door = 1.6, half = (R.w - door) / 2;
    g.add(mesh(box(R.x, 0, z0 + D - T, half, WH * .45, T), wallM, { edges: true }));  // front, low so we can see in
    g.add(mesh(box(R.x + half + door, 0, z0 + D - T, half, WH * .45, T), wallM, { edges: true }));
    anchors.push(new THREE.Vector3(R.x + .3, WH + .2, z0 + .2));
  });

  // 02 ad groups: booths inside each room with the ad group name on a floor plaque
  const groupFaces = [];
  ROOMS.forEach(R => {
    const n = R.groups.length, cols = n > 4 ? 4 : 2, rows = Math.ceil(n / cols);
    const bw = (R.w - .7) / cols, bd = (D - 3.2) / rows;
    R.groups.forEach((name, k) => {
      const cx = R.x + .35 + (k % cols) * bw, cz = z0 + 2.4 + Math.floor(k / cols) * bd;
      const g = layers[1].g;
      g.add(mesh(box(cx + .08, 0, cz + .08, bw - .16, .08, bd - .16), M(1, '#ffffff'), { edges: true, edgeOpacity: .4 }));
      g.add(mesh(box(cx + .08, 0, cz + .08, .06, .7, bd - .16), M(1, C.aqua), { edges: true, edgeOpacity: .3 }));
      const tex = textTex([name], { w: 1024, h: 220, size: 70, bg: '#F0EEE9', bw: 8, radius: 40, pad: 46 });
      const f = card(tex, bw - .36, (bw - .36) * 220 / 1024); f.rotation.x = -Math.PI / 2; f.position.set(cx + bw / 2 + .03, .1, cz + bd / 2); g.add(f); layers[1].faces.push(f);
    });
  });

  // 03 search terms: real terms on the inside of each back wall
  ROOMS.forEach(R => {
    const pw = R.w - .5, ph = WH - .25, ch = Math.round(1024 * ph / pw);
    const tex = textTex(R.terms, { w: 1024, h: ch, size: Math.round(ch / 6.4), bg: '#2F5BFF', fg: '#F0EEE9', bw: 0, radius: 0, pad: 56, lh: 1.45 });
    const f = card(tex, pw, ph);
    f.position.set(R.x + R.w / 2, .1 + ph / 2, z0 + T + .02); layers[2].g.add(f); layers[2].faces.push(f);
  });

  // 04 negatives: outside the rooms, a fenced strip of blocked searches, each struck through
  const ng = layers[3].g, fz = z0 + D + 1.1;
  ng.add(mesh(box(-11, 0, fz, 22.4, .05, 3.6), M(3, '#eaeae4'), { cast: false }));
  for (let x = -11; x <= 11.4; x += 1.4) ng.add(mesh(box(x, 0, fz - .1, .08, .55, .08), M(3, C.jet)));
  ng.add(mesh(box(-11, .45, fz - .1, 22.4, .06, .06), M(3, C.jet)));
  NEG.forEach((t, k) => {
    const tex = textTex([t], { w: 1024, h: 180, size: 76, bg: '#F0EEE9', fg: '#0A0A0A', strike: '#2F5BFF', bw: 8, radius: 90, pad: 56, mono: true });
    const f = card(tex, 4.3, 4.3 * 180 / 1024); f.rotation.x = -Math.PI / 2;
    f.position.set(-8.6 + k * 4.4, .1, fz + 1.2 + (k % 2) * 1.2); ng.add(f); layers[3].faces.push(f);
  });
  anchors.push(new THREE.Vector3(0, .6, fz + 1.4));

  // labels pinned to rooms (from the copy: Search · Dental / Clinic design / Clinic build)
  const roomTags = ROOMS.map((R, i) => { const el = document.createElement('span'); el.className = 'gr-room'; el.textContent = R.name; el.setAttribute('aria-hidden', 'true'); return pin(host, el, new THREE.Vector3(R.x + R.w / 2, WH + .35, z0 + .1)); });
  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const tag = pin(host, tagEl, new THREE.Vector3());
  const names = [...sec.querySelectorAll('[data-step-tag]')].map(t => t.textContent.trim());
  const tagPts = [new THREE.Vector3(-7.8, WH + 1.1, z0), new THREE.Vector3(5, .9, -.6), new THREE.Vector3(7.2, WH + .5, z0 + .2), new THREE.Vector3(0, 1.1, fz + 1)];

  const phone = () => S.w < 900;
  let active = -1;
  function frame(d) {
    const n = 4, u = d.static ? 1 : d.q, y = d.static ? n : Math.min(u * n + .45, n);
    const az = THREE.MathUtils.degToRad(-10 + u * 16), el = THREE.MathUtils.degToRad(54 - u * 6), dist = (phone() ? 60 : 52) - u * 3;
    const look = new THREE.Vector3(.2, 0, 1.2 + u * 1.4);
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, look.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(look);
    camera.setViewOffset(S.w, S.h, phone() ? 0 : -S.w * .15, phone() ? 0 : -S.h * .05, S.w, S.h);
    layers.forEach((L, i) => {
      const r = ease(clamp((y - i) / .7));
      L.g.position.y = (1 - r) * 1.6; L.g.visible = r > .01;
      const tint = d.static ? 0 : clamp(1 - Math.max(0, y - i - 1) / .3) * (r > .01 ? 1 : 0);
      L.mats.forEach(m => { m.color.copy(m.userData.base).lerp(electric, tint * .3); m.opacity = r; });
      L.faces.forEach(f => { f.material.opacity = r; });
    });
    S.render();
    roomTags.forEach(t => { t.place(S, -40, -18); t.el.style.opacity = clamp(y / .8).toFixed(2); });
    const a = d.static ? n - 1 : Math.max(0, Math.min(n - 1, Math.floor(u * n)));
    if (a !== active) { active = a; tagEl.textContent = names[a] || ''; }
    tag.point.copy(tagPts[a]); tag.place(S, -20, -20);
    tagEl.style.opacity = d.static ? 0 : clamp(u * 6).toFixed(2);
  }
  let last = sec._story || (sec._static ? { static: true } : { q: 0 });
  sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  frame(last);
}
