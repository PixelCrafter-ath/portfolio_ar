/**
 * Phase 21 — Professional Project Showcase Module.
 * - Horizontal 40% / 60% project cards inside `.portfolio-middle`
 * - Authentic colored SVG brand logos from `simple-icons` (tree-shaken)
 * - Real repository photos (`securevault-esp32.webp`), cleaned emblems (`nodiq-x-logo.webp`),
 *   and honest pending-screenshot frames (zero fake screenshots or links)
 * - Expandable inline case study drawer per card (smooth CSS grid-template-rows)
 * - Conditional "View All Projects" toggle (reveals `05 Hackathon Buddy`)
 * - Sequential GSAP ScrollTrigger card reveals (zero AI agent cursors)
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  siPython,
  siFlask,
  siReact,
  siOpencv,
  siNumpy,
  siSqlite,
  siJavascript,
  siNodedotjs,
  siEspressif,
  siRedis,
  siElectron,
  siNextdotjs,
  siTailwindcss,
  siRadixui,
  siZod,
  siGithub,
} from 'simple-icons';

gsap.registerPlugin(ScrollTrigger);

/**
 * Official SVG paths + readable authentic brand colors for dark #161616 pills.
 */
const TECH_BRANDS = {
  Python: { path: siPython.path, color: '#5fa8e0' },
  Flask: { path: siFlask.path, color: '#66d1e6' },
  React: { path: siReact.path, color: `#${siReact.hex}` },
  OpenCV: { path: siOpencv.path, color: '#9278ff' },
  NumPy: { path: siNumpy.path, color: '#5ec0df' },
  SQLite: { path: siSqlite.path, color: '#6ab6f0' },
  JavaScript: { path: siJavascript.path, color: `#${siJavascript.hex}` },
  'Node.js': { path: siNodedotjs.path, color: '#72c75e' },
  ESP32: { path: siEspressif.path, color: `#${siEspressif.hex}` },
  Redis: { path: siRedis.path, color: `#${siRedis.hex}` },
  'Electron.js': { path: siElectron.path, color: `#${siElectron.hex}` },
  'Next.js': { path: siNextdotjs.path, color: '#f5f5f5' },
  'Tailwind CSS': { path: siTailwindcss.path, color: `#${siTailwindcss.hex}` },
  'Radix UI': { path: siRadixui.path, color: '#e5e5e5' },
  Zod: { path: siZod.path, color: `#${siZod.hex}` },
  GitHub: { path: siGithub.path, color: '#f5f5f5' },
};

function createBrandSvg(name) {
  const brand = TECH_BRANDS[name];
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  if (brand) {
    svg.setAttribute('fill', 'currentColor');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', brand.path);
    svg.appendChild(path);
  } else {
    // Crisp fallback outline dot icon for non-brand entries (e.g. RFID, MediaPipe, YOLOv3, shadcn/ui)
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', '12');
    c.setAttribute('cy', '12');
    c.setAttribute('r', '5');
    svg.appendChild(c);
  }
  return svg;
}

function createLucideNode(name, className = '') {
  const i = document.createElement('i');
  i.dataset.lucide = name;
  i.setAttribute('width', '14');
  i.setAttribute('height', '14');
  i.setAttribute('aria-hidden', 'true');
  if (className) i.className = className;
  return i;
}

