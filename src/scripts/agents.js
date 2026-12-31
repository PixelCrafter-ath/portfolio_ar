/**
 * Interactive Multi-Agent Cursor Simulation System.
 * Phase 3 & Phase 4: Extends `AgentManager` with collaborative editing effects:
 *   1. Exact bounding boxes (0.8–1.8s hold, corner handles, dimension badge)
 *   2. Multiline text selection via `Range.getClientRects()` behind visible text
 *      (never modifies the visitor's real selection)
 *   3. Subtle expanding click ripple + inner dot pulse (visual-only)
 *   4. Controlled typing with blinking caret on short technical labels
 *   5. Occasional 2-agent simultaneous collaboration on the same project card,
 *      with a strict global cap of <= 3 active selection effects
 *   6. Scroll-awareness: follows visible sections, prunes off-screen effects,
 *      pauses complex effects during fast scroll, and resumes once settled.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const POINTER_SVG = `
  <svg class="agent-cursor__pointer" viewBox="0 0 16 17" fill="none" aria-hidden="true">
    <path
      d="M1.5 1.2L14.2 7.1L8.5 9.2L6.2 15.1L1.5 1.2Z"
      fill="var(--agent-color)"
      stroke="#0c0d10"
      stroke-width="1.25"
      stroke-linejoin="round"
    />
  </svg>
`;

const BOT_ICON_SVG = `
  <svg class="agent-cursor__bot" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <rect x="2" y="3.5" width="8" height="6" rx="1.2" stroke="currentColor" stroke-width="1.15"/>
    <circle cx="4.6" cy="6.4" r="0.7" fill="currentColor"/>
    <circle cx="7.4" cy="6.4" r="0.7" fill="currentColor"/>
    <path d="M6 1.5V3.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/>
  </svg>
`;

const DEFAULT_TECH_LABELS = [
  'API // 200 OK',
  'BUILD // GREEN',
  'SCHEMA // SYNCED',
  'LATENCY // 12MS',
  'QUEUE // HEALTHY',
  'CHANNEL // OPEN',
];

/** Curated outer-edge anchor offsets keep pointers off readable text & faces. */
const ANCHOR_POINTS = {
  portrait: [
    { rx: -0.02, ry: 0.14 },
    { rx: 0.98, ry: 0.16 },
    { rx: 0.02, ry: 0.82 },
    { rx: 0.96, ry: 0.84 },
  ],
  'hero-name': [
    { rx: 1.08, ry: 0.12 },
    { rx: 1.08, ry: 0.88 },
  ],
  backdrop: [
    { rx: 0.03, ry: 0.14 },
    { rx: 0.95, ry: 0.14 },
    { rx: 0.06, ry: 0.92 },
    { rx: 0.92, ry: 0.9 },
  ],
  navigation: [
    { rx: 1.06, ry: 0.5 },
    { rx: -0.14, ry: 0.5 },
  ],
  cta: [
    { rx: 1.06, ry: 0.18 },
    { rx: 1.06, ry: 0.88 },
  ],
  description: [
    { rx: 1.06, ry: 0.88 },
    { rx: 0.94, ry: 1.18 },
  ],
  greeting: [{ rx: 1.08, ry: 0.45 }],
  role: [
    { rx: 1.06, ry: 0.15 },
    { rx: 1.06, ry: 0.76 },
  ],
  'hero-meta': [
    { rx: 1.08, ry: 0.5 },
    { rx: 0.96, ry: 1.48 },
  ],
  stats: [
    { rx: -1.12, ry: 0.12 },
    { rx: -1.18, ry: 0.5 },
    { rx: -1.12, ry: 0.86 },
  ],
  'tech-label': [{ rx: -0.18, ry: 0.5 }, { rx: 1.04, ry: 0.5 }],
  default: [
    { rx: 0.98, ry: 0.14 },
    { rx: 0.98, ry: 0.92 },
    { rx: 0.02, ry: 1.02 },
  ],
};

const TARGET_DESCRIPTIONS = {
  portrait: 'Inspecting portrait',
  backdrop: 'Framing hero wordmark',
  navigation: 'Checking navigation',
  greeting: 'Selecting introduction',
  'hero-name': 'Inspecting display name',
  role: 'Reviewing role label',
  description: 'Selecting description',
  cta: 'Inspecting buttons',
  'hero-meta': 'Reviewing availability',
  stats: 'Auditing statistics',
  'section-heading': 'Framing section heading',
  'about-mantra': 'Reviewing manifesto',
  'about-stat': 'Auditing hackathon stat',
  'about-bio': 'Selecting bio copy',
  'about-facts': 'Checking education data',
  achievements: 'Reviewing achievements',
  skills: 'Inspecting skill stack',
  'project-title': 'Framing project title',
  'project-description': 'Reviewing project details',
  'project-link': 'Inspecting repository link',
  'contact-link': 'Inspecting contact link',
  'tech-label': 'Updating status label',
};

