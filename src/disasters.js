import * as THREE from 'three';

/**
 * Natural disasters are deliberately rare: the first one can only happen from
 * day 2 onwards, and afterwards there is a long quiet cooldown between events.
 */
export const DISASTER_TYPES = {
  blizzard: {
    id: 'blizzard',
    name: 'Blizzard',
    icon: '🌨️',
    duration: 32,
    weight: 5,
    desc: 'Heavy snow and wind sweep the mountain — guests are heading indoors.',
    guestMult: 0.55,
    incomeMult: 0.8,
  },
  avalanche: {
    id: 'avalanche',
    name: 'Avalanche',
    icon: '🏔️',
    duration: 42,
    weight: 3,
    desc: 'A snow slide buried a run — closed while ski patrol clears it.',
    guestMult: 0.94,
    incomeMult: 0.94,
  },
  outage: {
    id: 'outage',
    name: 'Power outage',
    icon: '⚡',
    duration: 24,
    weight: 2,
    desc: 'The lifts have stopped while the crew resets the power grid.',
    guestMult: 0.85,
    incomeMult: 0.85,
  },
};

export const DISASTER_MIN_DAY = 2;
export const DISASTER_FIRST_DELAY = [200, 380];
export const DISASTER_COOLDOWN = [260, 520];
export const POWDER_BONUS_SECONDS = 60;

const rand = (a, b) => a + Math.random() * (b - a);

