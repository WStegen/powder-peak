import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createTerrain, heightAt, raycastTerrain, DIFFICULTIES, WORLD } from './terrain.js';
import { createWorld } from './world.js';
import { RunManager, analyzeRun, RUN_HALF_WIDTH, LIFT_TOP_RADIUS, LIFT_BASE_RADIUS, SLALOM_PENALTY_SECONDS } from './runs.js';
import { LiftManager, LIFT_TYPES, LIFT_ORDER, STAFF_MAX, STAFF_BASE_COST } from './lifts.js';
import { BuildingManager, BUILDING_TYPES, BUILDING_ORDER, BUILDING_MAX_LEVEL, isBuildingSpotValid, getBuildingStats } from './buildings.js';
import { PathManager } from './paths.js';
import { GuestManager } from './guests.js';
import { RiderController } from './rider.js';
import { RESEARCH, RESEARCH_ORDER, RESEARCH_CATEGORIES, canStartResearch, isResearchUnlocked } from './research.js';
import { AudioManager } from './audio.js';
import { UI } from './ui.js';
import { DisasterManager, DISASTER_TYPES, DISASTER_MIN_DAY, DISASTER_FIRST_DELAY, DISASTER_COOLDOWN, POWDER_BONUS_SECONDS } from './disasters.js';
import { clamp, damp, formatMoney } from './utils.js';

const SAVE_KEY = 'powder-peak-save-v2';
const START_MONEY = 5000;

const STARTER_LIFT = { type: 'platter', base: { x: 44, z: 112 }, top: { x: 22, z: -12 }, name: 'Pine Cabin' };
const STARTER_RUN_POINTS = [
  { x: 28, z: -3 }, { x: 60, z: 24 }, { x: 6, z: 58 }, { x: 58, z: 90 }, { x: 48, z: 104 },
];

const CAM_PRESETS = {
  overview: { pos: [212, 222, 530], target: [-18, 84, -112] },
  village: { pos: [150, 56, 320], target: [22, 6, 148] },
  summit: { pos: [235, 305, -130], target: [-20, 205, -530] },
};

const GOALS = [
  { id: 'drawRun', title: 'Draw your own ski run', sub: 'Shape a netted run from a lift top down to a lift base.', reward: 1200, test: () => state.userRunsCreated >= 1 },
  { id: 'cafe', title: 'Build a Cocoa Chalet', sub: 'A warm drink station for chilly skiers.', reward: 900, test: () => buildingManager.buildings.some((b) => b.type === 'cafe') },
  { id: 'restaurant', title: 'Open the Peak Bistro', sub: 'Fill hungry guests with mountain food.', reward: 1200, test: () => buildingManager.buildings.some((b) => b.type === 'restaurant') },
  { id: 'hotel', title: 'Open the Alpine Lodge', sub: 'Give guests a cozy place to stay.', reward: 1600, test: () => buildingManager.buildings.some((b) => b.type === 'hotel') },
  { id: 'secondLift', title: 'Build your second ski lift', sub: 'Add a lift to open new terrain and carry more guests.', reward: 1800, test: () => liftManager.lifts.length >= 2 },
  { id: 'firstResearch', title: 'Complete your first research', sub: 'Pick a branch and research something new.', reward: 1200, test: () => Object.values(state.research.completed).some(Boolean) },
  { id: 'guests40', title: 'Welcome 40 guests', sub: 'Grow your resort’s appeal and capacity.', reward: 2000, test: () => state.guestCount >= 40 },
  { id: 'chairlift', title: 'Open a Sunrise Six cabin', sub: 'Research cabin lift engineering and build a 6-seat cabin lift.', reward: 2200, test: () => liftManager.lifts.some((l) => l.type === 'chair') },
  { id: 'upperMountain', title: 'Open the Upper Summit', sub: 'Research the upper mountain expansion.', reward: 3000, test: () => state.expansions.upper },
  { id: 'fiveRuns', title: 'Open five ski runs', sub: 'A proper trail map takes shape.', reward: 3500, test: () => runManager.runs.filter((r) => r.open).length >= 5 },
  { id: 'ride', title: 'Ride a run in first person', sub: 'Pick a run and take it yourself — skis or snowboard.', reward: 1000, test: () => state.rode === true },
  { id: 'gondola', title: 'Build a Cloud Cabin Gondola', sub: 'Research cabin lifts and connect a new summit.', reward: 4000, test: () => liftManager.lifts.some((l) => l.type === 'gondola') },
  { id: 'ridge', title: 'Open the Alpine Ridge', sub: 'Expand the resort to the east and west ridges.', reward: 5000, test: () => state.expansions.ridge },
  { id: 'guests100', title: 'Welcome 100 guests', sub: 'Become a destination resort.', reward: 5000, test: () => state.guestCount >= 100 },
  { id: 'grandhotel', title: 'Build the Grand Alpine Palace', sub: 'A landmark hotel for 90 guests.', reward: 6000, test: () => buildingManager.buildings.some((b) => b.type === 'grandhotel') },
  { id: 'income200', title: 'Earn $200 per second', sub: 'A thriving, humming mountain economy.', reward: 8000, test: () => state.incomeRate >= 200 },
  { id: 'legacy', title: 'Achieve Powder Peak Legacy', sub: 'Complete the ultimate research project.', reward: 15000, test: () => !!state.research.completed.legacy },
];

// ---------- Renderer / scene ----------
// Detect older integrated GPUs so we can keep the game smooth on modest PCs.
function detectLowEndGpu() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    return /intel.*(hd|uhd|iris)|swiftshader|basic render/i.test(name);
  } catch {
    return false;
  }
}
const LOW_END_GPU = detectLowEndGpu();
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !LOW_END_GPU,
  powerPreference: 'high-performance',
});
const basePixelRatio = Math.min(window.devicePixelRatio || 1, LOW_END_GPU ? 1.0 : 1.5);
let renderQuality = 1;
function applyRenderScale() {
  renderer.setPixelRatio(Math.max(0.6, basePixelRatio * renderQuality));
}
applyRenderScale();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.15, 5400);
camera.position.set(...CAM_PRESETS.overview.pos);
scene.add(camera);

createTerrain(scene);
const world = createWorld(scene);
const liftManager = new LiftManager(scene, world);
const runManager = new RunManager(scene, world);
const buildingManager = new BuildingManager(scene, world);
window.__powderBuildings = buildingManager.buildings;
window.__powderLifts = liftManager.lifts;
const pathManager = new PathManager(scene, world);
const guestManager = new GuestManager(scene, runManager, liftManager, pathManager);
const audio = new AudioManager();

// Soft highlight ring under whichever building, lift or guest is being inspected.
const selectionRing = new THREE.Mesh(
  new THREE.RingGeometry(0.92, 1.06, 48),
  new THREE.MeshBasicMaterial({
    color: 0xffd27a,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
);
selectionRing.rotation.x = -Math.PI / 2;
selectionRing.visible = false;
scene.add(selectionRing);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.target.set(...CAM_PRESETS.overview.target);
controls.minDistance = 12;
controls.maxDistance = 1150;
controls.maxPolarAngle = 1.48;
controls.minPolarAngle = 0.12;
controls.rotateSpeed = 0.62;
controls.zoomSpeed = 0.9;
controls.panSpeed = 0.85;
controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
if (window.innerHeight > window.innerWidth * 1.05) {
  const k = 1.32;
  const p = CAM_PRESETS.overview;
  camera.position.set(
    p.target[0] + (p.pos[0] - p.target[0]) * k,
    p.target[1] + (p.pos[1] - p.target[1]) * k,
    p.target[2] + (p.pos[2] - p.target[2]) * k
  );
}
controls.update();

// ---------- State ----------
const state = {
  mode: 'tycoon',
  money: START_MONEY,
  day: 1,
  dayTimer: 0,
  guestCount: 0,
  lastGuestInt: 0,
  rating: 1,
  capacity: 40,
  targetGuests: 16,
  incomeRate: 0,
  ticketTimer: 0,
  elapsed: 0,
  saveTimer: 0,
  uiTimer: 0,
  goalTimer: 0,
  drawPoints: [],
  drawHover: null,
  placementType: null,
  ghostPos: null,
  ghostValid: false,
  ghostReason: '',
  selectedBuildingId: null,
  selectedLiftId: null,
  selectedGuestId: null,
  liftType: 'platter',
  liftPoints: [],
  liftHover: null,
  liftInfo: null,
  pathKind: 'queue',
  pathPoints: [],
  pathHover: null,
  pathLiftId: null,
  discipline: 'ski',
  sound: true,
  rode: false,
  userRunsCreated: 0,
  objectives: {},
  research: { completed: {}, active: null },
  researchUiTimer: 0,
  powderBonus: 0,
  night: false,
  expansions: { upper: false, ridge: false },
  rideRun: null,
  rideCompleteShown: false,
  tycoonCam: null,
  fresh: true,
};

for (const g of GOALS) state.objectives[g.id] = false;

// ---------- Helpers ----------
function getCompletedSet() {
  const set = new Set();
  for (const [k, v] of Object.entries(state.research.completed)) if (v) set.add(k);
  return set;
}

function getBounds() {
  return {
    minZ: state.expansions.upper ? WORLD.fullMinZ : WORLD.startMinZ,
    maxX: state.expansions.ridge ? WORLD.fullMaxX : WORLD.startMaxX,
  };
}

function isBuildingUnlocked(type) {
  const def = BUILDING_TYPES[type];
  if (!def) return false;
  return !def.requireResearch || !!state.research.completed[def.requireResearch];
}

function isLiftUnlocked(type) {
  const def = LIFT_TYPES[type];
  if (!def) return false;
  return !def.requireResearch || !!state.research.completed[def.requireResearch];
}

function computeBonuses() {
  const b = { appeal: 0, capacity: 0, incomeMult: 0, ticketMult: 0, liftCapacity: 0, guestCap: 0, staffBonus: 0, cabinBoarding: 0 };
  const completed = getCompletedSet();
  for (const id of completed) {
    const item = RESEARCH[id];
    if (!item || !item.bonus) continue;
    b.appeal += item.bonus.appeal || 0;
    b.capacity += item.bonus.capacity || 0;
    b.incomeMult += item.bonus.incomeMult || 0;
    b.ticketMult += item.bonus.ticketMult || 0;
    b.liftCapacity += item.bonus.liftCapacity || 0;
    b.guestCap += item.bonus.guestCap || 0;
    b.staffBonus += item.bonus.staffBonus || 0;
    b.cabinBoarding += item.bonus.cabinBoarding || 0;
  }
  return b;
}

function applyExpansionState() {
  world.setExpansion(state.expansions.upper, state.expansions.ridge);
}

// ---------- UI ----------
const ui = new UI({
  onStartDraw: () => startDraw(),
  onUndoDrawPoint: () => undoDrawPoint(),
  onCancelDraw: () => cancelDraw(),
  onFinishDraw: () => finishDraw(),
  onSelectBuilding: (type) => selectBuilding(type),
  onCancelPlace: () => cancelPlacement(),
  onSelectLift: (type) => selectLiftType(type),
  onCancelLift: () => cancelLiftMode(),
  onUndoLift: () => undoLiftBase(),
  onStartPath: (kind) => selectPathKind(kind),
  onUndoPath: () => undoPathPoint(),
  onCancelPath: () => cancelPathMode(),
  onFinishPath: () => finishPath(),
  onDeletePath: (id) => deletePath(id),
  onStartResearch: (id) => startResearch(id),
  onRideClick: () => openRidePicker(),
  onRideRun: (id) => openRidePicker(id),
  onToggleRun: (id) => toggleRun(id),
  onToggleSlalom: (id) => toggleSlalom(id),
  onDeleteRun: (id) => deleteRun(id),
  onToggleLift: (id) => toggleLift(id),
  onDeleteLift: (id) => deleteLift(id),
  onInspectBuilding: (id) => inspectBuilding(id),
  onUpgradeBuilding: (id) => upgradeBuilding(id),
  onInspectLift: (id) => inspectLift(id),
  onUpgradeLift: (id, type) => upgradeLift(id, type),
  onHireStaff: (id) => hireStaff(id),
  onFireStaff: (id) => fireStaff(id),
  onDemolishBuilding: (id) => demolishBuilding(id),
  onCloseInspector: () => closeInspector(),
  onCameraPreset: (name) => setCameraPreset(name),
  onToggleSound: () => toggleSound(),
  onToggleNight: () => toggleNight(),
  onToggleFullscreen: () => toggleFullscreen(),
  onInstall: () => promptInstall(),
  onHelp: () => ui.showHelp(),
  onNewResort: () => ui.showNewResortConfirm(() => resetNewResort()),
});

ui.populateBuildings(BUILDING_TYPES, BUILDING_ORDER);
ui.populateLifts(LIFT_TYPES, LIFT_ORDER);
ui.setSoundIcon(state.sound);

const IS_TOUCH = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window || !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
if (IS_TOUCH) document.body.classList.add('touch-ui');
const isSmallScreen = () => window.innerWidth <= 700 || window.innerHeight <= 520;
if (isSmallScreen()) ui.setSidebarCollapsed(true);

const UA = navigator.userAgent || '';
const IS_IOS = /iphone|ipad|ipod/i.test(UA) || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
const IS_STANDALONE = !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
const IOS_FULLSCREEN_HINT = 'On iPhone: tap Share, then “Add to Home Screen” to play fullscreen.';

let fsAutoActive = IS_TOUCH && !IS_STANDALONE;
let fsPending = false;

function requestFullscreenSafe() {
  if (document.fullscreenElement) return Promise.resolve(true);
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!req) return Promise.resolve(false);
  try {
    const res = req.call(el);
    if (res && res.then) return res.then(() => true).catch(() => false);
    return Promise.resolve(true);
  } catch {
    return Promise.resolve(false);
  }
}

function toggleFullscreen() {
  if (document.fullscreenElement) {
    fsAutoActive = false;
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) {
      try {
        const res = exit.call(document);
        if (res && res.catch) res.catch(() => {});
      } catch {}
    }
    return;
  }
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!req) {
    ui.showToast(IS_IOS ? IOS_FULLSCREEN_HINT : 'Fullscreen is not available in this browser.', 'info');
    return;
  }
  try {
    const res = req.call(el);
    if (res && res.catch) {
      res.catch(() => ui.showToast(IS_IOS ? IOS_FULLSCREEN_HINT : 'Fullscreen was blocked — tap ⛶ again or add the game to your home screen.', 'info'));
    }
  } catch {
    ui.showToast(IS_IOS ? IOS_FULLSCREEN_HINT : 'Fullscreen is not available in this browser.', 'info');
  }
}

