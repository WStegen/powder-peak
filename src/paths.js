import * as THREE from 'three';
import { heightAt } from './terrain.js';
import { mergeParts } from './utils.js';

/** Per-pole build cost for player-built paths and queue lines. */
export const PATH_POLE_COST = { queue: 40, footpath: 30 };
export const PATH_MIN_POLE_GAP = 2.5;
export const PATH_MAX_POLES = 48;
export const PATH_MIN_LENGTH = 3;
export const QUEUE_LIFT_RADIUS = 70;
export const QUEUE_SLOT_FRONT = 0.6;
export const FOOTPATH_HALF_WIDTH = 1.25;

const SNAP_RADIUS = 22;
const WALK_ROUTE_CACHE_LIMIT = 600;

let nextPathId = 1;

function ropeGeometry(ax, ay, az, bx, by, bz) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  const geo = new THREE.BoxGeometry(0.06, 0.06, len);
  const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  geo.applyQuaternion(q);
  geo.translate((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  return geo;
}

/** Packed-snow ribbon that follows the terrain along a footpath polyline. */
function buildPathRibbonGeometry(points, halfWidth, yOffset) {
  const samples = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const segLen = Math.hypot(b.x - a.x, b.z - a.z);
    const steps = Math.max(1, Math.ceil(segLen / 2.4));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      samples.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
    }
  }
  const last = points[points.length - 1];
  samples.push({ x: last.x, z: last.z });
  const positions = [];
  const indices = [];
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    const prev = samples[Math.max(0, i - 1)];
    const next = samples[Math.min(samples.length - 1, i + 1)];
    let dx = next.x - prev.x;
    let dz = next.z - prev.z;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l;
    dz /= l;
    const nx = dz;
    const nz = -dx;
    const y = heightAt(p.x, p.z) + yOffset;
    positions.push(p.x + nx * halfWidth, y, p.z + nz * halfWidth);
    positions.push(p.x - nx * halfWidth, y, p.z - nz * halfWidth);
    if (i < samples.length - 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function polylineLength(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
  }
  return total;
}

