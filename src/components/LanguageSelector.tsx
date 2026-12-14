import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LOCALE_OPTIONS, type Locale } from '../i18n/translations';

export function LanguageSelector() {
  const { locale, setLocale, t, currentLocaleOption } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  function selectLocale(next: Locale) {
    setLocale(next);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const idx = LOCALE_OPTIONS.findIndex((o) => o.code === locale);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const next = LOCALE_OPTIONS[(idx + delta + LOCALE_OPTIONS.length) % LOCALE_OPTIONS.length];
      setLocale(next.code);
    }
  }

  return (
    <div ref={rootRef} className="lang-selector">
      <button
        ref={triggerRef}
        type="button"
        className="lang-selector__trigger"
        aria-label={`${t.header.languageSelectLabel}: ${currentLocaleOption.label}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
      >
        <img
          src={currentLocaleOption.flagSrc}
          alt=""
          width={20}
          height={15}
          className="lang-selector__flag"
        />
        <span className="lang-selector__label">{currentLocaleOption.label}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`lang-selector__chevron${isOpen ? ' is-open' : ''}`}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={t.header.languageSelectLabel}
          className="lang-selector__menu"
        >
          {LOCALE_OPTIONS.map((option) => {
            const isSelected = option.code === locale;
            return (
              <li
                key={option.code}
                role="option"
                aria-selected={isSelected}
                className="lang-selector__option-item"
              >
                <button
                  type="button"
                  className={`lang-selector__option${isSelected ? ' is-selected' : ''}`}
                  onClick={() => selectLocale(option.code)}
                >
                  <img
                    src={option.flagSrc}
                    alt=""
                    width={20}
                    height={15}
                    className="lang-selector__option-flag"
                  />
                  <span className="lang-selector__option-text">{option.label}</span>
                  {isSelected ? (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lang-selector__check"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
