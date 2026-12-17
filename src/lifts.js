import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD, heightAt } from './terrain.js';
import { clamp, dist2D, makeGableRoofGeometry, makeTextTexture, mergeParts, pointToPolyline } from './utils.js';
import { distanceToRun } from './runs.js';

export const LIFT_TYPES = {
  platter: {
    key: 'platter',
    name: 'Pine Cabin',
    icon: '🚡',
    desc: 'A cozy 4-seat enclosed cabin lift. Small and slow, so big crowds form a queue until you hire attendants or upgrade to a better cabin.',
    baseCost: 3200,
    costPerM: 16,
    maxLength: 420,
    minRise: 14,
    maxRise: 140,
    speed: 3.6,
    capacity: 28,
    appeal: 6,
    seats: 4,
    boardFactor: 2.4,
    color: '#c85f3a',
    requireResearch: null,
  },
  chair: {
    key: 'chair',
    name: 'Sunrise Six',
    icon: '🚡',
    desc: 'A roomier 6-seat cabin lift with big windows — more seats per cabin and faster laps.',
    baseCost: 7600,
    costPerM: 28,
    maxLength: 660,
    minRise: 24,
    maxRise: 220,
    speed: 4.6,
    capacity: 56,
    appeal: 10,
    seats: 6,
    boardFactor: 2.2,
    color: '#b8483b',
    requireResearch: 'lift_engineering',
  },
  express: {
    key: 'express',
    name: 'Aurora Eight',
    icon: '🚡',
    desc: 'Fast detachable 8-seat cabins that glide out of the station — huge capacity and short queues.',
    baseCost: 17500,
    costPerM: 42,
    maxLength: 960,
    minRise: 35,
    maxRise: 310,
    speed: 6.0,
    capacity: 92,
    appeal: 17,
    seats: 8,
    boardFactor: 1.8,
    color: '#e8783c',
    requireResearch: 'express_lifts',
  },
  gondola: {
    key: 'gondola',
    name: 'Cloud Cabin Gondola',
    icon: '🚡',
    desc: 'Grand 10-seat heated cabins with panoramic glass — the highest capacity cabin on the mountain.',
    baseCost: 26000,
    costPerM: 52,
    maxLength: 1700,
    minRise: 40,
    maxRise: 480,
    speed: 6.8,
    capacity: 138,
    appeal: 25,
    seats: 10,
    boardFactor: 1.5,
    color: '#3f6f8f',
    requireResearch: 'gondola_engineering',
  },
};

export const LIFT_ORDER = ['platter', 'chair', 'express', 'gondola'];
export const STAFF_MAX = 2;
export const STAFF_BASE_COST = 900;

/** Shared cabin dimensions in cabin-local space (cable grip at y = 0). */
export const CABIN_DIMS = {
  platter: { w: 1.78, d: 1.72, floorY: -2.98, roofY: -0.98 },
  chair: { w: 2.0, d: 1.92, floorY: -3.02, roofY: -0.96 },
  express: { w: 2.22, d: 2.08, floorY: -3.04, roofY: -0.94 },
  gondola: { w: 2.8, d: 2.6, floorY: -3.16, roofY: -0.9 },
};

/** Seat / standing slots inside a cabin (local x right, y floor, z forward). */
export function cabinSeatSlots(type) {
  const dims = CABIN_DIMS[type] || CABIN_DIMS.platter;
  const def = LIFT_TYPES[type] || LIFT_TYPES.platter;
  const seats = def.seats;
  const cols = 2;
  const rows = Math.ceil(seats / cols);
  const halfW = (dims.w - 1.0) / 2;
  const usableD = dims.d - 0.95;
  const slots = [];
  for (let r = 0; r < rows; r++) {
    const z = rows === 1 ? 0 : -usableD / 2 + (r / (rows - 1)) * usableD;
    for (let c = 0; c < cols && slots.length < seats; c++) {
      slots.push({ x: c === 0 ? -halfW : halfW, y: dims.floorY + 0.01, z });
    }
  }
  return slots;
}

/** Seconds for a cabin to travel the full line. Shared by lift animation and guest rides. */
export function liftTravelTime(lift) {
  const def = LIFT_TYPES[lift.type];
  const speed = def?.speed ?? 4;
  return Math.max(5, Math.min(22, lift.length / (speed * 2.6)));
}
export const LIFT_NAMES = ['Pine Lift', 'Sunrise Lift', 'Cedar Cabin', 'Aurora Lift', 'Cloud Cabin', 'Ridge Rider', 'Fox Glide', 'Summit Flyer', 'Frostline Lift', 'Marmot Lift'];

let nextLiftId = 1;

