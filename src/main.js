/**
 * Application entry point — Atharva Randive Developer Portfolio.
 * Phase 1 (Visual): Cinematic Hero Section with centralized data bindings,
 * safe portrait fallback handling, floating navigation tracking, and Lucide icons.
 */

import './styles/variables.css';
import './styles/global.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/contact.css';
import './styles/agents.css';
import './styles/buttons.css';
import './styles/responsive.css';
import './styles/middle.css';
import './styles/journey.css';
import './styles/achievements-phase23.css';
import './styles/tech-orbit.css';
import './styles/projects-showcase.css';
import './styles/notes.css';

import {
  createIcons,
  ArrowUpRight,
  ArrowUp,
  Globe,
  Bot,
  Pause,
  Play,
  X,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Code2,
  GraduationCap,
  Maximize2,
  Trophy,
  Briefcase,
  Copy,
  Check,
} from 'lucide';
import { portfolioData } from './data/portfolio.js';
import { engineeringArticles, studyNotes } from './data/articles.js';
import { initScroll, getLenis } from './scripts/scroll.js';
import {
  initAnimations,
  initAboutReveals,
  initScrollChoreography,
} from './scripts/animations.js';
import { initAgents } from './scripts/agents.js';
import { initNavigation } from './scripts/navigation.js';
import { initCounters } from './scripts/counters.js';
import { initMagneticButtons } from './scripts/interactions.js';
import { initProjectShowcase } from './scripts/projects.js';
import { initEngineeringNotes, initStudyNotes } from './scripts/articles.js';
import { initTechOrbit } from './scripts/skills.js';
import { initEngineeringJourney } from './scripts/journey.js';
import { initAchievementsShowcase } from './scripts/achievements.js';

/**
 * Hydrates semantic text nodes marked with `data-bind` from portfolioData.
 */
function hydrateDataBindings(data) {
  const bindings = {
    'identity.name': data.identity.name,
    'identity.firstName': data.identity.firstName,
    'identity.lastName': data.identity.lastName,
    'identity.monogram': data.identity.monogram,
    'identity.greeting': data.identity.greeting,
    'identity.role': data.identity.role,
    'identity.heroDescription': data.identity.heroDescription,
    'identity.location': data.identity.location,
    'identity.basedLabel': data.identity.basedLabel,
    'identity.availabilityLabel': data.identity.availabilityLabel,
    'education.degree': data.education.degree,
    'education.college': data.education.college,
    'education.batch': data.education.batch,
    'education.cgpa': `${data.education.cgpa} / ${data.education.cgpaScale}`,
    'meta.phaseLabel': data.meta.phaseLabel,
  };

  for (const [key, value] of Object.entries(bindings)) {
    const elements = document.querySelectorAll(`[data-bind="${key}"]`);
    for (const el of elements) {
      el.textContent = value;
    }
  }
}

/**
 * Renders hero secondary stats column from centralized portfolioData.
 */
function renderHeroStats(stats = []) {
  const container = document.getElementById('hero-stats');
  if (!container || !stats.length) return;

  const fragment = document.createDocumentFragment();

  for (const stat of stats) {
    const item = document.createElement('div');
    item.className = 'hero__stat';

    const value = document.createElement('span');
    value.className = 'hero__stat-value';
    value.textContent = stat.value;

    const label = document.createElement('span');
    label.className = 'hero__stat-label';
    label.textContent = stat.label;

    item.append(value, label);
    fragment.appendChild(item);
  }

  container.replaceChildren(fragment);
}

/**
 * Binds hero portrait source and graceful placeholder state if the asset is missing.
 */
function bindHeroPortrait(identity) {
  const stage = document.getElementById('hero-portrait-stage');
  const img = document.getElementById('hero-portrait-img');
  if (!stage || !img) return;

  img.alt = identity.portraitAlt;
  img.addEventListener(
    'error',
    () => {
      stage.classList.add('is-placeholder');
    },
    { once: true }
  );
  img.addEventListener(
    'load',
    () => {
      stage.classList.remove('is-placeholder');
    },
    { once: true }
  );

  // Handle cached/pre-failed state if load/error already fired before listeners attached
  if (img.complete && img.naturalWidth === 0) {
    stage.classList.add('is-placeholder');
  }
}

