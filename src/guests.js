import * as THREE from 'three';
import { heightAt } from './terrain.js';
import { sampleRunPoint, runLateralLimits, LIFT_TOP_RADIUS, LIFT_BASE_RADIUS, RUN_SURFACE_Y } from './runs.js';
import { LIFT_TYPES, liftTravelTime, CABIN_DIMS, cabinSeatSlots, STAFF_MAX } from './lifts.js';
import { mergeParts, clamp, makeSoftCircleTexture } from './utils.js';
import { createSkiSet, createSnowboardSet, createPole, gearMaterial, createShapedBoardGeometry } from './gear.js';

// Vertex-rig bones baked into each guest geometry and animated on the GPU.
const BONE_ROOT = 0;
const BONE_UPPER = 1;
const BONE_LEG_L = 2;
const BONE_LEG_R = 3;
const BONE_ARM_L = 4;
const BONE_ARM_R = 5;
const BONE_GEAR = 6;
const STANCE_YAW = 0.95;
const LIFT_BOARDABLE = new Set(['platter', 'chair', 'express', 'gondola']);

// Realistic winter palette: mustard, teal, rust, navy, cream, forest, burgundy, plum...
const OUTFITS = [
  { jacket: '#d4a02c', beanie: '#f4ead8', pants: '#2c3b52', skin: '#f2c9a5', ski: '#2f7f86', accent: '#f4ead8', lens: '#8fd0ea' },
  { jacket: '#2f8a86', beanie: '#f4ead8', pants: '#343a45', skin: '#e8b58c', ski: '#e6d8bd', accent: '#d4a02c', lens: '#f0b45a' },
  { jacket: '#b8542f', beanie: '#2f5a45', pants: '#3a4658', skin: '#c98d63', ski: '#d4a02c', accent: '#f4ead8', lens: '#8fd0ea' },
  { jacket: '#2c4468', beanie: '#f4ead8', pants: '#343a45', skin: '#8d5f42', ski: '#e6d8bd', accent: '#c95b3e', lens: '#c9e6f2' },
  { jacket: '#e6d8bd', beanie: '#6e2b3a', pants: '#33483c', skin: '#f5d7bd', ski: '#743042', accent: '#743042', lens: '#f0b45a' },
  { jacket: '#35634a', beanie: '#f4ead8', pants: '#4a3f36', skin: '#f2c9a5', ski: '#d97a3a', accent: '#f4ead8', lens: '#8fd0ea' },
  { jacket: '#743042', beanie: '#e6d8bd', pants: '#2c3b52', skin: '#e8b58c', ski: '#e6d8bd', accent: '#d4a02c', lens: '#f0b45a' },
  { jacket: '#5c3f73', beanie: '#e6b8c4', pants: '#343a45', skin: '#c98d63', ski: '#8fc9b0', accent: '#f4ead8', lens: '#8fd0ea' },
  { jacket: '#5d7fa3', beanie: '#2c4468', pants: '#343a45', skin: '#f5d7bd', ski: '#d97a3a', accent: '#f4ead8', lens: '#8fd0ea' },
  { jacket: '#d96a55', beanie: '#2c4468', pants: '#2c3b52', skin: '#8d5f42', ski: '#f4ead8', accent: '#d4a02c', lens: '#f0b45a' },
  { jacket: '#6f7a45', beanie: '#d4a02c', pants: '#4a3f36', skin: '#e8b58c', ski: '#f4ead8', accent: '#35634a', lens: '#8fd0ea' },
  { jacket: '#3d444f', beanie: '#d4a02c', pants: '#3a4658', skin: '#f2c9a5', ski: '#d4a02c', accent: '#f4ead8', lens: '#c9e6f2' },
  { jacket: '#7fb2c9', beanie: '#743042', pants: '#2c3b52', skin: '#c98d63', ski: '#743042', accent: '#f4ead8', lens: '#f0b45a' },
  { jacket: '#d47a35', beanie: '#33483c', pants: '#343a45', skin: '#f5d7bd', ski: '#2f7f86', accent: '#f4ead8', lens: '#8fd0ea' },
  { jacket: '#8fa98a', beanie: '#f4ead8', pants: '#33483c', skin: '#e8b58c', ski: '#743042', accent: '#743042', lens: '#8fd0ea' },
  { jacket: '#8a3545', beanie: '#3d444f', pants: '#343a45', skin: '#8d5f42', ski: '#e6d8bd', accent: '#f4ead8', lens: '#f0b45a' },
  { jacket: '#335a9a', beanie: '#f4ead8', pants: '#343a45', skin: '#f2c9a5', ski: '#e8c04a', accent: '#2c4468', lens: '#8fd0ea' },
  { jacket: '#cdb48a', beanie: '#b8542f', pants: '#2c3b52', skin: '#f5d7bd', ski: '#35634a', accent: '#f4ead8', lens: '#f0b45a' },
];
const JACKETS = OUTFITS.map((o) => o.jacket);
const BEANIES = OUTFITS.map((o) => o.beanie);
const PANTS = OUTFITS.map((o) => o.pants);
const SKINS = OUTFITS.map((o) => o.skin);
const SKI_COLORS = OUTFITS.map((o) => o.ski);

const UP = new THREE.Vector3(0, 1, 0);
const BOOT_MAIN = '#3b332d';
const BOOT_SOLE = '#cfc8bc';
const GLOVE = '#2b303b';
const POLE_SHAFT = '#3a3f49';
const POLE_BASKET = '#2a303b';

function shade(hex, f) {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return c;
}