function makeStationMesh(label, color, type = 'platter') {
  const isGondola = type === 'gondola';
  const isExpress = type === 'express';
  const isChair = type === 'chair';
  const scale = isGondola ? 1.36 : isExpress ? 1.2 : isChair ? 1.08 : 1.0;
  const w = 7.2 * scale;
  const d = 5.6 * scale;
  const postH = isGondola ? 4.9 : isExpress ? 4.55 : isChair ? 4.4 : 4.3;
  const roofBase = isGondola ? 5.0 : isExpress ? 4.6 : isChair ? 4.45 : 4.35;
  const parts = [];
  const wood = '#7c5a3e';
  const dark = '#5a3e2c';
  const snow = '#f8fbff';
  const steel = '#4b515a';
  // Timber platform with a darker rim
  parts.push({ geo: new THREE.BoxGeometry(w, 0.45, d).translate(0, 0.45, 0), color: wood });
  parts.push({ geo: new THREE.BoxGeometry(w + 0.5, 0.18, d + 0.5).translate(0, 0.18, 0), color: dark });
  const px = w / 2 - 0.45;
  const pz = d / 2 - 0.5;
  for (const [sx, sz] of [[-px, -pz], [px, -pz], [-px, pz], [px, pz]]) {
    parts.push({ geo: new THREE.BoxGeometry(0.28, postH, 0.28).translate(sx, 0.5 + postH / 2, sz), color: dark });
  }
  parts.push({ geo: new THREE.BoxGeometry(w - 0.4, 0.24, 0.28).translate(0, 0.5 + postH, -pz), color: steel });
  parts.push({ geo: new THREE.BoxGeometry(w - 0.4, 0.24, 0.28).translate(0, 0.5 + postH, pz), color: steel });
  // Snow-laden gable roof
  const roofH = 1.9 * (0.85 + 0.15 * scale);
  parts.push({ geo: makeGableRoofGeometry(w + 1.1, roofH, d + 1.0).translate(0, roofBase, 0), color: snow });
  parts.push({ geo: new THREE.BoxGeometry(w + 0.2, 0.16, d + 0.1).translate(0, roofBase - 0.02, 0), color: steel });
  parts.push({ geo: new THREE.BoxGeometry(w * 0.5, 0.14, d * 0.5).translate(0, roofBase + roofH - 0.06, 0), color: '#ffffff' });
  // Enclosed terminal sides with long windows and a cozy lit interior
  for (const sx of [-w / 2 + 0.12, w / 2 - 0.12]) {
    parts.push({ geo: new THREE.BoxGeometry(0.16, 2.6, d * 0.68).translate(sx, 2.0, 0), color: wood });
    parts.push({ geo: new THREE.BoxGeometry(0.18, 0.95, d * 0.5).translate(sx, 2.15, 0), color: '#2c4658' });
  }
  parts.push({ geo: new THREE.BoxGeometry(w * 0.72, 2.8, 0.18).translate(0, 2.0, -d / 2 + 0.55), color: wood });
  parts.push({ geo: new THREE.BoxGeometry(w * 0.5, 1.15, 0.2).translate(0, 2.15, -d / 2 + 0.55), color: '#2c4658' });
  // Big horizontal bullwheel under the roof
  const wheelR = isGondola ? 2.25 : isExpress ? 2.0 : 1.85;
  const wheelY = roofBase + 0.35;
  parts.push({ geo: new THREE.CylinderGeometry(wheelR, wheelR, 0.26, 18).translate(0, wheelY, -0.4), color: '#3c4149' });
  parts.push({ geo: new THREE.CylinderGeometry(0.55, 0.55, 0.5, 12).translate(0, wheelY, -0.4), color: '#5b616b' });
  parts.push({ geo: new THREE.BoxGeometry(0.34, 1.5, 0.34).translate(0, wheelY - 0.85, -0.4), color: steel });
  parts.push({ geo: new THREE.BoxGeometry(3.2, 0.16, 0.22).translate(0, wheelY - 0.23, -0.4), color: steel });

  // Sign board on the front
  const signW = w * 0.66;
  const signH = 1.05;
  const signY = roofBase - 1.25;
  const signZ = d / 2 + 0.14;
  parts.push({ geo: new THREE.BoxGeometry(signW, signH, 0.16).translate(0, signY, signZ), color: '#5f402c' });

  const geo = mergeParts(parts);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.05, flatShading: false })
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.add(mesh);
  const tex = makeTextTexture(label, {
    width: 640,
    height: 132,
    bg: '#5f402c',
    fg: '#fff3dd',
    accent: color,
    font: 'bold 58px Georgia',
  });
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(signW - 0.3, signH - 0.12),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true })
  );
  sign.position.set(0, signY, signZ + 0.1);
  group.add(sign);
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.45, 0.85),
    new THREE.MeshBasicMaterial({ color: 0xffd489 })
  );
  glow.position.set(0, 2.15, -d / 2 + 0.67);
  group.add(glow);
  return group;
}

