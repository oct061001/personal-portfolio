import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA } from '../data/resume';

export function CredentialsBlock() {
  const { education, honors, organization } = RESUME_DATA;

  return (
    <section
      id="credentials"
      className="block block--surface"
      data-block="credentials"
      aria-labelledby="credentials-heading"
    >
      <div className="container">
        <SectionHeading
          id="credentials-heading"
          index="05 / BACKGROUND"
          title="School, Contests &amp; Clubs"
          description="Where I studied Computer Science, competed in algorithmic contests, and helped run a campus club."
        />

        <div className="card-grid card-grid--3col">
          <article className="card credential-card" data-card="education">
            <span className="mono-meta">{education.period}</span>
            <h3 className="card__title">Education</h3>
            <p className="credential-card__primary">{education.degree}</p>
            <p className="card__body">{education.institution}</p>
          </article>

          <article className="card credential-card" data-card="honors">
            <span className="mono-meta">{honors.period}</span>
            <h3 className="card__title">Honors &amp; Awards</h3>
            <p className="credential-card__primary">{honors.title}</p>
            <p className="card__body">{honors.subtitle}</p>
          </article>

          <article className="card credential-card" data-card="organization">
            <span className="mono-meta">{organization.period}</span>
            <h3 className="card__title">Organization Experience</h3>
            <p className="credential-card__primary">
              {organization.role} — {organization.organization}
            </p>
            <ul className="bullet-list bullet-list--compact">
              {organization.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
