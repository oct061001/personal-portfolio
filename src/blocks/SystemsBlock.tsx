import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { RESUME_DATA, type SystemCaseStudy } from '../data/resume';

type FilterValue = 'all' | SystemCaseStudy['category'];

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Systems' },
  { value: 'dotnet', label: 'C# / .NET' },
  { value: 'laravel', label: 'PHP / Laravel' },
  { value: 'go', label: 'Go' },
  { value: 'operations', label: 'Operations' },
];

export function SystemsBlock() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleSystems =
    activeFilter === 'all'
      ? RESUME_DATA.systems
      : RESUME_DATA.systems.filter((item) => item.category === activeFilter);

  return (
    <section
      id="systems"
      className="block"
      data-block="systems"
      aria-labelledby="systems-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <SectionHeading
            id="systems-heading"
            index="02 / SYSTEMS"
            title="Things I&apos;ve Shipped"
            description="Real backend systems I worked on across automotive, pawn &amp; retail finance, distribution, and contact-center ops."
          />

          <div className="filter-group" role="group" aria-label="Filter systems by technology">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  className={`filter-btn${isSelected ? ' is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="showcase-stack">
          {visibleSystems.map((system, index) => (
            <article
              key={system.id}
              className={`showcase-card${index % 2 === 1 ? ' showcase-card--reverse' : ''}`}
              data-card={system.id}
            >
              <div className="showcase-card__info">
                <div className="system-card__meta">
                  <span className="badge">{system.categoryLabel}</span>
                  <span className="mono-meta">{system.period}</span>
                </div>

                <h3 className="showcase-card__title">{system.title}</h3>
                <p className="system-card__company">{system.clientOrCompany}</p>
                <p className="card__body">{system.summary}</p>

                <ul className="tag-list" aria-label={`${system.title} stack`}>
                  {system.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`showcase-card__stage showcase-card__stage--${system.category}`}>
                <div className="client-frame">
                  <div className="client-frame__bar">
                    <span className="client-frame__channel">
                      <span aria-hidden="true">#</span> {system.id}
                    </span>
                    <span className="client-frame__status">SHIPPED</span>
                  </div>
                  <ul className="deliverables-list">
                    {system.deliverables.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
