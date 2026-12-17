import * as THREE from './three.module.min.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = v => Math.max(0, Math.min(1, v));
const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 4);

/* =====================================================================
   HERO: the line from a stranger to a booked call.
   Eight real pieces lie flat on an Aqua board like a plan. Scrolling
   walks you down the line: each piece stands up as you reach it.
   Still at rest; moves only on scroll; reduced motion jumps stop to stop.
   ===================================================================== */
const STOPS = [
  { svc: 'AEO ranking', t: 'They ask an AI who to call.', p: 'Your name is in the answer, with your own site and your reviews as the sources.' },
  { svc: 'Social media, creatives, Facebook ads', t: 'An ad shows what they already picture.', p: 'Made in the angles they stop for, and judged by calls, not likes.' },
  { svc: 'Google ads, landing pages, website', t: 'They search. You come up first.', p: 'Then the page keeps the ad\u2019s promise, with one button worth pressing.' },
  { svc: 'AI automations', t: 'A reply before they put the phone down.', p: 'Late enquiries get an answer and a booking link straight away.' },
  { svc: 'The point of all of it', t: 'A call on your calendar.', p: 'A clinic, a studio, a builder, a realtor: the line is the same, and we run all of it.' },
];

const C = { aqua: '#85CED1', cloud: '#F0EEE9', electric: '#2F5BFF', lime: '#D6E164', jet: '#0A0A0A' };
const TW = 1000, TH = 1250; // texture size, 4:5
const F = (w, s) => `${w} ${s}px "Instrument Sans", system-ui, sans-serif`;
const M = s => `500 ${s}px "IBM Plex Mono", monospace`;

function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); }
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function wrap(g, text, x, y, maxW, lh) {
  const words = text.split(' '); let line = '', yy = y;
  for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, yy); line = w; yy += lh; } else line = t; }
  if (line) g.fillText(line, x, yy); return yy;
}
function cover(g, img, x, y, w, h, ax = 0.5, ay = 0.5) {
  const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s;
  g.drawImage(img, (img.width - sw) * ax, (img.height - sh) * ay, sw, sh, x, y, w, h);
}
function base(bg) {
  const c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d');
  rr(g, 0, 0, TW, TH, 44); g.fillStyle = bg; g.fill(); g.save(); rr(g, 0, 0, TW, TH, 44); g.clip();
  return { c, g };
}
function bars(g, x, y, ws, col) { g.fillStyle = col; ws.forEach((w, i) => { rr(g, x, y + i * 34, w, 16, 8); g.fill(); }); }

