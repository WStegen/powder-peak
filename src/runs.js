import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD, DIFFICULTIES, classifyRun, heightAt } from './terrain.js';
import { clamp, damp, makeTextTexture, mergeParts, makeSoftCircleTexture } from './utils.js';

export const RUN_NAMES = [
  'Sunrise Run', 'Pine Plunge', 'Powder Alley', 'Cedar Chute', 'Aurora Bowl',
  'Fox Glade', 'Summit Sweep', 'Birch Bend', 'Starlight Run', 'Moose Meadow',
  'Echo Edge', 'Frostline', 'Cocoa Cruise', 'Lynx Lane', 'Snowdrift',
  'Golden Glade', 'Huckleberry Hill', 'Raven Ridge', 'Woolly Way', 'Twilight Traverse',
  'Icicle Alley', 'Bear Cub Bowl', 'Marmot Mile', 'Northern Lights', 'Cloudberry Run',
  'Granite Gully', 'Alpine Arches', 'Bluebird Boulevard', 'Whiteout Way', 'Timberline Trail',
];

export const RUN_HALF_WIDTH = 8.4;
/** Rider / guest ground height above terrain on the groomed run ribbon. */
export const RUN_SURFACE_Y = 0.17;
export const LIFT_TOP_RADIUS = 34;
export const LIFT_BASE_RADIUS = 36;
/** Time added to the ride clock for every slalom gate missed. */
export const SLALOM_PENALTY_SECONDS = 3;

let nextRunId = 1;

function buildSamples(points, step) {
  const samples = [];
  const first = points[0];
  const curvePts = points.map((p) => new THREE.Vector3(p.x, 0, p.z));
  const curve = new THREE.CatmullRomCurve3(curvePts, false, 'centripetal', 0.5);
  const approxLen = Math.max(1, curve.getLength());
  const count = Math.max(2, Math.ceil(approxLen / step));
  let total = 0;
  let prev = { x: first.x, z: first.z };
  for (let k = 0; k <= count; k++) {
    const t = k / count;
    const p = curve.getPoint(t);
    const x = k === 0 ? first.x : k === count ? points[points.length - 1].x : p.x;
    const z = k === 0 ? first.z : k === count ? points[points.length - 1].z : p.z;
    const y = heightAt(x, z);
    if (k > 0) total += Math.hypot(x - prev.x, z - prev.z);
    samples.push({ x, z, y, dist: total });
    prev = { x, z };
  }
  for (let i = 0; i < samples.length; i++) {
    const p0 = samples[Math.max(0, i - 1)];
    const p1 = samples[Math.min(samples.length - 1, i + 1)];
    let tx = p1.x - p0.x;
    let tz = p1.z - p0.z;
    const l = Math.hypot(tx, tz) || 1;
    tx /= l;
    tz /= l;
    samples[i].tx = tx;
    samples[i].tz = tz;
  }
  return { samples, total };
}

function minTurnRadius(samples) {
  const n = samples.length;
  if (n < 5) return Infinity;
  let minR = Infinity;
  for (let i = 2; i < n - 2; i++) {
    const a = samples[i - 2];
    const b = samples[i + 2];
    const angle = Math.abs(Math.atan2(a.tx * b.tz - a.tz * b.tx, a.tx * b.tx + a.tz * b.tz));
    const ds = b.dist - a.dist;
    if (ds > 0.01 && angle > 1e-4) {
      const r = ds / angle;
      if (r < minR) minR = r;
    }
  }
  return minR;
}

function resample(points, step = 1.7) {
  // Drop duplicate clicks so the spline stays well-conditioned.
  let ctrl = [];
  for (const p of points) {
    const prev = ctrl[ctrl.length - 1];
    if (!prev || Math.hypot(p.x - prev.x, p.z - prev.z) > 0.6) ctrl.push({ x: p.x, z: p.z });
  }
  if (ctrl.length < 2) ctrl = points.map((p) => ({ x: p.x, z: p.z }));
  return buildSamples(ctrl, step);
}

function nearestLiftStation(x, z, lifts, station) {
  let best = null;
  let bestD = Infinity;
  for (const l of lifts || []) {
    if (!l.open) continue;
    const p = l[station];
    const d = Math.hypot(p.x - x, p.z - z);
    if (d < bestD) {
      bestD = d;
      best = l;
    }
  }
  return { lift: best, dist: bestD };
}

