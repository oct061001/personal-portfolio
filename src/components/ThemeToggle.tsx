import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

type ColorScheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): ColorScheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride(): ColorScheme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(override: ColorScheme | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', override ?? 'light dark');
  }
}

export function ThemeToggle() {
  const [override, setOverride] = useState<ColorScheme | null>(() => getStoredOverride());
  const [systemScheme, setSystemScheme] = useState<ColorScheme>(() => getSystemScheme());

  const effectiveScheme: ColorScheme = override ?? systemScheme;

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const nextOverride =
          event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
        setOverride(nextOverride);
        syncMetaColorScheme(nextOverride);
      }
    };

    media.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  function handleToggle() {
    const target: ColorScheme = effectiveScheme === 'dark' ? 'light' : 'dark';
    const nextOverride: ColorScheme | null = target === systemScheme ? null : target;

    try {
      if (nextOverride) {
        localStorage.setItem(STORAGE_KEY, nextOverride);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Proceed even if storage is unavailable.
    }

    setOverride(nextOverride);
    syncMetaColorScheme(nextOverride);
  }

  return (
    <ThemeToggleButton
      effectiveScheme={effectiveScheme}
      onToggle={handleToggle}
    />
  );
}

function ThemeToggleButton({
  effectiveScheme,
  onToggle,
}: {
  effectiveScheme: ColorScheme;
  onToggle: () => void;
}) {
  const { t } = useLanguage();
  const nextLabel =
    effectiveScheme === 'dark' ? t.header.themeSwitchToLight : t.header.themeSwitchToDark;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={nextLabel}
      aria-pressed={effectiveScheme === 'dark'}
    >
      {effectiveScheme === 'dark' ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      )}
    </button>
  );
}
