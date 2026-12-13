import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA } from '../data/resume';

export function ContactBlock() {
  const { profile } = RESUME_DATA;
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  async function handleCopy(field: 'email' | 'phone', value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      setCopiedField(null);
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
        <div className="contact-panel">
          <div className="contact-panel__intro">
            <SectionHeading
              id="contact-heading"
              index="06 / CONTACT"
              title="Got a Backend Project in Mind?"
              description="Need help building an API, cleaning up a database, wiring up an ERP workflow, or fixing a stubborn backend? Drop me a message."
            />

            <div className="contact-panel__actions">
              <a href={profile.emailHref} className="btn btn--primary">
                Email Me
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-channels">
            <dl className="contact-list">
              <div className="contact-list__row">
                <dt className="contact-list__term">Email</dt>
                <dd className="contact-list__value">
                  <a href={profile.emailHref}>{profile.email}</a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy('email', profile.email)}
                  >
                    {copiedField === 'email' ? 'Copied' : 'Copy'}
                  </button>
                </dd>
              </div>

              <div className="contact-list__row">
                <dt className="contact-list__term">Phone</dt>
                <dd className="contact-list__value">
                  <a href={profile.phoneHref}>{profile.phone}</a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy('phone', profile.phone)}
                  >
                    {copiedField === 'phone' ? 'Copied' : 'Copy'}
                  </button>
                </dd>
              </div>

              <div className="contact-list__row">
                <dt className="contact-list__term">Location</dt>
                <dd className="contact-list__value">{profile.location}</dd>
              </div>

              <div className="contact-list__row">
                <dt className="contact-list__term">LinkedIn</dt>
                <dd className="contact-list__value">
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                    {profile.linkedinDisplay}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="visually-hidden" aria-live="polite">
              {copiedField === 'email'
                ? 'Email address copied to clipboard.'
                : copiedField === 'phone'
                  ? 'Phone number copied to clipboard.'
                  : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
