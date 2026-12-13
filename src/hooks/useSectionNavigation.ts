import { useCallback, useEffect, useRef, useState } from 'react';

const SECTION_IDS = [
  'hero',
  'services',
  'systems',
  'experience',
  'skills',
  'credentials',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const activeRef = useRef<SectionId>('hero');
  const visibleIdsRef = useRef<Set<string>>(new Set(['hero']));
  const navLockRef = useRef<{ id: SectionId; expiresAt: number } | null>(null);

  const lockNavTarget = useCallback((id: SectionId) => {
    navLockRef.current = { id, expiresAt: performance.now() + 1800 };
    activeRef.current = id;
    setActiveSection(id);

    // Immediately ensure the targeted section is marked visible so it fades in smoothly on arrival.
    const targetEl = document.getElementById(id);
    if (targetEl && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      visibleIdsRef.current.add(id);
      targetEl.setAttribute('data-section-reveal', 'visible');
    }
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');

    const resolveActiveNavSection = (): SectionId => {
      const lock = navLockRef.current;
      if (lock) {
        if (performance.now() < lock.expiresAt) {
          return lock.id;
        }
        navLockRef.current = null;
      }

      const vh = window.innerHeight;
      const doc = document.documentElement;

      if (window.scrollY <= 8) {
        return 'hero';
      }

      if (window.scrollY + vh >= doc.scrollHeight - 4) {
        return sections[sections.length - 1].id as SectionId;
      }

      const midY = vh * 0.5;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          return section.id as SectionId;
        }
      }

      return activeRef.current;
    };

    const syncReveals = () => {
      const enabled = motionQuery.matches;
      const vh = window.innerHeight;
      const enterTop = vh * 0.65;
      const enterBottom = vh * 0.35;
      const exitTop = vh * 0.14;
      const exitBottom = vh * 0.86;
      const lockedId = navLockRef.current?.id ?? null;

      for (const section of sections) {
        if (!enabled) {
          section.removeAttribute('data-section-reveal');
          continue;
        }

        const rect = section.getBoundingClientRect();
        const isCurrentlyVisible = visibleIdsRef.current.has(section.id);

        if (section.id === lockedId) {
          visibleIdsRef.current.add(section.id);
        } else if (isCurrentlyVisible) {
          // Stay visible until nearly scrolled out of viewport so no blank gaps appear.
          if (rect.bottom <= exitTop || rect.top >= exitBottom) {
            visibleIdsRef.current.delete(section.id);
          }
        } else {
          // Remain hidden while only peeking slightly at viewport edges (< 35% entered).
          if (rect.top <= enterTop && rect.bottom >= enterBottom) {
            visibleIdsRef.current.add(section.id);
          }
        }

        section.setAttribute(
          'data-section-reveal',
          visibleIdsRef.current.has(section.id) ? 'visible' : 'pending',
        );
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

    const releaseNavLock = () => {
      if (navLockRef.current) {
        navLockRef.current = null;
        scheduleUpdate();
      }
    };

    // Initialize visible set from initial viewport before first observation.
    visibleIdsRef.current.clear();
    const initialVh = window.innerHeight;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= initialVh * 0.65 && rect.bottom >= initialVh * 0.35) {
        visibleIdsRef.current.add(section.id);
      }
    }
    if (visibleIdsRef.current.size === 0) {
      visibleIdsRef.current.add('hero');
    }

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('scrollend', releaseNavLock, { passive: true });
    window.addEventListener('wheel', releaseNavLock, { passive: true });
    window.addEventListener('touchstart', releaseNavLock, { passive: true });
    motionQuery.addEventListener('change', scheduleUpdate);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('scrollend', releaseNavLock);
      window.removeEventListener('wheel', releaseNavLock);
      window.removeEventListener('touchstart', releaseNavLock);
      motionQuery.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  return { activeSection, lockNavTarget };
}
