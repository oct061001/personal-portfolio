import { RESUME_DATA } from '../data/resume';

export function HeroBlock() {
  const { profile } = RESUME_DATA;

  return (
    <section id="hero" className="block block--hero" data-block="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>Backend Engineer · {profile.location}</span>
          </p>

          <h1 id="hero-heading" className="hero-title" tabIndex={-1}>
            {profile.name}
          </h1>

          <p className="hero-subtitle">{profile.freelanceHeadline}</p>

          <p className="hero-about">{profile.about}</p>

          <div className="hero-actions">
            <a href={profile.emailHref} className="btn btn--primary">
              Send Me an Email
            </a>
            <a href="#systems" className="btn btn--secondary">
              See What I&apos;ve Built
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--ghost"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <aside className="spec-panel" aria-label="Backend Engineer Specifications">
          <div className="spec-panel__header">
            <div className="spec-panel__title-group">
              <span className="spec-panel__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="spec-panel__title"># engineer-profile</span>
            </div>
            <span className="spec-panel__badge">ONLINE</span>
          </div>

          <dl className="spec-list">
            {profile.quickSpecs.map((item) => (
              <div key={item.label} className="spec-list__row">
                <dt className="spec-list__term">{item.label}</dt>
                <dd className="spec-list__detail">
                  {item.kind === 'badges' ? (
                    <ul className="spec-badge-grid">
                      {item.items.map((badge) => (
                        <li key={badge.label} className="spec-badge-item">
                          <img
                            src={badge.iconSrc}
                            alt=""
                            width={badge.iconWidth}
                            height={badge.iconHeight}
                            className={`spec-badge-item__img spec-badge-item__img--${badge.variant}`}
                          />
                          <span className="spec-badge-item__label">{badge.label}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="spec-panel__footer">
            <span className="spec-panel__meta">Direct: {profile.email}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
