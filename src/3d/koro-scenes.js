/* ==========================================================================
   Kōro — scènes d'ambiance (une par son), rendues une seule fois en image fixe.
   Tout est généré en code : aucun modèle, aucune photo, aucune licence tierce.

   renderScene({ width, height, scene }) → image JPEG (data URL)
     scene : cafe | fire | study | room | plane | train | under | aurora |
             temple | cosmos | dunes | sea | pink | snow
   Le moteur WebGL est créé, utilisé une fois, puis libéré : rien ne tourne ensuite.
   ========================================================================== */
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

/* ---------- hasard et bruit reproductibles ---------- */
const rnd = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fb = (x, y, o = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vn(x * f, y * f); f *= 2.03; a *= 0.5; } return s; };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const D2R = Math.PI / 180;

/* ---------- textures dessinées ---------- */
const ctex = (w, h, draw, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const ptex = (w, h, fn, srgb = true) => ctex(w, h, (x) => { const im = x.createImageData(w, h), d = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = fn(i / w, j / h), k = (j * w + i) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = c.length > 3 ? c[3] : 255; }
  x.putImageData(im, 0, 0); }, srgb);
const glow = () => ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,.5)'); g.addColorStop(0.55, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
const bokeh = () => ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(0.7, 'rgba(255,255,255,.58)'); g.addColorStop(0.86, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); });
const flameT = () => ctex(64, 128, (x) => { const g = x.createRadialGradient(32, 92, 2, 32, 80, 60);
  g.addColorStop(0, 'rgba(255,250,225,1)'); g.addColorStop(0.25, 'rgba(255,200,110,.9)'); g.addColorStop(0.55, 'rgba(255,120,40,.45)'); g.addColorStop(1, 'rgba(200,50,10,0)');
  x.fillStyle = g; x.beginPath(); x.moveTo(32, 2); x.bezierCurveTo(56, 50, 62, 90, 32, 126); x.bezierCurveTo(2, 90, 8, 50, 32, 2); x.fill(); });
const wood = (base, dark, seed = 3, planks = 5, rot = false) => ptex(512, 512, (u, v) => {
  if (rot) [u, v] = [v, u];
  const p = Math.floor(v * planks), pv = v * planks - p, o = h2(p, seed) * 40;
  const ring = Math.sin((fb(u * 3 + o, pv * 0.6 + o, 3) * 9 + pv * 2) * 6.2832) * 0.5 + 0.5;
  const g = fb(u * 40 + o, pv * 2.2, 2) * 0.5 + ring * 0.35 + h2(p, seed + 1) * 0.25;
  const seam = pv < 0.012 || pv > 0.988 ? 0.45 : 1;
  return [0, 1, 2].map((i) => (base[i] + (dark[i] - base[i]) * g) * seam);
});

/* ---------- petits outils de scène ---------- */
const sprite = (scene, map, color, x, y, z, s, o = 1, add = true, sy) => {
  const m = new THREE.SpriteMaterial({ map, color, transparent: true, opacity: o, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: false, fog: false });
  const p = new THREE.Sprite(m); p.position.set(x, y, z); p.scale.set(s, sy || s, 1); scene.add(p); return p; };
const mesh = (scene, geo, mat, x = 0, y = 0, z = 0, cast = true, recv = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = recv; scene.add(m); return m; };
const std = (color, roughness = 0.8, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const fitFov = (base, a) => a >= 1.3 ? base : Math.min(74, 2 * Math.atan(Math.tan(base * D2R / 2) * Math.pow(1.45 / a, 0.62)) / D2R);
const look = (cam, a, fov, p, t) => { cam.fov = fitFov(fov, a); cam.position.set(...p); cam.lookAt(...t); cam.updateProjectionMatrix(); };
const sunDir = (elev, az) => new THREE.Vector3().setFromSphericalCoords(1, (90 - elev) * D2R, az * D2R);
const addSky = (S, o) => {
  const sky = new Sky(); sky.scale.setScalar(4000); const u = sky.material.uniforms;
  u.turbidity.value = o.turbidity ?? 8; u.rayleigh.value = o.rayleigh ?? 2; u.mieCoefficient.value = o.mie ?? 0.005; u.mieDirectionalG.value = o.mieG ?? 0.8;
  const sun = sunDir(o.elev, o.az); u.sunPosition.value.copy(sun); S.scene.add(sky);
  if (o.env !== false) { const pm = new THREE.PMREMGenerator(S.renderer), sc = new THREE.Scene(), s2 = new Sky(); s2.scale.setScalar(4000); s2.material = sky.material; sc.add(s2);
    S.scene.environment = pm.fromScene(sc, 0.02).texture; S.envRT = S.scene.environment; pm.dispose(); }
  return sun; };
const stars = (scene, n, r, seed, size = 1.6, minY = 0.02, color = '#ffffff') => {
  const R = rnd(seed), p = new Float32Array(n * 3), c = new Float32Array(n * 3), col = new THREE.Color();
  for (let i = 0; i < n; i++) { const th = R() * 6.2832, y = minY + Math.pow(R(), 0.8) * (1 - minY), s = Math.sqrt(1 - y * y);
    p.set([Math.cos(th) * s * r, y * r, Math.sin(th) * s * r], i * 3); col.set(color).multiplyScalar(0.25 + Math.pow(R(), 3) * 0.95); c.set([col.r, col.g, col.b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false, map: glow(), blending: THREE.AdditiveBlending }));
  scene.add(pts); return pts; };
const terrain = (scene, size, seg, hf, colf, mat = {}) => {
  const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), y = hf(x, z); pos.setY(i, y); col.set(colf(x, y, z), i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  return mesh(scene, g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, ...mat }), 0, 0, 0, false, true); };
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/* fenêtre : mur percé (4 blocs) + croisillons */
const wallWithWindow = (scene, { z, w = 9, h = 5, x0, x1, y0, y1, mat, frame, bars = [], depth = 0.12, cols = [] }) => {
  const add = (cx, cy, sw, sh) => mesh(scene, new THREE.BoxGeometry(sw, sh, depth), mat, cx, cy, z, false, true);
  add((-w / 2 + x0) / 2, h / 2, x0 + w / 2, h); add((x1 + w / 2) / 2, h / 2, w / 2 - x1, h);
  add((x0 + x1) / 2, y0 / 2, x1 - x0, y0); add((x0 + x1) / 2, (y1 + h) / 2, x1 - x0, h - y1);
  const t = 0.05, fr = (cx, cy, sw, sh) => mesh(scene, new THREE.BoxGeometry(sw, sh, depth + 0.04), frame, cx, cy, z + 0.01, false, false);
  fr((x0 + x1) / 2, y0, x1 - x0 + t, t); fr((x0 + x1) / 2, y1, x1 - x0 + t, t); fr(x0, (y0 + y1) / 2, t, y1 - y0 + t); fr(x1, (y0 + y1) / 2, t, y1 - y0 + t);
  for (const by of bars) fr((x0 + x1) / 2, by, x1 - x0, t * 0.6);
  for (const bx of cols) fr(bx, (y0 + y1) / 2, t * 0.6, y1 - y0); };
const ground = (scene, map, rep, mat = {}, size = 30) => { if (map) { map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(rep, rep); }
  const m = mesh(scene, new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map, roughness: 0.85, ...mat }), 0, 0, 0, false, true); m.rotation.x = -Math.PI / 2; return m; };
