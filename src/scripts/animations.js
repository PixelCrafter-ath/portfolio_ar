/**
 * GSAP & ScrollTrigger animation choreography module.
 * Phase 2: Cinematic Hero Opening Sequence (0.0s -> 2.6s) with reusable
 * helpers, overflow-hidden masks, alignment guide overlay, reduced-motion
 * guard, and timeline labels/hooks ready for Phase 3 AI agent synchronization.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** @type {gsap.core.Timeline | null} */
let activeOpeningTimeline = null;

/** @type {Set<{ label: string, fn: (label: string, tl: gsap.core.Timeline | null) => void }>} */
const phaseSubscribers = new Set();

/** Ordered timeline labels for Phase 3 cursor synchronization. */
export const OPENING_LABELS = Object.freeze({
  BOOT: 'boot',
  GUIDES_IN: 'guides:in',
  BACKDROP_IN: 'backdrop:in',
  PORTRAIT_IN: 'portrait:in',
  INTRO_IN: 'intro:in',
  DETAILS_IN: 'details:in',
  CHROME_IN: 'chrome:in',
  GUIDES_OUT: 'guides:out',
  READY: 'ready',
});

/**
 * Subscribes a listener to opening sequence phase labels.
 * Returns an unsubscribe function.
 * @param {string} label - Label name from OPENING_LABELS or '*' for all.
 * @param {(label: string, tl: gsap.core.Timeline | null) => void} fn
 */
export function onOpeningPhase(label, fn) {
  const entry = { label, fn };
  phaseSubscribers.add(entry);
  return () => phaseSubscribers.delete(entry);
}

/**
 * Returns the active opening timeline instance (for inspection or Phase 3 sync).
 * @returns {gsap.core.Timeline | null}
 */
export function getOpeningTimeline() {
  return activeOpeningTimeline;
}

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Splits a display word element into individual overflow-masked character spans.
 * Preserves the original string inside `dataset.rawText` so repeated calls are safe.
 * @param {HTMLElement | null} wordEl
 * @returns {HTMLElement[]}
 */
export function splitWordIntoMaskedLetters(wordEl) {
  if (!wordEl) return [];

  if (wordEl.dataset.split === 'true') {
    return Array.from(wordEl.querySelectorAll('.hero__letter'));
  }

  const text = (wordEl.textContent || '').trim();
  if (!text) return [];

  wordEl.dataset.rawText = text;
  wordEl.dataset.split = 'true';
  wordEl.classList.add('is-split');

  const fragment = document.createDocumentFragment();
  const letters = [];

  for (const char of text) {
    const mask = document.createElement('span');
    mask.className = 'hero__letter-mask';

    const inner = document.createElement('span');
    inner.className = 'hero__letter';
    inner.textContent = char === ' ' ? '\u00A0' : char;

    mask.appendChild(inner);
    fragment.appendChild(mask);
    letters.push(inner);
  }

  wordEl.replaceChildren(fragment);
  return letters;
}

/**
 * Wraps each element's existing child nodes in an overflow-hidden reveal wrapper.
 * Idempotent: safe to call once or again without double-wrapping.
 * @param {Array<Element | null>} elements
 * @returns {HTMLElement[]}
 */
export function wrapLinesForReveal(elements) {
  const inners = [];

  for (const el of elements) {
    if (!(el instanceof HTMLElement)) continue;

    if (el.dataset.revealWrapped === 'true') {
      const existing = el.querySelector('.reveal-inner');
      if (existing instanceof HTMLElement) inners.push(existing);
      continue;
    }

    const mask = document.createElement('span');
    mask.className = 'reveal-mask';

    const inner = document.createElement('span');
    inner.className = 'reveal-inner';

    while (el.firstChild) {
      inner.appendChild(el.firstChild);
    }

    mask.appendChild(inner);
    el.appendChild(mask);
    el.dataset.revealWrapped = 'true';
    inners.push(inner);
  }

  return inners;
}

