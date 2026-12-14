import type { ReactNode } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import type { ServiceOffering } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

const SERVICE_ICONS: Record<ServiceOffering['id'], ReactNode> = {
  'api-backends': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 9 3 3-3 3" />
      <path d="M13 15h3" />
      <rect width="18" height="14" x="3" y="5" rx="3" />
    </svg>
  ),
  'database-architecture': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  ),
  'enterprise-erp': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="6" height="6" x="3" y="3" rx="1.5" />
      <rect width="6" height="6" x="15" y="3" rx="1.5" />
      <rect width="6" height="6" x="9" y="15" rx="1.5" />
      <path d="M6 9v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9" />
      <path d="M12 13v2" />
    </svg>
  ),
  'qa-reliability': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
};

export function ServicesBlock() {
  const { t } = useLanguage();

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
          index={t.services.index}
          title={t.services.title}
          description={t.services.description}
        />

        <div className="card-grid card-grid--2col">
          {t.services.items.map((service) => (
            <article
              key={service.id}
              className="card service-card spotlight-card"
              data-card={service.id}
              onPointerMove={handlePointerGlow}
            >
              <div className="service-card__top">
                <span className="service-card__icon" aria-hidden="true">
                  {SERVICE_ICONS[service.id]}
                </span>
                <span className="service-card__watermark" aria-hidden="true">
                  {service.index}
                </span>
              </div>
              <h3 className="card__title">{service.title}</h3>
              <p className="card__body">{service.description}</p>
              <ul className="tag-list" aria-label={`${service.title} ${t.services.technologiesSuffix}`}>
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
