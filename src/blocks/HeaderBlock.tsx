import { ThemeToggle } from '../components/ThemeToggle';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#systems', label: 'Systems' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
] as const;

export function HeaderBlock() {
  return (
    <header className="site-header" data-block="header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="container site-header__inner">
        <a href="#hero" className="brand-mark">
          <span className="brand-mark__mono" aria-hidden="true">
            OC://
          </span>
          <span>Octavionus Chandra</span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          <ul className="primary-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="primary-nav__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <a href="#contact" className="btn btn--primary btn--sm">
            Let&apos;s Talk
          </a>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