/** Capsule limb spanning a -> b. */
function addLimb(parts, ax, ay, az, bx, by, bz, radius, color, radial = 4, bone = BONE_UPPER) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  const geo = new THREE.CapsuleGeometry(radius, Math.max(0.01, len - radius * 2), 1, radial);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(dx / len, dy / len, dz / len)));
  geo.translate((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  parts.push({ geo, color, bone });
}

/** Align a Y-axis geometry along a -> b at its midpoint. */
function addOriented(parts, geo, ax, ay, az, bx, by, bz, color) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(dx / len, dy / len, dz / len)));
  geo.translate((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  parts.push({ geo, color });
}

function addBoot(add, x, y0, z, accent, bone = BONE_UPPER) {
  add(new THREE.BoxGeometry(0.16, 0.05, 0.33).translate(x, y0 + 0.025, z + 0.04), BOOT_SOLE, bone);
  add(new THREE.BoxGeometry(0.15, 0.15, 0.27).translate(x, y0 + 0.125, z + 0.035), BOOT_MAIN, bone);
  add(new THREE.CylinderGeometry(0.083, 0.09, 0.15, 5).translate(x, y0 + 0.245, z - 0.01), BOOT_MAIN, bone);
  add(new THREE.BoxGeometry(0.155, 0.024, 0.055).translate(x, y0 + 0.18, z + 0.145), accent, bone);
}

function addPole(add, hx, hy, hz, tx, ty, tz, gripColor, bone = BONE_UPPER) {
  const dx = tx - hx;
  const dy = ty - hy;
  const dz = tz - hz;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
  const shaft = new THREE.CylinderGeometry(0.009, 0.007, len, 4, 1, true);
  shaft.applyQuaternion(q);
  shaft.translate((hx + tx) / 2, (hy + ty) / 2, (hz + tz) / 2);
  add(shaft, POLE_SHAFT, bone);
  const grip = new THREE.CylinderGeometry(0.02, 0.018, 0.14, 4);
  grip.applyQuaternion(q);
  grip.translate(hx + dir.x * 0.02, hy + dir.y * 0.02, hz + dir.z * 0.02);
  add(grip, gripColor, bone);
  const bx = tx - dir.x * 0.13;
  const by = ty - dir.y * 0.13;
  const bz = tz - dir.z * 0.13;
  const basket = new THREE.CylinderGeometry(0.055, 0.055, 0.02, 4);
  basket.applyQuaternion(q);
  basket.translate(bx, by, bz);
  add(basket, POLE_BASKET, bone);
}

function buildPersonGeometry(jacket, beanie, pants, skin, hasBoard, skiColor, accent = '#f4ead8', lens = '#8fd0ea', helmet = false) {
  const parts = [];
  const board = !!hasBoard;
  // Snowboarders' whole body is baked sideways across the board.
  const stanceYaw = board ? STANCE_YAW : 0;
  const add = (geo, color, bone = BONE_UPPER) => {
    if (stanceYaw) geo.rotateY(stanceYaw);
    parts.push({ geo, color, bone });
  };
  const jacketDark = shade(jacket, 0.8);
  const jacketLight = shade(jacket, 1.14);
  const pantsDark = shade(pants, 0.82);

  // --- Legs: athletic bent-knee stance with shaped thighs, knees, shins ---
  const hipX = board ? 0.14 : 0.105;
  const kneeX = board ? 0.2 : 0.145;
  const ankleX = board ? 0.2 : 0.155;
  const hipY = board ? 0.92 : 0.95;
  const kneeY = board ? 0.53 : 0.54;
  const ankleY = 0.28;
  const kneeZ = board ? 0.14 : 0.1;
  for (const sx of [-1, 1]) {
    const bone = sx < 0 ? BONE_LEG_L : BONE_LEG_R;
    addLimb(parts, sx * hipX, hipY, 0, sx * kneeX, kneeY, kneeZ, 0.088, pants, 4, bone);
    add(new THREE.SphereGeometry(0.082, 4, 2).translate(sx * kneeX, kneeY, kneeZ), pantsDark, bone);
    addLimb(parts, sx * kneeX, kneeY, kneeZ, sx * ankleX, ankleY, 0.02, 0.07, pants, 4, bone);
  }
  // hips / seat
  add(new THREE.CylinderGeometry(0.18, 0.19, 0.2, 6).scale(1, 1, 0.74).translate(0, hipY + 0.02, -0.01), pants, BONE_ROOT);

  // Boots on the skis / board (body frame, rotated with the body)
  for (const sx of [-1, 1]) addBoot(add, sx * ankleX, 0.045, 0.0, accent, sx < 0 ? BONE_LEG_L : BONE_LEG_R);

  // --- Torso: layered ski jacket with hem, chest panels, zipper, collar & hood ---
  const torso = new THREE.CapsuleGeometry(0.2, 0.32, 1, 6);
  torso.scale(1.12, 0.94, 0.74);
  torso.translate(0, 1.2, 0.01);
  add(torso, jacket);
  // flared hem over the hips
  add(new THREE.CylinderGeometry(0.222, 0.242, 0.18, 6).scale(1, 1, 0.76).translate(0, 0.985, 0.0), jacket);
  add(new THREE.CylinderGeometry(0.24, 0.244, 0.035, 6).scale(1, 1, 0.76).translate(0, 0.9, 0.0), jacketDark);
  // shoulder yoke
  add(new THREE.SphereGeometry(0.118, 4, 2).translate(-0.215, 1.385, 0), jacket);
  add(new THREE.SphereGeometry(0.118, 4, 2).translate(0.215, 1.385, 0), jacket);
  add(new THREE.BoxGeometry(0.34, 0.075, 0.255).translate(0, 1.415, 0), jacketDark);
  // front zipper
  add(new THREE.BoxGeometry(0.034, 0.48, 0.03).translate(0, 1.19, 0.158), accent);
  // chest pockets
  add(new THREE.BoxGeometry(0.095, 0.03, 0.035).rotateZ(-0.18).translate(-0.105, 1.3, 0.155), jacketDark);
  add(new THREE.BoxGeometry(0.095, 0.03, 0.035).rotateZ(0.18).translate(0.105, 1.3, 0.155), jacketDark);
  // collar with soft inner lining
  add(new THREE.CylinderGeometry(0.13, 0.17, 0.115, 6).translate(0, 1.46, 0.005), jacketDark);
  add(new THREE.CylinderGeometry(0.105, 0.115, 0.05, 6).translate(0, 1.515, 0.005), accent);
  // hood folded behind the neck
  add(new THREE.SphereGeometry(0.145, 5, 3).scale(1.18, 0.72, 0.8).translate(0, 1.43, -0.155), jacketDark);

  // --- Arms: bent, poles planted for skiers, balancing for snowboarders ---
  for (const sx of [-1, 1]) {
    const bone = sx < 0 ? BONE_ARM_L : BONE_ARM_R;
    const shX = sx * 0.23;
    const shY = 1.39;
    const elX = sx * (board ? 0.43 : 0.335);
    const elY = board ? 1.21 : 1.17;
    const elZ = board ? 0.02 : 0.02;
    const haX = sx * (board ? 0.56 : 0.36);
    const haY = board ? 1.02 : 0.96;
    const haZ = board ? 0.12 : 0.2;
    addLimb(parts, shX, shY, 0, elX, elY, elZ, 0.068, jacket, 4, bone);
    add(new THREE.SphereGeometry(0.064, 4, 2).translate(elX, elY, elZ), jacketDark, bone);
    addLimb(parts, elX, elY, elZ, haX, haY, haZ, 0.057, jacket, 4, bone);
    // cuff + glove
    add(new THREE.CylinderGeometry(0.062, 0.066, 0.07, 5).translate(haX, haY + 0.03, haZ - 0.03), jacketDark, bone);
    add(new THREE.SphereGeometry(0.068, 4, 2).scale(1, 1.12, 1.28).translate(haX, haY, haZ + 0.015), GLOVE, bone);
    if (!board) {
      addPole(add, haX, haY, haZ, sx * 0.41, 0.05, -0.32, accent, bone);
    }
  }

  // --- Neck & head ---
  add(new THREE.CylinderGeometry(0.085, 0.095, 0.11, 5).translate(0, 1.53, 0.0), skin);
  add(new THREE.CylinderGeometry(0.115, 0.135, 0.11, 6).translate(0, 1.545, 0.005), accent); // neck gaiter
  const headY = 1.675;
  const head = new THREE.SphereGeometry(0.135, 6, 4);
  head.scale(0.95, 1.1, 1.0);
  head.translate(0, headY, 0.015);
  add(head, skin);
  add(new THREE.SphereGeometry(0.028, 4, 3).translate(0, headY - 0.02, 0.145), shade(skin, 0.92)); // nose
  // goggles: strap, frame, lens
  add(new THREE.BoxGeometry(0.295, 0.045, 0.23).translate(0, headY + 0.03, 0.005), '#222a36');
  add(new THREE.BoxGeometry(0.245, 0.095, 0.075).translate(0, headY + 0.03, 0.11), '#222a36');
  add(new THREE.BoxGeometry(0.212, 0.066, 0.03).translate(0, headY + 0.03, 0.15), lens);
  add(new THREE.BoxGeometry(0.16, 0.018, 0.02).translate(-0.015, headY + 0.048, 0.163), shade(lens, 1.25));
  if (helmet) {
    // rounded ski helmet with brim, vents and chin strap
    const shell = new THREE.SphereGeometry(0.16, 6, 4, 0, Math.PI * 2, 0, Math.PI * 0.62);
    shell.scale(1, 1.08, 1.05);
    shell.translate(0, headY + 0.045, 0.0);
    add(shell, beanie);
    add(new THREE.BoxGeometry(0.25, 0.032, 0.1).rotateX(-0.22).translate(0, headY + 0.105, 0.125), shade(beanie, 0.82));
    add(new THREE.BoxGeometry(0.018, 0.19, 0.035).rotateX(0.25).translate(-0.125, headY - 0.055, 0.04), '#222a36');
    add(new THREE.BoxGeometry(0.018, 0.19, 0.035).rotateX(0.25).translate(0.125, headY - 0.055, 0.04), '#222a36');
  } else {
    // knit beanie: dome, folded brim and pom
    const dome = new THREE.SphereGeometry(0.148, 5, 3, 0, Math.PI * 2, 0, Math.PI / 2);
    dome.scale(1, 1.14, 1.02);
    dome.translate(0, headY + 0.055, 0.0);
    add(dome, beanie);
    add(new THREE.CylinderGeometry(0.15, 0.157, 0.09, 6).translate(0, headY + 0.075, 0.0), beanie);
    add(new THREE.SphereGeometry(0.055, 5, 3).translate(0, headY + 0.275, 0.0), accent);
  }

  // --- Skis or snowboard ---
  if (board) {
    const boardGeo = createShapedBoardGeometry({
      length: 1.52,
      width: 0.3,
      waist: 0.26,
      thickness: 0.018,
      noseRise: 0.16,
      tailRise: 0.1,
      camber: 0.01,
      segments: 6,
      noseStart: 0.68,
      tailEnd: 0.2,
      topColor: skiColor,
      stripeColor: accent,
      stripeRatio: 0.18,
    });
    boardGeo.translate(0, 0.03, 0.03);
    parts.push({ geo: boardGeo, color: skiColor, bone: BONE_GEAR });
    // bindings under the boots
    for (const bz of [-0.165, 0.175]) {
      parts.push({ geo: new THREE.BoxGeometry(0.24, 0.05, 0.19).translate(0, 0.075, bz), color: '#252b36', bone: BONE_GEAR });
      parts.push({ geo: new THREE.BoxGeometry(0.21, 0.04, 0.045).rotateX(-0.2).translate(0, 0.13, bz - 0.1), color: '#343c49', bone: BONE_GEAR });
      parts.push({ geo: new THREE.BoxGeometry(0.255, 0.028, 0.05).translate(0, 0.155, bz), color: accent, bone: BONE_GEAR });
    }
  } else {
    for (const lx of [-0.155, 0.155]) {
      const skiGeo = createShapedBoardGeometry({
        length: 1.72,
        width: 0.112,
        waist: 0.072,
        thickness: 0.022,
        noseRise: 0.15,
        tailRise: 0.035,
        camber: 0.016,
        segments: 5,
        topColor: skiColor,
        stripeColor: accent,
        stripeRatio: 0.15,
      });
      skiGeo.translate(lx, 0.022, 0.1);
      parts.push({ geo: skiGeo, color: skiColor, bone: BONE_GEAR });
      parts.push({ geo: new THREE.BoxGeometry(0.1, 0.05, 0.25).translate(lx, 0.065, 0.03), color: '#2b313c', bone: BONE_GEAR });
      parts.push({ geo: new THREE.BoxGeometry(0.035, 0.02, 0.26).translate(lx, 0.092, 0.03), color: accent, bone: BONE_GEAR });
    }
  }
  return mergeParts(parts);
}

const variants = [];
for (let i = 0; i < OUTFITS.length; i++) {
  const o = OUTFITS[i];
  const helmet = i % 3 === 1;
  variants.push({
    board: buildPersonGeometry(o.jacket, o.beanie, o.pants, o.skin, true, o.ski, o.accent, o.lens, helmet),
    ski: buildPersonGeometry(o.jacket, o.beanie, o.pants, o.skin, false, o.ski, o.accent, o.lens, helmet),
  });
}
/**
 * Instanced guest material with GPU bone animation. Vertices carry an `aBone`
 * id; each instance supplies `aPose` (armL, armR, legL, legR) and `aPose2`
 * (lean, tuck, twist, armOut). Limbs pivot at shoulders/hips, the upper body
 * pivots at the waist, and skis/board stay planted on the snow.
 */
function makePersonMaterial(board) {
  const yaw = board ? STANCE_YAW : 0;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const rot = (x, y, z) => new THREE.Vector3(x * cy + z * sy, y, -x * sy + z * cy);
  const hipX = board ? 0.14 : 0.105;
  const hipY = board ? 0.92 : 0.95;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: false });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWaist = { value: rot(0, board ? 0.93 : 0.96, 0) };
    shader.uniforms.uHipL = { value: rot(-hipX, hipY, 0) };
    shader.uniforms.uHipR = { value: rot(hipX, hipY, 0) };
    shader.uniforms.uShL = { value: rot(-0.23, 1.39, 0) };
    shader.uniforms.uShR = { value: rot(0.23, 1.39, 0) };
    shader.uniforms.uFwdAxis = { value: new THREE.Vector3(cy, 0, -sy) };
    shader.uniforms.uSideAxis = { value: new THREE.Vector3(sy, 0, cy) };
    shader.vertexShader = `
attribute float aBone;
attribute vec4 aPose;
attribute vec4 aPose2;
attribute vec4 aPose3;
uniform vec3 uWaist;
uniform vec3 uHipL;
uniform vec3 uHipR;
uniform vec3 uShL;
uniform vec3 uShR;
uniform vec3 uFwdAxis;
uniform vec3 uSideAxis;
vec3 guestRot(vec3 p, vec3 axis, float a) {
  float c = cos(a);
  float s = sin(a);
  return p * c + cross(axis, p) * s + axis * dot(axis, p) * (1.0 - c);
}
` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
      {
        float b = aBone;
        vec3 n = objectNormal;
        if (b > 3.5 && b < 5.5) {
          n = guestRot(n, uFwdAxis, b > 4.5 ? aPose.y : aPose.x);
          n = guestRot(n, uSideAxis, (b > 4.5 ? 1.0 : -1.0) * aPose2.w);
        } else if (b > 1.5 && b < 3.5) {
          n = guestRot(n, uFwdAxis, b > 2.5 ? aPose.w : aPose.z);
        }
        if ((b > 0.5 && b < 1.5) || (b > 3.5 && b < 5.5)) {
          n = guestRot(n, vec3(0.0, 1.0, 0.0), aPose2.z);
          n = guestRot(n, uFwdAxis, aPose2.y);
          n = guestRot(n, vec3(0.0, 0.0, 1.0), aPose2.x);
        }
        objectNormal = n;
      }`
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      {
        float b = aBone;
        if (b > 5.5) {
          transformed *= aPose3.z;
          transformed.y += aPose3.x;
          transformed += uSideAxis * aPose3.y;
        } else if (b > 3.5) {
          vec3 sh = b > 4.5 ? uShR : uShL;
          vec3 rel = transformed - sh;
          rel = guestRot(rel, uFwdAxis, b > 4.5 ? aPose.y : aPose.x);
          rel = guestRot(rel, uSideAxis, (b > 4.5 ? 1.0 : -1.0) * aPose2.w);
          transformed = rel + sh;
        } else if (b > 1.5) {
          vec3 hp = b > 2.5 ? uHipR : uHipL;
          vec3 rel = transformed - hp;
          rel = guestRot(rel, uFwdAxis, b > 2.5 ? aPose.w : aPose.z);
          transformed = rel + hp;
        }
        if ((b > 0.5 && b < 1.5) || (b > 3.5 && b < 5.5)) {
          vec3 rel = transformed - uWaist;
          rel = guestRot(rel, vec3(0.0, 1.0, 0.0), aPose2.z);
          rel = guestRot(rel, uFwdAxis, aPose2.y);
          rel = guestRot(rel, vec3(0.0, 0.0, 1.0), aPose2.x);
          transformed = rel + uWaist;
        }
      }`
    );
  };
  mat.customProgramCacheKey = () => 'powder-guest-rig';
  return mat;
}
const personMatSki = makePersonMaterial(false);
const personMatBoard = makePersonMaterial(true);

export function getPersonGeometry(hasBoard, variant = 0) {
  const v = variants[((variant % variants.length) + variants.length) % variants.length];
  return hasBoard ? v.board : v.ski;
}

