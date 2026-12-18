/* ==========================================================================
   Kōro — module 3D commun (site + app)
   « Une clairière au petit matin » : forêt de conifères dans la brume.
   Tout est généré en code (aucun modèle ni texture téléchargé) :
   pas de licence tierce, ~0 Ko d'assets.

   createForest(container, options) → { setProgress, setMode, setTrees, destroy, ready }
     variant : 'hero'    → paysage plein écran du site (ciel, brume, caméra au défilement)
               'garden'  → jardin de l'app (fond = couleur de la carte, arbres qui poussent)
               'village' → même clairière, mais une maison pousse à côté des arbres
     mode    : 'dawn' (clair) | 'dusk' (sombre) | 'mist' | 'rain' | 'night' (ambiances)
     reduced : true → aucune animation (réglage « Réduire les animations » de l'app)

   renderStill({ width, height, mode }) → image JPEG (data URL) d'une scène figée,
     pour les fonds d'ambiance : rien ne tourne ensuite, aucune batterie consommée.
     hud     : true → compteur i/s, appels de dessin, triangles
   ========================================================================== */
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ---------- Bruit et hasard reproductibles ---------- */
const rngOf = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < 4; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const easeOut = (t) => 1 - Math.pow(1 - t, 4);

/* ---------- Ambiances ---------- */
const MODES = {
  dawn: { elevation: 9, azimuth: 196, turbidity: 7, rayleigh: 1.6, mie: 0.007, mieG: 0.86,
          fog: '#cfd4c8', density: 0.0085, sun: '#ffd3a0', sunI: 2.6, hemiSky: '#d9e0d6', hemiGround: '#3b4a32', hemiI: 0.45,
          env: 0.26, exposure: 1.08, pollen: '#ffe2b0' },
  dusk: { elevation: 0.8, azimuth: 204, turbidity: 10, rayleigh: 2.8, mie: 0.006, mieG: 0.9,
          fog: '#2a3530', density: 0.012, sun: '#ffb47e', sunI: 1.1, hemiSky: '#53625d', hemiGround: '#141a16', hemiI: 0.3,
          env: 0.18, exposure: 0.7, pollen: '#f6c98f' },
  mist: { elevation: 5, azimuth: 186, turbidity: 12, rayleigh: 1.1, mie: 0.012, mieG: 0.8,
          fog: '#c3c9c0', density: 0.022, sun: '#f3e6cf', sunI: 1.3, hemiSky: '#d2d8d0', hemiGround: '#3a4535', hemiI: 0.55,
          env: 0.3, exposure: 1.0, pollen: '#f2ead8' },
  rain: { elevation: 3, azimuth: 200, turbidity: 18, rayleigh: 0.6, mie: 0.02, mieG: 0.7,
          fog: '#59625d', density: 0.026, sun: '#c9d0cc', sunI: 0.45, hemiSky: '#7d8782', hemiGround: '#1c231f', hemiI: 0.5,
          env: 0.2, exposure: 0.85, pollen: '#9fb0aa' },
  storm: { elevation: 2, azimuth: 205, turbidity: 20, rayleigh: 0.4, mie: 0.025, mieG: 0.65,
          fog: '#3a4248', density: 0.03, sun: '#aeb8c4', sunI: 0.3, hemiSky: '#5d6a74', hemiGround: '#12171a', hemiI: 0.45,
          env: 0.16, exposure: 0.7, pollen: '#89a0aa' },
  night: { elevation: -2.5, azimuth: 210, turbidity: 6, rayleigh: 3.2, mie: 0.004, mieG: 0.92,
          fog: '#141b1e', density: 0.016, sun: '#8fa3c4', sunI: 0.35, hemiSky: '#33404c', hemiGround: '#0a0e0d', hemiI: 0.28,
          env: 0.12, exposure: 0.62, pollen: '#d8e3a0' },
};

/* ---------- Terrain ---------- */
function heightAt(x, z, variant) {
  const r = Math.hypot(x, z);
  if (variant === 'garden' || variant === 'village') return (fbm(x * 0.12 + 7, z * 0.12) - 0.5) * 0.35 - Math.max(0, r - 7) * 0.08;
  let y = (fbm(x * 0.017 + 3.1, z * 0.017 - 1.7) - 0.45) * 7;
  y += Math.max(0, r - 45) * 0.075;                 // collines qui remontent au loin
  y *= 0.06 + 0.94 * smooth(12, 40, r);              // clairière presque plane au centre
  return y;
}