/**
 * Renders About bio, Achievements, and Technical Skills from centralized data.
 */
function renderAboutContent(data) {
  // 1. Scroll-scrubbed manifesto (sr-only paragraph + split-word visual layer)
  const srEl = document.getElementById('about-manifesto-sr');
  const visualEl = document.getElementById('about-manifesto-visual');
  if (visualEl && Array.isArray(data.about?.manifestoSegments)) {
    const fullText = data.about.manifestoSegments.map((s) => s.text).join('');
    if (srEl) srEl.textContent = fullText;

    const frag = document.createDocumentFragment();
    for (const seg of data.about.manifestoSegments) {
      const tokens = seg.text.split(/(\s+)/);
      for (const tok of tokens) {
        if (!tok) continue;
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(' '));
        } else {
          const word = document.createElement('span');
          word.className = seg.highlight ? 'manifesto-word is-accent' : 'manifesto-word';
          word.textContent = tok;
          frag.appendChild(word);
        }
      }
    }
    visualEl.replaceChildren(frag);
  }

  // 2. Compact "Currently exploring" sequential list
  const exploringEl = document.getElementById('about-exploring-list');
  if (exploringEl && Array.isArray(data.about?.exploring)) {
    const eFrag = document.createDocumentFragment();
    for (const topic of data.about.exploring) {
      const li = document.createElement('li');
      li.className = 'about-exploring__item';
      const arrow = document.createElement('span');
      arrow.className = 'about-exploring__arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      const label = document.createElement('span');
      label.textContent = topic;
      li.append(arrow, label);
      eFrag.appendChild(li);
    }
    exploringEl.replaceChildren(eFrag);
  }
}

/**
 * Initializes the compact floating Agent Control Bar & expandable activity panel
 * with localStorage persistence, dynamic counts, and keyboard accessibility.
 */
