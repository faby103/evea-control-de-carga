/* EVEA Premium Motion Layer — v12.4.0.0
   Progressive enhancement only; does not bind to application controls. */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  const revealTargets = [
    '.sector-header', '.tile', '.calculator-box', '.sub-section',
    '.evea-featured-sponsor-banner', '.evea-sponsor-3d-showcase',
    '.evea-bento-cell', '.faq-item', '.card-grid > *'
  ];
  const nodes = [...new Set(revealTargets.flatMap(selector => [...document.querySelectorAll(selector)]))]
    .filter(el => !el.closest('.tools-sheet') && !el.classList.contains('is-hidden'));

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    nodes.forEach((el, index) => {
      el.classList.add('evea-premium-reveal');
      el.style.setProperty('--evea-reveal-delay', `${Math.min(index % 4, 3) * 55}ms`);
      observer.observe(el);
    });
  }

  if (!reduceMotion && !coarsePointer) {
    const tiltTargets = document.querySelectorAll(
      '.evea-bento-cell, .evea-sponsor-3d-showcase, .evea-featured-sponsor-banner'
    );
    tiltTargets.forEach(el => {
      el.classList.add('evea-premium-tilt', 'evea-premium-glow');
      el.addEventListener('pointermove', event => {
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 2.2;
        const ry = (px - 0.5) * 2.8;
        el.style.setProperty('--tilt-x', `${ry}deg`);
        el.style.setProperty('--tilt-y', `${rx}deg`);
        el.style.setProperty('--pointer-x', `${px * 100}%`);
        el.style.setProperty('--pointer-y', `${py * 100}%`);
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--tilt-x', '0deg');
        el.style.setProperty('--tilt-y', '0deg');
      }, { passive: true });
    });
  }

  // Add a scrolled state to the sticky header without changing its behavior.
  const header = document.querySelector('.top-app-bar');
  if (header && !reduceMotion) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
        ticking = false;
      });
    }, { passive: true });
  }
})();
