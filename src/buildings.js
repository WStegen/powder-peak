import * as THREE from 'three';
import { WORLD, heightAt, slopeDegreesAt } from './terrain.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { dist2D, makeGableRoofGeometry, makeTextTexture } from './utils.js';
import { distanceToRun } from './runs.js';

export const BUILDING_TYPES = {
  cafe: {
    key: 'cafe', name: 'Cocoa Chalet', icon: '☕', cost: 2000, appeal: 6, capacity: 8, income: 0.35, radius: 4.3,
    desc: 'Hot cocoa, cinnamon rolls and marshmallows. Pure cozy.', color: '#c98d58', requireResearch: null,
  },
  bakery: {
    key: 'bakery', name: 'Sugar Pine Bakery', icon: '🥐', cost: 2800, appeal: 6, capacity: 8, income: 0.38, radius: 4.3,
    desc: 'Fresh pastries and cinnamon buns every morning.', color: '#d9a25f', requireResearch: null,
  },
  rental: {
    key: 'rental', name: 'Ski & Board Rental', icon: '🎿', cost: 2600, appeal: 6, capacity: 12, income: 0.35, radius: 4.6,
    desc: 'Gear up guests with skis, boards and warm mittens.', color: '#5f8fb5', requireResearch: null,
  },
  gift: {
    key: 'gift', name: 'Pine Gift Shop', icon: '🎁', cost: 2200, appeal: 5, capacity: 10, income: 0.25, radius: 4.4,
    desc: 'Postcards, knit sweaters and tiny carved pine trees.', color: '#5f8f6d', requireResearch: null,
  },
  cabin: {
    key: 'cabin', name: 'Cozy Cabin', icon: '🏡', cost: 1600, appeal: 4, capacity: 10, income: 0.2, radius: 4.2,
    desc: 'A snug little stay for a few lucky guests.', color: '#a9784f', requireResearch: null,
  },
  restaurant: {
    key: 'restaurant', name: 'Peak Bistro', icon: '🍽️', cost: 4200, appeal: 8, capacity: 16, income: 0.45, radius: 5.4,
    desc: 'Warm mountain meals. Guests linger and spend generously.', color: '#d9513f', requireResearch: null,
  },
  hotel: {
    key: 'hotel', name: 'Alpine Lodge', icon: '🏨', cost: 6500, appeal: 10, capacity: 40, income: 0.3, radius: 7.2,
    desc: 'Beds for 40 guests. A landmark that brings the whole resort to life.', color: '#c97a52', requireResearch: null,
  },
  hostel: {
    key: 'hostel', name: 'Pine Hostel', icon: '🛏️', cost: 5200, appeal: 6, capacity: 26, income: 0.22, radius: 5.8,
    desc: 'Bunks for backpackers. Cheap, cheerful and full of stories.', color: '#b07a4e', requireResearch: 'bunk_stays',
  },
  pizzeria: {
    key: 'pizzeria', name: 'Slice Station', icon: '🍕', cost: 6000, appeal: 8, capacity: 14, income: 0.55, radius: 5.0,
    desc: 'Wood-fired pizza by the slice. Always a queue at lunch.', color: '#c95b3e', requireResearch: 'apres_dining',
  },
  brewpub: {
    key: 'brewpub', name: 'Timber Brew Pub', icon: '🍺', cost: 9000, appeal: 11, capacity: 18, income: 0.75, radius: 5.6,
    desc: 'Local craft beer, board games and a roaring fire.', color: '#8a5a36', requireResearch: 'apres_dining',
  },
  outfitters: {
    key: 'outfitters', name: 'Alpine Outfitters', icon: '🧥', cost: 7500, appeal: 8, capacity: 10, income: 0.6, radius: 4.7,
    desc: 'Designer jackets, wool sweaters and fancy goggles.', color: '#6f7fa8', requireResearch: 'boutique_retail',
  },
  icerink: {
    key: 'icerink', name: 'Frozen Pond Rink', icon: '⛸️', cost: 8000, appeal: 14, capacity: 6, income: 0.35, radius: 8.6,
    desc: 'An outdoor skating rink that sparkles under the string lights.', color: '#7fb6d4', requireResearch: 'winter_fun',
  },
  skischool: {
    key: 'skischool', name: 'Powder Peak Ski School', icon: '⛷️', cost: 7000, appeal: 9, capacity: 12, income: 0.5, radius: 5.2,
    desc: 'Friendly instructors turning first-timers into confident carvers.', color: '#4f8f7a', requireResearch: 'winter_fun',
  },
  spa: {
    key: 'spa', name: 'Pine Spa & Sauna', icon: '🧖', cost: 14000, appeal: 15, capacity: 16, income: 0.95, radius: 6.2,
    desc: 'Steam, saunas and hot tubs. The ultimate après-ski recovery.', color: '#b08aa0', requireResearch: 'wellness',
  },
  cinema: {
    key: 'cinema', name: 'Cozy Cinema', icon: '🎬', cost: 13000, appeal: 12, capacity: 20, income: 0.8, radius: 6.3,
    desc: 'Classic mountain movies with blankets and unlimited popcorn.', color: '#5c5478', requireResearch: 'nightlife',
  },
  grandhotel: {
    key: 'grandhotel', name: 'Grand Alpine Palace', icon: '🏰', cost: 32000, appeal: 26, capacity: 90, income: 0.95, radius: 10.2,
    desc: 'A grand multi-storey landmark hotel for 90 guests.', color: '#d3a86a', requireResearch: 'grand_hotels',
  },
  villas: {
    key: 'villas', name: 'Summit Villas', icon: '🏘️', cost: 48000, appeal: 24, capacity: 60, income: 1.25, radius: 9.2,
    desc: 'Ultra-premium private chalets with private hot tubs and mountain views.', color: '#a67a52', requireResearch: 'luxury_villas',
  },
};