/**
 * Injects temporary technical alignment guides into the hero section.
 * Removed cleanly at the end of the opening sequence.
 * @param {HTMLElement | null} heroEl
 * @returns {HTMLElement | null}
 */
export function createAlignmentGuides(heroEl) {
  if (!heroEl) return null;

  const existing = heroEl.querySelector('#hero-guides');
  if (existing) existing.remove();

  const guides = document.createElement('div');
  guides.id = 'hero-guides';
  guides.className = 'hero-guides';
  guides.setAttribute('aria-hidden', 'true');

  const vLines = [
    { left: '4.2%', accent: false },
    { left: '34%', accent: false },
    { left: '54%', accent: true },
    { left: '95.8%', accent: false },
  ];

  const hLines = [
    { top: '9.5%' },
    { top: '34%' },
    { top: '88%' },
  ];

  for (const line of vLines) {
    const el = document.createElement('span');
    el.className = line.accent ? 'hero-guides__v hero-guides__v--accent' : 'hero-guides__v';
    el.style.left = line.left;
    guides.appendChild(el);
  }

  for (const line of hLines) {
    const el = document.createElement('span');
    el.className = 'hero-guides__h';
    el.style.top = line.top;
    guides.appendChild(el);
  }

  const crossPoints = [
    { left: '4.2%', top: '9.5%' },
    { left: '54%', top: '9.5%' },
    { left: '95.8%', top: '9.5%' },
    { left: '4.2%', top: '88%' },
    { left: '95.8%', top: '88%' },
  ];

  for (const pt of crossPoints) {
    const cross = document.createElement('span');
    cross.className = 'hero-guides__cross';
    cross.style.left = pt.left;
    cross.style.top = pt.top;
    guides.appendChild(cross);
  }

  const ticks = [
    { left: '4.8%', top: '10.6%', text: 'GRID // 01' },
    { left: '54.6%', top: '10.6%', text: 'AXIS // 54%' },
    { right: '4.8%', top: '89.2%', text: 'FRAME // INIT' },
  ];

  for (const t of ticks) {
    const el = document.createElement('span');
    el.className = 'hero-guides__tick';
    if (t.left) el.style.left = t.left;
    if (t.right) el.style.right = t.right;
    el.style.top = t.top;
    el.textContent = t.text;
    guides.appendChild(el);
  }

  heroEl.appendChild(guides);
  return guides;
}

/**
 * Notifies all subscribers matching a phase label.
 */
function emitPhase(label, onPhase, tl) {
  onPhase?.(label, tl);
  for (const entry of phaseSubscribers) {
    if (entry.label === '*' || entry.label === label) {
      entry.fn(label, tl);
    }
  }
}

/**
 * Builds the 0.0s -> 2.6s cinematic hero assembly GSAP timeline.
 * @param {{
 *   onPhase?: (label: string, tl: gsap.core.Timeline | null) => void,
 *   onComplete?: (tl: gsap.core.Timeline) => void
 * }} [options]
 * @returns {gsap.core.Timeline | null}
 */