function initAgentControlBar(manager) {
  const dock = document.getElementById('agent-dock');
  const statusBtn = document.getElementById('agent-status-btn');
  const statusText = document.getElementById('agent-status-text');
  const toggleBtn = document.getElementById('agent-toggle-btn');
  const toggleText = document.getElementById('agent-toggle-text');
  const pauseBtn = document.getElementById('agent-pause-btn');
  const pauseText = document.getElementById('agent-pause-text');
  const panel = document.getElementById('agent-activity-panel');
  const panelList = document.getElementById('agent-panel-list');
  const panelClose = document.getElementById('agent-panel-close');

  if (!dock || !manager || !statusBtn || !toggleBtn || !pauseBtn || !panel || !panelList) {
    return;
  }

  const STORAGE_KEY = 'ar_portfolio_agents_prefs';
  let panelTimer = null;

  const loadPrefs = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { enabled: true, paused: false };
    } catch {
      return { enabled: true, paused: false };
    }
  };

  const savePrefs = (prefs) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors (private browsing / quota)
    }
  };

  const setStatusLabel = (full, short) => {
    const f = statusText?.querySelector('.agent-control__label-full');
    const s = statusText?.querySelector('.agent-control__label-short');
    if (f) f.textContent = full;
    if (s) s.textContent = short;
  };

  const setToggleLabel = (full, short) => {
    const f = toggleText?.querySelector('.agent-control__label-full');
    const s = toggleText?.querySelector('.agent-control__label-short');
    if (f) f.textContent = full;
    if (s) s.textContent = short;
  };

  const updatePauseIcon = (isPaused) => {
    const oldIcon = pauseBtn.querySelector('svg, [data-lucide]');
    const nextIcon = document.createElement('i');
    nextIcon.dataset.lucide = isPaused ? 'play' : 'pause';
    nextIcon.setAttribute('width', '11');
    nextIcon.setAttribute('height', '11');
    nextIcon.setAttribute('aria-hidden', 'true');
    if (oldIcon) oldIcon.replaceWith(nextIcon);
    createIcons({ icons: { Pause, Play } });
  };

  const renderPanelList = () => {
    const rows = manager.getActivitySnapshot();
    const frag = document.createDocumentFragment();
    for (const row of rows) {
      const li = document.createElement('li');
      li.className = row.enabledOnViewport ? 'agent-panel__item' : 'agent-panel__item is-standby';
      li.style.setProperty('--agent-color', row.color);

      const swatch = document.createElement('span');
      swatch.className = 'agent-panel__swatch';
      swatch.setAttribute('aria-hidden', 'true');

      const name = document.createElement('span');
      name.className = 'agent-panel__name';
      name.textContent = row.name;

      const activity = document.createElement('span');
      activity.className = 'agent-panel__activity';
      activity.textContent = row.activity;

      li.append(swatch, name, activity);
      frag.appendChild(li);
    }
    panelList.replaceChildren(frag);
  };

  const syncUI = () => {
    const st = manager.getState();
    const activeCount = st.enabledOnViewport;

    dock.classList.toggle('is-off', st.isDisabled);
    dock.classList.toggle('is-paused', !st.isDisabled && st.isPaused);

    if (st.reducedMotion) {
      setStatusLabel('REDUCED MOTION', 'STATIC');
      setToggleLabel('AGENTS OFF', 'OFF');
      toggleBtn.disabled = true;
      toggleBtn.setAttribute('aria-pressed', 'false');
      pauseBtn.disabled = true;
      pauseText.textContent = 'PAUSE';
      return;
    }

    if (st.isDisabled) {
      setStatusLabel('AGENTS OFF', 'OFF');
      setToggleLabel('AGENTS OFF', 'OFF');
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Agents off — turn simulated agents on');
      pauseBtn.disabled = true;
      pauseBtn.setAttribute('aria-pressed', 'false');
      pauseText.textContent = 'PAUSE';
      updatePauseIcon(false);
    } else if (st.isPaused) {
      setStatusLabel(`${activeCount} AGENTS PAUSED`, `${activeCount} PAUSED`);
      setToggleLabel('AGENTS ON', 'ON');
      toggleBtn.setAttribute('aria-pressed', 'true');
      toggleBtn.setAttribute('aria-label', 'Agents on — turn simulated agents off');
      pauseBtn.disabled = false;
      pauseBtn.setAttribute('aria-pressed', 'true');
      pauseBtn.setAttribute('aria-label', 'Resume simulated agents');
      pauseText.textContent = 'RESUME';
      updatePauseIcon(true);
    } else {
      setStatusLabel(`${activeCount} AGENTS LIVE`, `${activeCount} LIVE`);
      setToggleLabel('AGENTS ON', 'ON');
      toggleBtn.setAttribute('aria-pressed', 'true');
      toggleBtn.setAttribute('aria-label', 'Agents on — turn simulated agents off');
      pauseBtn.disabled = false;
      pauseBtn.setAttribute('aria-pressed', 'false');
      pauseBtn.setAttribute('aria-label', 'Pause simulated agents');
      pauseText.textContent = 'PAUSE';
      updatePauseIcon(false);
    }

    if (!panel.hidden) {
      renderPanelList();
    }
  };

  const setPanelOpen = (open) => {
    panel.hidden = !open;
    statusBtn.setAttribute('aria-expanded', String(open));
    clearInterval(panelTimer);
    if (open) {
      renderPanelList();
      panelTimer = setInterval(renderPanelList, 750);
    }
  };

  // Restore saved preference (safe against reduced-motion override)
  const prefs = loadPrefs();
  if (!manager.reducedMotion) {
    if (prefs.enabled === false) {
      manager.disable();
    } else if (prefs.paused === true) {
      manager.pause();
    }
  }

  statusBtn.addEventListener('click', () => {
    setPanelOpen(panel.hidden);
  });

  panelClose?.addEventListener('click', () => {
    setPanelOpen(false);
    statusBtn.focus();
  });

  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setPanelOpen(false);
      statusBtn.focus();
    }
  });

  dock.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setPanelOpen(false);
      statusBtn.focus();
    }
  });

  toggleBtn.addEventListener('click', () => {
    const st = manager.getState();
    if (st.reducedMotion) return;

    if (st.isDisabled) {
      manager.enable();
      savePrefs({ enabled: true, paused: false });
    } else {
      manager.disable();
      savePrefs({ enabled: false, paused: false });
    }
    syncUI();
  });

  pauseBtn.addEventListener('click', () => {
    const st = manager.getState();
    if (st.isDisabled || st.reducedMotion) return;

    if (st.isPaused) {
      manager.resume();
      savePrefs({ enabled: true, paused: false });
    } else {
      manager.pause();
      savePrefs({ enabled: true, paused: true });
    }
    syncUI();
  });

  let resizeSyncTimer = null;
  const onResizeSync = () => {
    clearTimeout(resizeSyncTimer);
    resizeSyncTimer = setTimeout(syncUI, 240);
  };
  window.addEventListener('resize', onResizeSync, { passive: true });

  syncUI();
  return {
    syncUI,
    setPanelOpen,
    destroy: () => {
      clearInterval(panelTimer);
      clearTimeout(resizeSyncTimer);
      window.removeEventListener('resize', onResizeSync);
    },
  };
}

