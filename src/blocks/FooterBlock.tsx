import { useEffect, useState } from 'react';
import { RESUME_DATA } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';

type ColorScheme = 'light' | 'dark';

function resolveEffectiveScheme(): ColorScheme {
  if (typeof document === 'undefined') return 'dark';
  const metaContent = document
    .querySelector('meta[name="color-scheme"]')
    ?.getAttribute('content');
  if (metaContent === 'light' || metaContent === 'dark') {
    return metaContent;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function FooterBlock() {
  const { t } = useLanguage();
  const [scheme, setScheme] = useState<ColorScheme>(() => resolveEffectiveScheme());
  const [gifSrc, setGifSrc] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setScheme(resolveEffectiveScheme());
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const metaEl = document.querySelector('meta[name="color-scheme"]');

    const observer =
      metaEl && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(sync)
        : null;
    if (metaEl && observer) {
      observer.observe(metaEl, { attributes: true, attributeFilter: ['content'] });
    }

    media.addEventListener('change', sync);
    return () => {
      observer?.disconnect();
      media.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loader =
      scheme === 'dark'
        ? import('../assets/dino-dark.gif')
        : import('../assets/dino-light.gif');

    loader.then((mod) => {
      if (!cancelled) setGifSrc(mod.default);
    });

    return () => {
      cancelled = true;
    };
  }, [scheme]);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" data-block="footer">
      <div className="container site-footer__inner">
        <div className="site-footer__dino-stage">
          {gifSrc ? (
            <img
              src={gifSrc}
              alt={t.footer.dinoAlt}
              width={560}
              height={92}
              loading="lazy"
              decoding="async"
              className="site-footer__dino-gif"
            />
          ) : (
            <div className="site-footer__dino-placeholder" aria-hidden="true" />
          )}
        </div>

        <p className="site-footer__copyright">
          © {currentYear} {RESUME_DATA.profile.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
