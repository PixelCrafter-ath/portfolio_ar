/**
 * Smooth scroll module — Lenis + GSAP ScrollTrigger shared ticker loop.
 * Phase 8:
 *   - Enables smooth wheel scrolling on capable desktop pointers only
 *   - Preserves native scrolling on touch/mobile & reduced-motion devices
 *   - Routes in-page `#anchor` navigation smoothly via Lenis or native API
 *   - Refreshes ScrollTrigger once fonts and images finish loading
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** @type {Lenis | null} */
let lenisInstance = null;
/** @type {((time: number) => void) | null} */
let tickerCallback = null;
/** @type {((event: MouseEvent) => void) | null} */
let anchorClickHandler = null;

function shouldUseLenis() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Preserve native inertial scrolling on touch devices / narrow viewports
  if (window.matchMedia('(pointer: coarse)').matches) return false;
  if (window.innerWidth <= 768) return false;
  return true;
}

/**
 * Intercepts internal `#section` links for smooth anchor scrolling without hijacking
 * normal external links or modified clicks (Ctrl/Cmd/Shift).
 */
function bindAnchorLinks() {
  if (anchorClickHandler) {
    document.removeEventListener('click', anchorClickHandler);
  }

  anchorClickHandler = (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!(target instanceof HTMLAnchorElement)) return;

    const hash = target.getAttribute('href');
    if (!hash || hash === '#') return;

    const destination = document.getElementById(hash.slice(1));
    if (!destination) return;

    event.preventDefault();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenisInstance && !prefersReduced) {
      lenisInstance.scrollTo(destination, {
        offset: hash === '#hero' ? 0 : -12,
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      destination.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }

    if (history.replaceState) {
      history.replaceState(null, '', hash);
    }
  };

  document.addEventListener('click', anchorClickHandler);
}

/**
 * Refreshes ScrollTrigger measurements once fonts and images finish loading.
 */
function scheduleScrollTriggerRefresh() {
  const imagePromises = Array.from(document.images).map((img) =>
    img.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })
  );

  Promise.all([document.fonts?.ready ?? Promise.resolve(), ...imagePromises]).then(() => {
    ScrollTrigger.refresh();
  });

  window.addEventListener(
    'load',
    () => {
      ScrollTrigger.refresh();
    },
    { once: true }
  );
}

/**
 * Initializes Lenis synced to GSAP's shared ticker and binds anchor navigation.
 * @param {{ enabled?: boolean, onScroll?: (e: any) => void }} [options]
 * @returns {{ lenis: Lenis | null, destroy: () => void }}
 */
export function initScroll({ enabled = true, onScroll } = {}) {
  bindAnchorLinks();
  scheduleScrollTriggerRefresh();

  if (!enabled || !shouldUseLenis()) {
    return { lenis: null, destroy: () => {} };
  }

  lenisInstance = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  lenisInstance.on('scroll', (e) => {
    ScrollTrigger.update();
    onScroll?.(e);
  });

  // Single shared rAF loop via GSAP ticker (prevents dual-rAF jitter)
  tickerCallback = (time) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis: lenisInstance,
    destroy: () => {
      if (anchorClickHandler) {
        document.removeEventListener('click', anchorClickHandler);
        anchorClickHandler = null;
      }
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
      lenisInstance?.destroy();
      lenisInstance = null;
    },
  };
}

export function getLenis() {
  return lenisInstance;
}
