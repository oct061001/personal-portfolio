import type { MouseEvent } from 'react';
import profilePhoto from '../assets/octavionus-portrait.jpg';
import { RESUME_DATA } from '../data/resume';
import type { SectionId } from '../hooks/useSectionNavigation';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

interface HeroBlockProps {
  onNavigate: (id: SectionId, event?: MouseEvent<HTMLAnchorElement>) => void;
}

export function HeroBlock({ onNavigate }: HeroBlockProps) {
  const { profile } = RESUME_DATA;
  const { t } = useLanguage();

  return (
    <section id="hero" className="block block--hero" data-block="hero" aria-labelledby="hero-heading">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow-row">
            <p className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>
                {t.hero.eyebrowRole} · {t.hero.location}
              </span>
            </p>
            <span className="hero-availability-badge">{t.hero.availabilityBadge}</span>
          </div>

          <h1 id="hero-heading" className="hero-title" tabIndex={-1}>
            {profile.name}
          </h1>

          <p className="hero-subtitle">
            {t.hero.headline}
            <span className="terminal-cursor" aria-hidden="true" />
          </p>

          <p className="hero-about">{t.hero.about}</p>

          <div className="hero-actions">
            <a
              href="/Octavionus-Chandra-CV.pdf"
              download="Octavionus-Chandra-CV.pdf"
              className="btn btn--primary"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="btn__icon"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              <span>{t.hero.downloadCvCta}</span>
            </a>
            <a
              href="#systems"
              className="btn btn--secondary"
              onClick={(event) => onNavigate('systems', event)}
            >
              <span>{t.hero.secondaryCta}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="btn__icon btn__icon--nudge"
                aria-hidden="true"
              >
                <path d="m7 7 10 10" />
                <path d="M17 7v10H7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-stage__offset" aria-hidden="true" />
          <aside
            className="portrait-panel spotlight-card"
            aria-label={t.hero.portraitAriaLabel}
            onPointerMove={handlePointerGlow}
          >
            <div className="portrait-panel__chrome" aria-hidden="true">
              <span className="portrait-panel__tag portrait-panel__tag--lead">
                <span className="portrait-panel__beacon" />
                <span>// PROFILE</span>
              </span>
              <span className="portrait-panel__tag">JKT · 4:5</span>
            </div>

            <div className="portrait-panel__frame">
              <img
                src={profilePhoto}
                alt={profile.name}
                width={576}
                height={1024}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="portrait-panel__img"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
