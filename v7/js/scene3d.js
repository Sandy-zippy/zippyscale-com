// 3D scene helper on the local three.js (r170). Used by js/scenes/*.js.
// makeScene(host) -> { THREE, renderer, scene, camera, resize(), render(), project(v), dispose() }
// Box geometry helpers place boxes by their corner (x, y, z, w, h, d), like a floor plan.
import * as THREE from './three.module.min.js';
export { THREE };

export const C = { aqua: '#85CED1', cloud: '#F0EEE9', electric: '#2F5BFF', lime: '#D6E164', jet: '#0A0A0A' };

export function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

export function makeScene(host, { fov = 30, shadows = true, exposure = 1.05 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 768 ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, .1, 400);
  scene.add(new THREE.HemisphereLight('#ffffff', '#9fc3c5', 1.55));
  const sun = new THREE.DirectionalLight('#fff6ea', 2.4);
  sun.position.set(-14, 22, 12); sun.castShadow = shadows;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 80 });
  sun.shadow.bias = -3e-4; sun.shadow.normalBias = .02;
  scene.add(sun);
  let W = 1, H = 1;
  const api = {
    THREE, renderer, scene, camera, canvas, sun,
    get w() { return W; }, get h() { return H; },
    resize() { const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); },
    render() { renderer.render(scene, camera); },
    project(v) { const p = v.clone().project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; },
    dispose() { renderer.dispose(); scene.traverse(o => { o.geometry && o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { m.map && m.map.dispose(); m.dispose(); }); }); },
  };
  api.resize();
  addEventListener('resize', () => api.resize());
  return api;
}

// A box with its corner at (x, y, z).
export function box(x, y, z, w, h, d) { const g = new THREE.BoxGeometry(w, h, d); g.translate(x + w / 2, y + h / 2, z + d / 2); return g; }

const matCache = new Map();
export function mat(color, o = {}) {
  const { unique, ...p } = o; const k = color + JSON.stringify(p);
  if (!unique && matCache.has(k)) return matCache.get(k);
  const m = new THREE.MeshStandardMaterial({ color, roughness: .82, metalness: 0, ...p });
  if (!unique) matCache.set(k, m); return m;
}

// Mesh from geometry with shadows, optional thin edge lines (architectural model look).
export function mesh(geo, material, { edges = false, edgeColor = C.jet, edgeOpacity = .28, cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, material); m.castShadow = cast; m.receiveShadow = receive;
  if (edges) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: edgeOpacity })); m.add(l); }
  return m;
}

// Image texture (sRGB). Resolves when loaded so the first frame is not blank.
export function texture(url) {
  return new Promise(res => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, () => res(null)));
}

// HTML label pinned to a 3D point. Call place(api) every frame.
export function pin(host, el, point) {
  el.classList.add('scene-label'); host.appendChild(el);
  return { el, point, place(api, dx = 0, dy = 0) { const [x, y, z] = api.project(point); el.style.transform = `translate(${(x + dx).toFixed(1)}px, ${(y + dy).toFixed(1)}px)`; el.style.visibility = z > 1 ? 'hidden' : ''; } };
}

// Seeded random so the city looks the same on every load.
export function rng(seed = 7) { let s = seed; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; }

export const smooth = t => t * t * (3 - 2 * t);
export const mix = (a, b, t) => a + (b - a) * t;