/**
 * Safely copies text to the clipboard with an execCommand fallback.
 */
async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback when Clipboard API permission is denied
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  textarea.remove();
  if (!ok) throw new Error('Copy unavailable');
  return true;
}

/**
 * Builds a reusable copy-to-clipboard button with animated Copied confirmation.
 */
function createCopyButton(value, ariaLabel) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn--secondary btn--compact';
  btn.setAttribute('aria-label', ariaLabel);
  btn.dataset.magnetic = '';

  const content = document.createElement('span');
  content.className = 'btn__content';

  const iconEl = document.createElement('i');
  iconEl.dataset.lucide = 'copy';
  iconEl.setAttribute('width', '11');
  iconEl.setAttribute('height', '11');
  iconEl.setAttribute('aria-hidden', 'true');

  const labelEl = document.createElement('span');
  labelEl.textContent = 'Copy';
  content.append(iconEl, labelEl);
  btn.appendChild(content);

  const swapIcon = (name) => {
    const prev = btn.querySelector('svg, [data-lucide]');
    const next = document.createElement('i');
    next.dataset.lucide = name;
    next.setAttribute('width', '11');
    next.setAttribute('height', '11');
    next.setAttribute('aria-hidden', 'true');
    if (prev) prev.replaceWith(next);
    createIcons({ icons: { Copy, Check } });
  };

  let resetTimer = null;
  btn.addEventListener('click', async () => {
    try {
      await copyToClipboard(value);
      btn.classList.add('is-copied');
      labelEl.textContent = 'Copied';
      swapIcon('check');
      showCopyToast(`Copied ${value}`);

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('is-copied');
        labelEl.textContent = 'Copy';
        swapIcon('copy');
      }, 2200);
    } catch {
      labelEl.textContent = 'Failed';
    }
  });

  return btn;
}

let copyToastTimer = null;
function showCopyToast(message = 'Copied to clipboard') {
  const toast = document.getElementById('copy-toast');
  const textEl = document.getElementById('copy-toast-text');
  if (!toast) return;
  if (textEl) textEl.textContent = message;
  clearTimeout(copyToastTimer);
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  copyToastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    copyToastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 260);
  }, 2200);
}

/**
 * Checks whether a real PDF resume exists at `url` (guards against SPA 200 HTML fallbacks).
 */
async function checkResumeExists(url) {
  if (!url) return false;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return false;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    return contentType.includes('pdf') || contentType.includes('octet-stream');
  } catch {
    return false;
  }
}

/**
 * Renders the Contact directory rows conditionally from centralized portfolioData.
 * Missing URLs/assets are omitted rather than rendering broken links.
 */