/**
 * Enclosed cabin with a hollow interior so riders are visible through the
 * transparent windows. Dimensions come from CABIN_DIMS so guest placement
 * matches the geometry exactly.
 */
function makeCabinGeometry(type, def) {
  const dims = CABIN_DIMS[type] || CABIN_DIMS.platter;
  const { w, d, floorY, roofY } = dims;
  const bodyParts = [];
  const glassParts = [];
  const hanger = '#3a3f47';
  const cream = '#f2ecdf';
  const trim = def.cabinTrim || '#27465c';
  const isGondola = type === 'gondola';
  const isExpress = type === 'express';
  const roofTop = roofY + 0.22;
  const hangerH = Math.max(0.5, -0.02 - roofTop);
  // Grip + hanger arm + braces
  bodyParts.push({ geo: new THREE.BoxGeometry(0.24, 0.3, 0.48).translate(0, -0.02, 0), color: hanger });
  bodyParts.push({ geo: new THREE.BoxGeometry(0.14, hangerH, 0.16).translate(0, -0.02 - hangerH / 2, 0), color: hanger });
  for (const s of [-1, 1]) {
    const brace = new THREE.BoxGeometry(0.08, 0.62, 0.1);
    brace.rotateZ(s * 0.62);
    brace.translate(s * 0.2, roofTop + 0.14, 0);
    bodyParts.push({ geo: brace, color: hanger });
  }
  // Rounded octagonal roof with snow cap
  const roofR = w * 0.56;
  const roof = new THREE.CylinderGeometry(roofR, roofR * 1.02, 0.22, 8);
  roof.rotateY(Math.PI / 8);
  roof.scale(1, 1, d / w);
  roof.translate(0, roofY + 0.11, 0);
  bodyParts.push({ geo: roof, color: cream });
  const snowCap = new THREE.CylinderGeometry(roofR * 0.8, roofR * 0.93, 0.1, 8);
  snowCap.rotateY(Math.PI / 8);
  snowCap.scale(1, 1, d / w);
  snowCap.translate(0, roofY + 0.26, 0);
  bodyParts.push({ geo: snowCap, color: '#fbfdff' });
  // Floor
  bodyParts.push({ geo: new THREE.BoxGeometry(w, 0.16, d).translate(0, floorY - 0.08, 0), color: trim });
  // Lower skirt panels (below the windows)
  const skirtH = 0.34;
  bodyParts.push({ geo: new THREE.BoxGeometry(w, skirtH, 0.08).translate(0, floorY + skirtH / 2, d / 2 - 0.04), color: def.color });
  bodyParts.push({ geo: new THREE.BoxGeometry(w, skirtH, 0.08).translate(0, floorY + skirtH / 2, -d / 2 + 0.04), color: def.color });
  bodyParts.push({ geo: new THREE.BoxGeometry(0.08, skirtH, d).translate(w / 2 - 0.04, floorY + skirtH / 2, 0), color: def.color });
  bodyParts.push({ geo: new THREE.BoxGeometry(0.08, skirtH, d).translate(-w / 2 + 0.04, floorY + skirtH / 2, 0), color: def.color });
  // Corner pillars
  const pillarH = roofY - (floorY + skirtH);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bodyParts.push({
        geo: new THREE.BoxGeometry(0.1, pillarH, 0.1).translate(sx * (w / 2 - 0.05), floorY + skirtH + pillarH / 2, sz * (d / 2 - 0.05)),
        color: trim,
      });
    }
  }
  // Mid pillars on the long sides for the bigger cabins
  if ((def.seats || 4) >= 6) {
    for (const sx of [-1, 1]) {
      bodyParts.push({
        geo: new THREE.BoxGeometry(0.08, pillarH, 0.08).translate(sx * (w / 2 - 0.05), floorY + skirtH + pillarH / 2, 0),
        color: trim,
      });
    }
  }
  // Roof belt / eave trim
  bodyParts.push({ geo: new THREE.BoxGeometry(w + 0.08, 0.12, d + 0.08).translate(0, roofY - 0.04, 0), color: trim });
  // Warm ceiling light
  bodyParts.push({ geo: new THREE.BoxGeometry(w * 0.4, 0.05, d * 0.28).translate(0, roofY - 0.06, 0), color: '#ffe1a1' });
  // Door frame accent on the front
  const glassY0 = floorY + skirtH;
  const glassH = Math.max(0.4, roofY - glassY0 - 0.04);
  const glassY = glassY0 + glassH / 2;
  bodyParts.push({ geo: new THREE.BoxGeometry(0.06, glassH, 0.05).translate(-0.3, glassY, d / 2 + 0.005), color: trim });
  bodyParts.push({ geo: new THREE.BoxGeometry(0.06, glassH, 0.05).translate(0.3, glassY, d / 2 + 0.005), color: trim });
  if (isGondola || isExpress) {
    bodyParts.push({ geo: new THREE.BoxGeometry(w + 0.02, 0.14, 0.06).translate(0, floorY + skirtH + 0.02, d / 2 + 0.01), color: cream });
  }
  // Transparent glass panes on all four sides
  glassParts.push({ geo: new THREE.BoxGeometry(w - 0.18, glassH, 0.025).translate(0, glassY, d / 2 - 0.03), color: '#d6efff' });
  glassParts.push({ geo: new THREE.BoxGeometry(w - 0.18, glassH, 0.025).translate(0, glassY, -d / 2 + 0.03), color: '#d6efff' });
  glassParts.push({ geo: new THREE.BoxGeometry(0.025, glassH, d - 0.18).translate(w / 2 - 0.03, glassY, 0), color: '#d6efff' });
  glassParts.push({ geo: new THREE.BoxGeometry(0.025, glassH, d - 0.18).translate(-w / 2 + 0.03, glassY, 0), color: '#d6efff' });
  return { body: mergeParts(bodyParts), glass: mergeParts(glassParts) };
}

