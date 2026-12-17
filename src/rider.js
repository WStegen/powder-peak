import * as THREE from 'three';
import { heightAt, gradientAt } from './terrain.js';
import { nearestOnRun, RUN_SURFACE_Y, SLALOM_PENALTY_SECONDS } from './runs.js';
import { createRiderModel } from './guests.js';
import { createSkiSet, createSnowboardSet, createPole } from './gear.js';
import { clamp, damp, makeSoftCircleTexture, mergeParts } from './utils.js';

const FP_UP = new THREE.Vector3(0, 1, 0);
const TWO_PI = Math.PI * 2;

/** Signed shortest angle difference a - b, in (-PI, PI]. */
function wrapAngle(a, b) {
  let d = (a - b) % TWO_PI;
  if (d > Math.PI) d -= TWO_PI;
  if (d < -Math.PI) d += TWO_PI;
  return d;
}

/** Ground height of the groomed trail surface the rider actually stands on. */
function runSurfaceAt(x, z) {
  return heightAt(x, z) + RUN_SURFACE_Y;
}

/** First-person sleeve + gloved hand, with the hand at the local origin. */
function buildFpArm(sx, jacket) {
  const parts = [];
  // Forearm runs from the hand back toward the shoulder (behind/below the camera).
  const dx = sx * 0.17;
  const dy = 0.13;
  const dz = 0.5;
  const len = Math.hypot(dx, dy, dz);
  const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
  const q = new THREE.Quaternion().setFromUnitVectors(FP_UP, dir);
  const sleeve = new THREE.CapsuleGeometry(0.047, len - 0.11, 3, 8);
  sleeve.applyQuaternion(q);
  sleeve.translate(dx * 0.55, dy * 0.55, dz * 0.55);
  parts.push({ geo: sleeve, color: jacket });
  // shoulder seam / elbow panel
  const panel = new THREE.SphereGeometry(0.064, 8, 6);
  panel.scale(1, 0.9, 1.1);
  panel.applyQuaternion(q);
  panel.translate(dx * 0.82, dy * 0.82, dz * 0.82);
  parts.push({ geo: panel, color: jacket });
  // cuff
  const cuff = new THREE.CylinderGeometry(0.064, 0.07, 0.085, 9);
  cuff.applyQuaternion(q);
  cuff.translate(dx * 0.17, dy * 0.17, dz * 0.17);
  parts.push({ geo: cuff, color: '#f4ead8' });
  // glove: cuff, palm, curled fingers and thumb
  parts.push({ geo: new THREE.CylinderGeometry(0.058, 0.062, 0.06, 9).applyQuaternion(q).translate(dx * 0.09, dy * 0.09, dz * 0.09), color: '#2b303b' });
  parts.push({ geo: new THREE.SphereGeometry(0.06, 10, 8).scale(1.02, 1.15, 1.25).translate(0, 0, 0.012), color: '#2b303b' });
  parts.push({ geo: new THREE.BoxGeometry(0.085, 0.08, 0.09).translate(0, -0.025, 0.055), color: '#2b303b' });
  parts.push({ geo: new THREE.CapsuleGeometry(0.022, 0.05, 2, 6).rotateZ(sx * 0.95).translate(sx * -0.045, 0.018, 0.035), color: '#2b303b' });
  parts.push({ geo: new THREE.BoxGeometry(0.092, 0.02, 0.075).translate(0, 0.032, 0.03), color: '#f4ead8' });
  return mergeParts(parts);
}

