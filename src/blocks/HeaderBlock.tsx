import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { LanguageSelector } from '../components/LanguageSelector';
import { ThemeToggle } from '../components/ThemeToggle';
import type { SectionId } from '../hooks/useSectionNavigation';
import { useLanguage } from '../i18n/LanguageContext';

const NAV_ITEMS = [
  { id: 'services', href: '#services' },
  { id: 'systems', href: '#systems' },
  { id: 'experience', href: '#experience' },
  { id: 'skills', href: '#skills' },
  { id: 'contact', href: '#contact' },
] as const;

type NavItemId = (typeof NAV_ITEMS)[number]['id'];

interface HeaderBlockProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId, event?: MouseEvent<HTMLAnchorElement>) => void;
}

export function HeaderBlock({ activeSection, onNavigate }: HeaderBlockProps) {
  const { t, locale } = useLanguage();
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Partial<Record<NavItemId, HTMLAnchorElement | null>>>({});
  const [pillGeometry, setPillGeometry] = useState<{
    x: number;
    width: number;
    visible: boolean;
  }>({ x: 0, width: 0, visible: false });

  const syncIndicator = useCallback(() => {
    const activeLink =
      activeSection !== 'hero' ? linkRefs.current[activeSection as NavItemId] : null;
    if (!activeLink || activeLink.offsetWidth === 0) {
      setPillGeometry((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const nextX = activeLink.offsetLeft;
    const nextWidth = activeLink.offsetWidth;
    setPillGeometry((prev) =>
      prev.x === nextX && prev.width === nextWidth && prev.visible
        ? prev
        : { x: nextX, width: nextWidth, visible: true },
    );
  }, [activeSection]);

  useLayoutEffect(() => {
    syncIndicator();

    const navList = navListRef.current;
    const observer =
      navList && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncIndicator())
        : null;
    if (navList && observer) {
      observer.observe(navList);
    }

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) syncIndicator();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [syncIndicator, locale]);

  const indicatorStyle = {
    '--nav-pill-x': `${pillGeometry.x}px`,
    '--nav-pill-w': `${pillGeometry.width}px`,
  } as CSSProperties;

  return (
    <header className="site-header" data-block="header">
      <a href="#main-content" className="skip-link visually-hidden">
        {t.header.skipLink}
      </a>

      <div className="container site-header__inner">
        <a
          href="#hero"
          className="brand-mark"
          onClick={(event) => onNavigate('hero', event)}
        >
          <span className="brand-mark__mono" aria-hidden="true">
            OC://
          </span>
          <span>Octavionus Chandra</span>
        </a>

        <nav className="primary-nav" aria-label={t.header.primaryNavAria}>
          <ul ref={navListRef} className="primary-nav__list">
            <li
              className={`primary-nav__indicator${pillGeometry.visible ? ' is-visible' : ''}`}
              style={indicatorStyle}
              aria-hidden="true"
            />
            {NAV_ITEMS.map((link) => (
              <li key={link.href}>
                <a
                  ref={(node) => {
                    linkRefs.current[link.id] = node;
                  }}
                  href={link.href}
                  className="primary-nav__link"
                  aria-current={activeSection === link.id ? 'location' : undefined}
                  onClick={(event) => onNavigate(link.id, event)}
                >
                  {t.header.nav[link.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSelector />
          <ThemeToggle />
          <a
            href="#contact"
            className="btn btn--primary btn--sm"
            onClick={(event) => onNavigate('contact', event)}
          >
            {t.header.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