function describeAgentActivity(agent) {
  if (!agent.enabledOnViewport) return 'Standby (compact screen)';
  if (agent.action === 'idle') {
    return agent.targetName && TARGET_DESCRIPTIONS[agent.targetName]
      ? TARGET_DESCRIPTIONS[agent.targetName]
      : 'Monitoring canvas';
  }
  if (agent.action === 'away') return 'Repositioning';
  if (agent.action === 'click') return 'Simulating button click';
  if (agent.action === 'type') return 'Typing technical label';
  if (agent.targetName && TARGET_DESCRIPTIONS[agent.targetName]) {
    return TARGET_DESCRIPTIONS[agent.targetName];
  }
  return 'Scanning active section';
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * Collects per-line client rectangles from an element using Range.getClientRects()
 * expressed strictly relative to `hostRect` (never touches `window.getSelection()`).
 * @param {HTMLElement} el
 * @param {DOMRect} hostRect
 * @returns {Array<{ left: number, top: number, width: number, height: number }>}
 */
function getElementTextLineRects(el, hostRect) {
  const ox = hostRect ? hostRect.left : 0;
  const oy = hostRect ? hostRect.top : 0;
  const rects = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.textContent && node.textContent.trim().length > 0
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });

  const range = document.createRange();
  let node = walker.nextNode();
  while (node) {
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) {
      if (r.width >= 3 && r.height >= 4) {
        rects.push({
          left: r.left - ox,
          top: r.top - oy,
          width: r.width,
          height: r.height,
        });
      }
    }
    node = walker.nextNode();
  }
  range.detach?.();

  if (!rects.length) {
    const fallback = el.getBoundingClientRect();
    return fallback.width > 2 && fallback.height > 2
      ? [
          {
            left: fallback.left - ox,
            top: fallback.top - oy,
            width: fallback.width,
            height: fallback.height,
          },
        ]
      : [];
  }

  // Merge inline fragments sharing the same visual baseline (within 5px)
  rects.sort((a, b) => (Math.abs(a.top - b.top) <= 5 ? a.left - b.left : a.top - b.top));
  const merged = [];
  for (const r of rects) {
    const last = merged[merged.length - 1];
    if (last && Math.abs(last.top - r.top) <= 5) {
      const right = Math.max(last.left + last.width, r.left + r.width);
      const bottom = Math.max(last.top + last.height, r.top + r.height);
      last.left = Math.min(last.left, r.left);
      last.top = Math.min(last.top, r.top);
      last.width = right - last.left;
      last.height = bottom - last.top;
    } else {
      merged.push({ ...r });
    }
  }
  return merged;
}

export class AgentManager {
  /**
   * @param {HTMLElement} layer
   * @param {Array<object>} agentConfigs
   * @param {{
   *   mobileBreakpoint?: number,
   *   maxMobileAgents?: number,
   *   maxActiveEffects?: number,
   *   fastScrollThreshold?: number,
   *   techLabels?: string[]
   * }} [options]
   */
  constructor(layer, agentConfigs = [], options = {}) {
    this.layer = layer;
    this.host = options.host || layer.closest('#hero') || layer;
    this.dock = options.dock || document.getElementById('agent-dock');
    this.configs = agentConfigs;
    this.mobileBreakpoint = options.mobileBreakpoint ?? 768;
    this.maxMobileAgents = options.maxMobileAgents ?? 4;
    this.maxActiveEffects = options.maxActiveEffects ?? 3;
    this.fastScrollThreshold = options.fastScrollThreshold ?? 850;
    this.techLabels = options.techLabels?.length ? options.techLabels : DEFAULT_TECH_LABELS;

    this.selectLayer = null;
    this.effectsLayer = null;
    this.cursorsLayer = null;

    /** @type {Map<string, object>} */
    this.agents = new Map();
    /** @type {Map<string, HTMLElement[]>} */
    this.targets = new Map();
    /** @type {Map<string, string>} targetKey -> agentId */
    this.claimedTargets = new Map();
    /** @type {Map<string, { id: string, type: string, el: HTMLElement | null, targetEl: HTMLElement | null, agentId: string, timeline: gsap.core.Timeline | null }>} */
    this.activeEffects = new Map();
    /** @type {WeakMap<HTMLElement, number>} cooldown timestamps for writable labels */
    this.labelCooldowns = new WeakMap();

    /** @type {Set<gsap.core.Tween | gsap.core.Timeline>} */
    this.activeTweens = new Set();
    /** @type {Set<gsap.core.Tween>} */
    this.pendingTimers = new Set();

    this.effectSeq = 0;
    this.isDisabled = false;
    this.isPaused = false;
    this.isOutOfHero = false;
    this.isMobile = false;
    this.isFastScrolling = false;
    this.ambientStarted = false;
    this.collabBusy = false;
    this.openingPhase = 'boot';
    this.heroVisibilityST = null;
    this.heroObserver = null;

    this.lastScrollY = window.scrollY;
    this.lastScrollTime = performance.now();
    this.scrollRafPending = false;
    this.scrollSettleTimer = null;
    this.resizeTimer = null;
    this.collabTimer = null;

    this._onResize = this._handleResize.bind(this);
    this._onScroll = this._handleScroll.bind(this);
    this._onVisibility = this._handleVisibility.bind(this);

    this.init();
  }

  init() {
    if (!this.layer) return;

    this.isMobile = window.innerWidth <= this.mobileBreakpoint;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.reducedMotion) {
      this.disable();
      this.layer.dataset.state = 'reduced-motion';
      return;
    }

    this.selectLayer = document.createElement('div');
    this.selectLayer.className = 'agent-select-layer';
    this.selectLayer.setAttribute('aria-hidden', 'true');

    this.effectsLayer = document.createElement('div');
    this.effectsLayer.className = 'agent-effects-layer';
    this.effectsLayer.setAttribute('aria-hidden', 'true');

    this.cursorsLayer = document.createElement('div');
    this.cursorsLayer.className = 'agent-cursors-layer';
    this.cursorsLayer.setAttribute('aria-hidden', 'true');

    this.layer.replaceChildren(this.selectLayer, this.effectsLayer, this.cursorsLayer);
    this.layer.setAttribute('aria-hidden', 'true');
    this.layer.dataset.agentCount = String(this.configs.length);
    this.layer.dataset.state = 'active';
    this.layer.dataset.openingPhase = 'boot';

    this.refreshTargets();
    this._createAgents();
    this._setupHeroScrollContainment();