export function createHeroOpeningTimeline({ onPhase, onComplete } = {}) {
  const hero = document.getElementById('hero');
  if (!hero) return null;

  const ambient = hero.querySelector('.hero__ambient');
  const backdrop = hero.querySelector('.hero__backdrop');
  const backdropWord = hero.querySelector('.hero__backdrop-word');
  const portraitStage = hero.querySelector('#hero-portrait-stage');
  const portraitImg = hero.querySelector('#hero-portrait-img');
  const intro = hero.querySelector('.hero__intro');
  const greeting = hero.querySelector('.hero__greeting');
  const titleLines = Array.from(hero.querySelectorAll('.hero__title-line'));
  const redDot = hero.querySelector('.hero__dot');
  const roleLines = Array.from(hero.querySelectorAll('.hero__role > span'));
  const description = hero.querySelector('.hero__description');
  const cta = hero.querySelector('.hero__cta');
  const microItems = Array.from(hero.querySelectorAll('.hero__micro-item'));
  const navBar = document.querySelector('.site-header__bar');
  const statsWrap = hero.querySelector('.hero__stats');
  const statItems = Array.from(hero.querySelectorAll('.hero__stat'));

  const isMobile = window.innerWidth <= 768;

  // On mobile: prioritize immediate LCP visibility (zero hidden opacity:0 gates)
  // while keeping a crisp, smooth transform-only entrance (~0.55s).
  if (isMobile) {
    document.documentElement.classList.remove('anim-pending');
    const tlMobile = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        gsap.set(
          [portraitImg, greeting, titleLines, description, cta, navBar, statItems].flat().filter(Boolean),
          { clearProps: 'transform' }
        );
        emitPhase(OPENING_LABELS.READY, onPhase, tlMobile);
        onComplete?.(tlMobile);
      },
    });
    tlMobile.addLabel(OPENING_LABELS.BOOT, 0);
    if (portraitImg) {
      tlMobile.fromTo(portraitImg, { scale: 1.03 }, { scale: 1, duration: 0.52, ease: 'expo.out' }, 0);
    }
    if (titleLines.length) {
      tlMobile.fromTo(titleLines, { y: 12 }, { y: 0, duration: 0.44, stagger: 0.05, ease: 'expo.out' }, 0);
    }
    if (description) {
      tlMobile.fromTo(description, { y: 8 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 0.04);
    }
    if (cta) {
      tlMobile.fromTo(cta, { y: 8 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 0.08);
    }
    if (navBar) {
      tlMobile.fromTo(navBar, { y: -10 }, { y: 0, duration: 0.4, ease: 'power2.out' }, 0);
    }
    tlMobile.addLabel(OPENING_LABELS.READY, 0.55);
    return tlMobile;
  }

  // Desktop: preserve full 0.0s -> 2.6s cinematic assembly timeline unchanged
  // Prepare DOM wrappers for clean clip-mask reveals
  const letters = splitWordIntoMaskedLetters(backdropWord);
  const [greetingInner] = wrapLinesForReveal([greeting]);
  const titleInners = wrapLinesForReveal(titleLines);
  const roleInners = wrapLinesForReveal(roleLines);
  const guides = createAlignmentGuides(hero);
  const guideVs = guides ? Array.from(guides.querySelectorAll('.hero-guides__v')) : [];
  const guideHs = guides ? Array.from(guides.querySelectorAll('.hero-guides__h')) : [];
  const guideMarks = guides
    ? Array.from(guides.querySelectorAll('.hero-guides__cross, .hero-guides__tick'))
    : [];

  // Set deterministic initial animation state BEFORE lifting html.anim-pending
  gsap.set([backdrop, intro, statsWrap].filter(Boolean), { opacity: 1 });
  gsap.set(ambient, { '--ambient-intensity': 0 });
  if (portraitStage) {
    gsap.set(portraitStage, {
      opacity: 1,
      clipPath: 'inset(100% 0% 0% 0%)',
      '--rim-intensity': 0,
    });
  }
  if (portraitImg) {
    gsap.set(portraitImg, { opacity: 0, scale: 1.055 });
  }
  if (letters.length) {
    gsap.set(letters, { yPercent: 115, opacity: 0 });
  }
  if (greetingInner) {
    gsap.set(greetingInner, { yPercent: 112, opacity: 0 });
  }
  if (titleInners.length) {
    gsap.set(titleInners, { yPercent: 110, opacity: 0 });
  }
  if (redDot) {
    gsap.set(redDot, { scale: 0.35, opacity: 0 });
  }
  if (roleInners.length) {
    gsap.set(roleInners, { yPercent: 108, opacity: 0 });
  }
  if (description) {
    gsap.set(description, { y: 14, opacity: 0 });
  }
  if (cta) {
    gsap.set(cta, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.25 });
  }
  if (microItems.length) {
    gsap.set(microItems, { y: 8, opacity: 0 });
  }
  if (navBar) {
    gsap.set(navBar, { y: -18, opacity: 0 });
  }
  if (statItems.length) {
    gsap.set(statItems, { y: 18, opacity: 0 });
  }
  if (guideVs.length) {
    gsap.set(guideVs, { scaleY: 0, opacity: 0 });
  }
  if (guideHs.length) {
    gsap.set(guideHs, { scaleX: 0, opacity: 0 });
  }
  if (guideMarks.length) {
    gsap.set(guideMarks, { opacity: 0 });
  }

  // Lift no-FOUC class now that explicit start states are locked
  document.documentElement.classList.remove('anim-pending');

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      // Remove temporary guides and clear inline transforms that could interfere with hover/layout
      guides?.remove();
      gsap.set([cta, navBar].filter(Boolean), { clearProps: 'clipPath' });
      emitPhase(OPENING_LABELS.READY, onPhase, tl);
      onComplete?.(tl);
    },
  });

  // 0.0–0.4s: Near-black boot + subtle technical alignment guides + prepare agent layer
  tl.addLabel(OPENING_LABELS.BOOT, 0);
  tl.call(() => emitPhase(OPENING_LABELS.BOOT, onPhase, tl), null, 0);

  tl.addLabel(OPENING_LABELS.GUIDES_IN, 0.04);
  if (guideVs.length) {
    tl.to(guideVs, { scaleY: 1, opacity: 1, duration: 0.36, stagger: 0.04, ease: 'power3.out' }, 0.04);
  }
  if (guideHs.length) {
    tl.to(guideHs, { scaleX: 1, opacity: 1, duration: 0.36, stagger: 0.05, ease: 'power3.out' }, 0.06);
  }
  if (guideMarks.length) {
    tl.to(guideMarks, { opacity: 1, duration: 0.28, stagger: 0.03 }, 0.14);
  }
  if (ambient) {
    tl.to(ambient, { '--ambient-intensity': 0.45, duration: 0.45, ease: 'power2.out' }, 0.1);
  }

  // 0.4–1.0s: Staggered clip-mask reveal of massive PORTFOLIO background typography
  tl.addLabel(OPENING_LABELS.BACKDROP_IN, 0.4);
  tl.call(() => emitPhase(OPENING_LABELS.BACKDROP_IN, onPhase, tl), null, 0.4);
  if (letters.length) {
    tl.to(
      letters,
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.46,
        stagger: 0.022,
        ease: 'expo.out',
      },
      0.4
    );
  }

  // 0.8–1.5s: Portrait bottom-to-top clip mask + subtle opacity/scale + red rim lighting
  tl.addLabel(OPENING_LABELS.PORTRAIT_IN, 0.8);
  tl.call(() => emitPhase(OPENING_LABELS.PORTRAIT_IN, onPhase, tl), null, 0.8);
  if (portraitStage) {
    tl.to(
      portraitStage,
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.72,
        ease: 'expo.out',
      },
      0.8
    );
    tl.to(
      portraitStage,
      {
        '--rim-intensity': 1,
        duration: 0.6,
        ease: 'power3.out',
      },
      0.95
    );
  }
  if (portraitImg) {
    tl.to(
      portraitImg,
      {
        opacity: 1,
        scale: 1,
        duration: 0.72,
        ease: 'expo.out',
      },
      0.8
    );
  }
  if (ambient) {
    tl.to(ambient, { '--ambient-intensity': 1, duration: 0.7, ease: 'power3.out' }, 0.85);
  }

  // 1.1–1.9s: Overflow-hidden line reveals for Hello, I'm, ATHARVA, and RANDIVE.
  tl.addLabel(OPENING_LABELS.INTRO_IN, 1.1);
  tl.call(() => emitPhase(OPENING_LABELS.INTRO_IN, onPhase, tl), null, 1.1);
  if (greetingInner) {
    tl.to(greetingInner, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, 1.1);
  }
  if (titleInners[0]) {
    tl.to(titleInners[0], { yPercent: 0, opacity: 1, duration: 0.56, ease: 'expo.out' }, 1.2);
  }
  if (titleInners[1]) {
    tl.to(titleInners[1], { yPercent: 0, opacity: 1, duration: 0.58, ease: 'expo.out' }, 1.32);
  }
  if (redDot) {
    tl.to(redDot, { scale: 1, opacity: 1, duration: 0.34, ease: 'power3.out' }, 1.62);
  }

  // 1.5–2.3s: Role lines, description fade, View Work wipe, micro metadata
  tl.addLabel(OPENING_LABELS.DETAILS_IN, 1.5);
  tl.call(() => emitPhase(OPENING_LABELS.DETAILS_IN, onPhase, tl), null, 1.5);
  if (roleInners.length) {
    tl.to(
      roleInners,
      { yPercent: 0, opacity: 1, duration: 0.46, stagger: 0.08, ease: 'power3.out' },
      1.5
    );
  }
  if (description) {
    tl.to(description, { y: 0, opacity: 1, duration: 0.52, ease: 'power3.out' }, 1.68);
  }
  if (cta) {
    tl.to(
      cta,
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.48, ease: 'expo.out' },
      1.82
    );
  }
  if (microItems.length) {
    tl.to(
      microItems,
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: 'power3.out' },
      1.95
    );
  }

  // 1.8–2.6s: Floating navigation, right-side stats, and temporary alignment guide removal
  tl.addLabel(OPENING_LABELS.CHROME_IN, 1.8);
  tl.call(() => emitPhase(OPENING_LABELS.CHROME_IN, onPhase, tl), null, 1.8);
  if (navBar) {
    tl.to(navBar, { y: 0, opacity: 1, duration: 0.55, ease: 'expo.out' }, 1.8);
  }
  if (statItems.length) {
    tl.to(
      statItems,
      { y: 0, opacity: 1, duration: 0.52, stagger: 0.09, ease: 'power3.out' },
      1.92
    );
  }

  tl.addLabel(OPENING_LABELS.GUIDES_OUT, 2.02);
  if (guides) {
    tl.to(guides, { opacity: 0, duration: 0.56, ease: 'power2.out' }, 2.02);
  }

  tl.addLabel(OPENING_LABELS.READY, 2.6);

  return tl;
}

