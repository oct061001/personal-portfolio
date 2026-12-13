import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA } from '../data/resume';

export function SkillsBlock() {
  return (
    <section
      id="skills"
      className="block"
      data-block="skills"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <SectionHeading
          id="skills-heading"
          index="04 / STACK"
          title="Tools &amp; Stack I Use"
          description="The languages, frameworks, databases, and everyday dev tools I reach for when building and testing."
        />

        <div className="skills-grid">
          {RESUME_DATA.skills.map((group) => (
            <article key={group.id} className="card skill-card" data-card={group.id}>
              <div className="skill-card__header">
                <h3 className="skill-card__title">{group.label}</h3>
                <span className="skill-card__count" aria-hidden="true">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>
              <ul className="skill-chips">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
