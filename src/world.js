import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { heightAt, slopeDegreesAt, WORLD } from './terrain.js';
import {
  clamp,
  dist2D,
  makeGableRoofGeometry,
  makeSoftCircleTexture,
  makeTextTexture,
  mergeParts,
  mulberry32,
  paintGeometry,
  pointToPolyline,
  smoothstep,
} from './utils.js';

// ---------- Tree / rock geometry helpers ----------
/** A single drooping conifer bough tier with snow gradient baked into vertex colours. */
function makeSnowyTierGeometry(radius, height, segs, phase, greenColor, snowColor, snowAmount) {
  const pos = [];
  const col = [];
  const idx = [];
  const cGreen = new THREE.Color(greenColor);
  const cSnow = new THREE.Color(snowColor);
  const apexColor = cGreen.clone().lerp(cSnow, snowAmount);
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const rr = radius * (0.86 + 0.18 * Math.sin(a * 2 + phase) + 0.08 * Math.cos(a * 3 + phase * 1.6));
    const droop = -height * 0.14 * (0.5 + 0.5 * Math.sin(a * 3 + phase * 1.7));
    pos.push(Math.cos(a) * rr, droop, Math.sin(a) * rr);
    col.push(cGreen.r, cGreen.g, cGreen.b);
  }
  pos.push(0, height, 0);
  col.push(apexColor.r, apexColor.g, apexColor.b);
  for (let i = 0; i < segs; i++) idx.push(i, segs, (i + 1) % segs);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const ng = g.toNonIndexed();
  g.dispose();
  return ng;
}

function makeConiferGeometry({ tiers, baseRadius, topRadius, height, trunkH, snowAmount, colors }) {
  const geos = [];
  const trunk = new THREE.CylinderGeometry(0.16, 0.34, trunkH, 5, 1, true);
  trunk.translate(0, trunkH / 2, 0);
  geos.push(paintGeometry(trunk, '#4b392d'));
  const crownBottom = trunkH * 0.42;
  const crownH = height - crownBottom;
  const tierSpan = crownH / (tiers - 0.25);
  const coneH = tierSpan * 1.4;
  for (let i = 0; i < tiers; i++) {
    const t = i / Math.max(1, tiers - 1);
    const radius = (baseRadius + (topRadius - baseRadius) * Math.pow(t, 0.85)) * (1 - t * 0.1);
    const yBase = crownBottom + i * tierSpan;
    const tier = makeSnowyTierGeometry(
      radius,
      coneH,
      6,
      i * 1.9 + 0.4,
      colors[Math.min(colors.length - 1, i)],
      '#f5fafe',
      snowAmount * (0.25 + 0.75 * t)
    );
    tier.translate(0, yBase, 0);
    geos.push(tier);
  }
  const cap = new THREE.ConeGeometry(0.34, 0.65, 5, 1, true);
  cap.translate(0, height - 0.16, 0);
  geos.push(paintGeometry(cap, '#fbfdff'));
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return merged;
}

function makeBareTreeGeometry(pale) {
  const parts = [];
  const bark = pale ? '#d2ccc0' : '#766b5f';
  const twig = pale ? '#a59d90' : '#655c52';
  const trunkH = 5.6;
  parts.push({
    geo: new THREE.CylinderGeometry(0.11, 0.26, trunkH, 4, 1, true).translate(0, trunkH / 2, 0),
    color: bark,
  });
  if (pale) {
    // birch bark markings
    for (let i = 0; i < 2; i++) {
      const r = 0.21 - i * 0.03;
      parts.push({
        geo: new THREE.CylinderGeometry(r, r, 0.11, 4, 1, true).translate(0, 1.1 + i * 1.8, 0),
        color: '#5b5750',
      });
    }
  }
  const branchCount = pale ? 5 : 4;
  for (let i = 0; i < branchCount; i++) {
    const a = (i / branchCount) * Math.PI * 2 + (pale ? 0.35 : 0.1);
    const y = 2.9 + (i % 3) * 0.7;
    const len = 1.7 + (i % 2) * 0.6;
    const tilt = 0.5 + (i % 3) * 0.15;
    const dirX = Math.sin(tilt) * Math.cos(a);
    const dirY = Math.cos(tilt);
    const dirZ = -Math.sin(tilt) * Math.sin(a);
    const g = new THREE.CylinderGeometry(0.03, 0.08, len, 3, 1, true);
    g.translate(0, len / 2, 0);
    g.rotateZ(tilt);
    g.rotateY(a);
    g.translate(0, y, 0);
    parts.push({ geo: g, color: twig });
    // one upward twig branching off the first few limbs
    if (i < branchCount - 2) {
      const k = i % 2 === 0 ? -0.45 : 0.45;
      const tl = 0.85 + (i % 3) * 0.18;
      const tg = new THREE.CylinderGeometry(0.018, 0.04, tl, 3, 1, true);
      tg.translate(0, tl / 2, 0);
      tg.rotateZ(tilt * 0.55 + k);
      tg.rotateY(a);
      tg.translate(dirX * len * 0.72, y + dirY * len * 0.72, dirZ * len * 0.72);
      parts.push({ geo: tg, color: twig });
    }
  }
  return mergeParts(parts);
}

function makeShrubGeometry() {
  return mergeParts([
    { geo: new THREE.IcosahedronGeometry(0.75, 0).scale(1, 0.58, 1).translate(0, 0.32, 0), color: '#2e5242' },
    { geo: new THREE.IcosahedronGeometry(0.62, 0).scale(1, 0.45, 1).translate(0, 0.52, 0), color: '#eef5fc' },
  ]);
}

function makeRockGeometry() {
  const rock = new THREE.DodecahedronGeometry(1, 0);
  rock.scale(1, 0.74, 0.9);
  const cap = new THREE.SphereGeometry(0.82, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2);
  cap.scale(1.02, 0.42, 0.94);
  cap.translate(0, 0.42, 0);
  return mergeParts([
    { geo: rock, color: '#7b8794' },
    { geo: cap, color: '#f4f8fd' },
  ]);
}

function makeCarMesh(length, width, height, bodyColor, opts = {}) {
  const parts = [];
  const wheelR = opts.wheelR ?? 0.36;
  parts.push({ geo: new THREE.BoxGeometry(length, height * 0.52, width).translate(0, 0.46 + height * 0.26, 0), color: bodyColor });
  parts.push({ geo: new THREE.BoxGeometry(length * 0.56, height * 0.4, width * 0.88).translate(-length * 0.04, 0.46 + height * 0.62, 0), color: bodyColor });
  // windows
  parts.push({ geo: new THREE.BoxGeometry(length * 0.5, height * 0.26, width * 0.9).translate(-length * 0.04, 0.46 + height * 0.66, 0), color: '#26313d' });
  parts.push({ geo: new THREE.BoxGeometry(length * 0.52, height * 0.2, width * 0.78).translate(-length * 0.04, 0.46 + height * 0.7, 0), color: '#3d4c5d' });
  // snow on roof
  parts.push({ geo: new THREE.BoxGeometry(length * 0.54, 0.12, width * 0.82).translate(-length * 0.04, 0.46 + height * 0.86, 0), color: '#f8fbff' });
  // lights
  parts.push({ geo: new THREE.BoxGeometry(0.08, 0.16, width * 0.26).translate(length * 0.5, 0.56, width * 0.28), color: '#fff1b8' });
  parts.push({ geo: new THREE.BoxGeometry(0.08, 0.16, width * 0.26).translate(length * 0.5, 0.56, -width * 0.28), color: '#fff1b8' });
  parts.push({ geo: new THREE.BoxGeometry(0.08, 0.14, width * 0.24).translate(-length * 0.5, 0.56, width * 0.28), color: '#d33c2f' });
  parts.push({ geo: new THREE.BoxGeometry(0.08, 0.14, width * 0.24).translate(-length * 0.5, 0.56, -width * 0.28), color: '#d33c2f' });
  // wheels
  for (const wx of [-length * 0.31, length * 0.31]) {
    for (const wz of [-width * 0.5, width * 0.5]) {
      parts.push({
        geo: new THREE.CylinderGeometry(wheelR, wheelR, 0.24, 10).rotateX(Math.PI / 2).translate(wx, wheelR, wz),
        color: '#20242b',
      });
    }
  }
  const mesh = new THREE.Mesh(
    mergeParts(parts),
    new THREE.MeshLambertMaterial({ vertexColors: true })
  );
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  return mesh;
}