    window.addEventListener('resize', this._onResize, { passive: true });
    window.addEventListener('scroll', this._onScroll, { passive: true });
    document.addEventListener('visibilitychange', this._onVisibility);
  }

  /**
   * Computes current Hero bounds (width & height in CSS pixels).
   */
  _getHeroBounds() {
    const r = this.host.getBoundingClientRect();
    return {
      rect: r,
      w: Math.max(240, r.width),
      h: Math.max(320, r.height),
    };
  }

  /**
   * Smoothly fades `#agent-layer` & `#agent-dock` from 20% → 70% of Hero scroll,
   * suspending tweens/timers when hidden and resuming cleanly on return.
   */
  _setupHeroScrollContainment() {
    if (!this.host || this.host === this.layer) return;

    const targets = [this.layer, this.dock].filter(Boolean);
    gsap.set(targets, { opacity: 1 });

    this.heroVisibilityST = ScrollTrigger.create({
      trigger: this.host,
      start: 'top+=20% top',
      end: 'top+=70% top',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const opacity = 1 - self.progress;
        gsap.set(targets, { opacity });

        if (self.progress >= 0.99) {
          this._suspendForScroll();
        } else if (self.progress < 0.95 && this.isOutOfHero) {
          this._resumeFromScroll();
        }
      },
      onLeave: () => {
        gsap.set(targets, { opacity: 0 });
        this._suspendForScroll();
      },
      onEnterBack: () => {
        this._resumeFromScroll();
      },
    });

    // Safety guard with IntersectionObserver for instant jump scrolls past Hero
    if ('IntersectionObserver' in window) {
      this.heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (!entry.isIntersecting) {
            gsap.set(targets, { opacity: 0 });
            this._suspendForScroll();
          } else if (entry.intersectionRatio > 0.35 && this.isOutOfHero) {
            this._resumeFromScroll();
          }
        },
        { threshold: [0, 0.35, 0.7] }
      );
      this.heroObserver.observe(this.host);
    }
  }

  _suspendForScroll() {
    if (this.isOutOfHero) return;
    this.isOutOfHero = true;
    this._clearAllEffects(true);

    for (const tw of this.activeTweens) tw.pause();
    for (const tm of this.pendingTimers) tm.pause();

    if (this.dock) {
      this.dock.style.visibility = 'hidden';
      this.dock.style.pointerEvents = 'none';
      const panel = document.getElementById('agent-activity-panel');
      const statusBtn = document.getElementById('agent-status-btn');
      if (panel && !panel.hidden) {
        panel.hidden = true;
        statusBtn?.setAttribute('aria-expanded', 'false');
      }
    }
    this.layer.dataset.inHero = 'false';
  }

  _resumeFromScroll() {
    if (!this.isOutOfHero) return;
    this.isOutOfHero = false;

    if (this.dock) {
      this.dock.style.visibility = 'visible';
      this.dock.style.pointerEvents = 'auto';
    }
    this.layer.dataset.inHero = 'true';

    // Respect visitor's OFF / PAUSE preference — never override manually paused/disabled state
    if (!this.isDisabled && !this.isPaused) {
      for (const tw of this.activeTweens) tw.resume();
      for (const tm of this.pendingTimers) tm.resume();
    }
  }

  _createAgents() {
    const fragment = document.createDocumentFragment();
    const { w: hw, h: hh } = this._getHeroBounds();
    let mobileShown = 0;

    this.configs.forEach((cfg, index) => {
      const allowOnMobile = Boolean(cfg.mobile) && mobileShown < this.maxMobileAgents;
      if (allowOnMobile) mobileShown += 1;

      const el = document.createElement('div');
      el.className = 'agent-cursor';
      el.dataset.agentId = cfg.id;
      el.style.setProperty('--agent-color', cfg.color);
      el.innerHTML = `${POINTER_SVG}<span class="agent-cursor__label">${BOT_ICON_SVG}<span>${cfg.name}</span></span>`;

      // Start inside Hero edges (clipped cleanly within #hero overflow: hidden)
      const edge = index % 4;
      const startX = edge === 0 ? 12 : edge === 1 ? hw - 92 : rand(hw * 0.1, hw * 0.84);
      const startY = edge === 2 ? 12 : edge === 3 ? hh - 42 : rand(hh * 0.14, hh * 0.82);

      gsap.set(el, { x: startX, y: startY, opacity: 0, scale: 0.92 });
      fragment.appendChild(el);

      this.agents.set(cfg.id, {
        ...cfg,
        el,
        pointerEl: el.querySelector('.agent-cursor__pointer'),
        x: startX,
        y: startY,
        targetName: null,
        targetEl: null,
        action: 'idle',
        idleDuration: rand(1.1, 2.8),
        visible: false,
        enabledOnViewport: this.isMobile ? allowOnMobile : true,
        allowOnMobile,
        moveTween: null,
        anchorIndex: index,
      });
    });

    this.cursorsLayer.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     HERO-ONLY TARGET DISCOVERY & ACTIVE EFFECTS REGISTRY (CAP <= 3)
     ------------------------------------------------------------------------ */
  refreshTargets() {
    this.targets.clear();
    const nodes = document.querySelectorAll('[data-agent-target]');

    for (const node of nodes) {
      if (!(node instanceof HTMLElement)) continue;
      const key = node.dataset.agentTarget;
      if (!key) continue;
      // Strictly restrict agents to elements inside #hero (plus overlapping floating nav)
      const inHero = this.host.contains(node) || key === 'navigation';
      if (!inHero) continue;
      if (!this.targets.has(key)) this.targets.set(key, []);
      this.targets.get(key).push(node);
    }
  }

  resolveTargetElement(target) {
    if (target instanceof HTMLElement) {
      const key = target.dataset.agentTarget;
      return this.host.contains(target) || key === 'navigation' ? target : null;
    }
    const list = this.targets.get(target);
    if (!list || !list.length) return null;
    return list[0];
  }

  isElementInViewport(el) {
    if (!el || !el.isConnected) return false;
    return this.host.contains(el) || el.dataset.agentTarget === 'navigation';
  }

  /**
   * Returns target rect strictly expressed in Hero-local coordinates.
   */
  getTargetRect(target) {
    const el = this.resolveTargetElement(target);
    if (!el) return null;
    const hr = this.host.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    return {
      el,
      hostRect: hr,
      rect: {
        left: r.left - hr.left,
        top: r.top - hr.top,
        width: r.width,
        height: r.height,
        right: r.right - hr.left,
        bottom: r.bottom - hr.top,
      },
    };
  }

  getVisibleTargetNames(preferred = []) {
    const matches = preferred.filter((name) => (this.targets.get(name) || []).length > 0);
    if (matches.length) return matches;
    return Array.from(this.targets.keys());
  }

  /** Counts currently visible selection/editing effects (`box`, `select`, `highlight`). */
  getActiveSelectionEffectCount() {
    let count = 0;
    for (const eff of this.activeEffects.values()) {
      if (eff.type === 'box' || eff.type === 'select' || eff.type === 'highlight') {
        count += 1;
      }
    }
    return count;
  }

  _canStartSelectionEffect() {
    if (this.isDisabled || this.isPaused || this.isOutOfHero || this.isFastScrolling) return false;
    return this.getActiveSelectionEffectCount() < this.maxActiveEffects;
  }

  _registerEffect(type, el, targetEl, agentId, timeline) {
    const id = `${type}-${++this.effectSeq}`;
    this.activeEffects.set(id, { id, type, el, targetEl, agentId, timeline });
    return id;
  }

  _removeEffect(id, immediate = false) {
    const eff = this.activeEffects.get(id);
    if (!eff) return;
    this.activeEffects.delete(id);

    if (eff.timeline) {
      this._untrackTween(eff.timeline);
      eff.timeline.kill();
    }
    if (eff.el) {
      if (immediate) {
        eff.el.remove();
      } else {
        gsap.to(eff.el, { opacity: 0, duration: 0.16, onComplete: () => eff.el?.remove() });
      }
    }
  }

  _clearOffscreenEffects() {
    for (const [id, eff] of this.activeEffects.entries()) {
      if (eff.targetEl && !this.isElementInViewport(eff.targetEl)) {
        this._removeEffect(id, false);
      }
    }
  }

  _clearAllEffects(immediate = false) {
    for (const id of Array.from(this.activeEffects.keys())) {
      this._removeEffect(id, immediate);
    }
  }

  _getAnchorPoint(targetName, rect, agent) {
    const presets = ANCHOR_POINTS[targetName] || ANCHOR_POINTS.default;
    const pt = presets[agent.anchorIndex % presets.length];
    const jitterX = rand(-7, 7);
    const jitterY = rand(-5, 5);
    const { w: hw, h: hh } = this._getHeroBounds();

    const rawX = rect.left + rect.width * pt.rx + jitterX;
    const rawY = rect.top + rect.height * pt.ry + jitterY;

    return {
      x: Math.max(10, Math.min(hw - 88, rawX)),
      y: Math.max(10, Math.min(hh - 36, rawY)),
    };
  }

  _trackTween(tween) {
    this.activeTweens.add(tween);
    return tween;
  }

  _untrackTween(tween) {
    this.activeTweens.delete(tween);
  }

  _schedule(delay, fn) {
    if (this.isDisabled) return null;
    const call = gsap.delayedCall(delay, () => {
      this.pendingTimers.delete(call);
      if (!this.isDisabled && !this.isPaused) fn();
    });
    this.pendingTimers.add(call);
    return call;
  }

  /* ------------------------------------------------------------------------
     REUSABLE AGENT ACTIONS (Phase 3 + Phase 4 Enhanced)
     ------------------------------------------------------------------------ */

  moveToElement(agentRef, target, options = {}) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || this.isDisabled || !agent.enabledOnViewport) return null;

    const resolved = this.getTargetRect(target);
    if (!resolved) return null;

    const targetName =
      typeof target === 'string' ? target : target.dataset.agentTarget || 'custom';
    const base = this._getAnchorPoint(targetName, resolved.rect, agent);
    const destX = base.x + (options.offset?.x ?? 0);
    const destY = base.y + (options.offset?.y ?? 0);

    const startX = agent.x;
    const startY = agent.y;
    const dx = destX - startX;
    const dy = destY - startY;
    const dist = Math.hypot(dx, dy) || 1;
    const perpScale = Math.min(72, Math.max(20, dist * 0.22)) * (Math.random() > 0.5 ? 1 : -1);
    const ctrlX = (startX + destX) / 2 - (dy / dist) * perpScale;
    const ctrlY = (startY + destY) / 2 + (dx / dist) * perpScale;

    agent.moveTween?.kill();
    agent.targetName = targetName;
    agent.targetEl = resolved.el;
    agent.action = 'move';
    agent.anchorIndex += 1;

    const duration = options.duration ?? rand(agent.speed[0], agent.speed[1]);
    const progress = { t: 0 };

    const tween = gsap.to(progress, {
      t: 1,
      duration,
      ease: options.ease ?? 'power2.inOut',
      onUpdate: () => {
        const u = 1 - progress.t;
        const x = u * u * startX + 2 * u * progress.t * ctrlX + progress.t * progress.t * destX;
        const y = u * u * startY + 2 * u * progress.t * ctrlY + progress.t * progress.t * destY;
        agent.x = x;
        agent.y = y;
        gsap.set(agent.el, { x, y });
      },
      onComplete: () => {
        this._untrackTween(tween);
        options.onComplete?.();
      },
    });

    agent.moveTween = tween;
    return this._trackTween(tween);
  }

  show(agentRef, duration = 0.32) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || this.isDisabled || !agent.enabledOnViewport) return null;

    agent.visible = true;
    const tween = gsap.to(agent.el, {
      opacity: 1,
      scale: 1,
      duration,
      ease: 'power3.out',
      onComplete: () => this._untrackTween(tween),
    });
    return this._trackTween(tween);
  }

  hide(agentRef, duration = 0.36) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || this.isDisabled) return null;

    agent.visible = false;
    const tween = gsap.to(agent.el, {
      opacity: 0,
      scale: 0.9,
      duration,
      ease: 'power2.out',
      onComplete: () => this._untrackTween(tween),
    });
    return this._trackTween(tween);
  }

  /**
   * FEATURE 1: Figma-style bounding box matching actual element bounds.
   * Visible 0.8–1.8s by default, capped by `maxActiveEffects`.
   */
  drawBoundingBox(agentRef, target, options = {}) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || !this.effectsLayer || !agent.enabledOnViewport) return null;
    if (!options.force && !this._canStartSelectionEffect()) return null;

    const resolved = this.getTargetRect(target);
    if (!resolved || !this.isElementInViewport(resolved.el)) return null;

    const targetName =
      typeof target === 'string' ? target : resolved.el.dataset.agentTarget || 'layer';
    const pad = options.pad ?? 6;
    const r = resolved.rect;
    const width = Math.max(24, r.width + pad * 2);
    const height = Math.max(20, r.height + pad * 2);
    const hold = options.hold ?? rand(0.8, 1.8);
    const flipBadge = r.top - pad < 20;

    const box = document.createElement('div');
    box.className = 'agent-box';
    box.style.setProperty('--agent-color', agent.color);
    box.style.width = `${width}px`;
    box.style.height = `${height}px`;
    box.innerHTML = `
      <span class="agent-box__handle agent-box__handle--tl"></span>
      <span class="agent-box__handle agent-box__handle--tr"></span>
      <span class="agent-box__handle agent-box__handle--bl"></span>
      <span class="agent-box__handle agent-box__handle--br"></span>
      <span class="agent-box__badge${flipBadge ? ' is-bottom' : ''}">${options.badge || `${agent.name} · ${targetName}`}</span>
    `;

    const handles = Array.from(box.querySelectorAll('.agent-box__handle'));
    gsap.set(box, { x: r.left - pad, y: r.top - pad, opacity: 0, scale: 0.96 });
    gsap.set(handles, { scale: 0, opacity: 0 });
    this.effectsLayer.appendChild(box);
    agent.action = 'box';

    let effectId = '';
    const tl = gsap.timeline({
      onComplete: () => this._removeEffect(effectId, true),
    });
    effectId = this._registerEffect('box', box, resolved.el, agent.id, tl);

    tl.to(box, { opacity: 0.92, scale: 1, duration: options.duration ?? 0.26, ease: 'power3.out' })
      .to(handles, { scale: 1, opacity: 1, duration: 0.18, stagger: 0.025, ease: 'power3.out' }, 0.06)
      .to(box, { opacity: 0, duration: 0.42, ease: 'power2.out' }, `+=${hold}`);

    return this._trackTween(tl);
  }

  /**
   * FEATURE 2: Multiline text selection sweep using `Range.getClientRects()`.
   * Uses a screen-blended overlay so white text remains crisp and visitor's
   * actual `window.getSelection()` is never modified.
   */
  selectText(agentRef, target, duration = 1.05) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || !this.selectLayer || !agent.enabledOnViewport) return null;
    if (!this._canStartSelectionEffect()) return null;

    const resolved = this.getTargetRect(target);
    if (!resolved || !this.isElementInViewport(resolved.el)) return null;

    const lines = getElementTextLineRects(resolved.el, resolved.hostRect);
    if (!lines.length) return null;

    const group = document.createElement('div');
    group.className = 'agent-select-group';
    group.style.setProperty('--agent-color', agent.color);

    const rectEls = lines.map((line) => {
      const node = document.createElement('span');
      node.className = 'agent-select-rect';
      node.style.width = `${line.width + 4}px`;
      node.style.height = `${line.height + 2}px`;
      gsap.set(node, { x: line.left - 2, y: line.top - 1, scaleX: 0 });
      group.appendChild(node);
      return node;
    });

    // Leading selection caret rides across each line
    const caret = document.createElement('span');
    caret.className = 'agent-select-caret';
    caret.style.height = `${lines[0].height + 2}px`;
    gsap.set(caret, { x: lines[0].left - 1, y: lines[0].top - 1, opacity: 0 });
    group.appendChild(caret);

    this.selectLayer.appendChild(group);
    agent.action = 'select';

    let effectId = '';
    const tl = gsap.timeline({
      onComplete: () => this._removeEffect(effectId, true),
    });
    effectId = this._registerEffect('select', group, resolved.el, agent.id, tl);

    const perLineDur = Math.max(0.24, Math.min(0.48, 0.56 / Math.sqrt(lines.length)));
    let cursorTime = 0;

    lines.forEach((line, idx) => {
      const rectEl = rectEls[idx];
      tl.set(
        caret,
        {
          height: line.height + 2,
          x: line.left - 1,
          y: line.top - 1,
          opacity: 0.95,
        },
        cursorTime
      );
      tl.to(rectEl, { scaleX: 1, duration: perLineDur, ease: 'power1.inOut' }, cursorTime);
      tl.to(
        caret,
        { x: line.left + line.width + 2, duration: perLineDur, ease: 'power1.inOut' },
        cursorTime
      );
      cursorTime += perLineDur * 0.92;
    });

    const hold = Math.max(0.35, Math.min(1.0, duration - cursorTime * 0.4));
    tl.to(caret, { opacity: 0, duration: 0.18 }, cursorTime + 0.08).to(
      group,
      { opacity: 0, duration: 0.4, ease: 'power2.out' },
      `+=${hold}`
    );

    return this._trackTween(tl);
  }

  /**
   * Subtle dashed outline pulse around a target without obscuring text.
   */
  highlightElement(agentRef, target, duration = 1.15) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || !this.effectsLayer || !agent.enabledOnViewport) return null;
    if (!this._canStartSelectionEffect()) return null;

    const resolved = this.getTargetRect(target);
    if (!resolved || !this.isElementInViewport(resolved.el)) return null;

    const r = resolved.rect;
    const pad = 5;
    const outline = document.createElement('div');
    outline.className = 'agent-highlight';
    outline.style.setProperty('--agent-color', agent.color);
    outline.style.width = `${r.width + pad * 2}px`;
    outline.style.height = `${r.height + pad * 2}px`;

    gsap.set(outline, { x: r.left - pad, y: r.top - pad, opacity: 0 });
    this.effectsLayer.appendChild(outline);
    agent.action = 'highlight';

    let effectId = '';
    const tl = gsap.timeline({
      onComplete: () => this._removeEffect(effectId, true),
    });
    effectId = this._registerEffect('highlight', outline, resolved.el, agent.id, tl);

    tl.to(outline, { opacity: 0.85, duration: 0.24, ease: 'power2.out' }).to(
      outline,
      { opacity: 0, duration: 0.42, ease: 'power2.out' },
      `+=${Math.max(0.45, duration - 0.42)}`
    );

    return this._trackTween(tl);
  }

  /**
   * FEATURE 3: Visual-only expanding click ring + inner pulse dot. NEVER clicks DOM.
   */
  simulateClick(agentRef, target) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || !this.effectsLayer || this.isDisabled || this.isFastScrolling || !agent.enabledOnViewport) {
      return null;
    }

    const resolved = target ? this.getTargetRect(target) : null;
    const rx = agent.x;
    const ry = agent.y;

    const wrap = document.createElement('div');
    wrap.style.position = 'absolute';
    wrap.style.inset = '0';
    wrap.style.pointerEvents = 'none';

    const ripple = document.createElement('div');
    ripple.className = 'agent-ripple';
    ripple.style.setProperty('--agent-color', agent.color);
    gsap.set(ripple, { x: rx, y: ry, scale: 0.2, opacity: 0.92 });

    const dot = document.createElement('div');
    dot.className = 'agent-ripple-dot';
    dot.style.setProperty('--agent-color', agent.color);
    gsap.set(dot, { x: rx, y: ry, scale: 0.3, opacity: 0.95 });

    wrap.append(ripple, dot);
    this.effectsLayer.appendChild(wrap);
    agent.action = 'click';

    let effectId = '';
    const tl = gsap.timeline({
      onComplete: () => this._removeEffect(effectId, true),
    });
    effectId = this._registerEffect('click', wrap, resolved?.el || null, agent.id, tl);

    if (agent.pointerEl) {
      tl.to(agent.pointerEl, { scale: 0.78, duration: 0.08, ease: 'power2.out' }, 0).to(
        agent.pointerEl,
        { scale: 1, duration: 0.16, ease: 'power3.out' },
        0.08
      );
    }
    tl.to(ripple, { scale: 2.05, opacity: 0, duration: 0.52, ease: 'power2.out' }, 0).to(
      dot,
      { scale: 1.35, opacity: 0, duration: 0.34, ease: 'power2.out' },
      0
    );

    return this._trackTween(tl);
  }

  /**
   * FEATURE 4: Controlled typing with blinking caret on short technical labels.
   * Only targets `[data-agent-writable="true"]` micro labels; never deletes main content.
   */
  typeText(agentRef, target, options = {}) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || this.isDisabled || this.isPaused || this.isFastScrolling || !agent.enabledOnViewport) {
      return null;
    }

    const resolved = this.getTargetRect(target);
    if (!resolved || !this.isElementInViewport(resolved.el)) return null;

    const el = resolved.el;
    if (el.dataset.agentWritable !== 'true') return null;

    const now = performance.now();
    const lastTyped = this.labelCooldowns.get(el) || 0;
    if (!options.force && now - lastTyped < 9000) return null;

    const currentText = (el.textContent || '').trim();
    const pool = this.techLabels.filter((lbl) => lbl !== currentText);
    const nextText = options.text || (pool.length ? pick(pool) : currentText);
    if (!nextText) return null;

    this.labelCooldowns.set(el, now);
    el.style.setProperty('--typing-color', agent.color);
    el.classList.add('is-agent-typing');
    agent.action = 'type';

    const state = { chars: 0 };
    let effectId = '';
    const tl = gsap.timeline({
      onComplete: () => {
        el.textContent = nextText;
        el.classList.remove('is-agent-typing');
        this._removeEffect(effectId, true);
      },
      onInterrupt: () => {
        el.textContent = nextText;
        el.classList.remove('is-agent-typing');
      },
    });
    effectId = this._registerEffect('type', null, el, agent.id, tl);

    tl.to(state, {
      chars: nextText.length,
      duration: Math.max(0.55, nextText.length * 0.048),
      ease: 'none',
      onUpdate: () => {
        el.textContent = nextText.slice(0, Math.round(state.chars));
      },
    }).to({}, { duration: 0.75 }); // Keep blinking caret briefly after completing text

    return this._trackTween(tl);
  }

  idle(agentRef, duration = 1.6, onDone) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || this.isDisabled) return null;

    agent.action = 'idle';
    agent.idleDuration = duration;
    return this._schedule(duration, () => onDone?.());
  }

  moveAway(agentRef, options = {}) {
    const agent = typeof agentRef === 'string' ? this.agents.get(agentRef) : agentRef;
    if (!agent || this.isDisabled || !agent.enabledOnViewport) return null;

    const { w: hw, h: hh } = this._getHeroBounds();
    const onLeft = Math.random() > 0.5;
    const startX = agent.x;
    const startY = agent.y;
    const destX = onLeft ? rand(14, Math.max(36, hw * 0.1)) : rand(hw * 0.84, hw - 88);
    const destY = rand(hh * 0.14, hh - 46);

    agent.moveTween?.kill();
    agent.action = 'away';

    const progress = { t: 0 };
    const tween = gsap.to(progress, {
      t: 1,
      duration: options.duration ?? rand(1.1, 1.6),
      ease: 'power2.inOut',
      onUpdate: () => {
        const x = startX + (destX - startX) * progress.t;
        const y = startY + (destY - startY) * progress.t;
        agent.x = x;
        agent.y = y;
        gsap.set(agent.el, { x, y });
      },
      onComplete: () => {
        this._untrackTween(tween);
        options.onComplete?.();
      },
    });
    agent.moveTween = tween;
    return this._trackTween(tween);
  }

  /* ------------------------------------------------------------------------
     DISABLED: Projects live outside the Hero section (agents stay Hero-only)
     ------------------------------------------------------------------------ */
  collaborateOnProject() {
    return false;
  }

  /* ------------------------------------------------------------------------
     PHASE 2 OPENING TIMELINE SYNCHRONIZATION
     ------------------------------------------------------------------------ */
  setOpeningPhase(phaseLabel) {
    this.openingPhase = phaseLabel;
    if (this.layer) {
      this.layer.dataset.openingPhase = phaseLabel;
    }

    if (this.isDisabled || this.isPaused) return;

    switch (phaseLabel) {
      case 'boot': {
        this.show('architect', 0.25);
        this.moveToElement('architect', 'backdrop', { duration: 0.6 });
        this.show('designer', 0.25);
        this.moveToElement('designer', 'portrait', { duration: 0.72 });
        break;
      }
      case 'backdrop:in': {
        this.drawBoundingBox('architect', 'backdrop', { hold: 0.8, pad: 4, force: true });
        this.show('frontend', 0.28);
        this.moveToElement('frontend', 'navigation', { duration: 0.65 });
        break;
      }
      case 'portrait:in': {
        this.drawBoundingBox('designer', 'portrait', { hold: 0.85, pad: 2, force: true });
        this.show('writer', 0.28);
        this.moveToElement('writer', 'hero-name', { duration: 0.55 });
        break;
      }
      case 'intro:in': {
        this.selectText('writer', 'greeting', 0.75);
        this.show('engineer', 0.25);
        this.moveToElement('engineer', 'role', { duration: 0.5 });
        break;
      }
      case 'details:in': {
        this.highlightElement('engineer', 'role', 0.85);
        this.show('testing', 0.25);
        this.moveToElement('testing', 'cta', {
          duration: 0.45,
          onComplete: () => this.simulateClick('testing', 'cta'),
        });
        this.show('reviewer', 0.25);
        this.moveToElement('reviewer', 'stats', { duration: 0.6 });
        break;
      }
      case 'chrome:in': {
        // Wait for .site-header__bar drop-in transform to settle before drawing exact bounds
        this._schedule(0.45, () => {
          this.drawBoundingBox('frontend', 'navigation', { hold: 0.9, pad: 5, force: true });
        });
        this._schedule(0.25, () => {
          this.highlightElement('reviewer', 'stats', 0.85);
        });
        break;
      }
      case 'ready': {
        if (this.layer) {
          this.layer.dataset.ready = 'true';
          this.layer.dataset.state = 'ambient';
        }
        this.startAmbient();
        break;
      }
      default:
        break;
    }
  }

  /* ------------------------------------------------------------------------
     SUBTLE AUTONOMOUS AMBIENT LOOP
     ------------------------------------------------------------------------ */
  startAmbient() {
    if (this.ambientStarted || this.isDisabled) return;
    this.ambientStarted = true;

    let i = 0;
    for (const agent of this.agents.values()) {
      if (!agent.enabledOnViewport) continue;
      this._schedule(rand(0.4, 3.6) + (i % 4) * 0.45, () => {
        this._runAgentCycle(agent);
      });
      i += 1;
    }

    if (this.isOutOfHero) {
      for (const tm of this.pendingTimers) tm.pause();
    }
  }

  _scheduleCollabLoop() {
    // No-op: collaboration stays strictly within Hero targets
  }

  _runAgentCycle(agent) {
    if (this.isDisabled || this.isPaused || !agent.enabledOnViewport) return;

    if (this.isFastScrolling) {
      this.idle(agent, 0.8, () => this._runAgentCycle(agent));
      return;
    }

    const activeCount = Array.from(this.agents.values()).filter((a) => a.visible).length;
    const maxConcurrent = this.isMobile ? 3 : 6;
    if (agent.visible && activeCount > maxConcurrent && Math.random() > 0.35) {
      this._releaseTarget(agent);
      this.moveAway(agent, {
        onComplete: () => {
          this.hide(agent, 0.38);
          this.idle(agent, rand(2.5, 5.2), () => this._runAgentCycle(agent));
        },
      });
      return;
    }

    const candidates = this.getVisibleTargetNames(agent.targets).filter(
      (name) => this.claimedTargets.get(name) !== agent.id
    );
    const chosenName =
      candidates.find((name) => !this.claimedTargets.has(name)) || pick(candidates);

    if (!chosenName) {
      this.idle(agent, rand(2.2, 4.0), () => this._runAgentCycle(agent));
      return;
    }

    this._releaseTarget(agent);
    this.claimedTargets.set(chosenName, agent.id);

    if (!agent.visible) {
      this.show(agent, 0.35);
    }

    this.moveToElement(agent, chosenName, {
      onComplete: () => {
        if (this.isDisabled || this.isPaused) return;
        // Reduce decorative selection/overlay frequency on small mobile screens
        const skipEffectOnMobile = this.isMobile && Math.random() < 0.55;
        if (!skipEffectOnMobile) {
          this._performRoleAction(agent, chosenName);
        }
        const idleMin = this.isMobile ? 3.2 : 2.0;
        const idleMax = this.isMobile ? 5.8 : 4.2;
        this.idle(agent, rand(idleMin, idleMax), () => {
          this._releaseTarget(agent);
          if (Math.random() < 0.4) {
            this.moveAway(agent, {
              onComplete: () => this.idle(agent, rand(1.4, 3.0), () => this._runAgentCycle(agent)),
            });
          } else {
            this._runAgentCycle(agent);
          }
        });
      },
    });
  }

  _performRoleAction(agent, targetName) {
    if (targetName === 'tech-label') {
      this.typeText(agent, targetName);
      return;
    }

    if (targetName === 'cta' || targetName === 'contact-link') {
      if (agent.id === 'testing' || Math.random() < 0.4) {
        this.simulateClick(agent, targetName);
        return;
      }
    }

    switch (agent.preferredAction) {
      case 'box':
        this.drawBoundingBox(agent, targetName, { hold: rand(0.8, 1.8) });
        break;
      case 'select':
        this.selectText(agent, targetName, rand(0.9, 1.35));
        break;
      case 'type':
        this.typeText(agent, targetName);
        break;
      case 'click':
        this.simulateClick(agent, targetName);
        break;
      case 'highlight':
      default:
        this.highlightElement(agent, targetName, rand(0.95, 1.55));
        break;
    }
  }

  _releaseTarget(agent) {
    for (const [key, owner] of this.claimedTargets.entries()) {
      if (owner === agent.id) this.claimedTargets.delete(key);
    }
  }

  /* ------------------------------------------------------------------------
     LIFECYCLE, SCROLL AWARENESS, VISIBILITY & RESIZE
     ------------------------------------------------------------------------ */
  pause() {
    this.isPaused = true;
    for (const tw of this.activeTweens) tw.pause();
    for (const tm of this.pendingTimers) tm.pause();
    if (this.layer && !this.isDisabled) this.layer.dataset.state = 'paused';
  }

  resume() {
    if (this.isDisabled) return;
    this.isPaused = false;
    for (const tw of this.activeTweens) tw.resume();
    for (const tm of this.pendingTimers) tm.resume();
    if (this.layer) this.layer.dataset.state = 'ambient';
  }

  disable() {
    this.isDisabled = true;
    this._clearAllEffects(true);
    for (const tw of this.activeTweens) tw.kill();
    for (const tm of this.pendingTimers) tm.kill();
    this.activeTweens.clear();
    this.pendingTimers.clear();
    this.claimedTargets.clear();
    this.layer?.classList.add('is-disabled');
    if (this.layer) this.layer.dataset.state = 'disabled';
  }

  enable() {
    if (this.reducedMotion) return;
    this.isDisabled = false;
    this.isPaused = false;
    this.isFastScrolling = false;
    this.layer?.classList.remove('is-disabled');
    if (this.layer) this.layer.dataset.state = 'ambient';
    this.ambientStarted = false;
    this.refreshTargets();
    this.startAmbient();
  }

  _handleVisibility() {
    if (document.hidden) this.pause();
    else this.resume();
  }

  _handleResize() {
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      this._clearAllEffects(true);
      const nextMobile = window.innerWidth <= this.mobileBreakpoint;
      this.isMobile = nextMobile;
      this.refreshTargets();

      for (const agent of this.agents.values()) {
        agent.enabledOnViewport = nextMobile ? agent.allowOnMobile : true;
        if (!agent.enabledOnViewport && agent.visible) {
          this.hide(agent, 0.2);
          this._releaseTarget(agent);
        }
      }
    }, 180);
  }

  syncScroll() {
    this._handleScroll();
  }

  _handleScroll() {
    const now = performance.now();
    // Deduplicate back-to-back calls when both Lenis and native scroll fire on the same frame
    if (now - this.lastScrollTime < 12) return;

    const y = window.scrollY;
    const dt = Math.max(16, now - this.lastScrollTime);
    const velocity = (Math.abs(y - this.lastScrollY) / dt) * 1000; // px/s

    this.lastScrollY = y;
    this.lastScrollTime = now;

    if (velocity > this.fastScrollThreshold && !this.isFastScrolling) {
      this.isFastScrolling = true;
      if (this.layer) this.layer.dataset.fastScroll = 'true';
      this._clearAllEffects(false);
    }

    // Throttled rAF pruning keeps overlays synced and removes off-screen effects cleanly
    if (!this.scrollRafPending) {
      this.scrollRafPending = true;
      requestAnimationFrame(() => {
        this.scrollRafPending = false;
        this._clearOffscreenEffects();
      });
    }

    clearTimeout(this.scrollSettleTimer);
    this.scrollSettleTimer = setTimeout(() => {
      this.isFastScrolling = false;
      if (this.layer) this.layer.dataset.fastScroll = 'false';
      this._clearAllEffects(false);
      this.refreshTargets();
    }, 180);
  }

  destroy() {
    this.disable();
    this.heroVisibilityST?.kill();
    this.heroVisibilityST = null;
    this.heroObserver?.disconnect();
    this.heroObserver = null;
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('scroll', this._onScroll);
    document.removeEventListener('visibilitychange', this._onVisibility);
    clearTimeout(this.resizeTimer);
    clearTimeout(this.scrollSettleTimer);
    this.collabTimer?.kill();
    this.layer?.replaceChildren();
    this.agents.clear();
  }

  getActivitySnapshot() {
    return Array.from(this.agents.values()).map((agent) => ({
      id: agent.id,
      name: agent.name,
      color: agent.color,
      visible: agent.visible,
      enabledOnViewport: agent.enabledOnViewport,
      action: agent.action,
      activity: this.isDisabled
        ? 'Disabled'
        : this.isPaused
          ? 'Paused'
          : describeAgentActivity(agent),
    }));
  }

  getState() {
    return {
      total: this.configs.length,
      visibleCount: Array.from(this.agents.values()).filter((a) => a.visible).length,
      enabledOnViewport: Array.from(this.agents.values()).filter((a) => a.enabledOnViewport).length,
      activeEffects: this.activeEffects.size,
      activeSelectionEffects: this.getActiveSelectionEffectCount(),
      maxActiveEffects: this.maxActiveEffects,
      isFastScrolling: this.isFastScrolling,
      isDisabled: this.isDisabled,
      isPaused: this.isPaused,
      isOutOfHero: this.isOutOfHero,
      reducedMotion: this.reducedMotion,
      isMobile: this.isMobile,
      openingPhase: this.openingPhase,
      hostId: this.host?.id || null,
      targetKeys: Array.from(this.targets.keys()),
    };
  }
}

/** @type {AgentManager | null} */
let activeManager = null;

/**
 * Initializes the singleton AgentManager bound to `#agent-layer`.
 * @param {Array<object>} agents
 * @param {object} [options]
 */
export function initAgents(agents = [], options = {}) {
  const layer = document.getElementById('agent-layer');

  if (!layer) {
    return {
      layer: null,
      manager: null,
      count: 0,
      setPhase: () => {},
      getState: () => ({ total: 0, isDisabled: true }),
    };
  }

  activeManager?.destroy();
  activeManager = new AgentManager(layer, agents, options);

  return {
    layer,
    manager: activeManager,
    count: agents.length,
    setPhase: (label) => activeManager?.setOpeningPhase(label),
    getState: () => activeManager?.getState(),
  };
}

export function getAgentManager() {
  return activeManager;
}