function updateFullscreenUi() {
  const on = !!document.fullscreenElement;
  ui.setFullscreenIcon(on);
  // Once we have been fullscreen (or the player left it), stop auto-entering.
  fsAutoActive = false;
}
document.addEventListener('fullscreenchange', updateFullscreenUi);
document.addEventListener('webkitfullscreenchange', updateFullscreenUi);

// Phones/tablets: hide the browser address/search bar automatically on the
// first tap that the browser accepts. If a request is rejected (e.g. the tap
// was part of a scroll), keep trying on the next tap instead of giving up.
function tryAutoFullscreen(e) {
  if (!fsAutoActive || fsPending || document.fullscreenElement) return;
  if (e && e.type === 'pointerup' && e.pointerType && e.pointerType !== 'touch') return;
  fsPending = true;
  requestFullscreenSafe().then((ok) => {
    fsPending = false;
    if (ok) fsAutoActive = false;
  });
}
if (fsAutoActive) {
  window.addEventListener('pointerup', tryAutoFullscreen, true);
  window.addEventListener('click', tryAutoFullscreen, true);
}

// Install prompt (Add to Home Screen / Install app) for true standalone fullscreen.
let deferredInstallPrompt = null;
function promptInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = deferredInstallPrompt.userChoice;
    if (choice && choice.finally) choice.finally(() => { deferredInstallPrompt = null; ui.showInstallButton(false); });
    return;
  }
  if (IS_IOS) ui.showToast('Tap Share, then “Add to Home Screen” to play fullscreen.', 'info');
  else ui.showToast('Open your browser menu and choose “Install app” or “Add to Home Screen”.', 'info');
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (!IS_STANDALONE) ui.showInstallButton(true);
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  ui.showInstallButton(false);
});
if (IS_IOS && !IS_STANDALONE) ui.showInstallButton(true);
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    } catch {}
  });
}

const rider = new RiderController({
  scene,
  camera,
  onEvent: (type, payload) => handleRiderEvent(type, payload),
});

// On-screen riding controls for phones and tablets.
const rideTouch = document.getElementById('ride-touch');
if (rideTouch) {
  const hold = (btn, prop) => {
    const press = (e) => {
      e.preventDefault();
      btn.classList.add('down');
      rider.input[prop] = true;
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {}
    };
    const release = () => {
      btn.classList.remove('down');
      rider.input[prop] = false;
    };
    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
  };
  rideTouch.querySelectorAll('[data-ride]').forEach((btn) => {
    const act = btn.dataset.ride;
    if (act === 'left' || act === 'right' || act === 'tuck' || act === 'brake') {
      hold(btn, act);
      return;
    }
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.mode !== 'ride') return;
      if (act === 'jump') rider.jump();
      else if (act === 'camera') rider.toggleView();
      else if (act === 'discipline') rider.toggleDiscipline();
      else if (act === 'nets') toggleRideNets();
      else if (act === 'exit') exitRide();
    });
  });
  rideTouch.addEventListener('contextmenu', (e) => e.preventDefault());
}

// ---------- Natural disasters ----------
const disasters = new DisasterManager({
  scene,
  world,
  runManager,
  liftManager,
  guestManager,
  hooks: {
    toast: (text, kind) => ui.showToast(text, kind),
    audio: (name) => {
      if (typeof audio[name] === 'function') audio[name]();
    },
    refresh: () => refreshResortUI(),
    setPowderBonus: (seconds) => {
      state.powderBonus = Math.max(state.powderBonus || 0, seconds);
    },
    setWind: (level) => {
      if (state.mode !== 'ride') audio.setWind(level);
    },
    getDay: () => state.day,
  },
});

// ---------- Economy ----------
function computeEconomy() {
  const openRuns = runManager.runs.filter((r) => r.open);
  const buildings = buildingManager.buildings;
  const openLifts = liftManager.lifts.filter((l) => l.open);
  const bonuses = computeBonuses();
  guestManager.setModifiers(bonuses);
  const completed = getCompletedSet();

  let runAppeal = 0;
  for (const r of openRuns) {
    const bonus = { green: 1, blue: 2, red: 3, black: 4 }[r.difficulty] ?? 1;
    runAppeal += 4 + bonus + Math.min(3, r.length / 280);
  }
  let liftAppeal = 0;
  let liftCap = 0;
  for (const l of openLifts) {
    const def = LIFT_TYPES[l.type];
    liftAppeal += def.appeal * (1 + bonuses.liftCapacity * 0.35);
    liftCap += def.capacity * (1 + bonuses.liftCapacity);
  }
  const buildingAppeal = buildings.reduce((a, b) => a + getBuildingStats(b).appeal, 0);
  const capacity = Math.round(
    16 +
      openRuns.length * 10 +
      buildings.reduce((a, b) => a + getBuildingStats(b).capacity, 0) +
      bonuses.capacity +
      liftCap * 0.6
  );
  const appeal = 3 + runAppeal + buildingAppeal * 0.8 + liftAppeal + bonuses.appeal + completed.size * 1.5;
  const diffSet = new Set(openRuns.map((r) => r.difficulty));
  const ratingRaw =
    1 +
    openRuns.length * 0.22 +
    buildings.length * 0.2 +
    liftManager.lifts.length * 0.22 +
    diffSet.size * 0.16 +
    completed.size * 0.07 +
    Math.min(1.3, state.guestCount / 55) +
    (buildings.some((b) => b.type === 'hotel') ? 0.2 : 0) +
    (state.expansions.upper ? 0.2 : 0) +
    (state.expansions.ridge ? 0.25 : 0);
  state.rating = clamp(Math.round(ratingRaw * 2) / 2, 1, 5);
  state.capacity = Math.min(150, capacity);
  const maxGuests = Math.min(150, capacity + bonuses.guestCap * 0.5);
  const disasterGuestMult = disasters.getGuestMult();
  const powderMult = state.powderBonus > 0 ? 1.2 : 1;
  state.targetGuests = clamp(
    Math.round((appeal * 1.05 + state.rating * 1.6 + bonuses.guestCap * 0.5) * disasterGuestMult * powderMult),
    1,
    maxGuests
  );

  let buildingIncome = 0;
  for (const b of buildings) buildingIncome += getBuildingStats(b).income;
  buildingIncome *= state.guestCount * (1 + bonuses.incomeMult);
  const ticketIncome = state.guestCount * (0.9 + state.rating * 0.28) * (1 + bonuses.ticketMult);
  state.incomeRate = (buildingIncome + ticketIncome) * disasters.getIncomeMult() * (state.night ? 1.2 : 1);
  state._bonuses = bonuses;
  state._buildingIncome = buildingIncome;
}

function refreshStatsUI() {
  computeEconomy();
  ui.updateStats({
    money: state.money,
    guests: state.guestCount,
    capacity: state.capacity,
    rating: state.rating,
    incomeRate: state.incomeRate,
    day: state.day,
  });
}

