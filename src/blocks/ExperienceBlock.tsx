import { useRef, useState, type KeyboardEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../i18n/LanguageContext';
import { handlePointerGlow } from '../utils/pointerGlow';

export function ExperienceBlock() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(t.experience.items[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeItem =
    t.experience.items.find((item) => item.id === selectedId) ?? t.experience.items[0];
  const activeIdx = Math.max(
    0,
    t.experience.items.findIndex((item) => item.id === activeItem.id),
  );
  const stepNumber = String(t.experience.items.length - activeIdx).padStart(2, '0');

  const handleSelect = (id: string, idx?: number) => {
    if (id !== activeItem.id) {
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
    const total = t.experience.items.length;
    if (total <= 1) return;

    let nextIndex = -1;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }
    if (nextIndex < 0) return;

    event.preventDefault();
    const nextItem = t.experience.items[nextIndex];
    handleSelect(nextItem.id);
    tabRefs.current[nextIndex]?.focus();
    tabRefs.current[nextIndex]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  };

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

        <div className="career-explorer">
          <div
            className="career-rail"
            role="tablist"
            aria-label={t.experience.title}
          >
            {t.experience.items.map((item, idx) => {
              const isSelected = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  id={`exp-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className="career-tab"
                  data-card={item.id}
                  onClick={() => handleSelect(item.id, idx)}
                  onKeyDown={(event) => handleTabKeyDown(idx, event)}
                >
                  <span className="career-tab__top">
                    <span className="career-tab__period">
                      {String(t.experience.items.length - idx).padStart(2, '0')} · {item.period}
                    </span>
                    <span className="systems-tab__meta-end">
                      <span className="career-tab__duration">{item.duration}</span>
                      <span className="tab-cue" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </span>
                  <span className="career-tab__company">{item.company}</span>
                  <span className="career-tab__role">{item.role}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`exp-tab-${activeItem.id}`}
            className="career-panel-wrap"
          >
            <article
              key={activeItem.id}
              className="career-spotlight spotlight-card"
              data-card={activeItem.id}
              onPointerMove={handlePointerGlow}
            >
              <div className="career-spotlight__header">
                <div>
                  <div className="career-spotlight__meta">
                    <span className="timeline-item__period">{activeItem.period}</span>
                    <span className="timeline-item__duration">{activeItem.duration}</span>
                    <span className="timeline-item__domain">{activeItem.domain}</span>
                  </div>
                  <h3 className="career-spotlight__role">{activeItem.role}</h3>
                  <p className="career-spotlight__company">{activeItem.company}</p>
                </div>
                <span className="career-spotlight__step" aria-hidden="true">
                  {stepNumber}
                </span>
              </div>

              <ul className="career-highlights">
                {activeItem.highlights.map((highlight) => (
                  <li key={highlight.summary} className="career-highlights__item">
                    <strong className="bullet-list__lead">{highlight.lead}</strong>
                    <span className="career-highlights__summary">{highlight.summary}</span>
                  </li>
                ))}
              </ul>

              <ul
                className="tag-list"
                aria-label={`${activeItem.role} ${t.experience.focusSuffix}`}
              >
                {activeItem.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
