import { RESUME_DATA } from '../data/resume';

export function FooterBlock() {
  const { profile } = RESUME_DATA;

  return (
    <footer className="site-footer" data-block="footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__title">{profile.name}</p>
          <p className="site-footer__copy">
            {profile.role} · {profile.location}
          </p>
        </div>

        <nav className="site-footer__links" aria-label="Footer">
          <a href="#services">Services</a>
          <a href="#systems">Systems</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="site-footer__note">
          Built with React · Made for backend work
        </p>
      </div>

      <div className="site-footer__wordmark" aria-hidden="true">
        OCTAVIONUS
      </div>
    </footer>
  );
}