function refreshResortUI() {
  renderer.shadowMap.needsUpdate = true;
  computeEconomy();
  world.updateTrailMap(runManager.runs, liftManager.lifts);
  const completed = getCompletedSet();
  ui.updateResort(runManager.runs, buildingManager.buildings, BUILDING_TYPES, state.capacity, liftManager.lifts, LIFT_TYPES, pathManager.summaries());
  ui.updateBuildingCards(state.money, state.placementType, completed);
  ui.updateLiftCards(state.money, state.mode === 'lift' ? state.liftType : null, completed);
  ui.updatePathCards(state.mode === 'path' ? state.pathKind : null);
  ui.updateResearch(RESEARCH, RESEARCH_CATEGORIES, completed, state.research.active, state.money);
  ui.updateGoals(GOALS.map((g) => ({ id: g.id, title: g.title, sub: g.sub, reward: g.reward, done: !!state.objectives[g.id] })));
  ui.updateDisasterBanner(disasters.getInfo());
  ui.updateNight(state.night);
  refreshStatsUI();
  updateInspectorLive();
}

function updateInspectorLive() {
  if (state.mode === 'ride') return;
  if (state.selectedGuestId != null) {
    const g = guestManager.guests.find((x) => x.id === state.selectedGuestId && x.active);
    if (!g) {
      closeInspector();
      return;
    }
    ui.updateGuestCard(guestManager.getGuestInfo(g));
  }
  if (state.selectedBuildingId != null) {
    const b = buildingManager.findById(state.selectedBuildingId);
    if (!b) {
      closeInspector();
      return;
    }
    ui.updateBuildingCard(b, BUILDING_TYPES[b.type], buildingUpgradeInfo(b));
  }
  if (state.selectedLiftId != null) {
    const l = liftManager.findById(state.selectedLiftId);
    if (!l) {
      closeInspector();
      return;
    }
    ui.updateLiftCard(l, LIFT_TYPES[l.type], buildLiftOptions(l), {
      riders: guestManager.countOnLift(l),
      rides: l.totalRides || 0,
      ...guestManager.liftQueueInfo(l),
    });
  }
}

function updateModeHint() {
  const hint = document.getElementById('mode-hint');
  if (!hint) return;
  if (state.mode === 'draw') hint.textContent = 'Click to add points · Enter finish · Backspace undo · Esc cancel';
  else if (state.mode === 'place') hint.textContent = 'Click in the village to place · Esc cancel';
  else if (state.mode === 'lift') hint.textContent = 'Click base station, then top station · Esc cancel';
  else if (state.mode === 'path') hint.textContent = 'Click to plant poles · Enter finish · Backspace undo · Esc cancel';
  else hint.textContent = 'Drag to orbit · Scroll to zoom · R to ride';
}

function checkGoals() {
  let changed = false;
  for (const g of GOALS) {
    if (!state.objectives[g.id] && g.test()) {
      state.objectives[g.id] = true;
      state.money += g.reward;
      changed = true;
      ui.showToast(`Goal complete: ${g.title} (+${formatMoney(g.reward)})`, 'good');
      audio.success();
    }
  }
  if (changed) {
    refreshResortUI();
    saveGame();
  }
}

// ---------- Research ----------
function startResearch(id) {
  if (state.mode === 'ride') return;
  const item = RESEARCH[id];
  if (!item) return;
  const completed = getCompletedSet();
  if (!isResearchUnlocked(id, completed)) {
    const missing = item.prereq.find((p) => !completed.has(p));
    ui.showToast(`Research ${RESEARCH[missing]?.name || 'an earlier project'} first.`, 'bad');
    audio.error();
    return;
  }
  const chk = canStartResearch(id, completed, state.research.active?.id || null, state.money);
  if (!chk.ok) {
    ui.showToast(chk.reason, 'bad');
    audio.error();
    return;
  }
  state.money -= item.cost;
  state.research.active = { id, remaining: item.time, total: item.time };
  ui.showToast(`Research started: ${item.name} (${item.time}s)`, 'good');
  audio.build();
  refreshResortUI();
  saveGame();
}

function completeResearch(id) {
  const item = RESEARCH[id];
  if (!item) return;
  state.research.completed[id] = true;
  state.research.active = null;
  if (item.expand?.upper) state.expansions.upper = true;
  if (item.expand?.ridge) state.expansions.ridge = true;
  applyExpansionState();
  ui.showToast(`Research complete: ${item.name}!`, 'good');
  audio.success();
  refreshResortUI();
  checkGoals();
  saveGame();
}

function updateResearchTimer(dt) {
  const active = state.research.active;
  if (!active) return;
  active.remaining -= dt;
  if (active.remaining <= 0) {
    completeResearch(active.id);
  } else {
    state.researchUiTimer += dt;
    if (state.researchUiTimer >= 0.1) {
      state.researchUiTimer = 0;
      ui.updateResearchProgress(active.remaining, active.total);
    }
  }
}

// ---------- Save / load ----------
function saveGame() {
  if (state.mode === 'ride') return;
  try {
    const data = {
      v: 2,
      money: state.money,
      day: state.day,
      elapsed: state.elapsed,
      sound: state.sound,
      discipline: state.discipline,
      rode: state.rode,
      userRunsCreated: state.userRunsCreated,
      objectives: state.objectives,
      research: { completed: state.research.completed, active: state.research.active },
      expansions: state.expansions,
      powderBonus: state.powderBonus || 0,
      night: !!state.night,
      disaster: disasters.serialize(),
      lifts: liftManager.lifts.map((l) => ({ type: l.type, name: l.name, base: l.base, top: l.top, open: l.open, starter: !!l.starter, totalRides: l.totalRides || 0, staff: l.staff || 0 })),
      runs: runManager.runs.map((r) => ({
        name: r.name,
        open: r.open,
        starter: !!r.starter,
        slalom: !!r.slalom,
        points: r.points,
        startLiftId: r.startLiftId,
        endLiftId: r.endLiftId,
      })),
      buildings: buildingManager.buildings.map((b) => ({
        type: b.type, x: b.x, z: b.z, rot: b.rot, level: b.level || 1,
        builtDay: b.builtDay || 1, guestsServed: b.guestsServed || 0, totalEarned: b.totalEarned || 0,
      })),
      paths: pathManager.paths.map((p) => ({ kind: p.kind, liftId: p.liftId, liftName: p.liftName, points: p.points })),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || data.v !== 2) return false;
    state.money = Number.isFinite(data.money) ? data.money : START_MONEY;
    state.day = data.day || 1;
    state.elapsed = data.elapsed || 0;
    state.sound = data.sound !== false;
    state.discipline = data.discipline === 'snowboard' ? 'snowboard' : 'ski';
    state.rode = !!data.rode;
    state.userRunsCreated = data.userRunsCreated || 0;
    if (data.objectives) for (const g of GOALS) state.objectives[g.id] = !!data.objectives[g.id];
    if (data.research) {
      state.research.completed = data.research.completed || {};
      if (data.research.active && RESEARCH[data.research.active.id]) {
        const item = RESEARCH[data.research.active.id];
        state.research.active = {
          id: data.research.active.id,
          remaining: Number.isFinite(data.research.active.remaining) ? data.research.active.remaining : item.time,
          total: item.time,
        };
      }
    }
    if (data.expansions) {
      state.expansions.upper = !!data.expansions.upper;
      state.expansions.ridge = !!data.expansions.ridge;
    }
    // ensure expansion research and flags stay consistent
    if (state.research.completed.upper_mountain) state.expansions.upper = true;
    if (state.research.completed.ridge_expansion) state.expansions.ridge = true;
    applyExpansionState();

    if (Array.isArray(data.lifts)) {
      for (const l of data.lifts) {
        if (!LIFT_TYPES[l.type] || !l.base || !l.top) continue;
        liftManager.createLift(l.type, l.base, l.top, {
          name: l.name,
          open: l.open !== false,
          starter: !!l.starter,
          free: true,
          totalRides: l.totalRides || 0,
          staff: l.staff || 0,
        });
      }
    }
    if (Array.isArray(data.paths)) {
      for (const p of data.paths) {
        if (!p || (p.kind !== 'queue' && p.kind !== 'footpath') || !Array.isArray(p.points) || p.points.length < 2) continue;
        const pts = p.points
          .map((q) => ({ x: Number(q?.x), z: Number(q?.z) }))
          .filter((q) => Number.isFinite(q.x) && Number.isFinite(q.z));
        if (pts.length < 2) continue;
        if (p.kind === 'queue') {
          const lift = liftManager.lifts.find((l) => l.id === p.liftId) || liftManager.lifts.find((l) => l.name === p.liftName);
          if (!lift) continue;
          pathManager.createPath('queue', pts, { lift, free: true });
        } else {
          pathManager.createPath('footpath', pts, { free: true });
        }
      }
    }
    if (Array.isArray(data.runs)) {
      const bounds = getBounds();
      // Lifts may be saved closed (e.g. mid power outage). Validate runs against
      // every lift, then restore the saved open/closed state afterwards.
      const liftOpenStates = liftManager.lifts.map((l) => l.open);
      for (const l of liftManager.lifts) l.open = true;
      for (const r of data.runs) {
        if (!Array.isArray(r.points) || r.points.length < 2) continue;
        let points = r.points;
        // Migrate old saves where Sunrise Run started inside the lift top station.
        if (r.starter && r.name === 'Sunrise Run') {
          const insideStation = liftManager.lifts.some(
            (l) => Math.hypot(l.top.x - points[0].x, l.top.z - points[0].z) < 5
          );
          if (insideStation) points = STARTER_RUN_POINTS;
        }
        const stats = analyzeRun(points, liftManager.lifts, bounds);
        if (!stats.valid) continue;
        runManager.createRun(points, {
          name: r.name,
          open: r.open !== false,
          starter: !!r.starter,
          slalom: !!r.slalom,
          stats,
          free: true,
          startLiftId: stats.startLiftId,
          endLiftId: stats.endLiftId,
        });
      }
      liftManager.lifts.forEach((l, i) => {
        l.open = liftOpenStates[i];
      });
    }
    if (Array.isArray(data.buildings)) {
      for (const b of data.buildings) {
        if (!BUILDING_TYPES[b.type]) continue;
        buildingManager.place(b.type, b.x, b.z, b.rot ?? 0, {
          saved: true,
          level: b.level ?? 1,
          builtDay: b.builtDay ?? 1,
          guestsServed: b.guestsServed ?? 0,
          totalEarned: b.totalEarned ?? 0,
        });
      }
    }
    state.powderBonus = Number.isFinite(data.powderBonus) ? data.powderBonus : 0;
    state.night = !!data.night;
    applyNight();
    if (data.disaster) disasters.restore(data.disaster);
    return true;
  } catch {
    return false;
  }
}