function tag(g, text, dark) {
  g.font = M(24); const w = g.measureText(text).width + 40;
  rr(g, TW - 70 - w, 64, w, 52, 26); g.fillStyle = dark ? 'rgba(240,238,233,.14)' : 'rgba(10,10,10,.08)'; g.fill();
  g.fillStyle = dark ? 'rgba(240,238,233,.8)' : 'rgba(10,10,10,.7)'; g.fillText(text, TW - 70 - w + 20, 99);
}
const DRAW = [
  // 0 AEO answer, for a clinic
  async () => {
    const { c, g } = base(C.cloud);
    g.fillStyle = C.jet; g.font = M(26); g.fillText('ASK AI', 70, 100); tag(g, 'DENTAL CLINIC');
    g.font = F(600, 44); rr(g, 230, 160, 700, 170, 34); g.fillStyle = C.jet; g.fill();
    g.fillStyle = C.cloud; wrap(g, 'Who\u2019s a good family dentist near me, open Saturdays?', 270, 230, 630, 52);
    g.fillStyle = C.jet; g.font = F(400, 38); wrap(g, 'A few clinics come up often in reviews and local listings:', 70, 420, 860, 50);
    rr(g, 70, 510, 860, 150, 26); g.fillStyle = C.lime; g.fill();
    g.fillStyle = C.jet; g.font = F(600, 50); g.fillText('Your clinic', 110, 578);
    g.font = F(400, 32); g.fillText('Saturday hours, families welcome, great reviews', 110, 628);
    [700, 860].forEach(y => { rr(g, 70, y, 860, 130, 26); g.fillStyle = 'rgba(10,10,10,.06)'; g.fill(); bars(g, 110, y + 42, [380, 520], 'rgba(10,10,10,.2)'); });
    g.font = M(26); let x = 70; ['yourclinic.ca', 'reviews', 'local listing'].forEach(t => { const w = g.measureText(t).width + 44; rr(g, x, 1050, w, 64, 32); g.strokeStyle = 'rgba(10,10,10,.35)'; g.lineWidth = 3; g.stroke(); g.fillStyle = C.jet; g.fillText(t, x + 22, 1092); x += w + 16; });
    g.restore(); return c;
  },
  // 1 feed ad, for a pet robot startup (the client's own product shot)
  async () => {
    const { c, g } = base('#ffffff'); const im = await loadImg('img/pet-eyes.webp');
    g.fillStyle = C.aqua; g.beginPath(); g.arc(100, 95, 42, 0, 7); g.fill();
    g.fillStyle = C.jet; g.font = F(600, 36); g.fillText('Pet robot startup', 162, 90); g.font = F(400, 28); g.fillStyle = 'rgba(10,10,10,.6)'; g.fillText('Sponsored', 162, 128);
    g.fillStyle = C.jet; g.font = F(400, 34); wrap(g, 'You leave. They wonder if you\u2019re coming back.', 60, 220, 880, 44);
    if (im) cover(g, im, 0, 320, TW, 760, 0.5, 0.5);
    g.fillStyle = '#efeee9'; g.fillRect(0, 1080, TW, 170);
    g.fillStyle = C.jet; g.font = F(600, 36); g.fillText('Pre-order now', 60, 1178);
    rr(g, 660, 1125, 280, 84, 14); g.fillStyle = 'rgba(10,10,10,.1)'; g.fill(); g.fillStyle = C.jet; g.font = F(600, 32); g.fillText('Learn more', 712, 1178);
    g.restore(); return c;
  },
  // 2 search result, for an interior studio
  async () => {
    const { c, g } = base('#ffffff');
    tag(g, 'INTERIOR STUDIO');
    rr(g, 60, 160, 880, 110, 55); g.strokeStyle = 'rgba(10,10,10,.25)'; g.lineWidth = 4; g.stroke();
    g.fillStyle = C.jet; g.font = F(400, 38); g.fillText('interior designer for a small condo', 120, 228);
    g.strokeStyle = C.jet; g.lineWidth = 5; g.beginPath(); g.arc(872, 208, 18, 0, 7); g.stroke(); g.beginPath(); g.moveTo(885, 222); g.lineTo(902, 240); g.stroke();
    rr(g, 40, 320, 920, 440, 28); g.fillStyle = 'rgba(133,206,209,.28)'; g.fill();
    g.fillStyle = C.jet; g.font = F(600, 28); g.fillText('Sponsored', 80, 386);
    g.font = F(400, 30); g.fillStyle = 'rgba(10,10,10,.7)'; g.fillText('yourstudio.ca', 80, 432);
    g.fillStyle = C.electric; g.font = F(600, 50); wrap(g, 'Condo interiors, planned with you in one visit', 80, 510, 840, 60);
    g.fillStyle = C.jet; g.font = F(400, 33); wrap(g, 'See finished rooms, then book a design call at a time that suits you.', 80, 638, 840, 44);
    [830, 1040].forEach(y => { bars(g, 80, y, [300], 'rgba(10,10,10,.22)'); bars(g, 80, y + 50, [700, 620, 480], 'rgba(10,10,10,.1)'); });
    g.restore(); return c;
  },
  // 3 instant reply, for a realtor
  async () => {
    const { c, g } = base(C.jet);
    g.fillStyle = 'rgba(240,238,233,.6)'; g.font = M(26); g.fillText('LATE TONIGHT', 70, 100); tag(g, 'REALTOR', true);
    rr(g, 70, 160, 720, 230, 40); g.fillStyle = '#262626'; g.fill();
    g.fillStyle = C.cloud; g.font = F(400, 38); wrap(g, 'Hi, is the two-bedroom still available? Could I see it this weekend?', 110, 232, 640, 50);
    rr(g, 230, 440, 700, 420, 40); g.fillStyle = C.aqua; g.fill();
    g.fillStyle = C.jet; g.font = F(400, 38); wrap(g, 'Hi! It is. Saturday and Sunday both work. Pick a time here and you\u2019re booked:', 270, 512, 620, 50);
    rr(g, 270, 740, 300, 82, 41); g.fillStyle = C.jet; g.fill(); g.fillStyle = C.cloud; g.font = F(600, 34); g.fillText('Pick a time', 318, 794);
    g.fillStyle = 'rgba(240,238,233,.6)'; g.font = M(26); g.fillText('SENT AUTOMATICALLY', 520, 920);
    rr(g, 70, 990, 560, 150, 40); g.fillStyle = '#262626'; g.fill();
    g.fillStyle = C.cloud; g.font = F(400, 38); g.fillText('Perfect, thank you!', 110, 1080);
    g.restore(); return c;
  },
  // 4 booked
  async () => {
    const { c, g } = base(C.cloud);
    g.fillStyle = C.jet; g.font = F(600, 64); g.fillText('Booked.', 70, 140);
    g.font = F(400, 34); g.fillStyle = 'rgba(10,10,10,.7)'; g.fillText('New call on your calendar', 70, 196);
    const days = ['M', 'T', 'W', 'T', 'F']; const x0 = 70, cw = 172;
    g.font = M(28); days.forEach((d, i) => { g.fillStyle = C.jet; g.fillText(d, x0 + i * cw + 70, 290); });
    for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { rr(g, x0 + i * cw + 6, 320 + j * 120, cw - 12, 108, 14); g.fillStyle = (i * 7 + j * 3) % 5 === 0 ? 'rgba(10,10,10,.14)' : 'rgba(10,10,10,.05)'; g.fill(); }
    rr(g, x0 + 3 * cw + 6, 320 + 2 * 120, cw - 12, 228, 14); g.fillStyle = C.lime; g.fill(); g.strokeStyle = C.jet; g.lineWidth = 4; g.stroke();
    rr(g, 70, 1060, 860, 130, 24); g.fillStyle = C.jet; g.fill();
    g.fillStyle = C.cloud; g.font = F(600, 40); g.fillText('Discovery call', 110, 1120); g.font = F(400, 30); g.fillStyle = 'rgba(240,238,233,.75)'; g.fillText('Thursday morning, confirmed', 110, 1165);
    g.restore(); return c;
  },
];