const candle = (S, x, y, z, h = 0.12, r = 0.03, light = 1.2) => {
  mesh(S.scene, new THREE.CylinderGeometry(r, r, h, 24), std('#efe6d2', 0.55, 0, { emissive: '#ffb360', emissiveIntensity: 0.06 }), x, y + h / 2, z);
  const f = flameT(); sprite(S.scene, f, '#ffd7a0', x, y + h + 0.03, z, 0.035, 1, true, 0.07);
  sprite(S.scene, glow(), '#ff9a3c', x, y + h + 0.03, z, 0.35, 0.35);
  const L = new THREE.PointLight('#ffa257', light, 0, 2); L.position.set(x, y + h + 0.05, z); S.scene.add(L); return L; };

/* ==========================================================================
   Les scènes. Chacune reçoit S = { scene, camera, renderer } et le rapport l/h,
   et peut renvoyer des réglages de finition (halo, vignette, cadre…).
   ========================================================================== */
const SCENES = {
  /* Café : comptoir face à la vitrine, rue mouillée la nuit, lumières floues */
  cafe(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.0; scene.background = new THREE.Color('#06080c');
    look(camera, a, 44, [0, 1.02, 1.2], [0.05, 1.12, -2]);
    const street = ctex(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0a121d'); g.addColorStop(0.6, '#18202b'); g.addColorStop(1, '#221d1a');
      x.fillStyle = g; x.fillRect(0, 0, w, h); const r = rnd(5);
      for (let i = 0; i < 16; i++) { const bw = 50 + r() * 120, bx = r() * w - 40, bh = h * (0.25 + r() * 0.4); x.fillStyle = `rgb(${10 + r() * 10 | 0},${13 + r() * 10 | 0},${20 + r() * 12 | 0})`; x.fillRect(bx, h * 0.64 - bh, bw, bh);
        for (let k = 0; k < 26; k++) { if (r() < 0.5) continue; x.fillStyle = r() < 0.75 ? 'rgba(255,190,110,.55)' : 'rgba(170,200,255,.45)'; x.fillRect(bx + 6 + r() * (bw - 14), h * 0.64 - bh + 8 + r() * (bh - 22), 6, 8); } }
      const g2 = x.createLinearGradient(0, h * 0.64, 0, h); g2.addColorStop(0, '#2a2a30'); g2.addColorStop(1, '#141214'); x.fillStyle = g2; x.fillRect(0, h * 0.64, w, h); });
    mesh(scene, new THREE.PlaneGeometry(18, 9), new THREE.MeshBasicMaterial({ map: street, fog: false }), 0, 2.2, -8, false, false);
    const bk = bokeh(), R = rnd(21), warm = ['#ffb35c', '#ffcf8a', '#ff8a4a', '#ffe0b0'], cool = ['#9cc4ff', '#cfe0ff', '#ff5a4a'];
    for (let i = 0; i < 34; i++) { const z = -3.2 - R() * 4, c = R() < 0.72 ? warm[i % 4] : cool[i % 3];
      sprite(scene, bk, c, (R() - 0.5) * 6.5, 0.95 + Math.pow(R(), 1.6) * 1.5, z, 0.3 + R() * 0.55, 0.1 + R() * 0.2); }
    const gl = glow(); for (let i = 0; i < 70; i++) sprite(scene, gl, '#cfe0ff', (R() - 0.5) * 3.4, 0.85 + R() * 1.8, -2.02, 0.012 + R() * 0.02, 0.35 + R() * 0.3);
    const wallM = std('#2b1f18', 0.92), frameM = std('#14100d', 0.5, 0.3);
    wallWithWindow(scene, { z: -2.1, x0: -1.75, x1: 1.75, y0: 0.82, y1: 2.6, mat: wallM, frame: frameM, bars: [1.95], cols: [0] });
    const wt = wood([118, 78, 50], [62, 38, 24], 4, 4); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(1, 1);
    mesh(scene, new THREE.BoxGeometry(4.2, 0.05, 3.1), std('#ffffff', 0.42, 0, { map: wt }), 0, 0.775, -0.6);
    // tasse, sous-tasse, café, cuillère, carnet
    const cer = new THREE.MeshPhysicalMaterial({ color: '#f1ebe2', roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.15 });
    const cx = 0.17, cz = 0.42, cy = 0.8;
    mesh(scene, lathe([[0, 0], [0.072, 0], [0.078, 0.006], [0.076, 0.011], [0.032, 0.008], [0, 0.008]]), cer, cx, cy, cz);
    mesh(scene, lathe([[0, 0.008], [0.028, 0.008], [0.034, 0.012], [0.041, 0.03], [0.045, 0.06], [0.047, 0.088], [0.044, 0.088], [0.042, 0.06], [0.038, 0.03], [0.03, 0.016], [0, 0.016]]), cer, cx, cy, cz);
    mesh(scene, new THREE.CircleGeometry(0.042, 48).rotateX(-Math.PI / 2), std('#2a1408', 0.18, 0, { emissive: '#1a0a02', emissiveIntensity: 0.3 }), cx, cy + 0.078, cz, false);
    const hdl = mesh(scene, new THREE.TorusGeometry(0.018, 0.0055, 12, 32, Math.PI * 1.1), cer, cx + 0.05, cy + 0.052, cz); hdl.rotation.z = -Math.PI * 0.55;
    const nb = mesh(scene, new THREE.BoxGeometry(0.21, 0.018, 0.29), std('#3c4a52', 0.7), -0.2, cy + 0.009, 0.36); nb.rotation.y = 0.35;
    const pg = mesh(scene, new THREE.BoxGeometry(0.2, 0.006, 0.28), std('#efe8da', 0.9), -0.2, cy + 0.021, 0.36); pg.rotation.y = 0.35;
    const steam = glow(); for (let i = 0; i < 7; i++) sprite(scene, steam, '#ffffff', cx + Math.sin(i * 1.3) * 0.012, cy + 0.12 + i * 0.035, cz, 0.05 + i * 0.01, 0.07 - i * 0.007, false, 0.1);
    // suspensions
    for (const [lx, ly, lz] of [[-0.85, 2.12, -0.95], [0.95, 2.2, -1.35]]) {
      mesh(scene, new THREE.CylinderGeometry(0.004, 0.004, 1.6, 6), std('#111', 0.6), lx, ly + 0.95, lz, false, false);
      mesh(scene, lathe([[0.02, 0.16], [0.05, 0.15], [0.13, 0.05], [0.16, 0], [0.155, 0], [0.125, 0.045], [0.045, 0.14], [0.018, 0.15]]), std('#1f2a24', 0.45, 0.6, { side: THREE.DoubleSide }), lx, ly, lz, false, false);
      mesh(scene, new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff3d8' }), lx, ly + 0.03, lz, false, false);
      sprite(scene, glow(), '#ffb25e', lx, ly - 0.02, lz, 0.9, 0.5);
      const L = new THREE.PointLight('#ffb36b', 4.5, 0, 2); L.position.set(lx, ly - 0.02, lz); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.radius = 4; scene.add(L); }
    scene.add(new THREE.HemisphereLight('#45506a', '#1a120c', 0.5));
    const fill = new THREE.PointLight('#ffcf9a', 0.9, 0, 2); fill.position.set(0.5, 1.15, 1.0); scene.add(fill);
    const d = new THREE.DirectionalLight('#8fb0ff', 0.35); d.position.set(0, 2, -4); scene.add(d);
    return { bloom: 0.5, vignette: 0.55 };
  },

  /* Cheminée : âtre en pierre, bûches, flammes, parquet et tapis */
  fire(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.05; scene.background = new THREE.Color('#0a0605');
    look(camera, a, 46, [0, 1.0, 3.0], [0, 0.85, 0]);
    const bricks = ctex(1024, 1024, (x, w, h) => { x.fillStyle = '#3a2a22'; x.fillRect(0, 0, w, h); const r = rnd(9), bh = 52, bw = 150;
      for (let row = 0; row * bh < h; row++) for (let c = -1; c * bw < w; c++) { const ox = (row % 2) * bw / 2, v = r();
        x.fillStyle = `rgb(${96 + v * 40 | 0},${56 + v * 22 | 0},${42 + v * 16 | 0})`; x.fillRect(c * bw + ox + 4, row * bh + 4, bw - 8, bh - 8);
        x.fillStyle = 'rgba(0,0,0,.12)'; for (let k = 0; k < 12; k++) x.fillRect(c * bw + ox + 4 + r() * (bw - 10), row * bh + 4 + r() * (bh - 10), 3, 3); } });
    bricks.wrapS = bricks.wrapT = THREE.RepeatWrapping; bricks.repeat.set(3, 2);
    const brickM = std('#ffffff', 0.95, 0, { map: bricks });
    // mur et âtre
    mesh(scene, new THREE.BoxGeometry(9, 4.5, 0.2), std('#2a211d', 0.95), 0, 2.25, -0.75, false, true);
    const W = 1.9, H = 1.55, ow = 0.9, oh = 0.75;
    const part = (cx, cy, sw, sh) => mesh(scene, new THREE.BoxGeometry(sw, sh, 0.5), brickM, cx, cy, -0.4, false, true);
    part(-(W / 2 + ow / 2) / 2 - 0.0, H / 2, (W - ow) / 2, H); part((W / 2 + ow / 2) / 2, H / 2, (W - ow) / 2, H); part(0, (oh + H) / 2, ow, H - oh);
    mesh(scene, new THREE.BoxGeometry(ow, oh, 0.05), std('#0b0706', 1), 0, oh / 2, -0.62, false, true);
    mesh(scene, new THREE.BoxGeometry(0.05, oh, 0.45), std('#140c09', 1), -ow / 2 + 0.03, oh / 2, -0.4, false, true);
    mesh(scene, new THREE.BoxGeometry(0.05, oh, 0.45), std('#140c09', 1), ow / 2 - 0.03, oh / 2, -0.4, false, true);
    const mt = wood([92, 58, 36], [48, 28, 18], 8, 2); mesh(scene, new THREE.BoxGeometry(W + 0.3, 0.1, 0.62), std('#ffffff', 0.55, 0, { map: mt }), 0, H + 0.05, -0.36);
    mesh(scene, new THREE.BoxGeometry(W + 0.2, 0.06, 0.7), std('#4a4440', 0.9), 0, 0.03, -0.3);
    // objets sur le manteau
    candle(S, -0.62, H + 0.1, -0.3, 0.16, 0.028, 0.5); candle(S, -0.5, H + 0.1, -0.25, 0.11, 0.026, 0.4);
    [['#5d6b57', 0.05], ['#8a4b3a', 0.04], ['#2f3e4a', 0.045]].forEach(([c, t], i) => mesh(scene, new THREE.BoxGeometry(t, 0.24 - i * 0.02, 0.17), std(c, 0.8), 0.45 + i * 0.052, H + 0.1 + (0.24 - i * 0.02) / 2, -0.3));
    // bûches et flammes
    const bark = std('#2a1a10', 0.95), char = std('#120a07', 1, 0, { emissive: '#ff5a1a', emissiveIntensity: 0.25 });
    const log = (x, y, z, ry, rz, l = 0.62, r = 0.055, m = bark) => { const g = mesh(scene, new THREE.CylinderGeometry(r, r * 1.05, l, 14), m, x, y, z); g.rotation.set(0, ry, Math.PI / 2 + rz); };
    log(0, 0.12, -0.42, 0.15, 0); log(0, 0.2, -0.38, -0.25, 0.04, 0.58, 0.05, char); log(0.05, 0.27, -0.42, 0.5, -0.12, 0.45, 0.045);
    const ft = flameT(), R = rnd(4);
    for (let i = 0; i < 14; i++) { const fx = (R() - 0.5) * 0.48, hh = 0.25 + R() * 0.32; sprite(scene, ft, i % 3 ? '#ffb45a' : '#ffe2a6', fx, 0.2 + hh / 2, -0.4 + R() * 0.06, 0.12 + R() * 0.1, 0.75, true, hh); }
    sprite(scene, glow(), '#ff7a26', 0, 0.35, -0.3, 1.7, 0.55);
    const ember = glow(); for (let i = 0; i < 40; i++) sprite(scene, ember, '#ffab4a', (R() - 0.5) * 0.6, 0.3 + R() * 0.9, -0.35 + R() * 0.1, 0.012 + R() * 0.012, 0.9);
    const F = new THREE.PointLight('#ff8a3d', 9, 0, 2); F.position.set(0, 0.4, -0.1); F.castShadow = true; F.shadow.mapSize.set(1024, 1024); F.shadow.radius = 6; scene.add(F);
    const F2 = new THREE.PointLight('#ff6a20', 3, 0, 2); F2.position.set(0, 0.25, 0.4); scene.add(F2);
    // parquet + tapis
    const pf = wood([110, 72, 44], [60, 36, 22], 12, 8, true); pf.wrapS = pf.wrapT = THREE.RepeatWrapping; pf.repeat.set(3, 3);
    ground(scene, pf, 1, { roughness: 0.6 }, 9);
    const rug = ctex(512, 512, (x, w, h) => { x.fillStyle = '#6e2f25'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c9a56e'; x.lineWidth = 10; x.strokeRect(26, 26, w - 52, h - 52); x.strokeStyle = '#2c3d4a'; x.lineWidth = 18; x.strokeRect(60, 60, w - 120, h - 120);
      const r = rnd(2); for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.12})`; x.fillRect(r() * w, r() * h, 2, 2); } });
    const rg = mesh(scene, new THREE.PlaneGeometry(2.4, 1.5), std('#ffffff', 1, 0, { map: rug }), 0, 0.005, 1.05, false, true); rg.rotation.x = -Math.PI / 2;
    scene.add(new THREE.HemisphereLight('#2c2420', '#0c0806', 0.35));
    return { bloom: 0.55, vignette: 0.6 };
  },

  /* Bureau du soir : lampe, livres, carnet, pendule au mur, fenêtre bleue */
  study(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.0; scene.background = new THREE.Color('#05070b');
    look(camera, a, 44, [0.15, 1.28, 1.35], [0, 0.95, -0.6]);
    const wallM = std('#3d4440', 0.95);
    wallWithWindow(scene, { z: -1.0, x0: -2.2, x1: -0.9, y0: 1.0, y1: 2.3, mat: wallM, frame: std('#d9d3c6', 0.6), bars: [1.65], cols: [-1.55] });
    const night = ctex(512, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1730'); g.addColorStop(1, '#27324a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#e8eefc'; x.beginPath(); x.arc(w * 0.66, h * 0.28, 22, 0, 7); x.fill(); const r = rnd(8);
      for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.7})`; x.fillRect(r() * w, r() * h * 0.6, 1.5, 1.5); }
      x.fillStyle = '#0a0f18'; for (let i = 0; i < 9; i++) { const bw = 40 + r() * 60, bh = 80 + r() * 160; x.fillRect(i * 60 - 20, h - bh, bw, bh); } });
    mesh(scene, new THREE.PlaneGeometry(2.4, 1.8), new THREE.MeshBasicMaterial({ map: night }), -1.55, 1.65, -1.6, false, false);
    const moon = new THREE.DirectionalLight('#9db7ff', 0.7); moon.position.set(-2.5, 2.5, -3); scene.add(moon);
    // pendule
    const face = ctex(512, 512, (x, w) => { x.fillStyle = '#efe6d3'; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill(); x.strokeStyle = '#2a241c';
      for (let i = 0; i < 60; i++) { const an = i / 60 * 6.2832, r1 = i % 5 ? 222 : 200; x.lineWidth = i % 5 ? 3 : 9; x.beginPath(); x.moveTo(256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1); x.lineTo(256 + Math.cos(an) * 236, 256 + Math.sin(an) * 236); x.stroke(); }
      const hand = (an, l, lw) => { x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(256, 256); x.lineTo(256 + Math.cos(an) * l, 256 + Math.sin(an) * l); x.stroke(); };
      hand(-Math.PI / 2 + 10.2 / 12 * 6.2832, 120, 14); hand(-Math.PI / 2 + 0.18 * 6.2832, 185, 9); x.strokeStyle = '#9a3a24'; hand(-Math.PI / 2 + 0.62 * 6.2832, 200, 3); });
    const ck = mesh(scene, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 64), [std('#2b211a', 0.5, 0.2), std('#ffffff', 0.7, 0, { map: face }), std('#2b211a', 0.5)], 0.55, 1.9, -0.95, false); ck.rotation.x = Math.PI / 2;
    mesh(scene, new THREE.TorusGeometry(0.2, 0.018, 12, 64), std('#6a4a2a', 0.35, 0.8), 0.55, 1.9, -0.92, false);
    // bureau
    const wt = wood([104, 66, 40], [54, 32, 20], 2, 3); mesh(scene, new THREE.BoxGeometry(2.6, 0.05, 1.1), std('#ffffff', 0.45, 0, { map: wt }), 0, 0.75, -0.42);
    // lampe
    const metal = std('#1d2a26', 0.35, 0.7);
    mesh(scene, new THREE.CylinderGeometry(0.09, 0.1, 0.02, 32), metal, -0.55, 0.785, -0.55);
    const arm = mesh(scene, new THREE.CylinderGeometry(0.008, 0.008, 0.5, 8), metal, -0.55, 1.02, -0.55); arm.rotation.z = 0.25;
    const sh = mesh(scene, lathe([[0.02, 0.12], [0.04, 0.1], [0.1, 0.0], [0.096, 0.0], [0.036, 0.096]]), std('#1d2a26', 0.4, 0.7, { side: THREE.DoubleSide }), -0.45, 1.16, -0.5, false); sh.rotation.z = -0.5;
    sprite(scene, glow(), '#ffc27a', -0.41, 1.12, -0.48, 0.5, 0.45);
    const sp = new THREE.SpotLight('#ffc98a', 14, 0, 0.75, 0.55, 2); sp.position.set(-0.41, 1.13, -0.48); sp.target.position.set(-0.1, 0.75, -0.3); sp.castShadow = true; sp.shadow.mapSize.set(2048, 2048); sp.shadow.radius = 5; scene.add(sp, sp.target);
    // livres
    const bc = ['#7d3b2f', '#2e4a5a', '#5f6b3d', '#c2a46a', '#3b3550'], R = rnd(6);
    let bx = 0.45; for (let i = 0; i < 7; i++) { const t = 0.035 + R() * 0.03, hh = 0.2 + R() * 0.08, b = mesh(scene, new THREE.BoxGeometry(t, hh, 0.16), std(bc[i % 5], 0.75), bx, 0.775 + hh / 2, -0.78); b.rotation.z = i === 6 ? -0.2 : 0; bx += t + 0.004; }
    for (let i = 0; i < 3; i++) { const t = 0.035, b = mesh(scene, new THREE.BoxGeometry(0.24 - i * 0.02, t, 0.17), std(bc[(i + 2) % 5], 0.7), 0.42, 0.775 + t / 2 + i * t, -0.35); b.rotation.y = 0.2 * i - 0.2; }
    // carnet ouvert + crayon
    const pages = ctex(512, 340, (x, w, h) => { x.fillStyle = '#f2ecdf'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,90,140,.35)'; x.lineWidth = 2; for (let y = 40; y < h; y += 24) { x.beginPath(); x.moveTo(14, y); x.lineTo(w - 14, y); x.stroke(); }
      x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(w / 2 - 2, 0, 4, h); x.strokeStyle = 'rgba(30,30,40,.6)'; x.lineWidth = 2.2; const r = rnd(3);
      for (let l = 0; l < 8; l++) { const y = 36 + l * 24; let px = 24; x.beginPath(); x.moveTo(px, y); while (px < w / 2 - 30 - r() * 60) { px += 4; x.lineTo(px, y - 3 + Math.sin(px * 0.5) * 3 * r()); } x.stroke(); } });
    const nbk = mesh(scene, new THREE.BoxGeometry(0.42, 0.012, 0.28), std('#ffffff', 0.9, 0, { map: pages }), -0.08, 0.782, -0.25); nbk.rotation.y = -0.12;
    const pc = mesh(scene, new THREE.CylinderGeometry(0.004, 0.004, 0.17, 6), std('#d6a83c', 0.5), 0.16, 0.786, -0.18); pc.rotation.set(Math.PI / 2, 0, 0.9);
    // tasse
    const cup = std('#d9d3c8', 0.4); mesh(scene, lathe([[0, 0], [0.035, 0], [0.04, 0.09], [0.037, 0.09], [0.033, 0.006], [0, 0.006]]), cup, 0.25, 0.775, -0.45);
    scene.add(new THREE.HemisphereLight('#3b4a66', '#120d08', 0.3));
    return { bloom: 0.45, vignette: 0.6 };
  },

  /* Chambre une nuit d'été : fenêtre ouverte, voilage, ventilateur, lune */
  room(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.1; scene.background = new THREE.Color('#04060b');
    look(camera, a, 46, [0.6, 1.25, 2.4], [-0.2, 1.25, -1]);
    wallWithWindow(scene, { z: -1.2, x0: -1.25, x1: 0.75, y0: 0.85, y1: 2.45, mat: std('#3a4150', 0.95), frame: std('#cfd3da', 0.5), bars: [], cols: [-0.25] });
    const city = ctex(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#081226'); g.addColorStop(0.7, '#1c2a48'); g.addColorStop(1, '#30314a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#f4f2ea'; x.beginPath(); x.arc(w * 0.3, h * 0.22, 26, 0, 7); x.fill(); const r = rnd(12);
      for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.6})`; x.fillRect(r() * w, r() * h * 0.55, 1.6, 1.6); }
      for (let i = 0; i < 26; i++) { const bw = 30 + r() * 70, bh = 50 + r() * 170, bx = i * 42 - 30; x.fillStyle = '#070b14'; x.fillRect(bx, h - bh, bw, bh);
        for (let k = 0; k < 14; k++) if (r() < 0.4) { x.fillStyle = r() < 0.8 ? 'rgba(255,200,120,.8)' : 'rgba(180,210,255,.7)'; x.fillRect(bx + 4 + r() * (bw - 10), h - bh + 6 + r() * (bh - 14), 4, 5); } } });
    mesh(scene, new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: city }), -0.3, 1.8, -5, false, false);
    const moonL = new THREE.DirectionalLight('#a8c0ff', 1.6); moonL.position.set(-2.2, 3, -4); moonL.target.position.set(0, 0, 1); moonL.castShadow = true; moonL.shadow.mapSize.set(2048, 2048); moonL.shadow.radius = 6;
    Object.assign(moonL.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(moonL, moonL.target);
    // voilage ondulé
    const cg = new THREE.PlaneGeometry(0.9, 1.9, 60, 4), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i); cp.setZ(i, Math.sin(x * 22) * 0.025 + Math.sin(x * 7) * 0.02); } cg.computeVertexNormals();
    const curt = new THREE.MeshStandardMaterial({ color: '#e9ecf2', roughness: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    mesh(scene, cg, curt, -1.35, 1.6, -1.08, true, false); mesh(scene, cg.clone(), curt, 0.82, 1.6, -1.08, true, false);
    // lit
    const sheet = std('#d8dde6', 0.95); const bed = mesh(scene, new THREE.BoxGeometry(2.2, 0.32, 1.7), sheet, 1.05, 0.44, 0.75);
    const duv = new THREE.BoxGeometry(2.25, 0.12, 1.4, 40, 2, 30), dp = duv.attributes.position; for (let i = 0; i < dp.count; i++) { if (dp.getY(i) > 0) dp.setY(i, dp.getY(i) + fb(dp.getX(i) * 2, dp.getZ(i) * 2) * 0.08); } duv.computeVertexNormals();
    mesh(scene, duv, std('#c9d0dc', 0.98), 1.05, 0.64, 0.85); mesh(scene, new THREE.BoxGeometry(0.6, 0.14, 0.4), std('#eef0f4', 0.98), 0.4, 0.68, 0.0);
    // ventilateur sur pied
    const fm = std('#e6e6e2', 0.4, 0.1), fx = -1.55, fz = -0.4;
    mesh(scene, new THREE.CylinderGeometry(0.18, 0.2, 0.03, 32), fm, fx, 0.015, fz); mesh(scene, new THREE.CylinderGeometry(0.012, 0.012, 1.0, 10), fm, fx, 0.52, fz);
    const head = new THREE.Group(); head.position.set(fx, 1.08, fz); head.rotation.y = 0.7; scene.add(head);
    const cage = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.006, 8, 64), fm); head.add(cage);
    for (let i = 0; i < 18; i++) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.4, 4), fm); sp.rotation.z = i / 18 * Math.PI; head.add(sp); }
    for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16, 0, 0.9), std('#cfd6df', 0.5, 0, { side: THREE.DoubleSide, transparent: true, opacity: 0.85 })); bl.rotation.z = i * 2.094; bl.position.z = -0.03; head.add(bl); }
    const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 20), fm); mot.rotation.x = Math.PI / 2; mot.position.z = -0.09; head.add(mot);
    head.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    // sol
    const pf = wood([92, 74, 60], [52, 40, 32], 5, 9, true); pf.wrapS = pf.wrapT = THREE.RepeatWrapping; pf.repeat.set(2, 2); ground(scene, pf, 1, { roughness: 0.55 }, 10);
    sprite(scene, glow(), '#9fb6ff', -0.3, 1.7, -1.3, 2.4, 0.12);
    scene.add(new THREE.HemisphereLight('#4a5a80', '#0c0e14', 0.35));
    return { bloom: 0.4, vignette: 0.6 };
  },

  /* Hublot d'avion au-dessus d'une mer de nuages, au coucher du soleil */
  plane(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 0.55;
    look(camera, a, 50, [0, 0, 0], [0, -0.08, -1]);
    const sun = addSky(S, { elev: 4, az: 200, turbidity: 6, rayleigh: 2.4, mie: 0.006, mieG: 0.9, env: true });
    // mer de nuages : plan bruité, éclairé par le soleil rasant
    const cg = new THREE.PlaneGeometry(4000, 4000, 220, 220); cg.rotateX(-Math.PI / 2); const p = cg.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), n = fb(x * 0.004 + 9, z * 0.004, 5); p.setY(i, -120 + Math.pow(n, 1.6) * 120 + fb(x * 0.02, z * 0.02, 3) * 10); col.set([1, 1, 1], i * 3); }
    cg.computeVertexNormals(); cg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    mesh(scene, cg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, color: '#f4ecf2', envMapIntensity: 0.9 }), 0, 0, 0, false, false);
    const L = new THREE.DirectionalLight('#ffc89a', 4); L.position.copy(sun).multiplyScalar(100); scene.add(L);
    scene.add(new THREE.HemisphereLight('#8a9cd8', '#c07a6a', 0.7));
    scene.fog = new THREE.FogExp2('#d7a6a0', 0.00055);
    // aile
    const wing = new THREE.Shape(); wing.moveTo(0, 0); wing.lineTo(9, 1.2); wing.lineTo(9.2, 2.1); wing.lineTo(0, 3.6); wing.closePath();
    const wg = new THREE.ExtrudeGeometry(wing, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
    const wm = mesh(scene, wg, new THREE.MeshStandardMaterial({ color: '#dfe3e8', roughness: 0.35, metalness: 0.6, envMapIntensity: 1 }), -1.5, -2.6, -4.5, false, false);
    wm.rotation.set(-Math.PI / 2 + 0.06, 0.0, -0.15); wm.rotation.order = 'YXZ'; wm.rotation.y = -0.95;
    return { bloom: 0.45, vignette: 0.25, frame: 'plane' };
  },

  /* Train de nuit : campagne qui défile, village éclairé, lune */
  train(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.35; scene.background = new THREE.Color('#0b1224');
    look(camera, a, 48, [0, 2.2, 0], [0, 1.6, -10]);
    scene.fog = new THREE.FogExp2('#18223c', 0.0042);
    stars(scene, 900, 900, 7, 1.8, 0.04);
    sprite(scene, glow(), '#dfe6ff', 60, 140, -500, 26, 1); sprite(scene, glow(), '#7f95d6', 60, 140, -500, 220, 0.35);
    const th = (x, z) => { const d = -z; return Math.pow(fb(x * 0.005, z * 0.006), 1.5) * 70 * sm(80, 320, d) - 4 + fb(x * 0.05, z * 0.05) * 2.5; };
    terrain(scene, 900, 200, th, (x, y) => { const t = sm(-4, 30, y); return [0.07 + t * 0.06, 0.1 + t * 0.08, 0.12 + t * 0.12]; });
    const R = rnd(31), gl = glow(); for (let v = 0; v < 6; v++) { const vx = (R() - 0.5) * 260, vz = -50 - R() * 200; for (let i = 0; i < 18; i++) { const lx = vx + (R() - 0.5) * 30, lz = vz + (R() - 0.5) * 20; sprite(scene, gl, R() < 0.8 ? '#ffc070' : '#cfe0ff', lx, th(lx, lz) + 0.6 + R() * 2, lz, 1 + R() * 2.4, 0.9); } }
    for (let i = 0; i < 30; i++) { const lx = (R() - 0.5) * 400, lz = -40 - R() * 250; sprite(scene, gl, '#ffb060', lx, th(lx, lz) + 0.8, lz, 1.5, 0.7); }
    const moon = new THREE.DirectionalLight('#9fb4f0', 1.6); moon.position.set(60, 140, -500); scene.add(moon); scene.add(new THREE.HemisphereLight('#3a4c80', '#0a0d16', 0.9));
    return { bloom: 0.55, vignette: 0.35, frame: 'train', blur: 0.55 };
  },

  /* Sous l'eau : rayons de lumière, sable, algues, rochers */
  under(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.0; scene.background = new THREE.Color('#06334a');
    scene.fog = new THREE.FogExp2('#0b5672', 0.11);
    look(camera, a, 52, [0, 1.6, 4], [0, 2.4, -6]);
    terrain(scene, 120, 160, (x, z) => fb(x * 0.15, z * 0.15) * 1.2 + Math.sin(x * 2.2 + z * 0.4) * 0.05, (x, y, z) => { const t = 0.7 + fb(x * 0.6, z * 0.6) * 0.4; return [0.3 * t, 0.34 * t, 0.28 * t]; });
    const R = rnd(14), rock = std('#3e4c48', 0.95);
    for (let i = 0; i < 14; i++) { const g = new THREE.DodecahedronGeometry(0.4 + R() * 1.1, 1), p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setXYZ(k, p.getX(k) * (1 + fb(k, i) * 0.3), p.getY(k) * 0.6, p.getZ(k)); g.computeVertexNormals();
      mesh(scene, g, rock, (R() - 0.5) * 18, 0.2, -2 - R() * 14); }
    const kelpM = std('#5f8f3c', 0.65, 0, { side: THREE.DoubleSide, emissive: '#2a5a24', emissiveIntensity: 0.55 });
    for (let i = 0; i < 46; i++) { const h = 2 + R() * 5, g = new THREE.PlaneGeometry(0.35 + R() * 0.3, h, 1, 24), p = g.attributes.position, ph = R() * 6;
      for (let k = 0; k < p.count; k++) { const y = p.getY(k) + h / 2; p.setX(k, p.getX(k) * (1 - y / h * 0.6) + Math.sin(y * 0.9 + ph) * 0.25 * (y / h)); p.setZ(k, Math.cos(y * 0.6 + ph) * 0.2 * (y / h)); p.setY(k, y); }
      g.computeVertexNormals(); const m = mesh(scene, g, kelpM, (R() - 0.5) * 16, 0, -1.5 - R() * 12, false, false); m.rotation.y = R() * 3; }
    // rayons
    const ray = ctex(64, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      const gx = x.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = gx; x.fillRect(0, 0, w, h); });
    for (let i = 0; i < 16; i++) { const m = mesh(scene, new THREE.PlaneGeometry(0.6 + R() * 1.6, 16), new THREE.MeshBasicMaterial({ map: ray, color: '#bfefff', transparent: true, opacity: 0.08 + R() * 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), (R() - 0.5) * 14, 5, -3 - R() * 10, false, false); m.rotation.set(0, R() * 0.6, 0.25 + (R() - 0.5) * 0.15); }
    const gl = glow(); sprite(scene, gl, '#d8fbff', 2.5, 12, -12, 14, 0.6);
    for (let i = 0; i < 60; i++) sprite(scene, gl, '#e8ffff', (R() - 0.5) * 8, 0.5 + R() * 6, -R() * 8, 0.03 + R() * 0.05, 0.5);
    const sun = new THREE.DirectionalLight('#bff4ff', 1.8); sun.position.set(2, 10, -4); scene.add(sun); scene.add(new THREE.HemisphereLight('#5fc6e0', '#0b2a2a', 0.7));
    return { bloom: 0.4, vignette: 0.55 };
  },

  /* Aurore boréale au-dessus de montagnes enneigées */
  aurora(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.0; scene.background = new THREE.Color('#02040a');
    look(camera, a, 55, [0, 3, 0], [0, 9, -40]);
    stars(scene, 2400, 900, 3, 1.7, 0.02);
    const sky = ctex(16, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#02040b'); g.addColorStop(0.6, '#061226'); g.addColorStop(1, '#0d2a3a'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const dome = mesh(scene, new THREE.SphereGeometry(950, 32, 16), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false }), 0, 0, 0, false, false); dome.renderOrder = -1;
    const am = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uS: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 vUv; uniform float uS;
        float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ float x=vUv.x*7.+uS; float rays=pow(n(vec2(x*6.,0.5)),2.)*.8+.35; float y=vUv.y; float base=smoothstep(0.,.08,y)*pow(1.-y,1.6);
          vec3 c=mix(vec3(.15,1.,.55),vec3(.55,.35,1.),smoothstep(.35,.95,y)); float a=base*rays*(.55+.45*n(vec2(x*2.,y*3.)));
          a*=smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x); gl_FragColor=vec4(c*a*2.2,a); }` });
    for (let i = 0; i < 3; i++) { const g = new THREE.PlaneGeometry(420, 130, 160, 1), p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const x = p.getX(k); p.setZ(k, Math.sin(x * 0.02 + i) * 40 + Math.sin(x * 0.051 + i * 2) * 14); }
      const m = am.clone(); m.uniforms = { uS: { value: i * 3.1 } }; const ms = mesh(scene, g, m, i * 40 - 40, 62 + i * 10, -170 - i * 45, false, false); ms.rotation.y = 0.15 * (i - 1); }
    terrain(scene, 1200, 260, (x, z) => { const d = -z; const ridge = 1 - Math.abs(fb(x * 0.006, 3.7) * 2 - 1); return Math.pow(ridge, 2.4) * 95 * sm(170, 330, d) + fb(x * 0.02, z * 0.02) * 1.2 - 2; },
      (x, y) => { const s = sm(8, 50, y), b = 0.55 - s * 0.35 + sm(40, 80, y) * 0.5; return [b * 0.82, b * 0.9, b]; }, { roughness: 0.85 });
    const L = new THREE.DirectionalLight('#8ff5d0', 0.9); L.position.set(0, 60, -200); scene.add(L); const M = new THREE.DirectionalLight('#9fb0e8', 0.8); M.position.set(-200, 120, 80); scene.add(M);
    scene.add(new THREE.HemisphereLight('#3a6080', '#05070c', 0.55)); scene.fog = new THREE.FogExp2('#0d2232', 0.0016);
    return { bloom: 0.5, vignette: 0.45 };
  },

  /* Bol chantant : pièce en bois sombre, coussin, bougies, cloison en papier */
  temple(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.05; scene.background = new THREE.Color('#080605');
    look(camera, a, 40, [0, 0.62, 1.35], [0, 0.3, -0.6]);
    const pf = wood([90, 62, 42], [50, 33, 22], 7, 7, true); pf.wrapS = pf.wrapT = THREE.RepeatWrapping; pf.repeat.set(2, 2); ground(scene, pf, 1, { roughness: 0.5 }, 8);
    // cloison en papier éclairée par derrière
    const shoji = ctex(512, 512, (x, w, h) => { const g = x.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.7); g.addColorStop(0, '#f6e7c8'); g.addColorStop(1, '#a88a62'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#2a1d14'; for (let i = 0; i <= 4; i++) x.fillRect(i * w / 4 - 5, 0, 10, h); for (let j = 0; j <= 6; j++) x.fillRect(0, j * h / 6 - 4, w, 8); });
    mesh(scene, new THREE.PlaneGeometry(3.2, 2.2), new THREE.MeshStandardMaterial({ map: shoji, emissive: '#ffffff', emissiveMap: shoji, emissiveIntensity: 0.55, roughness: 1 }), 0, 1.1, -1.6, false, true);
    mesh(scene, new THREE.BoxGeometry(6, 2.6, 0.1), std('#1c140e', 0.9), 0, 1.3, -1.7, false, true);
    // coussin + bol
    const cush = lathe([[0, 0], [0.2, 0], [0.24, 0.03], [0.245, 0.06], [0.21, 0.09], [0, 0.095]]); mesh(scene, cush, std('#6b2f2a', 0.95), 0, 0, -0.15);
    const brass = new THREE.MeshStandardMaterial({ color: '#c79a4a', metalness: 1, roughness: 0.28 });
    mesh(scene, lathe([[0, 0], [0.06, 0], [0.11, 0.02], [0.145, 0.06], [0.155, 0.1], [0.15, 0.1], [0.14, 0.062], [0.105, 0.026], [0.055, 0.008], [0, 0.008]], 96), brass, 0, 0.095, -0.15);
    const st = mesh(scene, new THREE.CylinderGeometry(0.012, 0.014, 0.26, 16), std('#5a3a22', 0.6), 0.22, 0.012, -0.02); st.rotation.set(0, 0.6, Math.PI / 2);
    candle(S, -0.42, 0, -0.35, 0.16, 0.035, 0.9); candle(S, -0.32, 0, -0.5, 0.1, 0.03, 0.6); candle(S, 0.38, 0, -0.42, 0.13, 0.032, 0.8);
    // fumée d'encens
    const gl = glow(), R = rnd(17); for (let i = 0; i < 20; i++) sprite(scene, gl, '#cbbfae', 0.55 + Math.sin(i * 0.5) * 0.04 * i * 0.2, 0.15 + i * 0.05, -0.55, 0.05 + i * 0.012, 0.05, false, 0.12 + i * 0.01);
    mesh(scene, new THREE.CylinderGeometry(0.002, 0.002, 0.18, 4), std('#3a1d0e', 0.8), 0.55, 0.09, -0.55); mesh(scene, new THREE.CylinderGeometry(0.03, 0.035, 0.03, 16), std('#2f2a26', 0.7), 0.55, 0.015, -0.55);
    // un peu de lumière froide pour le reflet du métal
    const env = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(); es.background = new THREE.Color('#2a1d12');
    const b = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), new THREE.MeshBasicMaterial({ color: '#ffe2b0' })); b.position.set(0, 1, -3); es.add(b);
    scene.environment = env.fromScene(es, 0.04).texture; S.envRT = scene.environment; env.dispose();
    const back = new THREE.PointLight('#ffcf8a', 3, 0, 2); back.position.set(0, 1.2, -1.2); scene.add(back);
    scene.add(new THREE.HemisphereLight('#3a2a1c', '#0a0705', 0.25));
    return { bloom: 0.45, vignette: 0.62 };
  },

  /* Ondes alpha : nébuleuse calme, étoiles */
  cosmos(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.0; scene.background = new THREE.Color('#020309');
    look(camera, a, 60, [0, 0, 0], [0, 0, -1]);
    const neb = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { uA: { value: a } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `varying vec2 vUv; uniform float uA;
        float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
        void main(){ vec2 p=(vUv-.5)*vec2(uA,1.)*2.6; float q=fbm(p+fbm(p*1.3+3.)); float r=fbm(p*1.8-q*1.4+7.);
          vec3 c=mix(vec3(.02,.02,.06),vec3(.25,.12,.45),smoothstep(.35,.75,q)); c=mix(c,vec3(.1,.55,.6),smoothstep(.55,.85,r)*.7);
          c+=vec3(1.,.7,.85)*pow(smoothstep(.62,.9,q*r*1.6),2.)*.6; float band=exp(-pow((p.y+p.x*.35)*1.4,2.)); c*=.35+band*1.1; gl_FragColor=vec4(c,1.); }` });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), neb); q.frustumCulled = false; q.renderOrder = -1; scene.add(q);
    stars(scene, 3000, 500, 9, 1.6, -1); stars(scene, 160, 500, 19, 3.6, -1, '#dfe8ff');
    return { bloom: 0.5, vignette: 0.5 };
  },

  /* Dunes au crépuscule (bruit brun) */
  dunes(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 0.62;
    look(camera, a, 50, [0, 5, 30], [0, 3, -60]);
    const sun = addSky(S, { elev: 11, az: 245, turbidity: 9, rayleigh: 1.4, mie: 0.008, mieG: 0.86 });
    const dune = (x, z) => { const w = x * 0.035 + fb(x * 0.01, z * 0.01) * 4; const r = Math.abs(Math.sin(w + z * 0.012)); return Math.pow(1 - r, 2.2) * 16 * (0.6 + fb(x * 0.005, z * 0.005)) + fb(x * 0.002, z * 0.002) * 16 - 8; };
    const dm = terrain(scene, 1600, 400, dune, (x, y) => { const t = 0.85 + fb(x * 0.2, y) * 0.15; return [0.86 * t, 0.55 * t, 0.32 * t]; }, { roughness: 1 }); dm.castShadow = true;
    const L = new THREE.DirectionalLight('#ffb27a', 9); L.position.copy(sun).multiplyScalar(300); L.castShadow = true; L.shadow.mapSize.set(2048, 2048);
    Object.assign(L.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, far: 1200 }); L.shadow.bias = -0.0005; scene.add(L);
    scene.add(new THREE.HemisphereLight('#5d7ad0', '#6a3010', 0.55)); scene.fog = new THREE.FogExp2('#e0a882', 0.0009);
    return { bloom: 0.35, vignette: 0.35 };
  },

  /* Mer au coucher du soleil (vagues) ; rose = mer calme au crépuscule */
  sea(S, a, pink) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = pink ? 0.42 : 0.5;
    look(camera, a, 52, [0, 3.2, 0], [0, 2.6, -40]);
    const sun = addSky(S, pink ? { elev: -0.6, az: 180, turbidity: 3, rayleigh: 3.6, mie: 0.004, mieG: 0.92 } : { elev: 2.4, az: 180, turbidity: 7, rayleigh: 2.2, mie: 0.006, mieG: 0.9 });
    const g = new THREE.PlaneGeometry(3000, 3000, 360, 360); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), amp = pink ? 0.05 : 0.22; p.setY(i, (Math.sin(x * 0.11 + z * 0.17) * 0.5 + Math.sin(x * 0.31 - z * 0.23) * 0.25 + fb(x * 0.08, z * 0.08) * 0.8) * amp); }
    g.computeVertexNormals();
    mesh(scene, g, new THREE.MeshStandardMaterial({ color: pink ? '#1a1830' : '#0a1a24', roughness: pink ? 0.05 : 0.12, metalness: 1, envMapIntensity: 1 }), 0, 0, 0, false, false);
    const L = new THREE.DirectionalLight(pink ? '#ffb6c8' : '#ffc08a', 2); L.position.copy(sun).multiplyScalar(100); scene.add(L);
    if (!pink) { sprite(scene, glow(), '#ffd9a0', sun.x * 900, sun.y * 900 + 10, sun.z * 900, 220, 0.8); }
    else { stars(scene, 300, 900, 5, 1.4, 0.25); }
    return { bloom: pink ? 0.25 : 0.4, vignette: 0.35 };
  },

  /* Plaine enneigée dans la brume (bruit blanc) */
  snow(S, a) {
    const { scene, camera, renderer } = S; renderer.toneMappingExposure = 1.0; scene.background = new THREE.Color('#dfe4ea');
    scene.fog = new THREE.FogExp2('#dfe4ea', 0.03);
    look(camera, a, 50, [0, 1.7, 6], [0, 1.5, -20]);
    terrain(scene, 300, 200, (x, z) => fb(x * 0.05, z * 0.05) * 2.2 - 1, () => [0.93, 0.95, 0.98], { roughness: 0.95 });
    const R = rnd(41), tm = std('#1f2a27', 0.95);
    for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 70, z = -6 - R() * 60, h = 2.5 + R() * 4; if (Math.abs(x) < 3 && z > -14) continue;
      const gy = fb(x * 0.05, z * 0.05) * 2.2 - 1, w = h * (0.2 + R() * 0.06);
      for (let k = 0; k < 7; k++) { const t = k / 7, c = mesh(scene, new THREE.ConeGeometry(w * (1 - t * 0.85), h * 0.26, 7), tm, x, gy + h * (0.16 + t * 0.78), z, false, false); c.rotation.y = R() * 3; c.scale.x = 0.9 + R() * 0.25; }
      mesh(scene, new THREE.CylinderGeometry(0.05, 0.08, h * 0.3, 6), std('#2b2522', 0.9), x, gy + h * 0.1, z, false, false); }
    const gl = glow(); for (let i = 0; i < 260; i++) sprite(scene, gl, '#ffffff', (R() - 0.5) * 10, R() * 5, 3 - R() * 10, 0.02 + R() * 0.05, 0.75, false);
    const L = new THREE.DirectionalLight('#ffffff', 1.1); L.position.set(-10, 20, 10); scene.add(L); scene.add(new THREE.HemisphereLight('#f2f4f8', '#9aa4b2', 1.5));
    return { bloom: 0.2, vignette: 0.25, light: true };
  },
};
SCENES.pink = (S, a) => SCENES.sea(S, a, true);