function createStarterResort() {
  if (liftManager.lifts.length === 0) {
    liftManager.createLift(STARTER_LIFT.type, STARTER_LIFT.base, STARTER_LIFT.top, {
      name: STARTER_LIFT.name,
      open: true,
      starter: true,
      free: true,
    });
  }
  const bounds = getBounds();
  const stats = analyzeRun(STARTER_RUN_POINTS, liftManager.lifts, bounds, buildingManager.buildings);
  if (stats.valid) {
    runManager.createRun(STARTER_RUN_POINTS, {
      name: 'Sunrise Run',
      open: true,
      starter: true,
      stats,
      free: true,
      startLiftId: stats.startLiftId,
      endLiftId: stats.endLiftId,
    });
  }
}

// ---------- Draw mode ----------
function startDraw() {
  if (state.mode === 'ride') return;
  cancelPlacement();
  cancelLiftMode();
  cancelPathMode();
  closeInspector();
  state.mode = 'draw';
  state.drawPoints = [];
  state.drawHover = null;
  runManager.showPreview([], null);
  runManager.showDrawZones(liftManager.lifts);
  ui.showDrawHud(null, 0, state.money);
  ui.updateBuildingCards(state.money, null, getCompletedSet());
  if (isSmallScreen()) ui.setSidebarCollapsed(true);
  canvas.style.cursor = 'crosshair';
  updateModeHint();
  audio.click();
}

function refreshDrawPreview() {
  const pts = state.drawPoints;
  const bounds = getBounds();
  const stats = pts.length >= 2 ? analyzeRun(pts, liftManager.lifts, bounds, buildingManager.buildings) : null;
  runManager.showPreview(pts, state.drawHover, stats ? stats.valid : true);
  ui.showDrawHud(stats, pts.length, state.money);
}

function handleDrawClick(point) {
  if (!point) return;
  const bounds = getBounds();
  if (Math.abs(point.x) > bounds.maxX - 6 || point.z < bounds.minZ + 5 || point.z > 190) {
    ui.showToast('Keep points inside the open mountain area.', 'bad');
    return;
  }
  const last = state.drawPoints[state.drawPoints.length - 1];
  if (last && Math.hypot(last.x - point.x, last.z - point.z) < 2.5) return;
  if (state.drawPoints.length >= 60) {
    ui.showToast('That is plenty of points for one run!', 'info');
    return;
  }
  state.drawPoints.push({ x: point.x, z: point.z });
  refreshDrawPreview();
}

function undoDrawPoint() {
  if (state.mode !== 'draw') return;
  state.drawPoints.pop();
  refreshDrawPreview();
}

function finishDraw() {
  if (state.mode !== 'draw') return;
  const bounds = getBounds();
  const stats = analyzeRun(state.drawPoints, liftManager.lifts, bounds, buildingManager.buildings);
  if (!stats.valid) {
    ui.showToast(stats.reason || 'That run is not valid yet.', 'bad');
    audio.error();
    return;
  }
  if (state.money < stats.cost) {
    ui.showToast(`Not enough funds — this run costs ${formatMoney(stats.cost)}.`, 'bad');
    audio.error();
    return;
  }
  const name = runManager.suggestName();
  const res = runManager.createRun(state.drawPoints, {
    stats,
    name,
    open: true,
    startLiftId: stats.startLiftId,
    endLiftId: stats.endLiftId,
    buildings: buildingManager.buildings,
  });
  if (!res.ok) {
    ui.showToast(res.reason || 'Could not build the run.', 'bad');
    audio.error();
    return;
  }
  state.money -= stats.cost;
  state.userRunsCreated++;
  guestManager.invalidateRoutes();
  exitDrawMode();
  audio.build();
  ui.showToast(`New run opened: ${name} (${DIFFICULTIES[stats.difficulty].label}) — wide and netted!`, 'good');
  refreshResortUI();
  checkGoals();
  saveGame();
}

function exitDrawMode() {
  state.mode = 'tycoon';
  state.drawPoints = [];
  state.drawHover = null;
  runManager.hidePreview();
  runManager.hideDrawZones();
  ui.hideDrawHud();
  canvas.style.cursor = '';
  updateModeHint();
  ui.updateBuildingCards(state.money, null, getCompletedSet());
}

function cancelDraw() {
  if (state.mode !== 'draw') return;
  exitDrawMode();
  audio.click();
}

// ---------- Building placement ----------
function selectBuilding(type) {
  if (state.mode === 'ride') return;
  if (state.mode === 'place' && state.placementType === type) {
    cancelPlacement();
    return;
  }
  const def = BUILDING_TYPES[type];
  if (!def) return;
  if (!isBuildingUnlocked(type)) {
    const req = RESEARCH[def.requireResearch];
    ui.showToast(`${def.name} is locked — research ${req?.name || 'it'} first.`, 'bad');
    audio.error();
    return;
  }
  cancelDraw();
  cancelLiftMode();
  cancelPathMode();
  closeInspector();
  if (state.money < def.cost) {
    ui.showToast(`Not enough funds for ${def.name} (${formatMoney(def.cost)}).`, 'bad');
    audio.error();
    return;
  }
  state.mode = 'place';
  state.placementType = type;
  state.ghostPos = null;
  state.ghostValid = false;
  buildingManager.startGhost(type);
  ui.updateBuildingCards(state.money, type, getCompletedSet());
  ui.showPlaceBanner(`Placing ${def.name} (${formatMoney(def.cost)}) — click in the village to build`);
  if (isSmallScreen()) ui.setSidebarCollapsed(true);
  canvas.style.cursor = 'crosshair';
  updateModeHint();
  audio.click();
}

function cancelPlacement() {
  if (state.mode !== 'place' && !buildingManager.ghost) {
    ui.hidePlaceBanner();
    return;
  }
  buildingManager.hideGhost();
  if (state.mode === 'place') state.mode = 'tycoon';
  state.placementType = null;
  state.ghostPos = null;
  state.ghostValid = false;
  ui.hidePlaceBanner();
  ui.updateBuildingCards(state.money, null, getCompletedSet());
  canvas.style.cursor = '';
  updateModeHint();
}

function updateGhostFromPointer(point) {
  if (state.mode !== 'place' || !point || !state.placementType) return;
  const bounds = getBounds();
  const x = clamp(point.x, -(bounds.maxX - 4), bounds.maxX - 4);
  const z = clamp(point.z, 100, 188);
  const def = BUILDING_TYPES[state.placementType];
  const check = isBuildingSpotValid(state.placementType, x, z, buildingManager.buildings, runManager.runs, liftManager.lifts, bounds);
  let valid = check.valid;
  let reason = check.reason;
  if (valid && state.money < def.cost) {
    valid = false;
    reason = 'Not enough funds.';
  }
  state.ghostPos = { x, z, rot: clamp(-x * 0.01, -0.45, 0.45) };
  state.ghostValid = valid;
  state.ghostReason = reason;
  buildingManager.updateGhost(x, z, valid);
}

function handlePlaceClick() {
  if (state.mode !== 'place' || !state.placementType || !state.ghostPos) return;
  const type = state.placementType;
  const def = BUILDING_TYPES[type];
  const { x, z, rot } = state.ghostPos;
  const bounds = getBounds();
  const check = isBuildingSpotValid(type, x, z, buildingManager.buildings, runManager.runs, liftManager.lifts, bounds);
  if (!check.valid) {
    ui.showToast(check.reason || 'Cannot build there.', 'bad');
    audio.error();
    return;
  }
  if (state.money < def.cost) {
    ui.showToast(`Not enough funds for ${def.name}.`, 'bad');
    audio.error();
    cancelPlacement();
    return;
  }
  state.money -= def.cost;
  const building = buildingManager.place(type, x, z, rot, { builtDay: state.day });
  audio.build();
  spawnFloaterAtWorld(building.x, building.y + 6.5, building.z, `-${formatMoney(def.cost)}`, 'cost');
  ui.showToast(`${def.name} built! Guests are going to love it.`, 'good');
  refreshResortUI();
  checkGoals();
  saveGame();
  if (state.money < def.cost) cancelPlacement();
}

// ---------- Lift building mode ----------
function selectLiftType(type) {
  if (state.mode === 'ride') return;
  const def = LIFT_TYPES[type];
  if (!def) return;
  if (!isLiftUnlocked(type)) {
    const req = RESEARCH[def.requireResearch];
    ui.showToast(`${def.name} is locked — research ${req?.name || 'it'} first.`, 'bad');
    audio.error();
    return;
  }
  if (state.mode === 'lift' && state.liftType === type) {
    cancelLiftMode();
    return;
  }
  cancelDraw();
  cancelPlacement();
  cancelPathMode();
  closeInspector();
  state.mode = 'lift';
  state.liftType = type;
  state.liftPoints = [];
  state.liftHover = null;
  state.liftInfo = null;
  liftManager.showPreview(null, null, true);
  ui.updateLiftCards(state.money, type, getCompletedSet());
  ui.showLiftHud({ type, baseSet: false, valid: true, reason: 'Click the mountain to place the base station.' });
  if (isSmallScreen()) ui.setSidebarCollapsed(true);
  canvas.style.cursor = 'crosshair';
  updateModeHint();
  audio.click();
}

function cancelLiftMode() {
  if (state.mode !== 'lift') {
    ui.hideLiftHud();
    return;
  }
  state.mode = 'tycoon';
  state.liftPoints = [];
  state.liftHover = null;
  state.liftInfo = null;
  liftManager.hidePreview();
  ui.hideLiftHud();
  ui.updateLiftCards(state.money, null, getCompletedSet());
  canvas.style.cursor = '';
  updateModeHint();
}

function undoLiftBase() {
  if (state.mode !== 'lift' || state.liftPoints.length === 0) return;
  state.liftPoints = [];
  state.liftHover = null;
  liftManager.showPreview(null, null, true);
  ui.showLiftHud({ type: state.liftType, baseSet: false, valid: true, reason: 'Click the mountain to place the base station.' });
}

function updateLiftPreview(hover) {
  if (state.mode !== 'lift') return;
  const type = state.liftType;
  const def = LIFT_TYPES[type];
  const base = state.liftPoints[0] || null;
  if (!base) {
    liftManager.showPreview(null, hover, true);
    state.liftInfo = { type, baseSet: false, valid: true, reason: hover ? 'Click to place the base station.' : 'Click the mountain to place the base station.' };
    ui.showLiftHud(state.liftInfo);
    return;
  }
  if (!hover) {
    liftManager.showPreview(base, null, true);
    return;
  }
  const bounds = getBounds();
  const check = liftManager.validate(type, base, hover, liftManager.lifts, buildingManager.buildings, bounds, state.money, runManager.runs);
  const info = {
    type,
    baseSet: true,
    length: check.length ?? Math.hypot(hover.x - base.x, hover.z - base.z),
    rise: check.rise ?? heightAt(hover.x, hover.z) - heightAt(base.x, base.z),
    cost: check.cost ?? liftManager.computeCost(type, Math.hypot(hover.x - base.x, hover.z - base.z)),
    valid: check.valid,
    reason: check.reason || `${def.name} ready — click to build.`,
  };
  state.liftInfo = info;
  liftManager.showPreview(base, hover, check.valid);
  ui.showLiftHud(info);
}