export function analyzeRun(points, lifts = [], bounds = null, buildings = []) {
  if (!points || points.length < 2) {
    return { valid: false, reason: 'Click at least two points on the mountain.' };
  }
  const minZ = bounds?.minZ ?? WORLD.startMinZ;
  const maxX = bounds?.maxX ?? WORLD.startMaxX;
  for (const p of points) {
    if (Math.abs(p.x) > maxX - 6 || p.z < minZ + 5 || p.z > 190) {
      return { valid: false, reason: 'Keep the run inside the open mountain area.' };
    }
  }
  const start = points[0];
  const end = points[points.length - 1];
  const { samples, total } = resample(points);
  if (samples.length < 2) return { valid: false, reason: 'Run is too short.' };

  let maxDeg = 0;
  let uphill = 0;
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1];
    const b = samples[i];
    const horiz = b.dist - a.dist;
    if (horiz <= 0.001) continue;
    const drop = a.y - b.y;
    if (drop < -0.2) uphill += Math.abs(drop);
    const deg = (Math.atan2(drop, horiz) * 180) / Math.PI;
    if (deg > maxDeg) maxDeg = deg;
  }
  const totalDrop = Math.max(0, samples[0].y - samples[samples.length - 1].y);
  const avgDeg = (Math.atan2(totalDrop, total) * 180) / Math.PI;
  const difficulty = classifyRun({ avgDeg, maxDeg });
  const cost = Math.round((total * 5 + 300) / 10) * 10;

  let valid = true;
  let reason = '';
  if (!lifts || lifts.length === 0) {
    valid = false;
    reason = 'Build a ski lift first — runs must start near a lift top and finish at a lift base.';
  }
  let startLift = null;
  let endLift = null;
  if (valid) {
    const nearTop = nearestLiftStation(start.x, start.z, lifts, 'top');
    const nearBase = nearestLiftStation(end.x, end.z, lifts, 'base');
    if (!nearTop.lift || nearTop.dist > LIFT_TOP_RADIUS) {
      valid = false;
      reason = `Start the run within ${LIFT_TOP_RADIUS} m of a lift top station.`;
    } else if (!nearBase.lift || nearBase.dist > LIFT_BASE_RADIUS) {
      valid = false;
      reason = `Finish the run within ${LIFT_BASE_RADIUS} m of a lift base station.`;
    } else {
      startLift = nearTop.lift;
      endLift = nearBase.lift;
    }
  }
  // The wide corridor may not cut through any building footprint.
  let blockedBuilding = null;
  if (valid && buildings && buildings.length) {
    outer: for (const b of buildings) {
      const radius = (b.def?.radius ?? 4.5) + RUN_HALF_WIDTH + 0.8;
      for (let i = 0; i < samples.length; i += 2) {
        const s = samples[i];
        if (Math.hypot(s.x - b.x, s.z - b.z) < radius) {
          blockedBuilding = b;
          break outer;
        }
      }
    }
    if (blockedBuilding) {
      valid = false;
      reason = `${blockedBuilding.def?.name || 'A building'} is in the way — route the run around it.`;
    }
  }

  if (valid && total < 60) {
    valid = false;
    reason = 'Runs need to be at least 60 m long.';
  } else if (valid && totalDrop < 15) {
    valid = false;
    reason = 'The run needs a real drop — head downhill.';
  } else if (valid && uphill > 24) {
    valid = false;
    reason = 'Too much uphill — runs should flow downhill.';
  } else if (valid && minTurnRadius(samples) < 1.2) {
    valid = false;
    reason = 'A corner is too sharp to fit a wide run — smooth the turn or add a point.';
  } else if (valid) {
    for (let i = 1; i < points.length; i++) {
      if (Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z) > 230) {
        valid = false;
        reason = 'A run segment is too long — add a point in between.';
        break;
      }
    }
    // Wide netted corridors should not fold back onto themselves
    if (valid) {
      const minSep = 15.0;
      outer: for (let i = 0; i < samples.length; i += 3) {
        for (let j = i + 28; j < samples.length; j += 3) {
          const a = samples[i];
          const b = samples[j];
          if (Math.hypot(a.x - b.x, a.z - b.z) < minSep) {
            valid = false;
            reason = 'This wide run folds back onto itself — make wider, sweeping turns.';
            break outer;
          }
        }
      }
    }
  }

  return {
    valid,
    reason,
    length: total,
    drop: totalDrop,
    avgDeg,
    maxDeg,
    difficulty,
    cost,
    samples,
    halfWidth: RUN_HALF_WIDTH,
    startLiftId: startLift?.id ?? null,
    endLiftId: endLift?.id ?? null,
  };
}

/** Nearest distance from a point to a run centreline (uses smoothed samples). */
export function distanceToRun(run, x, z) {
  let best = Infinity;
  if (run?.samples?.length) {
    const samples = run.samples;
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      const dx = s.x - x;
      const dz = s.z - z;
      const d = dx * dx + dz * dz;
      if (d < best) best = d;
    }
    return Math.sqrt(best);
  }
  if (run?.points?.length >= 2) {
    for (let i = 0; i < run.points.length - 1; i++) {
      const a = run.points[i];
      const b = run.points[i + 1];
      const vx = b.x - a.x;
      const vz = b.z - a.z;
      const l2 = vx * vx + vz * vz || 1;
      const t = clamp(((x - a.x) * vx + (z - a.z) * vz) / l2, 0, 1);
      const d = Math.hypot(x - (a.x + vx * t), z - (a.z + vz * t));
      if (d < best) best = d;
    }
  }
  return best;
}

export function sampleRunPoint(run, dist, lateral = 0) {
  const samples = run.samples;
  const d = clamp(dist, 0, run.length);
  let lo = 0;
  let hi = samples.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].dist <= d) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[Math.min(samples.length - 1, lo + 1)];
  const span = b.dist - a.dist || 1;
  const t = clamp((d - a.dist) / span, 0, 1);
  let tx = a.tx + (b.tx - a.tx) * t;
  let tz = a.tz + (b.tz - a.tz) * t;
  const l = Math.hypot(tx, tz) || 1;
  tx /= l;
  tz /= l;
  const bx = a.x + (b.x - a.x) * t;
  const bz = a.z + (b.z - a.z) * t;
  const x = bx + tz * lateral;
  const z = bz - tx * lateral;
  return { x, y: heightAt(x, z), z, tx, tz };
}

/** Effective left/right corridor limits at a distance along the run. */
export function runLateralLimits(run, dist) {
  const samples = run?.samples;
  if (!samples || samples.length === 0) return { left: run?.halfWidth ?? RUN_HALF_WIDTH, right: run?.halfWidth ?? RUN_HALF_WIDTH };
  const n = samples.length;
  const fallback = run.halfWidth ?? RUN_HALF_WIDTH;
  if (!run.edgeLeft || !run.edgeRight) return { left: fallback, right: fallback };
  const d = clamp(dist, 0, run.length ?? samples[n - 1].dist);
  let lo = 0;
  let hi = n - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].dist <= d) lo = mid;
    else hi = mid;
  }
  const hiIdx = Math.min(n - 1, lo + 1);
  const a = samples[lo];
  const b = samples[hiIdx];
  const span = b.dist - a.dist || 1;
  const t = clamp((d - a.dist) / span, 0, 1);
  return {
    left: run.edgeLeft[lo] + (run.edgeLeft[hiIdx] - run.edgeLeft[lo]) * t,
    right: run.edgeRight[lo] + (run.edgeRight[hiIdx] - run.edgeRight[lo]) * t,
  };
}

