import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import type { SystemCaseStudy } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

type FilterValue = 'all' | SystemCaseStudy['category'];

const FILTER_VALUES: readonly FilterValue[] = ['all', 'dotnet', 'laravel', 'go', 'operations'];

const SYSTEM_DIAGRAMS: Record<SystemCaseStudy['id'], ReactNode> = {
  'enterprise-dms-scm': (
    <svg viewBox="0 0 420 68" className="system-diagram__svg" aria-hidden="true">
      <rect x="4" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="60" y="38" textAnchor="middle" className="system-diagram__text">Dealer &amp; SCM UI</text>
      <path d="M118 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="152" y="14" width="116" height="40" rx="8" className="system-diagram__node system-diagram__node--accent" />
      <text x="210" y="38" textAnchor="middle" className="system-diagram__text">C# / .NET API</text>
      <path d="M270 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="304" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="360" y="38" textAnchor="middle" className="system-diagram__text">SQL Server</text>
    </svg>
  ),
  'gadai-inventory-patrol': (
    <svg viewBox="0 0 420 68" className="system-diagram__svg" aria-hidden="true">
      <rect x="4" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="60" y="38" textAnchor="middle" className="system-diagram__text">Web &amp; Patrol App</text>
      <path d="M118 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="152" y="14" width="116" height="40" rx="8" className="system-diagram__node system-diagram__node--accent" />
      <text x="210" y="38" textAnchor="middle" className="system-diagram__text">Laravel + Pricing</text>
      <path d="M270 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="304" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="360" y="38" textAnchor="middle" className="system-diagram__text">20+ Branch DB</text>
    </svg>
  ),
  'sari-tirta-erp': (
    <svg viewBox="0 0 420 68" className="system-diagram__svg" aria-hidden="true">
      <rect x="4" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="60" y="38" textAnchor="middle" className="system-diagram__text">ESS &amp; Excel Sync</text>
      <path d="M118 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="152" y="14" width="116" height="40" rx="8" className="system-diagram__node system-diagram__node--accent" />
      <text x="210" y="38" textAnchor="middle" className="system-diagram__text">Go ERP &amp; Billing</text>
      <path d="M270 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="304" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="360" y="38" textAnchor="middle" className="system-diagram__text">PostgreSQL</text>
    </svg>
  ),
  'genesys-operations': (
    <svg viewBox="0 0 420 68" className="system-diagram__svg" aria-hidden="true">
      <rect x="4" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="60" y="38" textAnchor="middle" className="system-diagram__text">Support Agents</text>
      <path d="M118 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="152" y="14" width="116" height="40" rx="8" className="system-diagram__node system-diagram__node--accent" />
      <text x="210" y="38" textAnchor="middle" className="system-diagram__text">Genesys Live Ops</text>
      <path d="M270 34h30m-6-5 6 5-6 5" className="system-diagram__arrow" />
      <rect x="304" y="14" width="112" height="40" rx="8" className="system-diagram__node" />
      <text x="360" y="38" textAnchor="middle" className="system-diagram__text">Fixes &amp; Updates</text>
    </svg>
  ),
};

export function SystemsBlock() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedId, setSelectedId] = useState<SystemCaseStudy['id']>('enterprise-dms-scm');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { t } = useLanguage();

  const visibleSystems =
    activeFilter === 'all'
      ? t.systems.items
      : t.systems.items.filter((item) => item.category === activeFilter);

  const activeSystem =
    visibleSystems.find((item) => item.id === selectedId) ?? visibleSystems[0] ?? t.systems.items[0];
  const activeIndex = Math.max(
    0,
    visibleSystems.findIndex((item) => item.id === activeSystem.id),
  );

  const handleFilterChange = (nextFilter: FilterValue) => {
    if (nextFilter === activeFilter) return;
    setActiveFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? t.systems.items
        : t.systems.items.filter((item) => item.category === nextFilter);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleSystemSelect = (id: SystemCaseStudy['id'], idx?: number) => {
    if (id !== activeSystem.id) {
      setSelectedId(id);
    }
    if (typeof idx === 'number') {
      tabRefs.current[idx]?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'smooth',
      });
    }
  };

  const handleTabKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    if (visibleSystems.length <= 1) return;
    let nextIndex = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % visibleSystems.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + visibleSystems.length) % visibleSystems.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = visibleSystems.length - 1;
    }
    if (nextIndex < 0) return;

    event.preventDefault();
    const targetSystem = visibleSystems[nextIndex];
    handleSystemSelect(targetSystem.id);
    tabRefs.current[nextIndex]?.focus();
    tabRefs.current[nextIndex]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  };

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

        <div className="systems-explorer">
          <div
            className="systems-selector"
            role="tablist"
            aria-label={t.systems.title}
          >
            {visibleSystems.map((system, idx) => {
              const isSelected = system.id === activeSystem.id;
              return (
                <button
                  key={system.id}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  id={`sys-tab-${system.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className="systems-tab"
                  data-card={system.id}
                  onClick={() => handleSystemSelect(system.id, idx)}
                  onKeyDown={(event) => handleTabKeyDown(idx, event)}
                >
                  <span className="systems-tab__top">
                    <span className="systems-tab__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="systems-tab__meta-end">
                      <span className="systems-tab__category">{system.categoryLabel}</span>
                      <span className="tab-cue" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </span>
                  <span className="systems-tab__title">{system.title}</span>
                  <span className="systems-tab__client">{system.clientOrCompany}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`sys-tab-${activeSystem.id}`}
            className="systems-panel-wrap"
          >
            <article
              key={activeSystem.id}
              className="showcase-card showcase-card--stage spotlight-card"
              data-card={activeSystem.id}
              onPointerMove={handlePointerGlow}
            >
              <div className="client-frame__bar">
                <span className="client-frame__channel">
                  <span className="client-frame__glyph" aria-hidden="true">
                    //
                  </span>
                  <span>
                    {String(activeIndex + 1).padStart(2, '0')} · {activeSystem.id}
                  </span>
                </span>
                <span className="client-frame__status">
                  <span className="client-frame__status-dot" aria-hidden="true" />
                  <span>{t.systems.shippedBadge}</span>
                </span>
              </div>

              <div className="systems-stage__body">
                <div className="showcase-card__info">
                  <div className="system-card__meta">
                    <span className="badge">{activeSystem.categoryLabel}</span>
                    <span className="system-card__domain">{activeSystem.domain}</span>
                  </div>

                  <h3 className="showcase-card__title">{activeSystem.title}</h3>
                  <p className="system-card__company">{activeSystem.clientOrCompany}</p>
                  <p className="card__body">{activeSystem.summary}</p>

                  {activeSystem.metrics && activeSystem.metrics.length > 0 ? (
                    <dl className="system-metrics">
                      {activeSystem.metrics.map((metric) => (
                        <div key={metric.label} className="system-metrics__item">
                          <dt className="system-metrics__label">{metric.label}</dt>
                          <dd className="system-metrics__value">{metric.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  <div className="system-diagram">
                    <span className="system-diagram__label">{t.systems.architectureLabel}</span>
                    {SYSTEM_DIAGRAMS[activeSystem.id]}
                  </div>

                  <ul
                    className="tag-list"
                    aria-label={`${activeSystem.title} ${t.systems.stackSuffix}`}
                  >
                    {activeSystem.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="deliverables-grid">
                  {activeSystem.deliverables.map((point) => (
                    <li key={point.label} className="deliverables-grid__card">
                      <span className="deliverables-spec-list__key">{point.label}</span>
                      <span className="deliverables-spec-list__detail">{point.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