function handleLiftClick(point) {
  if (state.mode !== 'lift' || !point) return;
  if (!isLiftUnlocked(state.liftType)) {
    ui.showToast(`${LIFT_TYPES[state.liftType].name} needs research first.`, 'bad');
    audio.error();
    return;
  }
  const bounds = getBounds();
  if (Math.abs(point.x) > bounds.maxX - 6 || point.z < bounds.minZ + 5 || point.z > 190) {
    ui.showToast('Keep lift stations inside the open mountain area.', 'bad');
    return;
  }
  if (state.liftPoints.length === 0) {
    state.liftPoints.push({ x: point.x, z: point.z });
    const base = state.liftPoints[0];
    liftManager.showPreview(base, point, true);
    ui.showLiftHud({ type: state.liftType, baseSet: true, valid: true, reason: 'Base station set — click higher up the mountain to place the top station.' });
    audio.click();
    return;
  }
  const type = state.liftType;
  const base = state.liftPoints[0];
  const top = { x: point.x, z: point.z };
  const check = liftManager.validate(type, base, top, liftManager.lifts, buildingManager.buildings, bounds, state.money, runManager.runs);
  if (!check.valid) {
    ui.showToast(check.reason || 'Cannot build the lift there.', 'bad');
    audio.error();
    return;
  }
  state.money -= check.cost;
  const lift = liftManager.createLift(type, base, top, { name: liftManager.suggestName(), open: true });
  guestManager.invalidateRoutes();
  audio.build();
  spawnFloaterAtWorld(lift.base.x, lift.base.y + 7, lift.base.z, `-${formatMoney(check.cost)}`, 'cost');
  ui.showToast(`${lift.name} (${LIFT_TYPES[type].name}) opened!`, 'good');
  state.liftPoints = [];
  state.liftHover = null;
  state.liftInfo = null;
  cancelLiftMode();
  refreshResortUI();
  checkGoals();
  saveGame();
}

// ---------- Paths & queue lines ----------
function selectPathKind(kind) {
  if (state.mode === 'ride') return;
  if (kind !== 'queue' && kind !== 'footpath') return;
  if (state.mode === 'path' && state.pathKind === kind) {
    cancelPathMode();
    return;
  }
  cancelDraw();
  cancelPlacement();
  cancelLiftMode();
  closeInspector();
  state.mode = 'path';
  state.pathKind = kind;
  state.pathPoints = [];
  state.pathHover = null;
  state.pathLiftId = null;
  pathManager.hidePreview();
  ui.updatePathCards(kind);
  updatePathPreview(null);
  if (isSmallScreen()) ui.setSidebarCollapsed(true);
  canvas.style.cursor = 'crosshair';
  updateModeHint();
  audio.click();
}

function cancelPathMode() {
  if (state.mode !== 'path') {
    ui.hidePathHud();
    ui.updatePathCards(null);
    return;
  }
  state.mode = 'tycoon';
  state.pathPoints = [];
  state.pathHover = null;
  state.pathLiftId = null;
  pathManager.hidePreview();
  ui.hidePathHud();
  ui.updatePathCards(null);
  canvas.style.cursor = '';
  updateModeHint();
}

function pathHoverCheck(hover) {
  if (!hover) return null;
  return pathManager.checkPole(state.pathKind, hover.x, hover.z, state.pathPoints, {
    bounds: getBounds(),
    buildings: buildingManager.buildings,
    lifts: liftManager.lifts,
  });
}

function updatePathPreview(hover) {
  if (state.mode !== 'path') return;
  const kind = state.pathKind;
  const pts = state.pathPoints;
  const hoverCheck = pathHoverCheck(hover);
  const placed = pts.length >= 2 ? pathManager.validatePath(kind, pts, { lifts: liftManager.lifts }) : null;
  const length = pts.length >= 2 ? pathManager.measure(pts) : 0;
  const cost = pathManager.costFor(kind, pts.length);
  const lift = kind === 'queue'
    ? (pts.length ? liftManager.findById(state.pathLiftId) : hover ? pathManager.findQueueLift(hover.x, hover.z, liftManager.lifts) : null)
    : null;
  let reason;
  let valid = true;
  if (pts.length === 0) {
    if (hover && hoverCheck && !hoverCheck.valid) {
      reason = hoverCheck.reason;
      valid = false;
    } else {
      reason = kind === 'queue'
        ? 'Click near a lift base to plant the first pole (within 70 m).'
        : 'Click the mountain to plant the first pole.';
      valid = hoverCheck ? hoverCheck.valid : true;
    }
  } else if (hover && hoverCheck && !hoverCheck.valid) {
    reason = hoverCheck.reason;
    valid = false;
  } else if (pts.length < 2) {
    reason = 'Plant at least one more pole, then press Finish or Enter.';
    valid = true;
  } else if (!placed.valid) {
    reason = placed.reason;
    valid = false;
  } else if (state.money < placed.cost) {
    reason = `Not enough funds — this line costs ${formatMoney(placed.cost)}.`;
    valid = false;
  } else {
    reason = kind === 'queue'
      ? `Queue line for ${lift?.name || 'the lift'} ready — press Finish or Enter.`
      : 'Footpath ready — press Finish or Enter.';
    valid = true;
  }
  const canFinish = !!(placed && placed.valid && state.money >= placed.cost);
  pathManager.showPreview(kind, pts, hover, hoverCheck ? hoverCheck.valid : true);
  ui.showPathHud({
    kind,
    liftName: lift?.name || null,
    poles: pts.length,
    length,
    cost,
    valid,
    reason,
    canFinish,
  });
}

function handlePathClick(point) {
  if (state.mode !== 'path' || !point) return;
  const x = point.x;
  const z = point.z;
  const check = pathManager.checkPole(state.pathKind, x, z, state.pathPoints, {
    bounds: getBounds(),
    buildings: buildingManager.buildings,
    lifts: liftManager.lifts,
  });
  if (!check.valid) {
    ui.showToast(check.reason || 'Cannot plant a pole there.', 'bad');
    audio.error();
    return;
  }
  if (state.pathKind === 'queue' && state.pathPoints.length === 0) {
    const lift = pathManager.findQueueLift(x, z, liftManager.lifts);
    if (!lift) {
      ui.showToast('Start the queue line within 70 m of a lift base station.', 'bad');
      audio.error();
      return;
    }
    state.pathLiftId = lift.id;
  }
  state.pathPoints.push({ x, z });
  audio.click();
  updatePathPreview(state.pathHover);
}

function undoPathPoint() {
  if (state.mode !== 'path' || state.pathPoints.length === 0) return;
  state.pathPoints.pop();
  if (state.pathPoints.length === 0) state.pathLiftId = null;
  updatePathPreview(state.pathHover);
  audio.click();
}

function finishPath() {
  if (state.mode !== 'path') return;
  const kind = state.pathKind;
  const pts = state.pathPoints;
  const info = pathManager.validatePath(kind, pts, { lifts: liftManager.lifts });
  if (!info.valid) {
    ui.showToast(info.reason || 'Finish the line first.', 'bad');
    audio.error();
    return;
  }
  if (state.money < info.cost) {
    ui.showToast(`Not enough funds — this line costs ${formatMoney(info.cost)}.`, 'bad');
    audio.error();
    return;
  }
  const existing = kind === 'queue' && info.lift ? pathManager.queueLineFor(info.lift) : null;
  const created = pathManager.createPath(kind, pts, { lift: info.lift, lifts: liftManager.lifts });
  if (!created) {
    ui.showToast('Could not build that line there.', 'bad');
    audio.error();
    return;
  }
  state.money -= info.cost;
  const label = kind === 'queue' ? `Queue line for ${info.lift.name}` : 'Footpath';
  cancelPathMode();
  audio.build();
  ui.showToast(
    kind === 'queue'
      ? `${label}${existing ? ' rebuilt' : ' built'} — guests will wait between the poles!`
      : 'Footpath built — guests will walk between your poles!',
    'good'
  );
  refreshResortUI();
  saveGame();
}

function deletePath(id) {
  if (state.mode === 'ride') return;
  const path = pathManager.paths.find((p) => p.id === id);
  if (!path) return;
  pathManager.removePath(id);
  audio.click();
  ui.showToast(path.kind === 'queue' ? 'Queue line removed — guests use the default lane.' : 'Footpath removed.', 'info');
  refreshResortUI();
  saveGame();
}

// ---------- Inspect / demolish / upgrade ----------
function buildingUpgradeInfo(b) {
  const stats = getBuildingStats(b);
  if (!stats.nextLevel) {
    return { maxed: true, level: stats.level, nextLevel: null, cost: 0, unlocked: true, affordable: false, reason: 'Fully upgraded' };
  }
  const completed = getCompletedSet();
  const needsResearch = stats.nextLevel >= BUILDING_MAX_LEVEL && !completed.has('concierge');
  const cost = stats.upgradeCost;
  const affordable = state.money >= cost;
  let reason;
  if (needsResearch) reason = 'Requires Concierge Service research';
  else if (!affordable) reason = `Need ${formatMoney(cost - state.money)} more`;
  else reason = '+35% income, appeal and capacity';
  return { maxed: false, level: stats.level, nextLevel: stats.nextLevel, cost, unlocked: !needsResearch, affordable, reason };
}

function buildLiftOptions(lift) {
  const completed = getCompletedSet();
  const currentIdx = LIFT_ORDER.indexOf(lift.type);
  return LIFT_ORDER.slice(currentIdx + 1).map((type) => {
    const def = LIFT_TYPES[type];
    const unlocked = !def.requireResearch || completed.has(def.requireResearch);
    const cost = liftManager.upgradeCost(lift, type);
    const affordable = state.money >= cost;
    let reason;
    if (!unlocked) reason = `Research ${RESEARCH[def.requireResearch]?.name || 'it'} first`;
    else if (!affordable) reason = `${def.speed.toFixed(1)} m/s · ${def.capacity} riders · need ${formatMoney(cost - state.money)} more`;
    else reason = `${def.speed.toFixed(1)} m/s · ${def.capacity} riders · ${def.appeal} appeal`;
    return { type, def, cost, unlocked, affordable, reason };
  });
}

function updateSelectionRing() {
  const setRing = (x, z, radius) => {
    selectionRing.position.set(x, heightAt(x, z) + 0.14, z);
    selectionRing.scale.setScalar(radius);
    selectionRing.visible = true;
  };
  if (state.selectedBuildingId != null) {
    const b = buildingManager.findById(state.selectedBuildingId);
    if (b) {
      setRing(b.x, b.z, b.def.radius + 0.6);
      return;
    }
  }
  if (state.selectedLiftId != null) {
    const l = liftManager.findById(state.selectedLiftId);
    if (l) {
      setRing(l.base.x, l.base.z, 6.0);
      return;
    }
  }
  if (state.selectedGuestId != null) {
    const g = guestManager.guests.find((x) => x.id === state.selectedGuestId && x.active);
    if (g) {
      setRing(g.x, g.z, 1.1);
      return;
    }
  }
  selectionRing.visible = false;
}