/**
 * Initializes page motion choreography with reduced-motion safety.
 * @param {{
 *   onPhase?: (label: string, tl: gsap.core.Timeline | null) => void,
 *   onComplete?: (tl: gsap.core.Timeline | null) => void
 * }} [options]
 */
export function initAnimations({ onPhase, onComplete } = {}) {
  if (prefersReducedMotion()) {
    document.documentElement.classList.remove('anim-pending');
    activeOpeningTimeline = null;
    emitPhase(OPENING_LABELS.READY, onPhase, null);
    onComplete?.(null);
    return { ctx: null, timeline: null, reduced: true, labels: OPENING_LABELS };
  }

  const ctx = gsap.context(() => {
    try {
      activeOpeningTimeline = createHeroOpeningTimeline({ onPhase, onComplete });
    } catch {
      // Fail open so hero content is never stuck hidden if anything throws
      document.documentElement.classList.remove('anim-pending');
      activeOpeningTimeline = null;
      emitPhase(OPENING_LABELS.READY, onPhase, null);
      onComplete?.(null);
    }
  });

  return { ctx, timeline: activeOpeningTimeline, reduced: false, labels: OPENING_LABELS };
}

/**
 * Scroll-triggered editorial reveals for the About section.
 * Aligned to subtle middle-section motion: fade-up 20–24px, 0.5–0.65s,
 * stagger 0.08s, power2.out, zero scroll pinning, zero excessive parallax.
 */
