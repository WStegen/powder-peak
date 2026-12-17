import { DIFFICULTIES } from './terrain.js';
import { getBuildingStats } from './buildings.js';
import { formatMoney, formatTime } from './utils.js';
import { STAFF_MAX, STAFF_BASE_COST } from './lifts.js';

const BUILDING_FUN = {
  cafe: 'The cocoa recipe is a closely guarded family secret.',
  bakery: 'The first cinnamon batch disappears before the lifts open.',
  rental: 'Every pair of rental skis comes with a complimentary pep talk.',
  gift: 'The tiny carved pine trees are whittled by the lift operator.',
  cabin: 'Guests swear the fireplace crackles in perfect rhythm.',
  restaurant: 'The chef’s mountain stew simmers for nine hours every day.',
  hotel: 'Room 7 has the best sunrise view on the whole mountain.',
  hostel: 'The bunkroom wall is covered in postcards from happy guests.',
  pizzeria: 'The wood-fired oven is older than the resort itself.',
  brewpub: 'The board game shelf has never lost a piece. Somehow.',
  outfitters: 'The mannequin in the window is called “Baron von Puffer”.',
  icerink: 'The zamboni is a refurbished snowmobile with a very good hat.',
  skischool: 'Instructors hand out tiny “I snowplowed!” badges to beginners.',
  spa: 'The sauna smells like cedar, eucalyptus and warm towels.',
  cinema: 'Blanket fort night is every Friday. Attendance is mandatory.',
  grandhotel: 'The chandelier was assembled from 400 recycled ski poles.',
  villas: 'Each chalet has a private hot tub and a very smug mountain view.',
};

const LIFT_FUN = {
  platter: 'The little Pine Cabins are slow but cheerful — every ride starts with a wave from the attendant.',
  chair: 'Sunrise Six cabins have big windows and seats for six friends.',
  express: 'Aurora Eight cabins glide out of the station in seconds — the queue barely has time to form.',
  gondola: 'The grand Cloud Cabin gondolas are heated and have the best views on the mountain.',
};

export class UI {
  constructor(handlers) {
    this.handlers = handlers;
    this.el = {};
    const ids = [
      'loading', 'tycoon-ui', 'money-val', 'guests-val', 'rating-val', 'income-val', 'day-val',
      'stat-money', 'sidebar', 'btn-expand', 'btn-collapse', 'building-grid', 'lift-grid',
      'runs-list', 'buildings-list', 'lifts-list', 'resort-summary', 'goals-list', 'research-list', 'btn-night', 'night-hint',
      'place-banner', 'place-banner-text', 'btn-cancel-place',
      'disaster-banner', 'disaster-ico', 'disaster-title', 'disaster-sub', 'disaster-timer',
      'draw-hud', 'draw-title', 'draw-length',
      'draw-drop', 'draw-avg', 'draw-max', 'draw-diff', 'draw-cost', 'draw-reason', 'btn-draw-undo',
      'btn-draw-cancel', 'btn-draw-finish', 'btn-draw-run', 'btn-open-build', 'btn-ride', 'mode-hint',
      'building-card', 'fc-icon', 'fc-name', 'fc-type', 'fc-income', 'fc-appeal', 'fc-cap', 'fc-desc',
      'fc-served', 'fc-earned', 'fc-day', 'fc-fun', 'fc-upgrade-note', 'fc-close', 'fc-upgrade', 'fc-demolish',
      'lift-card', 'lc-icon', 'lc-name', 'lc-type', 'lc-speed', 'lc-cap', 'lc-riders', 'lc-length', 'lc-rise',
      'lc-status', 'lc-desc', 'lc-fun', 'lc-upgrades', 'lc-toggle', 'lc-close', 'lc-delete',
      'lc-seats', 'lc-queue', 'lc-wait', 'lc-staff', 'lc-staff-note', 'lc-staff-hire', 'lc-staff-fire',
      'guest-card', 'gc-icon', 'gc-name', 'gc-sub', 'gc-mood', 'gc-runs', 'gc-lifts', 'gc-activity', 'gc-fun', 'gc-close',
      'ride-hud', 'ride-diff', 'ride-run-name', 'ride-time', 'ride-style',
      'ride-progress', 'ride-speed', 'ride-view', 'ride-discipline', 'ride-flash', 'ride-nets', 'ride-slalom', 'ride-touch', 'modal-backdrop',
      'modal', 'toasts', 'floaters', 'btn-sound', 'btn-help', 'btn-new', 'btn-fullscreen', 'btn-install', 'btn-more', 'topbar',
      'lift-hud', 'lift-title', 'lift-length', 'lift-rise', 'lift-cost', 'lift-reason',
      'btn-lift-cancel', 'btn-lift-undo',
      'path-hud', 'path-title', 'path-poles', 'path-length', 'path-cost', 'path-reason',
      'btn-path-undo', 'btn-path-cancel', 'btn-path-finish', 'btn-path-queue', 'btn-path-foot',
      'path-grid', 'paths-list',
    ];
    for (const id of ids) this.el[id] = document.getElementById(id);
    this.selectedBuildingType = null;
    this.selectedBuildingId = null;
    this.selectedLiftId = null;
    this.selectedGuestId = null;
    this._liftOptionsKey = '';
    this.buildingDefs = {};
    this.liftDefs = {};
    this.activeResearchId = null;
    this.prevMoney = null;
    this.modalCloseHandler = null;
    this.bind();
  }