/** Build an alternating red/blue slalom course along a run. */
export function buildSlalomGates(run) {
  const gates = [];
  const length = run.length;
  if (!run.samples || run.samples.length < 2 || length < 30) return gates;
  const count = clamp(Math.round(length / 30), 2, 14);
  const startDist = Math.max(14, Math.min(34, length * 0.16));
  const endDist = length - Math.max(16, Math.min(34, length * 0.14));
  const usable = Math.max(1, endDist - startDist);
  const spacing = usable / Math.max(1, count - 1);
  for (let i = 0; i < count; i++) {
    const dist = startDist + spacing * i;
    const lim = runLateralLimits(run, dist);
    const safeLeft = Math.max(0.4, lim.left - 0.65);
    const safeRight = Math.max(0.4, lim.right - 0.65);
    const side = i % 2 === 0 ? 1 : -1;
    // Size the gate from the corridor on the side it is placed on, so a tight
    // inside edge on the opposite side never squeezes the gate opening.
    const sideSafe = side > 0 ? safeLeft : safeRight;
    const otherSafe = side > 0 ? safeRight : safeLeft;
    const half = clamp(sideSafe * 0.55, 0.75, 2.25);
    const maxCenterThis = Math.max(0, sideSafe - half);
    const maxCenterOther = Math.max(0, otherSafe - half);
    const desired = side * Math.min(3.2, (run.halfWidth ?? RUN_HALF_WIDTH) * 0.38);
    const center = side > 0
      ? clamp(desired, -maxCenterOther, maxCenterThis)
      : clamp(desired, -maxCenterThis, maxCenterOther);
    const p = sampleRunPoint(run, dist, center);
    gates.push({
      index: i + 1,
      dist,
      x: p.x,
      y: p.y,
      z: p.z,
      tx: p.tx,
      tz: p.tz,
      nx: p.tz,
      nz: -p.tx,
      center,
      half,
      side,
      color: i % 2 === 0 ? '#d9483f' : '#3b73c9',
    });
  }
  return gates;
}

/** Find nearest sample on a run. Returns lateral offset (positive = left of travel). */
export function nearestOnRun(run, x, z, hintIndex = -1, windowSize = 28) {
  const samples = run.samples;
  const n = samples.length;
  if (n === 0) return null;
  let lo = 0;
  let hi = n - 1;
  if (hintIndex >= 0) {
    lo = Math.max(0, hintIndex - windowSize);
    hi = Math.min(n - 1, hintIndex + windowSize);
  }
  let best = lo;
  let bestD = Infinity;
  for (let i = lo; i <= hi; i++) {
    const s = samples[i];
    const d = (s.x - x) * (s.x - x) + (s.z - z) * (s.z - z);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  // if hint window was exhausted, do a full scan once
  if (hintIndex >= 0 && (best === lo && lo > 0 || best === hi && hi < n - 1)) {
    for (let i = 0; i < n; i++) {
      const s = samples[i];
      const d = (s.x - x) * (s.x - x) + (s.z - z) * (s.z - z);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
  }
  const s = samples[best];
  const lateral = (x - s.x) * s.tz + (z - s.z) * -s.tx;
  return { index: best, sample: s, lateral, dist: s.dist, tx: s.tx, tz: s.tz };
}

/**
 * Offset polyline along one edge of a run using mitered normals plus a light
 * relaxation pass. Unlike a raw per-sample normal offset, this never pinches
 * or folds the inside edge of a tight turn, so nets/posts/berms hug the
 * corridor cleanly on both sides.
 */
function offsetLine(samples, halfWidth, side, extra = 0) {
  const n = samples.length;
  // Signed curvature (rad/m) toward the +normal side. Positive = turning
  // toward side +1. Used to pull the inside edge in so it can't loop past the
  // centre of a tight corner.
  const kappa = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = samples[Math.max(0, i - 1)];
    const b = samples[Math.min(n - 1, i + 1)];
    const ds = b.dist - a.dist;
    if (ds > 0.01) {
      let da = Math.atan2(b.tx, b.tz) - Math.atan2(a.tx, a.tz);
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      kappa[i] = da / ds;
    }
  }
  const line = new Array(n);
  for (let i = 0; i < n; i++) {
    const s = samples[i];
    const nx = s.tz * side;
    const nz = -s.tx * side;
    let mx = nx;
    let mz = nz;
    if (i > 0 && i < n - 1) {
      const a = samples[i - 1];
      const b = samples[i + 1];
      const pnx = a.tz * side;
      const pnz = -a.tx * side;
      const nnx = b.tz * side;
      const nnz = -b.tx * side;
      let ax = pnx + nnx;
      let az = pnz + nnz;
      const l = Math.hypot(ax, az);
      if (l > 0.001) {
        ax /= l;
        az /= l;
        const cosHalf = Math.max(0.55, ax * nx + az * nz);
        const miter = Math.min(1.35, 1 / cosHalf);
        mx = ax * miter;
        mz = az * miter;
      }
    }
    // Natural trail width: gentle organic narrowing and widening along the
    // run so it feels cleared from the mountain, not drawn with a ruler.
    const wob =
      1 +
      Math.sin(s.dist * 0.045 + s.x * 0.021 + s.z * 0.017) * 0.055 +
      Math.sin(s.dist * 0.11 - s.x * 0.034) * 0.028;
    let off = (halfWidth + extra) * wob;
    // On the inside of a tight corner keep the edge well inside the local turn
    // radius, otherwise the offset polyline folds over itself. Use the peak
    // inward curvature over a short window so local spikes are covered too.
    let inside = 0;
    for (let j = Math.max(0, i - 3); j <= Math.min(n - 1, i + 3); j++) {
      const v = side * kappa[j];
      if (v > inside) inside = v;
    }
    if (inside > 1e-4) {
      const limit = 0.78 / inside;
      if (off > limit) off = Math.max(0.05, limit);
    }
    line[i] = {
      x: s.x + mx * off,
      z: s.z + mz * off,
      dist: s.dist,
      tx: s.tx,
      tz: s.tz,
    };
  }
  for (let pass = 0; pass < 2 && n > 2; pass++) {
    const prev = line.map((p) => ({ x: p.x, z: p.z }));
    for (let i = 1; i < n - 1; i++) {
      line[i].x = prev[i].x * 0.55 + (prev[i - 1].x + prev[i + 1].x) * 0.225;
      line[i].z = prev[i].z * 0.55 + (prev[i - 1].z + prev[i + 1].z) * 0.225;
    }
  }
  let od = 0;
  line[0].od = 0;
  for (let i = 1; i < n; i++) {
    od += Math.hypot(line[i].x - line[i - 1].x, line[i].z - line[i - 1].z);
    line[i].od = od;
  }
  line.total = od;
  return line;
}

function pointOnLineAtDist(line, dist) {
  const n = line.length;
  if (n === 0) return null;
  if (dist <= line[0].dist) return line[0];
  if (dist >= line[n - 1].dist) return line[n - 1];
  let lo = 0;
  let hi = n - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (line[mid].dist <= dist) lo = mid;
    else hi = mid;
  }
  const a = line[lo];
  const b = line[hi];
  const span = b.dist - a.dist || 1;
  const t = clamp((dist - a.dist) / span, 0, 1);
  return {
    x: a.x + (b.x - a.x) * t,
    z: a.z + (b.z - a.z) * t,
    tx: a.tx + (b.tx - a.tx) * t,
    tz: a.tz + (b.tz - a.tz) * t,
  };
}