export class RiderController {
  constructor({ scene, camera, onEvent }) {
    this.scene = scene;
    this.camera = camera;
    this.onEvent = onEvent || (() => {});
    this.active = false;
    this.finished = false;
    this.crashed = false;
    this.crashTimer = 0;
    this.respawnDist = 0;
    this.run = null;
    this.discipline = 'ski';
    this.view = 'first';

    this.pos = new THREE.Vector3();
    this.heading = 0;
    this.speed = 0;
    this.vy = 0;
    this.onGround = true;
    this.airTime = 0;
    this.airSpin = 0;
    this.time = 0;
    this.style = 0;
    this.topSpeed = 0;
    this.distance = 0;
    this.lean = 0;
    this.edge = 0;
    this.falls = 0;
    this.sampleIndex = 0;
    this.lateral = 0;
    this.progress = 0;
    this.gates = [];
    this.gateIndex = 0;
    this.gatesPassed = 0;
    this.gatesMissed = 0;
    this.gatePenalty = 0;
    this._prevX = 0;
    this._prevY = 0;
    this._prevZ = 0;
    this.jumpQueued = false;
    this.input = { left: false, right: false, tuck: false, brake: false };
    this._landComp = 0;
    this._snapCam = false;
    this._look = new THREE.Vector3();
    this._fpT = 0;
    // Smoothed steering + camera state (keeps key taps and chase-cam pans fluid).
    this.steer = 0;
    this._steerPrev = 0;
    this.camYaw = 0;
    this.camRoll = 0;
    this.camShake = 0;
    this._trackBreak = false;
    this._trackLast = null;

    // Third-person articulated rider models
    this.riderSki = createRiderModel('ski', '#e2604a');
    this.riderBoard = createRiderModel('snowboard', '#3f7fa8');
    for (const m of [this.riderSki, this.riderBoard]) {
      m.root.visible = false;
      m.root.scale.setScalar(1.02);
      scene.add(m.root);
    }

    // First-person world-space gear: skis/board stay on the snow under the camera
    this.fpSki = createSkiSet({ color: '#e2604a', stripe: '#fff1dc', length: 1.86, firstPerson: true });
    this.fpBoard = createSnowboardSet({ color: '#3f7fa8', stripe: '#f4ead8', length: 1.66, firstPerson: true });
    for (const g of [this.fpSki, this.fpBoard]) {
      g.visible = false;
      g.rotation.order = 'YXZ';
      g.traverse((o) => {
        if (o.isMesh) o.castShadow = true;
      });
      scene.add(g);
    }
    this.fpRoll = 0;
    this.eyeHeight = 1.62;

    // First-person poles attached to the camera (grips at the lower edges)
    this.fpPoles = new THREE.Group();
    camera.add(this.fpPoles);
    this.fpPoleL = createPole({ length: 1.18 });
    this.fpPoleR = createPole({ length: 1.18 });
    for (const [pole, sx] of [[this.fpPoleL, -1], [this.fpPoleR, 1]]) {
      pole.position.set(sx * 0.52, -0.48, -0.92);
      pole.rotation.set(-0.55, 0, sx * 0.22);
      this.fpPoles.add(pole);
    }
    this.fpPoles.visible = false;

    // First-person jacket forearms + gloved hands holding the poles (or open for boarders)
    this.fpArms = new THREE.Group();
    camera.add(this.fpArms);
    const fpArmMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.02 });
    this.fpArmL = new THREE.Mesh(buildFpArm(-1, '#e2604a'), fpArmMat);
    this.fpArmR = new THREE.Mesh(buildFpArm(1, '#e2604a'), fpArmMat);
    this.fpArmL.castShadow = false;
    this.fpArmR.castShadow = false;
    this.fpArmL.position.set(-0.66, -0.56, -1.02);
    this.fpArmR.position.set(0.66, -0.56, -1.02);
    this.fpArmL.scale.setScalar(0.86);
    this.fpArmR.scale.setScalar(0.86);
    this.fpArms.add(this.fpArmL, this.fpArmR);
    this.fpArms.visible = false;

    // Soft contact shadow so the rider stays grounded even with static shadows.
    this.riderShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 2.5),
      new THREE.MeshBasicMaterial({
        map: makeSoftCircleTexture(64),
        color: 0x1c2734,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      })
    );
    this.riderShadow.rotation.x = -Math.PI / 2;
    this.riderShadow.visible = false;
    scene.add(this.riderShadow);

    // Snow spray particles
    this.sprayCount = 320;
    this.sprayPos = new Float32Array(this.sprayCount * 3).fill(-9999);
    this.sprayVel = new Float32Array(this.sprayCount * 3);
    this.sprayLife = new Float32Array(this.sprayCount);
    this.sprayCursor = 0;
    this.sprayGeo = new THREE.BufferGeometry();
    this.sprayGeo.setAttribute('position', new THREE.BufferAttribute(this.sprayPos, 3));
    this.spray = new THREE.Points(
      this.sprayGeo,
      new THREE.PointsMaterial({
        map: makeSoftCircleTexture(48),
        color: 0xffffff,
        size: 0.38,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    this.spray.frustumCulled = false;
    scene.add(this.spray);

    // Carved ski / snowboard tracks left in the snow behind the rider.
    this.trackMax = 190;
    this.trackLines = [];
    const trackMat = new THREE.MeshBasicMaterial({
      color: 0x7f99b8,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -5,
      polygonOffsetUnits: -5,
    });
    for (let i = 0; i < 2; i++) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(this.trackMax * 6 * 3);
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setDrawRange(0, 0);
      const mesh = new THREE.Mesh(geo, trackMat);
      mesh.frustumCulled = false;
      mesh.visible = false;
      scene.add(mesh);
      this.trackLines.push({ mesh, geo, pos, points: [] });
    }

    this._camTarget = new THREE.Vector3();
    this._look = new THREE.Vector3();
  }

  setDiscipline(d) {
    const next = d === 'snowboard' ? 'snowboard' : 'ski';
    if (next !== this.discipline) this.resetTracks();
    this.discipline = next;
    this.updateVisualVisibility();
  }

  resetTracks() {
    for (const line of this.trackLines) {
      line.points.length = 0;
      line.mesh.visible = false;
      line.geo.setDrawRange(0, 0);
    }
    this._trackLast = null;
    this._trackBreak = false;
  }

  rebuildTrack(line, width) {
    const pts = line.points;
    const n = pts.length;
    if (n < 2) {
      line.mesh.visible = false;
      line.geo.setDrawRange(0, 0);
      return;
    }
    const pos = line.pos;
    const hw = width * 0.5;
    let vi = 0;
    for (let i = 0; i < n - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (b.brk) continue;
      let tx = b.x - a.x;
      let tz = b.z - a.z;
      const l = Math.hypot(tx, tz);
      if (l < 0.001) continue;
      tx /= l;
      tz /= l;
      const nx = tz;
      const nz = -tx;
      const alx = a.x + nx * hw, alz = a.z + nz * hw;
      const arx = a.x - nx * hw, arz = a.z - nz * hw;
      const blx = b.x + nx * hw, blz = b.z + nz * hw;
      const brx = b.x - nx * hw, brz = b.z - nz * hw;
      pos[vi++] = alx; pos[vi++] = a.y; pos[vi++] = alz;
      pos[vi++] = arx; pos[vi++] = a.y; pos[vi++] = arz;
      pos[vi++] = blx; pos[vi++] = b.y; pos[vi++] = blz;
      pos[vi++] = arx; pos[vi++] = a.y; pos[vi++] = arz;
      pos[vi++] = brx; pos[vi++] = b.y; pos[vi++] = brz;
      pos[vi++] = blx; pos[vi++] = b.y; pos[vi++] = blz;
    }
    line.geo.attributes.position.needsUpdate = true;
    line.geo.setDrawRange(0, vi / 3);
    line.mesh.visible = vi > 0;
  }

  updateTracks() {
    if (!this.onGround || this.crashed || this.finished || this.speed < 2.2) return;
    const x = this.pos.x;
    const z = this.pos.z;
    if (this._trackLast && Math.hypot(x - this._trackLast.x, z - this._trackLast.z) < 0.32) return;
    this._trackLast = { x, z };
    const isBoard = this.discipline === 'snowboard';
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const rx = fz;
    const rz = -fx;
    const y = this.pos.y + 0.008;
    const offsets = isBoard ? [0] : [-0.155, 0.155];
    const isBreak = this._trackBreak;
    this._trackBreak = false;
    for (let li = 0; li < this.trackLines.length; li++) {
      const line = this.trackLines[li];
      if (li >= offsets.length) {
        line.mesh.visible = false;
        continue;
      }
      const off = offsets[li];
      line.points.push({ x: x + rx * off, y, z: z + rz * off, brk: isBreak });
      if (line.points.length > this.trackMax) line.points.shift();
      this.rebuildTrack(line, isBoard ? 0.32 : 0.07);
    }
  }

  toggleDiscipline() {
    this.setDiscipline(this.discipline === 'ski' ? 'snowboard' : 'ski');
  }

  toggleView() {
    this.view = this.view === 'first' ? 'third' : 'first';
    this.updateVisualVisibility();
  }

  updateVisualVisibility() {
    const first = this.active && this.view === 'first';
    this.fpSki.visible = first && this.discipline === 'ski';
    this.fpBoard.visible = first && this.discipline === 'snowboard';
    this.fpPoles.visible = first && this.discipline === 'ski';
    this.fpArms.visible = first && this.discipline === 'ski';
    this.riderSki.root.visible = this.active && this.view === 'third' && this.discipline === 'ski';
    this.riderBoard.root.visible = this.active && this.view === 'third' && this.discipline === 'snowboard';
    if (this.riderShadow) this.riderShadow.visible = this.active && this.view === 'third';
  }

  enter(run, discipline = 'ski') {
    this.active = true;
    this.finished = false;
    this.crashed = false;
    this.crashTimer = 0;
    this.run = run;
    this.setDiscipline(discipline);
    this.view = 'first';
    const s = run.samples[0];
    this.pos.set(s.x, runSurfaceAt(s.x, s.z), s.z);
    this.heading = Math.atan2(s.tx, s.tz);
    this.speed = 3.2;
    this.vy = 0;
    this.onGround = true;
    this.airTime = 0;
    this.airSpin = 0;
    this.time = 0;
    this.style = 0;
    this.topSpeed = 0;
    this.distance = 0;
    this.lean = 0;
    this.edge = 0;
    this.falls = 0;
    this.sampleIndex = 0;
    this.lateral = 0;
    this.steer = 0;
    this._steerPrev = 0;
    this.gates = run.slalom && Array.isArray(run.slalomGates) ? run.slalomGates : [];
    this.gateIndex = 0;
    this.gatesPassed = 0;
    this.gatesMissed = 0;
    this.gatePenalty = 0;
    this._prevX = this.pos.x;
    this._prevY = this.pos.y;
    this._prevZ = this.pos.z;
    this.camYaw = this.heading;
    this.camRoll = 0;
    this.camShake = 0;
    this.resetTracks();
    this.progress = 0;
    this.jumpQueued = false;
    this.fpRoll = 0;
    this.lean = 0;
    this._landComp = 0;
    this._fpT = 0;
    this._snapCam = true;
    this.input.left = this.input.right = this.input.tuck = this.input.brake = false;
    this.updateVisualVisibility();
    this.camera.fov = 74;
    this.camera.updateProjectionMatrix();
    this.positionCamera(0.016, 0, 0);
    this._look.set(this.pos.x + Math.sin(this.heading) * 5, this.pos.y + 0.9, this.pos.z + Math.cos(this.heading) * 5);
  }

  exit() {
    this.active = false;
    this.finished = false;
    this.crashed = false;
    this.fpSki.visible = false;
    this.fpBoard.visible = false;
    this.fpPoles.visible = false;
    this.fpArms.visible = false;
    this.riderSki.root.visible = false;
    this.riderBoard.root.visible = false;
    this.riderShadow.visible = false;
    this.resetTracks();
  }

  jump() {
    if (this.active && !this.finished && !this.crashed) this.jumpQueued = true;
  }

  emitSpray(count, speedScale = 1, lateralBias = 0) {
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const rx = fz;
    const rz = -fx;
    const isBoard = this.discipline === 'snowboard';
    const rear = isBoard ? 0.48 : 0.34;
    const lift = speedScale > 1.15 ? 0.14 : 0.08;
    for (let i = 0; i < count; i++) {
      const slot = this.sprayCursor;
      this.sprayCursor = (this.sprayCursor + 1) % this.sprayCount;
      const side = lateralBias * 0.26 + (Math.random() * 2 - 1) * 0.4;
      this.sprayPos[slot * 3] = this.pos.x + rx * side - fx * rear + (Math.random() - 0.5) * 0.14;
      this.sprayPos[slot * 3 + 1] = this.pos.y + lift + Math.random() * 0.06;
      this.sprayPos[slot * 3 + 2] = this.pos.z + rz * side - fz * rear + (Math.random() - 0.5) * 0.14;
      const spread = 1.3 * speedScale;
      const back = (1.2 + Math.random() * 1.9) * speedScale;
      const outward = lateralBias * (0.9 + Math.random() * 1.2) + (Math.random() - 0.5) * spread;
      this.sprayVel[slot * 3] = -fx * back + rx * outward;
      this.sprayVel[slot * 3 + 1] = (1.1 + Math.random() * 2.0) * (0.78 + speedScale * 0.32);
      this.sprayVel[slot * 3 + 2] = -fz * back + rz * outward;
      this.sprayLife[slot] = 0.32 + Math.random() * 0.45;
    }
  }

  updateSpray(dt) {
    const drag = Math.max(0, 1 - 0.9 * dt);
    for (let i = 0; i < this.sprayCount; i++) {
      if (this.sprayLife[i] > 0) {
        this.sprayLife[i] -= dt;
        if (this.sprayLife[i] <= 0) {
          this.sprayPos[i * 3 + 1] = -9999;
        } else {
          this.sprayVel[i * 3 + 1] -= 8.5 * dt;
          this.sprayVel[i * 3] *= drag;
          this.sprayVel[i * 3 + 2] *= drag;
          this.sprayPos[i * 3] += this.sprayVel[i * 3] * dt;
          this.sprayPos[i * 3 + 1] += this.sprayVel[i * 3 + 1] * dt;
          this.sprayPos[i * 3 + 2] += this.sprayVel[i * 3 + 2] * dt;
        }
      }
    }
    this.sprayGeo.attributes.position.needsUpdate = true;
  }

  crashIntoNet(nearest) {
    if (this.crashed) return;
    this.crashed = true;
    this.crashTimer = 0.95;
    this.falls++;
    this.style = Math.max(0, this.style - 40);
    this.speed = 0;
    this.vy = 0;
    this.airSpin = 0;
    this.steer = 0;
    this._steerPrev = 0;
    this.camShake = 0.8;
    this.respawnDist = Math.max(1.5, nearest.dist - 9);
    this.onEvent('net', { falls: this.falls });
    this.emitSpray(26, 1.3);
  }

  respawnFromCrash() {
    const run = this.run;
    const d = clamp(this.respawnDist, 0, run.length - 1);
    let lo = 0;
    let hi = run.samples.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (run.samples[mid].dist <= d) lo = mid;
      else hi = mid;
    }
    const s = run.samples[lo];
    this.pos.set(s.x, runSurfaceAt(s.x, s.z), s.z);
    this.heading = Math.atan2(s.tx, s.tz);
    this.speed = 1.8;
    this.vy = 0;
    this.onGround = true;
    this.airTime = 0;
    this.sampleIndex = lo;
    this.lateral = 0;
    this._prevX = this.pos.x;
    this._prevY = this.pos.y;
    this._prevZ = this.pos.z;
    this.crashed = false;
    this.crashTimer = 0;
    this._landComp = 0;
    this.steer = 0;
    this._steerPrev = 0;
    this.camYaw = this.heading;
    this.camRoll = 0;
    this.camShake = 0;
    this.resetTracks();
    this._snapCam = true;
    this._look.set(this.pos.x + Math.sin(this.heading) * 5, this.pos.y + 0.9, this.pos.z + Math.cos(this.heading) * 5);
  }

  update(dt, elapsed) {
    if (!this.active) {
      this.updateSpray(dt);
      return;
    }
    this.updateSpray(dt);
    if (this.finished) {
      this.updateCameraOnly(dt);
      return;
    }
    if (this.crashed) {
      this.crashTimer -= dt;
      this.positionCamera(dt, elapsed, 0);
      this.animateRider(dt, elapsed, 0, false, false);
      if (this.crashTimer <= 0) this.respawnFromCrash();
      return;
    }

    const inp = this.input;
    const rawTurn = (inp.left ? 1 : 0) - (inp.right ? 1 : 0);
    const tuck = inp.tuck;
    const brake = inp.brake;
    const isBoard = this.discipline === 'snowboard';

    // Smooth keyboard taps into a progressive edge angle instead of snapping.
    const steerRate = isBoard ? 7.2 : 6.4;
    this.steer = damp(this.steer, rawTurn, steerRate, dt);
    if (rawTurn === 0 && Math.abs(this.steer) < 0.008) this.steer = 0;
    const turnInput = this.steer;
    const prevX = this.pos.x;
    const prevY = this.pos.y;
    const prevZ = this.pos.z;
    const steerVel = dt > 0 ? (turnInput - this._steerPrev) / dt : 0;
    this._steerPrev = turnInput;

    this.time += dt;
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const speedFrac = clamp(this.speed / 26, 0, 1);

    if (this.onGround) {
      const { gx, gz } = gradientAt(this.pos.x, this.pos.z);
      const slopeAlong = gx * fx + gz * fz; // positive = uphill
      const accel = (-21 * slopeAlong) / Math.sqrt(1 + slopeAlong * slopeAlong);
      this.speed += accel * dt;
      if (tuck) {
        const push = isBoard ? (this.speed < 6 ? 3.2 : 0.35) : this.speed < 8 ? 4.0 : 0.7;
        this.speed += push * dt;
      }
      // Carving: turn rate tightens with edge angle and eases off with speed.
      // Skis hold longer arcs, snowboards pivot quicker. Tucking reduces edge
      // bite, while braking lets the tails skid around.
      const speedFactor = clamp(1.36 - this.speed * 0.025, 0.4, 1.36);
      const baseTurn = isBoard ? 1.78 : 1.52;
      const turnRate =
        baseTurn * speedFactor * (tuck ? 0.86 : 1) * (brake ? (isBoard ? 1.08 : 1.24) : 1);
      this.heading += turnInput * turnRate * dt;

      const drag = 0.0088 * this.speed * this.speed;
      const carveGrip = 1 - Math.min(0.2, Math.abs(turnInput) * 0.16);
      const friction = (isBoard ? 0.36 : 0.28) * carveGrip;
      this.speed -= (friction * (tuck ? 0.75 : 1) + drag * (tuck ? 0.72 : 1)) * dt;
      if (brake) this.speed -= (isBoard ? 14.5 : 12.0) * dt;
      this.speed -= Math.abs(turnInput) * this.speed * (isBoard ? 0.085 : 0.055) * dt;
      // Abrupt edge changes skid and scrub speed; smooth arcs carry speed.
      this.speed -= Math.min(1.4, Math.abs(steerVel) * 0.045) * this.speed * dt;
      this.speed = clamp(this.speed, 0, isBoard ? 31 : 33);

      const nfx = Math.sin(this.heading);
      const nfz = Math.cos(this.heading);
      this.pos.x += nfx * this.speed * dt;
      this.pos.z += nfz * this.speed * dt;
      this.pos.y = runSurfaceAt(this.pos.x, this.pos.z);
      this.edge = damp(this.edge, Math.min(1, Math.abs(turnInput) * (0.65 + speedFrac * 0.35) + (brake ? 0.25 : 0)), 7, dt);
      this._landComp = damp(this._landComp, 0, 9, dt);

      if (this.jumpQueued) {
        this.jumpQueued = false;
        this.vy = (isBoard ? 7.0 : 6.4) + this.speed * 0.055;
        this.onGround = false;
        this.airTime = 0;
        this.airSpin = 0;
        this._trackBreak = true;
        this._trackLast = null;
        this.emitSpray(14, 0.9);
        this.onEvent('jump');
      }

      if (this.speed > 4 && (Math.abs(turnInput) > 0.06 || brake)) {
        // Rooster tail thrown to the outside of the carve; brake fans snow both sides.
        const amount = brake ? 0.9 : 0.45 + this.edge * 0.4;
        const bias = brake ? 0 : -turnInput;
        if (Math.random() < amount) this.emitSpray(brake ? 4 : 2, 0.9 + this.speed / 36, bias);
      } else if (this.speed > 12 && Math.random() < 0.3) {
        this.emitSpray(1, 0.8 + this.speed / 40, -turnInput * 0.5);
      }
    } else {
      this.airTime += dt;
      this.vy -= 21 * dt;
      this.pos.y += this.vy * dt;
      this.heading += turnInput * (isBoard ? 1.25 : 1.0) * dt;
      this.airSpin += turnInput * dt * 3.1;
      this.speed = Math.max(1, this.speed - 0.2 * dt);
      const nfx = Math.sin(this.heading);
      const nfz = Math.cos(this.heading);
      this.pos.x += nfx * this.speed * dt;
      this.pos.z += nfz * this.speed * dt;
      const gy = runSurfaceAt(this.pos.x, this.pos.z);
      if (this.pos.y <= gy && this.vy <= 0) {
        this.pos.y = gy;
        this.onGround = true;
        const air = this.airTime;
        const spin = Math.abs(this.airSpin);
        this.airTime = 0;
        this.airSpin = 0;
        this.vy = 0;
        this.speed *= 0.96;
        const bonus = Math.round(air * 75 + spin * 34);
        if (bonus > 0) this.style += bonus;
        this._landComp = 1;
        this.camShake = Math.min(0.85, 0.12 + air * 0.4);
        this.emitSpray(30 + Math.min(10, Math.round(air * 6)), 1.35 + Math.min(0.4, air * 0.15));
        this.onEvent('land', { air, bonus, spin });
      }
    }

    // Route confinement: nets on both edges of the wide run
    const run = this.run;
    const nearest = nearestOnRun(run, this.pos.x, this.pos.z, this.sampleIndex, 32);
    if (nearest) {
      this.sampleIndex = nearest.index;
      this.lateral = nearest.lateral;
      this.progress = nearest.dist;
      this.updateSlalom(nearest, prevX, prevY, prevZ);
      const leftLimit = Math.max(0.2, (run.edgeLeft?.[nearest.index] ?? run.halfWidth + 0.12) - 0.45);
      const rightLimit = Math.max(0.2, (run.edgeRight?.[nearest.index] ?? run.halfWidth + 0.12) - 0.45);
      if (nearest.lateral > leftLimit || nearest.lateral < -rightLimit) {
        this.crashIntoNet(nearest);
        this.positionCamera(dt, elapsed, turnInput);
        return;
      }
      // Prevent slipping backward out of the start gate
      if (nearest.dist <= 0.4) {
        const dot = Math.sin(this.heading) * nearest.tx + Math.cos(this.heading) * nearest.tz;
        if (dot < -0.25) {
          this.heading = Math.atan2(nearest.tx, nearest.tz);
          this.speed = Math.min(this.speed, 2);
        }
      }
    }

    this.distance += this.speed * dt;
    if (this.speed > this.topSpeed) this.topSpeed = this.speed;

    // Finish only at the bottom of the run, inside the corridor
    if (nearest && nearest.dist >= run.length - 2.2) {
      this.finished = true;
      this.speed = 0;
      this.steer = 0;
      this._steerPrev = 0;
      this.onEvent('finish', {
        time: this.time,
        topSpeed: this.topSpeed * 3.6,
        style: this.style,
        distance: nearest.dist,
        falls: this.falls,
        gatesTotal: this.gates.length,
        gatesPassed: this.gatesPassed,
        gatesMissed: this.gatesMissed,
        gatePenalty: this.gatePenalty,
      });
    }

    if (this.onGround) this.updateTracks();
    this.positionCamera(dt, elapsed, turnInput);
    this.animateRider(dt, elapsed, turnInput, tuck, brake);
  }

  updateSlalom(nearest, prevX, prevY, prevZ) {
    if (!this.gates.length || !nearest) return;
    while (this.gateIndex < this.gates.length) {
      const gate = this.gates[this.gateIndex];
      if (nearest.dist < gate.dist) break;
      const curX = this.pos.x;
      const curZ = this.pos.z;
      const p0 = (prevX - gate.x) * gate.tx + (prevZ - gate.z) * gate.tz;
      const p1 = (curX - gate.x) * gate.tx + (curZ - gate.z) * gate.tz;
      let cx = curX;
      let cz = curZ;
      let cy = this.pos.y;
      if (Math.abs(p1 - p0) > 1e-5) {
        const t = clamp(-p0 / (p1 - p0), 0, 1);
        cx = prevX + (curX - prevX) * t;
        cz = prevZ + (curZ - prevZ) * t;
        cy = prevY + (this.pos.y - prevY) * t;
      }
      const rel = (cx - gate.x) * gate.nx + (cz - gate.z) * gate.nz;
      const heightAbove = cy - (gate.y + RUN_SURFACE_Y);
      const passed = Math.abs(rel) <= gate.half + 0.08 && heightAbove < 2.6;
      if (passed) {
        this.gatesPassed++;
        this.onEvent('gate', { index: gate.index, total: this.gates.length, passed: true });
      } else {
        this.gatesMissed++;
        this.gatePenalty += SLALOM_PENALTY_SECONDS;
        this.time += SLALOM_PENALTY_SECONDS;
        this.onEvent('gate', {
          index: gate.index,
          total: this.gates.length,
          passed: false,
          penalty: SLALOM_PENALTY_SECONDS,
        });
      }
      this.gateIndex++;
    }
  }

  updateCameraOnly(dt) {
    this.positionCamera(dt, 0, 0);
    this.animateRider(dt, 0, 0, false, false);
  }

  updateFirstPersonGear(dt, turnInput, tuck, brake) {
    const first = this.active && this.view === 'first';
    const isBoard = this.discipline === 'snowboard';
    this.fpSki.visible = first && !isBoard;
    this.fpBoard.visible = first && isBoard;
    this.fpPoles.visible = first && !isBoard;
    this.fpArms.visible = first && !isBoard;
    if (!first) return;

    const g = isBoard ? this.fpBoard : this.fpSki;
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const air = !this.onGround;
    // Slide the gear forward so the shaped tips sit in the lower view like real skis.
    const shift = isBoard ? 0.86 : 1.12;
    g.position.set(this.pos.x + fx * shift, air ? this.pos.y - 0.04 : this.pos.y + 0.012, this.pos.z + fz * shift);
    const { gx, gz } = gradientAt(this.pos.x, this.pos.z);
    const slopeAlong = gx * fx + gz * fz;
    const pitch = Math.atan(-slopeAlong) + (air ? clamp(-this.vy * 0.02, -0.24, 0.24) : 0);
    const speedFrac = Math.min(1, this.speed / 22);
    const edgeTarget = this.crashed ? 0.65 : -turnInput * (isBoard ? 0.42 : 0.28) * speedFrac + (brake ? (isBoard ? 0.22 : 0.1) : 0);
    this.fpRoll = damp(this.fpRoll, edgeTarget, 9, dt);
    g.rotation.set(pitch, this.heading, this.fpRoll);

    this._fpT += dt;
    const freq = 4.4 + speedFrac * 1.4;
    const pL = Math.sin(this._fpT * freq);
    const pR = Math.sin(this._fpT * freq + Math.PI);
    const tuckPose = tuck ? 1 : 0;
    const brakePose = brake ? 1 : 0;
    const land = this._landComp || 0;
    const bob = Math.sin(this._fpT * freq * 2) * 0.01 * speedFrac - land * 0.045;

    if (!isBoard) {
      // Poles and gloved hands alternate a reach-and-plant rhythm.
      const baseY = -0.56 - tuckPose * 0.07 - brakePose * 0.03 + bob;
      const baseZ = -1.02 + tuckPose * 0.05;
      this.fpPoleL.position.set(-0.66, baseY + pL * 0.016, baseZ + Math.max(0, pL) * 0.045);
      this.fpPoleR.position.set(0.66, baseY + pR * 0.016, baseZ + Math.max(0, pR) * 0.045);
      this.fpPoleL.rotation.set(-0.55 + pL * 0.3 - tuckPose * 0.42 + brakePose * 0.16, 0, -0.22 - turnInput * 0.07 - tuckPose * 0.06);
      this.fpPoleR.rotation.set(-0.55 + pR * 0.3 - tuckPose * 0.42 + brakePose * 0.16, 0, 0.22 - turnInput * 0.07 + tuckPose * 0.06);
      this.fpArmL.position.copy(this.fpPoleL.position);
      this.fpArmR.position.copy(this.fpPoleR.position);
      this.fpArmL.rotation.set(0.04 + tuckPose * 0.16 + pL * 0.07, 0, -0.05 - turnInput * 0.09);
      this.fpArmR.rotation.set(0.04 + tuckPose * 0.16 + pR * 0.07, 0, 0.05 - turnInput * 0.09);
    }
  }

  positionCamera(dt, elapsed, turnInput = 0) {
    const isBoard = this.discipline === 'snowboard';
    const speedFrac = Math.min(1, this.speed / 24);
    const tuck = !!this.input?.tuck;
    const brake = !!this.input?.brake;
    const land = this._landComp || 0;
    const snap = this._snapCam;

    // Camera yaw follows the body with a critically damped lag, so steering
    // pans smoothly instead of snapping frame to frame.
    if (snap) {
      this.camYaw = this.heading;
      this.camRoll = 0;
    } else {
      const diff = wrapAngle(this.heading, this.camYaw);
      const followRate = this.view === 'first' ? 10.5 : 6.4;
      this.camYaw += diff * (1 - Math.exp(-followRate * dt));
    }
    this.camShake = Math.max(0, this.camShake - dt * 2.6);
    const shake = this.camShake;
    const shX = Math.sin(elapsed * 47) * 0.035 * shake;
    const shY = Math.cos(elapsed * 39) * 0.022 * shake;
    const shR = Math.sin(elapsed * 41) * 0.025 * shake;

    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const cfx = Math.sin(this.camYaw);
    const cfz = Math.cos(this.camYaw);

    if (this.view === 'first') {
      const crashDrop = this.crashed ? Math.min(1, 1 - this.crashTimer / 0.95) * 0.7 : 0;
      const crouch = (tuck ? 0.2 : 0) + (brake ? 0.06 : 0) + land * 0.16;
      const bob = Math.sin(elapsed * 10 + this.time * 4) * 0.02 * speedFrac + Math.sin(this._fpT * 4.4) * 0.008 * speedFrac;
      const sway = Math.sin(elapsed * 3.3 + this.time * 1.7) * 0.022 * speedFrac;
      this.camera.position.set(
        this.pos.x + cfz * sway + shX,
        this.pos.y + this.eyeHeight - crouch + bob - crashDrop + shY,
        this.pos.z - cfx * sway
      );
      const lookDist = 9 + speedFrac * 3.5;
      const lookYaw = this.camYaw + turnInput * 0.07;
      const ax = this.pos.x + Math.sin(lookYaw) * lookDist;
      const az = this.pos.z + Math.cos(lookYaw) * lookDist;
      const ay = heightAt(ax, az) + RUN_SURFACE_Y + 1.12 - crouch * 0.5;
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(ax, ay + shY * 0.6, az);
      let roll = -turnInput * 0.17 * speedFrac * (isBoard ? 1.35 : 1);
      if (brake) roll += (isBoard ? 0.06 : 0.02) * (0.5 + 0.5 * Math.sin(elapsed * 6));
      if (this.crashed) roll += Math.sin(elapsed * 22) * 0.28;
      roll += shR;
      this.camRoll = damp(this.camRoll, roll, 7, dt);
      this.camera.rotateZ(this.camRoll);
      const targetFov = 75 + Math.min(17, this.speed * 0.52);
      this.camera.fov = damp(this.camera.fov, targetFov, 2.6, dt);
      this.camera.updateProjectionMatrix();
    } else {
      this.riderSki.root.visible = this.discipline === 'ski';
      this.riderBoard.root.visible = this.discipline === 'snowboard';
      const model = isBoard ? this.riderBoard : this.riderSki;
      const groundY = runSurfaceAt(this.pos.x, this.pos.z);
      const modelY = this.onGround ? this.pos.y - 0.015 : Math.max(groundY, this.pos.y - 0.045);
      model.root.position.set(this.pos.x, modelY, this.pos.z);
      if (this.riderShadow) {
        this.riderShadow.position.set(this.pos.x, groundY + 0.015, this.pos.z);
        this.riderShadow.material.opacity = 0.3 * clamp(1 - Math.max(0, this.pos.y - groundY) * 0.16, 0.35, 1);
      }

      const { gx, gz } = gradientAt(this.pos.x, this.pos.z);
      const slopeAlong = gx * fx + gz * fz;
      const groundPitch = this.onGround ? Math.atan(-slopeAlong) : clamp(-this.vy * 0.025, -0.32, 0.32);
      this.lean = damp(this.lean, -turnInput * (isBoard ? 0.58 : 0.46) * (0.25 + speedFrac * 0.75), 7.5, dt);
      let rootPitch = groundPitch + (this.onGround ? 0.02 : 0.04);
      let rootRoll = this.lean;
      if (brake) rootRoll += isBoard ? 0.3 : 0.04;
      if (this.crashed) {
        const t = 1 - this.crashTimer / 0.95;
        rootPitch -= t * 1.25;
        rootRoll += t * 0.9;
        model.root.position.y -= t * 0.3;
      }
      model.root.rotation.set(rootPitch, this.heading, rootRoll);

      // Chase camera: orbits the rider using the smoothed yaw so hard turns
      // swing the view gently instead of whipping it around.
      const back = 3.7 + speedFrac * 0.7;
      const height = 1.8 + speedFrac * 0.32;
      const cx = this.pos.x - cfx * back;
      const cz = this.pos.z - cfz * back;
      const cy = Math.max(heightAt(cx, cz) + RUN_SURFACE_Y + 0.95, this.pos.y + height) + shY;
      this._camTarget.set(cx + shX, cy, cz);
      const k = snap ? 1 : 1 - Math.exp(-8.5 * dt);
      this.camera.position.lerp(this._camTarget, k);
      const lookAhead = 4.2 + speedFrac * 3.0;
      const lx = this.pos.x + cfx * lookAhead;
      const lz = this.pos.z + cfz * lookAhead;
      const ly = this.pos.y + 0.84 - (tuck ? 0.08 : 0) + (brake ? 0.06 : 0);
      const kl = snap ? 1 : 1 - Math.exp(-10 * dt);
      this._look.x += (lx - this._look.x) * kl;
      this._look.y += (ly - this._look.y) * kl;
      this._look.z += (lz - this._look.z) * kl;
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(this._look);
      const rollTarget = this.crashed ? 0 : -this.lean * 0.11 + shR;
      this.camRoll = damp(this.camRoll, rollTarget, 6.5, dt);
      if (!this.crashed) this.camera.rotateZ(this.camRoll);
      const targetFov = 64 + Math.min(20, this.speed * 0.5);
      this.camera.fov = damp(this.camera.fov, targetFov, 2.6, dt);
      this.camera.updateProjectionMatrix();
    }

    this._snapCam = false;
    this.updateFirstPersonGear(dt, turnInput, tuck, brake);
  }

  animateRider(dt, elapsed, turnInput, tuck, brake) {
    if (this.view !== 'third') return;
    const isBoard = this.discipline === 'snowboard';
    const model = isBoard ? this.riderBoard : this.riderSki;
    if (!model.root.visible) return;
    const speedFrac = clamp(this.speed / 24, 0, 1);
    const air = this.onGround ? 0 : 1;
    const land = this._landComp || 0;
    const t = elapsed + this.time;

    if (this.crashed) {
      // Splayed, flailing tumble pose while the root rolls over the snow.
      const flail = Math.sin(t * 14);
      const flail2 = Math.cos(t * 11);
      for (let i = 0; i < 2; i++) {
        const sx = i === 0 ? -1 : 1;
        model.legs[i].rotation.set(-0.5 + sx * flail * 0.35, 0, sx * (0.45 + flail2 * 0.15));
        model.knees[i].rotation.set(0.7 + sx * flail2 * 0.4, 0, 0);
      }
      model.upper.rotation.set(-0.15 + flail * 0.08, flail2 * 0.12, flail * 0.12);
      for (let i = 0; i < 2; i++) {
        const sx = i === 0 ? -1 : 1;
        model.arms[i].rotation.set(-0.4 + sx * flail * 0.5, 0, sx * (1.25 + flail2 * 0.25));
        model.elbows[i].rotation.set(-0.55 + sx * flail2 * 0.4, 0, 0);
        if (model.poles[i]) model.poles[i].rotation.set(0.2 + sx * flail * 0.3, 0, sx * -0.2);
      }
      model.head.rotation.set(0.15 + flail * 0.1, 0, 0);
      return;
    }

    // Base crouch: athletic stance, deeper in tuck, braking, airborne and on landing.
    const bend = 0.24 + speedFrac * 0.1 + (tuck ? 0.36 : 0) + (brake ? 0.2 : 0) + air * 0.16 + land * 0.32;

    // --- Legs: inside leg flexes more, outside leg extends; hips angulate into turn ---
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? -1 : 1;
      const inside = isBoard ? turnInput * sx * 0.6 : turnInput * sx;
      const flex = 0.4 + speedFrac * 0.6;
      model.legs[i].rotation.x = -bend * 0.62 - inside * 0.1 * flex - air * 0.1 + land * 0.12;
      model.knees[i].rotation.x = bend * 1.18 + inside * 0.2 * flex + air * 0.25 + land * 0.3;
      // Knees drive toward the inside of the turn (hip angulation).
      model.legs[i].rotation.z = sx * (isBoard ? 0.1 : 0.025) + turnInput * (isBoard ? 0.05 : 0.035) * (0.3 + speedFrac);
      model.legs[i].rotation.y = brake && !isBoard ? sx * 0.16 : 0;
      model.knees[i].rotation.z = 0;
    }

    // --- Torso: counter-rotation, forward fold in tuck, angulation into the carve ---
    const upperPitch = 0.07 + speedFrac * 0.07 + (tuck ? 0.34 : 0) + brake * 0.06 - air * 0.12 + land * 0.22;
    const upperRoll = turnInput * 0.17 * (0.35 + speedFrac * 0.65) * (isBoard ? 1.1 : 1) + land * 0.05;
    const upperYaw = isBoard ? turnInput * 0.16 : -turnInput * 0.1 * speedFrac;
    model.upper.rotation.set(upperPitch, upperYaw, upperRoll);

    // --- Arms: alternating pole plants for skiers, open/trailing balance for boarders ---
    const freq = 3.4 + speedFrac * 1.8;
    const phase = this.time * freq;
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? -1 : 1;
      const shoulder = model.arms[i];
      const elbow = model.elbows[i];
      const ph = phase + (i === 0 ? 0 : Math.PI);
      const swing = Math.sin(ph);
      const reach = Math.max(0, swing);
      const recover = Math.max(0, -swing);
      if (isBoard) {
        // Body-local +X points toward the nose: that arm leads, the other trails.
        const lead = sx;
        shoulder.rotation.x = -0.22 - (lead > 0 ? reach * 0.22 : recover * 0.1) - air * 0.45 - (tuck ? 0.3 : 0) + land * 0.25;
        shoulder.rotation.z = sx * (0.68 + air * 0.42 + (brake ? 0.25 : 0)) - turnInput * 0.14 + swing * 0.05 * sx;
        shoulder.rotation.y = sx * 0.16 + turnInput * 0.1;
        elbow.rotation.x = -0.5 - (lead > 0 ? reach * 0.35 : recover * 0.2) - air * 0.35 - (tuck ? 0.45 : 0);
        elbow.rotation.z = sx * 0.12;
      } else {
        shoulder.rotation.x = -0.42 + (tuck ? 0 : reach * 0.34) - (tuck ? 0.4 : 0) - air * 0.3 + land * 0.3 + brake * 0.1;
        shoulder.rotation.z = sx * (0.2 + air * 0.55 + (brake ? 0.28 : 0) + land * 0.2) - turnInput * 0.08;
        shoulder.rotation.y = sx * 0.06;
        elbow.rotation.x = -0.55 - reach * 0.32 + recover * 0.12 - (tuck ? 0.75 : 0) - air * 0.2 - land * 0.2;
        elbow.rotation.z = 0;
        if (model.poles[i]) {
          const pole = model.poles[i];
          // Plant: tip swings forward; recovery: pole trails back; tuck: tucked under the arm.
          pole.rotation.x = (tuck ? 1.0 : 0.42 - reach * 0.52 + recover * 0.28) + air * 0.45 + land * 0.15;
          pole.rotation.y = 0;
          pole.rotation.z = sx * -0.08 - turnInput * 0.06;
        }
      }
    }

    // --- Head stays level and looks down the hill, countering the torso ---
    model.head.rotation.x = -upperPitch * 0.55 + 0.04 + air * 0.05;
    model.head.rotation.y = (isBoard ? -model.stanceYaw * 0.82 : 0) - upperYaw * 0.7 + turnInput * 0.08 * speedFrac;
    model.head.rotation.z = -upperRoll * 0.55;
  }

  getState() {
    return {
      active: this.active,
      finished: this.finished,
      crashed: this.crashed,
      falls: this.falls,
      speedKmh: this.speed * 3.6,
      time: this.time,
      style: this.style,
      discipline: this.discipline,
      view: this.view,
      onGround: this.onGround,
      airTime: this.airTime,
      runName: this.run?.name || '',
      difficulty: this.run?.difficulty || 'green',
      progress: this.run ? clamp(this.progress / Math.max(1, this.run.length), 0, 1) : 0,
      lateral: this.lateral,
      gatesTotal: this.gates.length,
      gatesPassed: this.gatesPassed,
      gatesMissed: this.gatesMissed,
      gatePenalty: this.gatePenalty,
    };
  }
}
