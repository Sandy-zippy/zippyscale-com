// Google ads 05: one route from a search to a booked call, laid out as a winding path on a board.
// Five stations: the phone with the search, the ad, the page (real landing page), the form (real form), the call.
// A dot travels the path; the camera follows the active station; the step tag sits on it.
// Borrowed from the clinic builder labs project case "One way in. Two ways through." (pinned route, tagged stops).
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, texture, pin } from '../scene3d.js';
import { clamp, ease, href } from '../core.js';
import { textTex, fontsReady, card, rr } from './ads-kit.js';

function screenTex(draw, w = 540, h = 1080) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const F = (x, s, wgt = 600, mono = false) => { x.font = `${mono ? 500 : wgt} ${s}px ${mono ? '"IBM Plex Mono", monospace' : '"Instrument Sans", sans-serif'}`; };

export default async function searchRoute(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  await fontsReady();
  const S = makeScene(host, { fov: 30 });
  const { scene, camera } = S;
  const [pageT, formT] = await Promise.all((host.dataset.tex || '').split(',').map(u => texture(href(u))));

  // board
  scene.add(mesh(box(-15, -.3, -6, 30, .3, 12), mat('#ffffff'), { edges: true, edgeOpacity: .3 }));
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.ShadowMaterial({ opacity: .12 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -.31; catcher.receiveShadow = true; scene.add(catcher);
  const grid = mat('#d6ecee');
  for (let x = -14; x < 15; x += 2) scene.add(mesh(box(x - .01, 0, -6, .02, .005, 12), grid, { cast: false }));
  for (let z = -5; z < 6; z += 2) scene.add(mesh(box(-15, 0, z - .01, 30, .005, .02), grid, { cast: false }));

  const P = [[-11.5, 2.2], [-5.6, -2.4], [0, 1.6], [5.6, -2.4], [11.5, 2.0]].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-14, 0, 4.2), ...P, new THREE.Vector3(14, 0, 4.4)], false, 'catmullrom', .5);
  // path: a grey bed and an Electric fill that grows
  const bed = new THREE.Mesh(new THREE.TubeGeometry(curve, 300, .13, 8), mat('#cfd8d6')); bed.position.y = .05; scene.add(bed);
  const fillGeo = new THREE.TubeGeometry(curve, 300, .17, 10); const fill = new THREE.Mesh(fillGeo, mat(C.electric, { unique: true })); fill.position.y = .06; scene.add(fill);
  const total = fillGeo.index.count;
  const dot = mesh(new THREE.SphereGeometry(.42, 24, 18), mat(C.lime, { roughness: .4 }), { edges: false }); scene.add(dot);

  const stations = [];
  const phone = (tex, x, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry;
    g.add(mesh(box(-.95, 0, -.6, 1.9, .14, 1.2), mat(C.jet)));
    const body = mesh(box(-.82, .14, -.09, 1.64, 3.3, .18), mat(C.jet, { roughness: .35 })); g.add(body);
    const sc = card(tex, 1.46, 3.06); sc.position.set(0, .14 + 1.65, .095); g.add(sc);
    scene.add(g); return g;
  };
  // 01 search: a phone with the query in a search box (no search engine branding)
  const searchT = screenTex((x, w, h) => {
    x.fillStyle = '#F0EEE9'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffffff'; x.strokeStyle = '#0A0A0A'; x.lineWidth = 5; rr(x, 30, 140, w - 60, 120, 60); x.fill(); x.stroke();
    x.lineWidth = 6; x.beginPath(); x.arc(92, 196, 20, 0, 7); x.stroke(); x.beginPath(); x.moveTo(106, 212); x.lineTo(124, 230); x.stroke();
    x.fillStyle = '#0A0A0A'; F(x, 30); x.fillText('Dental clinic builder', 140, 190); x.fillText('near me', 140, 228);
    x.fillStyle = '#2F5BFF'; x.fillRect(262, 208, 4, 30);
    for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(10,10,10,.1)'; rr(x, 40, 330 + i * 110, w - 80 - (i % 3) * 60, 26, 13); x.fill(); rr(x, 40, 370 + i * 110, w - 200, 18, 9); x.fill(); }
  });
  stations.push(phone(searchT, P[0].x, P[0].z - 1.6, .35));
  // 02 ad: a search ad card, headline repeating the search
  const adT = screenTex((x, w, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    F(x, 24, 500, true); x.fillStyle = '#0A0A0A'; x.fillText('AD', 40, 60);
    x.fillStyle = '#D6E164'; rr(x, 34, 92, 470, 64, 10); x.fill(); rr(x, 34, 162, 200, 64, 10); x.fill();
    x.fillStyle = '#0A0A0A'; F(x, 44); x.fillText('Dental clinic builder', 44, 138); x.fillText('near me', 44, 208);
    for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(10,10,10,.14)'; rr(x, 40, 270 + i * 46, w - 80 - i * 90, 22, 11); x.fill(); }
  }, 540, 440);
  { const g = new THREE.Group(); g.position.set(P[1].x, 0, P[1].z - 1.7); g.rotation.y = .12;
    g.add(mesh(box(-1.7, 0, -.1, 3.4, .12, .5), mat(C.jet)));
    g.add(mesh(box(-1.6, .12, -.06, 3.2, 2.6, .1), mat('#ffffff'), { edges: true, edgeOpacity: .5 }));
    const f = card(adT, 3.0, 3.0 * 440 / 540); f.position.set(0, .12 + 1.3, .05); g.add(f); scene.add(g); stations.push(g); }
  stations.push(phone(pageT, P[2].x, P[2].z - 1.7, 0));
  stations.push(phone(formT, P[3].x, P[3].z - 1.7, -.1));
  // 05 call: a phone ringing + the CRM row lying beside it
  const callT = screenTex((x, w, h) => {
    x.fillStyle = '#2F5BFF'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#F0EEE9'; F(x, 26, 500, true); x.fillText('CALL', 60, 160);
    x.beginPath(); x.arc(w / 2, 470, 120, 0, 7); x.fillStyle = 'rgba(240,238,233,.15)'; x.fill();
    x.beginPath(); x.arc(w / 2, 470, 80, 0, 7); x.fillStyle = '#F0EEE9'; x.fill();
    x.fillStyle = '#D6E164'; x.beginPath(); x.arc(w / 2, 900, 62, 0, 7); x.fill();
  });
  stations.push(phone(callT, P[4].x - .7, P[4].z - 1.7, -.3));
  const crmT = textTex(['Logged in your CRM'], { w: 1024, h: 300, size: 64, bg: '#D6E164', bw: 8, radius: 30, pad: 60, bars: 1 });
  const crm = card(crmT, 3.2, 3.2 * 300 / 1024); crm.rotation.x = -Math.PI / 2; crm.position.set(P[4].x + .9, .08, P[4].z + 1.2); crm.rotation.z = .1; scene.add(crm);

  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const tag = pin(host, tagEl, new THREE.Vector3());
  const names = [...sec.querySelectorAll('[data-step-tag]')].map(t => t.textContent.trim());
  const ts = P.map(q => { let best = 0, bd = 1e9; for (let k = 0; k <= 400; k++) { const c = curve.getPointAt(k / 400); const dd = c.distanceTo(q); if (dd < bd) { bd = dd; best = k / 400; } } return best; });
  stations.forEach(s => s.scale.setScalar(1.3));
  const isPhone = () => S.w < 900;
  const look = new THREE.Vector3(), camPos = new THREE.Vector3();
  let active = -1;
  function frame(d) {
    const n = 5, u = d.static ? 1 : d.q, y = d.static ? n - 1 : Math.min(u * n, n - .001);
    const i = Math.floor(y), f = y - i;
    const tt = d.static ? 1 : (i === 0 ? ts[0] * ease(clamp(f * 1.4)) : ts[i - 1] + (ts[i] - ts[i - 1]) * ease(clamp(f * 1.6)));
    fill.geometry.setDrawRange(0, Math.floor(total * clamp(tt) / 6) * 6);
    const p = curve.getPointAt(clamp(tt)); dot.position.set(p.x, .45, p.z);
    
    // camera: wide at the start and the end, closer on each station in between
    const fx = i < n - 1 ? stations[i].position.x + (stations[i + 1].position.x - stations[i].position.x) * ease(clamp((f - .7) / .3)) : stations[i].position.x;
    const focus = d.static ? new THREE.Vector3(0, 0, 0) : new THREE.Vector3(fx * .8, 0, -.6);
    look.copy(focus); const dist = d.static ? 44 : (isPhone() ? 34 : 26) + (1 - Math.sin(Math.PI * clamp(u * 1.08))) * 5;
    const az = THREE.MathUtils.degToRad(-8 + u * 16), el = THREE.MathUtils.degToRad(34);
    camPos.set(look.x + Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, look.z + Math.cos(az) * Math.cos(el) * dist);
    camera.position.copy(camPos); camera.lookAt(look);
    camera.setViewOffset(S.w, S.h, isPhone() ? 0 : -S.w * .2, isPhone() ? 0 : -S.h * .06, S.w, S.h);
    S.render();
    const a = Math.min(n - 1, i);
    if (a !== active) { active = a; tagEl.textContent = names[a] || ''; }
    tag.point.set(stations[a].position.x, 5.2, stations[a].position.z); tag.place(S, -40, -10);
    tagEl.style.opacity = d.static ? 0 : 1;
  }
  let last = sec._story || (sec._static ? { static: true } : { q: 0 });
  sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  frame(last);
}