const hero = document.getElementById('hero');
const canvas = document.getElementById('gl');
const heroCopy = document.getElementById('heroCopy');
const stop = document.getElementById('stop'), stopSvc = document.getElementById('stopSvc'), stopT = document.getElementById('stopT'), stopP = document.getElementById('stopP');
const ticks = document.getElementById('ticks');
STOPS.forEach(() => ticks.insertAdjacentHTML('beforeend', '<li></li>'));
const tickEls = [...ticks.children];

let renderer, scene, camera, cards = [], line, route, lineCount = 0, ready = false, mob = false;
const CW = 2.0, CH = 2.5;

function cardPos(i) {
  const x = mob ? (i % 2 ? 2.0 : 0) : (i % 2 ? 2.7 : 0);
  const z = -i * (mob ? 3.3 : 3.1);
  const ry = i % 2 ? 0.22 : -0.22;
  return { x, z, ry };
}

function shadowTex() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
}

async function initGL() {
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); }
  catch (e) { hero.classList.add('no-gl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
  scene = new THREE.Scene(); scene.background = new THREE.Color(C.aqua);
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  window.__app = { renderer, scene, camera };
  try { await Promise.all([document.fonts.load(F(600, 40)), document.fonts.load(F(400, 40)), document.fonts.load(M(26))]); } catch (e) {}
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const sh = shadowTex();
  const plane = new THREE.PlaneGeometry(1, 1);
  const canvases = await Promise.all(DRAW.map(d => d()));
  canvases.forEach((cv, i) => {
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = aniso; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
    const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.FrontSide });
    const mesh = new THREE.Mesh(plane, mat); mesh.scale.set(CW, CH, 1); mesh.position.y = CH / 2;
    const back = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ color: 0xe4e1da, side: THREE.BackSide })); back.scale.set(CW * 0.985, CH * 0.985, 1); back.position.y = CH / 2;
    const grp = new THREE.Group(); grp.rotation.order = 'YXZ'; grp.add(mesh); grp.add(back); scene.add(grp);
    const shadow = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ color: 0x0a0a0a, alphaMap: sh, transparent: true, opacity: 0.2, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.renderOrder = -1; scene.add(shadow);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.11, 32), new THREE.MeshBasicMaterial({ color: C.jet }));
    dot.rotation.x = -Math.PI / 2; scene.add(dot);
    cards.push({ grp, shadow, dot });
  });
  layout();
  addEventListener('resize', () => { layout(); render(); });
  ready = true; render();
}

