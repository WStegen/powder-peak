import * as THREE from 'three';
import { clamp, lerp, smoothstep } from './utils.js';

export const WORLD = {
  minX: -460,
  maxX: 460,
  minZ: -640,
  maxZ: 300,
  villageZ: 128,
  baseZ: 195,
  // Initially unlocked area (research expands these)
  startMinZ: -230,
  startMaxX: 250,
  fullMinZ: -620,
  fullMaxX: 450,
};

export const DIFFICULTIES = {
  green: { key: 'green', label: 'Green', name: 'Beginner', color: 0x3fa35f, css: '#3fa35f', dark: 0x2f7f48, emoji: '🟢' },
  blue: { key: 'blue', label: 'Blue', name: 'Intermediate', color: 0x3f82c4, css: '#3f82c4', dark: 0x2e6398, emoji: '🔵' },
  red: { key: 'red', label: 'Red', name: 'Advanced', color: 0xd9513f, css: '#d9513f', dark: 0xa83a2c, emoji: '🔴' },
  black: { key: 'black', label: 'Black', name: 'Expert', color: 0x272a33, css: '#272a33', dark: 0x14161b, emoji: '⚫' },
};

/** Analytic terrain height. Summit is toward -z, village/base toward +z. */
export function heightAt(x, z) {
  // Normalized mountain progress from village edge (0) to far summit (1)
  const v = clamp((118 - z) / 720, 0, 1);
  let h = 330 * Math.pow(v, 1.32);

  // Broad ridge and bowl variation across x — gives the massif several fall lines.
  const ridge = 0.86 + 0.14 * Math.cos((x + 40) * 0.0075) + 0.05 * Math.cos(x * 0.019 + 0.4);
  h *= ridge;

  // Three summit peaks in the expanded upper mountain
  const upperBlend = smoothstep(0.28, 0.78, v);
  h += 58 * Math.exp(-(((x + 170) ** 2) / (2 * 78 * 78) + ((z + 540) ** 2) / (2 * 88 * 88))) * upperBlend;
  h += 38 * Math.exp(-(((x - 42) ** 2) / (2 * 62 * 62) + ((z + 592) ** 2) / (2 * 82 * 82))) * upperBlend;
  h += 48 * Math.exp(-(((x - 232) ** 2) / (2 * 72 * 72) + ((z + 520) ** 2) / (2 * 84 * 84))) * upperBlend;

  // Carved bowls and gullies between the peaks
  h -= 24 * Math.exp(-(((x - 118) ** 2) / (2 * 72 * 72) + ((z + 330) ** 2) / (2 * 92 * 92))) * smoothstep(0.22, 0.64, v);
  h -= 20 * Math.exp(-(((x + 128) ** 2) / (2 * 68 * 68) + ((z + 275) ** 2) / (2 * 82 * 82))) * smoothstep(0.18, 0.6, v);
  h -= 9 * Math.exp(-(((x + 26) ** 2) / (2 * 38 * 38))) * smoothstep(0.12, 0.52, v);

  // Side ridge shoulders (opened by ridge expansion)
  const shoulderBlend = smoothstep(0.22, 0.78, v);
  h += 34 * Math.exp(-(((x + 330) ** 2) / (2 * 58 * 58))) * shoulderBlend;
  h += 29 * Math.exp(-(((x - 330) ** 2) / (2 * 58 * 58))) * shoulderBlend;
  h += 18 * Math.exp(-(((x + 285) ** 2) / (2 * 44 * 44) + ((z + 150) ** 2) / (2 * 120 * 120))) * smoothstep(0.1, 0.5, v);
  h += 16 * Math.exp(-(((x - 290) ** 2) / (2 * 44 * 44) + ((z + 120) ** 2) / (2 * 120 * 120))) * smoothstep(0.1, 0.5, v);

  // Steeper central pitch on the mid mountain
  h += 8 * Math.exp(-((z + 240) ** 2) / (2 * 56 * 56)) * (0.8 + 0.2 * Math.cos(x * 0.022));

  // Mid-mountain ribs and gullies give the massif natural fall lines instead
  // of one smooth dome. The beginner zone near the base stays gentle, and
  // the relief is kept modest so drawn runs still flow downhill.
  const ribBlend = smoothstep(0.17, 0.42, v) * (1 - smoothstep(0.86, 0.98, v));
  h +=
    (Math.sin((x * 0.7 + z * 0.35) * 0.052 + 0.6) * 3.6 +
      Math.sin(x * 0.083 - z * 0.047 + 1.8) * 1.9) *
    ribBlend;

  // Steep rocky headwalls around the summit peaks — the dramatic alpine
  // crown you see on a real trail map.
  const headwall =
    smoothstep(0.7, 0.86, v) *
    (0.55 + 0.45 * Math.sin(x * 0.021 + 0.8) * Math.cos(z * 0.017));
  h += 15 * headwall;

  // Soft rolling variation
  const n =
    Math.sin(x * 0.021 + 1.3) * Math.cos(z * 0.019 - 0.4) * 2.7 +
    Math.sin((x + z) * 0.043) * 1.05 +
    Math.sin(x * 0.061 - z * 0.05) * 0.55;
  h += n * smoothstep(0, 18, h) * (1 - smoothstep(84, 110, z));

  // Valley walls at the far sides
  const side = smoothstep(385, 460, Math.abs(x));
  h += side * 20 * (1 - smoothstep(60, 118, z));

  // Flat village terrace near the base
  const flat = smoothstep(96, 118, z);
  const terrace = 0.55 + 0.25 * Math.sin(x * 0.06) * Math.cos(z * 0.05);
  h = lerp(h, terrace, flat);

  return h;
}