function inspectBuilding(id) {
  const b = buildingManager.findById(id);
  if (!b) return;
  state.selectedBuildingId = id;
  state.selectedLiftId = null;
  state.selectedGuestId = null;
  ui.showBuildingCard(b, BUILDING_TYPES[b.type], buildingUpgradeInfo(b));
  updateSelectionRing();
  audio.click();
}

function inspectLift(id) {
  const lift = liftManager.findById(id);
  if (!lift) return;
  state.selectedLiftId = id;
  state.selectedBuildingId = null;
  state.selectedGuestId = null;
    ui.showLiftCard(lift, LIFT_TYPES[lift.type], buildLiftOptions(lift), {
      riders: guestManager.countOnLift(lift),
      rides: lift.totalRides || 0,
      ...guestManager.liftQueueInfo(lift),
    });
  updateSelectionRing();
  audio.click();
}

function inspectGuest(guest) {
  if (!guest || !guest.active) return;
  state.selectedGuestId = guest.id;
  state.selectedBuildingId = null;
  state.selectedLiftId = null;
  ui.showGuestCard(guestManager.getGuestInfo(guest));
  updateSelectionRing();
  audio.click();
}

function closeInspector() {
  state.selectedBuildingId = null;
  state.selectedLiftId = null;
  state.selectedGuestId = null;
  ui.hideInspector();
  selectionRing.visible = false;
}

function demolishBuilding(id) {
  const b = buildingManager.findById(id);
  if (!b) return;
  const def = BUILDING_TYPES[b.type];
  const refund = Math.floor(def.cost * 0.5);
  buildingManager.remove(b);
  state.money += refund;
  closeInspector();
  ui.showToast(`${def.name} removed (+${formatMoney(refund)} salvage)`, 'info');
  audio.build();
  refreshResortUI();
  saveGame();
}

function upgradeBuilding(id) {
  const b = buildingManager.findById(id);
  if (!b) return;
  const info = buildingUpgradeInfo(b);
  if (info.maxed) return;
  if (!info.unlocked) {
    ui.showToast('Research Concierge Service to unlock the final building upgrade.', 'bad');
    audio.error();
    return;
  }
  if (state.money < info.cost) {
    ui.showToast(`Not enough funds — upgrade costs ${formatMoney(info.cost)}.`, 'bad');
    audio.error();
    return;
  }
  state.money -= info.cost;
  b.level = info.nextLevel;
  spawnFloaterAtWorld(b.x, b.y + 6.8, b.z, `-${formatMoney(info.cost)}`, 'cost');
  ui.showToast(`${BUILDING_TYPES[b.type].name} renovated to Level ${b.level}!`, 'good');
  audio.build();
  refreshResortUI();
  saveGame();
  inspectBuilding(id);
}

function staffHireCost(lift) {
  return STAFF_BASE_COST * ((lift.staff || 0) + 1);
}

function hireStaff(id) {
  const lift = liftManager.findById(id);
  if (!lift) return;
  const staff = lift.staff || 0;
  if (staff >= STAFF_MAX) {
    ui.showToast(`${lift.name} already has a full crew of attendants.`, 'info');
    return;
  }
  const cost = staffHireCost(lift);
  if (state.money < cost) {
    ui.showToast(`Not enough funds — hiring an attendant costs ${formatMoney(cost)}.`, 'bad');
    audio.error();
    return;
  }
  state.money -= cost;
  lift.staff = staff + 1;
  liftManager.updateStaffVisual(lift);
  spawnFloaterAtWorld(lift.base.x, lift.base.y + 6.2, lift.base.z, `-${formatMoney(cost)}`, 'cost');
  ui.showToast(`Hired a lift attendant for ${lift.name} (${lift.staff}/${STAFF_MAX}) — cabins load faster!`, 'good');
  audio.build();
  refreshResortUI();
  saveGame();
  inspectLift(id);
}

function fireStaff(id) {
  const lift = liftManager.findById(id);
  if (!lift) return;
  const staff = lift.staff || 0;
  if (staff <= 0) return;
  lift.staff = staff - 1;
  liftManager.updateStaffVisual(lift);
  ui.showToast(`Attendant left ${lift.name} (${lift.staff}/${STAFF_MAX}).`, 'info');
  audio.click();
  refreshResortUI();
  saveGame();
  inspectLift(id);
}

function upgradeLift(id, newType) {
  const lift = liftManager.findById(id);
  const target = LIFT_TYPES[newType];
  if (!lift || !target) return;
  if (LIFT_ORDER.indexOf(newType) <= LIFT_ORDER.indexOf(lift.type)) return;
  if (!isLiftUnlocked(newType)) {
    ui.showToast(`${target.name} needs research first.`, 'bad');
    audio.error();
    return;
  }
  const cost = liftManager.upgradeCost(lift, newType);
  if (state.money < cost) {
    ui.showToast(`Not enough funds — upgrade costs ${formatMoney(cost)}.`, 'bad');
    audio.error();
    return;
  }
  state.money -= cost;
  liftManager.upgradeLift(lift, newType);
  guestManager.onLiftUpgraded(lift);
  guestManager.invalidateRoutes();
  spawnFloaterAtWorld(lift.base.x, lift.base.y + 7, lift.base.z, `-${formatMoney(cost)}`, 'cost');
  ui.showToast(`${lift.name} upgraded to ${target.name}!`, 'good');
  audio.build();
  refreshResortUI();
  saveGame();
  inspectLift(id);
}

// ---------- Run / lift actions ----------
function toggleRun(id) {
  const run = runManager.runs.find((r) => r.id === id);
  if (!run) return;
  if (disasters.isRunBlocked(id)) {
    ui.showToast(`${run.name} is buried under snow — ski patrol is clearing it.`, 'bad');
    audio.error();
    return;
  }
  if (!run.open) {
    const startLift = liftManager.findById(run.startLiftId);
    const endLift = liftManager.findById(run.endLiftId);
    if (!startLift || !endLift) {
      ui.showToast('This run needs its connected lift before it can reopen.', 'bad');
      audio.error();
      return;
    }
  }
  run.open = !run.open;
  guestManager.invalidateRoutes();
  ui.showToast(run.open ? `${run.name} is open again.` : `${run.name} closed for a rest.`, 'info');
  audio.click();
  refreshResortUI();
  saveGame();
}

function toggleSlalom(id) {
  const run = runManager.runs.find((r) => r.id === id);
  if (!run) return;
  const enabled = runManager.setSlalom(run, !run.slalom);
  ui.showToast(
    enabled
      ? `${run.name}: slalom course set — ${run.slalomGates.length} gates, +${SLALOM_PENALTY_SECONDS}s per miss.`
      : `${run.name}: slalom course removed.`,
    'info'
  );
  audio.click();
  refreshResortUI();
  saveGame();
}

function deleteRun(id) {
  const run = runManager.runs.find((r) => r.id === id);
  if (!run) return;
  const refund = Math.round(run.cost * 0.3);
  runManager.removeRun(run);
  guestManager.onRunRemoved(run);
  state.money += refund;
  ui.showToast(`${run.name} removed (+${formatMoney(refund)} salvage)`, 'info');
  audio.click();
  refreshResortUI();
  saveGame();
}

function toggleLift(id) {
  const lift = liftManager.findById(id);
  if (!lift) return;
  if (disasters.isLiftBlocked(id)) {
    ui.showToast(`${lift.name} is waiting for the power to come back.`, 'bad');
    audio.error();
    return;
  }
  lift.open = !lift.open;
  guestManager.invalidateRoutes();
  ui.showToast(lift.open ? `${lift.name} is running again.` : `${lift.name} closed for maintenance.`, 'info');
  audio.click();
  refreshResortUI();
  saveGame();
}

function deleteLift(id) {
  const lift = liftManager.findById(id);
  if (!lift) return;
  const dependent = runManager.runs.filter((r) => r.startLiftId === lift.id || r.endLiftId === lift.id);
  for (const r of dependent) r.open = false;
  const refund = lift.starter ? 0 : Math.floor(liftManager.currentValue(lift) * 0.35);
  if (state.selectedLiftId === id) closeInspector();
  guestManager.clearLiftQueue(lift);
  for (const g of guestManager.guests) {
    if (g.active && g.lift === lift) guestManager.abortToVillage(g);
  }
  liftManager.removeLift(lift);
  pathManager.removeQueueLinesForLift(lift.id);
  guestManager.invalidateRoutes();
  state.money += refund;
  if (dependent.length) {
    ui.showToast(`${lift.name} removed. ${dependent.length} connected run(s) closed.`, 'info');
  } else {
    ui.showToast(`${lift.name} removed (+${formatMoney(refund)} salvage)`, 'info');
  }
  audio.build();
  refreshResortUI();
  saveGame();
}

function presetPosition(name) {
  const p = CAM_PRESETS[name];
  if (!p) return null;
  // Portrait phones have a much narrower horizontal view — pull back so the whole slope fits.
  if (window.innerHeight > window.innerWidth * 1.05) {
    const k = name === 'overview' ? 1.32 : 1.2;
    return [
      p.target[0] + (p.pos[0] - p.target[0]) * k,
      p.target[1] + (p.pos[1] - p.target[1]) * k,
      p.target[2] + (p.pos[2] - p.target[2]) * k,
    ];
  }
  return p.pos;
}

function setCameraPreset(name) {
  if (state.mode === 'ride') return;
  const p = CAM_PRESETS[name];
  if (!p) return;
  const pos = presetPosition(name);
  camera.position.set(...pos);
  controls.target.set(...p.target);
  controls.update();
}

// ---------- Ride mode ----------
function openRidePicker(runId = null) {
  if (state.mode === 'ride') return;
  if (runManager.runs.length === 0) {
    ui.showToast('Draw a run on the mountain first!', 'bad');
    audio.error();
    return;
  }
  cancelDraw();
  cancelPlacement();
  cancelLiftMode();
  closeInspector();
  ui.showRidePicker(runManager.runs, runId, state.discipline, (rid, disc) => startRide(rid, disc), (id) => toggleSlalom(id));
  audio.click();
}

function startRide(runId, discipline) {
  const run = runManager.runs.find((r) => r.id === runId);
  if (!run) return;
  if (!run.open) {
    ui.showToast('That run is closed — open it first.', 'bad');
    return;
  }
  cancelDraw();
  cancelPlacement();
  cancelLiftMode();
  cancelPathMode();
  closeInspector();
  state.discipline = discipline;
  state.rideRun = run;
  state.rideCompleteShown = false;
  const fromTycoon = state.mode !== 'ride';
  state.mode = 'ride';
  if (fromTycoon || !state.tycoonCam) {
    state.tycoonCam = { pos: camera.position.clone(), target: controls.target.clone() };
  }
  controls.enabled = false;
  ui.setRideMode(true);
  ui.setSidebarCollapsed(false);
  runManager.setRideMode(true, run.id);
  ui.setRideNets(false);
  rider.enter(run, discipline);
  ui.updateRideHud(rider.getState());
  audio.ensure();
  audio.resume();
  audio.click();
  if (!state.rode) {
    state.rode = true;
    checkGoals();
  }
}