/* ---------- finition 2D : halo des lumières, flou de mouvement, cadre, vignette, grain ---------- */
function finish(src, w, h, o) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.drawImage(src, 0, 0, w, h);
  const canFilter = typeof x.filter === 'string';
  if (o.blur && canFilter) { // flou de mouvement horizontal (train) sur la moitié basse
    const t = document.createElement('canvas'); t.width = w; t.height = h; const tx = t.getContext('2d'); tx.drawImage(c, 0, 0);
    x.save(); x.beginPath(); x.rect(0, h * 0.42, w, h); x.clip(); x.globalAlpha = 0.11;
    for (let i = -8; i <= 8; i++) x.drawImage(t, i * w * 0.006 * o.blur, 0); x.restore(); }
  if (o.bloom && canFilter) {
    const s = 6, b = document.createElement('canvas'); b.width = Math.max(1, w / s | 0); b.height = Math.max(1, h / s | 0); const bx = b.getContext('2d');
    bx.filter = 'brightness(.75) contrast(2.4) blur(3px)'; bx.drawImage(c, 0, 0, b.width, b.height);
    x.save(); x.globalCompositeOperation = 'screen'; x.globalAlpha = o.bloom; x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, w, h); x.restore(); }
  if (o.frame === 'plane') { // paroi de cabine et hublot arrondi
    const m = Math.min(w, h), ww = Math.min(w * (w < h ? 0.8 : 0.62), m * 0.86), hh = Math.min(h * 0.82, ww * 1.32), cx = w / 2, cy = h * 0.48, r = ww * 0.48;
    const rr = (p, X, Y, W, H, R) => { p.moveTo(X + R, Y); p.arcTo(X + W, Y, X + W, Y + H, R); p.arcTo(X + W, Y + H, X, Y + H, R); p.arcTo(X, Y + H, X, Y, R); p.arcTo(X, Y, X + W, Y, R); p.closePath(); };
    x.save(); const wall = new Path2D(); wall.rect(0, 0, w, h); rr(wall, cx - ww / 2, cy - hh / 2, ww, hh, r);
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#d9d6d0'); g.addColorStop(1, '#a9a6a1'); x.fillStyle = g; x.fill(wall, 'evenodd');
    const lip = new Path2D(); rr(lip, cx - ww / 2 - m * 0.05, cy - hh / 2 - m * 0.05, ww + m * 0.1, hh + m * 0.1, r + m * 0.05); rr(lip, cx - ww / 2, cy - hh / 2, ww, hh, r);
    const lg = x.createRadialGradient(cx, cy, ww * 0.4, cx, cy, ww); lg.addColorStop(0, '#8f8c88'); lg.addColorStop(1, '#e9e6e1'); x.fillStyle = lg; x.fill(lip, 'evenodd');
    x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = m * 0.04; x.lineWidth = m * 0.012; x.strokeStyle = 'rgba(60,58,56,.6)'; const inner = new Path2D(); rr(inner, cx - ww / 2, cy - hh / 2, ww, hh, r); x.stroke(inner);
    x.restore();
    const sg = x.createLinearGradient(0, cy - hh / 2, 0, cy - hh / 2 + hh * 0.2); sg.addColorStop(0, 'rgba(70,66,62,.9)'); sg.addColorStop(1, 'rgba(70,66,62,0)'); x.save(); x.clip(inner); x.fillStyle = sg; x.fillRect(0, cy - hh / 2, w, hh * 0.2); x.restore(); }
  if (o.frame === 'train') { // encadrement de fenêtre et reflet de la lampe du compartiment
    const m = Math.min(w, h), bw = m * 0.07; x.save(); x.fillStyle = '#16120f'; x.fillRect(0, 0, w, bw * 0.9); x.fillRect(0, h - bw * 1.6, w, bw * 1.6); x.fillRect(0, 0, bw, h); x.fillRect(w - bw, 0, bw, h);
    const g = x.createLinearGradient(0, h - bw * 1.6, 0, h); g.addColorStop(0, '#3a2a20'); g.addColorStop(1, '#120d0a'); x.fillStyle = g; x.fillRect(0, h - bw * 1.6, w, bw * 1.6);
    x.fillStyle = '#2a201a'; x.fillRect(w * 0.5 - bw * 0.25, 0, bw * 0.5, h);
    const rf = x.createRadialGradient(w * 0.78, h * 0.25, 0, w * 0.78, h * 0.25, m * 0.35); rf.addColorStop(0, 'rgba(255,200,140,.16)'); rf.addColorStop(1, 'rgba(255,200,140,0)'); x.fillStyle = rf; x.fillRect(0, 0, w, h); x.restore(); }
  if (o.vignette) { const g = x.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.25, w / 2, h / 2, Math.hypot(w, h) * 0.62);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${o.vignette})`); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  const n = document.createElement('canvas'); n.width = n.height = 128; const nx = n.getContext('2d'), im = nx.createImageData(128, 128), R = rnd(99);
  for (let i = 0; i < im.data.length; i += 4) { const v = R() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } nx.putImageData(im, 0, 0);
  x.save(); x.globalAlpha = o.light ? 0.03 : 0.045; x.globalCompositeOperation = 'overlay'; x.fillStyle = x.createPattern(n, 'repeat'); x.fillRect(0, 0, w, h); x.restore();
  return c;
}

function freeAll(S) {
  S.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of ms) { for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } if (m.uniforms) for (const k in m.uniforms) { const v = m.uniforms[k].value; if (v && v.isTexture) v.dispose(); } m.dispose(); } });
  if (S.envRT) S.envRT.dispose();
  S.renderer.dispose(); S.renderer.forceContextLoss();
}

export const SCENE_KEYS = Object.keys(SCENES);
export function renderScene({ width = 1600, height = 1000, scene: key = 'cafe', quality = 0.86 } = {}) {
  return new Promise((resolve, reject) => {
    const go = () => {
      let S = null;
      try {
        const f = SCENES[key]; if (!f) throw new Error('scène inconnue : ' + key);
        const canvas = document.createElement('canvas');
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(1); renderer.setSize(width, height, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        S = { renderer, canvas, scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(45, width / height, 0.05, 6000) };
        const opt = f(S, width / height) || {};
        renderer.render(S.scene, S.camera);
        resolve(finish(canvas, width, height, opt).toDataURL('image/jpeg', quality));
      } catch (e) { reject(e); }
      finally { if (S) try { freeAll(S); } catch (e) { /* rien */ } }
    };
    (window.requestIdleCallback || setTimeout)(go, { timeout: 600 });
  });
}
