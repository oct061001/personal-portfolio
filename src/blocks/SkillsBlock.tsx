import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
} from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA, type SkillGroup, type SkillItem } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

const CAROUSEL_CONFIG: Record<
  SkillGroup['id'],
  { copiesPerHalf: number; speedPxPerSec: number }
> = {
  'languages-frameworks': { copiesPerHalf: 2, speedPxPerSec: 46 },
  databases: { copiesPerHalf: 4, speedPxPerSec: 36 },
  'tools-testing': { copiesPerHalf: 1, speedPxPerSec: 48 },
};

interface SkillCarouselViewportProps {
  group: SkillGroup;
  groupLabel: string;
  isGlobalPaused: boolean;
}

function SkillCarouselViewport({
  group,
  groupLabel,
  isGlobalPaused,
}: SkillCarouselViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const isFocusPausedRef = useRef(false);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startScrollLeft: number;
  }>({ active: false, pointerId: -1, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const config = CAROUSEL_CONFIG[group.id];
  const totalCopies = config.copiesPerHalf * 2;
  const items = group.items as readonly SkillItem[];

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!motionQuery.matches) {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0 && viewport.scrollLeft === 0) {
        viewport.scrollLeft = halfWidth;
      }
    }

    let rafId = 0;
    let lastTs = 0;
    let subPixelCarry = 0;

    const tick = (ts: number) => {
      if (lastTs === 0) lastTs = ts;
      const dtSec = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      const shouldRun =
        !motionQuery.matches &&
        !isGlobalPaused &&
        !isHoveredRef.current &&
        !isFocusPausedRef.current &&
        !dragStateRef.current.active;

      if (shouldRun) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > viewport.clientWidth) {
          subPixelCarry += config.speedPxPerSec * dtSec;
          const wholePx = Math.trunc(subPixelCarry);
          if (wholePx >= 1) {
            subPixelCarry -= wholePx;
            viewport.scrollLeft -= wholePx;
            if (viewport.scrollLeft <= 1) {
              viewport.scrollLeft += halfWidth;
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [config.speedPxPerSec, isGlobalPaused]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
    };
    setIsDragging(true);
    viewport.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId || !viewport || !track) return;

    const deltaX = event.clientX - drag.startX;
    let nextScroll = drag.startScrollLeft - deltaX;
    const halfWidth = track.scrollWidth / 2;
    const maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);

    if (halfWidth > viewport.clientWidth) {
      if (nextScroll <= 2 && nextScroll + halfWidth <= maxScroll) {
        nextScroll += halfWidth;
        drag.startScrollLeft += halfWidth;
      } else if (nextScroll >= maxScroll - 2 && nextScroll - halfWidth >= 0) {
        nextScroll -= halfWidth;
        drag.startScrollLeft -= halfWidth;
      }
    }

    viewport.scrollLeft = nextScroll;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    const viewport = viewportRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    drag.active = false;
    setIsDragging(false);
    if (viewport && viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }
  }

  function handleScroll() {
    if (dragStateRef.current.active) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const halfWidth = track.scrollWidth / 2;
    const overflow = halfWidth - viewport.clientWidth;
    if (overflow <= 8) return;

    const edgeMargin = Math.min(12, Math.floor(overflow / 3));
    const maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const currentScroll = viewport.scrollLeft;

    if (currentScroll <= edgeMargin && currentScroll + halfWidth <= maxScroll) {
      viewport.scrollLeft = currentScroll + halfWidth;
    } else if (currentScroll >= maxScroll - edgeMargin && currentScroll - halfWidth >= 0) {
      viewport.scrollLeft = currentScroll - halfWidth;
    }
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (!event.shiftKey || event.deltaY === 0) return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    event.preventDefault();
    viewport.scrollLeft += event.deltaY;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const viewport = viewportRef.current;
    if (!viewport) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      viewport.scrollBy({ left: 168, behavior: 'smooth' });
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      viewport.scrollBy({ left: -168, behavior: 'smooth' });
    }
  }

  return (
    <div
      ref={viewportRef}
      className={`skill-carousel__viewport${isDragging ? ' is-dragging' : ''}`}
      tabIndex={0}
      role="region"
      aria-label={groupLabel}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onFocus={(event) => {
        isFocusPausedRef.current = event.currentTarget.matches(':focus-visible');
      }}
      onBlur={() => {
        isFocusPausedRef.current = false;
      }}
      onScroll={handleScroll}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
    >
      <div ref={trackRef} className="skill-carousel__track">
        {Array.from({ length: totalCopies }).map((_, copyIdx) => (
          <ul
            key={copyIdx}
            className="skill-carousel__group"
            aria-hidden={copyIdx > 0 ? 'true' : undefined}
          >
            {items.map((tech) => (
              <li key={`${copyIdx}-${tech.name}`} className="tech-slide">
                <div className="tech-slide__icon-box">
                  <img
                    src={tech.iconSrc}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    fetchPriority={copyIdx > 0 ? 'low' : undefined}
                    draggable={false}
                    className={
                      tech.invertOnDark
                        ? 'tech-slide__img tech-slide__img--invert-dark'
                        : 'tech-slide__img'
                    }
                  />
                </div>
                <span className="tech-slide__name">{tech.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function SkillsBlock() {
  const { t } = useLanguage();
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPaused(true);
    };
    motionQuery.addEventListener('change', onMotionChange);
    return () => motionQuery.removeEventListener('change', onMotionChange);
  }, []);

  return (
    <section
      id="skills"
      className="block"
      data-block="skills"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <SectionHeading
            id="skills-heading"
            index={t.skills.index}
            title={t.skills.title}
            description={t.skills.description}
          />

          <button
            type="button"
            className="slideshow-btn slideshow-btn--toggle"
            aria-label={isPaused ? t.skills.playAria : t.skills.pauseAria}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            <span
              className={`slideshow-btn__dot${isPaused ? '' : ' is-live'}`}
              aria-hidden="true"
            />
            {isPaused ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.86-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
              </svg>
            ) : (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            )}
            <span>{isPaused ? t.skills.playLabel : t.skills.pauseLabel}</span>
          </button>
        </div>

        <div className="skill-carousels" data-paused={isPaused ? 'true' : 'false'}>
          {RESUME_DATA.skills.map((group, groupIndex) => {
            const items = group.items as readonly SkillItem[];
            const groupLabel = t.skills.groupLabels[group.id];
            const sectionCode = String(groupIndex + 1).padStart(2, '0');

            return (
              <article
                key={group.id}
                className="skill-carousel-card spotlight-card"
                data-card={group.id}
                onPointerMove={handlePointerGlow}
              >
                <div className="skill-carousel-card__header">
                  <div className="skill-carousel-card__title-group">
                    <span className="skill-carousel-card__index" aria-hidden="true">
                      {sectionCode}
                    </span>
                    <h3 className="skill-carousel-card__title">{groupLabel}</h3>
                  </div>
                  <span className="skill-carousel-card__count" aria-hidden="true">
                    {String(items.length).padStart(2, '0')}
                  </span>
                </div>

                <SkillCarouselViewport
                  group={group}
                  groupLabel={groupLabel}
                  isGlobalPaused={isPaused}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
