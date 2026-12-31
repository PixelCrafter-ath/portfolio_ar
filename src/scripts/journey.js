/**
 * Phase 20 — Engineering Journey Interactive Vertical Timeline.
 * - Accordion behavior: first card expanded by default, only one open at a time
 * - Smooth CSS grid-template-rows height animation + rotating chevron
 * - Full keyboard navigation (Enter/Space, ArrowDown/ArrowUp/Home/End)
 * - Subtle GSAP ScrollTrigger progress bar along the vertical timeline rail
 * - Zero AI cursors; strictly contained inside .portfolio-middle
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function createIconEl(name, size = 14) {
  const i = document.createElement('i');
  i.dataset.lucide = name;
  i.setAttribute('width', String(size));
  i.setAttribute('height', String(size));
  i.setAttribute('aria-hidden', 'true');
  return i;
}

/**
 * Renders the Engineering Journey timeline rows & wires accessible accordion logic.
 * @param {Array<object>} items
 * @returns {{ destroy: () => void, expandByIndex: (idx: number) => void }}
 */
export function initEngineeringJourney(items = []) {
  const container = document.getElementById('journey-timeline');
  const progressLine = document.getElementById('journey-progress');
  const section = document.getElementById('journey');

  if (!container || !items.length) {
    return { destroy: () => {}, expandByIndex: () => {} };
  }

  const rowEls = [];
  const triggerEls = [];
  const panelEls = [];
  const cleanups = [];

  const fragment = document.createDocumentFragment();

  items.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'journey-row';
    row.dataset.journeyId = item.id || item.index;

    // LEFT: Duration / Date + Location (right-aligned on desktop, above card on mobile)
    const meta = document.createElement('div');
    meta.className = 'journey-meta';

    const dateSpan = document.createElement('span');
    dateSpan.className = 'journey-meta__item journey-meta__date';
    dateSpan.append(createIconEl('calendar', 13), document.createTextNode(item.dateLabel));

    const locSpan = document.createElement('span');
    locSpan.className = 'journey-meta__item';
    locSpan.append(createIconEl('map-pin', 13), document.createTextNode(item.location));

    meta.append(dateSpan, locSpan);

    // CENTER: Milestone dot aligned on vertical rail
    const axis = document.createElement('div');
    axis.className = 'journey-axis';
    axis.setAttribute('aria-hidden', 'true');
    const dot = document.createElement('span');
    dot.className = 'journey-dot';
    axis.appendChild(dot);

    // RIGHT: Expandable card
    const card = document.createElement('article');
    card.className = 'journey-card';

    const triggerId = `journey-trigger-${idx}`;
    const panelId = `journey-panel-${idx}`;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = triggerId;
    trigger.className = 'journey-card__trigger';
    trigger.setAttribute('aria-controls', panelId);
    trigger.setAttribute('aria-expanded', 'false');

    const media = document.createElement('span');
    media.className = 'journey-card__media';
    if (item.logo) {
      const img = document.createElement('img');
      img.src = item.logo;
      img.alt = `${item.organization} logo`;
      img.width = 36;
      img.height = 36;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
    } else {
      media.appendChild(createIconEl(item.icon || 'code-2', 20));
    }

    const head = document.createElement('span');
    head.className = 'journey-card__head';

    const title = document.createElement('span');
    title.className = 'journey-card__title';
    title.textContent = item.title;

    const org = document.createElement('span');
    org.className = 'journey-card__org';
    const strong = document.createElement('strong');
    strong.textContent = item.organization;
    org.appendChild(strong);
    if (item.category) {
      const sep = document.createElement('span');
      sep.className = 'journey-card__sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      org.append(sep, document.createTextNode(item.category));
    }
    head.append(title, org);

    const chevron = document.createElement('span');
    chevron.className = 'journey-card__chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.appendChild(createIconEl('chevron-down', 16));

    trigger.append(media, head, chevron);

    // Collapsible content panel
    const panel = document.createElement('div');
    panel.id = panelId;
    panel.className = 'journey-card__panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', triggerId);

    const panelInner = document.createElement('div');
    panelInner.className = 'journey-card__panel-inner';

    const body = document.createElement('div');
    body.className = 'journey-card__body';

    if (Array.isArray(item.highlights) && item.highlights.length) {
      const ul = document.createElement('ul');
      ul.className = 'journey-card__bullets';
      for (const text of item.highlights) {
        const li = document.createElement('li');
        li.textContent = text;
        ul.appendChild(li);
      }
      body.appendChild(ul);
    }

    if (Array.isArray(item.stack) && item.stack.length) {
      const stackWrap = document.createElement('div');
      stackWrap.className = 'journey-card__stack';
      stackWrap.setAttribute('aria-label', 'Technologies & focus areas');
      for (const badgeText of item.stack) {
        const badge = document.createElement('span');
        badge.className = 'journey-card__badge';
        badge.textContent = badgeText;
        stackWrap.appendChild(badge);
      }
      body.appendChild(stackWrap);
    }

    panelInner.appendChild(body);
    panel.appendChild(panelInner);
    card.append(trigger, panel);

    row.append(meta, axis, card);
    fragment.appendChild(row);

    rowEls.push(row);
    triggerEls.push(trigger);
    panelEls.push(panel);
  });

  // Preserve rail node at start of container, append rows after it
  container.appendChild(fragment);

  let activeIndex = items.findIndex((it) => it.defaultOpen);
  if (activeIndex < 0) activeIndex = 0;
  let refreshTimer = null;

  const setExpanded = (targetIdx, { allowCollapse = true } = {}) => {
    const nextIdx = allowCollapse && targetIdx === activeIndex ? -1 : targetIdx;
    activeIndex = nextIdx;

    rowEls.forEach((row, i) => {
      const isOpen = i === activeIndex;
      row.classList.toggle('is-expanded', isOpen);
      triggerEls[i].setAttribute('aria-expanded', String(isOpen));
      panelEls[i].inert = !isOpen;
    });

    // Refresh ScrollTrigger positions smoothly after height animation finishes
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400);
  };

  // Initial state: first card expanded, remaining collapsed
  setExpanded(activeIndex, { allowCollapse: false });

  triggerEls.forEach((trigger, i) => {
    const onClick = () => setExpanded(i);
    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        triggerEls[(i + 1) % triggerEls.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        triggerEls[(i - 1 + triggerEls.length) % triggerEls.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        triggerEls[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        triggerEls[triggerEls.length - 1].focus();
      }
    };

    trigger.addEventListener('click', onClick);
    trigger.addEventListener('keydown', onKeyDown);
    cleanups.push(() => {
      trigger.removeEventListener('click', onClick);
      trigger.removeEventListener('keydown', onKeyDown);
    });
  });

  // Subtle ScrollTrigger timeline progress animation (respects reduced motion)
  let gsapCtx = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && section) {
    gsapCtx = gsap.context(() => {
      if (progressLine) {
        gsap.to(progressLine, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        });
      }

      gsap.from(rowEls, {
        y: 24,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
      });
    }, section);
  }

  return {
    expandByIndex: (idx) => setExpanded(idx, { allowCollapse: false }),
    destroy: () => {
      clearTimeout(refreshTimer);
      for (const fn of cleanups) fn();
      gsapCtx?.revert();
    },
  };
}