/** Articulated player rider model for third-person view. */
export function createRiderModel(discipline = 'ski', jacket = '#e2604a') {
  const isBoard = discipline === 'snowboard';
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  const body = new THREE.Group();
  root.add(body);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74, metalness: 0.03, flatShading: false });

  const accent = '#f4ead8';
  const jacketDark = shade(jacket, 0.8);
  const jacketLight = shade(jacket, 1.14);
  const pants = '#2f3a4e';
  const pantsDark = shade(pants, 0.82);
  const glove = '#2b303b';
  const lens = '#8fd0ea';
  const helmetColor = isBoard ? '#3d5a6e' : '#3f6f8f';

  // Shaped skis / snowboard attached to the root, nose toward +Z (travel direction)
  const gear = isBoard
    ? createSnowboardSet({ color: '#3f7fa8', stripe: '#f4ead8', length: 1.6 })
    : createSkiSet({ color: '#e2604a', stripe: '#fff1dc', length: 1.78 });
  root.add(gear);

  // Snowboarders stand sideways; the whole body is yawed across the board.
  const stanceYaw = isBoard ? -1.12 : 0;
  body.rotation.y = stanceYaw;

  // Articulated legs: hip -> knee -> boot
  const legs = [];
  const knees = [];
  const hipX = isBoard ? 0.24 : 0.155;
  const hipY = isBoard ? 0.9 : 0.92;
  for (const sx of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(sx * hipX, hipY, 0);
    body.add(hip);
    const thighParts = [];
    thighParts.push({ geo: new THREE.CapsuleGeometry(0.092, 0.22, 3, 8).translate(0, -0.19, 0), color: pants });
    // cargo pocket on the outer thigh
    thighParts.push({ geo: new THREE.BoxGeometry(0.055, 0.15, 0.13).translate(sx * 0.078, -0.19, 0.0), color: pantsDark });
    thighParts.push({ geo: new THREE.BoxGeometry(0.06, 0.028, 0.135).translate(sx * 0.08, -0.135, 0.0), color: jacketDark });
    const thigh = new THREE.Mesh(mergeParts(thighParts), mat);
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.39, 0);
    hip.add(knee);
    const shinParts = [];
    // knee cap + shin
    shinParts.push({ geo: new THREE.SphereGeometry(0.078, 8, 6).scale(1, 0.9, 1.05).translate(0, 0.0, 0.02), color: pantsDark });
    shinParts.push({ geo: new THREE.CapsuleGeometry(0.074, 0.19, 3, 8).translate(0, -0.17, 0), color: pants });
    // boot with cuff, shell, sole, buckles and toe box
    shinParts.push({ geo: new THREE.CylinderGeometry(0.088, 0.096, 0.16, 8).translate(0, -0.27, -0.005), color: BOOT_MAIN });
    shinParts.push({ geo: new THREE.BoxGeometry(0.18, 0.17, 0.31).translate(0, -0.355, 0.055), color: BOOT_MAIN });
    shinParts.push({ geo: new THREE.BoxGeometry(0.185, 0.075, 0.11).translate(0, -0.375, 0.195), color: '#2f2a26' });
    shinParts.push({ geo: new THREE.BoxGeometry(0.195, 0.055, 0.37).translate(0, -0.452, 0.05), color: BOOT_SOLE });
    shinParts.push({ geo: new THREE.BoxGeometry(0.2, 0.07, 0.2).translate(0, -0.235, 0.02), color: '#2f3542' });
    shinParts.push({ geo: new THREE.BoxGeometry(0.192, 0.03, 0.05).translate(0, -0.33, 0.2), color: '#f0b45a' });
    shinParts.push({ geo: new THREE.BoxGeometry(0.192, 0.03, 0.05).translate(0, -0.265, 0.195), color: '#f0b45a' });
    const shin = new THREE.Mesh(mergeParts(shinParts), mat);
    shin.castShadow = true;
    knee.add(shin);

    legs.push(hip);
    knees.push(knee);
  }

  // Upper body pivots at the waist so legs can stay planted while the rider angulates.
  const upper = new THREE.Group();
  upper.position.set(0, 0.88, 0);
  body.add(upper);

  const torsoParts = [];
  // waist / pants band + flared jacket hem
  torsoParts.push({ geo: new THREE.CylinderGeometry(0.2, 0.2, 0.15, 10).scale(1, 1, 0.76).translate(0, 0.0, 0), color: pants });
  torsoParts.push({ geo: new THREE.CylinderGeometry(0.235, 0.255, 0.18, 12).scale(1, 1, 0.77).translate(0, 0.065, 0), color: jacket });
  torsoParts.push({ geo: new THREE.CylinderGeometry(0.255, 0.26, 0.035, 12).scale(1, 1, 0.77).translate(0, -0.015, 0), color: jacketDark });
  // main jacket torso
  const torso = new THREE.CapsuleGeometry(0.225, 0.34, 5, 12);
  torso.scale(1.12, 0.94, 0.76);
  torso.translate(0, 0.32, 0);
  torsoParts.push({ geo: torso, color: jacket });
  // shoulders + yoke
  torsoParts.push({ geo: new THREE.SphereGeometry(0.13, 10, 7).translate(-0.24, 0.5, 0), color: jacket });
  torsoParts.push({ geo: new THREE.SphereGeometry(0.13, 10, 7).translate(0.24, 0.5, 0), color: jacket });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.38, 0.08, 0.27).translate(0, 0.535, 0), color: jacketDark });
  // zipper, storm flap, chest pockets
  torsoParts.push({ geo: new THREE.BoxGeometry(0.035, 0.5, 0.035).translate(0, 0.32, 0.178), color: accent });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.018, 0.5, 0.04).translate(0.026, 0.32, 0.176), color: jacketDark });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.11, 0.035, 0.04).rotateZ(-0.2).translate(-0.115, 0.42, 0.172), color: jacketDark });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.11, 0.035, 0.04).rotateZ(0.2).translate(0.115, 0.42, 0.172), color: jacketDark });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.13, 0.1, 0.04).rotateZ(0.24).translate(-0.145, 0.13, 0.17), color: jacketDark });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.13, 0.1, 0.04).rotateZ(-0.24).translate(0.145, 0.13, 0.17), color: jacketDark });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.045, 0.03, 0.045).translate(0, 0.56, 0.185), color: '#f0b45a' });
  // collar + lining
  torsoParts.push({ geo: new THREE.CylinderGeometry(0.145, 0.195, 0.14, 12).translate(0, 0.63, 0), color: jacketDark });
  torsoParts.push({ geo: new THREE.CylinderGeometry(0.115, 0.13, 0.055, 10).translate(0, 0.69, 0), color: accent });
  // hood folded behind the neck
  torsoParts.push({ geo: new THREE.SphereGeometry(0.16, 10, 7).scale(1.2, 0.72, 0.8).translate(0, 0.59, -0.18), color: jacketDark });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.27, 0.055, 0.1).translate(0, 0.645, -0.185), color: jacketLight });
  // scarf tail fluttering at the side
  torsoParts.push({ geo: new THREE.BoxGeometry(0.16, 0.38, 0.07).rotateZ(0.14).translate(0.16, 0.42, 0.17), color: '#e8783c' });
  torsoParts.push({ geo: new THREE.BoxGeometry(0.165, 0.05, 0.075).rotateZ(0.14).translate(0.19, 0.24, 0.17), color: accent });
  const torsoMesh = new THREE.Mesh(mergeParts(torsoParts), mat);
  torsoMesh.castShadow = true;
  upper.add(torsoMesh);

  // Head: neck, face, gaiter, goggles, helmet
  const headParts = [];
  headParts.push({ geo: new THREE.CylinderGeometry(0.078, 0.088, 0.12, 8).translate(0, -0.175, 0), color: '#e8b58c' });
  const face = new THREE.SphereGeometry(0.185, 14, 10);
  face.scale(0.94, 1.08, 1.0);
  face.translate(0, 0, 0.005);
  headParts.push({ geo: face, color: '#e8b58c' });
  headParts.push({ geo: new THREE.SphereGeometry(0.125, 10, 8).scale(1.0, 0.9, 1.0).translate(0, -0.075, 0.045), color: '#e8b58c' }); // jaw
  headParts.push({ geo: new THREE.SphereGeometry(0.034, 7, 5).scale(0.9, 1.15, 1.2).translate(0, -0.02, 0.185), color: '#d9a27c' }); // nose
  headParts.push({ geo: new THREE.SphereGeometry(0.038, 6, 5).scale(0.6, 1, 0.9).translate(-0.172, -0.01, 0.0), color: '#d9a27c' }); // ears
  headParts.push({ geo: new THREE.SphereGeometry(0.038, 6, 5).scale(0.6, 1, 0.9).translate(0.172, -0.01, 0.0), color: '#d9a27c' });
  // neck gaiter covering chin and lower face
  headParts.push({ geo: new THREE.CylinderGeometry(0.145, 0.165, 0.13, 12).translate(0, -0.135, 0.005), color: accent });
  // goggles: strap, frame, reflective lens, highlight
  headParts.push({ geo: new THREE.BoxGeometry(0.355, 0.06, 0.25).translate(0, 0.035, 0.0), color: '#1e2530' });
  headParts.push({ geo: new THREE.BoxGeometry(0.325, 0.12, 0.09).translate(0, 0.03, 0.145), color: '#222a36' });
  headParts.push({ geo: new THREE.BoxGeometry(0.275, 0.082, 0.04).translate(0, 0.03, 0.198), color: lens });
  headParts.push({ geo: new THREE.BoxGeometry(0.2, 0.022, 0.025).translate(-0.02, 0.055, 0.214), color: shade(lens, 1.3) });
  // helmet shell, brim, vents, chin strap
  const shell = new THREE.SphereGeometry(0.212, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6);
  shell.scale(1, 1.06, 1.06);
  shell.translate(0, 0.055, 0.0);
  headParts.push({ geo: shell, color: helmetColor });
  headParts.push({ geo: new THREE.BoxGeometry(0.31, 0.036, 0.13).rotateX(-0.2).translate(0, 0.1, 0.17), color: shade(helmetColor, 0.8) });
  headParts.push({ geo: new THREE.BoxGeometry(0.055, 0.022, 0.19).translate(-0.075, 0.225, 0.0), color: '#1e2530' });
  headParts.push({ geo: new THREE.BoxGeometry(0.055, 0.022, 0.19).translate(0.075, 0.225, 0.0), color: '#1e2530' });
  headParts.push({ geo: new THREE.BoxGeometry(0.02, 0.2, 0.04).rotateX(0.22).translate(-0.168, -0.05, 0.045), color: '#1e2530' });
  headParts.push({ geo: new THREE.BoxGeometry(0.02, 0.2, 0.04).rotateX(0.22).translate(0.168, -0.05, 0.045), color: '#1e2530' });
  const head = new THREE.Mesh(mergeParts(headParts), mat);
  head.castShadow = true;
  head.position.set(0, 0.81, 0.01);
  upper.add(head);

  // Arms: shoulder -> elbow -> glove (+ pole for skiers)
  const arms = [];
  const elbows = [];
  const poles = [];
  for (const sx of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(sx * 0.27, 0.5, 0);
    upper.add(shoulder);
    const armParts = [];
    armParts.push({ geo: new THREE.SphereGeometry(0.1, 9, 7).scale(1.05, 0.95, 1.0).translate(sx * 0.005, 0.005, 0), color: jacket });
    armParts.push({ geo: new THREE.BoxGeometry(0.11, 0.035, 0.15).translate(sx * 0.01, -0.075, 0), color: jacketDark });
    armParts.push({ geo: new THREE.CapsuleGeometry(0.066, 0.16, 3, 8).translate(0, -0.15, 0), color: jacket });
    const armMesh = new THREE.Mesh(mergeParts(armParts), mat);
    armMesh.castShadow = true;
    shoulder.add(armMesh);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.27, 0);
    shoulder.add(elbow);
    const foreParts = [];
    foreParts.push({ geo: new THREE.SphereGeometry(0.062, 8, 6).translate(0, 0, 0), color: jacketDark });
    foreParts.push({ geo: new THREE.CapsuleGeometry(0.058, 0.15, 3, 8).translate(0, -0.13, 0), color: jacket });
    foreParts.push({ geo: new THREE.CylinderGeometry(0.062, 0.068, 0.07, 8).translate(0, -0.225, 0), color: jacketDark });
    // glove: cuff, palm, fingers and thumb
    foreParts.push({ geo: new THREE.SphereGeometry(0.07, 9, 7).scale(1.05, 1.18, 1.3).translate(0, -0.285, 0.018), color: glove });
    foreParts.push({ geo: new THREE.BoxGeometry(0.095, 0.085, 0.075).translate(0, -0.325, 0.045), color: glove });
    foreParts.push({ geo: new THREE.CapsuleGeometry(0.024, 0.045, 2, 6).rotateZ(sx * -0.7).translate(sx * -0.05, -0.29, 0.045), color: glove });
    foreParts.push({ geo: new THREE.BoxGeometry(0.11, 0.022, 0.085).translate(0, -0.25, 0.02), color: accent });
    const forearm = new THREE.Mesh(mergeParts(foreParts), mat);
    forearm.castShadow = true;
    elbow.add(forearm);

    let pole = null;
    if (!isBoard) {
      pole = createPole({ length: 1.12, gripColor: '#e8783c' });
      pole.position.set(sx * 0.02, -0.3, 0.03);
      pole.rotation.x = 0.38;
      pole.rotation.z = sx * -0.08;
      elbow.add(pole);
    }
    arms.push(shoulder);
    elbows.push(elbow);
    poles.push(pole);
  }

  return { root, body, upper, gear, legs, knees, arms, elbows, poles, head, stanceYaw };
}