const _n = new THREE.Vector3();

export function normalAt(x, z, out = _n) {
  const e = 0.6;
  const hL = heightAt(x - e, z);
  const hR = heightAt(x + e, z);
  const hD = heightAt(x, z - e);
  const hU = heightAt(x, z + e);
  return out.set(hL - hR, 2 * e, hD - hU).normalize();
}

export function slopeDegreesAt(x, z) {
  const n = normalAt(x, z, new THREE.Vector3());
  return (Math.acos(clamp(n.y, -1, 1)) * 180) / Math.PI;
}

export function gradientAt(x, z) {
  const e = 0.6;
  return {
    gx: (heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e),
    gz: (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e),
  };
}

/** Fast analytic ray -> terrain hit (used for mouse picking). Returns point or null. */
export function raycastTerrain(ray) {
  const o = ray.origin;
  const d = ray.direction;
  let prevT = 0;
  let prevDiff = o.y - heightAt(o.x, o.z);
  const maxT = 4000;
  const step = 3.2;
  for (let t = step; t <= maxT; t += step) {
    const x = o.x + d.x * t;
    const y = o.y + d.y * t;
    const z = o.z + d.z * t;
    const diff = y - heightAt(x, z);
    if (diff <= 0 && prevDiff > 0) {
      let a = prevT;
      let b = t;
      for (let i = 0; i < 14; i++) {
        const mid = (a + b) / 2;
        const mx = o.x + d.x * mid;
        const my = o.y + d.y * mid;
        const mz = o.z + d.z * mid;
        if (my - heightAt(mx, mz) > 0) a = mid;
        else b = mid;
      }
      const ft = (a + b) / 2;
      return new THREE.Vector3(o.x + d.x * ft, o.y + d.y * ft, o.z + d.z * ft);
    }
    prevT = t;
    prevDiff = diff;
  }
  return null;
}

export function classifyRun(stats) {
  const { avgDeg, maxDeg } = stats;
  if (avgDeg < 10.5 && maxDeg < 21) return 'green';
  if (avgDeg < 15 && maxDeg < 27) return 'blue';
  if (avgDeg < 20 && maxDeg < 34) return 'red';
  return 'black';
}