function exitRide() {
  rider.exit();
  runManager.setRideMode(false);
  state.mode = 'tycoon';
  state.rideRun = null;
  state.rideCompleteShown = false;
  controls.enabled = true;
  if (state.tycoonCam) {
    camera.position.copy(state.tycoonCam.pos);
    controls.target.copy(state.tycoonCam.target);
  }
  camera.fov = 48;
  camera.up.set(0, 1, 0);
  camera.updateProjectionMatrix();
  controls.update();
  ui.setRideMode(false);
  audio.setWind(0);
  if (isSmallScreen()) ui.setSidebarCollapsed(true);
  updateModeHint();
  refreshResortUI();
  saveGame();
}

function toggleRideNets() {
  if (state.mode !== 'ride') return;
  const lowered = runManager.toggleRideNets();
  ui.setRideNets(lowered);
  ui.flashRide(lowered ? 'Safety nets lowered' : 'Safety nets raised');
}

function toggleSound() {
  state.sound = !state.sound;
  audio.ensure();
  audio.setEnabled(state.sound);
  ui.setSoundIcon(state.sound);
  if (state.sound) audio.click();
  saveGame();
}

function applyNight() {
  world.setNight(state.night ? 1 : 0);
  runManager.setNight(state.night ? 1 : 0);
  ui.updateNight(state.night);
}

function toggleNight() {
  state.night = !state.night;
  applyNight();
  refreshResortUI();
  audio.click();
  ui.showToast(
    state.night ? '🌙 Night skiing is on — lanterns lit and +20% income!' : '☀️ Back to sunny daylight skiing.',
    'good'
  );
  saveGame();
}

function resetNewResort() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {}
  if (state.mode === 'draw') exitDrawMode();
  cancelPathMode();
  cancelPlacement();
  cancelLiftMode();
  closeInspector();
  disasters.clear();
  state.powderBonus = 0;
  buildingManager.clear();
  runManager.clear();
  liftManager.clear();
  pathManager.clear();
  guestManager.clear();
  state.money = START_MONEY;
  state.day = 1;
  state.dayTimer = 0;
  state.guestCount = 0;
  state.lastGuestInt = 0;
  state.rode = false;
  state.userRunsCreated = 0;
  state.objectives = {};
  for (const g of GOALS) state.objectives[g.id] = false;
  state.research = { completed: {}, active: null };
  state.expansions = { upper: false, ridge: false };
  state.night = false;
  applyExpansionState();
  applyNight();
  state.discipline = 'ski';
  state.elapsed = 0;
  state.mode = 'tycoon';
  state.rideRun = null;
  state.rideCompleteShown = false;
  state.drawPoints = [];
  state.placementType = null;
  state.liftPoints = [];
  state.pathPoints = [];
  state.pathHover = null;
  state.pathLiftId = null;
  createStarterResort();
  setCameraPreset('overview');
  refreshResortUI();
  updateModeHint();
  saveGame();
  ui.showToast('A fresh Powder Peak awaits!', 'good');
  audio.success();
}

function handleRiderEvent(type, payload) {
  if (type === 'jump') {
    audio.jump();
  } else if (type === 'land') {
    audio.land();
    if (payload.bonus > 0) {
      const spinTxt = payload.spin > 4.2 ? ' · spin!' : '';
      ui.flashRide(`+${payload.bonus} style${spinTxt}`);
    }
  } else if (type === 'net') {
    audio.error();
    ui.flashRide(`Safety net! -40 style (${payload.falls} fall${payload.falls === 1 ? '' : 's'})`);
  } else if (type === 'gate') {
    if (payload.passed) {
      audio.click();
      ui.flashRide(`Gate ${payload.index}/${payload.total} ✓`);
    } else {
      audio.error();
      ui.flashRide(`Missed gate ${payload.index}/${payload.total} · +${payload.penalty}s`);
    }
  } else if (type === 'finish') {
    if (state.rideCompleteShown) return;
    state.rideCompleteShown = true;
    audio.setWind(0.03);
    audio.success();
    const run = state.rideRun;
    ui.showRunComplete(
      payload,
      run,
      () => startRide(run.id, state.discipline),
      () => exitRide()
    );
  }
}

// ---------- Floating world labels ----------
const _proj = new THREE.Vector3();
function spawnFloaterAtWorld(x, y, z, text, cls = '') {
  _proj.set(x, y, z).project(camera);
  if (_proj.z > 1 || _proj.z < -1) return;
  const sx = (_proj.x * 0.5 + 0.5) * window.innerWidth;
  const sy = (-_proj.y * 0.5 + 0.5) * window.innerHeight;
  if (sx < 30 || sx > window.innerWidth - 30 || sy < 70 || sy > window.innerHeight - 70) return;
  ui.spawnFloater(sx, sy, text, cls);
}

// ---------- Economy loop ----------
function updateEconomy(dt) {
  if (state.powderBonus > 0) state.powderBonus = Math.max(0, state.powderBonus - dt);
  computeEconomy();
  state.guestCount = damp(state.guestCount, state.targetGuests, 0.3, dt);
  if (state.guestCount < 0.01) state.guestCount = 0;
  const intNow = Math.floor(state.guestCount);
  if (intNow > state.lastGuestInt) {
    const arrivals = intNow - state.lastGuestInt;
    const ticket = Math.round((24 + state.rating * 4) * (1 + (state._bonuses?.ticketMult || 0)));
    state.money += arrivals * ticket;
  }
  state.lastGuestInt = intNow;
  guestManager.setTarget(intNow);

  // Continuous lift ticket revenue (night skiing adds +20% resort income)
  const bonuses = state._bonuses || computeBonuses();
  const nightMult = state.night ? 1.2 : 1;
  state.money += state.guestCount * (0.9 + state.rating * 0.28) * (1 + bonuses.ticketMult) * nightMult * dt;

  // Buildings tick income
  if (state.guestCount > 0.5) {
    const mult = 1 + bonuses.incomeMult;
    for (const b of buildingManager.buildings) {
      b.incomeTimer -= dt;
      if (b.incomeTimer <= 0) {
        b.incomeTimer += 2.4;
        const stats = getBuildingStats(b);
        const amt = Math.max(
          1,
          Math.round(stats.income * state.guestCount * 2.4 * mult * disasters.getIncomeMult() * nightMult * (0.85 + Math.random() * 0.3))
        );
        state.money += amt;
        b.totalEarned = (b.totalEarned || 0) + amt;
        b.guestsServed = (b.guestsServed || 0) + Math.max(1, Math.round(state.guestCount * 0.35));
        if (state.mode === 'tycoon') {
          spawnFloaterAtWorld(b.x, b.y + 6.8, b.z, `+$${amt}`);
        }
        if (Math.random() < 0.12) audio.coin();
      }
    }
  }

  updateResearchTimer(dt);

  state.dayTimer += dt;
  if (state.dayTimer >= 180) {
    state.dayTimer -= 180;
    state.day++;
    ui.showToast(`Day ${state.day} at Powder Peak — the snow is perfect.`, 'good');
  }
}

// ---------- Pointer handling ----------
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();
let pointerDown = null;
let pointerMoved = false;
let hoverPoint = null;

function updatePointerNdc(e) {
  const rect = canvas.getBoundingClientRect();
  pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

function pickTerrain(e) {
  updatePointerNdc(e);
  raycaster.setFromCamera(pointerNdc, camera);
  return raycastTerrain(raycaster.ray);
}

function findBuildingForObject(obj) {
  let o = obj;
  while (o) {
    for (const b of buildingManager.buildings) {
      if (b.group === o) return b;
    }
    o = o.parent;
  }
  return null;
}

function findLiftForObject(obj) {
  let o = obj;
  while (o) {
    for (const l of liftManager.lifts) {
      if (l.group === o) return l;
    }
    o = o.parent;
  }
  return null;
}

function pickInspectable(e) {
  updatePointerNdc(e);
  raycaster.setFromCamera(pointerNdc, camera);
  let best = null;
  const consider = (hits, type, refForObject) => {
    for (const hit of hits) {
      const ref = refForObject(hit.object);
      if (ref) {
        if (!best || hit.distance < best.dist) best = { type, ref, dist: hit.distance };
        break;
      }
    }
  };
  const buildingGroups = buildingManager.buildings.map((b) => b.group);
  if (buildingGroups.length) consider(raycaster.intersectObjects(buildingGroups, true), 'building', findBuildingForObject);
  const liftGroups = liftManager.lifts.map((l) => l.group);
  if (liftGroups.length) consider(raycaster.intersectObjects(liftGroups, true), 'lift', findLiftForObject);
  for (const inst of guestManager.variantInstances.values()) {
    if (!inst.mesh.count) continue;
    const hits = raycaster.intersectObject(inst.mesh, false);
    if (hits.length) {
      const hit = hits[0];
      const guest = inst.activeGuests[hit.instanceId];
      if (guest && (!best || hit.distance < best.dist)) best = { type: 'guest', ref: guest, dist: hit.distance };
    }
  }
  // Guests are tiny from the overview camera, so allow a small screen-space
  // click tolerance only when no building or lift was hit directly.
  if (!best) {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX;
    const cy = e.clientY;
    let nearGuest = null;
    let nearPx = 16 * 16;
    for (const g of guestManager.guests) {
      if (!g.active) continue;
      _proj.set(g.x, (g.renderY ?? g.y) + 0.85, g.z).project(camera);
      if (_proj.z > 1 || _proj.z < -1) continue;
      const sx = rect.left + (_proj.x * 0.5 + 0.5) * rect.width;
      const sy = rect.top + (-_proj.y * 0.5 + 0.5) * rect.height;
      const d2 = (sx - cx) * (sx - cx) + (sy - cy) * (sy - cy);
      if (d2 < nearPx) {
        nearPx = d2;
        nearGuest = g;
      }
    }
    if (nearGuest) best = { type: 'guest', ref: nearGuest, dist: 0 };
  }
  return best;
}

canvas.addEventListener('pointerdown', (e) => {
  audio.ensure();
  audio.resume();
  pointerDown = { x: e.clientX, y: e.clientY, button: e.button, type: e.pointerType };
  pointerMoved = false;
});

canvas.addEventListener('pointermove', (e) => {
  const moveThreshold = pointerDown?.type === 'touch' ? 12 : 6;
  if (pointerDown && Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y) > moveThreshold) pointerMoved = true;
  if (state.mode === 'ride') return;
  hoverPoint = pickTerrain(e);
  if (state.mode === 'draw') {
    state.drawHover = hoverPoint ? { x: hoverPoint.x, z: hoverPoint.z } : null;
    const stats = state.drawPoints.length >= 2 ? analyzeRun(state.drawPoints, liftManager.lifts, getBounds(), buildingManager.buildings) : null;
    runManager.showPreview(state.drawPoints, state.drawHover, stats ? stats.valid : true);
  } else if (state.mode === 'place') {
    updateGhostFromPointer(hoverPoint);
  } else if (state.mode === 'lift') {
    state.liftHover = hoverPoint ? { x: hoverPoint.x, z: hoverPoint.z } : null;
    updateLiftPreview(state.liftHover);
  } else if (state.mode === 'path') {
    state.pathHover = hoverPoint ? { x: hoverPoint.x, z: hoverPoint.z } : null;
    updatePathPreview(state.pathHover);
  }
});