const MAX_GUESTS = 150;
const FIRST_NAMES = ['Mia', 'Leo', 'Nora', 'Finn', 'Ava', 'Oscar', 'Lena', 'Hugo', 'Ivy', 'Theo', 'Maya', 'Eli', 'Clara', 'Max', 'Ruby', 'Jonas', 'Elsa', 'Sam', 'Iris', 'Nico', 'Freya', 'Milo', 'Zoe', 'Arlo', 'Tess', 'Remy', 'Greta', 'Kai', 'Lola', 'Otto'];
const LAST_NAMES = ['Bakker', 'Lindqvist', 'Moreau', 'Keller', 'Novak', 'Hansen', 'Rossi', 'Berg', 'Vogel', 'Sato', 'Fischer', 'Larsen', 'Duval', 'Weiss', 'Pohl', 'Meyer', 'Bauer', 'Klein', 'Huber', 'Roth'];
const HOMES = ['Innsbruck', 'Chamonix', 'Zermatt', 'Banff', 'Aspen', 'St. Moritz', 'Whistler', 'Cortina', 'Niseko', 'Rovaniemi', 'Lillehammer', 'Annecy'];
const SNACKS = ['hot cocoa', 'cinnamon roll', 'pepperoni pizza', 'maple cookie', 'spiced cider', 'cheese fondue', 'blueberry muffin', 'warm pretzel'];
const DREAMS = ['to nail a 360', 'to ski every black run', 'to see sunrise from the summit', 'to win the pond hockey cup', 'to open a tiny bakery', 'to ride first chair every morning', 'to make a snow angel on every run', 'to beat the lift operator at chess'];
const PERSONALITIES = ['Sunny', 'Shy', 'Bubbly', 'Thoughtful', 'Adventurous', 'Cozy', 'Chatty', 'Calm'];
const RUN_SPEEDS = { green: 7.4, blue: 9.0, red: 10.4, black: 11.8 };
const WALK_SPEED = 3.0;