export function initAboutReveals() {
  if (prefersReducedMotion()) return null;

  const section = document.getElementById('about');
  if (!section) return null;

  const heading = section.querySelector('.about-editorial__heading');
  const manifesto = section.querySelector('#about-manifesto');
  const words = Array.from(section.querySelectorAll('.manifesto-word'));
  const exploringItems = Array.from(section.querySelectorAll('.about-exploring__item'));
  const photoFrame = section.querySelector('#about-photo');
  const blocks = Array.from(section.querySelectorAll('.about__block'));
  const statBlock = section.querySelector('.about__feature-stat');

  return gsap.context(() => {
    if (heading) {
      gsap.from(heading, {
        y: 22,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#about-editorial',
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
      });
    }

    // Subtle word-by-word color reveal (zero transform, zero pinning)
    if (manifesto && words.length) {
      const targetColors = words.map((w) =>
        w.classList.contains('is-accent') ? '#ada08d' : '#c8c8c8'
      );

      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: manifesto,
          start: 'top 86%',
          end: 'bottom 55%',
          scrub: 0.45,
        },
      });

      words.forEach((word, i) => {
        scrubTl.to(
          word,
          { color: targetColors[i], duration: 1, ease: 'none' },
          i * 0.22
        );
      });
    }

    if (photoFrame) {
      gsap.from(photoFrame, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: photoFrame,
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
      });
    }

    if (exploringItems.length) {
      gsap.from(exploringItems, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#about-exploring',
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    }

    if (statBlock) {
      gsap.from(statBlock, {
        y: 22,
        opacity: 0,
        duration: 0.58,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: statBlock,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    }

    if (blocks.length) {
      gsap.from(blocks, {
        y: 24,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about__right',
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
      });
    }
  }, section);
}