export const BUILDING_ORDER = [
  'cafe', 'bakery', 'rental', 'gift', 'cabin', 'restaurant', 'hotel',
  'hostel', 'pizzeria', 'brewpub', 'outfitters', 'icerink', 'skischool',
  'spa', 'cinema', 'grandhotel', 'villas',
];

const matCache = new Map();
function stdMat(color, opts = {}) {
  const key = `${color}|${opts.emissive ?? ''}|${opts.emissiveIntensity ?? ''}|${opts.roughness ?? 0.85}|${opts.flatShading ? 1 : 0}|${opts.metalness ?? 0}`;
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: opts.roughness ?? 0.85,
      metalness: opts.metalness ?? 0,
      flatShading: !!opts.flatShading,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 1,
    });
    matCache.set(key, m);
  }
  return m;
}

const SNOW = '#f8fbff';
const STONE = '#9a8c7c';
const WOOD = '#6d4c36';
const DARKWOOD = '#5a3e2c';
const WINDOW_COLOR = '#ffe2a3';
const WINDOW_EMISSIVE = '#ffb347';

function windowMat() {
  return stdMat(WINDOW_COLOR, { emissive: WINDOW_EMISSIVE, emissiveIntensity: 1.35, roughness: 0.35 });
}

function addBox(parent, w, h, d, x, y, z, material, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (opts.rotY) mesh.rotation.y = opts.rotY;
  if (opts.rotX) mesh.rotation.x = opts.rotX;
  if (opts.rotZ) mesh.rotation.z = opts.rotZ;
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  parent.add(mesh);
  return mesh;
}

function addGable(parent, w, h, d, x, y, z, material, opts = {}) {
  const mesh = new THREE.Mesh(makeGableRoofGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (opts.rotY) mesh.rotation.y = opts.rotY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addWindow(parent, w, h, x, y, z, opts = {}) {
  const frame = addBox(parent, w + 0.18, h + 0.18, 0.08, x, y, z, stdMat(DARKWOOD), { cast: false });
  const pane = addBox(parent, w, h, 0.07, x, y, z + 0.04, windowMat(), { cast: false });
  addBox(parent, 0.07, h, 0.05, x, y, z + 0.09, stdMat(DARKWOOD), { cast: false });
  addBox(parent, w, 0.07, 0.05, x, y, z + 0.09, stdMat(DARKWOOD), { cast: false });
  if (opts.rotY) {
    frame.rotation.y = opts.rotY;
    pane.rotation.y = opts.rotY;
  }
  return pane;
}

function addSideWindows(parent, halfW, halfD, y, count = 2) {
  for (const sx of [-1, 1]) {
    const rotY = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    for (let i = 0; i < count; i++) {
      const sz = count === 1 ? 0 : -halfD * 0.45 + (i / (count - 1)) * halfD * 0.9;
      addWindow(parent, 0.78, 0.92, sx * (halfW + 0.06), y, sz, { rotY });
    }
  }
}

function addSign(parent, text, w, h, x, y, z, opts = {}) {
  const tex = makeTextTexture(text, {
    width: 512,
    height: 110,
    bg: opts.bg || '#6b4a34',
    fg: opts.fg || '#fff3dd',
    accent: opts.accent || '#e9b25c',
    font: opts.font || 'bold 56px Georgia',
  });
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  plane.position.set(x, y, z);
  if (opts.rotY) plane.rotation.y = opts.rotY;
  parent.add(plane);
  return plane;
}

function addChimney(parent, x, y, z, h = 2.0) {
  addBox(parent, 0.72, h, 0.72, x, y + h / 2, z, stdMat('#8a7a6c', { flatShading: true }));
  addBox(parent, 0.9, 0.16, 0.9, x, y + h + 0.05, z, stdMat(SNOW));
  return new THREE.Vector3(x, y + h + 0.25, z);
}

function addDoor(parent, x, y, z, w = 1.05, h = 1.95, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const door = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.12), stdMat('#5f402c'));
  door.position.y = h / 2;
  door.castShadow = false;
  g.add(door);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), stdMat('#e7b95c', { metalness: 0.4, roughness: 0.35 }));
  knob.position.set(w * 0.28, h * 0.52, 0.09);
  g.add(knob);
  parent.add(g);
  return g;
}

function mergeBuildingMeshes(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const local = new THREE.Matrix4();
  const stdGeos = [];
  const winGeos = [];
  const signs = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    local.multiplyMatrices(inv, o.matrixWorld);
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(local);
    const m = o.material;
    if (m.map) {
      signs.push(new THREE.Mesh(geo, m));
      return;
    }
    geo.deleteAttribute('uv');
    geo.deleteAttribute('uv1');
    geo.deleteAttribute('tangent');
    if (m.emissive && m.emissive.r + m.emissive.g + m.emissive.b > 0.1 && m.emissiveIntensity > 0.5) {
      winGeos.push(geo);
      return;
    }
    const c = new THREE.Color(m.color);
    const count = geo.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    stdGeos.push(geo);
  });
  while (root.children.length) root.remove(root.children[0]);
  if (stdGeos.length) {
    const mergedGeo = mergeGeometries(stdGeos, false);
    stdGeos.forEach((g) => g.dispose());
    const mesh = new THREE.Mesh(
      mergedGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, flatShading: false })
    );
    root.add(mesh);
  }
  if (winGeos.length) {
    const mergedWin = mergeGeometries(winGeos, false);
    winGeos.forEach((g) => g.dispose());
    root.add(new THREE.Mesh(mergedWin, windowMat()));
  }
  for (const s of signs) root.add(s);
  return root;
}

