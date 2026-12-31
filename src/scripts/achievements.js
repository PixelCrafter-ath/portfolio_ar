/**
 * Phase 23 — Achievements & Certifications Module.
 * - Asymmetric responsive photo collage using real verified photographs
 *   (1 large left + 2 stacked right + extras underneath)
 * - Clean fallback text layout when no photos are configured
 * - Shared accessible fullscreen lightbox viewer supporting photos & certificates,
 *   Next/Previous buttons, ArrowLeft/ArrowRight, Escape close, & focus restoration
 * - Achievement list (01–03) with Trophy & LeetCode SVG marks
 * - Compact certification cards (IBM Cloud & HackerRank SQL) with org logos
 *   and conditional View Certificate / Verification links (zero fabricated assets)
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siHackerrank, siLeetcode } from 'simple-icons';

gsap.registerPlugin(ScrollTrigger);

function createIconNode(name, size = 16) {
  const i = document.createElement('i');
  i.dataset.lucide = name;
  i.setAttribute('width', String(size));
  i.setAttribute('height', String(size));
  i.setAttribute('aria-hidden', 'true');
  return i;
}

function createBrandSvg(pathD) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', pathD);
  svg.appendChild(p);
  return svg;
}

function createExpandSvg(size = 13) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of ['M15 3h6v6', 'M9 21H3v-6', 'M21 3l-7 7', 'M3 21l7-7']) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

export function initAchievementsShowcase({
  gallery = [],
  achievementList = [],
  certifications = [],
} = {}) {
  const filtersEl = document.getElementById('ach-filters');
  const collageEl = document.getElementById('ach-collage');
  const listEl = document.getElementById('ach23-list');
  const certGridEl = document.getElementById('cert-grid');
  const viewAllBtn = document.getElementById('view-all-achievements-btn');

  // Shared accessible fullscreen viewer
  const lightbox = document.getElementById('gallery-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbClose = document.getElementById('lightbox-close');

  const cleanups = [];
  let activeItems = gallery;
  let activeIndex = 0;
  let lastTrigger = null;

  const showViewerItem = (index) => {
    if (!activeItems.length) return;
    activeIndex = (index + activeItems.length) % activeItems.length;
    const item = activeItems[activeIndex];
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.alt || item.title;
    }
    if (lbTitle) lbTitle.textContent = item.title || '';
    if (lbCaption) lbCaption.textContent = item.caption || '';
    const multi = activeItems.length > 1;
    if (lbPrev) lbPrev.hidden = !multi;
    if (lbNext) lbNext.hidden = !multi;
  };

  const openViewer = (items, index, trigger) => {
    if (!lightbox || !items.length) return;
    activeItems = items;
    lastTrigger = trigger || document.activeElement;
    showViewerItem(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose?.focus();
  };

  const closeViewer = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus?.();
  };

  // 1. Asymmetric Photo Collage + Bronze Filter Tabs (All / Wins / Events & Workshops)
  let currentFilter = 'all';
  let currentList = gallery;
  let tileCleanups = [];

  const getFilteredGallery = (filter) => {
    if (filter === 'all') return gallery;
    return gallery.filter((item) => item.group === filter);
  };

  const renderCollage = (items, animate = false) => {
    if (!collageEl) return;
    for (const fn of tileCleanups) fn();
    tileCleanups = [];
    currentList = items;

    if (!items.length) {
      collageEl.hidden = true;
      collageEl.replaceChildren();
      return;
    }

    collageEl.hidden = false;
    const makeTile = (item, idx, variant) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ach-photo ach-photo--${variant}`;
      btn.setAttribute('aria-label', `Enlarge photo: ${item.title}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || item.title;
      img.width = variant === 'featured' ? 800 : 640;
      img.height = variant === 'featured' ? 500 : 480;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (item.pos) img.style.objectPosition = item.pos;
      if (item.fit === 'contain') {
        btn.classList.add('ach-photo--contain');
      }

      const overlay = document.createElement('span');
      overlay.className = 'ach-photo__overlay';
      const title = document.createElement('span');
      title.className = 'ach-photo__title';
      title.textContent = item.title;
      const cap = document.createElement('span');
      cap.className = 'ach-photo__caption';
      cap.textContent = item.caption;
      overlay.append(title, cap);

      const expand = document.createElement('span');
      expand.className = 'ach-photo__expand';
      expand.setAttribute('aria-hidden', 'true');
      expand.appendChild(createExpandSvg(13));

      btn.append(img, overlay, expand);
      const onClick = () => openViewer(items, idx, btn);
      btn.addEventListener('click', onClick);
      tileCleanups.push(() => btn.removeEventListener('click', onClick));
      return btn;
    };

    const frag = document.createDocumentFragment();
    const heroGrid = document.createElement('div');
    heroGrid.className = 'ach-collage__hero-grid';
    heroGrid.appendChild(makeTile(items[0], 0, 'featured'));

    if (items.length > 1) {
      const stack = document.createElement('div');
      stack.className = 'ach-collage__stack';
      items.slice(1, 3).forEach((item, offset) => {
        stack.appendChild(makeTile(item, offset + 1, 'small'));
      });
      heroGrid.appendChild(stack);
    }
    frag.appendChild(heroGrid);

    if (items.length > 3) {
      const extras = document.createElement('div');
      extras.className = 'ach-collage__extras';
      items.slice(3).forEach((item, offset) => {
        extras.appendChild(makeTile(item, offset + 3, 'extra'));
      });
      frag.appendChild(extras);
    }

    collageEl.replaceChildren(frag);

    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const tiles = collageEl.querySelectorAll('.ach-photo');
      gsap.fromTo(
        tiles,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.36, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  };

  if (collageEl) {
    renderCollage(gallery, false);
  }

  // Render segmented filter pills: All · Wins · Events & Workshops
  if (filtersEl && gallery.length) {
    const winsCount = getFilteredGallery('wins').length;
    const eventsCount = getFilteredGallery('events').length;
    const defs = [
      { id: 'all', label: 'All', count: gallery.length },
      { id: 'wins', label: 'Wins', count: winsCount },
      { id: 'events', label: 'Events & Workshops', count: eventsCount },
    ].filter((d) => d.count > 0);

    if (defs.length > 1) {
      filtersEl.hidden = false;
      const fFrag = document.createDocumentFragment();
      const btns = [];

      for (const def of defs) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = def.id === 'all' ? 'ach-filter-btn is-active' : 'ach-filter-btn';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', def.id === 'all' ? 'true' : 'false');
        b.dataset.filter = def.id;
        const lbl = document.createElement('span');
        lbl.textContent = def.label;
        const cnt = document.createElement('span');
        cnt.className = 'ach-filter-count';
        cnt.textContent = String(def.count);
        b.append(lbl, cnt);

        const onFilter = () => {
          if (currentFilter === def.id) return;
          currentFilter = def.id;
          for (const other of btns) {
            const active = other === b;
            other.classList.toggle('is-active', active);
            other.setAttribute('aria-selected', String(active));
          }
          renderCollage(getFilteredGallery(def.id), true);
          ScrollTrigger.refresh();
        };
        b.addEventListener('click', onFilter);
        cleanups.push(() => b.removeEventListener('click', onFilter));
        btns.push(b);
        fFrag.appendChild(b);
      }

      filtersEl.replaceChildren(fFrag);
    }
  }

  // Top-right "View all achievements" opens the viewer starting at photo 01 of active filter
  if (viewAllBtn) {
    if (!gallery.length) {
      viewAllBtn.hidden = true;
    } else {
      const onViewAll = () => openViewer(currentList.length ? currentList : gallery, 0, viewAllBtn);
      viewAllBtn.addEventListener('click', onViewAll);
      cleanups.push(() => viewAllBtn.removeEventListener('click', onViewAll));
    }
  }

  // 2. Achievement List (01–03)
  if (listEl && achievementList.length) {
    const lFrag = document.createDocumentFragment();
    for (const item of achievementList) {
      const li = document.createElement('li');
      li.className = 'ach-row';

      const idxEl = document.createElement('span');
      idxEl.className = 'ach-row__index';
      idxEl.textContent = item.index;

      const body = document.createElement('div');
      body.className = 'ach-row__body';

      const title = document.createElement('span');
      title.className = 'ach-row__title';
      if (item.counterId === 'leetcode') {
        const num = document.createElement('span');
        num.dataset.counter = 'leetcode';
        num.textContent = '101+';
        title.append(num, ' LeetCode Problems Solved');
      } else {
        title.textContent = item.title;
      }
      body.appendChild(title);

      if (item.detail) {
        const detail = document.createElement('span');
        detail.className = 'ach-row__detail';
        detail.textContent = item.detail;
        body.appendChild(detail);
      }

      const iconWrap = document.createElement('span');
      iconWrap.className =
        item.icon === 'leetcode' ? 'ach-row__icon ach-row__icon--leetcode' : 'ach-row__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      if (item.icon === 'leetcode') {
        iconWrap.appendChild(createBrandSvg(siLeetcode.path));
      } else if (item.icon === 'briefcase') {
        iconWrap.appendChild(createIconNode('briefcase', 17));
      } else {
        iconWrap.appendChild(createIconNode('trophy', 17));
      }

      if (item.linkUrl) {
        const link = document.createElement('a');
        link.className = 'ach-row__link';
        link.href = item.linkUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', `${item.linkLabel || 'Open link'} for ${item.title}`);
        link.append(iconWrap);
        li.append(idxEl, body, link);
      } else {
        li.append(idxEl, body, iconWrap);
      }
      lFrag.appendChild(li);
    }
    listEl.replaceChildren(lFrag);
  }

  // 3. Compact Certification Cards (IBM Cloud & HackerRank SQL)
  if (certGridEl && certifications.length) {
    const cFrag = document.createDocumentFragment();
    for (const cert of certifications) {
      const card = document.createElement('article');
      card.className = 'cert-card';

      const top = document.createElement('div');
      top.className = 'cert-card__top';

      const logo = document.createElement('span');
      logo.className =
        cert.orgIcon === 'hackerrank'
          ? 'cert-card__logo cert-card__logo--hackerrank'
          : 'cert-card__logo';
      logo.setAttribute('aria-hidden', 'true');

      if (cert.orgIcon === 'hackerrank') {
        logo.appendChild(createBrandSvg(siHackerrank.path));
      } else {
        const ibmMark = document.createElement('span');
        ibmMark.className = 'cert-card__ibm';
        ibmMark.textContent = 'IBM';
        logo.appendChild(ibmMark);
      }

      const info = document.createElement('div');
      info.className = 'cert-card__info';

      const org = document.createElement('span');
      org.className = 'cert-card__org';
      org.textContent = cert.org;

      const title = document.createElement('h4');
      title.className = 'cert-card__title';
      title.textContent = cert.title;

      info.append(org, title);
      if (cert.subtitle) {
        const sub = document.createElement('p');
        sub.className = 'cert-card__sub';
        sub.textContent = cert.subtitle;
        info.appendChild(sub);
      }

      top.append(logo, info);

      const actions = document.createElement('div');
      actions.className = 'cert-card__actions';

      if (cert.certificateImage) {
        const viewBtn = document.createElement('button');
        viewBtn.type = 'button';
        viewBtn.className = 'cert-card__btn';
        viewBtn.append(
          document.createTextNode('View Certificate'),
          createIconNode('arrow-up-right', 14)
        );
        const onCertOpen = () =>
          openViewer(
            [
              {
                src: cert.certificateImage,
                title: cert.title,
                caption: cert.subtitle || cert.org,
                alt: `${cert.title} issued by ${cert.org}`,
              },
            ],
            0,
            viewBtn
          );
        viewBtn.addEventListener('click', onCertOpen);
        cleanups.push(() => viewBtn.removeEventListener('click', onCertOpen));
        actions.appendChild(viewBtn);
      }

      if (cert.verifyUrl) {
        const verifyLink = document.createElement('a');
        verifyLink.className = 'cert-card__btn';
        verifyLink.href = cert.verifyUrl;
        verifyLink.target = '_blank';
        verifyLink.rel = 'noopener noreferrer';
        verifyLink.append(
          document.createTextNode('Verify Credential'),
          createIconNode('arrow-up-right', 14)
        );
        actions.appendChild(verifyLink);
      }

      if (!cert.certificateImage && !cert.verifyUrl) {
        const pending = document.createElement('span');
        pending.className = 'cert-card__pending';
        pending.textContent = 'Certificate file pending';
        actions.appendChild(pending);
      }

      card.append(top, actions);
      cFrag.appendChild(card);
    }
    certGridEl.replaceChildren(cFrag);
  }

  // Lightbox event bindings
  const onPrev = () => showViewerItem(activeIndex - 1);
  const onNext = () => showViewerItem(activeIndex + 1);
  const onBackdrop = (e) => {
    if (e.target === lightbox) closeViewer();
  };
  const onKeyDown = (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'ArrowLeft' && activeItems.length > 1) onPrev();
    if (e.key === 'ArrowRight' && activeItems.length > 1) onNext();
  };

  lbPrev?.addEventListener('click', onPrev);
  lbNext?.addEventListener('click', onNext);
  lbClose?.addEventListener('click', closeViewer);
  lightbox?.addEventListener('click', onBackdrop);
  document.addEventListener('keydown', onKeyDown);

  // Subtle fade-up reveals aligned with middle-section animation guidelines
  let gsapCtx = null;
  const achSection = document.getElementById('achievements');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && achSection) {
    gsapCtx = gsap.context(() => {
      const photos = Array.from(achSection.querySelectorAll('.ach-photo'));
      if (photos.length) {
        gsap.set(photos, { y: 22, opacity: 0 });
        ScrollTrigger.batch(photos, {
          start: 'top 92%',
          once: false,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power2.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            }),
        });
      }

      const rows = Array.from(achSection.querySelectorAll('.ach-row'));
      if (rows.length) {
        gsap.from(rows, {
          y: 20,
          opacity: 0,
          duration: 0.52,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#ach23-list',
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      }

      const certs = Array.from(achSection.querySelectorAll('.cert-card'));
      if (certs.length) {
        gsap.from(certs, {
          y: 20,
          opacity: 0,
          duration: 0.52,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#cert-grid',
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, achSection);
  }

  return {
    destroy: () => {
      lbPrev?.removeEventListener('click', onPrev);
      lbNext?.removeEventListener('click', onNext);
      lbClose?.removeEventListener('click', closeViewer);
      lightbox?.removeEventListener('click', onBackdrop);
      document.removeEventListener('keydown', onKeyDown);
      for (const fn of tileCleanups) fn();
      for (const fn of cleanups) fn();
      gsapCtx?.revert();
      document.body.style.overflow = '';
    },
  };
}