/** Simple lift attendant figure in a high-vis jacket, standing at the base station. */
function makeStaffGeometry() {
  const parts = [];
  const jacket = '#e8783c';
  const jacketDark = '#c25f2c';
  const pants = '#2f3a4e';
  const skin = '#f2c9a5';
  const beanie = '#2c4468';
  for (const sx of [-1, 1]) {
    parts.push({ geo: new THREE.CylinderGeometry(0.075, 0.085, 0.72, 6).translate(sx * 0.11, 0.4, 0), color: pants });
    parts.push({ geo: new THREE.BoxGeometry(0.14, 0.1, 0.26).translate(sx * 0.11, 0.05, 0.04), color: '#2b313c' });
  }
  parts.push({ geo: new THREE.CylinderGeometry(0.21, 0.24, 0.6, 8).translate(0, 1.05, 0), color: jacket });
  parts.push({ geo: new THREE.BoxGeometry(0.36, 0.09, 0.32).translate(0, 1.08, 0.02), color: '#ffe066' });
  for (const sx of [-1, 1]) {
    parts.push({ geo: new THREE.CylinderGeometry(0.06, 0.07, 0.52, 6).rotateZ(sx * 0.14).translate(sx * 0.29, 1.02, 0), color: jacketDark });
    parts.push({ geo: new THREE.SphereGeometry(0.06, 6, 4).translate(sx * 0.33, 0.74, 0.02), color: '#2b303b' });
  }
  parts.push({ geo: new THREE.CylinderGeometry(0.09, 0.1, 0.1, 6).translate(0, 1.4, 0), color: skin });
  parts.push({ geo: new THREE.SphereGeometry(0.14, 8, 6).translate(0, 1.56, 0), color: skin });
  parts.push({ geo: new THREE.SphereGeometry(0.15, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 1.6, 0), color: beanie });
  parts.push({ geo: new THREE.CylinderGeometry(0.152, 0.155, 0.08, 8).translate(0, 1.61, 0), color: beanie });
  return mergeParts(parts);
}