function renderContactSection(contact = {}, identity = {}) {
  const list = document.getElementById('contact-list');
  // Wire right-column circular magnetic CTA button safely
  const panel = document.getElementById('contact-circle-btn');

  // Wire right-column solid red panel safely
  if (panel) {
    if (contact.email) {
      panel.setAttribute('href', `mailto:${contact.email}`);
    } else if (contact.linkedin) {
      panel.setAttribute('href', contact.linkedin);
      panel.setAttribute('target', '_blank');
      panel.setAttribute('rel', 'noopener noreferrer');
    } else if (contact.github) {
      panel.setAttribute('href', contact.github);
      panel.setAttribute('target', '_blank');
      panel.setAttribute('rel', 'noopener noreferrer');
    } else {
      panel.removeAttribute('href');
    }
  }

  if (!list) return;

  const frag = document.createDocumentFragment();

  const createRow = (labelText, valueNode, actionNode = null) => {
    const row = document.createElement('div');
    row.className = 'contact-row';

    const label = document.createElement('span');
    label.className = 'contact-row__label';
    label.textContent = labelText;

    const valueWrap = document.createElement('div');
    valueWrap.className = 'contact-row__value';
    valueWrap.appendChild(valueNode);

    row.append(label, valueWrap);
    if (actionNode) {
      row.appendChild(actionNode);
    } else {
      const spacer = document.createElement('span');
      spacer.setAttribute('aria-hidden', 'true');
      row.appendChild(spacer);
    }
    return row;
  };

  // 1. Email + Copy button
  if (contact.email) {
    const emailLink = document.createElement('a');
    emailLink.className = 'btn--text';
    emailLink.href = `mailto:${contact.email}`;
    const txt = document.createElement('span');
    txt.textContent = contact.email;
    const arrow = document.createElement('span');
    arrow.className = 'btn__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const ic = document.createElement('i');
    ic.dataset.lucide = 'arrow-up-right';
    ic.setAttribute('width', '14');
    ic.setAttribute('height', '14');
    arrow.appendChild(ic);
    emailLink.append(txt, arrow);

    frag.appendChild(
      createRow('Email', emailLink, createCopyButton(contact.email, 'Copy email address'))
    );
  }

  // 2. Phone + Copy button
  if (contact.phone) {
    const cleanTel = contact.phone.replace(/[^\d+]/g, '');
    const phoneLink = document.createElement('a');
    phoneLink.className = 'btn--text';
    phoneLink.href = `tel:${cleanTel}`;
    const txt = document.createElement('span');
    txt.textContent = contact.phone;
    const arrow = document.createElement('span');
    arrow.className = 'btn__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const ic = document.createElement('i');
    ic.dataset.lucide = 'arrow-up-right';
    ic.setAttribute('width', '14');
    ic.setAttribute('height', '14');
    arrow.appendChild(ic);
    phoneLink.append(txt, arrow);

    frag.appendChild(
      createRow('Phone', phoneLink, createCopyButton(contact.phone, 'Copy phone number'))
    );
  }

  // 3. GitHub
  if (contact.github) {
    const ghLink = document.createElement('a');
    ghLink.className = 'btn--text';
    ghLink.href = contact.github;
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    const text = document.createElement('span');
    text.textContent = 'github.com/PixelCrafter-ath';
    const arrow = document.createElement('span');
    arrow.className = 'btn__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    icon.dataset.lucide = 'arrow-up-right';
    icon.setAttribute('width', '15');
    icon.setAttribute('height', '15');
    arrow.appendChild(icon);
    ghLink.append(text, arrow);
    frag.appendChild(createRow('GitHub', ghLink));
  }

  // 4. LinkedIn
  if (contact.linkedin) {
    const liLink = document.createElement('a');
    liLink.className = 'btn--text';
    liLink.href = contact.linkedin;
    liLink.target = '_blank';
    liLink.rel = 'noopener noreferrer';
    const text = document.createElement('span');
    text.textContent = 'linkedin.com/in/atharva-randive';
    const arrow = document.createElement('span');
    arrow.className = 'btn__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    icon.dataset.lucide = 'arrow-up-right';
    icon.setAttribute('width', '15');
    icon.setAttribute('height', '15');
    arrow.appendChild(icon);
    liLink.append(text, arrow);
    frag.appendChild(createRow('LinkedIn', liLink));
  }

  // 4b. LeetCode
  if (contact.leetcode) {
    const lcLink = document.createElement('a');
    lcLink.className = 'btn--text';
    lcLink.href = contact.leetcode;
    lcLink.target = '_blank';
    lcLink.rel = 'noopener noreferrer';
    const text = document.createElement('span');
    text.textContent = 'leetcode.com/u/theclick_ar';
    const arrow = document.createElement('span');
    arrow.className = 'btn__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    icon.dataset.lucide = 'arrow-up-right';
    icon.setAttribute('width', '15');
    icon.setAttribute('height', '15');
    arrow.appendChild(icon);
    lcLink.append(text, arrow);
    frag.appendChild(createRow('LeetCode', lcLink));
  }

  // 5. Conditional Resume Download (hidden unless an actual PDF exists in public/resume/)
  let resumeRow = null;
  if (identity.resumeUrl) {
    const resumeLink = document.createElement('a');
    resumeLink.className = 'btn--text';
    resumeLink.href = identity.resumeUrl;
    resumeLink.setAttribute('download', '');
    const text = document.createElement('span');
    text.textContent = 'Download Resume (PDF)';
    const arrow = document.createElement('span');
    arrow.className = 'btn__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    icon.dataset.lucide = 'arrow-up-right';
    icon.setAttribute('width', '15');
    icon.setAttribute('height', '15');
    arrow.appendChild(icon);
    resumeLink.append(text, arrow);

    resumeRow = createRow('Resume', resumeLink);
    resumeRow.hidden = true;
    frag.appendChild(resumeRow);
  }

  // 5. Location
  const loc = document.createElement('span');
  loc.textContent = identity.basedLabel
    ? identity.basedLabel.replace(/^Based in\s+/i, '')
    : 'Kolhapur, India';
  frag.appendChild(createRow('Location', loc));

  list.replaceChildren(frag);

  // Reveal Resume row only after confirming real PDF exists
  if (resumeRow && identity.resumeUrl) {
    checkResumeExists(identity.resumeUrl).then((exists) => {
      if (exists) resumeRow.hidden = false;
    });
  }
}