// ---------- Procedural snow textures ----------
function makeSnowTextures() {
  const size = 256;
  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = mapCanvas.height = size;
  const ctx = mapCanvas.getContext('2d');
  ctx.fillStyle = '#f3f7fc';
  ctx.fillRect(0, 0, size, size);

  // Deterministic little random generator
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // Soft wind-packed snow drifts (wrap around tile edges by drawing 9 copies)
  for (let i = 0; i < 90; i++) {
    const cx = rnd() * size;
    const cy = rnd() * size;
    const r = 8 + rnd() * 34;
    const light = rnd() > 0.45;
    const alpha = 0.05 + rnd() * 0.1;
    for (let ox = -size; ox <= size; ox += size) {
      for (let oy = -size; oy <= size; oy += size) {
        const g = ctx.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r);
        g.addColorStop(0, light ? `rgba(255,255,255,${alpha})` : `rgba(176,201,228,${alpha})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx + ox - r, cy + oy - r, r * 2, r * 2);
      }
    }
  }
  // Wind streaks
  ctx.lineWidth = 1;
  for (let i = 0; i < 70; i++) {
    const y = rnd() * size;
    const x = rnd() * size;
    const len = 16 + rnd() * 50;
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.2)' : 'rgba(190,210,232,0.14)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rnd() - 0.5) * 7);
    ctx.stroke();
  }
  // Sparkle specks
  for (let i = 0; i < 420; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    ctx.fillStyle = rnd() > 0.4 ? 'rgba(255,255,255,0.65)' : 'rgba(196,214,234,0.35)';
    ctx.fillRect(x, y, 1, 1);
  }

  const map = new THREE.CanvasTexture(mapCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  // Grayscale bump map for subtle snow grain / drift relief
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = bumpCanvas.height = 128;
  const bctx = bumpCanvas.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 180; i++) {
    const x = rnd() * 128;
    const y = rnd() * 128;
    const r = 3 + rnd() * 12;
    const v = Math.floor(110 + rnd() * 36);
    const g = bctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${v},${v},${v},0.5)`);
    g.addColorStop(1, 'rgba(128,128,128,0)');
    bctx.fillStyle = g;
    bctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.anisotropy = 4;

  return { map, bump };
}

export function createTerrain(scene) {
  const innerCols = 260;
  const innerRows = 240;
  const width = WORLD.maxX - WORLD.minX;
  const depth = WORLD.maxZ - WORLD.minZ;

  // Build a non-uniform grid: dense inside the playable mountain, then coarse
  // apron cells extending outward so the map blends into snowy foothills
  // instead of ending in a visible cliff.
  const outward = [1000, 800, 640, 510, 400, 310, 235, 175, 128, 90, 60, 38, 22, 12];
  const xs = [];
  for (const d of outward) xs.push(WORLD.minX - d);
  for (let i = 0; i <= innerCols; i++) xs.push(WORLD.minX + (i / innerCols) * width);
  for (let i = outward.length - 1; i >= 0; i--) xs.push(WORLD.maxX + outward[i]);
  const zs = [];
  for (const d of outward) zs.push(WORLD.minZ - d);
  for (let i = 0; i <= innerRows; i++) zs.push(WORLD.minZ + (i / innerRows) * depth);
  for (let i = outward.length - 1; i >= 0; i--) zs.push(WORLD.maxZ + outward[i]);

  const cols = xs.length - 1;
  const rows = zs.length - 1;
  const basePlainY = -1.2;
  const visualHeightAt = (x, z) => {
    const cx = clamp(x, WORLD.minX, WORLD.maxX);
    const cz = clamp(z, WORLD.minZ, WORLD.maxZ);
    if (cx === x && cz === z) return heightAt(x, z);
    const edgeH = heightAt(cx, cz);
    const dist = Math.hypot(x - cx, z - cz);
    const t = smoothstep(0, 900, dist);
    let h = lerp(edgeH, basePlainY, t);
    h += Math.sin(x * 0.0045 + 0.7) * Math.cos(z * 0.004 - 0.3) * 3.5 * t * (1 - t);
    return h;
  };

  const positions = new Float32Array((cols + 1) * (rows + 1) * 3);
  const uvs = new Float32Array((cols + 1) * (rows + 1) * 2);
  const colors = new Float32Array((cols + 1) * (rows + 1) * 3);
  const indices = new Uint32Array(cols * rows * 6);

  let p = 0;
  let u = 0;
  for (let iz = 0; iz <= rows; iz++) {
    const z = zs[iz];
    for (let ix = 0; ix <= cols; ix++) {
      const x = xs[ix];
      const y = visualHeightAt(x, z);
      positions[p++] = x;
      positions[p++] = y;
      positions[p++] = z;
      uvs[u++] = (x - WORLD.minX) / 24;
      uvs[u++] = (z - WORLD.minZ) / 24;
    }
  }

  let ii = 0;
  for (let iz = 0; iz < rows; iz++) {
    for (let ix = 0; ix < cols; ix++) {
      const a = iz * (cols + 1) + ix;
      const b = a + 1;
      const cc = a + (cols + 1);
      const d = cc + 1;
      indices[ii++] = a;
      indices[ii++] = cc;
      indices[ii++] = b;
      indices[ii++] = b;
      indices[ii++] = cc;
      indices[ii++] = d;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();

  const normals = geo.attributes.normal.array;
  const snowLow = new THREE.Color('#d7e4f3');
  const snowHigh = new THREE.Color('#fbfdff');
  const snowShade = new THREE.Color('#9db6d4');
  const snowWarm = new THREE.Color('#fff6e6');
  const rockA = new THREE.Color('#8b95a2');
  const rockB = new THREE.Color('#646e7b');
  const tmp = new THREE.Color();
  const tmpRock = new THREE.Color();
  // Direction toward the key light, used for a subtle baked alpine light.
  const lx = -0.72;
  const ly = 0.52;
  const lz = 0.44;

  let c = 0;
  for (let i = 0; i < (cols + 1) * (rows + 1); i++) {
    const x = positions[i * 3];
    const z = positions[i * 3 + 2];
    const y = positions[i * 3 + 1];
    const nx = normals[i * 3];
    const ny = normals[i * 3 + 1];
    const nz = normals[i * 3 + 2];
    const slope = (Math.acos(clamp(ny, -1, 1)) * 180) / Math.PI;
    const altitude = smoothstep(60, 320, y);

    const noise = 0.5 + 0.5 * Math.sin(x * 0.019 + z * 0.013 + 0.7) * Math.cos(z * 0.016 - x * 0.012);
    const noise2 = 0.5 + 0.5 * Math.sin(x * 0.19 - z * 0.15 + 1.7) * Math.cos(z * 0.17 + x * 0.12);
    const noise3 = 0.5 + 0.5 * Math.sin(x * 0.047 - z * 0.039 + 2.4) * Math.cos(z * 0.051 + x * 0.043);
    // Lower slopes sit in cooler forest snow, high peaks glow bright white.
    tmp.copy(snowLow).lerp(snowHigh, 0.28 + altitude * 0.4 + noise * 0.28);
    tmp.lerp(snowShade, clamp((slope - 7) / 38, 0, 0.58) + noise2 * 0.06 + (1 - altitude) * 0.04);

    // Subtle warm sunlit faces and cool shaded aspects.
    const sunDot = nx * lx + ny * ly + nz * lz;
    if (sunDot > 0) tmp.lerp(snowWarm, clamp(sunDot, 0, 1) * 0.14);
    else tmp.lerp(snowShade, clamp(-sunDot, 0, 1) * 0.16);

    // Exposed rock only on genuinely steep cliff faces — avoids dark stains
    // on open snowfields while giving the headwalls real alpine character.
    const rockMix = smoothstep(38, 53, slope) * (0.3 + noise2 * 0.32) * (0.55 + noise3 * 0.45);
    if (rockMix > 0.01) {
      tmpRock.copy(rockA).lerp(rockB, 0.2 + noise * 0.55);
      tmp.lerp(tmpRock, clamp(rockMix, 0, 0.8));
    }
    colors[c++] = tmp.r;
    colors[c++] = tmp.g;
    colors[c++] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeBoundingSphere();

  const { map, bump } = makeSnowTextures();
  const mat = new THREE.MeshLambertMaterial({
    vertexColors: true,
    map,
    bumpMap: bump,
    bumpScale: 0.42,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  scene.add(mesh);
  return mesh;
}
