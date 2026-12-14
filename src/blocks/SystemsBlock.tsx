import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import type { SystemCaseStudy } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

type FilterValue = 'all' | SystemCaseStudy['category'];

const FILTER_VALUES: readonly FilterValue[] = ['all', 'dotnet', 'laravel', 'go', 'operations'];

const SYSTEM_PIPELINES: Record<SystemCaseStudy['id'], readonly [string, string, string]> = {
  'enterprise-dms-scm': ['DMS / SCM Web', 'C# .NET API', 'SQL Server'],
  'gadai-inventory-patrol': ['Web & Mobile', 'PHP Laravel API', 'Patrol & Pricing'],
  'sari-tirta-erp': ['ERP & Desktop', 'Go Services', 'PostgreSQL / Excel'],
  'genesys-operations': ['Support Ops', 'Bug Fixes & Updates', 'Genesys'],
};

export function SystemsBlock() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const { t } = useLanguage();

  const handleFilterChange = (nextFilter: FilterValue) => {
    if (nextFilter === activeFilter) return;

    const canTransition =
      typeof document !== 'undefined' &&
      'startViewTransition' in document &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (canTransition) {
      (
        document as Document & { startViewTransition: (cb: () => void) => unknown }
      ).startViewTransition(() => setActiveFilter(nextFilter));
    } else {
      setActiveFilter(nextFilter);
    }
  };

  const visibleSystems =
    activeFilter === 'all'
      ? t.systems.items
      : t.systems.items.filter((item) => item.category === activeFilter);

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
            index={t.systems.index}
            title={t.systems.title}
            description={t.systems.description}
          />

          <div className="filter-group" role="group" aria-label={t.systems.filterGroupAria}>
            {FILTER_VALUES.map((filterValue) => {
              const isSelected = activeFilter === filterValue;
              return (
                <button
                  key={filterValue}
                  type="button"
                  className={`filter-btn${isSelected ? ' is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(filterValue)}
                >
                  {t.systems.filters[filterValue]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="showcase-stack">
          {visibleSystems.map((system, index) => {
            const pipeline = SYSTEM_PIPELINES[system.id];

            return (
              <article
                key={system.id}
                className={`showcase-card spotlight-card${index % 2 === 1 ? ' showcase-card--reverse' : ''}`}
                data-card={system.id}
                style={{ viewTransitionName: `system-card-${system.id}` }}
                onPointerMove={handlePointerGlow}
              >
                <div className="showcase-card__info">
                  <div className="system-card__meta">
                    <span className="badge">{system.categoryLabel}</span>
                    <span className="system-card__domain">{system.domain}</span>
                  </div>

                  <h3 className="showcase-card__title">{system.title}</h3>
                  <p className="system-card__company">{system.clientOrCompany}</p>
                  <p className="card__body">{system.summary}</p>

                  <ul className="tag-list" aria-label={`${system.title} ${t.systems.stackSuffix}`}>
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
                        <span className="client-frame__glyph" aria-hidden="true">
                          //
                        </span>
                        <span>{system.id}</span>
                      </span>
                      <span className="client-frame__status">
                        <span className="client-frame__status-dot" aria-hidden="true" />
                        <span>{t.systems.shippedBadge}</span>
                      </span>
                    </div>

                    {pipeline ? (
                      <div className="pipeline-strip" aria-hidden="true">
                        {pipeline.map((node, nodeIdx) => (
                          <span key={node} className="pipeline-strip__step">
                            <span className="pipeline-strip__node">{node}</span>
                            {nodeIdx < pipeline.length - 1 ? (
                              <span className="pipeline-strip__arrow">→</span>
                            ) : null}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <ul className="deliverables-spec-list">
                      {system.deliverables.map((point) => (
                        <li key={point.label} className="deliverables-spec-list__item">
                          <span className="deliverables-spec-list__key">{point.label}</span>
                          <span className="deliverables-spec-list__detail">{point.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