let nextGuestId = 1;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export class GuestManager {
  constructor(scene, runManager, liftManager = null, pathManager = null) {
    this.scene = scene;
    this.runManager = runManager;
    this.liftManager = liftManager;
    this.pathManager = pathManager;
    this.guests = [];
    this.active = 0;
    this.targetCount = 0;
    this._tmp = new THREE.Vector3();
    this._tmp2 = new THREE.Vector3();
    this._routeSig = '';
    this._routeCache = new Map();
    this.variantInstances = new Map();
    this._dummy = new THREE.Object3D();
    // Yaw first, then pitch/roll in the guest's own frame so edge lean is
    // always across the direction of travel.
    this._dummy.rotation.order = 'YXZ';
    this._shadowDummy = new THREE.Object3D();
    this._cabinDummy = new THREE.Object3D();
    this._seatVec = new THREE.Vector3();
    this.modifiers = { staffBonus: 0, cabinBoarding: 0 };

    // Soft contact shadows under every guest so nobody looks like they float.
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    shadowGeo.rotateX(-Math.PI / 2);
    this.shadowMesh = new THREE.InstancedMesh(
      shadowGeo,
      new THREE.MeshBasicMaterial({
        map: makeSoftCircleTexture(64),
        color: 0x1c2734,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
      MAX_GUESTS
    );
    this.shadowMesh.count = 0;
    this.shadowMesh.visible = false;
    this.shadowMesh.frustumCulled = false;
    this.shadowMesh.renderOrder = 1;
    this.shadowMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.shadowMesh);

    // Powder spray kicked up by carving guests.
    this.sprayCount = 240;
    this.sprayPos = new Float32Array(this.sprayCount * 3).fill(-9999);
    this.sprayVel = new Float32Array(this.sprayCount * 3);
    this.sprayLife = new Float32Array(this.sprayCount);
    this.sprayGeo = new THREE.BufferGeometry();
    this.sprayGeo.setAttribute('position', new THREE.BufferAttribute(this.sprayPos, 3));
    this.spray = new THREE.Points(
      this.sprayGeo,
      new THREE.PointsMaterial({
        map: makeSoftCircleTexture(48),
        color: 0xffffff,
        size: 0.55,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    this.spray.frustumCulled = false;
    this.scene.add(this.spray);
    this._sprayCursor = 0;
    this._sprayAccum = 0;
  }

  getVariantInstance(hasBoard, variant) {
    const key = `${hasBoard ? 'b' : 's'}-${variant}`;
    let inst = this.variantInstances.get(key);
    if (!inst) {
      const geo = getPersonGeometry(hasBoard, variant);
      if (!geo.attributes.aPose) {
        geo.setAttribute('aPose', new THREE.InstancedBufferAttribute(new Float32Array(MAX_GUESTS * 4), 4));
        geo.setAttribute('aPose2', new THREE.InstancedBufferAttribute(new Float32Array(MAX_GUESTS * 4), 4));
        geo.setAttribute('aPose3', new THREE.InstancedBufferAttribute(new Float32Array(MAX_GUESTS * 4), 4));
        geo.attributes.aPose.setUsage(THREE.DynamicDrawUsage);
        geo.attributes.aPose2.setUsage(THREE.DynamicDrawUsage);
        geo.attributes.aPose3.setUsage(THREE.DynamicDrawUsage);
      }
      const mesh = new THREE.InstancedMesh(geo, hasBoard ? personMatBoard : personMatSki, MAX_GUESTS);
      mesh.count = 0;
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.userData.variantKey = key;
      this.scene.add(mesh);
      inst = { mesh, activeGuests: [] };
      this.variantInstances.set(key, inst);
    }
    return inst;
  }

  setTarget(count) {
    this.targetCount = Math.max(0, Math.min(MAX_GUESTS, Math.round(count)));
  }

  renderGuests() {
    for (const inst of this.variantInstances.values()) inst.activeGuests.length = 0;
    for (const g of this.guests) {
      if (!g.active) continue;
      const inst = this.variantInstances.get(g.variantKey);
      if (inst) inst.activeGuests.push(g);
    }
    const dummy = this._dummy;
    for (const inst of this.variantInstances.values()) {
      const list = inst.activeGuests;
      const mesh = inst.mesh;
      const n = list.length;
      mesh.count = n;
      mesh.visible = n > 0;
      if (n === 0) continue;
      const poseAttr = mesh.geometry.attributes.aPose;
      const pose2Attr = mesh.geometry.attributes.aPose2;
      const pose3Attr = mesh.geometry.attributes.aPose3;
      const poseArr = poseAttr.array;
      const pose2Arr = pose2Attr.array;
      const pose3Arr = pose3Attr.array;
      for (let i = 0; i < n; i++) {
        const g = list[i];
        dummy.position.set(g.x, g.renderY ?? g.y + 0.02, g.z);
        dummy.rotation.set(g.renderPitch ?? 0, g.yaw, g.renderRoll ?? 0);
        const sy = g.renderScaleY ?? g.scale;
        dummy.scale.set(g.scale, sy, g.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        const a = g.anim;
        const o = i * 4;
        if (a) {
          poseArr[o] = a.armL;
          poseArr[o + 1] = a.armR;
          poseArr[o + 2] = a.legL;
          poseArr[o + 3] = a.legR;
          pose2Arr[o] = a.lean;
          pose2Arr[o + 1] = a.tuck;
          pose2Arr[o + 2] = a.twist;
          pose2Arr[o + 3] = a.armOut;
          pose3Arr[o] = a.gearY || 0;
          pose3Arr[o + 1] = a.gearZ || 0;
          pose3Arr[o + 2] = a.gearScale == null ? 1 : a.gearScale;
          pose3Arr[o + 3] = 0;
        } else {
          poseArr[o] = poseArr[o + 1] = poseArr[o + 2] = poseArr[o + 3] = 0;
          pose2Arr[o] = pose2Arr[o + 1] = pose2Arr[o + 2] = pose2Arr[o + 3] = 0;
          pose3Arr[o] = 0;
          pose3Arr[o + 1] = 0;
          pose3Arr[o + 2] = 1;
          pose3Arr[o + 3] = 0;
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
      poseAttr.needsUpdate = true;
      pose2Attr.needsUpdate = true;
      pose3Attr.needsUpdate = true;
    }

    // Contact shadows under grounded guests (not on suspended chair/cabin riders).
    const sd = this._shadowDummy;
    let sc = 0;
    for (const g of this.guests) {
      if (!g.active) continue;
      const lift = g.lift;
      if (g.state === 'lift' && lift && LIFT_BOARDABLE.has(lift.type)) continue;
      const y = (g.renderY ?? g.y + 0.02) + 0.035;
      let sx = 0.72;
      let sz = 0.72;
      if (g.state === 'ski') {
        sx = 0.78;
        sz = g.hasBoard ? 1.55 : 1.7;
      } else if (g.state === 'lift') {
        sx = 0.66;
        sz = 0.8;
      }
      sd.position.set(g.x, y, g.z);
      sd.rotation.set(0, g.yaw, 0);
      sd.scale.set(sx, 1, sz);
      sd.updateMatrix();
      this.shadowMesh.setMatrixAt(sc++, sd.matrix);
    }
    this.shadowMesh.count = sc;
    this.shadowMesh.visible = sc > 0;
    if (sc > 0) this.shadowMesh.instanceMatrix.needsUpdate = true;
  }

  getLifts() {
    return this.liftManager ? this.liftManager.lifts : [];
  }

  invalidateRoutes() {
    this._routeSig = '';
    this._routeCache.clear();
  }

  pickRunAndLift(fromNode = 'hub', guest = null) {
    const openRuns = this.runManager.runs.filter((r) => r.open);
    if (openRuns.length === 0) return null;
    const lifts = this.getLifts().filter((l) => l.open);
    // Consider every run reachable from here; cost includes lifts, runs and any
    // transfer walks, so guests naturally chain lifts across the mountain.
    const candidates = [];
    for (const run of openRuns) {
      const route = this.planRouteToRun(run, fromNode);
      if (!route) continue;
      let cost = 0;
      for (const leg of route) cost += leg.weight ?? 10;
      candidates.push({ run, cost });
    }
    let run;
    if (candidates.length > 0) {
      const minCost = Math.min(...candidates.map((c) => c.cost));
      const roll = Math.random();
      if (candidates.length > 1 && roll < 0.3) {
        // Explore other parts of the mountain: pick uniformly among nearby runs,
        // preferring something different from the last run.
        const nearby = candidates.filter((c) => c.cost <= minCost * 2.4 + 70 && c.run.id !== guest?.lastRunId);
        const pool = nearby.length ? nearby : candidates;
        run = pool[Math.floor(Math.random() * pool.length)].run;
      } else if (candidates.length > 1 && roll < 0.42) {
        run = candidates[Math.floor(Math.random() * candidates.length)].run;
      } else {
        const weights = candidates.map((c) => {
          const repeat = guest && guest.lastRunId === c.run.id ? 0.35 : 1;
          return repeat / ((c.cost + 10) ** 1.8);
        });
        const total = weights.reduce((a, b) => a + b, 0);
        let r = Math.random() * total;
        let idx = 0;
        for (let i = 0; i < candidates.length; i++) {
          r -= weights[i];
          idx = i;
          if (r <= 0) break;
        }
        run = candidates[idx].run;
      }
    } else {
      run = openRuns[Math.floor(Math.random() * openRuns.length)];
    }
    let lift = lifts.find((l) => l.id === run.startLiftId) || null;
    if (!lift) {
      let bestD = Infinity;
      for (const l of lifts) {
        const d = Math.hypot(l.top.x - run.samples[0].x, l.top.z - run.samples[0].z);
        if (d < bestD && d <= LIFT_TOP_RADIUS) {
          bestD = d;
          lift = l;
        }
      }
    }
    return { run, lift };
  }

  routeSignature() {
    let sig = '';
    for (const l of this.getLifts()) {
      sig += `${l.id}:${l.type}:${l.open ? 1 : 0}:${Math.round(l.base.x)},${Math.round(l.base.z)},${Math.round(l.top.x)},${Math.round(l.top.z)};`;
    }
    sig += '|';
    for (const r of this.runManager.runs) {
      const first = r.samples[0];
      const last = r.samples[r.samples.length - 1];
      sig += `${r.id}:${r.open ? 1 : 0}:${r.startLiftId}:${Math.round(first.x)},${Math.round(first.z)},${Math.round(last.x)},${Math.round(last.z)};`;
    }
    return sig;
  }

  /**
   * Directed resort graph: village hub -> walk to lift base -> ride lift ->
   * ski run -> walk to next lift base -> ... -> target run start.
   */
  buildGraph() {
    const lifts = this.getLifts().filter((l) => l.open);
    const runs = this.runManager.runs.filter((r) => r.open);
    const hub = { x: 0, z: 135 };
    const adj = new Map();
    const addNode = (id) => {
      if (!adj.has(id)) adj.set(id, []);
    };
    const addEdge = (from, to, weight, leg) => {
      addNode(from);
      addNode(to);
      leg.weight = weight;
      adj.get(from).push({ to, weight, leg });
    };
    addNode('hub');
    for (const l of lifts) {
      addNode(`lb${l.id}`);
      addNode(`lt${l.id}`);
    }
    // Hiking uphill from the village is exhausting, so mid-mountain lift bases
    // are expensive to reach on foot. Guests much prefer riding a lower lift and
    // skiing a connecting run to the next base — that is how lift chains work.
    // The costly walk stays as a fallback so no lift is ever unreachable.
    const hubHeight = heightAt(hub.x, hub.z);
    for (const l of lifts) {
      const dHub = Math.hypot(l.base.x - hub.x, l.base.z - hub.z);
      const climb = Math.max(0, heightAt(l.base.x, l.base.z) - hubHeight);
      const hubWalkWeight = dHub / WALK_SPEED + 0.4 + climb * 10;
      addEdge('hub', `lb${l.id}`, hubWalkWeight, {
        type: 'walk', x: l.base.x + 2.2, z: l.base.z + 3.2, lift: l,
      });
      addEdge(`lb${l.id}`, 'hub', dHub / WALK_SPEED, { type: 'walk', x: hub.x, z: hub.z });
      addEdge(`lb${l.id}`, `lt${l.id}`, liftTravelTime(l) * 1.15 + 0.6, { type: 'lift', lift: l });
    }
    // Station transfers: step off at a lift top and walk across to another
    // lift's base (e.g. a mid-mountain transfer station), or walk between
    // adjacent base stations. Without these, a lift based higher up the
    // mountain can only be reached by hiking all the way from the village.
    for (const a of lifts) {
      for (const b of lifts) {
        if (a === b) continue;
        const topToBase = Math.hypot(b.base.x - a.top.x, b.base.z - a.top.z);
        const climbTB = Math.max(0, heightAt(b.base.x, b.base.z) - heightAt(a.top.x, a.top.z));
        if (topToBase <= 340 && climbTB <= 45) {
          addEdge(`lt${a.id}`, `lb${b.id}`, topToBase / WALK_SPEED + 0.4 + climbTB * 5, {
            type: 'walk', x: b.base.x + 2.2, z: b.base.z + 3.2, lift: b,
          });
        }
        const baseToBase = Math.hypot(b.base.x - a.base.x, b.base.z - a.base.z);
        const climbBB = Math.max(0, heightAt(b.base.x, b.base.z) - heightAt(a.base.x, a.base.z));
        if (baseToBase <= 140 && climbBB <= 16) {
          addEdge(`lb${a.id}`, `lb${b.id}`, baseToBase / WALK_SPEED + 0.4 + climbBB * 6, {
            type: 'walk', x: b.base.x + 2.2, z: b.base.z + 3.2, lift: b,
          });
        }
      }
    }
    const runStartNode = new Map();
    for (const r of runs) {
      let bestLift = null;
      let bestD = Infinity;
      for (const l of lifts) {
        const d = Math.hypot(l.top.x - r.samples[0].x, l.top.z - r.samples[0].z);
        if (l.id === r.startLiftId && d <= LIFT_TOP_RADIUS + 2) {
          bestLift = l;
          bestD = d;
          break;
        }
        if (d < bestD && d <= LIFT_TOP_RADIUS) {
          bestD = d;
          bestLift = l;
        }
      }
      if (!bestLift) continue;
      const startId = `lt${bestLift.id}`;
      const end = r.samples[r.samples.length - 1];
      const endId = `re${r.id}`;
      addNode(endId);
      runStartNode.set(r.id, startId);
      addEdge(startId, endId, r.length / (RUN_SPEEDS[r.difficulty] ?? 8) + 0.4, { type: 'run', run: r });
      const endHeight = heightAt(end.x, end.z);
      for (const l of lifts) {
        const d = Math.hypot(l.base.x - end.x, l.base.z - end.z);
        const climb = Math.max(0, heightAt(l.base.x, l.base.z) - endHeight);
        // Transfer walk to another lift base across the same or a slightly
        // higher base area (e.g. ski out of a run and walk to the next lift).
        if (d <= 340 && climb <= 70) {
          addEdge(endId, `lb${l.id}`, d / WALK_SPEED + 0.4 + climb * 4, {
            type: 'walk', x: l.base.x + 2.2, z: l.base.z + 3.2, lift: l,
          });
        }
      }
      // Always allow walking back to the village hub from a run end.
      const dHub = Math.hypot(hub.x - end.x, hub.z - end.z);
      const climbHub = Math.max(0, hubHeight - endHeight);
      addEdge(endId, 'hub', dHub / WALK_SPEED + 0.4 + climbHub * 3, { type: 'walk', x: hub.x, z: hub.z });
    }
    return { adj, runStartNode };
  }

  planRouteToRun(targetRun, fromNode = 'hub') {
    if (!targetRun) return null;
    const sig = this.routeSignature();
    if (sig !== this._routeSig) {
      this._routeSig = sig;
      this._routeCache.clear();
    }
    const cacheKey = `${fromNode}|${targetRun.id}`;
    if (this._routeCache.has(cacheKey)) return this._routeCache.get(cacheKey);

    const { adj, runStartNode } = this.buildGraph();
    const targetNode = runStartNode.get(targetRun.id);
    if (!targetNode) {
      this._routeCache.set(cacheKey, null);
      return null;
    }
    if (!adj.has(fromNode)) fromNode = 'hub';

    // Small graph (a few dozen nodes), so a compact Dijkstra is plenty fast.
    const dist = new Map([[fromNode, 0]]);
    const prev = new Map();
    const unvisited = new Set(adj.keys());
    unvisited.add(fromNode);
    unvisited.add(targetNode);
    while (unvisited.size) {
      let u = null;
      let best = Infinity;
      for (const id of unvisited) {
        const d = dist.get(id);
        if (d !== undefined && d < best) {
          best = d;
          u = id;
        }
      }
      if (u === null) break;
      unvisited.delete(u);
      if (u === targetNode) break;
      for (const edge of adj.get(u) || []) {
        const nd = best + edge.weight;
        if (nd < (dist.get(edge.to) ?? Infinity)) {
          dist.set(edge.to, nd);
          prev.set(edge.to, { from: u, edge });
        }
      }
    }
    if (!dist.has(targetNode)) {
      this._routeCache.set(cacheKey, null);
      return null;
    }
    const path = [];
    let cur = targetNode;
    while (cur !== fromNode) {
      const p = prev.get(cur);
      if (!p) break;
      path.push(p.edge.leg);
      cur = p.from;
    }
    path.reverse();
    const targetWeight = targetRun.length / (RUN_SPEEDS[targetRun.difficulty] ?? 8) + 0.4;
    path.push({ type: 'run', run: targetRun, target: true, weight: targetWeight });
    this._routeCache.set(cacheKey, path);
    return path;
  }

  assignRoute(g, targetRun, fromNode = null) {
    const startNode = fromNode || g.atNode || 'hub';
    const route = this.planRouteToRun(targetRun, startNode);
    if (!route || route.length === 0) return false;
    g.route = route.slice();
    g.routeIndex = 0;
    g.targetRun = targetRun;
    g.favoriteRun = targetRun;
    this.startLeg(g);
    return true;
  }

  startLeg(g) {
    if (!g.route || g.routeIndex >= g.route.length) {
      this.finishRoute(g);
      return;
    }
    const leg = g.route[g.routeIndex];
    if (leg.type === 'walk') {
      if (leg.lift && (!this.getLifts().includes(leg.lift) || !leg.lift.open)) {
        this.abortToVillage(g);
        return;
      }
      this.removeFromQueue(g);
      g.state = 'walk';
      g.lift = null;
      g.run = null;
      g.targetX = leg.x;
      g.targetZ = leg.z;
      g.wanderBuilding = null;
      // Follow player-built footpaths when they offer a sensible route.
      g.walkQueue = this.pathManager ? this.pathManager.findWalkRoute(g.x, g.z, leg.x, leg.z) || [] : [];
    } else if (leg.type === 'lift') {
      if (!this.getLifts().includes(leg.lift) || !leg.lift.open) {
        this.abortToVillage(g);
        return;
      }
      // Walk to the base station and join its queue; attendants load cabins in turn.
      this.joinQueue(g, leg.lift);
    } else if (leg.type === 'run') {
      this.removeFromQueue(g);
      const run = leg.run;
      if (!run || !this.runManager.runs.includes(run) || !run.open) {
        this.abortToVillage(g);
        return;
      }
      g.state = 'ski';
      g.run = run;
      g.lastRunId = run.id;
      g.lift = null;
      g.walkQueue = [];
      g.liftChair = null;
      g.liftLastT = null;
      g.dist = leg.target ? 2 + Math.random() * 5 : 0;
      g.speed = this.speedFor(run);
      g.baseSpeed = g.speed;
      g.carveT = 0;
      g.carvePhase = Math.random() * Math.PI * 2;
      g.turnFreq = 0.95 + Math.random() * 0.5;
      g.carveAmp = 0.56 + Math.random() * 0.12;
      const lim = runLateralLimits(run, g.dist);
      const maxLat = Math.max(0.4, Math.min(lim.left, lim.right) - 1.2);
      g.lateral = (Math.random() * 2 - 1) * maxLat;
      const p = sampleRunPoint(run, g.dist, g.lateral);
      g.x = p.x;
      g.z = p.z;
      g.y = p.y + RUN_SURFACE_Y;
      g.yaw = Math.atan2(p.tx, p.tz);
      g.renderY = g.y + 0.005;
      g.renderPitch = 0;
      g.renderRoll = 0;
      g.renderScaleY = g.scale;
    }
  }

  advanceLeg(g) {
    if (!g.route) {
      this.finishRoute(g);
      return;
    }
    g.routeIndex++;
    if (g.routeIndex < g.route.length) this.startLeg(g);
    else this.finishRoute(g);
  }

  finishRoute(g) {
    // Remember where this run dropped the guest so the next route can start
    // from the lift base at the run's end instead of hiking back to the village.
    const endedRun = g.run;
    g.atNode = endedRun && this.runManager.runs.includes(endedRun) ? `re${endedRun.id}` : null;
    this.removeFromQueue(g);
    g.route = null;
    g.routeIndex = 0;
    g.targetRun = null;
    g.run = null;
    g.lift = null;
    g.walkQueue = [];
    g.liftChair = null;
    g.liftLastT = null;
    g.state = 'village';
    g.renderY = g.y + 0.02;
    g.renderPitch = 0;
    g.renderRoll = 0;
    g.renderScaleY = g.scale;
    g.wanderTimer = 0.25 + Math.random() * 0.6;
    this.pickWanderTarget(g);
  }

  abortToVillage(g) {
    this.removeFromQueue(g);
    g.atNode = null;
    g.route = null;
    g.routeIndex = 0;
    g.targetRun = null;
    g.run = null;
    g.lift = null;
    g.walkQueue = [];
    g.liftChair = null;
    g.liftLastT = null;
    g.state = 'village';
    g.y = heightAt(g.x, g.z);
    g.renderY = g.y + 0.02;
    g.renderPitch = 0;
    g.renderRoll = 0;
    g.renderScaleY = g.scale;
    g.wanderTimer = 0.4 + Math.random() * 0.8;
    this.pickWanderTarget(g);
  }

  spawnGuest() {
    let g = this.guests.find((x) => !x.active);
    if (!g) {
      if (this.guests.length >= MAX_GUESTS) return null;
      const variant = this.guests.length % JACKETS.length;
      const hasBoard = Math.random() < 0.45;
      const variantKey = `${hasBoard ? 'b' : 's'}-${variant}`;
      this.getVariantInstance(hasBoard, variant);
      g = { hasBoard, variant, variantKey, active: false };
      this.guests.push(g);
    }
    g.id = nextGuestId++;
    g.name = `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
    g.home = pick(HOMES);
    g.age = 18 + Math.floor(Math.random() * 44);
    g.personality = pick(PERSONALITIES);
    g.snack = pick(SNACKS);
    g.dream = pick(DREAMS);
    g.active = true;
    g.phase = Math.random() * Math.PI * 2;
    g.scale = 0.94 + Math.random() * 0.14;
    g.lateral = (Math.random() * 2 - 1) * 2.4;
    g.runsSkied = 0;
    g.liftsRidden = 0;
    g.falls = 0;
    g.favoriteRun = null;
    g.lastRunId = null;
    g.atNode = null;
    g.route = null;
    g.routeIndex = 0;
    g.targetRun = null;
    g.wanderBuilding = null;
    g.walkQueue = [];
    g.liftChair = null;
    g.liftSeat = 0;
    g.liftLastT = null;
    g.renderPitch = 0;
    g.renderRoll = 0;
    g.renderScaleY = g.scale;
    g.carveT = 0;
    g.carvePhase = Math.random() * Math.PI * 2;
    g.turnFreq = 0.95 + Math.random() * 0.5;
    g.carveAmp = 0.56 + Math.random() * 0.12;
    g.baseSpeed = 8;
    g.anim = g.anim || { armL: 0, armR: 0, legL: 0, legR: 0, lean: 0, tuck: 0, twist: 0, armOut: 0, gearY: 0, gearZ: 0, gearScale: 1 };
    g.anim.armL = g.anim.armR = g.anim.legL = g.anim.legR = 0;
    g.anim.lean = g.anim.tuck = g.anim.twist = g.anim.armOut = 0;
    g.anim.gearY = g.anim.gearZ = 0;
    g.anim.gearScale = 1;

    g.queuedFor = null;
    g.queueTimer = 0;
    const openRuns = this.runManager.runs.filter((r) => r.open);
    // Most guests arrive through the village and ride lifts; the rest are already
    // out on the mountain so every run feels busy.
    const startOnRun = openRuns.length > 0 && Math.random() < 0.35;
    if (startOnRun) {
      // Guests already on the mountain are spread evenly across every open run,
      // including remote ones that are expensive to hike to from the village.
      const run = openRuns[Math.floor(Math.random() * openRuns.length)];
      g.state = 'ski';
      g.run = run;
      g.lastRunId = run.id;
      g.lift = null;
      g.targetRun = run;
      g.favoriteRun = run;
      g.dist = 8 + Math.random() * Math.max(4, Math.min(run.length * 0.55, 190, run.length - 35));
      g.speed = this.speedFor(run);
      g.baseSpeed = g.speed;
      const lim = runLateralLimits(run, g.dist);
      const maxLat = Math.max(0.4, Math.min(lim.left, lim.right) - 1.2);
      g.lateral = (Math.random() * 2 - 1) * maxLat;
      const p = sampleRunPoint(run, g.dist, g.lateral);
      g.x = p.x;
      g.z = p.z;
      g.y = p.y + RUN_SURFACE_Y;
      g.yaw = Math.atan2(p.tx, p.tz);
      g.renderY = g.y + 0.005;
    } else {
      g.state = 'village';
      g.run = null;
      g.lift = null;
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.random() * 30;
      g.x = Math.cos(ang) * rad;
      g.z = 132 + Math.sin(ang) * rad * 0.5;
      g.y = heightAt(g.x, g.z);
      g.yaw = Math.random() * Math.PI * 2;
      g.renderY = g.y + 0.02;
      g.wanderTimer = 0.5 + Math.random() * 1.4;
      this.pickWanderTarget(g);
      const choice = this.pickRunAndLift('hub', g);
      if (choice && Math.random() < 0.95) this.assignRoute(g, choice.run, 'hub');
    }
    this.active++;
    return g;
  }

  speedFor(run) {
    return (RUN_SPEEDS[run.difficulty] ?? 8) + (Math.random() - 0.5) * 1.6;
  }

  pickWanderTarget(g) {
    const buildings = window.__powderBuildings || [];
    g.wanderBuilding = null;
    const nearVillage = g.z > 92 && Math.hypot(g.x, g.z - 132) < 76;
    let tx;
    let tz;
    if (!nearVillage && g.atNode) {
      // Standing at a mid-mountain lift base after a run: stay nearby instead of
      // hiking back to the village before catching the next lift.
      const ang = Math.random() * Math.PI * 2;
      const rad = 1.5 + Math.random() * 4.5;
      tx = g.x + Math.cos(ang) * rad;
      tz = g.z + Math.sin(ang) * rad;
    } else if (!nearVillage) {
      // Aborted off a lift far from the village: head back to the hub.
      tx = (Math.random() * 2 - 1) * 6;
      tz = 130 + Math.random() * 6;
    } else if (buildings.length > 0 && Math.random() < 0.7) {
      const b = buildings[Math.floor(Math.random() * buildings.length)];
      g.wanderBuilding = b;
      const dx = 0 - b.x;
      const dz = 132 - b.z;
      const l = Math.hypot(dx, dz) || 1;
      const off = b.def.radius + 1.8 + Math.random() * 2.0;
      tx = b.x + (dx / l) * off + (Math.random() - 0.5) * 2.5;
      tz = b.z + (dz / l) * off + (Math.random() - 0.5) * 2.5;
    } else {
      tx = (Math.random() * 2 - 1) * 46;
      tz = 108 + Math.random() * 52;
    }
    if (((tx + 46) / 16) ** 2 + ((tz - 126) / 11) ** 2 < 1) {
      tx = -28;
      tz = 114;
    }
    g.targetX = tx;
    g.targetZ = tz;
    g.walkQueue = this.pathManager ? this.pathManager.findWalkRoute(g.x, g.z, tx, tz) || [] : [];
  }

  onRunRemoved(run) {
    this.invalidateRoutes();
    for (const g of this.guests) {
      if (!g.active) continue;
      const routeUses = g.route?.some((leg) => leg.type === 'run' && leg.run === run);
      if (g.run === run || routeUses) this.abortToVillage(g);
    }
  }

  getGuestInfo(g) {
    let activity = 'Strolling through the village';
    if (g.state === 'walk') {
      const leg = g.route?.[g.routeIndex];
      activity = leg?.lift ? `Walking to ${leg.lift.name}` : 'Walking across the resort';
    } else if (g.state === 'queue') {
      const idx = (g.lift?.queue || []).indexOf(g);
      activity = `Waiting in line for ${g.lift?.name || 'a cabin lift'}${idx >= 0 ? ` (#${idx + 1})` : ''}`;
    } else if (g.state === 'lift') {
      activity = `Riding ${g.lift?.name || 'the lift'} in a cabin`;
    } else if (g.state === 'ski') {
      activity = `${g.hasBoard ? 'Snowboarding' : 'Skiing'} ${g.run?.name || 'a run'}`;
    } else if (g.wanderBuilding) {
      activity = `Visiting ${g.wanderBuilding.def.name}`;
    }
    const mood = g.state === 'ski' ? '🤩' : g.state === 'lift' ? '😊' : g.state === 'queue' ? '🙂' : g.state === 'walk' ? '🙂' : '😌';
    const routeLifts = g.route ? g.route.filter((leg) => leg.type === 'lift').length : 0;
    return {
      id: g.id,
      name: g.name,
      home: g.home,
      age: g.age,
      personality: g.personality,
      style: g.hasBoard ? 'Snowboard' : 'Skis',
      mood,
      activity,
      favoriteRun: g.favoriteRun?.name || 'Still exploring',
      runsSkied: g.runsSkied,
      liftsRidden: g.liftsRidden,
      falls: g.falls,
      snack: g.snack,
      dream: g.dream,
      routeLifts,
      routeStep: g.route ? `${g.routeIndex + 1}/${g.route.length}` : null,
    };
  }

  countOnLift(lift) {
    let n = 0;
    for (const g of this.guests) {
      if (g.active && g.state === 'lift' && g.lift === lift) n++;
    }
    return n;
  }

  countInQueue(lift) {
    let n = 0;
    for (const g of lift.queue || []) {
      if (g.active && g.state === 'queue' && g.lift === lift) n++;
    }
    return n;
  }

  setModifiers(mods) {
    this.modifiers.staffBonus = mods?.staffBonus || 0;
    this.modifiers.cabinBoarding = mods?.cabinBoarding || 0;
  }

  liftSeats(lift) {
    return LIFT_TYPES[lift.type]?.seats || 4;
  }

  /** Seconds between up-going cabins arriving at the base station. */
  liftInterval(lift) {
    const n = Math.max(2, lift.chairCount || 2);
    const up = Math.max(1, Math.floor(n / 2));
    return liftTravelTime(lift) / up;
  }

  /** Seconds one cabin occupies the boarding area — staff and cabin research speed this up. */
  liftLoadTime(lift) {
    const def = LIFT_TYPES[lift.type];
    const base = this.liftInterval(lift) * (def?.boardFactor ?? 2);
    const staff = Math.max(0, Math.min(STAFF_MAX, lift.staff || 0));
    const staffMult = 1 + staff * (1 + (this.modifiers.staffBonus || 0));
    const boardMult = 1 + (this.modifiers.cabinBoarding || 0);
    return base / staffMult / boardMult;
  }

  /** Cabins skipped when loading takes longer than the gap between arrivals. */
  liftMissedCabins(lift) {
    const interval = this.liftInterval(lift);
    const load = this.liftLoadTime(lift);
    return Math.max(1, Math.ceil(load / interval - 1e-6));
  }

  liftQueueInfo(lift) {
    const queue = this.countInQueue(lift);
    const seats = this.liftSeats(lift);
    const interval = this.liftInterval(lift);
    const missed = this.liftMissedCabins(lift);
    const service = missed * interval;
    const wait = queue > 0 ? (queue / seats) * service : 0;
    return {
      queue,
      wait,
      seats,
      staff: lift.staff || 0,
      loadTime: this.liftLoadTime(lift),
      interval,
      throughput: seats / service,
      missed,
    };
  }

  /** World position of a spot in a lift's queue line (front = 0). */
  queueSlot(lift, index, out) {
    const spacing = 0.82;
    // Player-built queue line (poles + rope) takes priority over the default lane.
    if (this.pathManager && this.pathManager.queueSlot(lift, index, spacing, out)) return out;
    const dx = lift.top.x - lift.base.x;
    const dz = lift.top.z - lift.base.z;
    const l = Math.hypot(dx, dz) || 1;
    const tx = dx / l;
    const tz = dz / l;
    const rx = tz;
    const rz = -tx;
    const x = lift.base.x - tx * 3.8 + rx * 2.4 - tx * (index * spacing);
    const z = lift.base.z - tz * 3.8 + rz * 2.4 - tz * (index * spacing);
    return out.set(x, 0, z);
  }

  removeFromQueue(g) {
    const lift = g.queuedFor || (g.state === 'queue' ? g.lift : null);
    if (!lift) return;
    const q = lift.queue;
    if (q) {
      const i = q.indexOf(g);
      if (i >= 0) q.splice(i, 1);
    }
    g.queuedFor = null;
  }

  joinQueue(g, lift) {
    if (!lift.queue) lift.queue = [];
    if (g.queuedFor === lift && lift.queue.includes(g)) {
      g.state = 'queue';
      g.lift = lift;
      return;
    }
    this.removeFromQueue(g);
    g.state = 'queue';
    g.lift = lift;
    g.run = null;
    g.walkQueue = [];
    g.liftChair = null;
    g.liftSeat = 0;
    g.liftLastT = null;
    g.queuedFor = lift;
    g.queueTimer = 0;
    g.rideDuration = liftTravelTime(lift);
    lift.queue.push(g);
  }

  clearLiftQueue(lift) {
    const q = [...(lift.queue || [])];
    lift.queue = [];
    for (const g of q) {
      if (g.queuedFor === lift) g.queuedFor = null;
      if (g.active && g.state === 'queue' && g.lift === lift) this.abortToVillage(g);
    }
  }

  onLiftUpgraded(lift) {
    // Riders on the old cabin layout step back into the queue for the new cabins.
    if (!lift.queue) lift.queue = [];
    for (const g of this.guests) {
      if (!g.active || g.lift !== lift) continue;
      if (g.state === 'lift') {
        g.state = 'queue';
        g.liftChair = null;
        g.liftSeat = 0;
        g.liftLastT = null;
        g.queuedFor = lift;
        if (!lift.queue.includes(g)) lift.queue.push(g);
      }
    }
    lift.boardCooldown = 0;
  }

  /** Current progress (0..1) of a cabin instance along the up cable. */
  getLiftChairT(lift, chairIndex, elapsed) {
    const n = lift.chairCount || 1;
    const speedT = 1 / liftTravelTime(lift);
    return (((lift.phase + elapsed * speedT + chairIndex / n) % 1) + 1) % 1;
  }

  /** Fill an arriving cabin with the next guests from the front of the queue. */
  boardCabin(lift, cabinIndex, elapsed) {
    const queue = lift.queue || (lift.queue = []);
    const seats = this.liftSeats(lift);
    let boarded = 0;
    while (boarded < seats && queue.length) {
      const g = queue.shift();
      if (!g || !g.active || g.state !== 'queue' || g.lift !== lift) continue;
      g.state = 'lift';
      g.lift = lift;
      g.liftChair = cabinIndex;
      g.liftSeat = boarded;
      g.liftLastT = null;
      g.queuedFor = null;
      g.queueTimer = 0;
      g.rideDuration = liftTravelTime(lift);
      boarded++;
    }
    return boarded;
  }

  updateLiftBoarding(dt, elapsed) {
    for (const lift of this.getLifts()) {
      if (!lift.queue) lift.queue = [];
      if (lift.boardCooldown > 0) lift.boardCooldown = Math.max(0, lift.boardCooldown - dt);
      const queue = lift.queue;
      if (!lift.open || !queue.length) continue;
      for (let i = queue.length - 1; i >= 0; i--) {
        const g = queue[i];
        if (!g.active || g.state !== 'queue' || g.lift !== lift) queue.splice(i, 1);
      }
      if (!queue.length || lift.boardCooldown > 0) continue;
      const n = lift.chairCount || 0;
      if (!n || !lift.curve) continue;
      const travel = liftTravelTime(lift);
      const win = Math.min(0.09, 1.4 / travel);
      let cabin = -1;
      for (let i = 0; i < n; i += 2) {
        const t = this.getLiftChairT(lift, i, elapsed);
        if (t <= win) {
          cabin = i;
          break;
        }
      }
      if (cabin < 0) continue;
      const boarded = this.boardCabin(lift, cabin, elapsed);
      if (boarded > 0) lift.boardCooldown = this.liftLoadTime(lift);
    }
  }

  updateSpray(dt) {
    const pos = this.sprayPos;
    const vel = this.sprayVel;
    const life = this.sprayLife;
    this._sprayAccum += dt * 55;
    while (this._sprayAccum >= 1) {
      this._sprayAccum -= 1;
      let chosen = null;
      for (let tries = 0; tries < 3; tries++) {
        const g = this.guests[Math.floor(Math.random() * this.guests.length)];
        if (!g || !g.active || g.state !== 'ski') continue;
        chosen = g;
        if (Math.abs(g.carveNorm || 0) > 0.25) break;
      }
      if (!chosen) continue;
      const g = chosen;
      const idx = this._sprayCursor;
      this._sprayCursor = (this._sprayCursor + 1) % this.sprayCount;
      const side = -(g.carveNorm || 0) * (g.hasBoard ? 0.55 : 0.4) + (Math.random() - 0.5) * 0.25;
      const back = 0.35 + Math.random() * 0.35;
      const sinY = Math.sin(g.yaw);
      const cosY = Math.cos(g.yaw);
      pos[idx * 3] = g.x + cosY * side - sinY * back;
      pos[idx * 3 + 1] = (g.y || 0) + 0.08;
      pos[idx * 3 + 2] = g.z - sinY * side - cosY * back;
      vel[idx * 3] = cosY * side * 2.6 - sinY * (1.4 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.8;
      vel[idx * 3 + 1] = 0.9 + Math.random() * 1.4;
      vel[idx * 3 + 2] = -sinY * side * 2.6 - cosY * (1.4 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.8;
      life[idx] = 0.35 + Math.random() * 0.4;
    }
    for (let i = 0; i < this.sprayCount; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      if (life[i] <= 0) {
        pos[i * 3 + 1] = -9999;
        continue;
      }
      vel[i * 3 + 1] -= 5.5 * dt;
      pos[i * 3] += vel[i * 3] * dt;
      pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
      pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
    }
    this.sprayGeo.attributes.position.needsUpdate = true;
  }

  update(dt, elapsed) {
    while (this.active < this.targetCount) {
      if (!this.spawnGuest()) break;
    }
    while (this.active > this.targetCount) {
      for (let i = this.guests.length - 1; i >= 0; i--) {
        const g = this.guests[i];
        if (g.active) {
          g.active = false;
          this.active--;
          break;
        }
      }
    }

    for (const g of this.guests) {
      if (!g.active) continue;
      if (g.anim) {
        g.anim.gearY = 0;
        g.anim.gearZ = 0;
        g.anim.gearScale = 1;
      }
      if (g.state === 'ski') {
        const run = g.run;
        if (!run || !this.runManager.runs.includes(run) || !run.open) {
          this.abortToVillage(g);
          continue;
        }
        g.carveT = (g.carveT || 0) + dt * (g.turnFreq || 1.1);
        const theta = g.carveT + (g.carvePhase || 0);
        // Rhythmic S-turns: a dominant carve plus a slower line-drift component.
        // Clamp to the real net boundary so guests stay inside tight inside turns.
        const lim = runLateralLimits(run, g.dist);
        const maxLat = Math.max(0.6, Math.min(lim.left, lim.right) - 1.6);
        const amp = maxLat * (g.carveAmp || 0.62);
        const lat = clamp(
          Math.sin(theta) * amp + Math.sin(theta * 0.47 + g.carvePhase * 1.7) * maxLat * 0.16,
          -maxLat,
          maxLat
        );
        // Speed ebbs through the apex of each turn and rises on the exit.
        const targetSpeed = (g.baseSpeed || g.speed) * (1 + 0.12 * Math.sin(theta * 0.47 + g.carvePhase) - 0.07 * Math.abs(Math.cos(theta)));
        g.speed += (targetSpeed - g.speed) * Math.min(1, dt * 3.0);
        g.dist += g.speed * dt;
        if (g.dist >= run.length) {
          const end = run.samples[run.samples.length - 1];
          g.x = end.x;
          g.z = end.z;
          g.y = heightAt(end.x, end.z);
          g.runsSkied++;
          if (g.route) this.advanceLeg(g);
          else this.finishRoute(g);
          g.renderY = g.y + 0.02;
          g.renderPitch = 0;
          g.renderRoll = 0;
          g.renderScaleY = g.scale;
          continue;
        }
        // Derivative of the carved line gives the real heading across the fall line.
        const dLat = Math.cos(theta) * amp + Math.cos(theta * 0.47 + g.carvePhase * 1.7) * maxLat * 0.16 * 0.47;
        const latSlope = dLat / Math.max(2.2, g.speed);
        const p = sampleRunPoint(run, g.dist, lat);
        const targetYaw = Math.atan2(p.tx + p.tz * latSlope, p.tz - p.tx * latSlope);
        let dy = targetYaw - g.yaw;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        g.yaw += dy * Math.min(1, dt * 9);
        g.x = p.x;
        g.z = p.z;
        g.y = p.y + RUN_SURFACE_Y;
        const carveNorm = clamp(latSlope * 2.8, -1, 1);
        g.carveNorm = carveNorm;
        const board = g.hasBoard;
        // Alternating pole-plant / weight-shift rhythm on top of the carve.
        const plant = Math.sin(theta * 2 + 0.6);
        const swing = Math.sin(theta + 0.5);
        const crouch = 0.04 + Math.abs(carveNorm) * (board ? 0.1 : 0.07) + (board ? 0.02 : 0) + Math.max(0, plant) * 0.018;
        g.renderY = g.y + 0.005 + Math.max(0, plant) * 0.012;
        g.renderPitch = (board ? 0.05 : 0.07) + Math.abs(carveNorm) * 0.05 + plant * 0.02;
        g.renderRoll = -carveNorm * (board ? 0.22 : 0.15) + plant * 0.03;
        g.renderScaleY = g.scale * (1 - crouch);
        const a = g.anim || (g.anim = { armL: 0, armR: 0, legL: 0, legR: 0, lean: 0, tuck: 0, twist: 0, armOut: 0 });
        if (board) {
          // Snowboarder: arms out for balance, shoulders counter-rotate, deep edge lean.
          a.armL = -0.3 + swing * 0.18;
          a.armR = -0.3 - swing * 0.18;
          a.legL = swing * 0.1;
          a.legR = -swing * 0.1;
          a.lean = -carveNorm * 0.44;
          a.tuck = 0.2 + Math.abs(carveNorm) * 0.16;
          a.twist = carveNorm * 0.26;
          a.armOut = 0.28 + Math.abs(carveNorm) * 0.18;
        } else {
          // Skier: rhythmic pole plants alternating left/right, upper body angulation.
          a.armL = -0.24 + swing * 0.42;
          a.armR = -0.24 - swing * 0.42;
          a.legL = swing * 0.06;
          a.legR = -swing * 0.06;
          a.lean = -carveNorm * 0.3;
          a.tuck = 0.14 + Math.abs(carveNorm) * 0.12;
          a.twist = carveNorm * 0.1;
          a.armOut = 0.12;
        }
      } else if (g.state === 'queue') {
        // Waiting in line beside the base station; moves up as guests board.
        const lift = g.lift;
        if (!lift || !this.getLifts().includes(lift) || !lift.open) {
          this.removeFromQueue(g);
          this.abortToVillage(g);
          continue;
        }
        const queue = lift.queue || (lift.queue = []);
        let idx = queue.indexOf(g);
        if (idx < 0) {
          queue.push(g);
          idx = queue.length - 1;
        }
        g.queuedFor = lift;
        this.queueSlot(lift, idx, this._tmp);
        const dx = this._tmp.x - g.x;
        const dz = this._tmp.z - g.z;
        const dist = Math.hypot(dx, dz);
        const moving = dist > 0.18;
        if (moving) {
          const speed = Math.min(WALK_SPEED * 1.25, 1.4 + dist * 2.2);
          const step = Math.min(dist, speed * dt);
          g.x += (dx / dist) * step;
          g.z += (dz / dist) * step;
        }
        const ldx = lift.base.x - g.x;
        const ldz = lift.base.z - g.z;
        let targetYaw;
        if (moving) {
          targetYaw = Math.atan2(dx, dz);
        } else if (this.pathManager && this.pathManager.queueLineFor(lift) && idx > 0) {
          // On a custom queue line, face the person ahead along the rope line.
          this.queueSlot(lift, idx - 1, this._tmp2);
          targetYaw = Math.atan2(this._tmp2.x - g.x, this._tmp2.z - g.z);
        } else {
          targetYaw = Math.atan2(ldx, ldz);
        }
        let dyq = targetYaw - g.yaw;
        while (dyq > Math.PI) dyq -= Math.PI * 2;
        while (dyq < -Math.PI) dyq += Math.PI * 2;
        g.yaw += dyq * Math.min(1, dt * 7);
        g.y = heightAt(g.x, g.z);
        const a = g.anim || (g.anim = { armL: 0, armR: 0, legL: 0, legR: 0, lean: 0, tuck: 0, twist: 0, armOut: 0, gearY: 0, gearZ: 0, gearScale: 1 });
        if (moving && dist > 0.7) {
          const gait = elapsed * 8.6 + g.phase;
          const stride = Math.sin(gait);
          const liftStep = Math.abs(stride);
          g.renderY = g.y + 0.02 + liftStep * 0.045;
          g.renderPitch = 0.07 + liftStep * 0.025;
          g.renderRoll = stride * 0.065;
          g.renderScaleY = g.scale * (1 - liftStep * 0.018);
          a.armL = -stride * 0.45;
          a.armR = stride * 0.45;
          a.legL = stride * 0.55;
          a.legR = -stride * 0.55;
          a.lean = 0;
          a.tuck = 0.06;
          a.twist = stride * 0.08;
          a.armOut = 0.08;
        } else {
          // Idle in line: gentle weight shift and breathing.
          g.queueTimer = (g.queueTimer || 0) + dt;
          const idle = Math.sin(elapsed * 1.4 + g.phase);
          g.renderY = g.y + 0.02 + Math.max(0, idle) * 0.008;
          g.renderPitch = 0.015;
          g.renderRoll = idle * 0.025;
          g.renderScaleY = g.scale * (1 - Math.max(0, idle) * 0.008);
          a.armL = -0.06 + idle * 0.03;
          a.armR = -0.06 - idle * 0.03;
          a.legL = 0;
          a.legR = 0;
          a.lean = idle * 0.04;
          a.tuck = 0.03;
          a.twist = 0;
          a.armOut = 0.06;
        }
      } else if (g.state === 'lift') {
        // Riding inside a cabin. Position comes from the same transform as the
        // instanced cabin mesh so riders stay exactly inside the windows.
        const lift = g.lift;
        if (!lift || !this.getLifts().includes(lift) || !lift.open) {
          this.abortToVillage(g);
          continue;
        }
        const sway = Math.sin(elapsed * 1.5 + g.phase) * 0.04;
        const a = g.anim || (g.anim = { armL: 0, armR: 0, legL: 0, legR: 0, lean: 0, tuck: 0, twist: 0, armOut: 0, gearY: 0, gearZ: 0, gearScale: 1 });
        if (g.liftChair == null || g.liftChair < 0 || g.liftChair >= (lift.chairCount || 0)) {
          this.joinQueue(g, lift);
          continue;
        }
        const dims = CABIN_DIMS[lift.type] || CABIN_DIMS.platter;
        const slots = cabinSeatSlots(lift.type);
        const t = this.getLiftChairT(lift, g.liftChair, elapsed);
        let done = false;
        if (g.liftLastT != null && t < g.liftLastT - 0.5) done = true;
        g.liftLastT = t;
        g.liftT = t;
        const p = lift.curve.getPoint(t);
        const tan = lift.curve.getTangent(t);
        const tl = Math.hypot(tan.x, tan.z) || 1;
        const fx = tan.x / tl;
        const fz = tan.z / tl;
        const rx = fz;
        const rz = -fx;
        const sep = lift.cableSep ?? 0.9;
        const cabinSway = Math.sin(elapsed * 1.15 + g.liftChair * 1.7) * 0.045;
        const cabinSway2 = Math.cos(elapsed * 0.95 + g.liftChair * 1.3) * 0.022;
        const cabinYaw = Math.atan2(fx, fz);
        const dummy = this._cabinDummy;
        dummy.position.set(p.x - rx * sep, p.y, p.z - rz * sep);
        dummy.rotation.set(cabinSway2, cabinYaw, cabinSway);
        dummy.updateMatrix();
        const slot = slots[Math.min(g.liftSeat, slots.length - 1)] || slots[0];
        this._seatVec.set(slot.x, dims.floorY + 0.01, slot.z).applyMatrix4(dummy.matrix);
        g.x = this._seatVec.x;
        g.z = this._seatVec.z;
        g.y = this._seatVec.y;
        g.renderY = g.y;
        g.renderPitch = 0;
        g.renderRoll = 0;
        const maxSy = (dims.roofY - dims.floorY - 0.1) / 1.88;
        g.renderScaleY = Math.min(g.scale, maxSy);
        g.yaw = cabinYaw;
        a.armL = -0.06 + sway * 0.5;
        a.armR = -0.06 - sway * 0.5;
        a.legL = 0.02;
        a.legR = 0.02;
        a.lean = sway * 0.35;
        a.tuck = 0.03;
        a.twist = 0;
        a.armOut = 0.06;
        // Skis and boards are stored outside the cabin so nothing clips the glass.
        a.gearScale = 0;
        if (done) {
          g.x = lift.top.x;
          g.z = lift.top.z;
          g.y = heightAt(g.x, g.z);
          g.liftsRidden++;
          lift.totalRides = (lift.totalRides || 0) + 1;
          g.liftChair = null;
          g.liftLastT = null;
          if (g.route) this.advanceLeg(g);
          else this.finishRoute(g);
        }
      } else if (g.state === 'walk') {
        const leg = g.route?.[g.routeIndex];
        if (!leg || leg.type !== 'walk') {
          if (g.route) this.advanceLeg(g);
          else this.finishRoute(g);
          continue;
        }
        if (leg.lift && (!this.getLifts().includes(leg.lift) || !leg.lift.open)) {
          this.abortToVillage(g);
          continue;
        }
        let tx = g.targetX;
        let tz = g.targetZ;
        if (g.walkQueue && g.walkQueue.length) {
          tx = g.walkQueue[0].x;
          tz = g.walkQueue[0].z;
        }
        const dx = tx - g.x;
        const dz = tz - g.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.8) {
          if (g.walkQueue && g.walkQueue.length) {
            g.walkQueue.shift();
            continue;
          }
          this.advanceLeg(g);
          continue;
        }
        const speed = WALK_SPEED;
        const step = Math.min(dist, speed * dt);
        g.x += (dx / dist) * step;
        g.z += (dz / dist) * step;
        const targetYaw = Math.atan2(dx, dz);
        let dy = targetYaw - g.yaw;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        g.yaw += dy * Math.min(1, dt * 7);
        g.y = heightAt(g.x, g.z);
        // Natural walking gait: vertical bob, shoulder sway and a slight forward lean.
        const gait = elapsed * 8.6 + g.phase;
        const stride = Math.sin(gait);
        const liftStep = Math.abs(stride);
        g.renderY = g.y + 0.02 + liftStep * 0.045;
        g.renderPitch = 0.07 + liftStep * 0.025;
        g.renderRoll = stride * 0.065;
        g.renderScaleY = g.scale * (1 - liftStep * 0.018);
        const a = g.anim || (g.anim = { armL: 0, armR: 0, legL: 0, legR: 0, lean: 0, tuck: 0, twist: 0, armOut: 0 });
        a.armL = -stride * 0.45;
        a.armR = stride * 0.45;
        a.legL = stride * 0.55;
        a.legR = -stride * 0.55;
        a.lean = 0;
        a.tuck = 0.06;
        a.twist = stride * 0.08;
        a.armOut = 0.08;
      } else {
        // Village wandering; usually heads straight back to a run via the lift network.
        g.wanderTimer -= dt;
        if (g.wanderTimer <= 0) {
          const fromNode = g.atNode || 'hub';
          const choice = this.pickRunAndLift(fromNode, g);
          if (choice && Math.random() < 0.9 && this.assignRoute(g, choice.run, fromNode)) {
            continue;
          }
          g.wanderTimer = 1.2 + Math.random() * 2.4;
          this.pickWanderTarget(g);
        }
        let tx = g.targetX;
        let tz = g.targetZ;
        if (g.walkQueue && g.walkQueue.length) {
          tx = g.walkQueue[0].x;
          tz = g.walkQueue[0].z;
        }
        const dx = tx - g.x;
        const dz = tz - g.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.8) {
          if (g.walkQueue && g.walkQueue.length) {
            g.walkQueue.shift();
            continue;
          }
          this.pickWanderTarget(g);
          g.wanderTimer = Math.max(g.wanderTimer, 0.8 + Math.random() * 1.8);
        } else {
          const speed = WALK_SPEED;
          const step = Math.min(dist, speed * dt);
          g.x += (dx / dist) * step;
          g.z += (dz / dist) * step;
          const targetYaw = Math.atan2(dx, dz);
          let dy = targetYaw - g.yaw;
          while (dy > Math.PI) dy -= Math.PI * 2;
          while (dy < -Math.PI) dy += Math.PI * 2;
          g.yaw += dy * Math.min(1, dt * 7);
          g.y = heightAt(g.x, g.z);
          const gait = elapsed * 8.6 + g.phase;
          const stride = Math.sin(gait);
          const liftStep = Math.abs(stride);
          g.renderY = g.y + 0.02 + liftStep * 0.045;
          g.renderPitch = 0.07 + liftStep * 0.025;
          g.renderRoll = stride * 0.065;
          g.renderScaleY = g.scale * (1 - liftStep * 0.018);
          const a = g.anim || (g.anim = { armL: 0, armR: 0, legL: 0, legR: 0, lean: 0, tuck: 0, twist: 0, armOut: 0 });
          a.armL = -stride * 0.45;
          a.armR = stride * 0.45;
          a.legL = stride * 0.55;
          a.legR = -stride * 0.55;
          a.lean = 0;
          a.tuck = 0.06;
          a.twist = stride * 0.08;
          a.armOut = 0.08;
        }
      }
    }
    this.updateLiftBoarding(dt, elapsed);
    this.updateSpray(dt);
    this.renderGuests();
  }

  clear() {
    for (const g of this.guests) g.active = false;
    for (const lift of this.getLifts()) {
      if (lift.queue) lift.queue.length = 0;
      lift.boardCooldown = 0;
    }
    this.active = 0;
    this.targetCount = 0;
    this.invalidateRoutes();
    this.renderGuests();
  }
}
