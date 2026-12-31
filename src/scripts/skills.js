/**
 * Phase 22 — Interactive Technology Orbit & Quick Scan Controller.
 * - Pure Vanilla JS + CSS transform rotation (zero Three.js / heavy deps)
 * - Exact tree-shaken SVG brand logos from `simple-icons`
 * - Dual orbits: Inner (115px, 35s CW) + Outer (210px, 55s CCW)
 * - Inverse rotation keeps every logo upright throughout full 360° orbit
 * - Pauses smoothly on hover/focus, manual toggle, and when off-viewport
 * - Highlights matching category card and shows verified usage tooltip
 * - Segmented Orbit View / Quick Scan toggle persisted in localStorage
 *   (defaults to Quick Scan on very small devices <= 480px when unset)
 */

import {
  siCplusplus,
  siJavascript,
  siPython,
  siReact,
  siNodedotjs,
  siFlask,
  siHtml5,
  siCss,
  siSqlite,
  siMongodb,
  siPostgresql,
  siGit,
  siGithub,
  siPostman,
  siVercel,
  siOpencv,
  siNumpy,
  siRender,
} from 'simple-icons';

const STORAGE_KEY = 'ar_tech_view_mode';

const BRAND_MAP = {
  cpp: { path: siCplusplus.path, color: '#4da3ff' },
  javascript: { path: siJavascript.path, color: `#${siJavascript.hex}` },
  python: { path: siPython.path, color: '#5fa8e0' },
  react: { path: siReact.path, color: `#${siReact.hex}` },
  nodejs: { path: siNodedotjs.path, color: '#72c75e' },
  flask: { path: siFlask.path, color: '#66d1e6' },
  html5: { path: siHtml5.path, color: `#${siHtml5.hex}` },
  css3: { path: siCss.path, color: '#a782f5' },
  sqlite: { path: siSqlite.path, color: '#6ab6f0' },
  mongodb: { path: siMongodb.path, color: '#5cc45e' },
  postgresql: { path: siPostgresql.path, color: '#6ba0ff' },
  git: { path: siGit.path, color: '#ff6d4d' },
  github: { path: siGithub.path, color: '#f5f5f5' },
  postman: { path: siPostman.path, color: `#${siPostman.hex}` },
  vercel: { path: siVercel.path, color: '#f5f5f5' },
  opencv: { path: siOpencv.path, color: '#9278ff' },
  numpy: { path: siNumpy.path, color: '#5ec0df' },
  render: { path: siRender.path, color: '#46e3b7' },
  // Generic SQL / REST API icons
  sql: {
    stroke: true,
    color: '#38bdf8',
    inner:
      '<ellipse cx="12" cy="5" rx="8" ry="3"></ellipse><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"></path><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"></path>',
  },
  'rest-api': {
    stroke: true,
    color: '#22c55e',
    inner:
      '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
  },
};

function createTechSvg(id) {
  const brand = BRAND_MAP[id];
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  if (!brand) return svg;

  if (brand.stroke) {
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.innerHTML = brand.inner;
  } else {
    svg.setAttribute('fill', 'currentColor');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', brand.path);
    svg.appendChild(p);
  }
  return svg;
}

/**
 * Initializes the Phase 22 Interactive Technology Orbit & Quick Scan showcase.
 */