function layout() {
  mob = innerWidth < 700 || (innerWidth <= 1000 && innerHeight > innerWidth * 1.1);
  cards.forEach((cd, i) => {
    const { x, z, ry } = cardPos(i); cd.x = x; cd.z = z; cd.ry = ry;
    cd.grp.position.set(x, 0, z); cd.grp.rotation.y = ry;
    cd.dot.position.set(x + Math.sin(ry) * 0.45, 0.004, z + Math.cos(ry) * 0.45);
  });
  // the line: a jet tube on the floor, through the front of every card
  if (line) { scene.remove(line); scene.remove(route); line.geometry.dispose(); route.geometry.dispose(); }
  const pts = cards.map(cd => new THREE.Vector3(cd.dot.position.x, 0.003, cd.dot.position.z));
  pts.unshift(pts[0].clone().add(new THREE.Vector3(-0.8, 0, 1.6)));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const geo = new THREE.TubeGeometry(curve, 500, 0.02, 6, false);
  line = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: C.jet })); scene.add(line);
  route = new THREE.Mesh(new THREE.TubeGeometry(curve, 500, 0.012, 5, false), new THREE.MeshBasicMaterial({ color: C.jet, transparent: true, opacity: 0.22, depthWrite: false })); route.renderOrder = -2; scene.add(route);
  lineCount = geo.index.count;
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mob ? 44 : 30; camera.updateProjectionMatrix();
}

function heroP() { const r = hero.getBoundingClientRect(); return clamp01(-r.top / (r.height - innerHeight)); }

