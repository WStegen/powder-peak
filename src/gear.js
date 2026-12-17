import * as THREE from 'three';
import { clamp, mergeParts, smoothstep } from './utils.js';

/**
 * Shaped ski / snowboard geometry.
 * Nose is at +Z (local forward), tail at -Z. Vertex colours create the
 * topsheet, centre graphic, dark base and steel edges in one draw call.
 */
export function createShapedBoardGeometry({
  length = 1.78,
  width = 0.115,
  waist = 0.078,
  thickness = 0.024,
  noseRise = 0.15,
  tailRise = 0.03,
  camber = 0.018,
  topColor = '#e2604a',
  stripeColor = '#fff1dc',
  baseColor = '#1b1f27',
  edgeColor = '#303640',
  stripeRatio = 0.28,
  segments = 26,
  noseStart = 0.68,
  tailEnd = 0.16,
} = {}) {
  const pos = [];
  const col = [];
  const idx = [];
  const cTop = new THREE.Color(topColor);
  const cStripe = new THREE.Color(stripeColor);
  const cBase = new THREE.Color(baseColor);
  const cEdge = new THREE.Color(edgeColor);

  const rows = segments + 1;
  const stations = [];
  for (let i = 0; i < rows; i++) {
    const t = i / segments;
    const z = -length / 2 + t * length;
    // Rounded planform: narrower waist, wider tip and tail, soft ends.
    const round = Math.pow(Math.max(0, Math.sin(Math.PI * clamp(t, 0, 1))), 0.32);
    const noseBlend = smoothstep(0.45, 0.95, t);
    const tailBlend = 1 - smoothstep(0.05, 0.45, t);
    const waistRatio = waist / width;
    const profile = waistRatio + (1 - waistRatio) * noseBlend + (0.94 - waistRatio) * tailBlend;
    const halfW = Math.max(0.006, width * 0.5 * profile * round);
    const noseLift = noseRise * Math.pow(smoothstep(noseStart, 1, t), 1.55);
    const tailLift = tailRise * Math.pow(1 - smoothstep(0, tailEnd, t), 1.45);
    const camberY = camber * Math.sin(Math.PI * t);
    const yCenter = noseLift + tailLift + camberY;
    stations.push({ z, halfW, yCenter });
  }

  const halfT = thickness / 2;
  const push = (x, y, z, c) => {
    pos.push(x, y, z);
    col.push(c.r, c.g, c.b);
  };

  for (const s of stations) {
    const { z, halfW: w, yCenter } = s;
    const yTop = yCenter + halfT;
    const yBot = yCenter - halfT;
    const sw = w * stripeRatio;
    // 0..3 top (edge, stripe, stripe, edge)
    push(-w, yTop, z, cTop);
    push(-sw, yTop, z, cStripe);
    push(sw, yTop, z, cStripe);
    push(w, yTop, z, cTop);
    // 4..5 bottom
    push(-w, yBot, z, cBase);
    push(w, yBot, z, cBase);
    // 6..9 side edge duplicate vertices
    push(-w, yTop, z, cEdge);
    push(-w, yBot, z, cEdge);
    push(w, yTop, z, cEdge);
    push(w, yBot, z, cEdge);
  }

  const stride = 10;
  for (let i = 0; i < rows - 1; i++) {
    const a = i * stride;
    const b = (i + 1) * stride;
    // top surface (4 vertices -> 3 spans)
    for (let j = 0; j < 3; j++) {
      idx.push(a + j, b + j, a + j + 1, a + j + 1, b + j, b + j + 1);
    }
    // bottom surface
    idx.push(a + 4, a + 5, b + 4, a + 5, b + 5, b + 4);
    // left edge
    idx.push(a + 6, a + 7, b + 6, a + 7, b + 7, b + 6);
    // right edge
    idx.push(a + 8, b + 8, a + 9, a + 9, b + 8, b + 9);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

export const gearMaterial = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.5,
  metalness: 0.12,
});

