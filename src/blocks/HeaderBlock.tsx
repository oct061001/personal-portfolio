import { ThemeToggle } from '../components/ThemeToggle';
import type { SectionId } from '../hooks/useSectionNavigation';

const NAV_LINKS = [
  { id: 'services', href: '#services', label: 'Services' },
  { id: 'systems', href: '#systems', label: 'Systems' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'credentials', href: '#credentials', label: 'Credentials' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

interface HeaderBlockProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function HeaderBlock({ activeSection, onNavigate }: HeaderBlockProps) {
  return (
    <header className="site-header" data-block="header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="container site-header__inner">
        <a href="#hero" className="brand-mark" onClick={() => onNavigate('hero')}>
          <span className="brand-mark__mono" aria-hidden="true">
            OC://
          </span>
          <span>Octavionus Chandra</span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          <ul className="primary-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="primary-nav__link"
                  aria-current={activeSection === link.id ? 'location' : undefined}
                  onClick={() => onNavigate(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <a
            href="#contact"
            className="btn btn--primary btn--sm"
            onClick={() => onNavigate('contact')}
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </header>
  );
}