function buildRibbonGeometry(samples, halfWidth, yOffset) {
  const n = samples.length;
  // Five columns (edge, shoulder, centre, shoulder, edge) so the trail hugs
  // curved terrain and carries a soft packed-centre gradient. Outer columns
  // come from the mitered edge offset so they match the nets exactly.
  const left = offsetLine(samples, halfWidth, 1);
  const right = offsetLine(samples, halfWidth, -1);
  const cols = 5;
  const pos = new Float32Array(n * cols * 3);
  const uv = new Float32Array(n * cols * 2);
  const col = new Float32Array(n * cols * 3);
  const idx = [];
  const us = [0, 0.25, 0.5, 0.75, 1];
  const edgeC = [1.0, 1.0, 1.0];
  const innerC = [0.965, 0.985, 1.0];
  const centerC = [0.925, 0.955, 0.99];
  const palette = [edgeC, innerC, centerC, innerC, edgeC];
  for (let i = 0; i < n; i++) {
    const s = samples[i];
    const l = left[i];
    const r = right[i];
    const pts = [
      [l.x, l.z],
      [s.x + (l.x - s.x) * 0.5, s.z + (l.z - s.z) * 0.5],
      [s.x, s.z],
      [s.x + (r.x - s.x) * 0.5, s.z + (r.z - s.z) * 0.5],
      [r.x, r.z],
    ];
    const v = s.dist / 5.5;
    const shade = 1 + Math.sin(s.dist * 0.33 + s.x * 0.07) * 0.018;
    for (let c = 0; c < cols; c++) {
      const p = pts[c];
      const o = (i * cols + c) * 3;
      pos[o] = p[0];
      pos[o + 1] = heightAt(p[0], p[1]) + yOffset;
      pos[o + 2] = p[1];
      const uo = (i * cols + c) * 2;
      uv[uo] = us[c] * 1.5;
      uv[uo + 1] = v;
      const co = (i * cols + c) * 3;
      col[co] = palette[c][0] * shade;
      col[co + 1] = palette[c][1] * shade;
      col[co + 2] = palette[c][2] * shade;
    }
  }
  for (let i = 0; i < n - 1; i++) {
    const a = i * cols;
    const b = (i + 1) * cols;
    for (let c = 0; c < cols - 1; c++) {
      const p0 = a + c;
      const p1 = a + c + 1;
      const p2 = b + c;
      const p3 = b + c + 1;
      idx.push(p0, p2, p1, p1, p2, p3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildBermGeometry(samples, halfWidth, outerWidth = 1.35, innerLift = 0.08, outerLift = 0.34) {
  const pos = [];
  const idx = [];
  for (const side of [-1, 1]) {
    const start = pos.length / 3;
    const inner = offsetLine(samples, halfWidth - 0.05, side);
    const outer = offsetLine(samples, halfWidth + outerWidth, side);
    for (let i = 0; i < samples.length; i++) {
      const a = inner[i];
      const b = outer[i];
      pos.push(a.x, heightAt(a.x, a.z) + innerLift, a.z, b.x, heightAt(b.x, b.z) + outerLift, b.z);
    }
    for (let i = 0; i < samples.length - 1; i++) {
      const a = start + i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (side > 0) idx.push(a, c, b, b, c, d);
      else idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildEdgeOutlineGeometry(samples, halfWidth, width = 0.42, yOffset = 0.105) {
  const pos = [];
  const idx = [];
  for (const side of [-1, 1]) {
    const start = pos.length / 3;
    const inner = offsetLine(samples, halfWidth - width, side);
    const outer = offsetLine(samples, halfWidth + 0.04, side);
    for (let i = 0; i < samples.length; i++) {
      const a = inner[i];
      const b = outer[i];
      pos.push(a.x, heightAt(a.x, a.z) + yOffset, a.z, b.x, heightAt(b.x, b.z) + yOffset, b.z);
    }
    for (let i = 0; i < samples.length - 1; i++) {
      const a = start + i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (side > 0) idx.push(a, c, b, b, c, d);
      else idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildEdgeMarkersGeometry(run, halfWidth) {
  const parts = [];
  const stepDist = 24;
  for (const side of [-1, 1]) {
    const line = offsetLine(run.samples, halfWidth, side, 0.32);
    for (let d = 8; d < run.length - 4; d += stepDist) {
      const p = pointOnLineAtDist(line, d);
      const y = heightAt(p.x, p.z);
      parts.push({ geo: new THREE.CylinderGeometry(0.045, 0.06, 1.45, 5).translate(p.x, y + 0.72, p.z), color: '#5a4030' });
      parts.push({ geo: new THREE.CylinderGeometry(0.085, 0.085, 0.2, 6).translate(p.x, y + 1.32, p.z), color: '#e8783c' });
    }
  }
  if (parts.length === 0) return null;
  return mergeParts(parts);
}

let sharedSnowTexture = null;
function makeGroomedSnowTexture() {
  if (sharedSnowTexture) return sharedSnowTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  // Soft off-white packed snow with fine corduroy ridges left by the
  // snowcat, running downhill along the trail.
  ctx.fillStyle = '#f3f8fe';
  ctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 3) {
    ctx.fillStyle = 'rgba(164, 192, 222, 0.20)';
    ctx.fillRect(x, 0, 1.1, 128);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.fillRect(x + 1.4, 0, 1.2, 128);
  }
  // Deterministic windblown streaks and sparkling snow grains
  let seed = 90210;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 128;
    const w = 1 + rnd() * 2.2;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.20)' : 'rgba(178,203,230,0.12)';
    ctx.fillRect(x, 0, w, 128);
  }
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.65)' : 'rgba(190,208,228,0.25)';
    ctx.fillRect(rnd() * 128, rnd() * 128, 1, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  sharedSnowTexture = tex;
  return tex;
}

/** Trail-head sign with the run's name, difficulty badge and length. */
function makeRunSignTexture(run) {
  const width = 768;
  const height = 112;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const diff = DIFFICULTIES[run.difficulty] || DIFFICULTIES.green;
  ctx.fillStyle = '#5a4332';
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, 18);
  ctx.fill();
  ctx.strokeStyle = diff.css;
  ctx.lineWidth = 7;
  ctx.stroke();
  // Difficulty badge
  ctx.beginPath();
  ctx.arc(62, height / 2, 30, 0, Math.PI * 2);
  ctx.fillStyle = diff.css;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#fff7ea';
  ctx.stroke();
  const glyph = { green: '●', blue: '■', red: '▲', black: '◆' }[run.difficulty] || '●';
  ctx.fillStyle = '#fff7ea';
  ctx.font = 'bold 32px Georgia';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, 62, height / 2 + 2);
  // Run name + subtitle
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fff7ea';
  ctx.font = 'bold 46px Georgia';
  ctx.fillText(run.name, 110, 42, width - 140);
  ctx.fillStyle = '#f0d9b5';
  ctx.font = 'bold 22px Georgia';
  const len = Math.round(run.length || 0);
  ctx.fillText(`${diff.label} run · ${len} m`, 112, 82);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildTerrainZone(cx, cz, radius, color, width = 1.15, segments = 72) {
  const group = new THREE.Group();
  // Faint filled disc so the whole valid start/end area reads clearly.
  const discPos = [cx, heightAt(cx, cz) + 0.24, cz];
  const discIdx = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const x = cx + Math.cos(a) * radius;
    const z = cz + Math.sin(a) * radius;
    discPos.push(x, heightAt(x, z) + 0.24, z);
    if (i < segments) discIdx.push(0, i + 1, i + 2);
  }
  const discGeo = new THREE.BufferGeometry();
  discGeo.setAttribute('position', new THREE.Float32BufferAttribute(discPos, 3));
  discGeo.setIndex(discIdx);
  const discMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.12,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.renderOrder = 2;
  group.add(disc);

  // Crisp terrain-following boundary ring.
  const ringPos = [];
  const ringIdx = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const ix = cx + cos * (radius - width / 2);
    const iz = cz + sin * (radius - width / 2);
    const ox = cx + cos * (radius + width / 2);
    const oz = cz + sin * (radius + width / 2);
    ringPos.push(ix, heightAt(ix, iz) + 0.3, iz, ox, heightAt(ox, oz) + 0.3, oz);
    if (i < segments) {
      const a0 = i * 2;
      const b0 = a0 + 1;
      const c0 = a0 + 2;
      const d0 = a0 + 3;
      ringIdx.push(a0, c0, b0, b0, c0, d0);
    }
  }
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringPos, 3));
  ringGeo.setIndex(ringIdx);
  const ringMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.renderOrder = 3;
  group.add(ring);
  return group;
}

function makeZoneLabel(text, bg, accent) {
  const tex = makeTextTexture(text, {
    width: 512,
    height: 96,
    bg,
    fg: '#fff7ea',
    accent,
    font: 'bold 42px Georgia',
  });
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: true })
  );
  sprite.scale.set(11.5, 2.15, 1);
  return sprite;
}

