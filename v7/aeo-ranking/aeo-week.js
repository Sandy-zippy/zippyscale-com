// AEO ranking 05: how a week runs. Own scene (never the hero street or the home board).
// A round plinth holds the client's site as a sitemap. Step by step: a scan sheet crawls it (a blocked page and a
// missing page show up), loose listings snap into one matching row, answer pages rise, then four answer tools check
// in every week. Ends on the real weekly check slide through a circle.
// Borrowed from the clinic builder construction page: one pinned model that changes state per step, then a real picture.
import { THREE, C, hasWebGL, makeScene, box, mat, mesh, pin } from '../js/scene3d.js';
import { clamp, ease } from '../js/core.js';

export default function aeoWeek(host) {
  const sec = host.closest('[data-story]');
  if (!hasWebGL()) { host.classList.add('no-gl'); return; }
  const S = makeScene(host, { fov: 30 });
  const { scene, camera } = S;
  host.classList.add('live');

  // plinth
  const R = 8.4;
  scene.add(mesh(new THREE.CylinderGeometry(R, R, .4, 72).translate(0, -.2, 0), mat('#ffffff'), { edges: true, edgeOpacity: .3 }));
  const ring = mesh(new THREE.TorusGeometry(R - .5, .02, 6, 96).rotateX(Math.PI / 2).translate(0, .01, 0), mat('#b9dcde'), { cast: false });
  scene.add(ring);
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: .13 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = -.41; catcher.receiveShadow = true; scene.add(catcher);

  const layers = [];
  const layer = build => { const g = new THREE.Group(); const mats = []; const m = (c, o = {}) => { const x = mat(c, { ...o, unique: true, transparent: true }); x.userData.base = new THREE.Color(c); mats.push(x); return x; }; const extra = build(g, m) || {}; scene.add(g); const L = { g, mats, ...extra }; layers.push(L); return L; };

  // a page slab: white sheet, coloured header strip, text lines
  const page = (m, w = 1.5, d = 2, head = C.electric) => {
    const p = new THREE.Group();
    p.add(mesh(box(-w / 2, 0, -d / 2, w, .08, d), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
    p.add(mesh(box(-w / 2 + .1, .08, -d / 2 + .1, w - .2, .05, .42), m(head)));
    [.75, 1.0, 1.25, 1.5].forEach((z, i) => p.add(mesh(box(-w / 2 + .12, .08, -d / 2 + z, (w - .3) * (i % 2 ? .62 : .9), .02, .1), m('#c9ceca'), { cast: false })));
    return p;
  };

  // 01 Crawl: the sitemap, a blocked page, a missing page, and a scan sheet
  const L0 = layer((g, m) => {
    const home = page(m, 1.9, 2.4); home.position.set(-3.2, 0, .4); g.add(home);
    const kids = [[-6.2, -3.2], [-4.2, -3.6], [-2.2, -3.6], [-.2, -3.2]];
    kids.forEach(([x, z], i) => {
      const missing = i === 3;
      const k = missing ? new THREE.Group() : page(m, 1.4, 1.8, i === 1 ? C.aqua : C.electric);
      if (missing) { k.add(mesh(box(-.7, 0, -.9, 1.4, .04, 1.8), m(C.aqua, { opacity: .35 }), { edges: true, edgeOpacity: .8, edgeColor: C.electric, cast: false })); }
      k.position.set(x, 0, z); g.add(k);
      g.add(mesh(box(x - .03, .02, z + .9, .06, .03, -1.6 - (z + .9)), m('#9aa3a0'), { cast: false }));
      if (i === 2) { // blocked: a jet bar across the page
        const bar = mesh(box(-.85, .1, -.12, 1.7, .5, .24), m(C.jet)); bar.position.set(x, 0, z); bar.rotation.y = .35; g.add(bar);
      }
    });
    g.add(mesh(box(-6.2, .02, -1.63, 6, .03, .06), m('#9aa3a0'), { cast: false }));
    g.add(mesh(box(-3.23, .02, -1.6, .06, .03, .8), m('#9aa3a0'), { cast: false }));
    const sheetM = m(C.electric, { opacity: .22, side: THREE.DoubleSide, roughness: .3 });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.6), sheetM); sheet.rotation.y = Math.PI / 2; sheet.position.set(-8, 1.3, -1.2);
    g.add(sheet);
    const edge = mesh(box(-.04, 0, -4.5, .08, .08, 9), m(C.electric)); g.add(edge);
    return { sheet, edge };
  });

  // 02 Fix: loose listings snap into one matching row
  const L1 = layer((g, m) => {
    const cards = [];
    const from = [[3.4, 1.6, -3.8, .5], [5.2, .5, -2.6, -.6], [6.6, 2.2, -4.2, .9], [4.4, 1.2, -1.6, -1.1]];
    from.forEach(([x, y, z, r], i) => {
      const c = new THREE.Group();
      c.add(mesh(box(-.7, 0, -.5, 1.4, .07, 1), m('#ffffff'), { edges: true, edgeOpacity: .45 }));
      const band = mesh(box(-.6, .07, -.4, 1.2, .05, .3), m(i % 2 ? '#e3b3a6' : '#c9ceca')); c.add(band);
      c.add(mesh(box(-.6, .07, .05, .9, .02, .1), m('#c9ceca'), { cast: false }));
      c.add(mesh(box(-.6, .07, .25, .6, .02, .1), m('#c9ceca'), { cast: false }));
      const tick = mesh(new THREE.SphereGeometry(.16, 16, 12).translate(.5, .3, .25), m(C.lime)); c.add(tick);
      c.userData = { from: { x, y, z, r }, to: { x: 2.4 + i * 1.6, y: 0, z: -3.4, r: 0 }, band, tick };
      g.add(c); cards.push(c);
    });
    const aqua = new THREE.Color(C.aqua);
    return { cards, aqua };
  });

  // 03 Publish answers: answer pages rise at the front, linked to the home page
  const L2 = layer((g, m) => {
    const ups = [];
    [[-1.4, 2.6], [.6, 3.0], [2.6, 2.8]].forEach(([x, z], i) => {
      const p = page(m, 1.6, 2.1, C.lime); p.position.set(x, 0, z); p.rotation.y = -.1 + i * .08;
      // the question bubble standing on the page
      const q = mesh(box(-.55, .1, -.75, 1.1, .5, .14), m(C.aqua), { edges: true, edgeOpacity: .5 }); p.add(q);
      g.add(p); ups.push(p);
      g.add(mesh(box(-2.3, .02, 1.6, x + 2.3, .03, .06), m('#9aa3a0'), { cast: false }));
    });
    return { ups };
  });

  // 04 Re-check weekly: four answer tools around the rim, lines to the answer pages, a week of check tiles
  const L3 = layer((g, m) => {
    const posts = [[-6.6, 3.4], [-6.9, -1.0], [6.9, .4], [5.8, 4.2]];
    const beams = [];
    posts.forEach(([x, z], i) => {
      g.add(mesh(new THREE.CylinderGeometry(.42, .42, 2.6, 28).translate(x, 1.3, z), m(C.jet, { roughness: .4 })));
      g.add(mesh(new THREE.CylinderGeometry(.46, .46, .22, 28).translate(x, 2.7, z), m(i % 2 ? C.aqua : C.lime)));
      const to = new THREE.Vector3([-1.4, .6, 2.6, .6][i], .6, [2.6, 3.0, 2.8, 3.0][i]);
      const from = new THREE.Vector3(x, 2.4, z);
      const len = from.distanceTo(to);
      const b = mesh(new THREE.CylinderGeometry(.035, .035, len, 8).translate(0, len / 2, 0), m(C.electric), { cast: false });
      b.position.copy(from); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
      b.userData.len = len; g.add(b); beams.push(b);
    });
    const days = [];
    for (let d = 0; d < 7; d++) {
      const a = Math.PI * (.62 + d * .043), r = R - 1.1;
      const t = mesh(box(-.3, 0, -.3, .6, .12, .6), m('#ffffff'), { edges: true, edgeOpacity: .5 });
      t.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); t.rotation.y = -a; g.add(t);
      const on = mesh(box(-.22, .12, -.22, .44, .1, .44), m(d === 6 ? C.lime : C.aqua)); t.add(on); days.push(on);
    }
    return { beams, days };
  });

  const tagEl = document.createElement('span'); tagEl.className = 'tag tag--on scene-tag'; tagEl.setAttribute('aria-hidden', 'true');
  const anchors = [[-3.2, 1.1, -1.2], [4.8, 1.0, -3.4], [.6, 1.4, 3.0], [6.9, 3.4, .4]].map(a => new THREE.Vector3(...a));
  const tag = pin(host, tagEl, anchors[0].clone());
  const names = [...(sec ? sec.querySelectorAll('[data-step] h3') : [])].map(h => h.textContent.trim());
  const finalEl = host.querySelector('.bd-final');
  const center = new THREE.Vector3(0, .5, 0);
  const isPhone = () => S.w < 768;
  const electric = new THREE.Color(C.electric);
  let active = -1;

  function frame(d) {
    const n = layers.length, st = !!d.static, u = st ? 1 : d.q;
    const y = Math.min(u * n, n - .001);
    const az = THREE.MathUtils.degToRad(-28 + u * 34), el = THREE.MathUtils.degToRad(46 - u * 8), dist = (isPhone() ? 42 : 32) - u * 3;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(S.w, S.h, isPhone() ? 0 : -S.w * .19, isPhone() ? S.h * .14 : 0, S.w, S.h);
    layers.forEach((L, i) => {
      const r = st ? 1 : ease(clamp((y - i + .15) / .6));
      L.g.position.y = (1 - r) * (2 + i);
      L.g.visible = r > .01;
      const tint = st ? 0 : (r > 0 ? clamp(1 - Math.max(0, y - i - .85) / .35) : 0);
      L.mats.forEach(mt => { mt.color.copy(mt.userData.base).lerp(electric, tint * .35); if (mt.userData.op === undefined) mt.userData.op = mt.opacity; mt.opacity = r * mt.userData.op; });
    });
    // step motions, each driven by its own local progress
    const f = i => st ? 1 : ease(clamp(y - i));
    const f0 = f(0); L0.sheet.position.x = -8 + f0 * 9.5; L0.edge.position.x = L0.sheet.position.x; L0.sheet.visible = L0.edge.visible = f0 < .98;
    const f1 = f(1);
    L1.cards.forEach((c, i) => {
      const k = clamp(f1 * 1.4 - i * .12), a = c.userData.from, b = c.userData.to;
      c.position.set(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k); c.rotation.y = a.r * (1 - k);
      c.userData.band.material.color.copy(c.userData.band.material.userData.base).lerp(L1.aqua, k);
      c.userData.tick.visible = k > .95;
    });
    const f2 = f(2); L2.ups.forEach((p, i) => { const k = clamp(f2 * 1.5 - i * .2); p.position.y = (1 - k) * -.6; p.scale.setScalar(.7 + .3 * k); });
    const f3 = f(3);
    L3.beams.forEach((b, i) => { const k = clamp(f3 * 1.6 - i * .15); b.scale.set(1, Math.max(.001, k), 1); });
    L3.days.forEach((t, i) => { t.visible = f3 * 7.5 > i; });
    S.render();
    const a = Math.min(n - 1, Math.max(0, Math.floor(y)));
    if (a !== active) { active = a; tagEl.textContent = names[a] || ''; }
    tag.point.copy(anchors[a]).setY(anchors[a].y + layers[a].g.position.y);
    { const [px, py, pz] = S.project(tag.point); const x = Math.min(Math.max(8, px + (-30)), S.w - tagEl.offsetWidth - 8); tagEl.style.transform = `translate(${x.toFixed(1)}px, ${(py + (-40)).toFixed(1)}px)`; tagEl.style.visibility = pz > 1 ? "hidden" : ""; }
    const fin = st ? 0 : ease(clamp(((d.p || 0) - .845) / .11));
    host.style.setProperty('--tag', ((st ? 0 : clamp((y - .05) / .3)) * (1 - fin)).toFixed(3));
    if (finalEl) {
      const [cx, cy] = S.project(center);
      finalEl.style.setProperty('--f', fin.toFixed(3));
      finalEl.style.setProperty('--fx', `${clamp(cx / S.w * 100, 20, 80).toFixed(1)}%`);
      finalEl.style.setProperty('--fy', `${clamp(cy / S.h * 100, 20, 80).toFixed(1)}%`);
      finalEl.style.visibility = fin > .001 ? 'visible' : 'hidden';
    }
  }
  let last = sec && sec._static ? { static: true } : (sec && sec._story) || { q: 0, p: 0 };
  sec && sec.addEventListener('story', e => { last = e.detail; frame(last); });
  addEventListener('resize', () => frame(last));
  frame(last);
}