// camera poses
function overview(end) {
  // centre of the line, then a vantage behind and above it
  const n = cards.length, zc = -(n - 1) * (mob ? 3.3 : 3.1) / 2;
  const mid = mob ? new THREE.Vector3(1.0, 0, zc - 0.6) : new THREE.Vector3(1.35, 0, zc);
  const pos = mob ? new THREE.Vector3(3.8, 18, zc + 15) : new THREE.Vector3(-5.6, 11.5, zc + 14.5);
  if (end) { pos.set(mob ? 4.2 : -5.6, mob ? 19 : 9.6, zc + (mob ? 16 : 17.5)); mid.set(mob ? 0.8 : 1.4, 0.9, zc + (mob ? 0 : 0.2)); }
  return { pos, tgt: mid };
}
function cardPose(i) {
  const cd = cards[i]; const tH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const N = new THREE.Vector3(Math.sin(cd.ry), 0, Math.cos(cd.ry));
  const D = mob ? Math.max(CH / (0.46 * 2 * tH), CW / (0.74 * 2 * tH * camera.aspect)) : CH / (0.66 * 2 * tH);
  const tgt = new THREE.Vector3(cd.x, CH * 0.5, cd.z);
  const pos = tgt.clone().addScaledVector(N, D); pos.y += 0.55;
  return { pos, tgt };
}
const N = STOPS.length;
// progress map: [0,a) overview hold; [a,b) fly to card 0; [b,c) walk; [c,1] pull back
const A = 0.07, B = 0.17, Cc = 0.86;
let lastStop = -2;
function render() {
  if (!ready) return;
  let p = heroP();
  let k; // continuous stop index: -1 = overview, 0..N-1 = cards, N = end view
  if (p < A) k = -1;
  else if (p < B) k = -1 + (p - A) / (B - A);
  else if (p < Cc) { const u = (p - B) / (Cc - B) * (N - 1); const i = Math.floor(u), f = u - i; k = i + clamp01((f - 0.42) / 0.58); }
  else k = (N - 1) + clamp01((p - Cc) / (1 - Cc - 0.04));
  if (RM) k = Math.round(k);
  // camera
  let pose;
  if (k <= 0) { const a = overview(false), b = cardPose(0), t = easeIO(k + 1); pose = { pos: a.pos.clone().lerp(b.pos, t), tgt: a.tgt.clone().lerp(b.tgt, t) }; }
  else if (k >= N - 1) { const a = cardPose(N - 1), b = overview(true), t = easeIO(k - (N - 1)); pose = { pos: a.pos.clone().lerp(b.pos, t), tgt: a.tgt.clone().lerp(b.tgt, t) }; }
  else { const i = Math.floor(k), t = easeIO(k - i), a = cardPose(i), b = cardPose(i + 1); pose = { pos: a.pos.clone().lerp(b.pos, t), tgt: a.tgt.clone().lerp(b.tgt, t) }; const arc = Math.sin(t * Math.PI); pose.pos.y += arc * 0.6; pose.pos.z += arc * 1.4; }
  camera.position.copy(pose.pos); camera.lookAt(pose.tgt);
  // composition: subject to the right (desktop) or lower (phone) of the copy
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const endT = clamp01(k - (N - 1));
  const intro = clamp01(-k), tab = mob && w > 600;
  if (mob) camera.setViewOffset(w, h, tab ? -w * 0.2 * intro : 0, -h * ((0.16 - endT * 0.04) * (1 - intro) + (tab ? 0.27 : 0.235) * intro), w, h);
  else camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
  // cards stand up as you reach them
  cards.forEach((cd, i) => {
    const endT2 = clamp01(k - (N - 1));
    const rise = easeOut(clamp01((k - i + 0.6) / 0.6)), fall = i < N - 1 ? 1 - easeIO(clamp01((k - i - 0.3) / 0.5)) : 1;
    const s = Math.max(rise * fall, easeIO(clamp01((endT2 - 0.15 - i * 0.07) / 0.45)));
    cd.grp.rotation.x = -Math.PI / 2 * (1 - s);
    const lift = 0.002 + 0.001 * i; cd.grp.position.y = lift * (1 - s);
    // shadow: card footprint when flat, short soft pool when standing
    const ry = cd.ry, fx = Math.sin(ry), fz = Math.cos(ry);
    const back = (1 - s) * CH / 2 + s * 0.3;
    cd.shadow.position.set(cd.x - fx * back + 0.06 * (1 - s), 0.001, cd.z - fz * back + 0.06 * (1 - s));
    cd.shadow.rotation.z = ry;
    cd.shadow.scale.set(CW * (1.12 + 0.12 * s), (1 - s) * CH * 1.1 + s * 0.9, 1);
    cd.shadow.material.opacity = 0.1 + 0.12 * s;
  });
  // the line draws itself up to where you are
  const reach = clamp01((k + 1.15) / N);
  line.geometry.setDrawRange(0, Math.floor(lineCount * Math.min(1, reach) / 3) * 3);
  renderer.render(scene, camera);
  // overlay text
  const hc = clamp01(1 - (k + 1) / 0.25);
  heroCopy.style.opacity = hc; heroCopy.style.visibility = hc < 0.02 ? 'hidden' : 'visible';
  const near = Math.round(Math.max(0, Math.min(N - 1, k)));
  const dist = Math.abs(k - near);
  let so = k < -0.25 ? 0 : clamp01(1 - (dist - 0.3) / 0.17);
  if (k > N - 1) so = 1;
  if (near !== lastStop) { lastStop = near; const s = STOPS[near]; stopSvc.textContent = s.svc; stopT.textContent = s.t; stopP.textContent = s.p; tickEls.forEach((t, j) => t.classList.toggle('on', j <= near)); }
  stop.style.opacity = so; stop.style.visibility = so < 0.02 ? 'hidden' : 'visible';
  ticks.classList.toggle('show', k > -0.5 && k < N - 0.8);
}

/* ---------- nav colour by section ---------- */
const nav = document.getElementById('nav');
const darkSecs = [...document.querySelectorAll('#work, #results, .foot')];
function navTone() {
  const y = 36; let dark = false;
  for (const s of darkSecs) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) dark = true; }
  nav.classList.toggle('dark', dark);
  const hr = hero.getBoundingClientRect(); const inHero = hr.bottom > y;
  nav.classList.toggle('solid', !inHero);
  nav.classList.toggle('aq', !inHero && (() => { const r = document.getElementById('how').getBoundingClientRect(); return r.top <= y && r.bottom > y; })());
}