/** Add one tower/pylon in world space: footing, tapered column, crossarm, sheave train, platform. */
function addTower(parts, type, wx, gy, wz, cableY, yaw, cableSep) {
  const isGondola = type === 'gondola';
  const isExpress = type === 'express';
  const isChair = type === 'chair';
  const size = isGondola ? 1 : isExpress ? 0.85 : isChair ? 0.75 : 0.65;
  const h = Math.max(2.4, cableY - gy);
  const colW = 0.22 + 0.22 * size;
  const local = [];
  // Concrete footing (buried into sloped snow)
  const footW = 1.3 + 0.8 * size;
  local.push({ geo: new THREE.BoxGeometry(footW, 1.15, footW).translate(0, 0.05, 0), color: '#8c9198' });
  // Tapered steel column
  local.push({
    geo: new THREE.CylinderGeometry(colW * 0.62, colW, h, isGondola ? 8 : 6).translate(0, h / 2, 0),
    color: isGondola ? '#4a5563' : '#5b616b',
  });
  // Crossarm above the cables
  const armW = 2.4 + 1.9 * size;
  const armY = h + 0.5;
  local.push({
    geo: new THREE.BoxGeometry(armW, 0.2 + 0.06 * size, 0.36 + 0.16 * size).translate(0, armY, 0),
    color: '#3c444f',
  });
  for (const s of [-1, 1]) {
    const brace = new THREE.BoxGeometry(0.1, 1.5, 0.12);
    brace.rotateZ(s * 0.62);
    brace.translate(s * (0.62 + 0.2 * size), h - 0.42, 0);
    local.push({ geo: brace, color: '#3c444f' });
  }
  // Sheave trains under the crossarm, aligned with each cable
  const sheaveCount = isGondola ? 5 : isExpress ? 4 : 3;
  const sheaveR = 0.15 + 0.07 * size;
  const sheaveLen = 0.8 + 0.7 * size;
  for (const sx of [-cableSep, cableSep]) {
    for (let k = 0; k < sheaveCount; k++) {
      const zoff = -sheaveLen / 2 + (k / (sheaveCount - 1)) * sheaveLen;
      const wheel = new THREE.CylinderGeometry(sheaveR, sheaveR, 0.14, 10);
      wheel.rotateZ(Math.PI / 2);
      wheel.translate(sx, armY - 0.26, zoff);
      local.push({ geo: wheel, color: '#2f343b' });
    }
    local.push({
      geo: new THREE.BoxGeometry(0.12, 0.14, sheaveLen + 0.5).translate(sx, armY - 0.08, 0),
      color: '#4a5563',
    });
  }
  // Top cap / beacon
  local.push({ geo: new THREE.BoxGeometry(0.22, 0.26, 0.22).translate(0, armY + 0.24, 0), color: isGondola ? '#c94b3a' : '#5b616b' });
  if (isGondola || isExpress) {
    // Maintenance platform and railing
    local.push({ geo: new THREE.BoxGeometry(1.7, 0.08, 1.25).translate(0, h - 1.35, 0), color: '#4a5563' });
    for (const sx of [-0.8, 0.8]) {
      local.push({ geo: new THREE.BoxGeometry(0.07, 0.75, 0.07).translate(sx, h - 1.0, 0.56), color: '#5b616b' });
      local.push({ geo: new THREE.BoxGeometry(0.07, 0.75, 0.07).translate(sx, h - 1.0, -0.56), color: '#5b616b' });
    }
    local.push({ geo: new THREE.BoxGeometry(1.65, 0.07, 0.07).translate(0, h - 0.64, 0.56), color: '#5b616b' });
    local.push({ geo: new THREE.BoxGeometry(1.65, 0.07, 0.07).translate(0, h - 0.64, -0.56), color: '#5b616b' });
  }
  // Ladder rungs up the column
  const rungs = isGondola ? 6 : 3;
  for (let i = 0; i < rungs; i++) {
    const ry = 1.2 + (i / rungs) * Math.max(1, h - 1.8);
    local.push({ geo: new THREE.BoxGeometry(0.34, 0.045, 0.045).translate(0, ry, colW + 0.06), color: '#7b848f' });
  }
  for (const part of local) {
    part.geo.rotateY(yaw);
    part.geo.translate(wx, gy, wz);
    parts.push(part);
  }
}

