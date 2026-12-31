/**
 * Handcrafted magnetic button micro-interactions powered by GSAP `quickTo`.
 * - Maximum displacement: 6–8px (default 7px)
 * - Strictly disabled on touch/coarse pointers and `prefers-reduced-motion`
 * - Smooth spring-like return on pointerleave and keyboard blur
 * - Fully keyboard accessible with clean `destroy()` teardown
 */
import { gsap } from 'gsap';

/**
 * Initializes magnetic pull on matching interactive elements.
 * @param {string} [selector]
 * @param {{ maxOffset?: number }} [options]
 * @returns {{ destroy: () => void, count: number }}
 */
export function initMagneticButtons(selector = '[data-magnetic]', { maxOffset = 7 } = {}) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (prefersReduced || isTouch) {
    return { destroy: () => {}, count: 0 };
  }

  const elements = Array.from(document.querySelectorAll(selector));
  if (!elements.length) {
    return { destroy: () => {}, count: 0 };
  }

  const cleanups = [];

  for (const el of elements) {
    if (!(el instanceof HTMLElement)) continue;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.34, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.34, ease: 'power3.out' });

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const dx = Math.max(-1, Math.min(1, relX)) * maxOffset;
      const dy = Math.max(-1, Math.min(1, relY)) * maxOffset;

      xTo(dx);
      yTo(dy);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    el.addEventListener('blur', onLeave);

    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('blur', onLeave);
      gsap.set(el, { x: 0, y: 0 });
    });
  }

  return {
    count: cleanups.length,
    destroy: () => {
      for (const fn of cleanups) fn();
    },
  };
}
