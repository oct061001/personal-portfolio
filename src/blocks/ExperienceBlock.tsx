import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA } from '../data/resume';

export function ExperienceBlock() {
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
          index="03 / EXPERIENCE"
          title="Where I&apos;ve Worked"
          description="My journey so far—building backends, hunting down tricky bugs, and keeping real business systems humming."
        />

        <ol className="timeline-list">
          {RESUME_DATA.experiences.map((item) => (
            <li key={item.id} className="timeline-item" data-card={item.id}>
              <div className="timeline-item__aside">
                <p className="timeline-item__period">{item.period}</p>
                <p className="timeline-item__company">{item.company}</p>
                <ul className="tag-list" aria-label={`${item.role} focus`}>
                  {item.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="timeline-item__content">
                <h3 className="timeline-item__role">{item.role}</h3>
                <ul className="bullet-list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight.summary}>
                      <span>{highlight.summary}</span>
                      {highlight.subItems ? (
                        <ul className="sub-bullet-list">
                          {highlight.subItems.map((sub) => (
                            <li key={sub}>{sub}</li>
                          ))}
                        </ul>
                      ) : null}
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