canvas.addEventListener('pointerup', (e) => {
  if (!pointerDown) return;
  pointerDown = null;
  if (pointerMoved) return;
  if (e.button === 0) {
    if (state.mode === 'draw') {
      handleDrawClick(pickTerrain(e) || hoverPoint);
    } else if (state.mode === 'place') {
      const p = pickTerrain(e) || hoverPoint;
      if (p) {
        updateGhostFromPointer(p);
        handlePlaceClick();
      }
    } else if (state.mode === 'lift') {
      const p = pickTerrain(e) || hoverPoint;
      if (p) handleLiftClick({ x: p.x, z: p.z });
    } else if (state.mode === 'path') {
      const p = pickTerrain(e) || hoverPoint;
      if (p) handlePathClick({ x: p.x, z: p.z });
    } else if (state.mode === 'tycoon') {
      const hit = pickInspectable(e);
      if (!hit) closeInspector();
      else if (hit.type === 'building') inspectBuilding(hit.ref.id);
      else if (hit.type === 'lift') inspectLift(hit.ref.id);
      else if (hit.type === 'guest') inspectGuest(hit.ref);
    }
  } else if (e.button === 2) {
    if (state.mode === 'draw') undoDrawPoint();
    else if (state.mode === 'place') cancelPlacement();
    else if (state.mode === 'lift') {
      if (state.liftPoints.length > 0) undoLiftBase();
      else cancelLiftMode();
    } else if (state.mode === 'path') {
      if (state.pathPoints.length > 0) undoPathPoint();
      else cancelPathMode();
    }
  }
});

canvas.addEventListener('pointerleave', () => {
  hoverPoint = null;
  if (state.mode === 'draw') {
    state.drawHover = null;
    runManager.showPreview(state.drawPoints, null, true);
  } else if (state.mode === 'lift') {
    state.liftHover = null;
    updateLiftPreview(null);
  } else if (state.mode === 'path') {
    state.pathHover = null;
    updatePathPreview(null);
  }
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// ---------- Keyboard ----------
window.addEventListener('keydown', (e) => {
  audio.ensure();
  audio.resume();
  const key = e.key.toLowerCase();

  if (state.mode === 'ride') {
    if (key === 'escape') {
      e.preventDefault();
      if (!document.getElementById('modal-backdrop').classList.contains('hidden')) ui.closeModal();
      exitRide();
      return;
    }
    if (!document.getElementById('modal-backdrop').classList.contains('hidden')) return;
    if (key === 'a' || key === 'arrowleft') {
      rider.input.left = true;
      e.preventDefault();
    } else if (key === 'd' || key === 'arrowright') {
      rider.input.right = true;
      e.preventDefault();
    } else if (key === 'w' || key === 'arrowup') {
      rider.input.tuck = true;
      e.preventDefault();
    } else if (key === 's' || key === 'arrowdown') {
      rider.input.brake = true;
      e.preventDefault();
    } else if (key === ' ' || key === 'spacebar') {
      e.preventDefault();
      if (!e.repeat) rider.jump();
    } else if (key === 'c') {
      if (!e.repeat) rider.toggleView();
    } else if (key === 'v') {
      if (!e.repeat) rider.toggleDiscipline();
    } else if (key === 'n') {
      if (!e.repeat) toggleRideNets();
    }
    return;
  }

  const modalOpen = !document.getElementById('modal-backdrop').classList.contains('hidden');
  if (key === 'escape') {
    if (modalOpen) ui.closeModal();
    else if (state.mode === 'draw') cancelDraw();
    else if (state.mode === 'place') cancelPlacement();
    else if (state.mode === 'lift') cancelLiftMode();
    else if (state.mode === 'path') cancelPathMode();
    else closeInspector();
    return;
  }
  if (modalOpen) return;
  if (state.mode === 'draw') {
    if (key === 'enter') {
      e.preventDefault();
      finishDraw();
    } else if (key === 'backspace') {
      e.preventDefault();
      undoDrawPoint();
    }
    return;
  }
  if (state.mode === 'path') {
    if (key === 'enter') {
      e.preventDefault();
      finishPath();
    } else if (key === 'backspace') {
      e.preventDefault();
      undoPathPoint();
    }
    return;
  }
  if (key === '1') setCameraPreset('overview');
  else if (key === '2') setCameraPreset('village');
  else if (key === '3') setCameraPreset('summit');
  else if (key === 'r') openRidePicker();
  else if (key === 'b') ui.setSidebarCollapsed(!document.getElementById('sidebar').classList.contains('collapsed'));
});

window.addEventListener('keyup', (e) => {
  const key = e.key.toLowerCase();
  if (key === 'a' || key === 'arrowleft') rider.input.left = false;
  else if (key === 'd' || key === 'arrowright') rider.input.right = false;
  else if (key === 'w' || key === 'arrowup') rider.input.tuck = false;
  else if (key === 's' || key === 'arrowdown') rider.input.brake = false;
});

window.addEventListener('blur', () => {
  rider.input.left = rider.input.right = rider.input.tuck = rider.input.brake = false;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  applyRenderScale();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('beforeunload', () => saveGame());

// ---------- Boot ----------
const loaded = loadGame();
if (!loaded) {
  createStarterResort();
} else {
  if (liftManager.lifts.length === 0) {
    liftManager.createLift(STARTER_LIFT.type, STARTER_LIFT.base, STARTER_LIFT.top, {
      name: STARTER_LIFT.name,
      open: true,
      starter: true,
      free: true,
    });
  }
  if (runManager.runs.length === 0) {
    const stats = analyzeRun(STARTER_RUN_POINTS, liftManager.lifts, getBounds(), buildingManager.buildings);
    if (stats.valid) {
      runManager.createRun(STARTER_RUN_POINTS, { name: 'Sunrise Run', open: true, starter: true, stats, free: true });
    }
  }
}
state.fresh = !loaded;
refreshResortUI();
updateModeHint();
audio.setEnabled(state.sound);
ui.setSoundIcon(state.sound);
if (state.research.active) ui.updateResearchProgress(state.research.active.remaining, state.research.active.total);

if (state.fresh) {
  ui.showWelcome(() => {
    audio.ensure();
    audio.resume();
    audio.click();
  });
}

setTimeout(() => ui.hideLoading(), 350);

// ---------- Main loop ----------
let lastTime = performance.now();
let elapsed = 0;
let perfFrames = 0;
let perfStart = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
  lastTime = now;
  elapsed += dt;
  state.elapsed += dt;

  // Adaptive resolution: keep the framerate comfortable on slower GPUs and
  // sharpen back up when there is headroom.
  perfFrames++;
  const perfElapsed = now - perfStart;
  if (perfElapsed > 1600) {
    const fps = (perfFrames * 1000) / perfElapsed;
    perfFrames = 0;
    perfStart = now;
    if (fps < 36 && renderQuality > 0.62) {
      renderQuality = Math.max(0.62, renderQuality - 0.1);
      applyRenderScale();
    } else if (fps > 55 && renderQuality < 1) {
      renderQuality = Math.min(1, renderQuality + 0.06);
      applyRenderScale();
    }
  }

  if (state.mode === 'ride') {
    rider.update(dt, elapsed);
    const rs = rider.getState();
    ui.updateRideHud(rs);
    audio.setWind(clamp(rs.speedKmh / 85, 0, 1));
  } else {
    controls.update();
    updateEconomy(dt);
    disasters.update(dt, elapsed);
  }
  // Guests keep skiing, boarding and riding lifts even while the player is on a run.
  guestManager.update(dt, elapsed);

  world.update(dt, camera, elapsed);
  liftManager.update(dt, elapsed);
  runManager.update(dt);

  if (selectionRing.visible) {
    selectionRing.material.opacity = 0.62 + Math.sin(elapsed * 4.2) * 0.2;
    if (state.selectedGuestId != null) updateSelectionRing();
  }

  state.uiTimer += dt;
  if (state.uiTimer > 0.2) {
    state.uiTimer = 0;
    if (state.mode !== 'ride') {
      refreshStatsUI();
      updateInspectorLive();
      ui.updateLiftQueues(liftManager.lifts);
      ui.updateDisasterBanner(disasters.getInfo());
    }
  }

  state.goalTimer += dt;
  if (state.goalTimer > 0.5) {
    state.goalTimer = 0;
    if (state.mode !== 'ride') checkGoals();
  }

  state.saveTimer += dt;
  if (state.saveTimer > 6) {
    state.saveTimer = 0;
    saveGame();
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);

// Expose for debugging / automated checks
window.__powderPeak = {
  state,
  scene,
  camera,
  controls,
  renderer,
  runManager,
  liftManager,
  buildingManager,
  pathManager,
  guestManager,
  rider,
  ui,
  world,
  disasters,
  DISASTER_TYPES,
  DISASTER_MIN_DAY,
  DISASTER_FIRST_DELAY,
  DISASTER_COOLDOWN,
  POWDER_BONUS_SECONDS,
  getBounds,
  getCompletedSet,
  setCameraPreset,
  startRide,
  exitRide,
  startDraw,
  finishDraw,
  cancelDraw,
  selectBuilding,
  cancelPlacement,
  selectLiftType,
  cancelLiftMode,
  handleLiftClick,
  selectPathKind,
  cancelPathMode,
  handlePathClick,
  finishPath,
  undoPathPoint,
  deletePath,
  startResearch,
  completeResearch,
  handleDrawClick,
  handlePlaceClick,
  refreshResortUI,
  saveGame,
  resetNewResort,
  toggleNight,
  toggleFullscreen,
  applyNight,
  toggleRun,
  toggleSlalom,
  deleteRun,
  toggleLift,
  deleteLift,
  demolishBuilding,
  inspectBuilding,
  inspectLift,
  inspectGuest,
  pickInspectable,
  upgradeBuilding,
  upgradeLift,
  hireStaff,
  fireStaff,
  closeInspector,
  RUN_HALF_WIDTH,
  LIFT_TOP_RADIUS,
  LIFT_BASE_RADIUS,
};