/* ---------- results: 912 calls as 912 dots, drawn once ---------- */
const dots = document.getElementById('dots');
function drawDots(frac) {
  const r = dots.getBoundingClientRect(); if (r.width < 80 || r.height < 80) return; const dpr = Math.min(devicePixelRatio || 1, 2);
  dots.width = Math.round(r.width * dpr); dots.height = Math.round(r.height * dpr);
  const g = dots.getContext('2d'); g.scale(dpr, dpr);
  const pad = Math.max(22, Math.min(32, r.width * 0.06)); const W = r.width - pad * 2, H = r.height - pad - 24;
  // 912 = 38 x 24 grid
  const cols = 38, rows = 24; const step = Math.min(W / cols, H / rows); const rad = Math.max(0.5, step * 0.32);
  const n = Math.floor(912 * frac);
  for (let i = 0; i < 912; i++) {
    const cx = pad + (i % cols) * step + step / 2, cy = pad + Math.floor(i / cols) * step + step / 2;
    g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fillStyle = i < n ? C.aqua : 'rgba(240,238,233,.12)'; g.fill();
  }
}
let dotsDone = false;
function playDots() {
  if (dotsDone) return; dotsDone = true;
  if (RM) { drawDots(1); return; }
  const t0 = performance.now(), dur = 1400;
  const step = now => { const t = clamp01((now - t0) / dur); drawDots(easeOut(t)); if (t < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
drawDots(0);
addEventListener('resize', () => drawDots(dotsDone ? 1 : 0));

/* ---------- automation flow: one lead travels the graph once ---------- */
const flow = document.getElementById('flow'), token = document.getElementById('token');
const wires = flow.querySelector('.wires');
const nodeBox = n => { const f = flow.getBoundingClientRect(), r = flow.querySelector('.' + n).getBoundingClientRect();
  return { l: r.left - f.left, r: r.right - f.left, t: r.top - f.top, b: r.bottom - f.top, cx: (r.left + r.right) / 2 - f.left, cy: (r.top + r.bottom) / 2 - f.top }; };
const curve = (a, b) => { const mx = (a[0] + b[0]) / 2; return `M${a[0]} ${a[1]} C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`; };
function drawWires() {
  if (innerWidth <= 600) { wires.innerHTML = ''; return; }
  const B = {}; ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7'].forEach(n => B[n] = nodeBox(n));
  const R = n => [B[n].r, B[n].cy], L = n => [B[n].l, B[n].cy];
  const y45 = B.n4.b - 9, n4n5 = `M${B.n4.l} ${y45} H${B.n5.cx + 14} Q${B.n5.cx} ${y45} ${B.n5.cx} ${y45 + 14} V${B.n5.t}`;
  const d = [curve(R('n1'), L('n2')), curve(R('n2'), L('n3')), curve(R('n2'), [B.n4.l, B.n4.cy - 8]), n4n5, curve(R('n5'), L('n6')), curve(R('n5'), L('n7'))];
  wires.setAttribute('viewBox', `0 0 ${flow.clientWidth} ${flow.clientHeight}`);
  wires.innerHTML = d.map(p => `<path d="${p}"/>`).join('');
}
drawWires(); addEventListener('resize', drawWires); document.fonts && document.fonts.ready.then(drawWires);
function playToken() {
  if (RM || innerWidth <= 600) return;
  const segs = [...wires.querySelectorAll('path')].filter((_, i) => i === 0 || i === 2 || i === 3 || i === 4);
  const pts = [];
  segs.forEach(p => { const L = p.getTotalLength(); for (let i = 0; i <= 12; i++) { const q = p.getPointAtLength(L * i / 12); pts.push(q); } });
  const kf = pts.map(q => ({ transform: `translate(${q.x}px, ${q.y}px)`, opacity: 1 }));
  kf[0].opacity = 0; kf[kf.length - 1].opacity = 0;
  token.animate(kf, { duration: 3200, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
}

/* ---------- results bars + one-time triggers ---------- */
const costCard = document.querySelector('.rc-cost');
if (!RM) costCard.classList.add('anim');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target);
  if (e.target.id === 'dots') playDots();
  else if (e.target === costCard) costCard.classList.add('in');
  else if (e.target === flow) playToken();
}), { threshold: 0.2 });
[dots, costCard, flow].forEach(el => io.observe(el));

/* ---------- scroll loop: work only when the page moves ---------- */
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { ticking = false; const r = hero.getBoundingClientRect(); if (r.bottom > 0) render(); navTone(); });
}
addEventListener('scroll', onScroll, { passive: true });
initGL().then(() => { window.__ready = true; });
navTone();
window.__render = render;