let sharedNetTexture = null;
function makeNetTexture() {
  if (sharedNetTexture) return sharedNetTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(58, 66, 78, 0.7)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  for (let i = -64; i <= 128; i += 8) {
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 64, 64);
    ctx.moveTo(i + 64, 0);
    ctx.lineTo(i, 64);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232, 120, 60, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  sharedNetTexture = tex;
  return tex;
}

/** Net panels + top band along both edges of the run. */
function buildNetsGeometry(samples, halfWidth, topHeight = 1.9) {
  const pos = [];
  const uv = [];
  const idx = [];
  for (const side of [-1, 1]) {
    const line = offsetLine(samples, halfWidth, side, 0.12);
    const startIndex = pos.length / 3;
    for (let i = 0; i < line.length; i++) {
      const p = line[i];
      const y = heightAt(p.x, p.z);
      pos.push(p.x, y + 0.04, p.z, p.x, y + topHeight, p.z);
      const u = p.od / 2.2;
      uv.push(u, 0, u, 1.45);
    }
    for (let i = 0; i < line.length - 1; i++) {
      const a = startIndex + i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (side > 0) idx.push(a, c, b, b, c, d);
      else idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildNetTopGeometry(samples, halfWidth, topHeight = 1.9) {
  const pos = [];
  const idx = [];
  const bandH = 0.14;
  for (const side of [-1, 1]) {
    const line = offsetLine(samples, halfWidth, side, 0.14);
    const startIndex = pos.length / 3;
    for (let i = 0; i < line.length; i++) {
      const p = line[i];
      const y = heightAt(p.x, p.z);
      pos.push(p.x, y + topHeight - bandH, p.z, p.x, y + topHeight + 0.04, p.z);
    }
    for (let i = 0; i < line.length - 1; i++) {
      const a = startIndex + i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (side > 0) idx.push(a, c, b, b, c, d);
      else idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildNetPosts(run, halfWidth) {
  const parts = [];
  const stepDist = 10.5;
  const top = 1.95;
  for (const side of [-1, 1]) {
    const line = offsetLine(run.samples, halfWidth, side, 0.12);
    for (let d = 0; d <= run.length; d += stepDist) {
      const p = pointOnLineAtDist(line, Math.min(d, run.length));
      const y = heightAt(p.x, p.z);
      parts.push({ geo: new THREE.CylinderGeometry(0.045, 0.06, top + 0.2, 5).translate(p.x, y + (top + 0.2) / 2, p.z), color: '#5b616b' });
      parts.push({ geo: new THREE.CylinderGeometry(0.075, 0.075, 0.18, 6).translate(p.x, y + top + 0.09, p.z), color: '#e8783c' });
    }
  }
  if (parts.length === 0) return null;
  return mergeParts(parts);
}

function buildFlagsGeometry(run, halfWidth) {
  const parts = [];
  const stepDist = 34;
  let side = 1;
  const lines = {
    '1': offsetLine(run.samples, halfWidth, 1, 0.9),
    '-1': offsetLine(run.samples, halfWidth, -1, 0.9),
  };
  for (let d = 22; d < run.length - 14; d += stepDist) {
    const p = pointOnLineAtDist(lines[String(side)], d);
    const y = heightAt(p.x, p.z);
    const pole = new THREE.CylinderGeometry(0.05, 0.06, 1.7, 5).translate(p.x, y + 0.85, p.z);
    parts.push({ geo: pole, color: '#5a4030' });
    const flag = new THREE.BoxGeometry(0.62, 0.4, 0.05);
    flag.rotateY(Math.atan2(p.tx, p.tz));
    flag.translate(p.x + 0.32 * p.tz * side, y + 1.45, p.z - 0.32 * p.tx * side);
    parts.push({ geo: flag, color: side > 0 ? '#f2c078' : '#f6ead7' });
    side *= -1;
  }
  if (parts.length === 0) return null;
  return mergeParts(parts);
}

export class RunManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.runs = [];
    this.group = new THREE.Group();
    scene.add(this.group);

    this.previewGroup = new THREE.Group();
    this.previewGroup.visible = false;
    scene.add(this.previewGroup);
    this.zoneGroup = new THREE.Group();
    this.zoneGroup.visible = false;
    scene.add(this.zoneGroup);
    this.previewLineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    this.previewLine = new THREE.Line(new THREE.BufferGeometry(), this.previewLineMat);
    this.previewLine.frustumCulled = false;
    this.previewGroup.add(this.previewLine);
    this.previewRibbonMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.previewRibbon = new THREE.Mesh(new THREE.BufferGeometry(), this.previewRibbonMat);
    this.previewRibbon.frustumCulled = false;
    this.previewGroup.add(this.previewRibbon);
    this.previewDots = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.55, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      80
    );
    this.previewDots.frustumCulled = false;
    this.previewDots.count = 0;
    this.previewGroup.add(this.previewDots);
    this.rideRunId = null;
    this.rideNetsLowered = false;
    // Night-skiing lanterns: warm glow points along open runs + slim lamp posts.
    this.night = 0;
    this._nightTarget = 0;
    this._lanternSig = '';
    this.lanternGlow = null;
    this.lanternPosts = null;
  }

  /** Fade run lanterns in/out with night skiing. */
  setNight(amount) {
    this._nightTarget = Math.max(0, Math.min(1, amount));
  }

  /** Rebuild lantern glow points and lamp posts whenever runs change. */
  buildLanterns() {
    if (this.lanternGlow) {
      this.group.remove(this.lanternGlow);
      this.lanternGlow.geometry.dispose();
      this.lanternGlow.material.dispose();
      this.lanternGlow = null;
    }
    if (this.lanternPosts) {
      this.group.remove(this.lanternPosts);
      this.lanternPosts.geometry.dispose();
      this.lanternPosts.material.dispose();
      this.lanternPosts = null;
    }
    const glowPos = [];
    const parts = [];
    for (const run of this.runs) {
      if (!run.open) continue;
      const step = 36;
      let nextDist = 18;
      let side = 1;
      for (const s of run.samples) {
        if (s.dist < nextDist) continue;
        nextDist += step;
        const lim = runLateralLimits(run, s.dist);
        const extent = Math.min(lim.left, lim.right);
        const lat = side * Math.max(1.6, extent - 1.5);
        side = -side;
        const q = sampleRunPoint(run, s.dist, lat);
        const gy = heightAt(q.x, q.z);
        parts.push({ geo: new THREE.CylinderGeometry(0.055, 0.085, 2.5, 5).translate(q.x, gy + 1.25, q.z), color: '#3a3f47' });
        parts.push({ geo: new THREE.BoxGeometry(0.32, 0.09, 0.32).translate(q.x, gy + 2.53, q.z), color: '#2f343b' });
        glowPos.push(q.x, gy + 2.38, q.z);
        glowPos.push(q.x, gy + 0.18, q.z);
      }
    }
    if (glowPos.length === 0) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(glowPos, 3));
    const mat = new THREE.PointsMaterial({
      map: makeSoftCircleTexture(64),
      color: 0xffd489,
      size: 3.4,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const glow = new THREE.Points(geo, mat);
    glow.frustumCulled = false;
    glow.visible = false;
    this.group.add(glow);
    this.lanternGlow = glow;
    const posts = new THREE.Mesh(mergeParts(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
    posts.frustumCulled = false;
    this.group.add(posts);
    this.lanternPosts = posts;
  }

  /** Raise only the ridden run's nets; all others stay lowered in the snow. */
  setRideMode(active, runId = null) {
    this.rideRunId = active ? runId : null;
    this.rideNetsLowered = false;
    for (const run of this.runs) {
      if (run.nets) run.netTargetY = active && run.id === runId ? 0 : -3.2;
    }
  }

  toggleRideNets() {
    if (!this.rideRunId) return false;
    const run = this.runs.find((r) => r.id === this.rideRunId);
    if (!run || !run.nets) return false;
    this.rideNetsLowered = !this.rideNetsLowered;
    run.netTargetY = this.rideNetsLowered ? -3.2 : 0;
    return this.rideNetsLowered;
  }

  update(dt) {
    for (const run of this.runs) {
      const nets = run.nets;
      if (!nets) continue;
      const target = run.netTargetY ?? -3.2;
      const next = damp(nets.position.y, target, 12, dt);
      nets.position.y = Math.abs(next - target) < 0.01 ? target : next;
      nets.visible = next > -3.15 || target > -3.15;
    }
    if (this.night !== this._nightTarget) {
      const next = damp(this.night, this._nightTarget, 2.2, dt);
      this.night = Math.abs(next - this._nightTarget) < 0.004 ? this._nightTarget : next;
    }
    const sig = this.runs.map((r) => `${r.id}:${r.open ? 1 : 0}:${Math.round(r.length)}`).join('|');
    if (sig !== this._lanternSig) {
      this._lanternSig = sig;
      this.buildLanterns();
    }
    if (this.lanternGlow) {
      this.lanternGlow.visible = this.night > 0.02;
      this.lanternGlow.material.opacity = 0.95 * this.night;
    }
  }

  suggestName() {
    const used = new Set(this.runs.map((r) => r.name));
    for (const n of RUN_NAMES) if (!used.has(n)) return n;
    return `Powder Run ${this.runs.length + 1}`;
  }

  createRun(points, opts = {}) {
    const stats = opts.stats || analyzeRun(points, opts.lifts || [], opts.bounds || null, opts.buildings || []);
    if (!stats.valid) return { ok: false, reason: stats.reason };
    const run = {
      id: nextRunId++,
      name: opts.name || this.suggestName(),
      points: points.map((p) => ({ x: p.x, z: p.z })),
      samples: stats.samples,
      length: stats.length,
      drop: stats.drop,
      avgDeg: stats.avgDeg,
      maxDeg: stats.maxDeg,
      difficulty: stats.difficulty,
      cost: opts.free ? 0 : stats.cost,
      open: opts.open !== false,
      starter: !!opts.starter,
      halfWidth: RUN_HALF_WIDTH,
      startLiftId: opts.startLiftId ?? stats.startLiftId ?? null,
      endLiftId: opts.endLiftId ?? stats.endLiftId ?? null,
      slalom: !!opts.slalom,
      slalomGates: [],
      slalomGroup: null,
    };
    this.buildRunMesh(run);
    this.runs.push(run);
    this.world.pruneNearPath(run.samples, (run.halfWidth ?? RUN_HALF_WIDTH) + 2.6);
    return { ok: true, run };
  }

  buildRunMesh(run) {
    const group = new THREE.Group();
    group.name = `run-${run.id}`;
    const halfW = run.halfWidth;

    // Natural groomed snow trail — no difficulty colouring on the mountain.
    const surfaceGeo = buildRibbonGeometry(run.samples, halfW, RUN_SURFACE_Y - 0.01);
    const surfaceMat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      map: makeGroomedSnowTexture(),
      vertexColors: true,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const surfaceMesh = new THREE.Mesh(surfaceGeo, surfaceMat);
    surfaceMesh.receiveShadow = true;
    group.add(surfaceMesh);
    run.surface = surfaceMesh;

    // Low plowed snowbanks make the groomed trail readable from the overview.
    const bermGeo = buildBermGeometry(run.samples, halfW);
    const bermMat = new THREE.MeshLambertMaterial({
      color: 0xf2f8ff,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const bermMesh = new THREE.Mesh(bermGeo, bermMat);
    bermMesh.receiveShadow = true;
    group.add(bermMesh);
    run.berms = bermMesh;

    // Cool packed-snow edge shading + piste marker poles make the trail readable
    // from the overview without painting it a difficulty colour.
    const edgeGeo = buildEdgeOutlineGeometry(run.samples, halfW);
    const edgeMat = new THREE.MeshLambertMaterial({
      color: 0xd3deea,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
    edgeMesh.receiveShadow = true;
    group.add(edgeMesh);
    run.edges = edgeMesh;

    // Store the actual (curvature-clamped) net boundaries so rider collisions
    // and guest lines match the visible nets around tight corners.
    const netLeftLine = offsetLine(run.samples, halfW, 1, 0.12);
    const netRightLine = offsetLine(run.samples, halfW, -1, 0.12);
    const edgeLeft = new Float32Array(run.samples.length);
    const edgeRight = new Float32Array(run.samples.length);
    for (let i = 0; i < run.samples.length; i++) {
      const s = run.samples[i];
      const l = netLeftLine[i];
      const r = netRightLine[i];
      edgeLeft[i] = (l.x - s.x) * s.tz + (l.z - s.z) * -s.tx;
      edgeRight[i] = -((r.x - s.x) * s.tz + (r.z - s.z) * -s.tx);
    }
    run.edgeLeft = edgeLeft;
    run.edgeRight = edgeRight;

    const markerGeo = buildEdgeMarkersGeometry(run, halfW);
    if (markerGeo) {
      const markerMesh = new THREE.Mesh(
        markerGeo,
        new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })
      );
      markerMesh.castShadow = true;
      group.add(markerMesh);
    }

    // Safety nets live in their own group so they can be lowered out of sight
    // in tycoon view and raised only while riding a run.
    const nets = new THREE.Group();
    nets.name = 'run-nets';
    nets.position.y = -3.2;
    nets.visible = false;
    const netGeo = buildNetsGeometry(run.samples, halfW, 1.9);
    const netMat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      map: makeNetTexture(),
      transparent: true,
      alphaTest: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const netMesh = new THREE.Mesh(netGeo, netMat);
    netMesh.castShadow = false;
    netMesh.receiveShadow = false;
    nets.add(netMesh);

    const netTopGeo = buildNetTopGeometry(run.samples, halfW, 1.9);
    const netTopMesh = new THREE.Mesh(
      netTopGeo,
      new THREE.MeshLambertMaterial({ color: 0xd98552, side: THREE.DoubleSide })
    );
    nets.add(netTopMesh);

    const postsGeo = buildNetPosts(run, halfW);
    if (postsGeo) {
      const posts = new THREE.Mesh(
        postsGeo,
        new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })
      );
      posts.castShadow = true;
      nets.add(posts);
    }
    group.add(nets);
    run.nets = nets;
    run.netTargetY = -3.2;

    // Start gate (wide arch) — merged timber structure + one two-sided sign mesh
    const start = run.samples[0];
    const gate = new THREE.Group();
    const yaw = Math.atan2(start.tx, start.tz);
    gate.position.set(start.x, heightAt(start.x, start.z), start.z);
    gate.rotation.y = yaw;
    const gateHalf = halfW - 0.2;
    {
      const gateParts = [];
      for (const px of [-gateHalf, gateHalf]) {
        gateParts.push({ geo: new THREE.BoxGeometry(0.26, 4.0, 0.26).translate(px, 2.0, 0), color: '#6f4f37' });
        gateParts.push({ geo: new THREE.ConeGeometry(0.3, 0.34, 4).translate(px, 4.16, 0), color: '#f8fbff' });
      }
      gateParts.push({
        geo: new THREE.BoxGeometry(gateHalf * 2 + 0.7, 0.22, 0.24).translate(0, 3.72, 0),
        color: '#6f4f37',
      });
      const gateMesh = new THREE.Mesh(mergeParts(gateParts), new THREE.MeshLambertMaterial({ vertexColors: true }));
      gateMesh.castShadow = true;
      gate.add(gateMesh);
    }
    const tex = makeRunSignTexture(run);
    const signMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
    {
      const front = new THREE.PlaneGeometry(6.6, 0.95).translate(0, 3.08, 0.15);
      const back = new THREE.PlaneGeometry(6.6, 0.95).rotateY(Math.PI).translate(0, 3.08, -0.15);
      const signGeo = mergeGeometries([front, back], false);
      front.dispose();
      back.dispose();
      gate.add(new THREE.Mesh(signGeo, signMat));
    }
    group.add(gate);
    run.gate = gate;

    const flagGeo = buildFlagsGeometry(run, halfW);
    if (flagGeo) {
      const flagMesh = new THREE.Mesh(
        flagGeo,
        new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })
      );
      flagMesh.castShadow = true;
      group.add(flagMesh);
    }

    // Finish arch — merged posts and flags + one sign plane
    const end = run.samples[run.samples.length - 1];
    const finish = new THREE.Group();
    const eyaw = Math.atan2(end.tx, end.tz);
    finish.position.set(end.x, heightAt(end.x, end.z), end.z);
    finish.rotation.y = eyaw;
    {
      const finParts = [];
      for (const px of [-gateHalf, gateHalf]) {
        finParts.push({ geo: new THREE.BoxGeometry(0.22, 3.3, 0.22).translate(px, 1.65, 0), color: '#6f4f37' });
        finParts.push({
          geo: new THREE.BoxGeometry(1.2, 0.7, 0.06).translate(px + (px > 0 ? -0.68 : 0.68), 2.75, 0),
          color: '#f2c078',
        });
      }
      const finMesh = new THREE.Mesh(mergeParts(finParts), new THREE.MeshLambertMaterial({ vertexColors: true }));
      finMesh.castShadow = true;
      finish.add(finMesh);
    }
    const finTex = makeTextTexture('FINISH', { width: 512, height: 96, bg: '#2f2a25', fg: '#fff3dd', accent: '#e8783c', font: 'bold 54px Georgia' });
    const finFront = new THREE.PlaneGeometry(3.2, 0.6).translate(0, 3.35, 0.16);
    const finBack = new THREE.PlaneGeometry(3.2, 0.6).rotateY(Math.PI).translate(0, 3.35, -0.16);
    const finSignGeo = mergeGeometries([finFront, finBack], false);
    finFront.dispose();
    finBack.dispose();
    finish.add(new THREE.Mesh(finSignGeo, new THREE.MeshBasicMaterial({ map: finTex, transparent: true })));
    group.add(finish);

    this.group.add(group);
    run.group = group;
    this.buildSlalomMesh(run);
  }

  /** Turn the slalom course on/off for a run and rebuild its gates. */
  setSlalom(run, enabled) {
    run.slalom = !!enabled;
    this.buildSlalomMesh(run);
    return run.slalom;
  }

  buildSlalomMesh(run) {
    if (run.slalomGroup) {
      run.group.remove(run.slalomGroup);
      run.slalomGroup.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
      run.slalomGroup = null;
    }
    run.slalomGates = [];
    if (!run.slalom) return;
    const gates = buildSlalomGates(run);
    run.slalomGates = gates;
    if (!gates.length) return;
    const parts = [];
    for (const g of gates) {
      const yaw = Math.atan2(g.tx, g.tz);
      for (const s of [1, -1]) {
        const px = g.x + g.nx * g.half * s;
        const pz = g.z + g.nz * g.half * s;
        const py = heightAt(px, pz);
        parts.push({ geo: new THREE.CylinderGeometry(0.055, 0.07, 1.85, 6).translate(px, py + 0.925, pz), color: g.color });
        parts.push({ geo: new THREE.CylinderGeometry(0.082, 0.082, 0.14, 6).translate(px, py + 1.32, pz), color: '#fff7ea' });
        const flag = new THREE.BoxGeometry(0.42, 0.28, 0.045);
        flag.rotateY(yaw);
        flag.translate(px + g.nx * s * 0.24, py + 1.62, pz + g.nz * s * 0.24);
        parts.push({ geo: flag, color: g.color });
      }
    }
    const mesh = new THREE.Mesh(
      mergeParts(parts),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 })
    );
    mesh.castShadow = true;
    const slalomGroup = new THREE.Group();
    slalomGroup.name = `slalom-${run.id}`;
    slalomGroup.add(mesh);
    run.group.add(slalomGroup);
    run.slalomGroup = slalomGroup;
  }

  removeRun(run) {
    const i = this.runs.indexOf(run);
    if (i < 0) return;
    this.runs.splice(i, 1);
    this.group.remove(run.group);
    run.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
  }

  clear() {
    for (const run of [...this.runs]) this.removeRun(run);
  }

  showDrawZones(lifts = []) {
    this.hideDrawZones();
    this.zoneGroup.visible = true;
    for (const lift of lifts) {
      if (!lift.open) continue;
      const startZone = buildTerrainZone(lift.top.x, lift.top.z, LIFT_TOP_RADIUS, 0x45c486);
      const startLabel = makeZoneLabel(`RUN START · ${lift.name}`, '#2f6b55', '#8fe3b8');
      startLabel.position.set(lift.top.x, lift.top.y + 10.2, lift.top.z);
      startZone.add(startLabel);
      this.zoneGroup.add(startZone);

      const endZone = buildTerrainZone(lift.base.x, lift.base.z, LIFT_BASE_RADIUS, 0xe8783c);
      const endLabel = makeZoneLabel(`RUN FINISH · ${lift.name}`, '#8a4b2f', '#f4c08a');
      endLabel.position.set(lift.base.x, lift.base.y + 10.2, lift.base.z);
      endZone.add(endLabel);
      this.zoneGroup.add(endZone);
    }
  }

  hideDrawZones() {
    this.zoneGroup.visible = false;
    for (const child of [...this.zoneGroup.children]) {
      this.zoneGroup.remove(child);
      child.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      });
    }
  }

  showPreview(points, hover, valid = true) {
    this.previewGroup.visible = true;
    const pts = hover ? [...points, hover] : points;
    const positions = [];
    for (const p of pts) positions.push(p.x, heightAt(p.x, p.z) + 0.45, p.z);
    if (positions.length >= 6) {
      this.previewLine.geometry.dispose();
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      this.previewLine.geometry = geo;
      this.previewLine.visible = true;
    } else {
      this.previewLine.visible = false;
    }
    // ribbon preview
    if (pts.length >= 2) {
      const res = resample(pts, 3.2);
      const ribbonGeo = buildRibbonGeometry(res.samples, RUN_HALF_WIDTH * 0.55, 0.28);
      this.previewRibbon.geometry.dispose();
      this.previewRibbon.geometry = ribbonGeo;
      this.previewRibbon.visible = true;
    } else {
      this.previewRibbon.visible = false;
    }
    const dummy = new THREE.Object3D();
    let count = 0;
    for (const p of pts) {
      if (count >= 80) break;
      dummy.position.set(p.x, heightAt(p.x, p.z) + 0.5, p.z);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.previewDots.setMatrixAt(count++, dummy.matrix);
    }
    this.previewDots.count = count;
    this.previewDots.instanceMatrix.needsUpdate = true;

    // Neutral preview when valid; soft red when the route is blocked or incomplete.
    const previewColor = valid === false ? 0xe0564a : 0xffffff;
    this.previewLineMat.color.setHex(previewColor);
    this.previewDots.material.color.setHex(previewColor);
    this.previewRibbonMat.color.setHex(previewColor);
  }

  hidePreview() {
    this.previewGroup.visible = false;
    this.previewLine.visible = false;
    this.previewRibbon.visible = false;
    this.previewDots.count = 0;
  }
}