  bind() {
    document.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
    });
    this.el['btn-collapse'].addEventListener('click', () => this.setSidebarCollapsed(true));
    this.el['btn-expand'].addEventListener('click', () => this.setSidebarCollapsed(false));
    this.el['btn-draw-run'].addEventListener('click', () => this.handlers.onStartDraw());
    this.el['btn-draw-undo'].addEventListener('click', () => this.handlers.onUndoDrawPoint());
    this.el['btn-draw-cancel'].addEventListener('click', () => this.handlers.onCancelDraw());
    this.el['btn-draw-finish'].addEventListener('click', () => this.handlers.onFinishDraw());
    this.el['btn-open-build'].addEventListener('click', () => {
      this.setSidebarCollapsed(false);
      this.switchTab('build');
    });
    this.el['btn-ride'].addEventListener('click', () => this.handlers.onRideClick());
    if (this.el['btn-night']) this.el['btn-night'].addEventListener('click', () => this.handlers.onToggleNight());
    this.el['btn-fullscreen']?.addEventListener('click', () => this.handlers.onToggleFullscreen?.());
    this.el['btn-install']?.addEventListener('click', () => this.handlers.onInstall?.());
    this.el['btn-more']?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.el['topbar']?.classList.toggle('menu-open');
    });
    this.el['topbar']?.addEventListener('click', (e) => {
      const btn = e.target.closest('.top-actions .icon-btn');
      if (btn && btn.id !== 'btn-more') this.el['topbar'].classList.remove('menu-open');
    });
    document.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('#topbar')) this.el['topbar']?.classList.remove('menu-open');
    }, true);
    this.el['btn-sound'].addEventListener('click', () => this.handlers.onToggleSound());
    this.el['btn-help'].addEventListener('click', () => this.handlers.onHelp());
    this.el['btn-new'].addEventListener('click', () => this.handlers.onNewResort());
    this.el['btn-cancel-place'].addEventListener('click', () => this.handlers.onCancelPlace());
    this.el['btn-lift-cancel'].addEventListener('click', () => this.handlers.onCancelLift());
    this.el['btn-lift-undo'].addEventListener('click', () => this.handlers.onUndoLift());
    this.el['btn-path-queue']?.addEventListener('click', () => this.handlers.onStartPath?.('queue'));
    this.el['btn-path-foot']?.addEventListener('click', () => this.handlers.onStartPath?.('footpath'));
    this.el['btn-path-undo']?.addEventListener('click', () => this.handlers.onUndoPath?.());
    this.el['btn-path-cancel']?.addEventListener('click', () => this.handlers.onCancelPath?.());
    this.el['btn-path-finish']?.addEventListener('click', () => this.handlers.onFinishPath?.());
    this.el['fc-close'].addEventListener('click', () => this.handlers.onCloseInspector());
    this.el['fc-upgrade'].addEventListener('click', () => {
      if (this.selectedBuildingId != null && this.handlers.onUpgradeBuilding) this.handlers.onUpgradeBuilding(this.selectedBuildingId);
    });
    this.el['fc-demolish'].addEventListener('click', () => {
      if (this.selectedBuildingId != null) this.handlers.onDemolishBuilding(this.selectedBuildingId);
    });
    this.el['lc-close'].addEventListener('click', () => this.handlers.onCloseInspector());
    this.el['lc-toggle'].addEventListener('click', () => {
      if (this.selectedLiftId != null) this.handlers.onToggleLift(this.selectedLiftId);
    });
    this.el['lc-delete'].addEventListener('click', () => {
      if (this.selectedLiftId != null) this.handlers.onDeleteLift(this.selectedLiftId);
    });
    this.el['lc-upgrades'].addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-upgrade-type]');
      if (!btn || btn.disabled || this.selectedLiftId == null) return;
      this.handlers.onUpgradeLift(this.selectedLiftId, btn.dataset.upgradeType);
    });
    if (this.el['lc-staff-hire']) {
      this.el['lc-staff-hire'].addEventListener('click', () => {
        if (this.selectedLiftId != null && this.handlers.onHireStaff) this.handlers.onHireStaff(this.selectedLiftId);
      });
    }
    if (this.el['lc-staff-fire']) {
      this.el['lc-staff-fire'].addEventListener('click', () => {
        if (this.selectedLiftId != null && this.handlers.onFireStaff) this.handlers.onFireStaff(this.selectedLiftId);
      });
    }
    this.el['gc-close'].addEventListener('click', () => this.handlers.onCloseInspector());
    document.querySelectorAll('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => this.handlers.onCameraPreset(btn.dataset.cam));
    });
    this.el['modal-backdrop'].addEventListener('click', (e) => {
      if (e.target === this.el['modal-backdrop']) this.closeModal();
    });
    this.el['building-grid'].addEventListener('click', (e) => {
      const card = e.target.closest('.bcard');
      if (!card) return;
      this.handlers.onSelectBuilding(card.dataset.type);
    });
    this.el['lift-grid'].addEventListener('click', (e) => {
      const card = e.target.closest('.lift-card');
      if (!card) return;
      this.handlers.onSelectLift(card.dataset.type);
    });
    this.el['runs-list'].addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const row = btn.closest('[data-run-id]');
      if (!row) return;
      const id = Number(row.dataset.runId);
      if (btn.dataset.act === 'toggle') this.handlers.onToggleRun(id);
      else if (btn.dataset.act === 'slalom') this.handlers.onToggleSlalom(id);
      else if (btn.dataset.act === 'ride') this.handlers.onRideRun(id);
      else if (btn.dataset.act === 'delete') this.handlers.onDeleteRun(id);
    });
    this.el['lifts-list'].addEventListener('click', (e) => {
      const row = e.target.closest('[data-lift-id]');
      if (!row) return;
      const id = Number(row.dataset.liftId);
      const btn = e.target.closest('button[data-act]');
      if (!btn) {
        this.handlers.onInspectLift(id);
        return;
      }
      if (btn.dataset.act === 'toggle') this.handlers.onToggleLift(id);
      else if (btn.dataset.act === 'delete') this.handlers.onDeleteLift(id);
      else if (btn.dataset.act === 'inspect') this.handlers.onInspectLift(id);
    });
    this.el['buildings-list'].addEventListener('click', (e) => {
      const row = e.target.closest('[data-building-id]');
      if (!row) return;
      const id = Number(row.dataset.buildingId);
      const btn = e.target.closest('button[data-act]');
      if (btn && btn.dataset.act === 'demolish') this.handlers.onDemolishBuilding(id);
      else this.handlers.onInspectBuilding(id);
    });
    this.el['paths-list']?.addEventListener('click', (e) => {
      const row = e.target.closest('[data-path-id]');
      const btn = e.target.closest('button[data-act="delete"]');
      if (!row || !btn) return;
      this.handlers.onDeletePath?.(Number(row.dataset.pathId));
    });
    this.el['research-list'].addEventListener('click', (e) => {
      const card = e.target.closest('.research-card');
      if (!card) return;
      this.handlers.onStartResearch(card.dataset.researchId);
    });
  }

  switchTab(name) {
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${name}`));
    this.el['sidebar'].classList.toggle('research-mode', name === 'research');
    document.body.classList.toggle('research-open', name === 'research');
    if (name === 'research') requestAnimationFrame(() => this.layoutResearchTree());
  }

  setSidebarCollapsed(collapsed) {
    this.el['sidebar'].classList.toggle('collapsed', collapsed);
    this.el['btn-expand'].classList.toggle('hidden', !collapsed);
  }

  populateBuildings(defs, order) {
    this.buildingDefs = defs;
    const grid = this.el['building-grid'];
    grid.innerHTML = '';
    for (const key of order) {
      const d = defs[key];
      const card = document.createElement('button');
      card.className = 'bcard';
      card.dataset.type = key;
      card.dataset.cost = String(d.cost);
      card.title = d.desc;
      card.innerHTML = `
        <div class="bcard-top">
          <span class="bcard-icon">${d.icon}</span>
          <span class="bcard-cost">${formatMoney(d.cost)}</span>
        </div>
        <span class="bcard-name">${d.name}</span>
        <span class="bcard-meta">appeal +${d.appeal} · ${d.capacity} guests</span>
        <span class="bcard-lock">🔒 Needs research</span>`;
      grid.appendChild(card);
    }
  }

  updateBuildingCards(money, selectedType, completedResearch = null) {
    this.selectedBuildingType = selectedType;
    const completed = completedResearch || new Set();
    document.querySelectorAll('.bcard').forEach((card) => {
      const type = card.dataset.type;
      const def = this.buildingDefs[type];
      if (!def) return;
      const researchLocked = !!(def.requireResearch && !completed.has(def.requireResearch));
      const cost = Number(card.dataset.cost || 0);
      card.classList.toggle('selected', type === selectedType);
      card.classList.toggle('research-locked', researchLocked);
      card.classList.toggle('locked', !researchLocked && money < cost);
      const lock = card.querySelector('.bcard-lock');
      if (lock) lock.style.display = researchLocked ? 'block' : 'none';
    });
  }

  populateLifts(defs, order) {
    this.liftDefs = defs;
    const grid = this.el['lift-grid'];
    if (!grid) return;
    grid.innerHTML = '';
    for (const key of order) {
      const d = defs[key];
      const card = document.createElement('button');
      card.className = 'lift-card';
      card.dataset.type = key;
      card.dataset.cost = String(d.baseCost);
      card.title = d.desc;
      card.innerHTML = `
        <div class="bcard-top">
          <span class="bcard-icon">${d.icon}</span>
          <span class="bcard-cost">from ${formatMoney(d.baseCost)}</span>
        </div>
        <span class="bcard-name">${d.name}</span>
        <span class="bcard-meta">${d.seats}-seat cabins · ${d.capacity} riders</span>
        <span class="bcard-lock">🔒 Needs research</span>`;
      grid.appendChild(card);
    }
  }

  updateLiftCards(money, selectedType, completedResearch = null) {
    const completed = completedResearch || new Set();
    document.querySelectorAll('.lift-card').forEach((card) => {
      const type = card.dataset.type;
      const def = this.liftDefs[type];
      const researchLocked = !!(def && def.requireResearch && !completed.has(def.requireResearch));
      card.classList.toggle('selected', type === selectedType);
      card.classList.toggle('research-locked', researchLocked);
      card.classList.toggle('locked', !researchLocked && money < def.baseCost);
      const lock = card.querySelector('.bcard-lock');
      if (lock) lock.style.display = researchLocked ? 'block' : 'none';
    });
  }

  updateStats(s) {
    const moneyEl = this.el['money-val'];
    const rounded = Math.floor(s.money);
    moneyEl.textContent = formatMoney(rounded);
    if (this.prevMoney !== null && rounded > this.prevMoney + 0.5) {
      const chip = this.el['stat-money'];
      chip.classList.remove('pulse');
      void chip.offsetWidth;
      chip.classList.add('pulse');
    }
    this.prevMoney = rounded;
    this.el['guests-val'].textContent = `${Math.round(s.guests)} / ${s.capacity}`;
    this.el['rating-val'].textContent = `${s.rating.toFixed(1)} ★`;
    this.el['income-val'].textContent = `+$${Math.round(s.incomeRate)}/s`;
    this.el['day-val'].textContent = String(s.day);
  }

  updateNight(on) {
    const btn = this.el['btn-night'];
    if (!btn) return;
    btn.textContent = on ? '🌙 Night skiing: On' : '☀️ Night skiing: Off';
    btn.classList.toggle('active', !!on);
  }

  updateResort(runs, buildings, defs, capacity, lifts = [], liftDefs = {}, paths = []) {
    const runsEl = this.el['runs-list'];
    if (runs.length === 0) {
      runsEl.innerHTML = `<div class="list-empty">No runs yet — draw one on the mountain.</div>`;
    } else {
      runsEl.innerHTML = runs
        .map((r) => {
          const d = DIFFICULTIES[r.difficulty];
          const slalomInfo = r.slalom ? ` · 🚩 slalom (${r.slalomGates?.length || 0} gates)` : '';
          return `<div class="run-row" data-run-id="${r.id}">
            <span class="run-dot" style="background:${d.css}"></span>
            <div class="row-main">
              <div class="row-title">${escapeHtml(r.name)} <span class="badge ${r.difficulty}">${d.label}</span></div>
              <div class="row-sub">${Math.round(r.length)} m · avg ${r.avgDeg.toFixed(1)}° · max ${r.maxDeg.toFixed(1)}° · netted${slalomInfo}${r.open ? '' : ' · closed'}</div>
            </div>
            <div class="row-actions">
              <button class="mini-btn ${r.open ? '' : 'off'}" data-act="toggle" title="${r.open ? 'Close run' : 'Open run'}">${r.open ? '⏸' : '▶'}</button>
              <button class="mini-btn ${r.slalom ? 'active' : ''}" data-act="slalom" title="${r.slalom ? 'Remove slalom course' : 'Add slalom course (+3s per missed gate)'}">🚩</button>
              <button class="mini-btn" data-act="ride" title="Ride this run">🎿</button>
              <button class="mini-btn danger" data-act="delete" title="Remove run">🗑</button>
            </div>
          </div>`;
        })
        .join('');
    }

    const liftsEl = this.el['lifts-list'];
    if (liftsEl) {
      if (lifts.length === 0) {
        liftsEl.innerHTML = `<div class="list-empty">No ski lifts yet.</div>`;
      } else {
        liftsEl.innerHTML = lifts
          .map((l) => {
            const d = liftDefs[l.type] || {};
            const queue = l.queue ? l.queue.reduce((n, g) => n + (g.active && g.state === 'queue' && g.lift === l ? 1 : 0), 0) : 0;
            const staff = l.staff || 0;
            return `<div class="lift-row" data-lift-id="${l.id}">
              <span style="font-size:18px">${d.icon || '🚡'}</span>
              <div class="row-main">
                <div class="row-title">${escapeHtml(l.name)}${l.open ? '' : ' · closed'}</div>
                <div class="row-sub">${escapeHtml(d.name || l.type)} · ${d.seats || 4}-seat cabins · ${Math.round(l.length)} m<span class="lift-queue${queue >= 8 ? ' warn' : ''}" data-lift-queue="${l.id}">${queue > 0 ? ` · 🧍 ${queue} in line` : ''}</span><span class="lift-staff" data-lift-staff="${l.id}">${staff > 0 ? ` · 👷 ${staff}` : ''}</span></div>
              </div>
              <div class="row-actions">
                <button class="mini-btn" data-act="inspect" title="Inspect & upgrade lift">🔍</button>
                <button class="mini-btn ${l.open ? '' : 'off'}" data-act="toggle" title="${l.open ? 'Close lift' : 'Open lift'}">${l.open ? '⏸' : '▶'}</button>
                <button class="mini-btn danger" data-act="delete" title="Remove lift">🗑</button>
              </div>
            </div>`;
          })
          .join('');
      }
    }

    const bEl = this.el['buildings-list'];
    if (buildings.length === 0) {
      bEl.innerHTML = `<div class="list-empty">No buildings yet — pick one from the Build tab.</div>`;
    } else {
      bEl.innerHTML = buildings
        .map((b) => {
          const d = defs[b.type];
          const stats = getBuildingStats(b);
          const lvl = stats.level > 1 ? ` · Lv ${stats.level}` : '';
          return `<div class="b-row" data-building-id="${b.id}">
            <span style="font-size:20px">${d.icon}</span>
            <div class="row-main">
              <div class="row-title">${escapeHtml(d.name)}${lvl}</div>
              <div class="row-sub">+$${stats.income.toFixed(2)}/guest/s · appeal +${stats.appeal}</div>
            </div>
            <div class="row-actions">
              <button class="mini-btn danger" data-act="demolish" title="Demolish">🗑</button>
            </div>
          </div>`;
        })
        .join('');
    }
    const pEl = this.el['paths-list'];
    if (pEl) {
      if (paths.length === 0) {
        pEl.innerHTML = `<div class="list-empty">No paths or queue lines yet — plant poles from the Build tab.</div>`;
      } else {
        pEl.innerHTML = paths
          .map((p) => {
            const queue = p.kind === 'queue';
            const title = queue ? `Queue line${p.liftName ? ` · ${escapeHtml(p.liftName)}` : ''}` : 'Footpath';
            const icon = queue ? '🎏' : '🪵';
            return `<div class="path-row" data-path-id="${p.id}">
              <span style="font-size:18px">${icon}</span>
              <div class="row-main">
                <div class="row-title">${title}</div>
                <div class="row-sub">${p.poles} pole${p.poles === 1 ? '' : 's'} · ${Math.round(p.length)} m</div>
              </div>
              <div class="row-actions">
                <button class="mini-btn danger" data-act="delete" title="Remove ${queue ? 'queue line' : 'footpath'}">🗑</button>
              </div>
            </div>`;
          })
          .join('');
      }
    }
    const income = buildings.reduce((a, b) => a + getBuildingStats(b).income, 0);
    const pathCount = paths.length ? ` · ${paths.length} path${paths.length === 1 ? '' : 's'}` : '';
    this.el['resort-summary'].textContent = `${runs.length} run${runs.length === 1 ? '' : 's'} · ${lifts.length} lift${lifts.length === 1 ? '' : 's'} · ${buildings.length} building${buildings.length === 1 ? '' : 's'}${pathCount} · up to ${capacity} guests · +$${income.toFixed(2)}/guest/s`;
  }

  updateResearch(research, categories, completed, active, money) {
    this.activeResearchId = active?.id || null;
    const list = this.el['research-list'];
    if (!list) return;

    const prevScroll = list.querySelector('.research-tree-scroll');
    const scrollLeft = prevScroll?.scrollLeft || 0;
    const scrollTop = prevScroll?.scrollTop || 0;

    const NODE_W = 150;
    const NODE_H = 110;
    const COL_GAP = 28;
    const ROW_GAP = 16;
    const PAD = 14;
    const LANE_HEAD = 36;
    const LANE_GAP = 16;

    const finale = { key: 'finale', label: 'Powder Peak Legacy', icon: '👑', color: '#b8862f' };
    const lanes = [...categories, finale];
    const items = Object.values(research);
    const order = new Map(items.map((it, i) => [it.id, i]));

    // Longest-path depth from prerequisites gives each node its column.
    const depth = {};
    for (let pass = 0; pass < items.length + 2; pass++) {
      let changed = false;
      for (const item of items) {
        if (depth[item.id] != null) continue;
        if (!item.prereq.length) {
          depth[item.id] = 0;
          changed = true;
          continue;
        }
        const ds = item.prereq.map((p) => depth[p]);
        if (ds.every((d) => d != null)) {
          depth[item.id] = Math.max(...ds) + 1;
          changed = true;
        }
      }
      if (!changed) break;
    }
    for (const item of items) if (depth[item.id] == null) depth[item.id] = 0;

    const laneItems = new Map(lanes.map((l) => [l.key, []]));
    for (const item of items) {
      const key = item.id === 'legacy' ? 'finale' : item.category;
      if (!laneItems.has(key)) laneItems.set(key, []);
      laneItems.get(key).push(item);
    }

    const nodePos = {};
    const laneMeta = [];
    let cursorY = 0;
    let maxDepth = 0;
    for (const lane of lanes) {
      const laneList = laneItems.get(lane.key) || [];
      if (!laneList.length) continue;
      const byDepth = new Map();
      for (const item of laneList) {
        const d = depth[item.id];
        maxDepth = Math.max(maxDepth, d);
        if (!byDepth.has(d)) byDepth.set(d, []);
        byDepth.get(d).push(item);
      }
      for (const listAtDepth of byDepth.values()) {
        listAtDepth.sort((a, b) => (order.get(a.id) || 0) - (order.get(b.id) || 0));
      }
      let maxStack = 1;
      for (const arr of byDepth.values()) maxStack = Math.max(maxStack, arr.length);
      const laneHeight = LANE_HEAD + maxStack * NODE_H + Math.max(0, maxStack - 1) * ROW_GAP;
      laneMeta.push({ ...lane, y: cursorY, height: laneHeight, count: laneList.length });
      for (const [d, arr] of byDepth.entries()) {
        arr.forEach((item, row) => {
          nodePos[item.id] = {
            x: PAD + d * (NODE_W + COL_GAP),
            y: cursorY + LANE_HEAD + row * (NODE_H + ROW_GAP),
            lane: lane.key,
          };
        });
      }
      cursorY += laneHeight + LANE_GAP;
    }
    const totalHeight = Math.max(220, cursorY - LANE_GAP);
    const treeWidth = PAD * 2 + (maxDepth + 1) * NODE_W + maxDepth * COL_GAP;

    const doneCount = items.filter((it) => completed.has(it.id)).length;
    const activeItem = active ? research[active.id] : null;
    const activePct = active ? Math.max(0, Math.min(100, ((active.total - active.remaining) / active.total) * 100)) : 0;
    const overallPct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

    const laneHtml = laneMeta
      .map(
        (lane) => `<div class="research-lane-label" style="left:${PAD}px;top:${lane.y}px;color:${lane.color}">
          <span class="rl-icon">${lane.icon}</span>
          <span class="rl-name">${escapeHtml(lane.label)}</span>
          <span class="rl-count">${items.filter((it) => (it.id === 'legacy' ? 'finale' : it.category) === lane.key && completed.has(it.id)).length}/${lane.count}</span>
        </div>`
      )
      .join('');

    let linksHtml = '';
    for (const item of items) {
      const to = nodePos[item.id];
      if (!to) continue;
      for (const pre of item.prereq) {
        const from = nodePos[pre];
        if (!from) continue;
        const x1 = from.x + NODE_W;
        const y1 = from.y + NODE_H / 2;
        const x2 = to.x;
        const y2 = to.y + NODE_H / 2;
        const bend = Math.max(18, (x2 - x1) * 0.55);
        const targetReady = item.prereq.every((p) => completed.has(p));
        const state = completed.has(item.id) ? 'done' : targetReady ? 'ready' : 'locked';
        linksHtml += `<path class="rlink ${state}" d="M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}"/>
          <circle class="rlink-dot ${state}" cx="${x2}" cy="${y2}" r="2.6"/>`;
      }
    }

    const nodesHtml = items
      .map((item) => {
        const pos = nodePos[item.id];
        if (!pos) return '';
        const lane = lanes.find((l) => l.key === pos.lane) || categories[0] || { color: '#c96f4a' };
        const done = completed.has(item.id);
        const isActive = active && active.id === item.id;
        const prereqOk = item.prereq.every((p) => completed.has(p));
        const canAfford = money >= item.cost;
        let cls = 'research-card';
        if (done) cls += ' done';
        else if (isActive) cls += ' active';
        else if (!prereqOk) cls += ' prereq-locked';
        else if (!canAfford) cls += ' unaffordable';
        const missing = item.prereq.find((p) => !completed.has(p));
        const prereqNames = item.prereq.map((p) => research[p]?.name || p).join(' + ');
        const tooltip = `${item.name} — ${item.desc}${prereqNames ? ` Requires: ${prereqNames}.` : ''}${done ? ' (discovered)' : ` Cost ${formatMoney(item.cost)}, ${item.time}s.`}`;

        let status;
        if (done) {
          status = `<span class="rc-status done">✓ Discovered</span>`;
        } else if (isActive) {
          status = `<span class="rc-status active">Researching ${Math.ceil(active.remaining)}s</span>
            <div class="research-progress"><div class="research-progress-fill" style="width:${activePct}%"></div></div>`;
        } else if (!prereqOk) {
          status = `<span class="rc-status locked">After ${escapeHtml(research[missing]?.name || 'earlier research')}</span>`;
        } else if (canAfford) {
          status = `<span class="rc-status available">▶ Start research</span>`;
        } else {
          status = `<span class="rc-status poor">Need funds</span>`;
        }

        return `<div class="${cls}" data-research-id="${item.id}" title="${escapeHtml(tooltip)}"
          style="left:${pos.x}px;top:${pos.y}px;width:${NODE_W}px;height:${NODE_H}px;--lane-color:${lane.color}">
          <div class="rc-top">
            <span class="rc-icon">${item.icon}</span>
            <span class="rc-cost">${done ? '✓' : `${formatMoney(item.cost)} · ${item.time}s`}</span>
          </div>
          <div class="rc-title">${escapeHtml(item.name)}</div>
          <div class="rc-desc">${escapeHtml(item.desc)}</div>
          ${status}
        </div>`;
      })
      .join('');

    list.innerHTML = `
      <div class="research-hero">
        <div class="rh-head">
          <div>
            <span class="rh-kicker">Research tree</span>
            <h3>Mountain mastery</h3>
          </div>
          <div class="rh-count"><b>${doneCount}</b><span>/${items.length}</span><small>${overallPct}%</small></div>
        </div>
        <div class="rh-bar"><div class="rh-bar-fill" style="width:${overallPct}%"></div></div>
        <div class="rh-active">
          ${activeItem
            ? `<span class="rh-pulse"></span><b>${escapeHtml(activeItem.name)}</b><span class="rh-left">${Math.ceil(active.remaining)}s left</span>`
            : doneCount === items.length
              ? `<span class="rh-idle">Every project discovered — Powder Peak is a legend.</span>`
              : `<span class="rh-idle">Pick a glowing node to start your next route.</span>`}
        </div>
      </div>
      <div class="research-legend">
        <span><i class="lg done"></i>Discovered</span>
        <span><i class="lg ready"></i>Route open</span>
        <span><i class="lg locked"></i>Locked</span>
        <span class="lg-hint">Dashed = research the route first</span>
      </div>
      <div class="research-tree-scroll">
        <div class="research-tree" style="width:${treeWidth}px;height:${totalHeight}px">
          <svg class="research-links" width="${treeWidth}" height="${totalHeight}" viewBox="0 0 ${treeWidth} ${totalHeight}" aria-hidden="true">
            ${linksHtml}
          </svg>
          ${laneHtml}
          ${nodesHtml}
        </div>
      </div>`;

    const newScroll = list.querySelector('.research-tree-scroll');
    if (newScroll) {
      newScroll.scrollLeft = scrollLeft;
      newScroll.scrollTop = scrollTop;
    }
  }

  layoutResearchTree() {
    // Tree coordinates are computed in updateResearch; this hook keeps tab switches cheap.
  }

  updateResearchProgress(remaining, total) {
    if (!this.activeResearchId) return;
    const card = this.el['research-list']?.querySelector(`.research-card[data-research-id="${this.activeResearchId}"]`);
    if (!card) return;
    const pct = Math.max(0, Math.min(100, ((total - remaining) / total) * 100));
    const fill = card.querySelector('.research-progress-fill');
    if (fill) fill.style.width = `${pct}%`;
    const status = card.querySelector('.rc-status.active');
    if (status) status.textContent = `Researching ${Math.ceil(remaining)}s`;
  }

  updateGoals(goals) {
    this.el['goals-list'].innerHTML = goals
      .map(
        (g) => `<div class="goal ${g.done ? 'done' : ''}">
          <div class="goal-check">${g.done ? '✓' : ''}</div>
          <div class="goal-text">
            <div class="goal-title">${escapeHtml(g.title)}</div>
            <div class="goal-sub">${escapeHtml(g.sub)}</div>
          </div>
          <div class="goal-reward">${g.done ? '✓ claimed' : `+${formatMoney(g.reward)}`}</div>
        </div>`
      )
      .join('');
  }

  setSoundIcon(enabled) {
    const b = this.el['btn-sound'];
    b.textContent = enabled ? '🔊' : '🔇';
    b.classList.toggle('muted', !enabled);
  }

  setFullscreenIcon(on) {
    const b = this.el['btn-fullscreen'];
    if (!b) return;
    b.textContent = on ? '🗗' : '⛶';
    b.title = on ? 'Exit fullscreen' : 'Fullscreen';
    b.classList.toggle('active', !!on);
  }

  showInstallButton(show) {
    const b = this.el['btn-install'];
    if (b) b.classList.toggle('hidden', !show);
  }

  showToast(text, kind = 'info') {
    const container = this.el['toasts'];
    while (container.children.length >= 4) container.firstElementChild.remove();
    const t = document.createElement('div');
    t.className = `toast ${kind}`;
    t.textContent = text;
    container.appendChild(t);
    setTimeout(() => {
      t.classList.add('out');
      setTimeout(() => t.remove(), 380);
    }, 3400);
  }

  spawnFloater(x, y, text, cls = '') {
    const f = document.createElement('div');
    f.className = `floater ${cls}`;
    f.style.left = `${x}px`;
    f.style.top = `${y}px`;
    f.textContent = text;
    this.el['floaters'].appendChild(f);
    setTimeout(() => f.remove(), 1400);
  }

  showDrawHud(stats, pointCount, money) {
    this.el['draw-hud'].classList.remove('hidden');
    this.el['draw-title'].textContent = pointCount ? `Drawing a new run · ${pointCount} point${pointCount === 1 ? '' : 's'}` : 'Drawing a new run';
    if (!stats || stats.length === undefined) {
      this.el['draw-length'].textContent = '0 m';
      this.el['draw-drop'].textContent = '0 m';
      this.el['draw-avg'].textContent = '0°';
      this.el['draw-max'].textContent = '0°';
      this.el['draw-diff'].className = 'badge green';
      this.el['draw-diff'].textContent = 'Green';
      this.el['draw-cost'].textContent = '$0';
      this.el['draw-reason'].textContent = 'Click near a lift top to start, then wind down to a lift base.';
      this.el['draw-reason'].className = 'draw-reason';
      this.el['btn-draw-finish'].disabled = true;
      this.updateHudActive();
      return;
    }
    const diff = DIFFICULTIES[stats.difficulty];
    this.el['draw-length'].textContent = `${Math.round(stats.length)} m`;
    this.el['draw-drop'].textContent = `${Math.round(stats.drop)} m`;
    this.el['draw-avg'].textContent = `${stats.avgDeg.toFixed(1)}°`;
    this.el['draw-max'].textContent = `${stats.maxDeg.toFixed(1)}°`;
    this.el['draw-diff'].className = `badge ${stats.difficulty}`;
    this.el['draw-diff'].textContent = diff.label;
    this.el['draw-cost'].textContent = formatMoney(stats.cost);
    const reasonEl = this.el['draw-reason'];
    if (!stats.valid) {
      reasonEl.textContent = stats.reason;
      reasonEl.className = 'draw-reason';
      this.el['btn-draw-finish'].disabled = true;
    } else if (money < stats.cost) {
      reasonEl.textContent = `Not enough funds — this run costs ${formatMoney(stats.cost)}.`;
      reasonEl.className = 'draw-reason';
      this.el['btn-draw-finish'].disabled = true;
    } else {
      reasonEl.textContent = `${diff.name} run — wide with safety nets. Press Finish or Enter.`;
      reasonEl.className = 'draw-reason ok';
      this.el['btn-draw-finish'].disabled = false;
    }
    this.updateHudActive();
  }

  hideDrawHud() {
    this.el['draw-hud'].classList.add('hidden');
    this.updateHudActive();
  }

  updateHudActive() {
    const any = ['draw-hud', 'lift-hud', 'path-hud'].some((id) => this.el[id] && !this.el[id].classList.contains('hidden'));
    document.body.classList.toggle('hud-active', any);
  }

  showLiftHud(info) {
    const hud = this.el['lift-hud'];
    if (!hud) return;
    hud.classList.remove('hidden');
    const def = this.liftDefs[info.type] || {};
    this.el['lift-title'].textContent = info.baseSet ? `${def.icon || '🚡'} ${def.name || 'Lift'} — place top station` : `${def.icon || '🚡'} ${def.name || 'Lift'} — place base station`;
    this.el['lift-length'].textContent = info.length != null ? `${Math.round(info.length)} m` : '—';
    this.el['lift-rise'].textContent = info.rise != null ? `${Math.round(info.rise)} m` : '—';
    this.el['lift-cost'].textContent = info.cost != null ? formatMoney(info.cost) : '—';
    const reason = this.el['lift-reason'];
    reason.textContent = info.reason || '';
    reason.className = `draw-reason ${info.valid ? 'ok' : ''}`;
    this.el['btn-lift-undo'].style.visibility = info.baseSet ? 'visible' : 'hidden';
    this.updateHudActive();
  }

  hideLiftHud() {
    if (this.el['lift-hud']) this.el['lift-hud'].classList.add('hidden');
    this.updateHudActive();
  }

  updatePathCards(selectedKind = null) {
    for (const kind of ['queue', 'footpath']) {
      const btn = this.el[kind === 'queue' ? 'btn-path-queue' : 'btn-path-foot'];
      if (btn) btn.classList.toggle('selected', kind === selectedKind);
    }
  }

  showPathHud(info) {
    const hud = this.el['path-hud'];
    if (!hud) return;
    hud.classList.remove('hidden');
    const isQueue = info.kind === 'queue';
    this.el['path-title'].textContent = isQueue
      ? info.liftName
        ? `🎏 Queue line · ${info.liftName}`
        : '🎏 Queue line — plant the first pole near a lift base'
      : '🪵 Footpath — plant poles along your walkway';
    this.el['path-poles'].textContent = String(info.poles ?? 0);
    this.el['path-length'].textContent = `${Math.round(info.length ?? 0)} m`;
    this.el['path-cost'].textContent = formatMoney(info.cost ?? 0);
    const reason = this.el['path-reason'];
    reason.textContent = info.reason || '';
    reason.className = `draw-reason${info.valid ? ' ok' : ''}`;
    this.el['btn-path-finish'].disabled = !info.canFinish;
    this.updateHudActive();
  }

  hidePathHud() {
    if (this.el['path-hud']) this.el['path-hud'].classList.add('hidden');
    this.updateHudActive();
  }

  updateDisasterBanner(info) {
    const el = this.el['disaster-banner'];
    if (!el) return;
    if (!info) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    this.el['disaster-ico'].textContent = info.icon;
    this.el['disaster-title'].textContent = info.name;
    this.el['disaster-sub'].textContent = info.desc;
    this.el['disaster-timer'].textContent = `${Math.ceil(info.remaining)}s`;
  }

  showPlaceBanner(text) {
    this.el['place-banner-text'].textContent = text;
    this.el['place-banner'].classList.remove('hidden');
  }

  hidePlaceBanner() {
    this.el['place-banner'].classList.add('hidden');
  }

  showBuildingCard(building, def, upgradeInfo = null) {
    this.selectedBuildingId = building.id;
    this.selectedLiftId = null;
    this.selectedGuestId = null;
    this.el['lift-card'].classList.add('hidden');
    this.el['guest-card'].classList.add('hidden');
    this.updateBuildingCard(building, def, upgradeInfo);
    this.el['building-card'].classList.remove('hidden');
  }

  updateBuildingCard(building, def, upgradeInfo = null) {
    const stats = getBuildingStats(building);
    const info = upgradeInfo || { maxed: stats.level >= 3, level: stats.level, cost: 0, unlocked: true, affordable: false };
    this.el['fc-icon'].textContent = def.icon;
    this.el['fc-name'].textContent = def.name;
    this.el['fc-type'].textContent = `Village building · Level ${stats.level}${stats.level > 1 ? ' ★' : ''}`;
    this.el['fc-income'].textContent = `$${stats.income.toFixed(2)}/guest/s`;
    this.el['fc-appeal'].textContent = `+${stats.appeal}`;
    this.el['fc-cap'].textContent = String(stats.capacity);
    this.el['fc-served'].textContent = Math.round(building.guestsServed || 0).toLocaleString('en-US');
    this.el['fc-earned'].textContent = formatMoney(Math.round(building.totalEarned || 0));
    this.el['fc-day'].textContent = `Day ${building.builtDay || 1}`;
    this.el['fc-desc'].textContent = def.desc;
    this.el['fc-fun'].textContent = `✦ ${BUILDING_FUN[building.type] || 'A cozy corner of Powder Peak.'}`;
    this.el['fc-upgrade-note'].textContent = info.maxed ? '' : info.reason || '';
    const btn = this.el['fc-upgrade'];
    if (btn) {
      if (info.maxed) {
        btn.textContent = 'Max level';
        btn.disabled = true;
        btn.title = 'This building is fully renovated.';
      } else {
        btn.textContent = `Upgrade ${formatMoney(info.cost)}`;
        btn.disabled = !(info.unlocked && info.affordable);
        btn.title = info.reason || '';
      }
    }
  }

  showLiftCard(lift, def, options = [], stats = {}) {
    this.selectedLiftId = lift.id;
    this.selectedBuildingId = null;
    this.selectedGuestId = null;
    this.el['building-card'].classList.add('hidden');
    this.el['guest-card'].classList.add('hidden');
    this._liftOptionsKey = '';
    this.updateLiftCard(lift, def, options, stats, true);
    this.el['lift-card'].classList.remove('hidden');
  }

  updateLiftCard(lift, def, options = [], stats = {}, force = false) {
    this.el['lc-icon'].textContent = def.icon || '🚡';
    this.el['lc-name'].textContent = lift.name;
    this.el['lc-type'].textContent = def.name || lift.type;
    this.el['lc-speed'].textContent = `${(def.speed ?? 0).toFixed(1)} m/s`;
    this.el['lc-cap'].textContent = `${def.capacity ?? 0}`;
    this.el['lc-riders'].textContent = `${stats.riders ?? 0}`;
    const queue = stats.queue ?? (lift.queue ? lift.queue.length : 0);
    const wait = stats.wait ?? 0;
    const staff = stats.staff ?? lift.staff ?? 0;
    if (this.el['lc-seats']) this.el['lc-seats'].textContent = `${def.seats ?? 0}`;
    if (this.el['lc-queue']) {
      this.el['lc-queue'].textContent = queue > 0 ? `${queue} in line` : 'No queue';
      this.el['lc-queue'].classList.toggle('warn', queue >= 8);
    }
    if (this.el['lc-wait']) this.el['lc-wait'].textContent = queue > 0 ? `~${Math.max(1, Math.round(wait))}s` : '—';
    if (this.el['lc-staff']) this.el['lc-staff'].textContent = `${staff} / ${STAFF_MAX}`;
    if (this.el['lc-staff-note']) {
      const load = stats.loadTime != null ? ` · loads a cabin every ${stats.loadTime.toFixed(1)}s` : '';
      const staffBonus = staff > 0 ? ' · attendants speed up boarding' : ' · hire attendants to load cabins faster';
      this.el['lc-staff-note'].textContent = `${staff} / ${STAFF_MAX} attendants${load}${staffBonus}`;
    }
    if (this.el['lc-staff-hire']) {
      const hireCost = STAFF_BASE_COST * (staff + 1);
      this.el['lc-staff-hire'].textContent = staff >= STAFF_MAX ? 'Crew full' : `Hire ${formatMoney(hireCost)}`;
      this.el['lc-staff-hire'].disabled = staff >= STAFF_MAX;
    }
    if (this.el['lc-staff-fire']) {
      this.el['lc-staff-fire'].textContent = 'Fire';
      this.el['lc-staff-fire'].disabled = staff <= 0;
    }
    this.el['lc-length'].textContent = `${Math.round(lift.length)} m`;
    this.el['lc-rise'].textContent = `+${Math.round(lift.rise)} m`;
    this.el['lc-status'].textContent = lift.open ? 'Open' : 'Closed';
    this.el['lc-desc'].textContent = def.desc || '';
    this.el['lc-fun'].textContent = `✦ ${LIFT_FUN[lift.type] || 'A trusty way up the mountain.'}${stats.rides ? ` · ${stats.rides} rides today` : ''}`;
    this.el['lc-toggle'].textContent = lift.open ? 'Close lift' : 'Open lift';

    const key = `${lift.type}|${options.map((o) => `${o.type}:${o.unlocked ? 1 : 0}:${o.affordable ? 1 : 0}`).join(',')}`;
    if (!force && key === this._liftOptionsKey) return;
    this._liftOptionsKey = key;
    const upgradesEl = this.el['lc-upgrades'];
    if (!options.length) {
      upgradesEl.innerHTML = `<div class="lc-upgrade"><span class="lc-maxed">Top-tier lift — fully upgraded.</span></div>`;
    } else {
      upgradesEl.innerHTML = options
        .map((o) => {
          const canBuy = o.unlocked && o.affordable;
          return `<div class="lc-upgrade">
            <div>
              <b>${o.def.icon} ${escapeHtml(o.def.name)}</b>
              <span>${escapeHtml(o.reason)}</span>
            </div>
            <button data-upgrade-type="${o.type}" ${canBuy ? '' : 'disabled'}>${formatMoney(o.cost)}</button>
          </div>`;
        })
        .join('');
    }
  }

  updateLiftQueues(lifts) {
    for (const l of lifts) {
      const qEl = document.querySelector(`[data-lift-queue="${l.id}"]`);
      const queue = l.queue ? l.queue.reduce((n, g) => n + (g.active && g.state === 'queue' && g.lift === l ? 1 : 0), 0) : 0;
      if (qEl) {
        qEl.textContent = queue > 0 ? ` · 🧍 ${queue} in line` : '';
        qEl.classList.toggle('warn', queue >= 8);
      }
      const sEl = document.querySelector(`[data-lift-staff="${l.id}"]`);
      if (sEl) sEl.textContent = (l.staff || 0) > 0 ? ` · 👷 ${l.staff}` : '';
    }
  }

  showGuestCard(info) {
    this.selectedGuestId = info.id;
    this.selectedBuildingId = null;
    this.selectedLiftId = null;
    this.el['building-card'].classList.add('hidden');
    this.el['lift-card'].classList.add('hidden');
    this.updateGuestCard(info);
    this.el['guest-card'].classList.remove('hidden');
  }

  updateGuestCard(info) {
    this.el['gc-icon'].textContent = info.style === 'Snowboard' ? '🏂' : '⛷️';
    this.el['gc-name'].textContent = info.name;
    this.el['gc-sub'].textContent = `From ${info.home} · ${info.age} · ${info.personality}`;
    this.el['gc-mood'].textContent = info.mood;
    this.el['gc-runs'].textContent = String(info.runsSkied);
    this.el['gc-lifts'].textContent = String(info.liftsRidden);
    this.el['gc-activity'].textContent = info.activity;
    const routeText = info.routeLifts > 1 ? ` · Taking ${info.routeLifts} lifts (${info.routeStep || ''})` : '';
    this.el['gc-fun'].textContent = `${info.style} fan${routeText}. Favorite run: ${info.favoriteRun}. Falls today: ${info.falls}. Snack: ${info.snack}. Dream: ${info.dream}.`;
  }

  hideInspector() {
    this.selectedBuildingId = null;
    this.selectedLiftId = null;
    this.selectedGuestId = null;
    this.el['building-card'].classList.add('hidden');
    this.el['lift-card'].classList.add('hidden');
    this.el['guest-card'].classList.add('hidden');
  }

  hideBuildingCard() {
    this.hideInspector();
  }

  setRideMode(on) {
    document.body.classList.toggle('riding', on);
    this.el['ride-hud'].classList.toggle('hidden', !on);
  }

  setRideNets(lowered) {
    const el = this.el['ride-nets'];
    if (!el) return;
    el.textContent = lowered ? 'Lowered' : 'Raised';
    el.classList.toggle('lowered', !!lowered);
  }

  updateRideHud(s) {
    this.el['ride-speed'].textContent = String(Math.round(s.speedKmh));
    this.el['ride-time'].textContent = formatTime(s.time);
    this.el['ride-style'].textContent = String(s.style);
    this.el['ride-progress'].textContent = `${Math.round(s.progress * 100)}%`;
    this.el['ride-run-name'].textContent = s.runName;
    const d = DIFFICULTIES[s.difficulty];
    this.el['ride-diff'].className = `badge ${s.difficulty}`;
    this.el['ride-diff'].textContent = d.label;
    this.el['ride-view'].textContent = s.view === 'first' ? 'First person' : 'Third person';
    this.el['ride-discipline'].textContent = s.discipline === 'ski' ? 'Skis' : 'Snowboard';
    const rtCam = this.el['ride-touch']?.querySelector('[data-ride="camera"]');
    if (rtCam) {
      rtCam.textContent = s.view === 'first' ? '1st' : '3rd';
      rtCam.title = `Camera: ${s.view === 'first' ? 'first' : 'third'} person`;
    }
    const rtDisc = this.el['ride-touch']?.querySelector('[data-ride="discipline"]');
    if (rtDisc) rtDisc.textContent = s.discipline === 'ski' ? '⛷️ Skis' : '🏂 Board';
    const sl = this.el['ride-slalom'];
    if (sl) {
      if (s.gatesTotal > 0) {
        sl.classList.remove('hidden');
        sl.classList.toggle('missed', s.gatesMissed > 0);
        const done = s.gatesPassed + s.gatesMissed;
        const penalty = s.gatesMissed > 0 ? ` · +${Math.round(s.gatePenalty)}s` : '';
        sl.textContent = `🚩 ${done}/${s.gatesTotal}${penalty}`;
      } else {
        sl.classList.add('hidden');
      }
    }
  }

  flashRide(text) {
    const el = this.el['ride-flash'];
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this._flashTimer);
    this._flashTimer = setTimeout(() => el.classList.remove('show'), 1400);
  }

  closeModal() {
    this.el['modal-backdrop'].classList.add('hidden');
    this.el['modal'].innerHTML = '';
    if (this.modalCloseHandler) {
      const cb = this.modalCloseHandler;
      this.modalCloseHandler = null;
      cb();
    }
  }

  openModal(html, onClose = null) {
    this.modalCloseHandler = onClose;
    this.el['modal'].innerHTML = html;
    this.el['modal-backdrop'].classList.remove('hidden');
  }

  showWelcome(onStart) {
    this.openModal(`
      <div class="welcome-hero">
        <span class="emoji">🏔️</span>
        <div>
          <h2>Welcome to Powder Peak</h2>
          <p class="modal-sub" style="margin:0">A tiny lift, one friendly run and a big mountain to grow. Build a cozy ski empire one lift at a time.</p>
        </div>
      </div>
      <div class="welcome-grid">
        <div class="welcome-card"><b>🚡 Build cabin lifts</b><span>Every lift is an enclosed cabin lift. Research bigger, faster cabins (Sunrise Six, Aurora Eight, Cloud Cabin Gondola) as you grow. Runs must start at a lift top and finish at a lift base.</span></div>
        <div class="welcome-card"><b>🧍 Queues &amp; lift crew</b><span>Crowds form a line beside the base station. Select a lift to hire attendants (faster boarding) or upgrade to a bigger cabin that carries more guests per trip.</span></div>
        <div class="welcome-card"><b>✏️ Draw wide, natural runs</b><span>Every run is a wide groomed snow trail with safety nets that rise only while you ride. Steepness sets its grade, from green to black. Hit a net and you fall — no shortcuts!</span></div>
        <div class="welcome-card"><b>🚩 Slalom courses</b><span>Add alternating red and blue gates to any run from the Resort tab or ride picker. Ski through every gate — each missed gate adds +3 seconds to your time.</span></div>
        <div class="welcome-card"><b>🔬 Research tree</b><span>Follow branches from node to node: bigger hotels, more shops, faster lifts, or open the Upper Summit and Alpine Ridge expansions.</span></div>
        <div class="welcome-card"><b>🎿 Ride it yourself</b><span>Ski or snowboard in first or third person with realistic carving, tucking, jumps and spins.</span></div>
      </div>
      <div class="welcome-keys">
        <kbd>Drag</kbd> orbit <kbd>Right-drag</kbd> pan <kbd>Scroll</kbd> zoom <kbd>Esc</kbd> cancel <kbd>R</kbd> ride
      </div>
      <div class="modal-actions">
        <button class="primary-btn" id="modal-start">Let's build! ⛷️</button>
      </div>
    `);
    this.el['modal'].querySelector('#modal-start').addEventListener('click', () => {
      this.closeModal();
      if (onStart) onStart();
    });
  }

  showHelp() {
    this.openModal(`
      <button class="modal-close" id="modal-x">✕</button>
      <h2>How to play</h2>
      <p class="modal-sub">Powder Peak is a cozy ski resort tycoon. Start with one little cabin lift, grow into a mountain empire, then go ride your own runs.</p>
      <h3>🚡 Lifts & runs</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Pick a lift type in <b>Build</b>, click the base station, then click higher up the mountain for the top station.
        Draw a run with <b>Draw a new run</b>: glowing circles show the valid start area around every lift top and the finish area around every lift base.
        Runs cannot pass through buildings — route them around the village. Every run is a wide natural snow trail with marker poles and safety nets along both edges.
        Nets stay lowered in resort view, rise automatically while you ride, and you can lower or raise them with <b>N</b>.
        If you touch a net while riding, you fall and lose style, so you cannot cut off the course.
        The run's grade comes from steepness: <b class="badge green">Green</b>, <b class="badge blue">Blue</b>, <b class="badge red">Red</b> or <b class="badge black">Black</b>.
      </p>
      <h3>🧍 Queues &amp; lift crew</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Every lift is an enclosed cabin lift, and guests stand in a visible line beside the base station when the mountain gets busy.
        Click a lift to inspect its queue and wait time. <b>Hire attendants</b> (up to two per lift) so cabins load faster, or <b>upgrade to a bigger cabin</b> — more seats per cabin and faster line speed.
        Research <b>Cabin Comfort</b>, <b>Lift Operations Academy</b> and <b>Rapid Boarding Systems</b> to make boarding even quicker.
      </p>
      <h3>🚶 Paths &amp; lines</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        In the <b>Build</b> tab, plant poles to shape a <b>queue line</b> near a lift base (poles with warm red rope) — waiting guests line up between your poles along the rope instead of standing scattered around.
        Plant poles for a <b>footpath</b> to lay a packed-snow walkway between them; guests follow your footpaths when walking between lifts, runs and the village.
        Paths and lines cost a small fee per pole, can be removed from the <b>Resort</b> tab, and are saved with your resort.
      </p>
      <h3>🚩 Slalom</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Toggle the <b>🚩 slalom</b> button on any run in the <b>Resort</b> tab (or in the ride picker) to place a course of alternating red and blue gates down the trail.
        While riding that run, pass between the two poles of every gate. Each missed gate adds <b>+3 seconds</b> to your run time — the HUD shows your gate progress and penalties.
      </p>
      <h3>🔍 Inspect &amp; upgrade</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Click any guest, building or lift in the world (or in the Resort list) to inspect it. Guests share fun facts and their current route — they can chain multiple lifts and runs to reach their favourite trail.
        Select a lift to upgrade it to a better researched type, and renovate buildings up to Level 3 (the final level needs Concierge Service research).
      </p>
      <h3>🔬 Research & progression</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Open the <b>Research</b> tab to explore the tech tree. Follow the branches to see exactly which project unlocks the next one:
        hospitality unlocks bigger hotels, restaurants, boutiques, spa, cinema and villas;
        lift engineering unlocks bigger cabins (Sunrise Six, Aurora Eight, Cloud Cabin Gondola) plus comfort and boarding upgrades; mountain ops opens the Upper Summit and Alpine Ridge expansions and boosts your economy.
        Only one project runs at a time — plan your next move while guests spend money.
      </p>
      <h3>🎿 Riding</h3>
      <div class="welcome-keys">
        <kbd>A</kbd>/<kbd>D</kbd> or arrows carve · <kbd>W</kbd> tuck / push · <kbd>S</kbd> brake · <kbd>Space</kbd> jump
        · <kbd>C</kbd> first/third person · <kbd>V</kbd> skis/snowboard · <kbd>N</kbd> lower/raise nets · <kbd>Esc</kbd> back to resort
      </div>
      <h3>🖱️ Camera</h3>
      <div class="welcome-keys">
        <kbd>Drag</kbd> orbit · <kbd>Right-drag</kbd> pan · <kbd>Scroll</kbd> zoom · <kbd>1</kbd> overview · <kbd>2</kbd> village · <kbd>3</kbd> summit
      </div>
      <div class="modal-actions">
        <button class="secondary-btn" id="modal-x2">Got it</button>
      </div>
    `);
    const close = () => this.closeModal();
    this.el['modal'].querySelector('#modal-x').addEventListener('click', close);
    this.el['modal'].querySelector('#modal-x2').addEventListener('click', close);
  }

  showNewResortConfirm(onConfirm) {
    this.openModal(`
      <h2>Start a fresh resort?</h2>
      <p class="modal-sub">This clears your lifts, runs, buildings, research, funds and goals and starts a new Powder Peak with the starter Pine Cabin lift and Sunrise Run.</p>
      <div class="modal-actions">
        <button class="ghost-btn" id="modal-cancel">Keep my resort</button>
        <button class="primary-btn" id="modal-confirm">Start fresh</button>
      </div>
    `);
    this.el['modal'].querySelector('#modal-cancel').addEventListener('click', () => this.closeModal());
    this.el['modal'].querySelector('#modal-confirm').addEventListener('click', () => {
      this.closeModal();
      onConfirm();
    });
  }

  showRidePicker(runs, initialRunId, discipline, onStart, onToggleSlalom = null) {
    let selectedRunId = initialRunId ?? (runs.find((r) => r.open)?.id ?? runs[0]?.id ?? null);
    let disc = discipline === 'snowboard' ? 'snowboard' : 'ski';
    const openRuns = runs.filter((r) => r.open);
    if (selectedRunId == null || !openRuns.some((r) => r.id === selectedRunId)) {
      selectedRunId = openRuns[0]?.id ?? null;
    }
    const runSub = (r) => {
      const slalomInfo = r.slalom ? ` · 🚩 slalom (${r.slalomGates?.length || 0} gates)` : '';
      return `${Math.round(r.length)} m · avg ${r.avgDeg.toFixed(1)}° · max ${r.maxDeg.toFixed(1)}° · netted${slalomInfo}${r.open ? '' : ' · closed'}`;
    };
    const listHtml = runs.length
      ? runs
          .map((r) => {
            const d = DIFFICULTIES[r.difficulty];
            const disabled = !r.open;
            return `<button class="picker-run ${r.id === selectedRunId ? 'selected' : ''}" data-run-id="${r.id}" ${disabled ? 'disabled style="opacity:.45"' : ''}>
              <span class="run-dot" style="background:${d.css}"></span>
              <span class="row-main">
                <span class="row-title">${escapeHtml(r.name)} <span class="badge ${r.difficulty}">${d.label}</span></span>
                <span class="row-sub">${runSub(r)}</span>
              </span>
              <span style="font-size:16px">${r.id === selectedRunId ? '✓' : ''}</span>
            </button>`;
          })
          .join('')
      : `<div class="list-empty">No runs yet. Draw one on the mountain first.</div>`;

    this.openModal(`
      <button class="modal-close" id="modal-x">✕</button>
      <h2>Go for a run</h2>
      <p class="modal-sub">Pick one of your runs and choose how you want to ride it. Stay inside the safety nets — touching one means a fall.</p>
      <div class="picker-list" id="picker-list">${listHtml}</div>
      <div class="picker-label">Ride style</div>
      <div class="segmented" id="discipline-seg">
        <button data-disc="ski" class="${disc === 'ski' ? 'active' : ''}">⛷️ Skis</button>
        <button data-disc="snowboard" class="${disc === 'snowboard' ? 'active' : ''}">🏂 Snowboard</button>
      </div>
      <div class="picker-label">Slalom course</div>
      <button class="slalom-toggle" id="picker-slalom" type="button">
        <span>🚩 Add slalom gates to this run</span>
        <b id="picker-slalom-state">Off</b>
      </button>
      <div class="modal-actions">
        <button class="ghost-btn" id="modal-cancel">Cancel</button>
        <button class="primary-btn" id="modal-start" ${selectedRunId == null ? 'disabled' : ''}>Start ride 🎿</button>
      </div>
    `);
    const modal = this.el['modal'];
    const syncSlalom = () => {
      const run = runs.find((r) => r.id === selectedRunId);
      const btn = modal.querySelector('#picker-slalom');
      if (!run || !btn) return;
      const on = !!run.slalom;
      btn.classList.toggle('on', on);
      btn.disabled = !onToggleSlalom || !run.open;
      btn.querySelector('#picker-slalom-state').textContent = on
        ? `On · ${run.slalomGates?.length || 0} gates · +3s per miss`
        : 'Off · +3s per miss';
    };
    syncSlalom();
    modal.querySelector('#modal-x').addEventListener('click', () => this.closeModal());
    modal.querySelector('#modal-cancel').addEventListener('click', () => this.closeModal());
    modal.querySelectorAll('.picker-run').forEach((btn) => {
      if (btn.disabled) return;
      btn.addEventListener('click', () => {
        selectedRunId = Number(btn.dataset.runId);
        modal.querySelectorAll('.picker-run').forEach((b) => {
          b.classList.toggle('selected', Number(b.dataset.runId) === selectedRunId);
          const check = b.querySelector('span:last-child');
          if (check) check.textContent = Number(b.dataset.runId) === selectedRunId ? '✓' : '';
        });
        modal.querySelector('#modal-start').disabled = false;
        syncSlalom();
      });
    });
    modal.querySelectorAll('#discipline-seg button').forEach((btn) => {
      btn.addEventListener('click', () => {
        disc = btn.dataset.disc;
        modal.querySelectorAll('#discipline-seg button').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    const slalomBtn = modal.querySelector('#picker-slalom');
    if (slalomBtn) {
      slalomBtn.addEventListener('click', () => {
        if (selectedRunId == null || !onToggleSlalom) return;
        onToggleSlalom(selectedRunId);
        const run = runs.find((r) => r.id === selectedRunId);
        const row = modal.querySelector(`.picker-run[data-run-id="${selectedRunId}"] .row-sub`);
        if (run && row) row.textContent = runSub(run);
        syncSlalom();
      });
    }
    modal.querySelector('#modal-start').addEventListener('click', () => {
      if (selectedRunId == null) return;
      const runId = selectedRunId;
      this.closeModal();
      onStart(runId, disc);
    });
  }

  showRunComplete(stats, run, onRideAgain, onBack) {
    const d = DIFFICULTIES[run.difficulty];
    const slalomStats = stats.gatesTotal > 0
      ? `<div class="summary-stat"><span>Slalom gates</span><b>${stats.gatesPassed}/${stats.gatesTotal}</b></div>
         <div class="summary-stat"><span>Gate penalty</span><b>+${Math.round(stats.gatePenalty || 0)}s</b></div>`
      : '';
    this.openModal(`
      <div class="welcome-hero">
        <span class="emoji">🎉</span>
        <div>
          <h2>Run complete!</h2>
          <p class="modal-sub" style="margin:0">${escapeHtml(run.name)} <span class="badge ${run.difficulty}">${d.label}</span></p>
        </div>
      </div>
      <div class="summary-stats">
        <div class="summary-stat"><span>Time</span><b>${formatTime(stats.time)}</b></div>
        <div class="summary-stat"><span>Top speed</span><b>${Math.round(stats.topSpeed)}<small style="font-size:11px"> km/h</small></b></div>
        <div class="summary-stat"><span>Style</span><b>${stats.style}</b></div>
        <div class="summary-stat"><span>Distance</span><b>${Math.round(stats.distance)}<small style="font-size:11px"> m</small></b></div>
        <div class="summary-stat"><span>Falls</span><b>${stats.falls ?? 0}</b></div>
        ${slalomStats}
      </div>
      <p class="modal-sub">The mountain looks lovely from down here. Ready for another lap or back to running the resort?</p>
      <div class="modal-actions">
        <button class="secondary-btn" id="modal-back">Back to resort</button>
        <button class="primary-btn" id="modal-again">Ride again 🎿</button>
      </div>
    `);
    this.el['modal'].querySelector('#modal-back').addEventListener('click', () => {
      this.closeModal();
      if (onBack) onBack();
    });
    this.el['modal'].querySelector('#modal-again').addEventListener('click', () => {
      this.closeModal();
      if (onRideAgain) onRideAgain();
    });
  }

  hideLoading() {
    this.el['loading'].classList.add('fade');
    setTimeout(() => this.el['loading'].classList.add('hidden'), 700);
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