function buildCardMedia(project, cleanups) {
  const wrap = document.createElement('div');
  wrap.className = 'pcard__media';

  if (project.status) {
    const pill = document.createElement('span');
    const isWip = /wip|concept/i.test(project.status);
    pill.className = isWip ? 'pcard__status is-wip' : 'pcard__status';
    pill.textContent = project.status;
    wrap.appendChild(pill);
  }

  if (project.image) {
    if (project.imageBg) {
      wrap.style.backgroundColor = project.imageBg;
      if (/^#(?:fff|ffffff)$/i.test(project.imageBg.trim())) {
        wrap.classList.add('is-light-bg');
      }
    }
    const img = document.createElement('img');
    img.className = project.imageFit === 'contain' ? 'pcard__img is-contain' : 'pcard__img';
    img.src = project.image;
    img.alt = project.imageAlt || `${project.title} preview`;
    img.width = 1280;
    img.height = 720;
    img.loading = 'lazy';
    img.decoding = 'async';
    wrap.appendChild(img);

    // Optional hover crossfade architecture / tech-stack diagram + click-to-expand viewer
    if (project.hoverImage) {
      wrap.classList.add('has-hover-media');

      const hoverLayer = document.createElement('img');
      hoverLayer.className = 'pcard__img-hover';
      hoverLayer.src = project.hoverImage;
      hoverLayer.alt = project.hoverImageAlt || `${project.title} architecture diagram`;
      hoverLayer.width = 1280;
      hoverLayer.height = 960;
      hoverLayer.loading = 'lazy';
      hoverLayer.decoding = 'async';

      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'pcard__media-hint';
      expandBtn.setAttribute('aria-label', `View full ${project.title} ${project.hoverLabel || 'diagram'}`);
      const hintIcon = createLucideNode('maximize-2');
      hintIcon.setAttribute('width', '12');
      hintIcon.setAttribute('height', '12');
      const hintText = document.createElement('span');
      hintText.className = 'pcard__media-hint-label';
      hintText.textContent = project.hoverLabel || 'Tech Stack';
      expandBtn.append(hintIcon, hintText);

      const onOpenDiagram = () => {
        const lightbox = document.getElementById('gallery-lightbox');
        const lbImg = document.getElementById('lightbox-img');
        const lbTitle = document.getElementById('lightbox-title');
        const lbCaption = document.getElementById('lightbox-caption');
        const lbPrev = document.getElementById('lightbox-prev');
        const lbNext = document.getElementById('lightbox-next');
        const lbClose = document.getElementById('lightbox-close');
        if (!lightbox || !lbImg) return;
        lbImg.src = project.hoverImage;
        lbImg.alt = project.hoverImageAlt || `${project.title} architecture diagram`;
        if (lbTitle) lbTitle.textContent = `${project.title} — ${project.hoverLabel || 'Tech Stack'}`;
        if (lbCaption) lbCaption.textContent = project.subtitle || 'System Architecture Diagram';
        if (lbPrev) lbPrev.hidden = true;
        if (lbNext) lbNext.hidden = true;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lbClose?.focus();
      };

      const onWrapClick = (e) => {
        if (e.target === expandBtn || expandBtn.contains(e.target)) return;
        onOpenDiagram();
      };
      expandBtn.addEventListener('click', onOpenDiagram);
      wrap.addEventListener('click', onWrapClick);
      cleanups.push(() => {
        expandBtn.removeEventListener('click', onOpenDiagram);
        wrap.removeEventListener('click', onWrapClick);
      });

      wrap.append(hoverLayer, expandBtn);
    }

    return wrap;
  }

  const plate = document.createElement('div');
  plate.className = 'pcard-plate';

  const center = document.createElement('div');
  center.className = 'pcard-plate__center';
  if (project.logo) {
    const logo = document.createElement('img');
    logo.className = 'pcard-plate__logo';
    logo.src = project.logo;
    logo.alt = `${project.title} emblem logo`;
    logo.width = 625;
    logo.height = 209;
    logo.loading = 'lazy';
    logo.decoding = 'async';
    center.appendChild(logo);
  } else {
    const ghost = document.createElement('span');
    ghost.className = 'pcard-plate__ghost';
    ghost.textContent = project.title;
    center.appendChild(ghost);
  }

  const foot = document.createElement('div');
  foot.className = 'pcard-plate__foot';
  const left = document.createElement('span');
  left.textContent = project.logo ? 'PROJECT EMBLEM' : 'SCREENSHOT PENDING';
  const right = document.createElement('span');
  right.textContent = project.expectedScreenshot
    ? project.expectedScreenshot.replace(/^public\//, '/')
    : project.category || '';
  foot.append(left, right);

  plate.append(center, foot);
  wrap.appendChild(plate);
  return wrap;
}

function createLockSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '13');
  svg.setAttribute('height', '13');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('x', '3');
  rect.setAttribute('y', '11');
  rect.setAttribute('width', '18');
  rect.setAttribute('height', '11');
  rect.setAttribute('rx', '2');
  rect.setAttribute('ry', '2');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', 'M7 11V7a5 5 0 0 1 10 0v4');
  svg.append(rect, p);
  return svg;
}