/** Ski binding: toe piece, heel piece, brake arms and a small riser plate. */
function addBindings(parent, x, z, color = '#262b35', accent = '#f0b45a') {
  const parts = [];
  // riser / mounting plate sitting on the topsheet
  parts.push({ geo: new THREE.BoxGeometry(0.075, 0.012, 0.32).translate(x, 0.066, z), color: '#20252e' });
  // toe piece with wings
  parts.push({ geo: new THREE.BoxGeometry(0.105, 0.034, 0.075).translate(x, 0.086, z + 0.15), color: '#303744' });
  parts.push({ geo: new THREE.BoxGeometry(0.026, 0.055, 0.06).translate(x - 0.048, 0.105, z + 0.15), color });
  parts.push({ geo: new THREE.BoxGeometry(0.026, 0.055, 0.06).translate(x + 0.048, 0.105, z + 0.15), color });
  // heel piece + release lever
  parts.push({ geo: new THREE.BoxGeometry(0.1, 0.04, 0.1).translate(x, 0.09, z - 0.15), color });
  parts.push({ geo: new THREE.BoxGeometry(0.085, 0.062, 0.035).translate(x, 0.12, z - 0.18), color: '#3a4250' });
  parts.push({ geo: new THREE.BoxGeometry(0.022, 0.03, 0.09).translate(x, 0.15, z - 0.15), color: accent });
  // brake arms folded up beside the heel
  parts.push({ geo: new THREE.BoxGeometry(0.018, 0.06, 0.03).translate(x - 0.07, 0.075, z - 0.11), color: '#1c2028' });
  parts.push({ geo: new THREE.BoxGeometry(0.018, 0.06, 0.03).translate(x + 0.07, 0.075, z - 0.11), color: '#1c2028' });
  // tiny centre track detail
  parts.push({ geo: new THREE.BoxGeometry(0.03, 0.01, 0.14).translate(x, 0.075, z), color: accent });
  const mesh = new THREE.Mesh(mergeParts(parts), gearMaterial);
  mesh.castShadow = true;
  parent.add(mesh);
}

/** Pair of shaped carving skis with bindings. */
export function createSkiSet({ color = '#e2604a', stripe = '#fff1dc', length = 1.78, firstPerson = false } = {}) {
  const group = new THREE.Group();
  group.name = 'skis';
  for (const sx of [-0.165, 0.165]) {
    const geo = createShapedBoardGeometry({
      length,
      width: 0.12,
      waist: 0.076,
      thickness: 0.024,
      noseRise: firstPerson ? 0.17 : 0.15,
      tailRise: 0.03,
      camber: 0.018,
      topColor: color,
      stripeColor: stripe,
      stripeRatio: firstPerson ? 0.2 : 0.14,
      segments: 26,
    });
    const mesh = new THREE.Mesh(geo, gearMaterial);
    mesh.position.x = sx;
    mesh.position.y = 0.025;
    mesh.castShadow = true;
    group.add(mesh);
    addBindings(group, sx, 0.03, '#262b35', '#f0b45a');
    // Tip protector cap on the nose
    const tipParts = [
      { geo: new THREE.BoxGeometry(0.086, 0.03, 0.075).rotateX(-0.34).translate(sx, 0.195, length / 2 - 0.06), color: '#252b36' },
    ];
    const tip = new THREE.Mesh(mergeParts(tipParts), gearMaterial);
    tip.castShadow = false;
    group.add(tip);
  }
  return group;
}