export function initTechOrbit(ecosystem) {
  const section = document.getElementById('skills');
  const toggleWrap = document.getElementById('tech-view-toggle');
  const tabOrbit = document.getElementById('tab-orbit');
  const tabQuick = document.getElementById('tab-quick');
  const panelOrbit = document.getElementById('panel-orbit');
  const panelQuick = document.getElementById('panel-quick');
  const catsEl = document.getElementById('orbit-categories');
  const innerRing = document.getElementById('orbit-ring-inner');
  const outerRing = document.getElementById('orbit-ring-outer');
  const quickGrid = document.getElementById('quick-scan-grid');
  const pauseBtn = document.getElementById('orbit-pause-btn');
  const pauseLabel = document.getElementById('orbit-pause-label');
  const tooltip = document.getElementById('orbit-tooltip');
  const tipName = document.getElementById('orbit-tooltip-name');
  const tipCat = document.getElementById('orbit-tooltip-cat');
  const tipUsage = document.getElementById('orbit-tooltip-usage');

  if (!section || !ecosystem || !innerRing || !outerRing) {
    return { destroy: () => {} };
  }

  const catCards = new Map();
  const catNames = new Map();
  const cleanups = [];

  // 1. Render 5 horizontal colored-top category cards
  if (catsEl && Array.isArray(ecosystem.categories)) {
    const cFrag = document.createDocumentFragment();
    for (const cat of ecosystem.categories) {
      catNames.set(cat.id, cat.label);

      const card = document.createElement('div');
      card.className = 'ocat-card';
      card.dataset.categoryId = cat.id;
      card.style.setProperty('--cat-accent', cat.accent);

      const label = document.createElement('span');
      label.className = 'ocat-card__label';
      label.textContent = cat.label;

      const icons = document.createElement('div');
      icons.className = 'ocat-card__icons';
      for (const item of cat.items) {
        const svg = createTechSvg(item.id);
        svg.style.setProperty('--icon-color', BRAND_MAP[item.id]?.color || cat.accent);
        icons.appendChild(svg);
      }

      const list = document.createElement('p');
      list.className = 'ocat-card__list';
      list.textContent = cat.summary;

      card.append(label, icons, list);
      cFrag.appendChild(card);
      catCards.set(cat.id, card);
    }
    catsEl.replaceChildren(cFrag);
  }

  // 2. Render Quick Scan categorized grid
  if (quickGrid && Array.isArray(ecosystem.categories)) {
    const qFrag = document.createDocumentFragment();
    for (const cat of ecosystem.categories) {
      const card = document.createElement('div');
      card.className = 'quick-card';
      card.style.setProperty('--cat-accent', cat.accent);

      const label = document.createElement('h3');
      label.className = 'quick-card__label';
      label.textContent = cat.label;

      const items = document.createElement('div');
      items.className = 'quick-card__items';
      for (const tech of cat.items) {
        const chip = document.createElement('span');
        chip.className = 'quick-chip';
        chip.title = tech.usage;
        const svg = createTechSvg(tech.id);
        svg.style.setProperty('--icon-color', BRAND_MAP[tech.id]?.color || cat.accent);
        chip.append(svg, document.createTextNode(tech.name));
        items.appendChild(chip);
      }

      card.append(label, items);
      qFrag.appendChild(card);
    }
    quickGrid.replaceChildren(qFrag);
  }

  // Tooltip + category highlight helpers
  let activeNode = null;
  let activeCatCard = null;

  const clearHighlight = () => {
    if (activeCatCard) {
      activeCatCard.classList.remove('is-highlighted');
      activeCatCard = null;
    }
  };

  const positionTooltip = (anchor) => {
    if (!tooltip || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const tw = tooltip.offsetWidth || 240;
    const th = tooltip.offsetHeight || 68;
    const pad = 12;

    let left = rect.left + rect.width / 2 - tw / 2;
    left = Math.max(pad, Math.min(window.innerWidth - tw - pad, left));

    let top = rect.top - th - 12;
    if (top < pad + 56) top = rect.bottom + 12;

    tooltip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  };

  const showTooltip = (anchor, tech) => {
    if (!tooltip || !tipName || !tipCat || !tipUsage) return;
    activeNode = anchor;
    const color = BRAND_MAP[tech.id]?.color || '#ada08d';
    tipName.textContent = tech.name;
    tipCat.textContent = catNames.get(tech.category) || 'Tech';
    tipUsage.textContent = tech.usage || '';
    tooltip.style.setProperty('--tip-color', color);
    tooltip.hidden = false;
    positionTooltip(anchor);
    requestAnimationFrame(() => tooltip.classList.add('is-visible'));

    clearHighlight();
    const match = catCards.get(tech.category);
    if (match) {
      match.classList.add('is-highlighted');
      activeCatCard = match;
    }
  };

  const hideTooltip = () => {
    activeNode = null;
    if (tooltip) {
      tooltip.classList.remove('is-visible');
      tooltip.hidden = true;
    }
    clearHighlight();
  };

  // 3. Populate circular orbits with exact cos/sin positions (115px & 210px radii)
  const populateOrbit = (ringEl, items, radius, startAngleDeg = -90) => {
    const frag = document.createDocumentFragment();
    const step = 360 / items.length;

    items.forEach((tech, i) => {
      const rad = ((startAngleDeg + i * step) * Math.PI) / 180;
      const x = Math.round(Math.cos(rad) * radius * 10) / 10;
      const y = Math.round(Math.sin(rad) * radius * 10) / 10;

      const anchor = document.createElement('div');
      anchor.className = 'orbit-node-anchor';
      anchor.style.setProperty('--nx', `${x}px`);
      anchor.style.setProperty('--ny', `${y}px`);

      const upright = document.createElement('div');
      upright.className = 'orbit-node-upright';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'orbit-node';
      btn.dataset.techId = tech.id;
      btn.dataset.category = tech.category || '';
      btn.style.setProperty('--node-color', BRAND_MAP[tech.id]?.color || '#f5f5f5');
      btn.setAttribute('aria-label', `${tech.name} — ${tech.usage}`);
      btn.appendChild(createTechSvg(tech.id));

      const onEnter = () => showTooltip(btn, tech);
      const onLeave = () => hideTooltip();
      const onClick = (e) => {
        e.stopPropagation();
        if (activeNode === btn) {
          hideTooltip();
        } else {
          showTooltip(btn, tech);
        }
      };

      btn.addEventListener('pointerenter', onEnter);
      btn.addEventListener('pointerleave', onLeave);
      btn.addEventListener('focus', onEnter);
      btn.addEventListener('blur', onLeave);
      btn.addEventListener('click', onClick);
      cleanups.push(() => {
        btn.removeEventListener('pointerenter', onEnter);
        btn.removeEventListener('pointerleave', onLeave);
        btn.removeEventListener('focus', onEnter);
        btn.removeEventListener('blur', onLeave);
        btn.removeEventListener('click', onClick);
      });

      upright.appendChild(btn);
      anchor.appendChild(upright);
      frag.appendChild(anchor);
    });

    ringEl.replaceChildren(frag);
  };

  populateOrbit(innerRing, ecosystem.innerOrbit || [], 115, -90);
  populateOrbit(outerRing, ecosystem.outerOrbit || [], 210, -75);

  // 4. Segmented Orbit View / Quick Scan toggle + localStorage persistence
  let currentView = 'orbit';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'orbit' || saved === 'quick') {
      currentView = saved;
    } else if (window.innerWidth <= 480) {
      // Very small phones default to Quick Scan when no preference saved
      currentView = 'quick';
    }
  } catch {
    if (window.innerWidth <= 480) currentView = 'quick';
  }

  const applyView = (mode, { persist = true } = {}) => {
    currentView = mode;
    const isQuick = mode === 'quick';
    toggleWrap?.classList.toggle('is-quick', isQuick);
    tabOrbit?.classList.toggle('is-active', !isQuick);
    tabQuick?.classList.toggle('is-active', isQuick);
    tabOrbit?.setAttribute('aria-selected', String(!isQuick));
    tabQuick?.setAttribute('aria-selected', String(isQuick));
    if (panelOrbit) panelOrbit.hidden = isQuick;
    if (panelQuick) panelQuick.hidden = !isQuick;
    hideTooltip();

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, mode);
      } catch {
        // ignore storage restrictions
      }
    }
  };

  applyView(currentView, { persist: false });

  const onTabOrbit = () => applyView('orbit');
  const onTabQuick = () => applyView('quick');
  const onTabKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = currentView === 'orbit' ? 'quick' : 'orbit';
      applyView(next);
      (next === 'orbit' ? tabOrbit : tabQuick)?.focus();
    }
  };

  tabOrbit?.addEventListener('click', onTabOrbit);
  tabQuick?.addEventListener('click', onTabQuick);
  toggleWrap?.addEventListener('keydown', onTabKey);
  cleanups.push(() => {
    tabOrbit?.removeEventListener('click', onTabOrbit);
    tabQuick?.removeEventListener('click', onTabQuick);
    toggleWrap?.removeEventListener('keydown', onTabKey);
  });

  // 5. Accessible Pause / Resume toggle
  let isPaused = false;
  const onPauseToggle = () => {
    isPaused = !isPaused;
    panelOrbit?.classList.toggle('is-paused', isPaused);
    pauseBtn?.setAttribute('aria-pressed', String(isPaused));
    if (pauseLabel) pauseLabel.textContent = isPaused ? 'Resume' : 'Pause';
  };
  pauseBtn?.addEventListener('click', onPauseToggle);
  cleanups.push(() => pauseBtn?.removeEventListener('click', onPauseToggle));

  // 6. Pause orbit automatically when outside the viewport
  let observer = null;
  if ('IntersectionObserver' in window && panelOrbit) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          panelOrbit.classList.toggle('is-offscreen', !entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
  }

  const onScroll = () => {
    if (activeNode) hideTooltip();
  };
  const onDocClick = () => {
    if (activeNode) hideTooltip();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('click', onDocClick);

  return {
    setView: (v) => applyView(v),
    destroy: () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onDocClick);
      for (const fn of cleanups) fn();
      hideTooltip();
    },
  };
}