function buildCaseStudyPanel(project, triggerId, panelId, cleanups) {
  const cs = project.caseStudy || {};
  const panel = document.createElement('div');
  panel.id = panelId;
  panel.className = 'pcard__case';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', triggerId);
  panel.inert = true;

  const inner = document.createElement('div');
  inner.className = 'pcard__case-inner';

  const body = document.createElement('div');
  body.className = 'pcard__case-body';

  const addText = (label, text, full = false) => {
    if (!text) return;
    const block = document.createElement('div');
    block.className = full ? 'pcase-block pcase-block--full' : 'pcase-block';
    const lbl = document.createElement('span');
    lbl.className = 'pcase-label';
    lbl.textContent = label;
    const p = document.createElement('p');
    p.className = 'pcase-text';
    p.textContent = text;
    block.append(lbl, p);
    body.appendChild(block);
  };

  const addList = (label, items, full = false) => {
    if (!Array.isArray(items) || !items.length) return;
    const block = document.createElement('div');
    block.className = full ? 'pcase-block pcase-block--full' : 'pcase-block';
    const lbl = document.createElement('span');
    lbl.className = 'pcase-label';
    lbl.textContent = label;
    const ul = document.createElement('ul');
    ul.className = 'pcase-list';
    for (const item of items) {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    }
    block.append(lbl, ul);
    body.appendChild(block);
  };

  addText('Overview', cs.overview || project.description, true);
  addText('Industrial Problem Statement', cs.problem);
  addText('My Contributions', cs.contribution);
  addText('Technology Stack', cs.techStackSummary, true);
  addList('High-Level System Architecture', cs.architecture || project.highlights, true);
  addText('Microscope Integration', cs.microscopeIntegration, true);
  addList('Image Processing Workflow', cs.imageWorkflow, true);
  addText('Technical Challenges', cs.challenges);
  addText('Solution Approach', cs.solution);
  addList('Verified Testing Results', cs.results, true);

  // Approved public screenshots (click to enlarge in shared fullscreen viewer)
  if (Array.isArray(cs.screenshots) && cs.screenshots.length > 0) {
    const shotsBlock = document.createElement('div');
    shotsBlock.className = 'pcase-block pcase-block--full';
    const lbl = document.createElement('span');
    lbl.className = 'pcase-label';
    lbl.textContent = 'Approved Project Screenshots';
    const grid = document.createElement('div');
    grid.className = 'pcase-shots';

    for (const shot of cs.screenshots) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pcase-shot';
      btn.setAttribute('aria-label', `Enlarge screenshot: ${shot.caption || shot.alt}`);

      const frame = document.createElement('span');
      frame.className = 'pcase-shot__frame';
      const im = document.createElement('img');
      im.src = shot.src;
      im.alt = shot.alt || shot.caption || project.title;
      im.width = shot.width || 1280;
      im.height = shot.height || 720;
      im.loading = 'lazy';
      im.decoding = 'async';
      if (shot.src.includes('stack')) {
        im.style.objectFit = 'contain';
        frame.style.backgroundColor = '#f7fafc';
        im.style.padding = '6px';
      } else {
        im.style.objectFit = 'contain';
        frame.style.backgroundColor = '#0b0a09';
      }
      frame.appendChild(im);

      const cap = document.createElement('span');
      cap.className = 'pcase-shot__cap';
      cap.textContent = shot.caption || '';
      btn.append(frame, cap);

      const onOpenShot = () => {
        const lightbox = document.getElementById('gallery-lightbox');
        const lbImg = document.getElementById('lightbox-img');
        const lbTitle = document.getElementById('lightbox-title');
        const lbCaption = document.getElementById('lightbox-caption');
        const lbPrev = document.getElementById('lightbox-prev');
        const lbNext = document.getElementById('lightbox-next');
        const lbClose = document.getElementById('lightbox-close');
        if (!lightbox || !lbImg) return;
        lbImg.src = shot.src;
        lbImg.alt = shot.alt || project.title;
        if (lbTitle) lbTitle.textContent = project.title;
        if (lbCaption) lbCaption.textContent = shot.caption || '';
        if (lbPrev) lbPrev.hidden = true;
        if (lbNext) lbNext.hidden = true;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lbClose?.focus();
      };
      btn.addEventListener('click', onOpenShot);
      cleanups.push(() => btn.removeEventListener('click', onOpenShot));
      grid.appendChild(btn);
    }

    shotsBlock.append(lbl, grid);
    body.appendChild(shotsBlock);
  }

  // Private repository note (only rendered when specified)
  if (cs.privateNote) {
    const note = document.createElement('p');
    note.className = 'pcase-note pcase-block--full';
    note.append(createLockSvg(), document.createTextNode(cs.privateNote));
    body.appendChild(note);
  }

  inner.appendChild(body);
  panel.appendChild(inner);
  return panel;
}

