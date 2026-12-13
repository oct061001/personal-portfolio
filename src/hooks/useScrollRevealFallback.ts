import { useEffect } from 'react';

const SUPPORTS_VIEW_TIMELINE =
  typeof CSS !== 'undefined' &&
  CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

export function useScrollRevealFallback() {
  useEffect(() => {
    if (SUPPORTS_VIEW_TIMELINE) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motionQuery.matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '[data-block]:not([data-block="hero"], [data-block="header"], [data-block="footer"]) :is(.section-heading, [data-card]:not(.system-card), .contact-panel)',
      ),
    );

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      },
    );

    const revealThresholdY = window.innerHeight * 0.92;
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < revealThresholdY) {
        el.setAttribute('data-reveal', 'visible');
      } else {
        el.setAttribute('data-reveal', 'pending');
        observer.observe(el);
      }
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        observer.disconnect();
        for (const el of targets) {
          el.removeAttribute('data-reveal');
        }
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);
    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);
}