/**
 * Sets dynamic copyright year and wires the smooth Back-to-Top button.
 */
function initFooter() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = `© ${new Date().getFullYear()}`;
  }

  const topBtn = document.getElementById('back-to-top');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const lenis = getLenis();
      if (lenis && !reduced) {
        lenis.scrollTo(0, { duration: 1.0, force: true });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  }

  // Live Asia/Kolkata local time clock
  const clockEl = document.getElementById('ist-clock');
  let clockTimer = null;
  if (clockEl) {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = `${formatter.format(new Date())} IST`;
    };
    tick();
    clockTimer = setInterval(tick, 1000);
  }

  // Mouse-following crimson spotlight mask across the full-width ATHARVA. wordmark
  const stage = document.getElementById('footer-wordmark-stage');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  let onMove = null;
  let onLeave = null;

  if (stage && !reduced && !isTouch) {
    onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      stage.style.setProperty('--spot-x', `${Math.round(x)}px`);
      stage.style.setProperty('--spot-y', `${Math.round(y)}px`);
      stage.style.setProperty('--spot-opacity', '1');
    };
    onLeave = () => {
      stage.style.setProperty('--spot-opacity', '0');
    };
    stage.addEventListener('pointermove', onMove, { passive: true });
    stage.addEventListener('pointerleave', onLeave);
  }

  return {
    destroy: () => {
      if (clockTimer) clearInterval(clockTimer);
      if (stage && onMove) stage.removeEventListener('pointermove', onMove);
      if (stage && onLeave) stage.removeEventListener('pointerleave', onLeave);
    },
  };
}

