import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';

const SECTION_IDS = [
  'hero',
  'services',
  'systems',
  'experience',
  'skills',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type SectionRevealState = 'visible' | 'exited-above' | 'exited-below';

export function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const activeRef = useRef<SectionId>('hero');
  const revealStateRef = useRef<Map<string, SectionRevealState>>(new Map([['hero', 'visible']]));
  const scrollAnimRef = useRef<{ rafId: number } | null>(null);
  const navLockRef = useRef<{
    id: SectionId;
    expiresAt: number;
  } | null>(null);

  const stopScrollAnimation = useCallback(() => {
    if (scrollAnimRef.current) {
      window.cancelAnimationFrame(scrollAnimRef.current.rafId);
      scrollAnimRef.current = null;
    }
  }, []);

  const navigateToSection = useCallback(
    (id: SectionId, event?: MouseEvent<HTMLAnchorElement>) => {
      event?.preventDefault();
      if (event && event.detail > 0) {
        event.currentTarget.blur();
      }

      const targetHash = `#${id}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      stopScrollAnimation();

      const headerEl = document.querySelector<HTMLElement>('.site-header');
      const headerOffset = headerEl?.getBoundingClientRect().bottom ?? 72;
      const targetEl = document.getElementById(id);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      let destinationY = 0;
      if (id !== 'hero' && targetEl) {
        const rawTop = window.scrollY + targetEl.getBoundingClientRect().top - headerOffset;
        destinationY = Math.max(0, Math.min(maxScroll, rawTop));
      }

      const startY = window.scrollY;
      const deltaY = destinationY - startY;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const durationMs =
        prefersReducedMotion || Math.abs(deltaY) < 2
          ? 0
          : Math.round(Math.min(820, Math.max(440, 320 + Math.abs(deltaY) * 0.14)));

      activeRef.current = id;
      setActiveSection(id);

      // Reveal destination immediately so it transitions in from its directional exited state.
      if (!prefersReducedMotion) {
        revealStateRef.current.set(id, 'visible');
        const destEl = document.getElementById(id);
        destEl?.setAttribute('data-section-reveal', 'visible');
      }

      if (durationMs === 0) {
        navLockRef.current = null;
        window.scrollTo({ top: destinationY, behavior: 'auto' });
        return;
      }

      navLockRef.current = {
        id,
        expiresAt: performance.now() + durationMs + 140,
      };

      const startedAt = performance.now();

      const step = (now: number) => {
        const elapsed = now - startedAt;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeInOutCubic(progress);

        window.scrollTo({
          top: startY + deltaY * eased,
          behavior: 'instant' as ScrollBehavior,
        });

        if (progress < 1) {
          scrollAnimRef.current = { rafId: window.requestAnimationFrame(step) };
        } else {
          scrollAnimRef.current = null;
          navLockRef.current = null;
        }
      };

      scrollAnimRef.current = { rafId: window.requestAnimationFrame(step) };
    },
    [stopScrollAnimation],
  );

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const headerEl = document.querySelector<HTMLElement>('.site-header');

    const getHeaderOffset = () => headerEl?.getBoundingClientRect().bottom ?? 72;

    const resolveActiveNavSection = (): SectionId => {
      const vh = window.innerHeight;
      const doc = document.documentElement;

      if (!scrollAnimRef.current && window.scrollY <= 16) {
        navLockRef.current = null;
        return 'hero';
      }

      const lock = navLockRef.current;
      if (lock) {
        if (performance.now() < lock.expiresAt) {
          return lock.id;
        }
        navLockRef.current = null;
      }

      if (window.scrollY <= 16) {
        return 'hero';
      }

      if (window.scrollY + vh >= doc.scrollHeight - 8) {
        return sections[sections.length - 1].id as SectionId;
      }

      const headerOffset = getHeaderOffset();
      const lastSection = sections[sections.length - 1];
      const lastRect = lastSection.getBoundingClientRect();

      // If the final section (#contact) sits completely inside the reading viewport above the footer, select it.
      if (lastRect.top >= headerOffset && lastRect.bottom <= vh) {
        return lastSection.id as SectionId;
      }

      // Otherwise pick the section covering the most pixels in the reading viewport [headerOffset, vh].
      let bestId: SectionId = activeRef.current;
      let bestVisiblePx = -1;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, headerOffset);
        const visibleBottom = Math.min(rect.bottom, vh);
        const visiblePx = Math.max(0, visibleBottom - visibleTop);

        if (visiblePx > bestVisiblePx) {
          bestVisiblePx = visiblePx;
          bestId = section.id as SectionId;
        }
      }

      return bestId;
    };

    const syncReveals = () => {
      const enabled = motionQuery.matches;
      const vh = window.innerHeight;
      const enterTop = vh * 0.84;
      const enterBottom = vh * 0.16;
      const exitAboveBottom = vh * 0.08;
      const exitBelowTop = vh * 0.92;
      const atPageBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 24;
      const atPageTop = window.scrollY <= 16;
      const lockedId = navLockRef.current?.id ?? null;

      for (const section of sections) {
        if (!enabled) {
          section.removeAttribute('data-section-reveal');
          continue;
        }

        const prevState = revealStateRef.current.get(section.id) ?? 'exited-below';
        let nextState: SectionRevealState = prevState;

        if (
          lockedId === section.id ||
          (atPageTop && section.id === 'hero') ||
          (atPageBottom && section.id === sections[sections.length - 1].id)
        ) {
          nextState = 'visible';
        } else {
          const rect = section.getBoundingClientRect();
          if (rect.top <= enterTop && rect.bottom >= enterBottom) {
            nextState = 'visible';
          } else if (rect.bottom < exitAboveBottom) {
            nextState = 'exited-above';
          } else if (rect.top > exitBelowTop) {
            nextState = 'exited-below';
          }
        }

        revealStateRef.current.set(section.id, nextState);
        section.setAttribute('data-section-reveal', nextState);
      }
    };

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const nextActive = resolveActiveNavSection();
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActiveSection(nextActive);
      }
      syncReveals();
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const interruptNavAnimation = () => {
      const wasActive = navLockRef.current !== null || scrollAnimRef.current !== null;
      stopScrollAnimation();
      if (wasActive) {
        navLockRef.current = null;
        scheduleUpdate();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest('a[href^="#"]')) return;
      interruptNavAnimation();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) {
        interruptNavAnimation();
      }
    };

    // Initialize section reveal states from initial viewport before first observation.
    revealStateRef.current.clear();
    const initialVh = window.innerHeight;
    let hasVisibleInitial = false;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= initialVh * 0.84 && rect.bottom >= initialVh * 0.16) {
        revealStateRef.current.set(section.id, 'visible');
        hasVisibleInitial = true;
      } else if (rect.bottom < initialVh * 0.16) {
        revealStateRef.current.set(section.id, 'exited-above');
      } else {
        revealStateRef.current.set(section.id, 'exited-below');
      }
    }
    if (!hasVisibleInitial) {
      revealStateRef.current.set('hero', 'visible');
    }

    update();

    const mainEl = document.getElementById('main-content');
    const resizeObserver =
      mainEl && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (rafId === 0) {
              rafId = window.requestAnimationFrame(update);
            }
          })
        : null;
    if (mainEl && resizeObserver) {
      resizeObserver.observe(mainEl);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', interruptNavAnimation, { passive: true });
    window.addEventListener('touchstart', interruptNavAnimation, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    motionQuery.addEventListener('change', scheduleUpdate);

    return () => {
      stopScrollAnimation();
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', interruptNavAnimation);
      window.removeEventListener('touchstart', interruptNavAnimation);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      motionQuery.removeEventListener('change', scheduleUpdate);
    };
  }, [stopScrollAnimation]);

  return { activeSection, navigateToSection };
}
