/**
 * Minimal navigation controller.
 * Phase 8: Uses a reliable viewport-line position check (rAF throttled) so
 * active section highlighting works accurately even across tall sections
 * (`#about`, `#projects`) and instant anchor jumps.
 */

/**
 * @returns {{ destroy: () => void, update: () => void }}
 */
export function initNavigation() {
  const links = Array.from(document.querySelectorAll('.site-nav__link[href^="#"]'));
  const sections = links
    .map((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      return targetId ? document.getElementById(targetId) : null;
    })
    .filter((section) => section instanceof HTMLElement);

  if (!links.length || !sections.length) {
    return { destroy: () => {}, update: () => {} };
  }

  let currentId = '';
  let rafPending = false;

  const setActive = (id) => {
    if (!id || id === currentId) return;
    currentId = id;
    for (const link of links) {
      const isActive = link.getAttribute('href') === `#${id}`;
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const computeActive = () => {
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Force last section active when scrolled near bottom of page
    if (docHeight - scrollBottom < 60) {
      const bottomMost = sections
        .slice()
        .sort((a, b) => a.offsetTop - b.offsetTop)[sections.length - 1];
      if (bottomMost?.id) {
        setActive(bottomMost.id);
        return;
      }
    }

    // Reference line sits at 36% down the viewport
    const probeY = window.innerHeight * 0.36;
    let activeSection = sections[0];

    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activeSection = section;
        break;
      }
      if (rect.top <= probeY) {
        activeSection = section;
      }
    }

    if (activeSection?.id) {
      setActive(activeSection.id);
    }
  };

  const onScrollOrResize = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      computeActive();
    });
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  computeActive();

  return {
    update: computeActive,
    destroy: () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    },
  };
}