function bootstrap() {
  const isMobile = window.innerWidth <= 768;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  const scheduleIdle = (fn, delay = 120) => {
    if ('requestIdleCallback' in window) {
      return window.requestIdleCallback(fn, { timeout: Math.max(delay, 250) });
    }
    return window.setTimeout(fn, delay);
  };

  const ALL_ICONS = {
    ArrowUpRight,
    ArrowUp,
    Globe,
    Bot,
    Pause,
    Play,
    X,
    ChevronUp,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Calendar,
    MapPin,
    Code2,
    GraduationCap,
    Maximize2,
    Trophy,
    Briefcase,
    Copy,
    Check,
  };

  // --- 1. CRITICAL HERO PATH (minimal synchronous work for fast FCP/LCP/TBT) ---
  hydrateDataBindings(portfolioData);
  renderHeroStats(portfolioData.heroStats);
  bindHeroPortrait(portfolioData.identity);
  createIcons({ icons: { ArrowUpRight, Bot, Pause, Play, ChevronUp } });

  let agentController = null;
  let controlBar = null;
  let pendingPhase = null;

  const navController = initNavigation();
  const scrollController = initScroll({
    enabled: true,
    onScroll: () => {
      agentController?.manager?.syncScroll();
      navController.update();
    },
  });

  const motion = initAnimations({
    onPhase: (label) => {
      if (agentController) {
        agentController.setPhase(label);
        if (label === 'ready') controlBar?.syncUI();
      } else {
        pendingPhase = label;
      }
    },
  });

  // Track mounted section controllers for clean teardown
  const cleanups = [];
  let scrollCtx = null;
  let aboutCtx = null;
  let refreshIconsTimer = null;
  let scrollRefreshTimer = null;
  let agentsTimer = null;
  let sectionObserver = null;

  // Move sectionOrder above queueIconsAndScrollRefresh reference
  const sectionOrder = ['about', 'journey', 'achievements', 'skills', 'projects', 'notes', 'contact'];

  const queueIconsAndScrollRefresh = (needsScrollRefresh = true) => {
    clearTimeout(refreshIconsTimer);
    refreshIconsTimer = setTimeout(() => {
      if (document.querySelector('[data-lucide]')) {
        createIcons({ icons: ALL_ICONS });
      }
    }, 16);
    if (needsScrollRefresh && mounted.size === sectionOrder.length) {
      clearTimeout(scrollRefreshTimer);
      scrollRefreshTimer = setTimeout(() => {
        if (!scrollCtx) {
          scrollCtx = initScrollChoreography();
        }
      }, 60);
    }
  };

  const mounted = new Set();
  const mountSection = (id) => {
    if (mounted.has(id)) return;
    mounted.add(id);

    switch (id) {
      case 'about': {
        renderAboutContent(portfolioData);
        initCounters(portfolioData.metrics);
        aboutCtx = initAboutReveals();
        queueIconsAndScrollRefresh(true);
        break;
      }
      case 'journey': {
        const journeyController = initEngineeringJourney(portfolioData.journey);
        cleanups.push(() => journeyController?.destroy());
        queueIconsAndScrollRefresh(true);
        break;
      }
      case 'achievements': {
        const galleryController = initAchievementsShowcase({
          gallery: portfolioData.gallery,
          achievementList: portfolioData.achievementList,
          certifications: portfolioData.certifications,
        });
        cleanups.push(() => galleryController?.destroy());
        queueIconsAndScrollRefresh(true);
        break;
      }
      case 'skills': {
        const skillsController = initTechOrbit(portfolioData.techEcosystem);
        cleanups.push(() => skillsController?.destroy());
        queueIconsAndScrollRefresh(true);
        break;
      }
      case 'projects': {
        const projectsController = initProjectShowcase(portfolioData.projects, { initialVisible: 5 });
        cleanups.push(() => projectsController?.destroy());
        queueIconsAndScrollRefresh(true);
        break;
      }
      case 'notes': {
        const notesController = initEngineeringNotes(engineeringArticles, {
          includeDrafts: false,
          onOpenChange: (isOpen) => {
            if (isOpen) getLenis()?.stop?.();
            else getLenis()?.start?.();
          },
        });
        const studyNotesController = initStudyNotes(studyNotes);
        window.__PORTFOLIO_NOTES__ = notesController;
        cleanups.push(() => {
          notesController?.destroy();
          studyNotesController?.destroy();
        });
        queueIconsAndScrollRefresh(true);
        break;
      }
      case 'contact': {
        renderContactSection(portfolioData.contact, portfolioData.identity);
        const footerController = initFooter();
        cleanups.push(() => footerController?.destroy());
        if (isFinePointer) {
          const magneticController = initMagneticButtons('[data-magnetic]', { maxOffset: 7 });
          const orbitMagnetic = initMagneticButtons('#orbit-cta-wrap', { maxOffset: 18 });
          cleanups.push(() => {
            magneticController?.destroy();
            orbitMagnetic?.destroy();
          });
        }
        queueIconsAndScrollRefresh(true);
        break;
      }
      default:
        break;
    }
  };

  const mountAllNow = () => {
    sectionOrder.forEach(mountSection);
    sectionObserver?.disconnect();
  };

  // --- 2. DEFERRED HERO AI AGENTS (after critical hero paint) ---
  // Keeps all 12 agents on desktop and 4 agents on mobile.
  const bootAgents = () => {
    if (agentController) return;
    agentController = initAgents(portfolioData.agents, {
      techLabels: portfolioData.techLabels,
      maxActiveEffects: 3,
      host: document.getElementById('hero'),
      dock: document.getElementById('agent-dock'),
    });
    controlBar = initAgentControlBar(agentController.manager);
    if (pendingPhase) {
      agentController.setPhase(pendingPhase);
      if (pendingPhase === 'ready') controlBar?.syncUI();
      pendingPhase = null;
    }
    window.__PORTFOLIO_AGENTS__ = agentController.manager;
  };

  if (isMobile) {
    // On mobile, start the 4 hero agents cleanly after the brief entrance settles
    // (or on first touch/scroll) to avoid competing with initial paint/TBT.
    const scheduleMobileAgents = () => {
      window.removeEventListener('scroll', scheduleMobileAgents);
      window.removeEventListener('pointerdown', scheduleMobileAgents);
      clearTimeout(agentsTimer);
      agentsTimer = window.setTimeout(() => {
        scheduleIdle(bootAgents, 200);
      }, 50);
    };
    window.addEventListener('scroll', scheduleMobileAgents, { passive: true, once: true });
    window.addEventListener('pointerdown', scheduleMobileAgents, { passive: true, once: true });
    agentsTimer = window.setTimeout(() => scheduleIdle(bootAgents, 400), 1600);
  } else {
    requestAnimationFrame(() => {
      agentsTimer = window.setTimeout(bootAgents, 60);
    });
  }

  // --- 3. PROGRESSIVE BELOW-THE-FOLD INITIALIZATION ---
  // Immediately flush if arriving directly via hash link (#projects, #contact, etc.)
  if (window.location.hash && window.location.hash !== '#hero') {
    mountAllNow();
  } else {
    if ('IntersectionObserver' in window) {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.id) {
              mountSection(entry.target.id);
              sectionObserver.unobserve(entry.target);
            }
          }
        },
        { rootMargin: '650px 0px' }
      );
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      }
    }

    // On desktop, also flush one section per idle slice for seamless anchor jumps.
    // On mobile, IntersectionObserver mounts each section cleanly before scrolling into view.
    if (!isMobile) {
      let queueIdx = 0;
      const pumpNext = () => {
        if (queueIdx >= sectionOrder.length) return;
        mountSection(sectionOrder[queueIdx++]);
        if (queueIdx < sectionOrder.length) {
          scheduleIdle(pumpNext, 80);
        }
      };
      window.setTimeout(() => scheduleIdle(pumpNext, 80), 180);
    }
  }

  // Ensure nav anchor clicks instantly mount target section before smooth scrolling
  const onNavPointer = (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (a && a.getAttribute('href') !== '#hero') {
      mountAllNow();
    }
  };
  document.addEventListener('click', onNavPointer, { capture: true });

  // Clean up listeners, timers, observers, Lenis, and GSAP contexts on teardown
  window.addEventListener(
    'pagehide',
    () => {
      clearTimeout(refreshIconsTimer);
      clearTimeout(scrollRefreshTimer);
      clearTimeout(agentsTimer);
      sectionObserver?.disconnect();
      document.removeEventListener('click', onNavPointer, { capture: true });
      cleanups.forEach((fn) => fn());
      controlBar?.destroy();
      navController?.destroy();
      scrollController?.destroy();
      agentController?.manager?.destroy();
      motion.ctx?.revert();
      aboutCtx?.revert();
      scrollCtx?.revert();
    },
    { once: true }
  );

  // Expose lightweight read-only hooks
  window.__PORTFOLIO_OPENING__ = {
    labels: motion.labels,
    reduced: motion.reduced,
    getTimeline: () => motion.timeline,
  };
  window.__PORTFOLIO_SCROLL__ = scrollController.lenis;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