export class PathManager {
  constructor(scene, world = null) {
    this.scene = scene;
    this.world = world;
    this.paths = [];
    this.group = new THREE.Group();
    this.group.name = 'paths';
    scene.add(this.group);

    this._queueByLift = new Map();
    this._walkCache = new Map();
    this._dummy = new THREE.Object3D();

    this.poleMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.02 });
    this.ribbonMat = new THREE.MeshStandardMaterial({
      color: '#eadfc7',
      roughness: 0.98,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });

    // Build-mode preview: a colored guide line plus ghost pole markers.
    this.previewGroup = new THREE.Group();
    this.previewGroup.visible = false;
    scene.add(this.previewGroup);
    this.previewLineMat = new THREE.LineBasicMaterial({ color: 0x45c486, transparent: true, opacity: 0.95 });
    this.previewLine = new THREE.Line(new THREE.BufferGeometry(), this.previewLineMat);
    this.previewLine.frustumCulled = false;
    this.previewGroup.add(this.previewLine);
    this.previewDots = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.18, 1.3, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }),
      PATH_MAX_POLES + 1
    );
    this.previewDots.count = 0;
    this.previewDots.frustumCulled = false;
    this.previewGroup.add(this.previewDots);
  }

  _reindex() {
    this._queueByLift = new Map();
    for (const p of this.paths) {
      if (p.kind === 'queue' && p.liftId != null) this._queueByLift.set(p.liftId, p);
    }
    this._walkCache.clear();
  }

  costFor(kind, poleCount) {
    return Math.max(0, poleCount) * (PATH_POLE_COST[kind] ?? PATH_POLE_COST.footpath);
  }

  measure(points) {
    return polylineLength(points);
  }

  findQueueLift(x, z, lifts, radius = QUEUE_LIFT_RADIUS) {
    let best = null;
    let bestD = Infinity;
    for (const l of lifts || []) {
      if (!l.open) continue;
      const d = Math.hypot(l.base.x - x, l.base.z - z);
      if (d <= radius && d < bestD) {
        bestD = d;
        best = l;
      }
    }
    return best;
  }

  /** Can a pole be planted at (x, z) next? */
  checkPole(kind, x, z, points, opts = {}) {
    const bounds = opts.bounds || { minZ: -230, maxX: 250 };
    const maxX = bounds.maxX - 4;
    const minZ = bounds.minZ + 4;
    if (Math.abs(x) > maxX || z < minZ || z > 190) {
      return { valid: false, reason: 'Keep poles inside the open mountain area.' };
    }
    if (points.length >= PATH_MAX_POLES) {
      return { valid: false, reason: `A line can have at most ${PATH_MAX_POLES} poles — finish it first.` };
    }
    if (points.length > 0) {
      const last = points[points.length - 1];
      const gap = Math.hypot(x - last.x, z - last.z);
      if (gap < PATH_MIN_POLE_GAP) {
        return { valid: false, reason: `Leave a little space between poles (at least ${PATH_MIN_POLE_GAP} m).` };
      }
    }
    for (const b of opts.buildings || []) {
      if (Math.hypot(x - b.x, z - b.z) < (b.def?.radius ?? 4.5) + 0.9) {
        return { valid: false, reason: `${b.def?.name || 'A building'} is in the way — plant the pole further out.` };
      }
    }
    for (const l of opts.lifts || []) {
      if (Math.hypot(x - l.base.x, z - l.base.z) < 4.4 || Math.hypot(x - l.top.x, z - l.top.z) < 4.4) {
        return { valid: false, reason: 'Too close to a lift station — step back a little.' };
      }
    }
    if (kind === 'queue' && points.length === 0 && !this.findQueueLift(x, z, opts.lifts)) {
      return { valid: false, reason: `Start the queue line within ${QUEUE_LIFT_RADIUS} m of a lift base station.` };
    }
    return { valid: true, reason: '' };
  }

  /** Validate a finished path before charging the player. */
  validatePath(kind, points, opts = {}) {
    const poles = points.length;
    const cost = this.costFor(kind, poles);
    const length = this.measure(points);
    if (poles < 2) {
      return { valid: false, reason: 'Plant at least two poles to finish the line.', poles, length, cost };
    }
    if (length < PATH_MIN_LENGTH) {
      return { valid: false, reason: 'Stretch the line out a bit — at least 3 m from end to end.', poles, length, cost };
    }
    let lift = null;
    if (kind === 'queue') {
      lift = this.findQueueLift(points[0].x, points[0].z, opts.lifts);
      if (!lift) {
        return { valid: false, reason: `Start the queue line within ${QUEUE_LIFT_RADIUS} m of a lift base station.`, poles, length, cost };
      }
    }
    return { valid: true, reason: '', poles, length, cost, lift };
  }

  _prepareQueueLine(path, lift) {
    const pts = path.points;
    const first = pts[0];
    const last = pts[pts.length - 1];
    const dFirst = Math.hypot(first.x - lift.base.x, first.z - lift.base.z);
    const dLast = Math.hypot(last.x - lift.base.x, last.z - lift.base.z);
    const front = dLast < dFirst ? [...pts].reverse() : pts.slice();
    path._frontPts = front;
    const cum = [0];
    for (let i = 1; i < front.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(front[i].x - front[i - 1].x, front[i].z - front[i - 1].z));
    }
    path._cum = cum;
    path._total = cum[cum.length - 1];
  }

  createPath(kind, points, opts = {}) {
    if (!Array.isArray(points) || points.length < 2) return null;
    const pts = points.map((p) => ({ x: p.x, z: p.z }));
    let lift = opts.lift || null;
    if (kind === 'queue') {
      if (!lift) lift = this.findQueueLift(pts[0].x, pts[0].z, opts.lifts || []);
      if (!lift) return null;
      // A lift only uses one queue line — a new one replaces the old.
      const old = this.queueLineFor(lift);
      if (old) this.removePath(old.id);
    }
    const path = {
      id: nextPathId++,
      kind: kind === 'queue' ? 'queue' : 'footpath',
      liftId: lift?.id ?? null,
      liftName: lift?.name ?? opts.liftName ?? null,
      points: pts,
      cost: opts.free ? 0 : this.costFor(kind, pts.length),
      mesh: null,
      _frontPts: null,
      _cum: null,
      _total: 0,
    };
    if (path.kind === 'queue' && lift) this._prepareQueueLine(path, lift);
    path.mesh = this.buildMesh(path);
    this.group.add(path.mesh);
    this.paths.push(path);
    this._reindex();
    return path;
  }

  buildMesh(path) {
    const group = new THREE.Group();
    group.name = `path-${path.id}`;
    const pts = path.points;
    const parts = [];
    if (path.kind === 'footpath') {
      const ribbon = new THREE.Mesh(buildPathRibbonGeometry(pts, FOOTPATH_HALF_WIDTH, 0.07), this.ribbonMat);
      ribbon.receiveShadow = true;
      group.add(ribbon);
      // Marker posts line one edge of the packed-snow ribbon so guests walk the
      // middle of the path between the poles without clipping through them.
      const edge = FOOTPATH_HALF_WIDTH - 0.1;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        let dx = next.x - prev.x;
        let dz = next.z - prev.z;
        const l = Math.hypot(dx, dz) || 1;
        dx /= l;
        dz /= l;
        const px = p.x + dz * edge;
        const pz = p.z - dx * edge;
        const y = heightAt(px, pz);
        parts.push({ geo: new THREE.BoxGeometry(0.13, 1.0, 0.13).translate(px, y + 0.5, pz), color: '#7a5236' });
        parts.push({ geo: new THREE.BoxGeometry(0.17, 0.1, 0.17).translate(px, y + 0.86, pz), color: '#e8783c' });
        parts.push({ geo: new THREE.BoxGeometry(0.2, 0.07, 0.2).translate(px, y + 1.02, pz), color: '#f4f8fc' });
      }
    } else {
      const ys = pts.map((p) => heightAt(p.x, p.z));
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const y = ys[i];
        parts.push({ geo: new THREE.BoxGeometry(0.16, 1.25, 0.16).translate(p.x, y + 0.625, p.z), color: '#7a5236' });
        parts.push({ geo: new THREE.BoxGeometry(0.26, 0.1, 0.26).translate(p.x, y + 0.05, p.z), color: '#5b616b' });
        parts.push({ geo: new THREE.BoxGeometry(0.24, 0.08, 0.24).translate(p.x, y + 1.28, p.z), color: '#f4f8fc' });
      }
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const ay = ys[i] + 1.02;
        const by = ys[i + 1] + 1.02;
        const mx = (a.x + b.x) / 2;
        const my = (ay + by) / 2 - 0.14;
        const mz = (a.z + b.z) / 2;
        parts.push({ geo: ropeGeometry(a.x, ay, a.z, mx, my, mz), color: '#d4523a' });
        parts.push({ geo: ropeGeometry(mx, my, mz, b.x, by, b.z), color: '#d4523a' });
      }
    }
    if (parts.length) {
      const geo = mergeParts(parts);
      for (const p of parts) p.geo.dispose();
      const mesh = new THREE.Mesh(geo, this.poleMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }

  removePath(id) {
    const i = this.paths.findIndex((p) => p.id === id);
    if (i < 0) return false;
    const path = this.paths[i];
    this.paths.splice(i, 1);
    if (path.mesh) {
      this.group.remove(path.mesh);
      path.mesh.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
    }
    this._reindex();
    return true;
  }

  removeQueueLinesForLift(liftId) {
    const doomed = this.paths.filter((p) => p.kind === 'queue' && p.liftId === liftId);
    for (const p of doomed) this.removePath(p.id);
    return doomed.length;
  }

  clear() {
    for (const p of this.paths) {
      if (p.mesh) {
        this.group.remove(p.mesh);
        p.mesh.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
        });
      }
    }
    this.paths = [];
    this._reindex();
  }

  queueLineFor(lift) {
    if (!lift) return null;
    return this._queueByLift.get(lift.id) || null;
  }

  /**
   * World position of queue slot `index` along the lift's player-built queue
   * line (front = closest end to the lift base). Queues longer than the line
   * continue straight past the last pole. Returns false when the lift has no
   * custom queue line (caller falls back to the default straight queue).
   */
  queueSlot(lift, index, spacing, out) {
    const path = this._queueByLift.get(lift.id);
    if (!path || !path._frontPts || path._frontPts.length < 2) return false;
    const front = path._frontPts;
    const cum = path._cum;
    const total = path._total;
    const d = QUEUE_SLOT_FRONT + index * spacing;
    if (d <= total) {
      let i = 1;
      while (i < cum.length - 1 && cum[i] < d) i++;
      const a = front[i - 1];
      const b = front[i];
      const seg = cum[i] - cum[i - 1] || 1;
      const t = Math.max(0, Math.min(1, (d - cum[i - 1]) / seg));
      out.set(a.x + (b.x - a.x) * t, 0, a.z + (b.z - a.z) * t);
    } else {
      const n = front.length;
      const a = front[n - 2];
      const b = front[n - 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const l = Math.hypot(dx, dz) || 1;
      const extra = d - total;
      out.set(b.x + (dx / l) * extra, 0, b.z + (dz / l) * extra);
    }
    return true;
  }

  /**
   * Route a walking guest along player-built footpaths when it is a sensible
   * detour. Returns an array of waypoints (pole positions) or null.
   */
  findWalkRoute(fromX, fromZ, toX, toZ) {
    const footpaths = this.paths.filter((p) => p.kind === 'footpath' && p.points.length >= 2);
    if (!footpaths.length) return null;
    const direct = Math.hypot(toX - fromX, toZ - fromZ);
    if (direct < 5) return null;
    const cacheKey = `${Math.round(fromX / 1.5)},${Math.round(fromZ / 1.5)}|${Math.round(toX / 1.5)},${Math.round(toZ / 1.5)}`;
    if (this._walkCache.has(cacheKey)) return this._walkCache.get(cacheKey);

    const nodes = [];
    const pathNodeIds = [];
    for (const fp of footpaths) {
      const ids = [];
      for (const p of fp.points) {
        ids.push(nodes.length);
        nodes.push({ x: p.x, z: p.z });
      }
      pathNodeIds.push(ids);
    }
    const n = nodes.length;
    const adj = Array.from({ length: n }, () => []);
    const addEdge = (a, b, w) => {
      adj[a].push({ to: b, w });
      adj[b].push({ to: a, w });
    };
    for (let pi = 0; pi < footpaths.length; pi++) {
      const ids = pathNodeIds[pi];
      for (let i = 0; i < ids.length - 1; i++) {
        const a = nodes[ids[i]];
        const b = nodes[ids[i + 1]];
        addEdge(ids[i], ids[i + 1], Math.hypot(b.x - a.x, b.z - a.z));
      }
    }
    for (let pi = 0; pi < footpaths.length; pi++) {
      for (let pj = pi + 1; pj < footpaths.length; pj++) {
        const aIds = pathNodeIds[pi];
        const bIds = pathNodeIds[pj];
        for (const ai of aIds) {
          for (const bi of bIds) {
            const d = Math.hypot(nodes[ai].x - nodes[bi].x, nodes[ai].z - nodes[bi].z);
            if (d <= 5) addEdge(ai, bi, d);
          }
        }
      }
    }

    // Guests join each footpath at the pole nearest to them and leave at the
    // pole nearest their target, so they actually walk the line of poles
    // instead of cutting straight across the snow between two middle poles.
    const startDists = new Array(n).fill(Infinity);
    const targetDists = new Array(n).fill(Infinity);
    for (let pi = 0; pi < footpaths.length; pi++) {
      const ids = pathNodeIds[pi];
      let bestS = -1;
      let bestSD = Infinity;
      let bestT = -1;
      let bestTD = Infinity;
      for (const id of ids) {
        const ds = Math.hypot(nodes[id].x - fromX, nodes[id].z - fromZ);
        if (ds < bestSD) {
          bestSD = ds;
          bestS = id;
        }
        const dt = Math.hypot(nodes[id].x - toX, nodes[id].z - toZ);
        if (dt < bestTD) {
          bestTD = dt;
          bestT = id;
        }
      }
      if (bestSD <= SNAP_RADIUS) startDists[bestS] = bestSD;
      if (bestTD <= SNAP_RADIUS) targetDists[bestT] = bestTD;
    }

    const dist = new Array(n).fill(Infinity);
    const prev = new Array(n).fill(-1);
    const visited = new Array(n).fill(false);
    let anyStart = false;
    for (let i = 0; i < n; i++) {
      if (startDists[i] < Infinity) {
        dist[i] = startDists[i];
        anyStart = true;
      }
    }
    if (!anyStart) {
      if (this._walkCache.size >= WALK_ROUTE_CACHE_LIMIT) this._walkCache.clear();
      this._walkCache.set(cacheKey, null);
      return null;
    }
    let bestEnd = -1;
    let bestTotal = Infinity;
    for (let iter = 0; iter < n; iter++) {
      let u = -1;
      let best = Infinity;
      for (let i = 0; i < n; i++) {
        if (!visited[i] && dist[i] < best) {
          best = dist[i];
          u = i;
        }
      }
      if (u < 0) break;
      visited[u] = true;
      const toTarget = targetDists[u];
      if (toTarget < Infinity && best + toTarget < bestTotal) {
        bestTotal = best + toTarget;
        bestEnd = u;
      }
      for (const e of adj[u]) {
        const nd = best + e.w;
        if (nd < dist[e.to]) {
          dist[e.to] = nd;
          prev[e.to] = u;
        }
      }
    }

    let result = null;
    if (bestEnd >= 0 && bestTotal <= direct * 2.4 + 30) {
      const way = [];
      let cur = bestEnd;
      while (cur >= 0) {
        way.push({ x: nodes[cur].x, z: nodes[cur].z });
        cur = prev[cur];
      }
      way.reverse();
      result = way;
    }
    if (this._walkCache.size >= WALK_ROUTE_CACHE_LIMIT) this._walkCache.clear();
    this._walkCache.set(cacheKey, result);
    return result;
  }

  summaries() {
    return this.paths.map((p) => ({
      id: p.id,
      kind: p.kind,
      poles: p.points.length,
      length: this.measure(p.points),
      liftName: p.liftName || null,
    }));
  }

  showPreview(kind, points, hover, valid = true) {
    this.previewGroup.visible = true;
    const pts = hover ? [...points, hover] : points;
    const positions = [];
    const yOff = kind === 'queue' ? 1.02 : 0.22;
    for (const p of pts) positions.push(p.x, heightAt(p.x, p.z) + yOff, p.z);
    if (positions.length >= 6) {
      this.previewLine.geometry.dispose();
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      this.previewLine.geometry = geo;
      this.previewLine.visible = true;
    } else {
      this.previewLine.visible = false;
    }
    this.previewLineMat.color.setHex(valid === false ? 0xe0564a : 0x45c486);
    this.previewDots.material.color.setHex(valid === false ? 0xe0564a : 0xffffff);
    let count = 0;
    for (const p of pts) {
      if (count >= PATH_MAX_POLES + 1) break;
      this._dummy.position.set(p.x, heightAt(p.x, p.z) + 0.65, p.z);
      this._dummy.rotation.set(0, 0, 0);
      this._dummy.scale.setScalar(1);
      this._dummy.updateMatrix();
      this.previewDots.setMatrixAt(count++, this._dummy.matrix);
    }
    this.previewDots.count = count;
    this.previewDots.instanceMatrix.needsUpdate = true;
  }

  hidePreview() {
    this.previewGroup.visible = false;
    this.previewLine.visible = false;
    this.previewDots.count = 0;
  }
}
