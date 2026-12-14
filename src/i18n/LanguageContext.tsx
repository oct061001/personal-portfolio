import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_TRANSLATION,
  LOCALE_OPTIONS,
  loadLocaleTranslation,
  type Locale,
  type LocaleOption,
  type PortfolioTranslation,
} from './translations';

const STORAGE_KEY = 'portfolio-lang';

function isValidLocale(value: string | null): value is Locale {
  return value === 'en' || value === 'id' || value === 'zh' || value === 'ja';
}

function readStoredLocale(): Locale {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return isValidLocale(raw) ? raw : 'en';
  } catch {
    return 'en';
  }
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: PortfolioTranslation;
  currentLocaleOption: LocaleOption;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readStoredLocale());
  const cacheRef = useRef<Partial<Record<Locale, PortfolioTranslation>>>({
    en: DEFAULT_TRANSLATION,
  });
  const [activeTranslation, setActiveTranslation] = useState<PortfolioTranslation>(
    () => cacheRef.current[locale] ?? DEFAULT_TRANSLATION,
  );

  useEffect(() => {
    let cancelled = false;
    const cached = cacheRef.current[locale];

    if (cached) {
      setActiveTranslation(cached);
      document.documentElement.lang = locale;
      document.title = cached.meta.title;
      return;
    }

    loadLocaleTranslation(locale).then((loaded) => {
      if (cancelled) return;
      cacheRef.current[locale] = loaded;
      setActiveTranslation(loaded);
      document.documentElement.lang = locale;
      document.title = loaded.meta.title;
    });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY) return;
      setLocaleState(isValidLocale(event.newValue) ? event.newValue : 'en');
    }

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function setLocale(next: Locale) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Proceed even if storage is unavailable.
    }
    setLocaleState(next);
  }

  const value = useMemo<LanguageContextValue>(() => {
    const currentLocaleOption =
      LOCALE_OPTIONS.find((option) => option.code === locale) ?? LOCALE_OPTIONS[0];

    return {
      locale,
      setLocale,
      t: activeTranslation,
      currentLocaleOption,
    };
  }, [locale, activeTranslation]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