/**
 * Phase 8 scroll choreography:
 *   - Razor-thin top scroll progress indicator
 *   - Differential hero parallax (`PORTFOLIO` backdrop vs portrait layer)
 *   - Horizontal hairline separator expansions (`.section-meta`)
 *   - Masked Contact heading reveal
 */
export function initScrollChoreography() {
  if (prefersReducedMotion()) return null;

  return gsap.context(() => {
    // 1. Subtle 2px top scroll progress bar
    const progressEl = document.getElementById('scroll-progress');
    if (progressEl) {
      gsap.to(progressEl, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });
    }

    // 2. Hero parallax on outer layers (never collides with opening transforms)
    const hero = document.getElementById('hero');
    const backdrop = hero?.querySelector('.hero__backdrop');
    const portraitLayer = hero?.querySelector('.hero__portrait-layer');

    if (hero && backdrop) {
      gsap.to(backdrop, {
        yPercent: -15,
        opacity: 0.42,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });
    }

    if (hero && portraitLayer) {
      gsap.to(portraitLayer, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });
    }

    // 3. Expanding horizontal separator lines + subtle section number/label transitions
    const metaLines = Array.from(document.querySelectorAll('.section-meta'));
    for (const meta of metaLines) {
      gsap.fromTo(
        meta,
        { '--line-scale': 0 },
        {
          '--line-scale': 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: meta,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );

      const metaItems = meta.querySelectorAll(':scope > span');
      if (metaItems.length) {
        gsap.from(metaItems, {
          y: 12,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: meta,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      }
    }

    // 4. Masked reveal on Contact heading & red interactive panel
    const contactLines = Array.from(document.querySelectorAll('.contact__heading-line'));
    if (contactLines.length) {
      const wrappedContact = wrapLinesForReveal(contactLines);
      gsap.from(wrappedContact, {
        yPercent: 108,
        opacity: 0,
        duration: 0.68,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 84%',
          once: true,
        },
      });
    }

    const contactStage = document.getElementById('contact-cta-stage');
    if (contactStage) {
      gsap.from(contactStage, {
        scale: 0.9,
        opacity: 0,
        duration: 0.72,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: contactStage,
          start: 'top 88%',
          once: true,
        },
      });
    }

    // 5. Gentle vertical scroll reveal for the full-width ATHARVA. footer wordmark
    const footerWordmark = document.getElementById('footer-wordmark-stage');
    if (footerWordmark) {
      gsap.from(footerWordmark, {
        y: 44,
        opacity: 0,
        duration: 0.85,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#site-footer',
          start: 'top 90%',
          once: true,
        },
      });
    }
  });
}
