import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

export function ContactBlock() {
  const { profile } = RESUME_DATA;
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section
      id="contact"
      className="block"
      data-block="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-panel spotlight-card" onPointerMove={handlePointerGlow}>
          <div className="contact-panel__intro">
            <SectionHeading
              id="contact-heading"
              index={t.contact.index}
              title={t.contact.title}
              description={t.contact.description}
            />

            <div className="contact-panel__actions">
              <a href={profile.emailHref} className="btn btn--primary">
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
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{t.contact.emailCta}</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary btn--linkedin"
              >
                <span>{t.contact.linkedinCta}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="btn__icon"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6" />
                  <path d="M10 14 21 3" />
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                </svg>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <span>{t.contact.githubCta}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="btn__icon"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6" />
                  <path d="M10 14 21 3" />
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="contact-channels">
            <dl className="contact-list">
              <div className="contact-list__row">
                <dt className="contact-list__term">{t.contact.labels.email}</dt>
                <dd className="contact-list__value">
                  <a href={profile.emailHref} className="contact-list__link">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className={`copy-btn${copiedEmail ? ' is-copied' : ''}`}
                    onClick={() => handleCopyEmail(profile.email)}
                  >
                    {copiedEmail ? t.contact.copied : t.contact.copy}
                  </button>
                </dd>
              </div>

              <div className="contact-list__row">
                <dt className="contact-list__term">{t.contact.labels.location}</dt>
                <dd className="contact-list__value">{t.contact.locationValue}</dd>
              </div>

              <div className="contact-list__row">
                <dt className="contact-list__term">{t.contact.labels.linkedin}</dt>
                <dd className="contact-list__value">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-list__link"
                  >
                    {profile.linkedinDisplay}
                  </a>
                </dd>
              </div>

              <div className="contact-list__row">
                <dt className="contact-list__term">{t.contact.labels.github}</dt>
                <dd className="contact-list__value">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-list__link"
                  >
                    {profile.githubDisplay}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="visually-hidden" aria-live="polite">
              {copiedEmail ? t.contact.copiedEmailAnnouncement : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