function addManyWindows(parent, cols, rows, startX, gapX, startY, gapY, z, w = 0.85, h = 1.0) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      addWindow(parent, w, h, startX + c * gapX, startY + r * gapY, z);
    }
  }
}

/** Build the low-poly mesh for a building type. Front faces +z. **/
export function createBuildingMesh(type) {
  const def = BUILDING_TYPES[type];
  const g = new THREE.Group();
  let chimneyLocal = new THREE.Vector3(0, 5, 0);

  if (type === 'hotel') {
    addBox(g, 7.4, 0.9, 5.8, 0, 0.45, 0, stdMat(STONE));
    addBox(g, 7.0, 3.2, 5.4, 0, 2.5, 0, stdMat('#e4c49e'));
    addBox(g, 6.2, 2.2, 4.6, 0, 5.2, 0, stdMat('#d8b48c'));
    addGable(g, 7.8, 2.4, 6.0, 0, 6.3, 0, stdMat(SNOW, { flatShading: true }));
    addBox(g, 6.6, 0.18, 0.95, 0, 4.14, 2.95, stdMat(WOOD));
    addBox(g, 6.6, 0.55, 0.1, 0, 4.55, 3.4, stdMat(WOOD));
    for (let i = -3; i <= 3; i++) addBox(g, 0.1, 0.55, 0.1, i * 1.05, 4.35, 3.4, stdMat(WOOD));
    addWindow(g, 0.9, 1.05, -2.2, 2.45, 2.73);
    addWindow(g, 0.9, 1.05, 0, 2.45, 2.73);
    addWindow(g, 0.9, 1.05, 2.2, 2.45, 2.73);
    addWindow(g, 0.78, 0.92, -1.75, 5.2, 2.34);
    addWindow(g, 0.78, 0.92, 0, 5.2, 2.34);
    addWindow(g, 0.78, 0.92, 1.75, 5.2, 2.34);
    addSideWindows(g, 3.5, 2.7, 2.45);
    addSideWindows(g, 3.1, 2.3, 5.2);
    addDoor(g, 0, 0.9, 2.78, 1.15, 2.05);
    addSign(g, 'ALPINE LODGE', 3.3, 0.66, 0, 3.58, 2.8, { bg: '#6b4a34', accent: '#e9b25c' });
    chimneyLocal = addChimney(g, 2.3, 6.6, -0.9, 2.3);
    addBox(g, 2.2, 0.25, 1.0, 0, 0.12, 3.35, stdMat(STONE));
  } else if (type === 'restaurant') {
    addBox(g, 6.3, 0.7, 4.9, 0, 0.35, 0, stdMat(STONE));
    addBox(g, 5.9, 2.9, 4.5, 0, 2.15, 0, stdMat('#f0dcc0'));
    addGable(g, 6.9, 2.0, 5.3, 0, 3.6, 0, stdMat(SNOW, { flatShading: true }));
    for (let i = 0; i < 6; i++) addBox(g, 0.88, 0.12, 1.15, -2.2 + i * 0.88, 2.82, 2.86, stdMat(i % 2 === 0 ? '#d9513f' : '#fff1dc'), { rotX: 0.16 });
    addWindow(g, 1.35, 1.05, -1.45, 2.0, 2.29);
    addWindow(g, 1.35, 1.05, 1.45, 2.0, 2.29);
    addSideWindows(g, 2.95, 2.25, 2.0);
    addDoor(g, 0, 0.7, 2.34, 1.0, 1.85);
    addSign(g, 'PEAK BISTRO', 2.9, 0.58, 0, 3.32, 2.34, { bg: '#7b332a', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, -2.05, 4.35, -0.9, 2.0);
    for (const tx of [-2.05, 2.05]) {
      const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.09, 10), stdMat(WOOD));
      tableTop.position.set(tx, 1.05, 3.55);
      tableTop.castShadow = true;
      g.add(tableTop);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.85, 6), stdMat(DARKWOOD));
      leg.position.set(tx, 0.62, 3.55);
      g.add(leg);
      const snowTop = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 8), stdMat(SNOW));
      snowTop.position.set(tx, 1.12, 3.55);
      g.add(snowTop);
    }
    addBox(g, 2.2, 0.25, 1.0, 0, 0.12, 3.15, stdMat(STONE));
  } else if (type === 'cafe') {
    addBox(g, 4.5, 0.55, 3.9, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 4.1, 2.7, 3.5, 0, 1.85, 0, stdMat('#f3d9b8'));
    addGable(g, 4.9, 1.7, 4.3, 0, 3.2, 0, stdMat(SNOW, { flatShading: true }));
    for (let i = 0; i < 4; i++) addBox(g, 0.85, 0.11, 0.85, -1.27 + i * 0.85, 2.72, 2.05, stdMat(i % 2 ? '#fff1dc' : '#c96f4a'), { rotX: 0.18 });
    addWindow(g, 1.8, 1.1, 0, 1.95, 1.79);
    addSideWindows(g, 2.05, 1.75, 1.95);
    addDoor(g, 1.35, 0.55, 1.8, 0.85, 1.75);
    addSign(g, 'COCOA CHALET', 2.6, 0.55, -0.3, 3.02, 1.84, { bg: '#6b4a34', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, -1.2, 3.85, -0.75, 1.8);
    addBox(g, 1.6, 0.5, 0.55, -1.2, 0.65, 2.6, stdMat(WOOD));
    addBox(g, 1.7, 0.12, 0.62, -1.2, 0.95, 2.6, stdMat(SNOW));
  } else if (type === 'bakery') {
    addBox(g, 4.4, 0.5, 3.8, 0, 0.25, 0, stdMat(STONE));
    addBox(g, 4.0, 2.55, 3.4, 0, 1.78, 0, stdMat('#f2d7b0'));
    addGable(g, 4.8, 1.55, 4.2, 0, 3.05, 0, stdMat(SNOW, { flatShading: true }));
    for (let i = 0; i < 5; i++) addBox(g, 0.72, 0.1, 0.9, -1.45 + i * 0.72, 2.55, 2.0, stdMat(i % 2 ? '#f6e3c6' : '#d9a25f'), { rotX: 0.18 });
    addWindow(g, 1.55, 1.0, -0.55, 1.8, 1.74);
    addSideWindows(g, 2.0, 1.7, 1.8);
    addDoor(g, 1.2, 0.5, 1.75, 0.85, 1.75);
    addSign(g, 'SUGAR PINE BAKERY', 3.1, 0.52, 0, 2.92, 1.79, { bg: '#8a5a36', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, 1.3, 3.65, -0.7, 1.7);
    // bread basket
    addBox(g, 0.8, 0.4, 0.5, -1.35, 0.72, 2.35, stdMat('#c98d58'));
  } else if (type === 'rental') {
    addBox(g, 5.1, 0.55, 4.1, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 4.7, 2.8, 3.7, 0, 1.9, 0, stdMat('#a7c0d6'));
    addGable(g, 5.4, 1.65, 4.4, 0, 3.3, 0, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.7, 1.05, -0.5, 1.95, 1.89);
    addSideWindows(g, 2.35, 1.85, 1.95);
    addDoor(g, 1.45, 0.55, 1.9, 0.9, 1.85);
    addSign(g, 'SKI RENTAL', 2.8, 0.56, 0, 3.02, 1.93, { bg: '#3f5f7d', accent: '#e9b25c' });
    chimneyLocal = addChimney(g, -1.55, 4.0, -0.7, 1.7);
    const skiColors = ['#e0a13a', '#d9513f', '#3fa35f', '#e07a9a'];
    for (let i = 0; i < 4; i++) addBox(g, 0.12, 2.0, 0.05, 0.6 + i * 0.26, 1.02, 2.25, stdMat(skiColors[i]), { rotZ: 0.12, rotY: 0.15 });
    addBox(g, 0.38, 1.7, 0.07, -1.5, 0.95, 2.2, stdMat('#5a9e6f'), { rotZ: -0.16 });
  } else if (type === 'gift') {
    addBox(g, 4.6, 0.55, 4.0, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 4.2, 2.75, 3.6, 0, 1.88, 0, stdMat('#b8cfae'));
    addGable(g, 4.9, 1.7, 4.3, 0, 3.3, 0, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.5, 1.1, -0.7, 1.95, 1.84);
    addSideWindows(g, 2.1, 1.8, 1.95);
    addDoor(g, 1.15, 0.55, 1.85, 0.95, 1.85);
    addSign(g, 'PINE GIFTS', 2.6, 0.56, 0, 3.02, 1.88, { bg: '#3d6249', accent: '#e9b25c' });
    chimneyLocal = addChimney(g, 1.4, 3.95, -0.7, 1.6);
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 6, 12), stdMat('#2e6b4f'));
    wreath.position.set(1.15, 1.65, 1.95);
    g.add(wreath);
    addBox(g, 0.18, 0.12, 0.08, 1.15, 1.35, 1.98, stdMat('#d9513f'));
  } else if (type === 'cabin') {
    addBox(g, 3.9, 0.45, 3.8, 0, 0.22, 0, stdMat(STONE));
    addBox(g, 3.6, 2.15, 3.4, 0, 1.52, 0, stdMat('#b98b62'));
    addGable(g, 4.6, 2.15, 4.2, 0, 2.6, 0, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.15, 0.95, -0.75, 1.7, 1.74);
    addSideWindows(g, 1.8, 1.7, 1.7);
    addDoor(g, 0.85, 0.45, 1.75, 0.85, 1.7);
    chimneyLocal = addChimney(g, 1.05, 3.7, -0.55, 1.5);
    addBox(g, 2.1, 0.14, 0.7, 0, 0.58, 2.0, stdMat(WOOD));
    addBox(g, 2.2, 0.1, 0.75, 0, 0.68, 2.0, stdMat(SNOW));
  } else if (type === 'hostel') {
    addBox(g, 7.2, 0.55, 5.0, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 6.8, 3.4, 4.6, 0, 2.0, 0, stdMat('#c69a6a'));
    addGable(g, 7.6, 1.9, 5.4, 0, 3.7, 0, stdMat(SNOW, { flatShading: true }));
    addManyWindows(g, 4, 1, -2.25, 1.5, 2.1, 1.2, 2.34, 0.82, 0.95);
    addSideWindows(g, 3.4, 2.3, 2.1, 2);
    addDoor(g, -1.4, 0.55, 2.38, 1.0, 1.95);
    addSign(g, 'PINE HOSTEL', 3.1, 0.58, 0, 3.3, 2.38, { bg: '#6b4a34', accent: '#e9b25c' });
    chimneyLocal = addChimney(g, -2.4, 4.4, -0.9, 2.0);
    addBox(g, 2.4, 0.14, 1.1, 0.9, 0.55, 3.0, stdMat(WOOD));
    for (const lx of [0.0, 1.8]) addBox(g, 0.12, 0.55, 0.12, lx, 0.28, 3.4, stdMat(DARKWOOD));
  } else if (type === 'pizzeria') {
    addBox(g, 5.4, 0.55, 4.3, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 5.0, 2.8, 3.9, 0, 1.9, 0, stdMat('#e7c9a4'));
    addGable(g, 5.7, 1.7, 4.6, 0, 3.3, 0, stdMat(SNOW, { flatShading: true }));
    for (let i = 0; i < 6; i++) addBox(g, 0.8, 0.11, 0.95, -1.95 + i * 0.78, 2.75, 2.22, stdMat(i % 2 ? '#fff1dc' : '#c94c38'), { rotX: 0.17 });
    addWindow(g, 1.5, 1.05, -1.1, 1.9, 1.99);
    addWindow(g, 1.1, 1.05, 1.55, 1.9, 1.99);
    addSideWindows(g, 2.5, 1.95, 1.9);
    addDoor(g, 0.35, 0.55, 2.02, 0.9, 1.85);
    addSign(g, 'SLICE STATION', 3.0, 0.56, 0, 3.1, 2.0, { bg: '#7b332a', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, -1.75, 4.15, -0.8, 1.8);
  } else if (type === 'brewpub') {
    addBox(g, 6.2, 0.65, 4.8, 0, 0.32, 0, stdMat(STONE));
    addBox(g, 5.8, 3.1, 4.4, 0, 2.15, 0, stdMat('#7a5638'));
    addGable(g, 6.6, 2.1, 5.2, 0, 3.7, 0, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.35, 1.1, -1.5, 2.0, 2.24);
    addWindow(g, 1.35, 1.1, 1.5, 2.0, 2.24);
    addSideWindows(g, 2.9, 2.2, 2.0);
    addDoor(g, 0, 0.65, 2.28, 1.05, 1.9);
    addSign(g, 'TIMBER BREW PUB', 3.4, 0.58, 0, 3.35, 2.28, { bg: '#4a3524', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, 2.0, 4.4, -0.8, 2.1);
    for (const bx of [-2.2, 2.2]) {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.95, 10), stdMat('#8a5a36'));
      barrel.position.set(bx, 0.95, 3.1);
      barrel.castShadow = true;
      g.add(barrel);
      addBox(g, 0.98, 0.08, 0.98, bx, 1.32, 3.1, stdMat('#4a3524'));
    }
  } else if (type === 'outfitters') {
    addBox(g, 5.0, 0.55, 4.1, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 4.6, 3.0, 3.7, 0, 1.98, 0, stdMat('#d8dce8'));
    addGable(g, 5.3, 1.5, 4.4, 0, 3.5, 0, stdMat(SNOW, { flatShading: true }));
    addBox(g, 4.7, 0.45, 0.2, 0, 3.05, 1.92, stdMat('#6f7fa8'));
    addWindow(g, 1.9, 1.3, -0.85, 1.95, 1.89);
    addWindow(g, 0.85, 1.3, 1.45, 1.95, 1.89);
    addSideWindows(g, 2.3, 1.85, 1.95);
    addDoor(g, 0.55, 0.55, 1.94, 0.95, 1.95);
    addSign(g, 'ALPINE OUTFITTERS', 3.4, 0.55, 0, 3.32, 1.96, { bg: '#4f5f86', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, -1.6, 4.0, -0.7, 1.6);
  } else if (type === 'icerink') {
    // oval rink with boards, small warming hut and string lights
    const ice = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.4, 0.12, 32), stdMat('#bfe3ef', { roughness: 0.15, metalness: 0.2 }));
    ice.scale.set(1, 1, 0.72);
    ice.position.set(0, 0.12, 0.6);
    ice.receiveShadow = true;
    g.add(ice);
    const boardMat = stdMat('#7a5a3f');
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const bx = Math.cos(a) * 7.7;
      const bz = 0.6 + Math.sin(a) * 7.7 * 0.72;
      const post = addBox(g, 0.18, 0.85, 0.18, bx, 0.48, bz, boardMat);
      post.rotation.y = -a;
    }
    for (let i = 0; i < 28; i++) {
      const a0 = (i / 28) * Math.PI * 2;
      const a1 = ((i + 1) / 28) * Math.PI * 2;
      const mx = (Math.cos(a0) + Math.cos(a1)) * 0.5 * 7.7;
      const mz = 0.6 + (Math.sin(a0) + Math.sin(a1)) * 0.5 * 7.7 * 0.72;
      const len = Math.hypot((Math.cos(a1) - Math.cos(a0)) * 7.7, (Math.sin(a1) - Math.sin(a0)) * 7.7 * 0.72);
      const rail = addBox(g, len + 0.1, 0.14, 0.12, mx, 0.86, mz, stdMat('#e9d8bd'));
      rail.rotation.y = -Math.atan2((Math.sin(a1) - Math.sin(a0)) * 0.72, Math.cos(a1) - Math.cos(a0));
    }
    // warming hut
    addBox(g, 3.2, 0.4, 2.7, 0, 0.2, 7.2, stdMat(STONE));
    addBox(g, 2.9, 2.0, 2.4, 0, 1.35, 7.2, stdMat('#c98d58'));
    addGable(g, 3.5, 1.25, 3.0, 0, 2.35, 7.2, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.1, 0.8, -0.65, 1.45, 8.42);
    addDoor(g, 0.8, 0.4, 8.42, 0.75, 1.65);
    addSign(g, 'FROZEN POND', 2.5, 0.48, 0, 2.85, 8.46, { bg: '#3f6f8f', accent: '#e9b25c' });
    chimneyLocal = addChimney(g, 1.0, 3.2, 7.1, 1.3);
    // tiny skating figures (decorative)
    for (const [fx, fz, fc] of [[-3, 0.5, '#d9513f'], [2.2, -1.8, '#3f82c4'], [3.8, 2.0, '#5a9e6f']]) {
      addBox(g, 0.28, 0.7, 0.22, fx, 0.65, fz, stdMat(fc));
      addBox(g, 0.2, 0.24, 0.2, fx, 1.12, fz, stdMat('#f2c9a5'));
    }
  } else if (type === 'skischool') {
    addBox(g, 5.4, 0.55, 4.3, 0, 0.28, 0, stdMat(STONE));
    addBox(g, 5.0, 2.8, 3.9, 0, 1.9, 0, stdMat('#9fc4b0'));
    addGable(g, 5.7, 1.75, 4.6, 0, 3.3, 0, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.6, 1.05, -1.1, 1.95, 1.99);
    addWindow(g, 1.0, 1.05, 1.5, 1.95, 1.99);
    addSideWindows(g, 2.5, 1.95, 1.95);
    addDoor(g, 0.2, 0.55, 2.0, 0.95, 1.85);
    addSign(g, 'SKI SCHOOL', 2.8, 0.56, 0, 3.1, 2.0, { bg: '#2f6b55', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, -1.7, 4.15, -0.8, 1.7);
    // practice flags
    for (const fx of [-2.9, 2.9]) {
      addBox(g, 0.09, 2.0, 0.09, fx, 1.0, 3.1, stdMat(DARKWOOD));
      addBox(g, 0.65, 0.42, 0.05, fx + 0.3, 1.85, 3.1, stdMat('#e8783c'));
    }
  } else if (type === 'spa') {
    addBox(g, 6.4, 0.7, 5.0, 0, 0.35, 0, stdMat(STONE));
    addBox(g, 6.0, 2.8, 4.6, 0, 2.1, 0, stdMat('#d9c7cf'));
    addBox(g, 4.2, 1.7, 3.2, 0, 4.35, 0, stdMat('#c4a9b5'));
    addGable(g, 5.0, 1.5, 4.0, 0, 5.2, 0, stdMat(SNOW, { flatShading: true }));
    addBox(g, 5.4, 0.16, 0.85, 0, 3.5, 2.55, stdMat('#7a5a3f'));
    addWindow(g, 1.9, 1.25, -1.45, 2.15, 2.34);
    addWindow(g, 1.9, 1.25, 1.45, 2.15, 2.34);
    addSideWindows(g, 3.0, 2.3, 2.15);
    addDoor(g, 0, 0.7, 2.36, 1.05, 1.95);
    addSign(g, 'PINE SPA & SAUNA', 3.4, 0.58, 0, 4.0, 2.38, { bg: '#5a4a62', accent: '#f0b45a' });
    chimneyLocal = addChimney(g, -2.1, 4.7, -0.9, 2.0);
    // hot tub
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.75, 14), stdMat('#8a7a6c'));
    tub.position.set(2.2, 0.85, 3.3);
    g.add(tub);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.08, 14), stdMat('#8fd0e0', { roughness: 0.15 }));
    water.position.set(2.2, 1.24, 3.3);
    g.add(water);
  } else if (type === 'cinema') {
    addBox(g, 7.2, 0.65, 5.2, 0, 0.32, 0, stdMat(STONE));
    addBox(g, 6.8, 3.6, 4.8, 0, 2.4, 0, stdMat('#7d6f95'));
    addBox(g, 5.6, 1.0, 4.0, 0, 4.7, 0, stdMat('#6b5f82'));
    addGable(g, 6.4, 1.2, 4.4, 0, 5.2, 0, stdMat(SNOW, { flatShading: true }));
    // marquee
    addBox(g, 5.8, 1.0, 0.22, 0, 3.45, 2.52, stdMat('#3a3048'));
    for (let i = 0; i < 9; i++) addBox(g, 0.2, 0.2, 0.1, -2.4 + i * 0.6, 3.78, 2.66, stdMat('#ffe08a', { emissive: '#ffb347', emissiveIntensity: 1.1 }));
    addSign(g, 'COZY CINEMA', 4.2, 0.62, 0, 3.42, 2.66, { bg: '#2f2740', accent: '#f0b45a' });
    addWindow(g, 1.4, 1.15, -1.75, 1.9, 2.44);
    addWindow(g, 1.4, 1.15, 1.75, 1.9, 2.44);
    addSideWindows(g, 3.4, 2.4, 1.9);
    addDoor(g, 0, 0.65, 2.48, 1.35, 2.05);
    // popcorn stand
    addBox(g, 1.1, 0.55, 0.6, -2.6, 0.9, 3.25, stdMat('#d9513f'));
    addBox(g, 1.2, 0.08, 0.7, -2.6, 1.2, 3.25, stdMat('#fff1dc'));
    chimneyLocal = addChimney(g, 2.3, 5.2, -0.9, 1.8);
  } else if (type === 'grandhotel') {
    addBox(g, 12.6, 1.0, 8.4, 0, 0.5, 0, stdMat(STONE));
    addBox(g, 12.0, 6.6, 7.8, 0, 4.1, 0, stdMat('#ecd3b0'));
    addBox(g, 10.8, 3.0, 6.8, 0, 8.9, 0, stdMat('#dfc09a'));
    addBox(g, 3.2, 2.0, 3.0, 0, 11.2, 0, stdMat('#d3b48e'));
    addGable(g, 13.0, 2.6, 8.8, 0, 10.4, 0, stdMat(SNOW, { flatShading: true }));
    addGable(g, 3.8, 1.8, 3.6, 0, 12.2, 0, stdMat(SNOW, { flatShading: true }));
    addManyWindows(g, 7, 2, -4.5, 1.5, 2.35, 2.15, 3.93, 0.92, 1.12);
    addManyWindows(g, 5, 1, -3.0, 1.5, 8.4, 1.2, 3.43, 0.85, 1.0);
    addSideWindows(g, 6.0, 3.9, 2.35, 3);
    addSideWindows(g, 5.4, 3.4, 8.4, 2);
    addDoor(g, 0, 1.0, 3.96, 1.55, 2.3);
    addBox(g, 3.0, 0.3, 1.4, 0, 0.15, 4.7, stdMat(STONE));
    // canopy
    addBox(g, 4.6, 0.25, 1.8, 0, 3.15, 4.5, stdMat('#7a5a3f'));
    addSign(g, 'GRAND ALPINE PALACE', 6.4, 0.9, 0, 4.25, 3.98, { bg: '#6b4a34', accent: '#e9b25c' });
    // flags
    for (const fx of [-5.4, 5.4]) {
      addBox(g, 0.12, 3.4, 0.12, fx, 12.0, 3.6, stdMat(DARKWOOD));
      addBox(g, 1.0, 0.6, 0.06, fx + 0.45, 13.3, 3.6, stdMat('#d9513f'));
    }
    chimneyLocal = addChimney(g, 4.2, 11.0, -1.6, 2.8);
  } else if (type === 'villas') {
    // cluster of three premium chalets
    for (const [ox, oz, s] of [[-3.6, 1.6, 1], [3.2, -1.2, 1.05], [0.4, 3.4, 0.85]]) {
      const w = 3.8 * s;
      const d = 3.4 * s;
      addBox(g, w + 0.5, 0.45, d + 0.5, ox, 0.22, oz, stdMat(STONE));
      addBox(g, w, 2.4, d, ox, 1.65, oz, stdMat('#b98b62'));
      addGable(g, w + 1.0, 2.0, d + 0.9, ox, 2.85, oz, stdMat(SNOW, { flatShading: true }));
      addWindow(g, 0.95 * s, 0.9 * s, ox - 0.85 * s, 1.8, oz + d / 2 + 0.04);
      addWindow(g, 0.95 * s, 0.9 * s, ox + 0.85 * s, 1.8, oz + d / 2 + 0.04);
      addDoor(g, ox, 0.45, oz + d / 2 + 0.05, 0.8 * s, 1.65 * s);
      addChimney(g, ox + w * 0.25, 3.5, oz - d * 0.2, 1.5 * s);
    }
    // shared hot tub deck
    addBox(g, 4.4, 0.35, 2.4, 0, 0.4, 5.2, stdMat('#7a5a3f'));
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.65, 12), stdMat('#8a7a6c'));
    tub.position.set(0, 0.9, 5.2);
    g.add(tub);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.07, 12), stdMat('#8fd0e0', { roughness: 0.15 }));
    water.position.set(0, 1.24, 5.2);
    g.add(water);
    addSign(g, 'SUMMIT VILLAS', 3.2, 0.56, 0, 2.6, 6.45, { bg: '#6b4a34', accent: '#e9b25c' });
    chimneyLocal = new THREE.Vector3(-3.6 + 0.95, 5.2, 1.6 - 0.7);
  } else {
    // fallback generic lodge
    addBox(g, 4.6, 0.5, 3.9, 0, 0.25, 0, stdMat(STONE));
    addBox(g, 4.2, 2.6, 3.5, 0, 1.8, 0, stdMat(def.color));
    addGable(g, 4.9, 1.6, 4.2, 0, 3.1, 0, stdMat(SNOW, { flatShading: true }));
    addWindow(g, 1.5, 1.0, -0.6, 1.85, 1.79);
    addSideWindows(g, 2.1, 1.75, 1.85);
    addDoor(g, 1.15, 0.5, 1.8, 0.9, 1.8);
    addSign(g, def.name.toUpperCase(), 2.8, 0.55, 0, 2.95, 1.84, { bg: '#6b4a34', accent: '#e9b25c' });
    chimneyLocal = addChimney(g, 1.3, 3.8, -0.7, 1.6);
  }

  const merged = mergeBuildingMeshes(g);
  merged.traverse((o) => {
    if (o.isMesh) {
      const isSign = o.material && o.material.map;
      o.castShadow = !isSign;
      o.receiveShadow = !isSign;
    }
  });

  return { group: merged, chimneyLocal, def };
}

