import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

export function ExperienceBlock() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      className="block block--surface"
      data-block="experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <SectionHeading
          id="experience-heading"
          index={t.experience.index}
          title={t.experience.title}
          description={t.experience.description}
        />

        <ol className="timeline-list">
          {t.experience.items.map((item, idx) => (
            <li
              key={item.id}
              className={`timeline-item spotlight-card${idx === 0 ? ' timeline-item--latest' : ''}`}
              data-card={item.id}
              onPointerMove={handlePointerGlow}
            >
              <div className="timeline-item__aside">
                <div className="timeline-item__period-row">
                  <p className="timeline-item__period">{item.period}</p>
                  <span className="timeline-item__duration">{item.duration}</span>
                </div>
                <p className="timeline-item__company">{item.company}</p>
                <p className="timeline-item__domain">{item.domain}</p>
                <ul className="tag-list" aria-label={`${item.role} ${t.experience.focusSuffix}`}>
                  {item.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="timeline-item__content">
                <div className="timeline-item__header">
                  <h3 className="timeline-item__role">{item.role}</h3>
                  <span className="timeline-item__step" aria-hidden="true">
                    {String(t.experience.items.length - idx).padStart(2, '0')}
                  </span>
                </div>
                <ul className="bullet-list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight.summary}>
                      <span>
                        <strong className="bullet-list__lead">{highlight.lead}:</strong>{' '}
                        {highlight.summary}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