/** A lumpy, wind-drifted snow pile that covers part of a buried run. */
function makeAvalancheMound(run) {
  const samples = run.samples;
  const n = samples.length;
  const idx = Math.min(n - 2, Math.max(1, Math.floor(n * (0.38 + Math.random() * 0.24))));
  const s = samples[idx];
  const group = new THREE.Group();
  group.name = `avalanche-mound-${run.id}`;
  group.position.set(s.x, s.y, s.z);
  group.rotation.y = Math.atan2(s.tx, s.tz);

  const snowMat = new THREE.MeshLambertMaterial({ color: 0xf3f9ff });
  const shadeMat = new THREE.MeshLambertMaterial({ color: 0xddecfb });
  const halfW = run.halfWidth ?? 8.4;

  const addMound = (scaleX, scaleY, scaleZ, offX, offZ, offY, mat) => {
    const geo = new THREE.SphereGeometry(1, 14, 10);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const bump = 1 + 0.13 * Math.sin(vx * 5.1 + vz * 3.7) + 0.08 * Math.sin(vz * 7.3 - vy * 4.1);
      pos.setXYZ(i, vx * bump, vy * bump, vz * bump);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(scaleX, scaleY, scaleZ);
    mesh.position.set(offX, offY, offZ);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  addMound(halfW * 1.02, 2.1, 7.2, 0, 0, 0.35, snowMat);
  addMound(halfW * 0.72, 1.55, 4.6, -halfW * 0.32, 4.8, 0.15, shadeMat);
  addMound(halfW * 0.62, 1.35, 3.9, halfW * 0.36, -4.4, 0.1, snowMat);
  addMound(halfW * 0.35, 0.9, 2.2, -halfW * 0.1, -7.2, 0.05, shadeMat);
  return group;
}

export class DisasterManager {
  constructor({ scene, world, runManager, liftManager, guestManager, hooks = {} }) {
    this.scene = scene;
    this.world = world;
    this.runManager = runManager;
    this.liftManager = liftManager;
    this.guestManager = guestManager;
    this.hooks = hooks;
    this.active = null;
    this.cooldown = rand(...DISASTER_FIRST_DELAY);
  }

  getInfo() {
    const a = this.active;
    if (!a) return null;
    const def = DISASTER_TYPES[a.type];
    return {
      type: a.type,
      name: def.name,
      icon: def.icon,
      desc: a.detail || def.desc,
      remaining: Math.max(0, a.remaining),
      duration: a.duration,
    };
  }

  getGuestMult() {
    if (!this.active) return 1;
    return DISASTER_TYPES[this.active.type]?.guestMult ?? 1;
  }

  getIncomeMult() {
    if (!this.active) return 1;
    return DISASTER_TYPES[this.active.type]?.incomeMult ?? 1;
  }

  isRunBlocked(runId) {
    return !!(this.active && this.active.type === 'avalanche' && this.active.runId === runId);
  }

  isLiftBlocked(liftId) {
    return !!(this.active && this.active.type === 'outage' && this.active.liftIds?.includes(liftId));
  }

  update(dt, elapsed) {
    if (this.active) {
      this.active.remaining -= dt;
      if (this.active.type === 'blizzard') {
        const gust = 0.34 + Math.sin(elapsed * 1.7) * 0.1 + Math.sin(elapsed * 0.6) * 0.06;
        this.hooks.setWind?.(gust);
      }
      if (this.active.remaining <= 0) this.endActive();
      return;
    }
    this.cooldown -= dt;
    if (this.cooldown > 0) return;
    const day = this.hooks.getDay?.() ?? 1;
    if (day < DISASTER_MIN_DAY) {
      // Give new resorts a calm first day before anything can happen.
      this.cooldown = 20;
      return;
    }
    if (!this.triggerRandom()) this.cooldown = 30;
  }

  eligibleTypes() {
    const out = ['blizzard'];
    if (this.runManager.runs.some((r) => r.open)) out.push('avalanche');
    if (this.liftManager.lifts.some((l) => l.open)) out.push('outage');
    return out;
  }

  triggerRandom() {
    const types = this.eligibleTypes();
    if (!types.length) return false;
    const weights = types.map((t) => DISASTER_TYPES[t].weight);
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    let pick = types[types.length - 1];
    for (let i = 0; i < types.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        pick = types[i];
        break;
      }
    }
    return this.trigger(pick);
  }

  /** Manually trigger a disaster (also used by automated checks). */
  trigger(type) {
    if (this.active) return false;
    const def = DISASTER_TYPES[type];
    if (!def) return false;
    if (type === 'avalanche') return this.startAvalanche();
    if (type === 'outage') return this.startOutage();
    return this.startBlizzard();
  }

  startBlizzard() {
    const def = DISASTER_TYPES.blizzard;
    this.active = { type: 'blizzard', remaining: def.duration, duration: def.duration, detail: def.desc };
    this.world.setStorm(1);
    this.guestManager.invalidateRoutes();
    this.hooks.audio?.('alarm');
    this.hooks.toast?.(`${def.icon} Blizzard! Heavy snow and wind — guests are heading indoors.`, 'bad');
    this.hooks.refresh?.();
    return true;
  }

  startAvalanche() {
    const def = DISASTER_TYPES.avalanche;
    const openRuns = this.runManager.runs.filter((r) => r.open);
    if (!openRuns.length) return false;
    const run = openRuns[Math.floor(Math.random() * openRuns.length)];
    run.open = false;
    this.guestManager.onRunRemoved(run);
    const mound = makeAvalancheMound(run);
    this.scene.add(mound);
    this.active = {
      type: 'avalanche',
      remaining: def.duration,
      duration: def.duration,
      runId: run.id,
      runName: run.name,
      wasOpen: true,
      mound,
      detail: `A snow slide buried ${run.name} — closed while ski patrol clears it.`,
    };
    this.hooks.audio?.('rumble');
    this.hooks.toast?.(`${def.icon} Avalanche on ${run.name}! The run is closed while ski patrol clears it.`, 'bad');
    this.hooks.refresh?.();
    return true;
  }

  startOutage() {
    const def = DISASTER_TYPES.outage;
    const openLifts = this.liftManager.lifts.filter((l) => l.open);
    if (!openLifts.length) return false;
    const liftIds = openLifts.map((l) => l.id);
    const liftNames = openLifts.map((l) => l.name);
    for (const l of openLifts) {
      l.open = false;
      l.frozen = true;
    }
    this.guestManager.invalidateRoutes();
    this.active = { type: 'outage', remaining: def.duration, duration: def.duration, liftIds, liftNames, detail: def.desc };
    this.hooks.audio?.('alarm');
    this.hooks.toast?.(`${def.icon} Power outage! Lifts are stopped while the crew resets the grid.`, 'bad');
    this.hooks.refresh?.();
    return true;
  }

  removeMound(mound) {
    if (!mound) return;
    this.scene.remove(mound);
    mound.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
  }

  endActive() {
    const a = this.active;
    if (!a) return;
    this.active = null;
    if (a.type === 'blizzard') {
      this.world.setStorm(0);
      this.hooks.setWind?.(0);
      this.hooks.setPowderBonus?.(POWDER_BONUS_SECONDS);
      this.hooks.toast?.('☀️ The blizzard has passed — fresh powder! Guests are thrilled.', 'good');
      this.hooks.audio?.('success');
    } else if (a.type === 'avalanche') {
      this.removeMound(a.mound);
      const run = this.runManager.runs.find((r) => r.id === a.runId);
      if (run) {
        if (a.wasOpen) run.open = true;
        this.guestManager.invalidateRoutes();
        this.hooks.toast?.(`⛷️ Ski patrol cleared ${a.runName} — the run is open again!`, 'good');
      } else {
        this.hooks.toast?.('⛷️ Ski patrol finished clearing the avalanche.', 'good');
      }
      this.hooks.audio?.('success');
    } else if (a.type === 'outage') {
      let restored = 0;
      for (const id of a.liftIds || []) {
        const l = this.liftManager.lifts.find((x) => x.id === id);
        if (l) {
          l.open = true;
          l.frozen = false;
          restored++;
        }
      }
      this.guestManager.invalidateRoutes();
      this.hooks.toast?.(restored ? '⚡ Power restored — lifts are running again.' : '⚡ Power restored.', 'good');
      this.hooks.audio?.('success');
    }
    this.cooldown = rand(...DISASTER_COOLDOWN);
    this.hooks.refresh?.();
  }

  /** Undo any active disaster silently (used when starting a new resort). */
  clear() {
    const a = this.active;
    if (a) {
      if (a.type === 'blizzard') {
        this.world.setStorm(0);
      } else if (a.type === 'avalanche') {
        this.removeMound(a.mound);
        const run = this.runManager.runs.find((r) => r.id === a.runId);
        if (run && a.wasOpen) run.open = true;
      } else if (a.type === 'outage') {
        for (const id of a.liftIds || []) {
          const l = this.liftManager.lifts.find((x) => x.id === id);
          if (l) {
            l.open = true;
            l.frozen = false;
          }
        }
      }
      this.active = null;
    }
    this.cooldown = rand(...DISASTER_FIRST_DELAY);
    this.hooks.setWind?.(0);
  }

  serialize() {
    const a = this.active;
    return {
      cooldown: this.cooldown,
      active: a
        ? {
            type: a.type,
            remaining: a.remaining,
            duration: a.duration,
            runId: a.runId,
            runName: a.runName,
            wasOpen: a.wasOpen,
            liftIds: a.liftIds ? [...a.liftIds] : undefined,
            liftNames: a.liftNames ? [...a.liftNames] : undefined,
            detail: a.detail,
          }
        : null,
    };
  }

  restore(data) {
    if (!data || typeof data !== 'object') return;
    if (Number.isFinite(data.cooldown)) this.cooldown = Math.max(0, data.cooldown);
    const a = data.active;
    if (!a || !DISASTER_TYPES[a.type]) return;
    const def = DISASTER_TYPES[a.type];
    const remaining = Number.isFinite(a.remaining) ? Math.max(0.1, a.remaining) : def.duration;
    if (a.type === 'blizzard') {
      this.active = { type: 'blizzard', remaining, duration: a.duration || def.duration, detail: a.detail || def.desc };
      this.world.setStorm(1);
    } else if (a.type === 'avalanche') {
      const run = this.runManager.runs.find((r) => r.id === a.runId) || this.runManager.runs.find((r) => r.name === a.runName);
      if (!run) return;
      run.open = false;
      const mound = makeAvalancheMound(run);
      this.scene.add(mound);
      this.active = {
        type: 'avalanche',
        remaining,
        duration: a.duration || def.duration,
        runId: run.id,
        runName: run.name,
        wasOpen: a.wasOpen !== false,
        mound,
        detail: a.detail || def.desc,
      };
      this.guestManager.invalidateRoutes();
    } else if (a.type === 'outage') {
      const savedIds = Array.isArray(a.liftIds) ? a.liftIds : [];
      const savedNames = Array.isArray(a.liftNames) ? a.liftNames : [];
      // Lift ids are regenerated on reload, so match by name as well.
      let targets = this.liftManager.lifts.filter((l) => savedIds.includes(l.id) || savedNames.includes(l.name));
      // Legacy saves without names: any lift saved closed was part of the outage.
      if (targets.length === 0) targets = this.liftManager.lifts.filter((l) => !l.open);
      for (const l of targets) {
        l.open = false;
        l.frozen = true;
      }
      this.active = {
        type: 'outage',
        remaining,
        duration: a.duration || def.duration,
        liftIds: targets.map((l) => l.id),
        liftNames: targets.map((l) => l.name),
        detail: a.detail || def.desc,
      };
      this.guestManager.invalidateRoutes();
    }
  }
}
