import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA } from '../data/resume';

export function ServicesBlock() {
  return (
    <section
      id="services"
      className="block block--surface"
      data-block="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <SectionHeading
          id="services-heading"
          index="01 / SERVICES"
          title="What I Can Build For You"
          description="Solid backend code, clean databases, and APIs that your web or mobile team can plug straight into."
        />

        <div className="card-grid card-grid--2col">
          {RESUME_DATA.services.map((service) => (
            <article key={service.id} className="card service-card" data-card={service.id}>
              <div className="service-card__top">
                <span className="mono-index">{service.index}</span>
              </div>
              <h3 className="card__title">{service.title}</h3>
              <p className="card__body">{service.description}</p>
              <ul className="tag-list" aria-label={`${service.title} technologies`}>
                {service.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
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