export class LiftManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.lifts = [];
    this.group = new THREE.Group();
    scene.add(this.group);

    this.previewGroup = new THREE.Group();
    this.previewGroup.visible = false;
    scene.add(this.previewGroup);
    this.previewLineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    this.previewLine = new THREE.Line(new THREE.BufferGeometry(), this.previewLineMat);
    this.previewLine.frustumCulled = false;
    this.previewGroup.add(this.previewLine);
    this.previewMarkers = new THREE.Group();
    this.previewGroup.add(this.previewMarkers);
    this._dummy = new THREE.Object3D();
  }

  suggestName() {
    const used = new Set(this.lifts.map((l) => l.name));
    for (const n of LIFT_NAMES) if (!used.has(n)) return n;
    return `Powder Lift ${this.lifts.length + 1}`;
  }

  computeCost(type, length) {
    const def = LIFT_TYPES[type];
    return Math.round((def.baseCost + def.costPerM * length) / 50) * 50;
  }

  validate(type, base, top, lifts, buildings, bounds, money = Infinity, runs = []) {
    const def = LIFT_TYPES[type];
    if (!def) return { valid: false, reason: 'Unknown lift type.' };
    if (!base || !top) return { valid: false, reason: 'Click a base station and a mountain station.' };
    const minX = -(bounds?.maxX ?? WORLD.startMaxX);
    const maxX = bounds?.maxX ?? WORLD.startMaxX;
    const minZ = bounds?.minZ ?? WORLD.startMinZ;
    for (const [name, p] of [['Base', base], ['Top', top]]) {
      if (p.x < minX || p.x > maxX || p.z < minZ || p.z > 190) {
        return { valid: false, reason: `${name} station is outside the open mountain area.` };
      }
    }
    const length = Math.hypot(top.x - base.x, top.z - base.z);
    const rise = heightAt(top.x, top.z) - heightAt(base.x, base.z);
    if (length < 42) return { valid: false, reason: 'Lift line is too short — spread the stations apart.' };
    if (length > def.maxLength) {
      return { valid: false, reason: `${def.name} can span at most ${def.maxLength} m — pick a closer top station or research a bigger lift.` };
    }
    if (top.z > base.z - 10) return { valid: false, reason: 'Place the top station higher up the mountain than the base.' };
    if (rise < def.minRise) return { valid: false, reason: `Need at least ${def.minRise} m of vertical rise for ${def.name}.` };
    if (rise > def.maxRise) return { valid: false, reason: `Too much rise for ${def.name} (max ${def.maxRise} m).` };
    for (const p of [base, top]) {
      if (p.x < minX || p.x > maxX || p.z < minZ || p.z > 188) return { valid: false, reason: 'Station is too close to the map edge.' };
      for (const b of buildings || []) {
        if (dist2D(p.x, p.z, b.x, b.z) < b.def.radius + 6) {
          return { valid: false, reason: 'A station would collide with a building.' };
        }
      }
      for (const l of lifts || []) {
        if (dist2D(p.x, p.z, l.base.x, l.base.z) < 12 || dist2D(p.x, p.z, l.top.x, l.top.z) < 12) {
          return { valid: false, reason: 'Too close to another lift station.' };
        }
      }
      if (p.z > 98 && Math.abs(p.x + 46) < 18 && Math.abs(p.z - 126) < 12) {
        return { valid: false, reason: 'That spot is on the frozen pond.' };
      }
      for (const run of runs || []) {
        if (run.points.length < 2) continue;
        if (distanceToRun(run, p.x, p.z) < (run.halfWidth ?? 8.4) + 4.2) {
          return { valid: false, reason: 'A ski run passes through here.' };
        }
      }
    }
    for (const b of buildings || []) {
      const d = pointToPolyline(b.x, b.z, [base, top]);
      if (d < (b.def?.radius ?? 4.5) + 2.6) {
        return { valid: false, reason: `${b.def?.name || 'A building'} is in the way of the lift line.` };
      }
    }
    const cost = this.computeCost(type, length);
    if (money < cost) return { valid: false, reason: `Not enough funds — this lift costs $${cost.toLocaleString()}.`, length, rise, cost };
    return { valid: true, reason: '', length, rise, cost };
  }

  createLift(type, base, top, opts = {}) {
    const def = LIFT_TYPES[type];
    const length = Math.hypot(top.x - base.x, top.z - base.z);
    const rise = heightAt(top.x, top.z) - heightAt(base.x, base.z);
    const cost = opts.free ? 0 : this.computeCost(type, length);
    const lift = {
      id: nextLiftId++,
      type,
      name: opts.name || this.suggestName(),
      base: { x: base.x, z: base.z, y: heightAt(base.x, base.z) },
      top: { x: top.x, z: top.z, y: heightAt(top.x, top.z) },
      length,
      rise,
      cost,
      open: opts.open !== false,
      starter: !!opts.starter,
      phase: Math.random() * 5,
      totalRides: opts.totalRides ?? 0,
      staff: Math.max(0, Math.min(STAFF_MAX, opts.staff || 0)),
      queue: [],
      boardCooldown: 0,
    };
    this.buildMesh(lift);
    this.lifts.push(lift);
    const line = [
      { x: base.x, z: base.z },
      { x: top.x, z: top.z },
    ];
    this.world.pruneNearPath(line, 5.2);
    this.world.pruneAt(base.x, base.z, 6.5);
    this.world.pruneAt(top.x, top.z, 6.5);
    return lift;
  }

  buildMesh(lift) {
    const def = LIFT_TYPES[lift.type];
    const group = new THREE.Group();
    group.name = `lift-${lift.id}`;
    const isGondola = lift.type === 'gondola';
    const isExpress = lift.type === 'express';
    const isChair = lift.type === 'chair';
    const attachH = isGondola ? 5.55 : isExpress ? 5.2 : isChair ? 5.05 : 4.95;
    const cableSep = isGondola ? 1.05 : 0.9;

    const dx = lift.top.x - lift.base.x;
    const dz = lift.top.z - lift.base.z;
    const lineLen = Math.hypot(dx, dz) || 1;
    const tx = dx / lineLen;
    const tz = dz / lineLen;
    // Perpendicular unit vector across the lift line (for the two cables)
    const nx = tz;
    const nz = -tx;

    const baseY = lift.base.y + attachH;
    const topY = lift.top.y + attachH;
    const pts = [new THREE.Vector3(lift.base.x, baseY, lift.base.z)];
    const ctrlCount = Math.max(6, Math.min(26, Math.round(lift.length / 42)));
    const clearance = 10.8;
    for (let k = 1; k < ctrlCount; k++) {
      const t = k / ctrlCount;
      const x = lift.base.x + dx * t;
      const z = lift.base.z + dz * t;
      const linearY = lift.base.y + (lift.top.y - lift.base.y) * t + attachH;
      const y = Math.max(linearY, heightAt(x, z) + clearance);
      pts.push(new THREE.Vector3(x, y, z));
    }
    pts.push(new THREE.Vector3(lift.top.x, topY, lift.top.z));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.28);
    lift.curve = curve;
    lift.cableSep = cableSep;
    lift.towerT = [];

    // Stations
    const yaw = Math.atan2(dx, dz);
    const baseStation = makeStationMesh(lift.name, def.color, lift.type);
    baseStation.position.set(lift.base.x, lift.base.y, lift.base.z);
    baseStation.rotation.y = yaw + Math.PI;
    group.add(baseStation);
    const topStation = makeStationMesh(lift.name, def.color, lift.type);
    topStation.position.set(lift.top.x, lift.top.y, lift.top.z);
    topStation.rotation.y = yaw;
    group.add(topStation);

    // Twin haul cables offset perpendicular to the line
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x343a42, roughness: 0.5, metalness: 0.5 });
    const cableSegs = Math.max(64, Math.min(240, Math.round(lift.length / 3.2)));
    const cableRadius = isGondola ? 0.075 : 0.06;
    {
      const cableGeos = [];
      for (const side of [-cableSep, cableSep]) {
        const cablePts = pts.map((p) => new THREE.Vector3(p.x + nx * side, p.y, p.z + nz * side));
        const c = new THREE.CatmullRomCurve3(cablePts, false, 'catmullrom', 0.28);
        cableGeos.push(new THREE.TubeGeometry(c, cableSegs, cableRadius, 4, false));
      }
      const cableMesh = new THREE.Mesh(mergeGeometries(cableGeos, false), cableMat);
      cableGeos.forEach((g) => g.dispose());
      cableMesh.castShadow = false;
      group.add(cableMesh);
    }

    // Towers merged into one mesh — long gondolas get many tall, detailed pylons
    const pylonParts = [];
    const pylonCount = isGondola
      ? Math.max(4, Math.min(28, Math.round(lift.length / 42)))
      : lift.type === 'express'
        ? Math.max(3, Math.min(20, Math.round(lift.length / 50)))
        : Math.max(3, Math.min(16, Math.round(lift.length / 58)));
    for (let i = 0; i < pylonCount; i++) {
      const t = (i + 1) / (pylonCount + 1);
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const pyaw = Math.atan2(tan.x, tan.z);
      const gy = heightAt(p.x, p.z);
      lift.towerT.push(t);
      addTower(pylonParts, lift.type, p.x, gy, p.z, p.y, pyaw, cableSep);
    }
    if (pylonParts.length) {
      const pylons = new THREE.Mesh(
        mergeParts(pylonParts),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.28 })
      );
      pylons.castShadow = true;
      group.add(pylons);
    }

    // Enclosed cabins scale with the length of the line
    const count = Math.max(6, Math.min(28, Math.round(lift.length / 46)));
    const chairMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.08, flatShading: true });
    const { body, glass } = makeCabinGeometry(lift.type, def);
    const cabins = new THREE.InstancedMesh(body, chairMat, count);
    cabins.castShadow = false;
    cabins.frustumCulled = false;
    group.add(cabins);
    const cabinGlass = new THREE.InstancedMesh(
      glass,
      new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      count
    );
    cabinGlass.castShadow = false;
    cabinGlass.frustumCulled = false;
    cabinGlass.renderOrder = 3;
    group.add(cabinGlass);
    lift.chairs = cabins;
    lift.cabinGlass = cabinGlass;
    lift.chairCount = count;
    lift.chairsVisible = 0;

    // Lift attendants at the base station (shown as staff are hired)
    const staffGroup = new THREE.Group();
    staffGroup.name = 'lift-staff';
    const staffGeo = makeStaffGeometry();
    const staffMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.02, flatShading: false });
    const stScale = isGondola ? 1.36 : isExpress ? 1.2 : isChair ? 1.08 : 1.0;
    const stationFront = (5.6 * stScale) / 2 + 0.45;
    const rqx = tz;
    const rqz = -tx;
    const staffOffsets = [-1.3, 0.1, 1.35];
    for (let i = 0; i < STAFF_MAX; i++) {
      const m = new THREE.Mesh(staffGeo, staffMat);
      const ro = staffOffsets[i] ?? 0;
      const wx = lift.base.x - tx * stationFront + rqx * ro;
      const wz = lift.base.z - tz * stationFront + rqz * ro;
      m.position.set(wx, heightAt(wx, wz), wz);
      // Attendants face the queue line beside the boarding gate.
      m.rotation.y = Math.atan2(rqx, rqz) + (i - 0.5) * 0.25;
      m.castShadow = true;
      m.visible = false;
      staffGroup.add(m);
    }
    group.add(staffGroup);
    lift.staffGroup = staffGroup;

    this.group.add(group);
    lift.group = group;
    this.updateStaffVisual(lift);
    this.updateLiftChairs(lift, 0);
  }

  updateStaffVisual(lift) {
    if (!lift.staffGroup) return;
    const n = Math.max(0, Math.min(STAFF_MAX, lift.staff || 0));
    lift.staffGroup.children.forEach((m, i) => {
      m.visible = i < n;
    });
  }

  updateLiftChairs(lift, elapsed) {
    if (!lift.chairs || !lift.curve) return;
    const n = lift.chairCount;
    const sep = lift.cableSep ?? 0.9;
    const speedT = 1 / liftTravelTime(lift);
    const dummy = this._dummy;
    for (let i = 0; i < n; i++) {
      const up = i % 2 === 0;
      let t = (((lift.phase + elapsed * speedT + i / n) % 1) + 1) % 1;
      if (!up) t = 1 - t;
      t = Math.min(0.9992, Math.max(0.0008, t));
      const p = lift.curve.getPoint(t);
      const tan = lift.curve.getTangent(t);
      const tl = Math.hypot(tan.x, tan.z) || 1;
      const cnx = tan.z / tl;
      const cnz = -tan.x / tl;
      const side = up ? -sep : sep;
      const yaw = up ? Math.atan2(tan.x, tan.z) : Math.atan2(-tan.x, -tan.z);
      const sway = Math.sin(elapsed * 1.15 + i * 1.7) * 0.045;
      const sway2 = Math.cos(elapsed * 0.95 + i * 1.3) * 0.022;
      dummy.position.set(p.x + cnx * side, p.y, p.z + cnz * side);
      dummy.rotation.set(sway2, yaw, sway);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      lift.chairs.setMatrixAt(i, dummy.matrix);
      if (lift.cabinGlass) lift.cabinGlass.setMatrixAt(i, dummy.matrix);
    }
    lift.chairs.instanceMatrix.needsUpdate = true;
    if (lift.cabinGlass) lift.cabinGlass.instanceMatrix.needsUpdate = true;
  }

  removeLift(lift) {
    const i = this.lifts.indexOf(lift);
    if (i < 0) return;
    this.lifts.splice(i, 1);
    this.group.remove(lift.group);
    lift.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
  }

  clear() {
    for (const l of [...this.lifts]) this.removeLift(l);
  }

  findById(id) {
    return this.lifts.find((l) => l.id === id);
  }

  /** Replacement value of a lift at its current length and type. */
  currentValue(lift) {
    return this.computeCost(lift.type, lift.length);
  }

  /** Cost to rebuild a lift as a better type, trading in the old installation. */
  upgradeCost(lift, newType) {
    const newValue = this.computeCost(newType, lift.length);
    const tradeIn = Math.floor(this.currentValue(lift) * 0.4);
    return Math.max(0, newValue - tradeIn);
  }

  upgradeLift(lift, newType) {
    const oldIdx = LIFT_ORDER.indexOf(lift.type);
    const newIdx = LIFT_ORDER.indexOf(newType);
    if (oldIdx < 0 || newIdx <= oldIdx) return false;
    this.group.remove(lift.group);
    lift.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (o.material.map) o.material.map.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    lift.type = newType;
    lift.cost = this.computeCost(newType, lift.length);
    lift.phase = Math.random() * 5;
    lift.boardCooldown = 0;
    lift.queue = lift.queue || [];
    this.buildMesh(lift);
    this.updateStaffVisual(lift);
    return true;
  }

  showPreview(base, hover, valid) {
    this.previewGroup.visible = true;
    const pts = [base, hover].filter(Boolean);
    if (pts.length === 2) {
      const positions = [];
      for (const p of pts) positions.push(p.x, heightAt(p.x, p.z) + 1.2, p.z);
      positions.push(pts[1].x, heightAt(pts[1].x, pts[1].z) + 6.5, pts[1].z);
      positions.push(pts[0].x, heightAt(pts[0].x, pts[0].z) + 6.5, pts[0].z);
      positions.push(pts[0].x, heightAt(pts[0].x, pts[0].z) + 1.2, pts[0].z);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      this.previewLine.geometry.dispose();
      this.previewLine.geometry = geo;
      this.previewLine.visible = true;
    } else {
      this.previewLine.visible = false;
    }
    while (this.previewMarkers.children.length) {
      const c = this.previewMarkers.children.pop();
      c.geometry.dispose();
      c.material.dispose();
    }
    const color = valid === false ? 0xe0564a : 0x4fd07a;
    for (const p of pts) {
      const marker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.7, 0.7, 1.2, 12),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
      );
      marker.position.set(p.x, heightAt(p.x, p.z) + 0.8, p.z);
      this.previewMarkers.add(marker);
    }
    this.previewLineMat.color.setHex(color);
  }

  hidePreview() {
    this.previewGroup.visible = false;
    this.previewLine.visible = false;
    while (this.previewMarkers.children.length) {
      const c = this.previewMarkers.children.pop();
      c.geometry.dispose();
      c.material.dispose();
    }
  }

  update(dt, elapsed) {
    for (const lift of this.lifts) {
      if (lift.frozen) continue;
      this.updateLiftChairs(lift, elapsed);
    }
  }
}