export function createGhostBuilding(type) {
  const { group, def } = createBuildingMesh(type);
  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = false;
      o.receiveShadow = false;
      o.material = o.material.clone();
      o.material.transparent = true;
      o.material.opacity = 0.58;
      o.material.depthWrite = false;
    }
  });
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(def.radius - 0.35, def.radius, 40),
    new THREE.MeshBasicMaterial({ color: 0x4fd07a, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.22;
  group.add(ring);
  return { group, ring, def };
}

export function isBuildingSpotValid(type, x, z, buildings, runs, lifts = [], bounds = null) {
  const def = BUILDING_TYPES[type];
  if (!def) return { valid: false, reason: 'Unknown building.' };
  const maxX = (bounds?.maxX ?? WORLD.startMaxX) - 4;
  if (Math.abs(x) > maxX) return { valid: false, reason: 'Build closer to the village center.' };
  if (z < 100 || z > 188) return { valid: false, reason: 'Buildings belong in the flat village area near the base.' };
  if (slopeDegreesAt(x, z) > 14) return { valid: false, reason: 'The ground is too steep here.' };
  if (dist2D(x, z, -4, 119) < def.radius + 3.6) return { valid: false, reason: 'Too close to the campfire.' };
  if (dist2D(x, z, 0, 145) < def.radius + 4.5) return { valid: false, reason: 'Too close to the welcome sign.' };
  if (dist2D(x, z, 32, 186.4) < def.radius + 3.9) return { valid: false, reason: 'Too close to the trail map board.' };
  const pondR = def.radius * 0.75;
  if (((x + 46) / (13 + pondR)) ** 2 + ((z - 126) / (8 + pondR)) ** 2 < 1) {
    return { valid: false, reason: 'That spot is on the frozen pond.' };
  }
  for (const b of buildings) {
    const bd = BUILDING_TYPES[b.type];
    // Buildings can nestle close together; only keep their actual footprints apart.
    if (dist2D(x, z, b.x, b.z) < Math.max(2.6, def.radius + bd.radius - 1.6)) {
      return { valid: false, reason: 'Too close to another building.' };
    }
  }
  for (const l of lifts || []) {
    if (dist2D(x, z, l.base.x, l.base.z) < def.radius + 6.0 || dist2D(x, z, l.top.x, l.top.z) < def.radius + 6.0) {
      return { valid: false, reason: 'Too close to a lift station.' };
    }
  }
  if (runs) {
    for (const run of runs) {
      if (run.points.length < 2) continue;
      if (distanceToRun(run, x, z) < def.radius + (run.halfWidth ?? 8.4) + 0.8) {
        return { valid: false, reason: 'A ski run passes through here.' };
      }
    }
  }
  return { valid: true, reason: '' };
}

export const BUILDING_MAX_LEVEL = 3;

/** Effective stats for a building after renovations/upgrades. */
export function getBuildingStats(building) {
  const def = BUILDING_TYPES[building.type];
  const level = Math.min(BUILDING_MAX_LEVEL, Math.max(1, building.level || 1));
  const mult = 1 + (level - 1) * 0.35;
  return {
    def,
    level,
    income: def.income * mult,
    appeal: Math.round(def.appeal * mult),
    capacity: Math.round(def.capacity * mult),
    upgradeCost: level >= BUILDING_MAX_LEVEL ? 0 : Math.round((def.cost * 0.55 * level) / 10) * 10,
    nextLevel: level < BUILDING_MAX_LEVEL ? level + 1 : null,
  };
}

let nextBuildingId = 1;

export class BuildingManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.buildings = [];
    this.ghost = null;
    this.ghostType = null;
  }

  startGhost(type) {
    this.hideGhost();
    this.ghost = createGhostBuilding(type);
    this.ghostType = type;
    this.scene.add(this.ghost.group);
  }

  updateGhost(x, z, valid) {
    if (!this.ghost) return;
    const gy = heightAt(x, z);
    this.ghost.group.position.set(x, gy, z);
    const rot = Math.max(-0.45, Math.min(0.45, -x * 0.01));
    this.ghost.group.rotation.y = rot;
    this.ghost.ring.material.color.setHex(valid ? 0x4fd07a : 0xe0564a);
  }

  hideGhost() {
    if (this.ghost) {
      this.scene.remove(this.ghost.group);
      this.ghost.group.traverse((o) => {
        if (o.isMesh) {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        }
      });
      this.ghost = null;
      this.ghostType = null;
    }
  }

  place(type, x, z, rot, opts = {}) {
    const { group, chimneyLocal, def } = createBuildingMesh(type);
    const gy = heightAt(x, z);
    group.position.set(x, gy, z);
    group.rotation.y = rot;
    this.scene.add(group);

    const building = {
      id: nextBuildingId++,
      type,
      x,
      z,
      rot,
      y: gy,
      def,
      group,
      incomeTimer: opts.incomeTimer ?? 1 + Math.random() * 1.5,
      smokeEmitters: [],
      saved: !!opts.saved,
      guestsServed: opts.guestsServed ?? 0,
      totalEarned: opts.totalEarned ?? 0,
      builtDay: opts.builtDay ?? 1,
      level: opts.level ?? 1,
    };

    if (chimneyLocal) {
      const lx = chimneyLocal.x;
      const ly = chimneyLocal.y;
      const lz = chimneyLocal.z;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const wx = x + lx * cos + lz * sin;
      const wz = z - lx * sin + lz * cos;
      const em = this.world.addSmokeEmitter({ x: wx, y: gy + ly, z: wz }, 2.0);
      building.smokeEmitters.push(em);
    }

    this.buildings.push(building);
    this.world.pruneAt(x, z, def.radius + 2.5);
    return building;
  }

  remove(building) {
    const i = this.buildings.indexOf(building);
    if (i < 0) return;
    this.buildings.splice(i, 1);
    for (const em of building.smokeEmitters) this.world.removeSmokeEmitter(em);
    this.scene.remove(building.group);
    building.group.traverse((o) => {
      if (o.isMesh && o.geometry) o.geometry.dispose();
    });
  }

  clear() {
    for (const b of [...this.buildings]) this.remove(b);
  }

  findById(id) {
    return this.buildings.find((b) => b.id === id);
  }
}
