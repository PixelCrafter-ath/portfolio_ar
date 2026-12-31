/**
 * Technical counter & readout module.
 * Phase 6: Animates real numeric statistics via GSAP ScrollTrigger when they
 * enter the viewport, while preserving instant static values for reduced-motion
 * or no-JS environments.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function formatMetric(value, metric) {
  const decimals = metric.decimals ?? 0;
  const fixed = Number(value).toFixed(decimals);
  const padded = metric.pad ? fixed.padStart(metric.pad, '0') : fixed;
  return `${padded}${metric.suffix ?? ''}`;
}

/**
 * Binds and animates `[data-counter]` elements from centralized metrics.
 * @param {Array<{ id: string, value: number, decimals?: number, pad?: number, suffix?: string }>} metrics
 */
export function initCounters(metrics = []) {
  const nodes = Array.from(document.querySelectorAll('[data-counter]'));
  if (!nodes.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (const node of nodes) {
    const id = node.getAttribute('data-counter');
    const metric = metrics.find((item) => item.id === id);
    if (!metric) continue;

    // Ensure accurate final value immediately if reduced motion is active
    if (reduced) {
      node.textContent = formatMetric(metric.value, metric);
      continue;
    }

    const finalText = formatMetric(metric.value, metric);
    const state = { val: 0 };
    let played = false;

    ScrollTrigger.create({
      trigger: node,
      start: 'top 88%',
      onEnter: () => {
        if (played) return;
        played = true;
        gsap.to(state, {
          val: metric.value,
          duration: metric.value <= 10 ? 0.75 : 0.85,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = formatMetric(state.val, metric);
          },
          onComplete: () => {
            node.textContent = finalText;
          },
        });
      },
    });
  }
}