function makeSnowcatMesh() {
  const parts = [];
  const orange = '#d8622e';
  const dark = '#2a2e35';
  const track = '#1d2025';
  // Two rubber tracks with road wheels
  for (const sz of [-0.92, 0.92]) {
    parts.push({ geo: new THREE.BoxGeometry(3.3, 0.52, 0.42).translate(0, 0.42, sz), color: track });
    parts.push({ geo: new THREE.BoxGeometry(3.0, 0.16, 0.48).translate(0, 0.68, sz), color: '#333942' });
    for (const wx of [-1.12, -0.38, 0.38, 1.12]) {
      parts.push({
        geo: new THREE.CylinderGeometry(0.25, 0.25, 0.48, 10).rotateX(Math.PI / 2).translate(wx, 0.3, sz),
        color: dark,
      });
    }
  }
  // Chassis, engine hood and cab
  parts.push({ geo: new THREE.BoxGeometry(2.7, 0.46, 1.5).translate(-0.05, 0.98, 0), color: orange });
  parts.push({ geo: new THREE.BoxGeometry(1.15, 0.5, 1.34).translate(1.18, 1.08, 0), color: orange });
  parts.push({ geo: new THREE.BoxGeometry(0.9, 0.12, 1.28).translate(1.25, 1.36, 0), color: '#b94d22' });
  parts.push({ geo: new THREE.BoxGeometry(1.18, 1.0, 1.32).translate(-0.6, 1.7, 0), color: orange });
  // Window band wrapping the cab
  parts.push({ geo: new THREE.BoxGeometry(1.2, 0.44, 1.35).translate(-0.6, 1.88, 0), color: '#233544' });
  parts.push({ geo: new THREE.BoxGeometry(0.05, 0.42, 1.15).translate(0.01, 1.88, 0), color: '#3d5a70' });
  // Snow on the roof + amber beacon
  parts.push({ geo: new THREE.BoxGeometry(1.22, 0.11, 1.36).translate(-0.6, 2.25, 0), color: '#f8fbff' });
  parts.push({ geo: new THREE.CylinderGeometry(0.1, 0.12, 0.2, 8).translate(-0.35, 2.4, 0), color: '#ffb347' });
  parts.push({ geo: new THREE.CylinderGeometry(0.055, 0.07, 0.62, 6).translate(-1.05, 2.0, 0.5), color: '#3a4048' });
  // Front plow blade
  const blade = new THREE.BoxGeometry(0.14, 0.82, 2.55);
  blade.rotateZ(-0.16);
  blade.translate(2.12, 0.72, 0);
  parts.push({ geo: blade, color: '#3b424c' });
  parts.push({ geo: new THREE.BoxGeometry(0.18, 0.16, 2.55).translate(2.22, 1.08, 0), color: '#f8fbff' });
  for (const sz of [-0.62, 0.62]) {
    parts.push({ geo: new THREE.BoxGeometry(0.7, 0.1, 0.12).translate(1.85, 0.86, sz), color: dark });
  }
  // Headlights
  for (const sz of [-0.42, 0.42]) {
    parts.push({ geo: new THREE.BoxGeometry(0.06, 0.15, 0.24).translate(1.77, 1.08, sz), color: '#fff2b8' });
  }
  const mesh = new THREE.Mesh(
    mergeParts(parts),
    new THREE.MeshLambertMaterial({ vertexColors: true })
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createWorld(scene) {
  const rng = mulberry32(20261216);
  scene.background = new THREE.Color(0xc9dcef);

  // ---------- Sky ----------
  const skyGeo = new THREE.SphereGeometry(3600, 32, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      topColor: { value: new THREE.Color('#2b67a1') },
      horizonColor: { value: new THREE.Color('#d7e8f8') },
      bottomColor: { value: new THREE.Color('#edf4fb') },
    },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorld;
      void main() {
        vec3 d = normalize(vWorld);
        float h = d.y;
        vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(col, bottomColor, smoothstep(0.0, -0.25, h));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  // Sun disc + soft glow
  const sunDir = new THREE.Vector3(-0.52, 0.62, 0.38).normalize();
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(30, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff4dc, fog: false })
  );
  sunDisc.position.copy(sunDir).multiplyScalar(2600);
  scene.add(sunDisc);
  const glowTex = makeSoftCircleTexture(128);
  const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xfff0d2,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      fog: false,
    })
  );
  sunGlow.scale.set(460, 460, 1);
  sunGlow.position.copy(sunDir).multiplyScalar(2520);
  scene.add(sunGlow);

  // ---------- Night sky (stars + moon, parented to the sky dome) ----------
  const starRng = mulberry32(424242);
  const starCount = 460;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const az = starRng() * Math.PI * 2;
    const el = Math.acos(0.08 + starRng() * 0.9);
    const r = 3340;
    starPos[i * 3] = Math.cos(az) * Math.sin(el) * r;
    starPos[i * 3 + 1] = Math.cos(el) * r;
    starPos[i * 3 + 2] = Math.sin(az) * Math.sin(el) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xf6f8ff,
    size: 2.4,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  stars.visible = false;
  sky.add(stars);

  const moonDir = new THREE.Vector3(0.46, 0.56, -0.42).normalize();
  const moonMat = new THREE.MeshBasicMaterial({ color: 0xf8f4e4, fog: false, transparent: true, opacity: 0 });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(26, 16, 12), moonMat);
  moon.position.copy(moonDir).multiplyScalar(2480);
  moon.visible = false;
  sky.add(moon);
  const moonGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xcfe0ff, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const moonGlow = new THREE.Sprite(moonGlowMat);
  moonGlow.scale.set(330, 330, 1);
  moonGlow.position.copy(moonDir).multiplyScalar(2440);
  moonGlow.visible = false;
  sky.add(moonGlow);

  // ---------- Lights ----------
  scene.fog = new THREE.Fog(0xc9dcef, 550, 3600);
  const hemi = new THREE.HemisphereLight(0xb4d2ff, 0xe9f1fa, 0.88);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff0da, 2.35);
  sun.position.set(-430, 310, 260);
  sun.target.position.set(0, 60, -160);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -600;
  sun.shadow.camera.right = 600;
  sun.shadow.camera.top = 640;
  sun.shadow.camera.bottom = -640;
  sun.shadow.camera.near = 40;
  sun.shadow.camera.far = 1900;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.12;
  scene.add(sun);
  scene.add(sun.target);

  const fill = new THREE.DirectionalLight(0x9fc4ff, 0.36);
  fill.position.set(280, 170, -220);
  scene.add(fill);

  // ---------- Distant mountain ranges ----------
  function makePeakGeometry(radius, height, segs, phase, baseColor, midColor, snowColor) {
    const pos = [];
    const col = [];
    const idx = [];
    const cBase = new THREE.Color(baseColor);
    const cMid = new THREE.Color(midColor);
    const cSnow = new THREE.Color(snowColor);
    const ax = Math.sin(phase) * radius * 0.09;
    const az = Math.cos(phase) * radius * 0.09;
    // base ring (jagged)
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const rr = radius * (0.84 + 0.28 * Math.sin(a * 3 + phase) * 0.5 + 0.14 * Math.cos(a * 2 + phase * 1.7));
      pos.push(Math.cos(a) * rr, 0, Math.sin(a) * rr);
      col.push(cBase.r, cBase.g, cBase.b);
    }
    // mid rock ring
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 + 0.12;
      const rr = radius * (0.46 + 0.16 * Math.sin(a * 4 + phase * 2) * 0.5 + 0.06 * Math.cos(a * 3 + phase));
      pos.push(ax * 0.35 + Math.cos(a) * rr, height * 0.5, az * 0.35 + Math.sin(a) * rr);
      col.push(cMid.r, cMid.g, cMid.b);
    }
    // upper snow ring
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 + 0.24;
      const rr = radius * (0.2 + 0.07 * Math.sin(a * 3 + phase * 1.3));
      pos.push(ax * 0.72 + Math.cos(a) * rr, height * 0.82, az * 0.72 + Math.sin(a) * rr);
      col.push(cSnow.r, cSnow.g, cSnow.b);
    }
    // apex
    pos.push(ax, height, az);
    col.push(cSnow.r, cSnow.g, cSnow.b);
    const apex = segs * 3;
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      idx.push(i, segs + i, j);
      idx.push(j, segs + i, segs + j);
      idx.push(segs + i, segs * 2 + i, segs + j);
      idx.push(segs + j, segs * 2 + i, segs * 2 + j);
      idx.push(segs * 2 + i, apex, segs * 2 + j);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }
  const farParts = [];
  for (const ring of [
    { n: 26, r0: 1500, r1: 1900, h0: 90, h1: 180, rad0: 260, rad1: 400, base: '#526a87', mid: '#6e88a6', snow: '#e2ecf6' },
    { n: 22, r0: 2250, r1: 2800, h0: 125, h1: 235, rad0: 360, rad1: 540, base: '#6d84a0', mid: '#8aa1ba', snow: '#e9f1f9' },
  ]) {
    for (let i = 0; i < ring.n; i++) {
      const ang = (i / ring.n) * Math.PI * 2 + (rng() - 0.5) * 0.16;
      const radius = ring.r0 + rng() * (ring.r1 - ring.r0);
      const h = ring.h0 + rng() * (ring.h1 - ring.h0);
      const r = ring.rad0 + rng() * (ring.rad1 - ring.rad0);
      const cx = Math.cos(ang) * radius;
      const cz = Math.sin(ang) * radius;
      const tx = -Math.sin(ang);
      const tz = Math.cos(ang);
      // main summit
      const main = makePeakGeometry(r, h, 9, rng() * Math.PI * 2, ring.base, ring.mid, ring.snow);
      main.translate(cx, -55, cz);
      farParts.push(main);
      // jagged shoulder peaks flanking the main summit
      for (const s of [-1, 1]) {
        const off = s * r * (0.5 + rng() * 0.3);
        const sh = h * (0.52 + rng() * 0.26);
        const sr = r * (0.6 + rng() * 0.22);
        const shoulder = makePeakGeometry(sr, sh, 8, rng() * Math.PI * 2, ring.base, ring.mid, ring.snow);
        shoulder.translate(cx + tx * off + (rng() - 0.5) * r * 0.25, -55, cz + tz * off + (rng() - 0.5) * r * 0.25);
        farParts.push(shoulder);
      }
    }
  }
  const farGeo = mergeGeometries(farParts, false);
  farParts.forEach((g) => g.dispose());
  const farRange = new THREE.Mesh(
    farGeo,
    new THREE.MeshLambertMaterial({ vertexColors: true })
  );
  farRange.frustumCulled = false;
  scene.add(farRange);

  // Hero range: tall hazy alpine peaks behind the resort's northern summit,
  // framing the trail-map panorama the way real ski areas sit in a valley.
  // Smooth-shaded and softly tinted so they read as distant massifs.
  {
    const heroParts = [];
    const heroSpecs = [
      { x: -1750, z: -2180, h: 480, r: 680, segs: 14 },
      { x: -1320, z: -2460, h: 590, r: 760, segs: 15 },
      { x: -900, z: -2100, h: 430, r: 600, segs: 13 },
      { x: -560, z: -2520, h: 650, r: 820, segs: 16 },
      { x: -150, z: -2150, h: 450, r: 620, segs: 13 },
      { x: 240, z: -2580, h: 690, r: 860, segs: 16 },
      { x: 640, z: -2180, h: 470, r: 640, segs: 14 },
      { x: 1040, z: -2540, h: 620, r: 800, segs: 15 },
      { x: 1430, z: -2200, h: 455, r: 620, segs: 13 },
      { x: 1800, z: -2460, h: 560, r: 740, segs: 14 },
    ];
    const heroBase = '#8098b6';
    const heroMid = '#a8bdd4';
    const heroSnow = '#f3f8fe';
    for (const spec of heroSpecs) {
      const main = makePeakGeometry(spec.r, spec.h, spec.segs, rng() * Math.PI * 2, heroBase, heroMid, heroSnow);
      main.translate(spec.x, -60, spec.z);
      heroParts.push(main);
      for (const s of [-1, 1]) {
        const off = s * spec.r * (0.52 + rng() * 0.2);
        const sh = spec.h * (0.52 + rng() * 0.2);
        const sr = spec.r * (0.58 + rng() * 0.18);
        const shoulder = makePeakGeometry(sr, sh, 11, rng() * Math.PI * 2, heroBase, heroMid, heroSnow);
        shoulder.translate(spec.x + off, -60, spec.z + (rng() - 0.5) * spec.r * 0.35);
        heroParts.push(shoulder);
      }
    }
    const heroGeo = mergeGeometries(heroParts, false);
    heroParts.forEach((g) => g.dispose());
    const heroRange = new THREE.Mesh(
      heroGeo,
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    heroRange.frustumCulled = false;
    scene.add(heroRange);
  }

  // Huge snow floor so the map edges never show sky/void from high cameras
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4400, 56),
    new THREE.MeshLambertMaterial({ color: 0xe2ebf6 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.2;
  floor.receiveShadow = false;
  scene.add(floor);

  // ---------- Expansion boundary fences ----------
  const boundaryGroup = new THREE.Group();
  scene.add(boundaryGroup);
  function makeBoundaryFence(ax, az, bx, bz, label) {
    const g = new THREE.Group();
    const parts = [];
    const len = Math.hypot(bx - ax, bz - az);
    const n = Math.max(2, Math.round(len / 12));
    const ropePos = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = ax + (bx - ax) * t;
      const z = az + (bz - az) * t;
      const y = heightAt(x, z);
      parts.push({ geo: new THREE.CylinderGeometry(0.09, 0.11, 2.0, 5).translate(x, y + 1.0, z), color: '#5b616b' });
      parts.push({ geo: new THREE.BoxGeometry(0.26, 0.22, 0.26).translate(x, y + 2.05, z), color: '#c97a52' });
      if (i < n) {
        const nx = ax + (bx - ax) * ((i + 1) / n);
        const nz = az + (bz - az) * ((i + 1) / n);
        const ny = heightAt(nx, nz);
        ropePos.push(x, y + 1.75, z, nx, ny + 1.75, nz);
        ropePos.push(x, y + 1.05, z, nx, ny + 1.05, nz);
      }
    }
    const mesh = new THREE.Mesh(
      mergeParts(parts),
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    mesh.castShadow = true;
    g.add(mesh);
    const ropeGeo = new THREE.BufferGeometry();
    ropeGeo.setAttribute('position', new THREE.Float32BufferAttribute(ropePos, 3));
    g.add(new THREE.LineSegments(ropeGeo, new THREE.LineBasicMaterial({ color: 0x6d7885, transparent: true, opacity: 0.42 })));
    const mx = (ax + bx) / 2;
    const mz = (az + bz) / 2;
    const tex = makeTextTexture(label, { width: 760, height: 96, bg: '#3f4d5c', fg: '#f3f8ff', accent: '#e8783c', font: 'bold 44px Georgia' });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 1.7), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
    sign.position.set(mx, heightAt(mx, mz) + 3.4, mz);
    sign.rotation.y = Math.atan2(bx - ax, bz - az) + Math.PI / 2;
    g.add(sign);
    boundaryGroup.add(g);
    return g;
  }
  const upperFence = makeBoundaryFence(-WORLD.startMaxX, WORLD.startMinZ, WORLD.startMaxX, WORLD.startMinZ, 'UPPER MOUNTAIN — RESEARCH TO OPEN');
  const ridgeLeft = makeBoundaryFence(-WORLD.startMaxX, WORLD.startMinZ, -WORLD.startMaxX, 98, 'ALPINE RIDGE — RESEARCH TO OPEN');
  const ridgeRight = makeBoundaryFence(WORLD.startMaxX, WORLD.startMinZ, WORLD.startMaxX, 98, 'ALPINE RIDGE — RESEARCH TO OPEN');
  function setExpansion(upper, ridge) {
    upperFence.visible = !upper;
    ridgeLeft.visible = !ridge;
    ridgeRight.visible = !ridge;
  }

  // ---------- Trees ----------
  const treeGeos = [
    // 0: tall alpine spruce
    makeConiferGeometry({
      tiers: 5, baseRadius: 2.35, topRadius: 0.55, height: 10.2, trunkH: 2.4, snowAmount: 0.72,
      colors: ['#24483a', '#2b5442', '#33614c', '#3b6d56', '#44785f'],
    }),
    // 1: fuller snow-laden fir
    makeConiferGeometry({
      tiers: 4, baseRadius: 2.75, topRadius: 0.75, height: 9.0, trunkH: 1.8, snowAmount: 0.92,
      colors: ['#214436', '#284f3e', '#305a47', '#386651'],
    }),
    // 2: young pine
    makeConiferGeometry({
      tiers: 4, baseRadius: 1.35, topRadius: 0.36, height: 5.6, trunkH: 1.1, snowAmount: 0.68,
      colors: ['#2f5d49', '#386a53', '#42765d', '#4c8268'],
    }),
    // 3: pale aspen / birch
    makeBareTreeGeometry(true),
    // 4: dark bare mountain tree
    makeBareTreeGeometry(false),
    // 5: snowy shrub
    makeShrubGeometry(),
  ];
  const treeMat = new THREE.MeshLambertMaterial({
    vertexColors: true,
    flatShading: false,
  });
  const treeCountTargets = [0.36, 0.24, 0.1, 0.16, 0.08, 0.06];
  const TREE_TOTAL = 4600;
  const trees = [];
  const occupied = new Map();
  const cellSize = 3.2;
  const treeKey = (x, z) => `${Math.floor(x / cellSize)},${Math.floor(z / cellSize)}`;

  const densityAt = (x, z) =>
    0.5 +
    0.3 * Math.sin(x * 0.017 + 1.2) * Math.cos(z * 0.015 - 0.7) +
    0.18 * Math.sin((x + z) * 0.032 + 0.5) +
    0.1 * Math.cos(x * 0.051 - z * 0.043);

  let attempts = 0;
  while (trees.length < TREE_TOTAL && attempts < 380000) {
    attempts++;
    const x = WORLD.minX + 14 + rng() * (WORLD.maxX - WORLD.minX - 28);
    const z = WORLD.minZ + 14 + rng() * (WORLD.maxZ - WORLD.minZ - 34);
    // Keep village, plaza and the access road open
    if (z > 88 && Math.abs(x) < 205) continue;
    if (z > 184) continue;
    const slope = slopeDegreesAt(x, z);
    if (slope > 45) continue;
    const elev = heightAt(x, z);
    // Real mountains have a tree line: dense forest lower down, open snow
    // bowls and only a few hardy krummholz pines near the summit.
    const elevFade = 1 - smoothstep(175, 292, elev) * 0.94;
    // Clump trees into groves and glades instead of an even carpet.
    const clump = smoothstep(0.3, 0.62, densityAt(x, z));
    if (rng() > (0.045 + clump * 0.955) * elevFade) continue;
    const key = treeKey(x, z);
    let tooClose = false;
    for (let dx = -1; dx <= 1 && !tooClose; dx++) {
      for (let dz = -1; dz <= 1 && !tooClose; dz++) {
        const list = occupied.get(`${Math.floor(x / cellSize) + dx},${Math.floor(z / cellSize) + dz}`);
        if (!list) continue;
        for (const t of list) {
          if (dist2D(x, z, t.x, t.z) < (t.variant === 5 ? 1.4 : 2.05)) {
            tooClose = true;
            break;
          }
        }
      }
    }
    if (tooClose) continue;
    const r = rng();
    let variant = 0;
    let acc = 0;
    for (let i = 0; i < treeCountTargets.length; i++) {
      acc += treeCountTargets[i];
      if (r <= acc) {
        variant = i;
        break;
      }
    }
    if (variant === 5 && rng() > 0.55) variant = 2; // shrubs are rarer accents
    if (elev > 276) variant = rng() < 0.6 ? 5 : 2; // only krummholz near the tree line
    if (!occupied.has(key)) occupied.set(key, []);
    const scaleRanges = [
      [0.84, 1.68],
      [0.78, 1.5],
      [0.78, 1.42],
      [0.9, 1.6],
      [0.85, 1.42],
      [0.72, 1.42],
    ];
    const sr = scaleRanges[variant];
    let scale = sr[0] + rng() * (sr[1] - sr[0]);
    if (elev > 276) scale *= 0.68;
    occupied.get(key).push({ x, z, variant });
    trees.push({ x, z, y: elev - 0.14, scale, rot: rng() * Math.PI * 2, variant, active: true });
  }
  // Decorative pines framing the village edge and road
  for (const [tx, tz, ts, tv] of [
    [-78, 101, 1.15, 0], [78, 96, 1.05, 1], [-36, 148, 1.1, 0], [38, 149, 1.0, 1],
    [15, 153, 0.95, 2], [-15, 103, 0.95, 1], [52, 141, 1.05, 0], [-64, 158, 1.1, 0],
    [68, 162, 1.05, 1], [-118, 148, 1.15, 0], [124, 152, 1.1, 1], [-166, 132, 1.2, 0],
    [172, 138, 1.15, 1], [-54, 92, 1.0, 3], [58, 94, 0.95, 3], [-140, 112, 1.05, 4], [146, 108, 1.0, 4],
    [-210, 142, 1.1, 0], [214, 128, 1.1, 1], [-224, 168, 1.05, 0], [230, 160, 1.0, 1],
  ]) {
    trees.push({ x: tx, z: tz, y: heightAt(tx, tz) - 0.14, scale: ts, rot: rng() * Math.PI * 2, variant: tv, active: true });
  }

  const castShadowVariants = [true, true, false, true, false, false];
  const treeMeshes = treeGeos.map((geo, vi) => {
    const capacity = trees.filter((t) => t.variant === vi).length + 40;
    const mesh = new THREE.InstancedMesh(geo, treeMat, capacity);
    mesh.castShadow = castShadowVariants[vi];
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    return mesh;
  });
  const dummy = new THREE.Object3D();
  const tintColor = new THREE.Color();
  function rebuildTrees() {
    const counts = new Array(treeMeshes.length).fill(0);
    for (const t of trees) {
      if (!t.active) continue;
      const mesh = treeMeshes[t.variant];
      if (!mesh) continue;
      const i = counts[t.variant]++;
      const hash = ((t.x * 13.7 + t.z * 7.3) % 1 + 1) % 1;
      const widthVar = 0.88 + hash * 0.26;
      const depthVar = 0.88 + (((t.x * 5.3 - t.z * 9.1) % 1 + 1) % 1) * 0.26;
      dummy.position.set(t.x, t.y, t.z);
      dummy.rotation.set(0, t.rot, 0);
      dummy.scale.set(t.scale * widthVar, t.scale, t.scale * depthVar);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      const v = 0.86 + hash * 0.14;
      tintColor.setRGB(v, Math.min(1, v + 0.03), v * 0.98);
      mesh.setColorAt(i, tintColor);
    }
    for (let i = 0; i < treeMeshes.length; i++) {
      treeMeshes[i].count = counts[i];
      treeMeshes[i].instanceMatrix.needsUpdate = true;
      if (treeMeshes[i].instanceColor) treeMeshes[i].instanceColor.needsUpdate = true;
    }
  }
  rebuildTrees();

  // ---------- Rocks ----------
  const rockGeo = makeRockGeometry();
  const rockMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const rocks = [];
  let rockAttempts = 0;
  while (rocks.length < 320 && rockAttempts < 18000) {
    rockAttempts++;
    const x = WORLD.minX + 20 + rng() * (WORLD.maxX - WORLD.minX - 40);
    const z = WORLD.minZ + 20 + rng() * (WORLD.maxZ - WORLD.minZ - 40);
    if (z > 92 && Math.abs(x) < 215) continue;
    if (z > 184) continue;
    const slope = slopeDegreesAt(x, z);
    if (slope < 14 || slope > 50) continue;
    let scale = 0.55 + rng() * 1.75;
    // Bigger granite outcrops on the steep upper faces.
    if (slope > 26 && rng() < 0.42) scale *= 1.45;
    rocks.push({ x, z, y: heightAt(x, z) - scale * 0.35, scale, ry: rng() * Math.PI * 2, active: true });
  }
  const rockMesh = new THREE.InstancedMesh(rockGeo, rockMat, rocks.length);
  rockMesh.castShadow = false;
  rockMesh.receiveShadow = false;
  rockMesh.frustumCulled = false;
  scene.add(rockMesh);
  function rebuildRocks() {
    let n = 0;
    for (const r of rocks) {
      if (!r.active) continue;
      dummy.position.set(r.x, r.y, r.z);
      dummy.rotation.set(0, r.ry, 0);
      dummy.scale.set(r.scale, r.scale * 0.85, r.scale);
      dummy.updateMatrix();
      rockMesh.setMatrixAt(n++, dummy.matrix);
    }
    rockMesh.count = n;
    rockMesh.instanceMatrix.needsUpdate = true;
  }
  rebuildRocks();

  // ---------- Base village ----------
  function groundPatch(cx, cz, rx, rz, color, rings = 6, segs = 40, yOffset = 0.07) {
    const pos = [];
    const idx = [];
    for (let r = 0; r <= rings; r++) {
      const rr = r / rings;
      for (let s = 0; s < segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx * rr;
        const z = cz + Math.sin(a) * rz * rr;
        pos.push(x, heightAt(x, z) + yOffset, z);
      }
    }
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segs; s++) {
        const a = r * segs + s;
        const b = r * segs + ((s + 1) % segs);
        const c = (r + 1) * segs + s;
        const d = (r + 1) * segs + ((s + 1) % segs);
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({
      color,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }
  // snow-packed plaza + frozen pond
  groundPatch(0, 140, 150, 44, 0xdce6f0, 10, 64, 0.08);
  groundPatch(-46, 126, 13, 8, 0xb9deee, 4, 32, 0.12);

  // ---------- Access road along the base ----------
  {
    const roadZ = 199;
    const halfW = 5.2;
    const roadPos = [];
    const roadIdx = [];
    const snowPos = [];
    const snowIdx = [];
    const segs = 80;
    const x0 = -360;
    const x1 = 360;
    for (let i = 0; i <= segs; i++) {
      const x = x0 + (x1 - x0) * (i / segs);
      const zl = roadZ - halfW;
      const zr = roadZ + halfW;
      roadPos.push(x, heightAt(x, zl) + 0.1, zl, x, heightAt(x, zr) + 0.1, zr);
      // snow banks on both sides
      const bl = roadZ - halfW - 1.8;
      const br = roadZ + halfW + 1.8;
      snowPos.push(x, heightAt(x, bl) + 0.18, bl, x, heightAt(x, zl) + 0.2, zl);
      snowPos.push(x, heightAt(x, zr) + 0.2, zr, x, heightAt(x, br) + 0.18, br);
      if (i < segs) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        roadIdx.push(a, c, b, b, c, d);
        snowIdx.push(a, c, b, b, c, d);
      }
    }
    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadPos, 3));
    roadGeo.setIndex(roadIdx);
    roadGeo.computeVertexNormals();
    const road = new THREE.Mesh(roadGeo, new THREE.MeshLambertMaterial({ color: 0x3d444e }));
    road.receiveShadow = true;
    scene.add(road);

    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.Float32BufferAttribute(snowPos, 3));
    snowGeo.setIndex(snowIdx);
    snowGeo.computeVertexNormals();
    const banks = new THREE.Mesh(snowGeo, new THREE.MeshLambertMaterial({ color: 0xf3f8fd }));
    banks.receiveShadow = true;
    scene.add(banks);

    // Center dashes + crosswalk + sidewalk
    const roadParts = [];
    for (let x = x0 + 6; x < x1; x += 9) {
      const y = heightAt(x, roadZ) + 0.14;
      roadParts.push({ geo: new THREE.BoxGeometry(3.4, 0.03, 0.18).translate(x, y, roadZ), color: '#ead9a8' });
    }
    // sidewalk on the village side
    for (let i = 0; i < segs; i++) {
      const xa = x0 + (x1 - x0) * (i / segs);
      const xb = x0 + (x1 - x0) * ((i + 1) / segs);
      const xm = (xa + xb) / 2;
      const y = heightAt(xm, 193.2) + 0.12;
      roadParts.push({ geo: new THREE.BoxGeometry(xb - xa + 0.02, 0.08, 3.0).translate(xm, y, 193.2), color: '#b9c4d0' });
    }
    // crosswalk bars
    for (let k = -2; k <= 2; k++) {
      const y = heightAt(k * 1.3, roadZ) + 0.145;
      roadParts.push({ geo: new THREE.BoxGeometry(0.62, 0.03, halfW * 1.75).translate(k * 1.3, y, roadZ), color: '#e9eef5' });
    }
    const roadDetails = new THREE.Mesh(
      mergeParts(roadParts),
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    roadDetails.receiveShadow = true;
    scene.add(roadDetails);

    // Vehicles parked along the road
    const bus = makeCarMesh(11.5, 2.75, 3.0, '#c94b3a', { wheelR: 0.5 });
    bus.position.set(96, heightAt(96, roadZ + 1.8) + 0.1, roadZ + 1.8);
    bus.rotation.y = Math.PI * 0.02;
    scene.add(bus);
    const busStripe = new THREE.Mesh(new THREE.BoxGeometry(11.52, 0.55, 2.77), new THREE.MeshLambertMaterial({ color: 0xf0e2c4 }));
    busStripe.position.set(96, heightAt(96, roadZ + 1.8) + 0.1 + 1.55, roadZ + 1.8);
    scene.add(busStripe);

    const carDefs = [
      [-164, roadZ - 2.3, '#3f6f8f', 4.3],
      [-108, roadZ + 2.2, '#b8483b', 4.2],
      [-36, roadZ - 2.3, '#e2ddd2', 4.4],
      [38, roadZ + 2.2, '#2f3d4f', 4.2],
      [152, roadZ - 2.3, '#5a9e6f', 4.3],
      [214, roadZ + 2.2, '#d9a25f', 4.1],
    ];
    for (const [cx, cz, col, len] of carDefs) {
      const car = makeCarMesh(len, 1.85, 1.55, col);
      car.position.set(cx, heightAt(cx, cz) + 0.1, cz);
      car.rotation.y = cz > roadZ ? 0 : Math.PI;
      scene.add(car);
    }

    // Grooming snowcat parked beside the road
    const snowcat = makeSnowcatMesh();
    snowcat.position.set(64, heightAt(64, 195.6) + 0.08, 195.6);
    snowcat.rotation.y = 0.06;
    scene.add(snowcat);
  }

  // ---------- Street lights along the road ----------
  const lampGlowPositions = [];
  {
    const lampParts = [];
    for (let x = -300; x <= 300; x += 50) {
      const z = 191.2;
      const gy = heightAt(x, z);
      lampParts.push({ geo: new THREE.CylinderGeometry(0.09, 0.14, 4.4, 6).translate(x, gy + 2.2, z), color: '#3a4048' });
      lampParts.push({ geo: new THREE.BoxGeometry(0.9, 0.09, 0.09).translate(x + 0.4, gy + 4.35, z), color: '#3a4048' });
      lampParts.push({ geo: new THREE.BoxGeometry(0.5, 0.42, 0.5).translate(x + 0.78, gy + 4.12, z), color: '#ffe1a0' });
      lampGlowPositions.push(x + 0.78, gy + 4.1, z);
    }
    const streetLamps = new THREE.Mesh(
      mergeParts(lampParts),
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    streetLamps.castShadow = true;
    scene.add(streetLamps);
  }

  // ---------- Village fences ----------
  {
    const fenceParts = [];
    const addFence = (ax, az, bx, bz) => {
      const len = Math.hypot(bx - ax, bz - az);
      const n = Math.max(1, Math.round(len / 2.6));
      const yaw = Math.atan2(bx - ax, bz - az);
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const x = ax + (bx - ax) * t;
        const z = az + (bz - az) * t;
        const y = heightAt(x, z);
        fenceParts.push({ geo: new THREE.BoxGeometry(0.18, 1.25, 0.18).translate(x, y + 0.62, z), color: '#6b4c36' });
      }
      const mx = (ax + bx) / 2;
      const mz = (az + bz) / 2;
      const my = heightAt(mx, mz);
      for (const ry of [0.52, 0.98]) {
        const rail = new THREE.BoxGeometry(0.1, 0.13, len);
        rail.rotateY(yaw);
        rail.translate(mx, my + ry, mz);
        fenceParts.push({ geo: rail, color: '#7a583e' });
      }
      const snowRail = new THREE.BoxGeometry(0.12, 0.06, len);
      snowRail.rotateY(yaw);
      snowRail.translate(mx, my + 1.08, mz);
      fenceParts.push({ geo: snowRail, color: '#f6faff' });
    };
    addFence(-68, 118, -68, 132);
    addFence(-68, 132, -60, 132);
    addFence(-68, 118, -60, 118);
    addFence(58, 121, 68, 121);
    addFence(68, 121, 68, 134);
    addFence(-24, 188, 24, 188);
    const fences = new THREE.Mesh(
      mergeParts(fenceParts),
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    fences.castShadow = true;
    scene.add(fences);
  }

  // ---------- Background alpine chalets along the far side of the access road ----------
  {
    const wallParts = [];
    const winGeos = [];
    const addChalet = (cx, cz, rot, w, d, h, wallColor) => {
      const m = new THREE.Matrix4().makeTranslation(cx, heightAt(cx, cz), cz).multiply(new THREE.Matrix4().makeRotationY(rot));
      const addWall = (geo, color) => {
        geo.applyMatrix4(m);
        wallParts.push({ geo, color });
      };
      addWall(new THREE.BoxGeometry(w + 0.5, 1.3, d + 0.5).translate(0, 0.65, 0), '#8d8579');
      addWall(new THREE.BoxGeometry(w, h, d).translate(0, 1.3 + h / 2, 0), wallColor);
      addWall(makeGableRoofGeometry(w + 1.7, 2.3, d + 1.7).translate(0, 1.3 + h, 0), '#f4f8fd');
      addWall(new THREE.BoxGeometry(0.8, 2.4, 0.8).translate(w * 0.28, 1.3 + h + 1.7, -d * 0.18), '#7b746a');
      addWall(new THREE.BoxGeometry(1.0, 0.22, 1.0).translate(w * 0.28, 1.3 + h + 2.95, -d * 0.18), '#ffffff');
      addWall(new THREE.BoxGeometry(w + 0.2, 0.22, d + 0.2).translate(0, 1.3 + h * 0.62, 0), '#5a3e2c');
      const wy = 1.3 + h * 0.48;
      const count = Math.max(2, Math.round(w / 3.2));
      for (let i = 0; i < count; i++) {
        const wx = -w * 0.34 + (i / Math.max(1, count - 1)) * w * 0.68;
        for (const wz of [d / 2 + 0.05, -d / 2 - 0.05]) {
          const g = new THREE.BoxGeometry(1.05, 1.15, 0.12).translate(wx, wy, wz);
          g.applyMatrix4(m);
          winGeos.push(g);
        }
      }
    };
    addChalet(-330, 228, 0.25, 10, 8, 5.4, '#7a563c');
    addChalet(-262, 240, 0.1, 8.5, 7, 4.6, '#8a6444');
    addChalet(-195, 231, -0.15, 9, 7.5, 5.0, '#6f4e38');
    addChalet(-115, 243, 0.05, 8, 6.5, 4.4, '#82603f');
    addChalet(-32, 233, -0.1, 9.5, 7.5, 5.2, '#75533b');
    addChalet(52, 241, 0.12, 8.5, 7, 4.6, '#88603f');
    addChalet(132, 232, -0.18, 9.5, 7.5, 5.0, '#7a563c');
    addChalet(212, 243, 0.08, 8.5, 7, 4.5, '#8a6444');
    addChalet(288, 232, -0.22, 10, 8, 5.6, '#6f4e38');
    addChalet(356, 245, 0.15, 8.5, 7, 4.6, '#82603f');
    const walls = new THREE.Mesh(
      mergeParts(wallParts),
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    walls.castShadow = true;
    walls.receiveShadow = true;
    scene.add(walls);
    const windows = new THREE.Mesh(
      mergeGeometries(winGeos, false),
      new THREE.MeshBasicMaterial({ color: 0xffd489 })
    );
    scene.add(windows);
  }

  // ---------- Trail map board (live canvas drawn from the actual resort) ----------
  const trailMapCanvas = document.createElement('canvas');
  trailMapCanvas.width = 640;
  trailMapCanvas.height = 440;
  const trailMapTex = new THREE.CanvasTexture(trailMapCanvas);
  trailMapTex.colorSpace = THREE.SRGBColorSpace;
  trailMapTex.anisotropy = 8;
  const trailBoardPos = { x: 32, z: 186.4 };
  {
    const board = new THREE.Group();
    board.position.set(trailBoardPos.x, heightAt(trailBoardPos.x, trailBoardPos.z), trailBoardPos.z);
    const bw = 7.6;
    const bh = 5.2;
    const bottom = 1.35;
    const frameParts = [];
    for (const px of [-bw / 2 + 0.35, bw / 2 - 0.35]) {
      frameParts.push({
        geo: new THREE.BoxGeometry(0.32, bottom + bh, 0.32).translate(px, (bottom + bh) / 2, 0),
        color: '#6b4c36',
      });
      frameParts.push({ geo: new THREE.BoxGeometry(0.48, 0.22, 0.48).translate(px, bottom + bh + 0.1, 0), color: '#f8fbff' });
    }
    frameParts.push({ geo: new THREE.BoxGeometry(bw, 0.26, 0.26).translate(0, bottom, 0), color: '#7a583e' });
    frameParts.push({ geo: new THREE.BoxGeometry(bw, 0.26, 0.26).translate(0, bottom + bh, 0), color: '#7a583e' });
    frameParts.push({ geo: new THREE.BoxGeometry(0.26, bh, 0.26).translate(-bw / 2 + 0.13, bottom + bh / 2, 0), color: '#7a583e' });
    frameParts.push({ geo: new THREE.BoxGeometry(0.26, bh, 0.26).translate(bw / 2 - 0.13, bottom + bh / 2, 0), color: '#7a583e' });
    frameParts.push({
      geo: makeGableRoofGeometry(bw + 0.6, 0.55, 1.0).translate(0, bottom + bh + 0.32, 0),
      color: '#f8fbff',
    });
    const frameMesh = new THREE.Mesh(
      mergeParts(frameParts),
      new THREE.MeshLambertMaterial({ vertexColors: true })
    );
    frameMesh.castShadow = true;
    board.add(frameMesh);
    const mapPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(bw - 0.56, bh - 0.5),
      new THREE.MeshBasicMaterial({ map: trailMapTex })
    );
    mapPlane.position.set(0, bottom + bh / 2, 0.155);
    board.add(mapPlane);
    // Small lanterns on the posts so the map glows at dusk (merged into 1 mesh)
    const lanternParts = [];
    for (const px of [-bw / 2 + 0.35, bw / 2 - 0.35]) {
      lanternParts.push({
        geo: new THREE.BoxGeometry(0.26, 0.3, 0.26).translate(px, bottom + bh + 0.52, 0.42),
        color: '#ffe2a0',
      });
    }
    board.add(new THREE.Mesh(mergeParts(lanternParts), new THREE.MeshBasicMaterial({ vertexColors: true })));
    scene.add(board);
  }

  // Static topographic base layer for the trail map (drawn once, then reused)
  let trailTerrainCanvas = null;
  function getTrailTerrainCanvas() {
    if (trailTerrainCanvas) return trailTerrainCanvas;
    const tw = 300;
    const th = 171;
    const c = document.createElement('canvas');
    c.width = tw;
    c.height = th;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(tw, th);
    const data = img.data;
    const x0 = WORLD.minX;
    const x1 = WORLD.maxX;
    const z0 = WORLD.minZ;
    const z1 = 220;
    const heights = new Float32Array(tw * th);
    for (let py = 0; py < th; py++) {
      const z = z0 + (py / (th - 1)) * (z1 - z0);
      for (let px = 0; px < tw; px++) {
        const x = x0 + (px / (tw - 1)) * (x1 - x0);
        heights[py * tw + px] = heightAt(x, z);
      }
    }
    for (let py = 0; py < th; py++) {
      for (let px = 0; px < tw; px++) {
        const i = py * tw + px;
        const h = heights[i];
        const hL = heights[py * tw + Math.max(0, px - 1)];
        const hR = heights[py * tw + Math.min(tw - 1, px + 1)];
        const hU = heights[Math.max(0, py - 1) * tw + px];
        const hD = heights[Math.min(th - 1, py + 1) * tw + px];
        const dx = (hR - hL) * 0.5;
        const dz = (hD - hU) * 0.5;
        const slope = Math.hypot(dx, dz) * 2.6;
        // Shaded relief lit from the upper-left like a real piste map
        const light = clamp(0.5 + (-dx * 0.95 - dz * 0.55) * 1.5, 0, 1);
        const shade = 0.86 + light * 0.26;
        const e = smoothstep(0, 355, h);
        // Cool blue valley rising to bright white summit snow
        let r = (188 + e * 67) * shade;
        let g = (213 + e * 42) * shade;
        let b = (237 + e * 18) * shade;
        // Soft green-blue forest tint on the lower slopes
        const forest = (1 - smoothstep(105, 185, h)) * 0.34;
        if (forest > 0.01) {
          r = r * (1 - forest) + 176 * forest;
          g = g * (1 - forest) + 205 * forest;
          b = b * (1 - forest) + 194 * forest;
        }
        // Exposed rock faces
        const rock = smoothstep(0.5, 1.45, slope) * 0.62;
        if (rock > 0.01) {
          const rk = 128 + light * 42;
          r = r * (1 - rock) + rk * rock;
          g = g * (1 - rock) + (rk + 10) * rock;
          b = b * (1 - rock) + (rk + 24) * rock;
        }
        // Crisp contour lines every 25 m
        const c0 = Math.floor(h / 25);
        if (c0 !== Math.floor(hL / 25) || c0 !== Math.floor(hU / 25)) {
          r *= 0.84;
          g *= 0.87;
          b *= 0.92;
        }
        const o = i * 4;
        data[o] = clamp(r, 0, 255);
        data[o + 1] = clamp(g, 0, 255);
        data[o + 2] = clamp(b, 0, 255);
        data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    trailTerrainCanvas = c;
    return c;
  }

  function updateTrailMap(runs = [], lifts = []) {
    const ctx = trailMapCanvas.getContext('2d');
    const W = trailMapCanvas.width;
    const H = trailMapCanvas.height;
    ctx.clearRect(0, 0, W, H);
    // Warm paper
    ctx.fillStyle = '#f7f1e2';
    ctx.fillRect(0, 0, W, H);
    // Header banner
    ctx.fillStyle = '#2f5a4a';
    ctx.beginPath();
    ctx.roundRect(14, 10, W - 28, 46, 11);
    ctx.fill();
    ctx.fillStyle = '#fff8ea';
    ctx.font = 'bold 26px Georgia';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('POWDER PEAK', 30, 34);
    ctx.font = 'bold 13px Georgia';
    ctx.fillStyle = '#e6c690';
    ctx.textAlign = 'right';
    ctx.fillText('TRAIL MAP', W - 30, 35);

    // Map panel
    const mx = 20;
    const my = 66;
    const mw = W - 40;
    const mh = 342;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 10);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(getTrailTerrainCanvas(), mx, my, mw, mh);
    const pad = 8;
    const mapX = (x) => mx + pad + ((x - WORLD.minX) / (WORLD.maxX - WORLD.minX)) * (mw - pad * 2);
    const mapY = (z) => my + pad + ((z - WORLD.minZ) / (220 - WORLD.minZ)) * (mh - pad * 2);
    const diffColors = { green: '#2e8b57', blue: '#2f6fb5', red: '#c9472f', black: '#24262b' };

    // Lifts
    for (const lift of lifts) {
      if (!lift || !lift.base || !lift.top) continue;
      const ax = mapX(lift.base.x);
      const ay = mapY(lift.base.z);
      const bx = mapX(lift.top.x);
      const by = mapY(lift.top.z);
      const lc = lift.type === 'gondola' ? '#2f5f7f' : lift.type === 'express' ? '#d9652c' : lift.type === 'chair' ? '#6d4c36' : '#7d6a58';
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.strokeStyle = lc;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      // Tower ticks
      const len = Math.hypot(bx - ax, by - ay);
      const nx = -(by - ay) / (len || 1);
      const ny = (bx - ax) / (len || 1);
      const ticks = Math.max(2, Math.round(len / 18));
      ctx.strokeStyle = lc;
      ctx.lineWidth = 1.6;
      for (let k = 1; k < ticks; k++) {
        const t = k / ticks;
        const tx = ax + (bx - ax) * t;
        const ty = ay + (by - ay) * t;
        ctx.beginPath();
        ctx.moveTo(tx - nx * 3.2, ty - ny * 3.2);
        ctx.lineTo(tx + nx * 3.2, ty + ny * 3.2);
        ctx.stroke();
      }
      for (const [cx2, cy2] of [[ax, ay], [bx, by]]) {
        ctx.beginPath();
        ctx.arc(cx2, cy2, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#fff8ea';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = lc;
        ctx.stroke();
      }
    }

    // Runs
    const showLabels = runs.length <= 14;
    for (const run of runs) {
      if (!run || !run.points || run.points.length < 2) continue;
      const col = diffColors[run.difficulty] || diffColors.green;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      run.points.forEach((p, i) => {
        const px = mapX(p.x);
        const py = mapY(p.z);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.94)';
      ctx.lineWidth = 7.6;
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.lineWidth = 3.6;
      ctx.stroke();
      if (showLabels) {
        const mid = run.points[Math.floor(run.points.length / 2)];
        const lx = mapX(mid.x);
        const ly = mapY(mid.z);
        ctx.font = 'bold 10px Georgia';
        ctx.textAlign = 'center';
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.strokeText(run.name, lx, ly - 6);
        ctx.fillStyle = '#3a3128';
        ctx.fillText(run.name, lx, ly - 6);
      }
    }

    // "You are here" marker at the board
    {
      const px = mapX(trailBoardPos.x);
      const py = mapY(trailBoardPos.z);
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e8783c';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#fff8ea';
      ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#b9a88c';
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 10);
    ctx.stroke();

    if (runs.length === 0 && lifts.length === 0) {
      ctx.fillStyle = 'rgba(47,90,74,0.82)';
      ctx.font = 'italic bold 15px Georgia';
      ctx.textAlign = 'center';
      ctx.fillText('Draw a run to chart your mountain', mx + mw / 2, my + mh - 18);
    }

    // Legend
    const legendY = H - 16;
    ctx.font = 'bold 11px Georgia';
    ctx.textAlign = 'left';
    let lx = 26;
    for (const [key, label] of [['green', 'Green'], ['blue', 'Blue'], ['red', 'Red'], ['black', 'Black']]) {
      ctx.beginPath();
      ctx.arc(lx, legendY, 4.6, 0, Math.PI * 2);
      ctx.fillStyle = diffColors[key];
      ctx.fill();
      ctx.fillStyle = '#4a4034';
      ctx.fillText(label, lx + 9, legendY + 1);
      lx += 66;
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = '#5f5140';
    ctx.fillText('● Lift   ━ Run', W - 26, legendY + 1);
    trailMapTex.needsUpdate = true;
  }
  updateTrailMap([], []);

  // Campfire
  const fireX = -4;
  const fireZ = 119;
  const fireY = heightAt(fireX, fireZ);
  const fireGroup = new THREE.Group();
  fireGroup.position.set(fireX, fireY, fireZ);
  {
    const parts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const g = new THREE.DodecahedronGeometry(0.28, 0);
      g.rotateX(i);
      g.rotateY(i * 0.7);
      g.translate(Math.cos(a) * 0.9, 0.16, Math.sin(a) * 0.9);
      parts.push({ geo: g, color: '#7b8088' });
    }
    for (let i = 0; i < 3; i++) {
      const g = new THREE.CylinderGeometry(0.11, 0.13, 1.25, 6);
      g.rotateZ(Math.PI / 2);
      g.rotateY((i / 3) * Math.PI);
      g.translate(0, 0.22, 0);
      parts.push({ geo: g, color: '#5a3d2a' });
    }
    const fireBase = new THREE.Mesh(mergeParts(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
    fireBase.castShadow = true;
    fireGroup.add(fireBase);
  }
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8a3c, transparent: true, opacity: 0.92 });
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.05, 6), flameMat);
  flame.position.y = 0.85;
  fireGroup.add(flame);
  const flameInner = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.68, 6),
    new THREE.MeshBasicMaterial({ color: 0xffe08a })
  );
  flameInner.position.y = 0.68;
  fireGroup.add(flameInner);
  const fireLight = new THREE.PointLight(0xffa44d, 26, 30, 2);
  fireLight.position.set(0, 1.3, 0);
  fireGroup.add(fireLight);
  scene.add(fireGroup);

  // Benches around fire — merged into one static mesh
  {
    const benchGeos = [];
    const makeBench = (x, z, rot) => {
      const parts = [
        { geo: new THREE.BoxGeometry(1.9, 0.14, 0.55).translate(0, 0.55, 0), color: '#80593c' },
        { geo: new THREE.BoxGeometry(1.9, 0.5, 0.12).translate(0, 0.85, -0.25), color: '#80593c' },
        { geo: new THREE.BoxGeometry(0.14, 0.55, 0.5).translate(-0.75, 0.28, 0), color: '#80593c' },
        { geo: new THREE.BoxGeometry(0.14, 0.55, 0.5).translate(0.75, 0.28, 0), color: '#80593c' },
        { geo: new THREE.BoxGeometry(1.92, 0.07, 0.58).translate(0, 0.64, 0.02), color: '#f8fbff' },
      ];
      const g = mergeParts(parts);
      g.rotateY(rot);
      g.translate(x, heightAt(x, z), z);
      benchGeos.push(g);
    };
    makeBench(fireX + 3.1, fireZ + 1.4, -0.75);
    makeBench(fireX - 3.1, fireZ - 1.4, Math.PI - 0.75);
    makeBench(-40, 120, 0.4);
    makeBench(40, 143, Math.PI + 0.3);
    const benchGeo = mergeGeometries(benchGeos, false);
    benchGeos.forEach((g) => g.dispose());
    const benches = new THREE.Mesh(benchGeo, new THREE.MeshLambertMaterial({ vertexColors: true }));
    benches.castShadow = true;
    scene.add(benches);
  }

  // Plaza lamp posts + string lights
  const lampPositions = [
    [-48, 110], [0, 107], [48, 110],
    [-48, 146], [0, 136], [48, 146],
    [-24, 166], [24, 166],
  ];
  const lampTops = [];
  {
    const poleParts = [];
    const lanternParts = [];
    for (const [lx, lz] of lampPositions) {
      const gy = heightAt(lx, lz);
      poleParts.push({
        geo: new THREE.CylinderGeometry(0.09, 0.13, 3.3, 6).translate(lx, gy + 1.65, lz),
        color: '#3d3a38',
      });
      lanternParts.push({
        geo: new THREE.BoxGeometry(0.5, 0.58, 0.5).translate(lx, gy + 3.55, lz),
        color: '#ffdf9a',
      });
      const cap = new THREE.ConeGeometry(0.36, 0.3, 4);
      cap.rotateY(Math.PI / 4);
      cap.translate(lx, gy + 3.98, lz);
      poleParts.push({ geo: cap, color: '#3d3a38' });
      lampGlowPositions.push(lx, gy + 3.55, lz);
      lampTops.push(new THREE.Vector3(lx, gy + 3.68, lz));
    }
    const lampPoles = new THREE.Mesh(mergeParts(poleParts), new THREE.MeshLambertMaterial({ vertexColors: true }));
    lampPoles.castShadow = true;
    scene.add(lampPoles);
    const lanternMesh = new THREE.Mesh(mergeParts(lanternParts), new THREE.MeshBasicMaterial({ vertexColors: true }));
    scene.add(lanternMesh);
  }
  // One Points cloud renders every lamp halo in a single draw call.
  {
    const glowGeo = new THREE.BufferGeometry();
    glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(lampGlowPositions, 3));
    const glowPoints = new THREE.Points(
      glowGeo,
      new THREE.PointsMaterial({
        map: glowTex,
        color: 0xffd28a,
        size: 3.0,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    glowPoints.frustumCulled = false;
    scene.add(glowPoints);
  }
  // string lights spans
  const spans = [[0, 1], [1, 2], [3, 4], [4, 5], [3, 6], [5, 7]];
  const bulbPositions = [];
  const wirePos = [];
  for (const [ia, ib] of spans) {
    const a = lampTops[ia];
    const b = lampTops[ib];
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.y -= 1.35;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const pts = curve.getPoints(16);
    for (let i = 0; i < pts.length - 1; i++) {
      wirePos.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
    }
    for (let i = 1; i < 10; i++) {
      const p = curve.getPoint(i / 10);
      bulbPositions.push(p.x, p.y - 0.12, p.z);
    }
  }
  const wireGeo = new THREE.BufferGeometry();
  wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePos, 3));
  scene.add(new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x6b5540, transparent: true, opacity: 0.65 })));
  const bulbGeo = new THREE.SphereGeometry(0.14, 6, 5);
  const bulbMesh = new THREE.InstancedMesh(
    bulbGeo,
    new THREE.MeshBasicMaterial({ color: 0xffe3a4 }),
    bulbPositions.length / 3
  );
  for (let i = 0; i < bulbPositions.length / 3; i++) {
    dummy.position.set(bulbPositions[i * 3], bulbPositions[i * 3 + 1], bulbPositions[i * 3 + 2]);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    bulbMesh.setMatrixAt(i, dummy.matrix);
  }
  bulbMesh.frustumCulled = false;
  scene.add(bulbMesh);

  // Welcome sign — merged wooden structure + one sign face
  {
    const sx = 0;
    const sz = 145;
    const gy = heightAt(sx, sz);
    const parts = [];
    for (const px of [-2.9, 2.9]) {
      parts.push({ geo: new THREE.BoxGeometry(0.26, 3.4, 0.26).translate(px, 1.7, 0), color: '#6f4f37' });
    }
    parts.push({ geo: new THREE.BoxGeometry(5.6, 1.15, 0.16).translate(0, 2.85, 0), color: '#6b4a34' });
    parts.push({ geo: new THREE.BoxGeometry(5.9, 0.16, 0.5).translate(0, 3.48, 0), color: '#f8fbff' });
    const signMesh = new THREE.Mesh(mergeParts(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
    signMesh.castShadow = true;
    signMesh.position.set(sx, gy, sz);
    scene.add(signMesh);
    const tex = makeTextTexture('POWDER PEAK', {
      width: 640,
      height: 128,
      bg: '#6b4a34',
      fg: '#fff3dd',
      accent: '#f0b45a',
      font: 'bold 70px Georgia',
    });
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(5.25, 1.05),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
    face.position.set(sx, gy + 2.85, sz + 0.1);
    scene.add(face);
  }

  // Snowmen — one merged mesh each
  function makeSnowman(sx, sz) {
    const parts = [];
    parts.push({ geo: new THREE.SphereGeometry(0.62, 8, 6).translate(0, 0.58, 0), color: '#f8fbff' });
    parts.push({ geo: new THREE.SphereGeometry(0.45, 8, 6).translate(0, 1.3, 0), color: '#f8fbff' });
    parts.push({ geo: new THREE.SphereGeometry(0.32, 8, 6).translate(0, 1.88, 0), color: '#f8fbff' });
    for (const ex of [-0.11, 0.11]) {
      parts.push({ geo: new THREE.SphereGeometry(0.045, 5, 3).translate(ex, 1.96, 0.275), color: '#333946' });
    }
    const nose = new THREE.ConeGeometry(0.06, 0.32, 6);
    nose.rotateX(Math.PI / 2);
    nose.translate(0, 1.88, 0.42);
    parts.push({ geo: nose, color: '#ef8a3a' });
    for (const by of [1.18, 1.34, 1.5]) {
      parts.push({
        geo: new THREE.SphereGeometry(0.045, 5, 3).translate(0, by, 0.43 - Math.abs(by - 1.34) * 0.25),
        color: '#333946',
      });
    }
    const scarf = new THREE.TorusGeometry(0.27, 0.075, 5, 10);
    scarf.rotateX(Math.PI / 2);
    scarf.translate(0, 1.68, 0);
    parts.push({ geo: scarf, color: '#d9513f' });
    for (const sx2 of [-1, 1]) {
      const arm = new THREE.CylinderGeometry(0.035, 0.03, 0.95, 5);
      arm.rotateZ(sx2 * 1.05);
      arm.translate(sx2 * 0.58, 1.55, 0);
      parts.push({ geo: arm, color: '#5c4130' });
    }
    parts.push({ geo: new THREE.CylinderGeometry(0.36, 0.36, 0.06, 10).translate(0, 2.17, 0), color: '#333946' });
    parts.push({ geo: new THREE.CylinderGeometry(0.23, 0.25, 0.34, 8).translate(0, 2.35, 0), color: '#333946' });
    const mesh = new THREE.Mesh(mergeParts(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.set(sx, heightAt(sx, sz), sz);
    mesh.rotation.y = Math.atan2(0 - sx, 122 - sz);
    scene.add(mesh);
  }
  makeSnowman(30, 138);
  makeSnowman(-30, 106);

  // ---------- Snowfall ----------
  const snowCount = 700;
  const snowPos = new Float32Array(snowCount * 3);
  const snowSpeed = new Float32Array(snowCount);
  const snowPhase = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (rng() * 2 - 1) * 55;
    snowPos[i * 3 + 1] = rng() * 40 - 10;
    snowPos[i * 3 + 2] = (rng() * 2 - 1) * 55;
    snowSpeed[i] = 1.4 + rng() * 1.6;
    snowPhase[i] = rng() * Math.PI * 2;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMatPts = new THREE.PointsMaterial({
    map: makeSoftCircleTexture(64),
    color: 0xffffff,
    size: 0.22,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const snowfall = new THREE.Points(snowGeo, snowMatPts);
  snowfall.frustumCulled = false;
  scene.add(snowfall);

  // ---------- Storm / blizzard weather ----------
  const clearSkyTop = new THREE.Color('#2b67a1');
  const clearSkyHorizon = new THREE.Color('#d7e8f8');
  const clearSkyBottom = new THREE.Color('#edf4fb');
  const stormSkyTop = new THREE.Color('#36465a');
  const stormSkyHorizon = new THREE.Color('#8b9aac');
  const stormSkyBottom = new THREE.Color('#a9b6c4');
  const clearBg = new THREE.Color(0xc9dcef);
  const stormBg = new THREE.Color(0x9eacbc);
  const clearFog = new THREE.Color(0xc9dcef);
  const stormFog = new THREE.Color(0x9eacbc);
  // Twilight palette for night skiing.
  const nightSkyTop = new THREE.Color('#0a1432');
  const nightSkyHorizon = new THREE.Color('#22365f');
  const nightSkyBottom = new THREE.Color('#33466e');
  const nightBg = new THREE.Color('#101d39');
  const nightFog = new THREE.Color('#17274a');
  const dayHemiColor = new THREE.Color('#b4d2ff');
  const nightHemiColor = new THREE.Color('#7f9dd6');
  let stormTarget = 0;
  let storm = 0;
  let nightTarget = 0;
  let night = 0;
  let lastStormApplied = -1;
  let lastNightApplied = -1;
  function setStorm(amount) {
    stormTarget = Math.max(0, Math.min(1, amount));
  }
  function setNight(amount) {
    nightTarget = Math.max(0, Math.min(1, amount));
  }
  // Warm village lights that fade in after dark.
  const villageLightA = new THREE.PointLight(0xffb066, 0, 170, 1.5);
  villageLightA.position.set(0, 15, 132);
  scene.add(villageLightA);
  const villageLightB = new THREE.PointLight(0xffc27a, 0, 150, 1.5);
  villageLightB.position.set(4, 10, 104);
  scene.add(villageLightB);
  function applyAtmosphere(s, n) {
    skyMat.uniforms.topColor.value.copy(clearSkyTop).lerp(nightSkyTop, n).lerp(stormSkyTop, s);
    skyMat.uniforms.horizonColor.value.copy(clearSkyHorizon).lerp(nightSkyHorizon, n).lerp(stormSkyHorizon, s);
    skyMat.uniforms.bottomColor.value.copy(clearSkyBottom).lerp(nightSkyBottom, n).lerp(stormSkyBottom, s);
    scene.background.copy(clearBg).lerp(nightBg, n).lerp(stormBg, s);
    scene.fog.color.copy(clearFog).lerp(nightFog, n).lerp(stormFog, s);
    scene.fog.near = 550 - 410 * s - 70 * n;
    scene.fog.far = 3600 - 2350 * s - 520 * n;
    sun.intensity = 2.35 * (1 - 0.75 * s) * (1 - 0.86 * n);
    hemi.intensity = 0.88 * (1 - 0.2 * s) * (1 - 0.58 * n) + 0.06 * n;
    hemi.color.copy(dayHemiColor).lerp(nightHemiColor, n);
    fill.intensity = 0.36 * (1 - 0.45 * s) * (1 - 0.4 * n);
    sunDisc.visible = s < 0.6 && n < 0.5;
    sunGlow.material.opacity = 0.72 * (1 - s) * (1 - n);
    snowMatPts.opacity = 0.55 + 0.42 * s;
    snowMatPts.size = 0.22 + 0.2 * s;
    stars.visible = n > 0.02;
    starMat.opacity = n * (1 - 0.75 * s);
    moon.visible = n > 0.02;
    moonGlow.visible = n > 0.02;
    moonMat.opacity = n * (1 - 0.6 * s);
    moonGlowMat.opacity = 0.55 * n * (1 - 0.7 * s);
    villageLightA.intensity = 60 * n;
    villageLightB.intensity = 42 * n;
  }

  // ---------- Smoke ----------
  const smokeCount = 150;
  const smokePos = new Float32Array(smokeCount * 3).fill(-9999);
  const smokeData = new Array(smokeCount).fill(null).map(() => ({ life: 0, maxLife: 1, vx: 0, vy: 0, vz: 0 }));
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    map: makeSoftCircleTexture(64),
    color: 0xf3ebe2,
    size: 1.5,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const smoke = new THREE.Points(smokeGeo, smokeMat);
  smoke.frustumCulled = false;
  scene.add(smoke);
  const smokeEmitters = [];
  let smokeCursor = 0;

  function addSmokeEmitter(pos, rate = 2.4) {
    const em = { x: pos.x, y: pos.y, z: pos.z, rate, accum: 0 };
    smokeEmitters.push(em);
    return em;
  }
  function removeSmokeEmitter(em) {
    const i = smokeEmitters.indexOf(em);
    if (i >= 0) smokeEmitters.splice(i, 1);
  }
  addSmokeEmitter({ x: fireX, y: fireY + 1.5, z: fireZ }, 3.2);

  // ---------- Scenery pruning ----------
  function pruneNearPath(points, radius = 4.6) {
    if (!points || points.length < 2) return;
    let treeChanged = false;
    for (const t of trees) {
      if (t.active && pointToPolyline(t.x, t.z, points) < radius) {
        t.active = false;
        treeChanged = true;
      }
    }
    if (treeChanged) rebuildTrees();
    let rockChanged = false;
    for (const r of rocks) {
      if (r.active && pointToPolyline(r.x, r.z, points) < radius * 0.75) {
        r.active = false;
        rockChanged = true;
      }
    }
    if (rockChanged) rebuildRocks();
  }
  function pruneAt(x, z, radius = 5.5) {
    let changed = false;
    for (const t of trees) {
      if (t.active && dist2D(t.x, t.z, x, z) < radius) {
        t.active = false;
        changed = true;
      }
    }
    if (changed) rebuildTrees();
    let rockChanged = false;
    for (const r of rocks) {
      if (r.active && dist2D(r.x, r.z, x, z) < radius * 0.8) {
        r.active = false;
        rockChanged = true;
      }
    }
    if (rockChanged) rebuildRocks();
  }

  // ---------- Update ----------
  function update(dt, camera, elapsed) {
    if (storm !== stormTarget) {
      storm += (stormTarget - storm) * Math.min(1, dt * 1.1);
      if (Math.abs(stormTarget - storm) < 0.002) storm = stormTarget;
    }
    if (night !== nightTarget) {
      night += (nightTarget - night) * Math.min(1, dt * 1.4);
      if (Math.abs(nightTarget - night) < 0.002) night = nightTarget;
    }
    if (Math.abs(storm - lastStormApplied) > 0.001 || Math.abs(night - lastNightApplied) > 0.001) {
      applyAtmosphere(storm, night);
      lastStormApplied = storm;
      lastNightApplied = night;
    }
    // Keep the sky dome and snow floor centred on the camera so they never clip.
    sky.position.copy(camera.position);
    floor.position.x = camera.position.x;
    floor.position.z = camera.position.z;
    // snowfall around camera
    const cam = camera.position;
    for (let i = 0; i < snowCount; i++) {
      const ix = i * 3;
      snowPos[ix] += (Math.sin(elapsed * 0.6 + snowPhase[i]) * 0.45 + 0.3 + storm * 5.5) * dt;
      snowPos[ix + 1] -= snowSpeed[i] * (1 + storm * 0.75) * dt;
      snowPos[ix + 2] += (Math.cos(elapsed * 0.4 + snowPhase[i]) * 0.35 + storm * 1.6) * dt;
      if (snowPos[ix + 1] < cam.y - 16) snowPos[ix + 1] = cam.y + 30;
      if (snowPos[ix] > cam.x + 56) snowPos[ix] -= 112;
      else if (snowPos[ix] < cam.x - 56) snowPos[ix] += 112;
      if (snowPos[ix + 2] > cam.z + 56) snowPos[ix + 2] -= 112;
      else if (snowPos[ix + 2] < cam.z - 56) snowPos[ix + 2] += 112;
    }
    snowGeo.attributes.position.needsUpdate = true;

    // smoke
    for (const em of smokeEmitters) {
      em.accum += dt * em.rate;
      while (em.accum >= 1) {
        em.accum -= 1;
        let slot = -1;
        for (let k = 0; k < 8; k++) {
          const c = (smokeCursor + k) % smokeCount;
          if (smokeData[c].life <= 0) {
            slot = c;
            break;
          }
        }
        if (slot === -1) slot = smokeCursor;
        smokeCursor = (slot + 1) % smokeCount;
        const d = smokeData[slot];
        d.life = d.maxLife = 2.1 + rng() * 1.4;
        d.vx = 0.25 + (rng() - 0.5) * 0.35;
        d.vy = 0.85 + rng() * 0.55;
        d.vz = 0.08 + (rng() - 0.5) * 0.3;
        smokePos[slot * 3] = em.x + (rng() - 0.5) * 0.35;
        smokePos[slot * 3 + 1] = em.y;
        smokePos[slot * 3 + 2] = em.z + (rng() - 0.5) * 0.35;
      }
    }
    for (let i = 0; i < smokeCount; i++) {
      const d = smokeData[i];
      if (d.life > 0) {
        d.life -= dt;
        if (d.life <= 0) {
          smokePos[i * 3 + 1] = -9999;
        } else {
          smokePos[i * 3] += d.vx * dt;
          smokePos[i * 3 + 1] += d.vy * dt;
          smokePos[i * 3 + 2] += d.vz * dt;
        }
      }
    }
    smokeGeo.attributes.position.needsUpdate = true;

    // campfire flicker
    const flick = 1 + Math.sin(elapsed * 11) * 0.12 + Math.sin(elapsed * 17.3) * 0.07;
    flame.scale.set(1 + Math.sin(elapsed * 9) * 0.08, flick, 1 + Math.cos(elapsed * 8) * 0.08);
    flameInner.scale.set(1, 1 + Math.sin(elapsed * 13 + 1) * 0.1, 1);
    fireLight.intensity = 24 + Math.sin(elapsed * 12) * 5;
  }

  return {
    update,
    pruneNearPath,
    pruneAt,
    addSmokeEmitter,
    removeSmokeEmitter,
    setExpansion,
    setStorm,
    setNight,
    getStorm: () => storm,
    getNight: () => night,
    updateTrailMap,
    trailBoardPos,
    liftLineXZ: [],
    treeCount: () => trees.filter((t) => t.active).length,
    sunLight: sun,
    hemiLight: hemi,
  };
}