/** Shaped all-mountain snowboard with bindings (and optional visible front boot). */
export function createSnowboardSet({ color = '#e2604a', stripe = '#fff1dc', length = 1.58, firstPerson = false } = {}) {
  const group = new THREE.Group();
  group.name = 'snowboard';
  const geo = createShapedBoardGeometry({
    length,
    width: 0.31,
    waist: 0.268,
    thickness: 0.019,
    noseRise: 0.2,
    tailRise: 0.13,
    camber: 0.014,
    topColor: color,
    stripeColor: stripe,
    stripeRatio: firstPerson ? 0.22 : 0.17,
    segments: 30,
    noseStart: 0.68,
    tailEnd: 0.2,
  });
  const board = new THREE.Mesh(geo, gearMaterial);
  board.position.y = 0.02;
  board.castShadow = true;
  group.add(board);

  // Two bindings across the board: baseplate, highback, ankle + toe straps.
  const parts = [];
  for (const bz of [-0.26, 0.26]) {
    // baseplate and footbed
    parts.push({ geo: new THREE.BoxGeometry(0.25, 0.03, 0.2).translate(0, 0.058, bz), color: '#252b36' });
    parts.push({ geo: new THREE.BoxGeometry(0.21, 0.012, 0.15).translate(0, 0.078, bz), color: '#3b4352' });
    // highback (tilted toward tail)
    parts.push({ geo: new THREE.BoxGeometry(0.23, 0.16, 0.03).rotateX(-0.2).translate(0, 0.14, bz - 0.105), color: '#343c49' });
    parts.push({ geo: new THREE.BoxGeometry(0.19, 0.03, 0.02).rotateX(-0.2).translate(0, 0.2, bz - 0.12), color: '#f0b45a' });
    // side frames / ratchets
    parts.push({ geo: new THREE.BoxGeometry(0.028, 0.09, 0.2).translate(-0.132, 0.1, bz), color: '#f0b45a' });
    parts.push({ geo: new THREE.BoxGeometry(0.028, 0.09, 0.2).translate(0.132, 0.1, bz), color: '#f0b45a' });
    // ankle strap arching over the boot
    parts.push({ geo: new THREE.BoxGeometry(0.26, 0.032, 0.055).translate(0, 0.175, bz - 0.025), color: '#1e232c' });
    // toe strap
    parts.push({ geo: new THREE.BoxGeometry(0.25, 0.028, 0.05).translate(0, 0.15, bz + 0.075), color: '#1e232c' });
  }
  const bindings = new THREE.Mesh(mergeParts(parts), gearMaterial);
  bindings.castShadow = true;
  group.add(bindings);

  if (firstPerson) {
    // Front boot peeking into view on the board, strapped into the binding
    const bootParts = [];
    const bz = 0.26;
    bootParts.push({ geo: new THREE.BoxGeometry(0.18, 0.16, 0.34).translate(0, 0.19, bz), color: '#4a3a2f' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.19, 0.055, 0.37).translate(0, 0.105, bz), color: '#d8d2c8' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.2, 0.06, 0.19).translate(0, 0.285, bz - 0.02), color: '#2f3542' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.185, 0.045, 0.16).translate(0, 0.325, bz - 0.02), color: '#35455f' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.2, 0.03, 0.075).translate(0, 0.215, bz + 0.02), color: '#1e232c' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.2, 0.03, 0.06).translate(0, 0.185, bz + 0.12), color: '#1e232c' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.03, 0.09, 0.36).translate(0.095, 0.22, bz), color: '#f0b45a' });
    bootParts.push({ geo: new THREE.BoxGeometry(0.03, 0.09, 0.36).translate(-0.095, 0.22, bz), color: '#f0b45a' });
    // toe cap
    bootParts.push({ geo: new THREE.BoxGeometry(0.17, 0.09, 0.07).translate(0, 0.16, bz + 0.175), color: '#2f3542' });
    const boot = new THREE.Mesh(mergeParts(bootParts), gearMaterial);
    boot.castShadow = true;
    group.add(boot);
  }
  return group;
}

/**
 * Ski pole, built along -Y from the grip at the origin.
 * Returns a Group so it can be attached to a hand or the camera.
 */
export function createPole({ length = 1.16, color = '#303642', gripColor = '#e8783c', basketColor = '#2a303b' } = {}) {
  const group = new THREE.Group();
  const parts = [];
  // tapered shaft with a slightly thicker upper section
  parts.push({ geo: new THREE.CylinderGeometry(0.009, 0.011, length * 0.55, 6).translate(0, -length * 0.275, 0), color });
  parts.push({ geo: new THREE.CylinderGeometry(0.011, 0.0075, length * 0.45, 6).translate(0, -length * 0.775, 0), color });
  // grip, top cap and wrist strap loop
  parts.push({ geo: new THREE.CylinderGeometry(0.023, 0.021, 0.19, 8).translate(0, 0.065, 0), color: gripColor });
  parts.push({ geo: new THREE.CylinderGeometry(0.026, 0.024, 0.035, 8).translate(0, 0.175, 0), color: '#2a303b' });
  parts.push({ geo: new THREE.BoxGeometry(0.012, 0.19, 0.05).translate(0.03, 0.07, 0), color: '#f4ead8' });
  parts.push({ geo: new THREE.BoxGeometry(0.012, 0.11, 0.04).rotateX(0.35).translate(0.03, -0.02, 0.03), color: '#f4ead8' });
  // basket near the tip: ring, hub and ribs
  const by = -length + 0.14;
  parts.push({ geo: new THREE.CylinderGeometry(0.062, 0.058, 0.018, 10).translate(0, by, 0), color: basketColor });
  parts.push({ geo: new THREE.CylinderGeometry(0.034, 0.05, 0.055, 8).translate(0, by + 0.05, 0), color: basketColor });
  parts.push({ geo: new THREE.BoxGeometry(0.125, 0.016, 0.014).translate(0, by, 0), color: basketColor });
  parts.push({ geo: new THREE.BoxGeometry(0.014, 0.016, 0.125).translate(0, by, 0), color: basketColor });
  // carbide tip
  parts.push({ geo: new THREE.ConeGeometry(0.011, 0.1, 6).rotateX(Math.PI).translate(0, -length - 0.025, 0), color: '#aeb6c2' });
  const mesh = new THREE.Mesh(mergeParts(parts), gearMaterial);
  mesh.castShadow = true;
  group.add(mesh);
  return group;
}