function buildTerrain(variant) {
  if (variant === 'village') variant = 'garden';
  const garden = variant === 'garden';
  const size = garden ? 26 : 420, seg = garden ? 96 : 200;
  const g = new THREE.PlaneGeometry(size, size, seg, seg);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, stride = garden ? 4 : 3, col = new Float32Array(pos.count * stride);
  const moss = new THREE.Color('#4a6a3c'), deep = new THREE.Color('#2c4430'), dry = new THREE.Color('#7f7a4d'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, heightAt(x, z, variant));
    const n = fbm(x * 0.09, z * 0.09), m = fbm(x * 0.4 + 9, z * 0.4);
    c.copy(deep).lerp(moss, smooth(0.3, 0.62, n)).lerp(dry, smooth(0.58, 0.8, m) * 0.55);
    if (garden) col.set([c.r, c.g, c.b, 1 - smooth(7.5, 11.5, Math.hypot(x, z))], i * 4);
    else col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, stride));
  g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, dithering: true, transparent: garden, depthWrite: true });
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/* ---------- Vent (partagé par l'herbe et les arbres) ---------- */
function addWind(material, uniforms, { amp, height, sway }) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float kH = clamp(position.y / ${height.toFixed(2)}, 0.0, 1.0);
      vec3 kP = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      float kW = sin(uTime * ${sway.toFixed(2)} + kP.x * 0.31 + kP.z * 0.23) * 0.6 + sin(uTime * ${(sway * 1.7).toFixed(2)} + kP.z * 0.71) * 0.25;
      transformed.x += kW * ${amp.toFixed(3)} * kH * kH;
      transformed.z += kW * ${(amp * 0.5).toFixed(3)} * kH * kH;`);
  };
  material.customProgramCacheKey = () => `wind-${amp}-${height}`;
}

/* ---------- Texture de branche de sapin (dessinée en code, 512×512) ----------
   moitié gauche : une branche avec ses aiguilles (fond transparent)
   moitié droite : gris neutre opaque, utilisé par le tronc et le cœur du feuillage */
function branchTexture(renderer) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const x = cv.getContext('2d'), r = rngOf(77);
  x.fillStyle = '#c4c4c4'; x.fillRect(S / 2, 0, S / 2, S);
  const greens = ['#1d3524', '#24402b', '#2d4c32', '#375a3a', '#46683f', '#5a7a4a'];
  const needle = (px, py, ang, len, tipT) => {
    const c = greens[Math.min(greens.length - 1, Math.floor(r() * 4 + tipT * 2.2))];
    x.strokeStyle = c; x.lineWidth = 2.2 + r() * 1.4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len); x.stroke();
  };
  const cx = 128, top = 14, bot = 500;
  // rameaux secondaires
  for (let t = 0.04; t < 0.94; t += 0.045) {
    for (const side of [-1, 1]) {
      const by = bot - t * (bot - top), w = Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)) * 80 + 8;
      const ex = cx + side * w, ey = by - w * 0.55;
      x.strokeStyle = '#3b3123'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, by); x.lineTo(ex, ey); x.stroke();
      const n = Math.floor(w / 5);
      for (let k = 0; k < n; k++) {
        const u = k / n, px = cx + (ex - cx) * u, py = by + (ey - by) * u;
        const base = Math.atan2(ey - by, ex - cx);
        const len = 12 + r() * 9 - u * 4;
        needle(px, py, base - 0.95 - r() * 0.3, len, u * 0.6 + t * 0.4);
        needle(px, py, base + 0.95 + r() * 0.3, len, u * 0.6 + t * 0.4);
      }
    }
  }
  // tige principale et aiguilles du bout
  x.strokeStyle = '#3a2e22'; x.lineWidth = 4.5; x.beginPath(); x.moveTo(cx, bot); x.lineTo(cx, top); x.stroke();
  for (let y = top; y < bot; y += 4) { needle(cx, y, -Math.PI / 2 - 0.9 - r() * 0.3, 14 + r() * 8, 1 - (y - top) / (bot - top)); needle(cx, y, -Math.PI / 2 + 0.9 + r() * 0.3, 14 + r() * 8, 1 - (y - top) / (bot - top)); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return t;
}
const SOLID_UV = [0.75, 0.5];

/* ---------- Conifère : tronc + cœur sombre + ~80 branches en cartes alpha ---------- */
function paintY(g, bottom, top, y0, y1) {
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { c.copy(bottom).lerp(top, smooth(y0, y1, pos.getY(i))); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}
function solidUV(g) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, SOLID_UV[0], SOLID_UV[1]); }
function paintAll(g, color) { const col = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < col.length; i += 3) col.set([color.r, color.g, color.b], i); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); }

function buildConifer({ height = 10, radius = 2.2, cards = 80, seed = 1 }) {
  const r = rngOf(seed * 1000 | 0), parts = [];
  const crownBase = height * 0.16;
  const trunk = new THREE.CylinderGeometry(0.08, 0.2, height * 0.9, 7, 1, true);
  trunk.translate(0, height * 0.45, 0); solidUV(trunk);
  paintY(trunk, new THREE.Color('#3a2e24'), new THREE.Color('#4f4031'), 0, height * 0.4);
  parts.push(trunk);
  // cœur : bouche les trous, donne la masse sombre de l'intérieur du sapin
  const core = new THREE.ConeGeometry(radius * 0.4, height * 0.78, 12, 1, true);
  core.translate(0, crownBase + height * 0.4, 0); solidUV(core); paintAll(core, new THREE.Color('#2e4532'));
  parts.push(core);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const crown = height - crownBase;
  for (let i = 0; i < cards; i++) {
    const t = Math.pow(i / cards, 1.1);
    const y = crownBase + t * crown * 0.97;
    const R = radius * Math.pow(1 - t, 0.85) + 0.18;
    const L = R * (1.05 + r() * 0.3), W = L * (0.62 + r() * 0.12);
    const g = new THREE.PlaneGeometry(W, L, 1, 2);
    const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, 0.02 + uv.getX(k) * 0.46);
    g.translate(0, L / 2, 0);
    const pos = g.attributes.position;
    for (let k = 0; k < pos.count; k++) { const v = pos.getY(k) / L; pos.setZ(k, -v * v * L * 0.22); } // la branche retombe
    g.rotateY((r() - 0.5) * 1.6 + (i % 2) * Math.PI / 2);   // orientation de la nappe d'aiguilles
    g.rotateX(Math.PI / 2 + 0.38 - t * 0.95);              // bas : tombantes, haut : relevées
    g.rotateY(i * golden + (r() - 0.5) * 0.5);
    g.translate(0, y, 0);
    // normales « volume » : le sapin s'éclaire comme une masse, pas comme des feuilles plates
    const nor = g.attributes.normal, yc = crownBase + crown * 0.42;
    for (let k = 0; k < pos.count; k++) {
      const n = new THREE.Vector3(pos.getX(k), (pos.getY(k) - yc) * 0.35 + R * 0.5, pos.getZ(k)).normalize();
      nor.setXYZ(k, n.x, n.y, n.z);
    }
    // teinte : intérieur et bas plus sombres, pointes plus claires
    const col = new Float32Array(pos.count * 3), c = new THREE.Color();
    for (let k = 0; k < pos.count; k++) {
      const out = Math.min(1, Math.hypot(pos.getX(k), pos.getZ(k)) / (R + 0.01));
      const lum = 0.5 + 0.22 * out + 0.04 * t + (r() - 0.5) * 0.06;
      c.setRGB(lum, lum * 1.02, lum * 0.95);
      col.set([c.r, c.g, c.b], k * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    parts.push(g.toNonIndexed());
    g.dispose();
  }
  const indexedFree = parts.map((p) => (p.index ? p.toNonIndexed() : p));
  const merged = mergeGeometries(indexedFree);
  parts.concat(indexedFree).forEach((p) => p !== merged && p.dispose());
  return merged;
}

/* ---------- Maisons du village (pierre, bois, ardoise ; aucune couleur vive) ---------- */
function buildHouse(kind) {
  const parts = [], W = kind ? 1.25 : 1.55, D = kind ? 1.05 : 1.15, H = kind ? 1.05 : 0.85;
  const wall = new THREE.Color(kind ? '#b8ab94' : '#a99a82'), timber = new THREE.Color('#5b4636'), roofC = new THREE.Color(kind ? '#4c524f' : '#5d463a');
  const glass = new THREE.Color('#d8bd86'), door = new THREE.Color('#3d2f25');
  const box = (w, h, d, x, y, z, c) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); paintAll(g, c); parts.push(g); };
  box(W, H, D, 0, H / 2, 0, wall);                                    // murs
  box(W + 0.04, 0.08, D + 0.04, 0, 0.04, 0, timber);                  // soubassement
  if (!kind) { box(0.07, H, D + 0.02, -W / 2 + 0.04, H / 2, 0, timber); box(0.07, H, D + 0.02, W / 2 - 0.04, H / 2, 0, timber); }
  // toit à deux pans (prisme), débord léger
  const rh = kind ? 0.75 : 0.62, sh = new THREE.Shape();
  sh.moveTo(-W / 2 - 0.14, 0); sh.lineTo(W / 2 + 0.14, 0); sh.lineTo(0, rh); sh.lineTo(-W / 2 - 0.14, 0);
  const roof = new THREE.ExtrudeGeometry(sh, { depth: D + 0.24, bevelEnabled: false });
  roof.translate(0, H, -(D + 0.24) / 2); paintAll(roof, roofC); parts.push(roof);
  box(0.2, 0.55, 0.2, W * 0.24, H + rh * 0.55, -D * 0.18, new THREE.Color('#6e655a'));   // cheminée
  box(0.26, 0.48, 0.03, kind ? 0 : -W * 0.22, 0.24, D / 2 + 0.01, door);                 // porte
  for (const x of kind ? [-W * 0.28, W * 0.28] : [W * 0.2]) box(0.24, 0.22, 0.03, x, H * 0.58, D / 2 + 0.01, glass); // fenêtres
  box(0.24, 0.22, 0.03, 0, H * 0.58, -D / 2 - 0.01, glass);
  const flat = parts.map((p) => { const n = p.index ? p.toNonIndexed() : p; if (!n.attributes.uv) n.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); return n; });
  const merged = mergeGeometries(flat);
  parts.concat(flat).forEach((p) => p !== merged && p.dispose());
  return merged;
}

/* ---------- Rochers moussus ---------- */
function buildRock(seed) {
  const g = new THREE.IcosahedronGeometry(1, 3);
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  const stone = new THREE.Color('#6b6a60'), mossC = new THREE.Color('#47603a');
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    const n = 0.75 + 0.35 * fbm(v.x * 1.3 + seed, v.z * 1.3 + v.y);
    v.multiplyScalar(n); v.y *= 0.6;
    pos.setXYZ(i, v.x, v.y, v.z);
    c.copy(stone).lerp(mossC, smooth(0.05, 0.45, v.y));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/* ---------- Brins d'herbe ---------- */
function buildBlade() {
  const H = 0.42, g = new THREE.PlaneGeometry(0.06, H, 1, 4);
  g.translate(0, H / 2, 0);
  const pos = g.attributes.position, nor = g.attributes.normal, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  const base = new THREE.Color('#3a5530'), top = new THREE.Color('#86a05c');
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / H;
    pos.setX(i, pos.getX(i) * (1 - t * 0.92));
    pos.setZ(i, t * t * 0.1);
    nor.setXYZ(i, 0, 1, 0);                        // éclairé comme le sol : pas de faces noires
    c.copy(base).lerp(top, t);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/* ---------- Textures douces (dessinées en code) ---------- */
function softTexture(kind) {
  const s = 128, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const x = cv.getContext('2d');
  const grd = kind === 'dot'
    ? x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
    : x.createLinearGradient(0, s, 0, 0);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(kind === 'dot' ? 0.35 : 0.25, 'rgba(255,255,255,.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = grd; x.fillRect(0, 0, s, s);
  if (kind !== 'dot') { // bords latéraux fondus
    x.globalCompositeOperation = 'destination-in';
    const h = x.createLinearGradient(0, 0, s, 0);
    h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.2, 'rgba(0,0,0,1)'); h.addColorStop(0.8, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = h; x.fillRect(0, 0, s, s);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ==========================================================================
   Scène
   ========================================================================== */
export function createForest(container, opts = {}) {
  const t0 = performance.now();
  const variant = opts.variant || 'hero';
  const village = variant === 'village', garden = variant === 'garden' || village;
  const reduced = opts.reduced ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;
  let modeName = opts.mode || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dusk' : 'dawn');
  const rng = rngOf(opts.seed || 20261213);
  /* mode léger (site sur appareil modeste) : moins de pixels, d’herbe et de pollen, pas d’ombres douces, 30 i/s */
  const lite = !!opts.lite;

  /* Rendu net : MSAA, pixel ratio réel (max 2), couleurs sRGB, tone mapping AgX */
  const renderer = new THREE.WebGLRenderer({ antialias: !lite || (devicePixelRatio || 1) < 1.5, alpha: garden, powerPreference: lite ? 'low-power' : 'high-performance' });
  let dprCap = lite ? 1.25 : 2;
  renderer.setPixelRatio(opts.pixelRatio || Math.min(devicePixelRatio || 1, dprCap));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'k3d-canvas';
  container.appendChild(canvas);
  /* si le GPU perd le contexte (veille, onglet lourd), on arrête proprement au lieu de planter */
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); renderer.setAnimationLoop(null); running = false; reduced_stop = true; container.classList.add('k3d-lost'); });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(garden ? 32 : 38, 1, 0.1, 2200);
  const uniforms = { uTime: { value: 0 } };
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  /* Ciel physique (sert aussi d'éclairage d'environnement) */
  const sky = new Sky(); sky.scale.setScalar(2000);
  const skyScene = new THREE.Scene(); skyScene.add(sky);
  const sun = new THREE.DirectionalLight('#fff', 2);
  const hemi = new THREE.HemisphereLight('#fff', '#333', 0.5);
  scene.add(sun, sun.target, hemi);
  sun.castShadow = !lite;
  sun.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  const sc = sun.shadow.camera; const span = garden ? 12 : 42;
  sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 260;

  /* Terrain */
  const terrain = buildTerrain(variant); scene.add(terrain);

  /* Arbres : deux formes (épicéa élancé, sapin plus large), instanciées */
  const needles = branchTexture(renderer);
  const treeMat = new THREE.MeshStandardMaterial({ map: needles, vertexColors: true, roughness: 0.9, metalness: 0,
    alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, dithering: true });
  addWind(treeMat, uniforms, { amp: 0.07, height: 10, sway: 0.55 });
  const geoA = buildConifer({ height: 10, radius: 2.0, cards: 84, seed: 1.3 });
  const geoB = buildConifer({ height: 8, radius: 2.5, cards: 70, seed: 4.1 });
  const maxTrees = garden ? 48 : (coarse ? 520 : 1100);
  const nA = garden ? maxTrees - Math.floor((maxTrees + 0) / 3) : Math.ceil(maxTrees * 0.6);
  const nB = garden ? Math.floor(maxTrees / 3) : Math.ceil(maxTrees * 0.4);
  const treesA = new THREE.InstancedMesh(geoA, treeMat, nA);
  const treesB = new THREE.InstancedMesh(geoB, treeMat, nB);
  [treesA, treesB].forEach((m) => { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); });

  /* Village : deux modèles de maisons, instanciés (un appel de dessin chacun) */
  let housesA = null, housesB = null;
  if (village) {
    const houseMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0, dithering: true });
    housesA = new THREE.InstancedMesh(buildHouse(0), houseMat, Math.ceil(maxTrees * 0.6));
    housesB = new THREE.InstancedMesh(buildHouse(1), houseMat, Math.ceil(maxTrees * 0.6));
    [housesA, housesB].forEach((m) => { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); });
  }
  const meshes = [treesA, treesB, housesA, housesB].filter(Boolean);

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), tint = new THREE.Color();
  const gardenSlots = [];       // pour le jardin : position, échelle et croissance de chaque arbre

  if (variant === 'hero') {
    let a = 0, b = 0, guard = 0;
    while ((a < treesA.count || b < treesB.count) && guard++ < 40000) {
      const ang = rng() * Math.PI * 2, r = 12 + Math.pow(rng(), 0.75) * 190;
      const x = Math.cos(ang) * r, z = Math.sin(ang) * r - 20;
      if (z > 16) continue;                                         // rien derrière la caméra
      if (z > -6 && Math.abs(x) < 15) continue;                     // avant-plan dégagé
      if (Math.abs(x) < 8 && z > -48) continue;                     // garder l'allée de la clairière ouverte
      if (fbm(x * 0.03, z * 0.03) < 0.36) continue;                 // bosquets naturels, pas une grille
      const sc2 = (0.7 + rng() * 0.9) * (1 + Math.min(1, r / 120) * 0.5);
      v.set(x, heightAt(x, z, variant) - 0.2, z);
      q.setFromAxisAngle(up, rng() * Math.PI * 2);
      s3.set(sc2 * (0.9 + rng() * 0.2), sc2, sc2 * (0.9 + rng() * 0.2));
      m4.compose(v, q, s3);
      tint.setHSL(0.33 + (rng() - 0.5) * 0.04, 0.9, 0.5).lerp(new THREE.Color(1, 1, 1), 0.88);
      const target = rng() < 0.6 ? treesA : treesB;
      const idx = target === treesA ? a : b;
      if (idx >= target.count) continue;
      target.setMatrixAt(idx, m4); target.setColorAt(idx, tint);
      if (target === treesA) a++; else b++;
    }
  } else {
    // jardin : spirale de Fibonacci, chaque arbre (ou maison) a sa place fixe
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pick = (i) => !village ? (i % 3 === 2 ? treesB : treesA)
      : (i % 5 === 1 ? treesA : i % 5 === 3 ? treesB : (i % 2 ? housesB : housesA));   // village : 3 maisons pour 2 arbres
    for (let i = 0; i < maxTrees; i++) {
      const r = (village ? 1.4 : 1.1) + Math.sqrt(i) * (village ? 1.45 : 1.3), ang = i * golden;
      const x = Math.cos(ang) * r, z = Math.sin(ang) * r, mesh = pick(i), house = mesh === housesA || mesh === housesB;
      gardenSlots.push({ x, z, y: heightAt(x, z, variant), mesh, grow: 0, from: 0, target: 0, t0: 0,
        rot: house ? Math.PI / 2 - ang + (rng() - 0.5) * 0.5 : rng() * 6.28,      // les maisons regardent la place du village
        scale: house ? 0.78 + rng() * 0.16 : (village ? 0.3 : 0.26) + rng() * 0.14 });
    }
    // index dans chaque InstancedMesh
    const next = new Map();
    gardenSlots.forEach((s) => { const k = next.get(s.mesh) || 0; s.idx = k; next.set(s.mesh, k + 1); });
    meshes.forEach((m) => { m.count = 0; });
  }
  [treesA, treesB].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });

  /* Rochers moussus dans la clairière */
  const rockMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, dithering: true });
  const rocks = new THREE.InstancedMesh(buildRock(2.3), rockMat, garden ? 3 : 14);
  for (let i = 0; i < rocks.count; i++) {
    const ang = rng() * 6.28, r = garden ? 4 + rng() * 3 : 6 + rng() * 18;
    const x = Math.cos(ang) * r, z = Math.sin(ang) * r - (garden ? 0 : 8);
    const k = garden ? 0.35 + rng() * 0.25 : 0.4 + rng() * 1.1;
    m4.compose(v.set(x, heightAt(x, z, variant) - k * 0.15, z), q.setFromAxisAngle(up, rng() * 6.28), s3.set(k * 1.3, k, k));
    rocks.setMatrixAt(i, m4);
  }
  rocks.castShadow = true; rocks.receiveShadow = true; scene.add(rocks);

  /* Herbe : un seul appel de dessin, vent dans le shader */
  const grassMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, dithering: true });
  addWind(grassMat, uniforms, { amp: 0.12, height: 0.42, sway: 1.35 });
  const grassMax = garden ? 5000 : lite ? 4000 : (coarse ? 9000 : 26000);
  const grass = new THREE.InstancedMesh(buildBlade(), grassMat, grassMax);
  for (let i = 0; i < grassMax; i++) {
    let x, z;
    if (garden) { const r = Math.sqrt(rng()) * 8.6, a2 = rng() * 6.28; x = Math.cos(a2) * r; z = Math.sin(a2) * r; }
    else { const r = Math.pow(rng(), 0.6) * 46, a2 = rng() * 6.28; x = Math.cos(a2) * r; z = Math.sin(a2) * r * 0.9 - 6; }
    const k = 0.5 + rng() * 0.7;
    m4.compose(v.set(x, heightAt(x, z, variant) - 0.02, z), q.setFromAxisAngle(up, rng() * 6.28), s3.set(k, k * (0.7 + rng() * 0.6), k));
    grass.setMatrixAt(i, m4);
    grass.setColorAt(i, tint.setRGB(0.85 + rng() * 0.25, 0.9 + rng() * 0.15, 0.8 + rng() * 0.2));
  }
  grass.receiveShadow = true; grass.frustumCulled = false; scene.add(grass);

  /* Nappes de brume entre les rangées d'arbres (site seulement) */
  const mists = [];
  if (variant === 'hero') {
    const tex = softTexture('sheet');
    [[-34, 9, 0.32], [-62, 13, 0.38], [-96, 17, 0.45], [-140, 24, 0.55], [-200, 32, 0.6]].forEach(([z, h, o], i) => {
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: o, depthWrite: false, fog: true, color: '#ffffff' });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(520, h), mat);
      mesh.position.set((i % 2 ? 1 : -1) * 20, h * 0.38 + heightAt(0, z, 'hero'), z);
      mesh.userData.drift = (i % 2 ? 1 : -1) * (0.6 + i * 0.15);
      mists.push(mesh); scene.add(mesh);
    });
  }

  /* Pollen dans la lumière */
  const pollenN = garden ? 60 : lite ? 120 : 380;
  const pg = new THREE.BufferGeometry(), pp = new Float32Array(pollenN * 3);
  for (let i = 0; i < pollenN; i++) {
    if (garden) pp.set([(rng() - 0.5) * 16, 0.5 + rng() * 5, (rng() - 0.5) * 16], i * 3);
    else pp.set([(rng() - 0.5) * 40, 0.4 + rng() * 9, 8 - rng() * 40], i * 3);
  }
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pollen = new THREE.Points(pg, new THREE.PointsMaterial({ size: garden ? 0.06 : 0.09, map: softTexture('dot'), transparent: true, depthWrite: false, opacity: 0.75, fog: true }));
  scene.add(pollen);

  /* ---------- Ambiance (clair / sombre) ---------- */
  function applyMode(name) {
    modeName = name; const M = MODES[name];
    const elev = garden ? Math.max(M.elevation, 16) : M.elevation;   // le jardin garde assez de lumière pour se lire
    const phi = THREE.MathUtils.degToRad(90 - elev), theta = THREE.MathUtils.degToRad(M.azimuth);
    const sunDir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
    const u = sky.material.uniforms;
    u.turbidity.value = M.turbidity; u.rayleigh.value = M.rayleigh; u.mieCoefficient.value = M.mie; u.mieDirectionalG.value = M.mieG;
    u.sunPosition.value.copy(sunDir);
    if (envRT) envRT.dispose();
    skyScene.add(sky);                                   // le ciel sert d'abord à l'éclairage
    envRT = pmrem.fromScene(skyScene, 0.04, 0.1, 3000);
    if (variant === 'hero') scene.add(sky);              // puis d'arrière-plan net (pas de brume sur le ciel)
    scene.environment = envRT.texture;
    scene.environmentIntensity = M.env;
    renderer.toneMappingExposure = M.exposure * (garden ? (name === 'dusk' ? 1.75 : 1.2) : 1);

    let fogColor = new THREE.Color(M.fog);
    if (garden) {
      // la brume prend la couleur réelle de la carte : le jardin se fond dans l'interface
      const bg = getComputedStyle(container).backgroundColor;
      const m = bg.match(/[\d.]+/g); if (m) fogColor = new THREE.Color(`rgb(${m[0]},${m[1]},${m[2]})`);
      scene.fog = new THREE.Fog(fogColor, 22, 44);
      scene.background = null;
    } else {
      scene.fog = new THREE.FogExp2(fogColor, M.density);
      scene.background = null;
    }
    sun.color.set(M.sun); sun.intensity = M.sunI;
    sun.position.copy(sunDir).multiplyScalar(120); sun.position.y = Math.max(sun.position.y, 14);
    hemi.color.set(M.hemiSky); hemi.groundColor.set(M.hemiGround); hemi.intensity = M.hemiI * (garden ? 1.6 : 1);
    mists.forEach((mm) => mm.material.color.copy(fogColor).lerp(new THREE.Color(1, 1, 1), name === 'dawn' ? 0.35 : 0.08));
    pollen.material.color.set(M.pollen);
    requestRender();
  }

  /* ---------- Caméra ---------- */
  const cam = { p: opts.progress || 0, mx: 0, my: 0, cur: new THREE.Vector3(), look: new THREE.Vector3() };
  function cameraTarget(out, look) {
    if (garden) { out.set(cam.mx * 0.6, 8.5 + cam.my * 0.4, 19); look.set(0, 1.2, 0); return; }
    const p = easeOut(cam.p);
    out.set(cam.mx * 1.2, 3.6 - p * 1.0 + cam.my * 0.4, 26 - p * 22);
    look.set(cam.mx * 0.6, 3.4 - p * 1.0, -40);
  }
  cameraTarget(cam.cur, cam.look); camera.position.copy(cam.cur); camera.lookAt(cam.look);
  const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();

  const onPointer = (e) => { if (reduced || coarse) return; const r = container.getBoundingClientRect(); cam.mx = ((e.clientX - r.left) / r.width - 0.5) * 2; cam.my = -((e.clientY - r.top) / r.height - 0.5) * 2; };
  addEventListener('pointermove', onPointer, { passive: true });

  /* ---------- Taille réelle du conteneur ---------- */
  const resize = () => {
    const w = Math.max(1, container.clientWidth), h = Math.max(1, container.clientHeight);
    renderer.setSize(w, h, false); canvas.style.width = '100%'; canvas.style.height = '100%';
    camera.aspect = w / h; camera.fov = garden ? 32 : (w / h < 0.8 ? 52 : 38);
    camera.updateProjectionMatrix(); requestRender();
  };
  const ro = new ResizeObserver(resize); ro.observe(container);

  /* ---------- Boucle : pause hors écran / onglet caché ---------- */
  let reduced_stop = false;
  let visible = true, running = false, last = performance.now(), needsRender = true, frames = 0, acc = 0, tier = 0, firstFrame = true;
  let hud = null, hudAcc = 0, hudFrames = 0;
  if (opts.hud) { hud = document.createElement('div'); hud.className = 'k3d-hud'; container.appendChild(hud); }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0 });
  io.observe(container);
  const onVis = () => sync(); document.addEventListener('visibilitychange', onVis);
  function sync() {
    const want = visible && !document.hidden && !reduced && !reduced_stop;
    if (want && !running) { running = true; last = performance.now(); renderer.setAnimationLoop(loop); }
    else if (!want && running) { running = false; renderer.setAnimationLoop(null); }
    if (reduced) requestRender();
  }
  function requestRender() { needsRender = true; if (!running) requestAnimationFrame(() => { if (needsRender) { draw(0); } }); }

  /* Baisse de qualité automatique si l'appareil peine (mesure sur ~2 s) */
  function degrade() {
    tier++;
    if (tier === 1) { dprCap = 1.5; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, dprCap)); grass.count = Math.floor(grass.count * 0.6); }
    if (tier === 3) { renderer.setAnimationLoop(null); running = false; reduced_stop = true; requestRender(); return; }
    if (tier === 2) { sun.castShadow = false; renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); dprCap = 1.25; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, dprCap)); }
    resize();
  }

  let skip = false;
  function loop(now) {
    if (lite) { skip = !skip; if (skip) return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    draw(dt);
    if (tier < 3 && frames < 240) { frames++; if (frames > 30) { acc += dt; if (frames === 150 && acc / 120 > (lite ? 1 / 22 : 1 / 42)) { degrade(); frames = 0; acc = 0; } } }
    if (hud) { hudAcc += dt; hudFrames++; if (hudAcc > 0.5) { const i = renderer.info.render; hud.textContent = `${Math.round(hudFrames / hudAcc)} i/s · ${i.calls} appels · ${(i.triangles / 1000).toFixed(0)} k triangles · pixel ratio ${renderer.getPixelRatio().toFixed(2)} · niveau ${tier}`; hudAcc = 0; hudFrames = 0; } }
  }

  function draw(dt) {
    needsRender = false;
    uniforms.uTime.value += dt;
    cameraTarget(tmpP, tmpL);
    const k = reduced ? 1 : 1 - Math.pow(0.0015, dt);              // amortissement indépendant des i/s
    cam.cur.lerp(tmpP, k); cam.look.lerp(tmpL, k);
    camera.position.copy(cam.cur); camera.lookAt(cam.look);
    mists.forEach((m) => { m.position.x += m.userData.drift * dt; if (Math.abs(m.position.x) > 60) m.userData.drift *= -1; });
    const pa = pollen.geometry.attributes.position;
    if (dt) { for (let i = 0; i < pa.count; i++) { pa.setY(i, pa.getY(i) + Math.sin(uniforms.uTime.value * 0.6 + i) * dt * 0.08); pa.setX(i, pa.getX(i) + Math.cos(uniforms.uTime.value * 0.4 + i * 1.3) * dt * 0.06); } pa.needsUpdate = true; }
    if (garden) growStep(performance.now());
    renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; container.dataset.readyMs = Math.round(performance.now() - t0); container.classList.add('k3d-ready'); opts.onReady && opts.onReady(); }
  }

  /* ---------- Jardin : les arbres poussent (900 ms, arrivée qui ralentit) ---------- */
  function setTrees(n) {
    if (!garden) return;
    n = Math.max(0, Math.min(gardenSlots.length, Math.round(n)));
    const now = performance.now();
    gardenSlots.forEach((s, i) => {
      const t = i < n ? 1 : 0;
      if (s.target !== t) { s.target = t; s.from = s.grow; s.t0 = now + (t ? Math.max(0, i - currentShown()) * 90 : 0); }
    });
    meshes.forEach((m) => { m.count = gardenSlots.filter((s) => s.mesh === m).length; });
    if (reduced) gardenSlots.forEach((s) => { s.grow = s.target; s.from = s.target; });
    growStep(now, true); requestRender();
  }
  const currentShown = () => gardenSlots.filter((s) => s.grow > 0.99).length;
  function growStep(now, force) {
    let moving = false;
    for (const s of gardenSlots) {
      if (s.grow !== s.target || force) {
        const d = reduced ? 1 : Math.min(1, Math.max(0, (now - s.t0) / 900));
        s.grow = s.from + (s.target - s.from) * easeOut(d);
        if (d < 1) moving = true; else s.grow = s.target;
        const k = s.scale * Math.max(0.0001, s.grow);
        m4.compose(v.set(s.x, s.y - 0.05, s.z), q.setFromAxisAngle(up, s.rot), s3.set(k, k * (0.6 + 0.4 * s.grow), k));
        s.mesh.setMatrixAt(s.idx, m4);
      }
    }
    meshes.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
    if (moving && !running) requestRender();
  }

  /* ---------- Libérer la mémoire ---------- */
  let destroyed = false;
  let compiled = Promise.resolve();
  function destroy() {
    destroyed = true;
    renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', onVis); removeEventListener('pointermove', onPointer);
    canvas.remove(); hud && hud.remove();
    compiled.then(() => {          // la compilation des shaders doit être finie avant de libérer le GPU
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { [].concat(o.material).forEach((m) => { m.map && m.map.dispose(); m.dispose(); }); } });
      sky.geometry.dispose(); sky.material.dispose(); envRT && envRT.dispose(); pmrem.dispose();
      renderer.dispose();
    });
  }

  applyMode(modeName); resize();
  compiled = (renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve()).catch(() => {});
  compiled.then(() => { if (!destroyed) sync(); });
  if (reduced) requestRender();

  return {
    setProgress(p) { cam.p = Math.min(1, Math.max(0, p)); if (!running) requestRender(); },
    setMode(name) { if (MODES[name] && name !== modeName) applyMode(name); },
    setTrees, destroy,
    get info() { return { tier, pixelRatio: renderer.getPixelRatio(), calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }; },
  };
}

/* ==========================================================================
   Image figée pour les fonds d'ambiance : la scène est calculée une seule fois,
   puis tout est libéré. Rien ne tourne pendant le minuteur.
   ========================================================================== */
export function renderStill({ width = 1600, height = 1000, mode = 'dawn', progress = 0.3, quality = 0.86 } = {}) {
  return new Promise((resolve, reject) => {
    const box = document.createElement('div');
    box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:fixed;top:0;left:' + -(width + 200) + 'px;width:' + width + 'px;height:' + height + 'px;pointer-events:none;contain:strict';
    document.body.appendChild(box);
    let f = null, settled = false;
    const end = () => setTimeout(() => { if (f) f.destroy(); box.parentNode && box.parentNode.removeChild(box); });
    try {
      f = createForest(box, { variant: 'hero', mode, progress, reduced: true, pixelRatio: 1, onReady() {
        if (settled) return; settled = true;
        try { resolve(box.querySelector('canvas').toDataURL('image/jpeg', quality)); } catch (e) { reject(e); }
        end();
      } });
    } catch (e) { end(); reject(e); }
    setTimeout(() => { if (!settled) { settled = true; reject(new Error('délai dépassé')); end(); } }, 15000);
  });
}