/**
 * Renders Phase 21 horizontal project showcase cards + "View All Projects" toggle.
 */
export function initProjectShowcase(projects = [], { initialVisible = 4 } = {}) {
  const listEl = document.getElementById('projects-list');
  const countEl = document.getElementById('projects-count');
  const moreWrap = document.getElementById('projects-more-wrap');
  const moreBtn = document.getElementById('view-all-projects-btn');
  const moreLabel = document.getElementById('view-all-projects-label');
  const section = document.getElementById('projects');

  if (!listEl || !projects.length) {
    return { destroy: () => {} };
  }

  if (countEl) {
    const shown = Math.min(initialVisible, projects.length);
    countEl.textContent = `${String(shown).padStart(2, '0')} OF ${String(projects.length).padStart(2, '0')} // PROJECTS`;
  }

  const cardEls = [];
  const cleanups = [];
  let refreshTimer = null;
  let showingAll = false;

  const frag = document.createDocumentFragment();

  projects.forEach((project, idx) => {
    const card = document.createElement('article');
    card.className = 'pcard';
    card.dataset.projectId = project.id || project.index;
    card.dataset.projectIndex = project.index;
    if (idx >= initialVisible) card.hidden = true;

    const main = document.createElement('div');
    main.className = 'pcard__main';

    // LEFT (40%): 16:9 media frame
    main.appendChild(buildCardMedia(project, cleanups));

    // RIGHT (60%): Content
    const content = document.createElement('div');
    content.className = 'pcard__content';

    const head = document.createElement('div');
    head.className = 'pcard__head';
    const titleGroup = document.createElement('div');
    titleGroup.className = 'pcard__title-group';

    const idxSpan = document.createElement('span');
    idxSpan.className = 'pcard__index';
    idxSpan.textContent = project.index;

    const title = document.createElement('h3');
    title.className = 'pcard__title';
    title.textContent = project.title;

    titleGroup.append(idxSpan, title);
    head.appendChild(titleGroup);

    const desc = document.createElement('p');
    desc.className = 'pcard__desc';
    desc.textContent = project.description;

    // Technology badges with authentic SVG brand colors
    const stackWrap = document.createElement('div');
    stackWrap.className = 'pcard__stack';
    stackWrap.setAttribute('aria-label', 'Technologies used');

    if (Array.isArray(project.stack) && project.stack.length > 0) {
      for (const tech of project.stack) {
        const badge = document.createElement('span');
        badge.className = 'pbadge';
        const brand = TECH_BRANDS[tech];
        badge.style.setProperty('--badge-color', brand?.color || '#b5b5b5');
        badge.append(createBrandSvg(tech), document.createTextNode(tech));
        stackWrap.appendChild(badge);
      }
    } else {
      const conceptBadge = document.createElement('span');
      conceptBadge.className = 'pbadge pbadge--concept';
      conceptBadge.textContent = 'Concept Stage · Proposed Methodology';
      stackWrap.appendChild(conceptBadge);
    }

    // Bottom action row: Left = Live Demo (Globe) | Right = GitHub + Case Study
    const actions = document.createElement('div');
    actions.className = 'pcard__actions';

    const leftActions = document.createElement('div');
    leftActions.className = 'pcard__actions-left';
    if (project.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.className = 'paction';
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.append(
        createLucideNode('globe'),
        document.createTextNode('Live Demo'),
        createLucideNode('arrow-up-right', 'paction__diag')
      );
      leftActions.appendChild(liveLink);
    }

    if (project.caseStudyUrl) {
      const extCaseLink = document.createElement('a');
      extCaseLink.className = 'paction';
      extCaseLink.href = project.caseStudyUrl;
      extCaseLink.target = '_blank';
      extCaseLink.rel = 'noopener noreferrer';
      extCaseLink.append(
        createLucideNode('globe'),
        document.createTextNode(project.caseStudyLabel || 'Read Article'),
        createLucideNode('arrow-up-right', 'paction__diag')
      );
      leftActions.appendChild(extCaseLink);
    }

    const rightActions = document.createElement('div');
    rightActions.className = 'pcard__actions-right';

    if (project.isPrivateRepo) {
      const priv = document.createElement('span');
      priv.className = 'paction paction--private';
      priv.append(createLockSvg(), document.createTextNode('Private Repository'));
      rightActions.appendChild(priv);
    } else if (project.repoUrl) {
      const ghLink = document.createElement('a');
      ghLink.className = 'paction';
      ghLink.href = project.repoUrl;
      ghLink.target = '_blank';
      ghLink.rel = 'noopener noreferrer';
      ghLink.append(
        createBrandSvg('GitHub'),
        document.createTextNode('GitHub'),
        createLucideNode('arrow-up-right', 'paction__diag')
      );
      rightActions.appendChild(ghLink);
    }

    const triggerId = `pcase-trigger-${idx}`;
    const panelId = `pcase-panel-${idx}`;
    const caseBtn = document.createElement('button');
    caseBtn.type = 'button';
    caseBtn.id = triggerId;
    caseBtn.className = 'paction paction--case';
    caseBtn.setAttribute('aria-expanded', 'false');
    caseBtn.setAttribute('aria-controls', panelId);
    caseBtn.append(
      document.createTextNode(project.caseStudyButtonLabel || 'Case Study'),
      createLucideNode('arrow-up-right', 'paction__diag')
    );
    rightActions.appendChild(caseBtn);

    actions.append(leftActions, rightActions);
    content.append(head, desc, stackWrap, actions);
    main.appendChild(content);

    // Inline expandable case study panel
    const casePanel = buildCaseStudyPanel(project, triggerId, panelId, cleanups);

    const onToggleCase = () => {
      const willOpen = !card.classList.contains('is-expanded');
      card.classList.toggle('is-expanded', willOpen);
      caseBtn.setAttribute('aria-expanded', String(willOpen));
      casePanel.inert = !willOpen;
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400);
    };

    caseBtn.addEventListener('click', onToggleCase);
    cleanups.push(() => caseBtn.removeEventListener('click', onToggleCase));

    card.append(main, casePanel);
    frag.appendChild(card);
    cardEls.push(card);
  });

  listEl.replaceChildren(frag);

  // Wire "View All Projects" button when additional projects exist
  const hasExtra = projects.length > initialVisible;
  if (moreWrap && moreBtn && hasExtra) {
    moreWrap.hidden = false;
    if (moreLabel) moreLabel.textContent = `View All Projects (${projects.length})`;

    const onToggleMore = () => {
      showingAll = !showingAll;
      cardEls.forEach((card, i) => {
        if (i >= initialVisible) card.hidden = !showingAll;
      });
      moreBtn.setAttribute('aria-expanded', String(showingAll));
      if (moreLabel) {
        moreLabel.textContent = showingAll
          ? 'Show Fewer Projects'
          : `View All Projects (${projects.length})`;
      }
      if (countEl) {
        const visibleCount = showingAll ? projects.length : initialVisible;
        countEl.textContent = `${String(visibleCount).padStart(2, '0')} OF ${String(projects.length).padStart(2, '0')} // PROJECTS`;
      }
      ScrollTrigger.refresh();
    };

    moreBtn.addEventListener('click', onToggleMore);
    cleanups.push(() => moreBtn.removeEventListener('click', onToggleMore));
  }

  // Sequential scroll reveals (respects reduced motion)
  let gsapCtx = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && section) {
    const visibleCards = cardEls.slice(0, initialVisible);
    gsapCtx = gsap.context(() => {
      gsap.from(visibleCards, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    }, section);
  }

  return {
    destroy: () => {
      clearTimeout(refreshTimer);
      for (const fn of cleanups) fn();
      gsapCtx?.revert();
    },
  };
}
