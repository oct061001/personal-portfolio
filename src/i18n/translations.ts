import flagEnIcon from '../assets/icons/flag-en.svg';
import flagIdIcon from '../assets/icons/flag-id.svg';
import flagJaIcon from '../assets/icons/flag-ja.svg';
import flagZhIcon from '../assets/icons/flag-zh.svg';
import type { ServiceOffering, SkillGroup, SystemCaseStudy } from '../data/resume';
import { enTranslation } from './locales/en';

export type Locale = 'en' | 'id' | 'zh' | 'ja';

export interface LocaleOption {
  code: Locale;
  label: string;
  flagSrc: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: 'en', label: 'English', flagSrc: flagEnIcon },
  { code: 'id', label: 'Bahasa Indonesia', flagSrc: flagIdIcon },
  { code: 'zh', label: '中文', flagSrc: flagZhIcon },
  { code: 'ja', label: '日本語', flagSrc: flagJaIcon },
] as const;

export interface ExperienceHighlightTranslation {
  lead: string;
  summary: string;
}

export interface ExperienceTranslation {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  domain: string;
  stackLabel: string;
  stack: string[];
  highlights: ExperienceHighlightTranslation[];
}

export interface ServiceTranslation {
  id: ServiceOffering['id'];
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SystemSpecPoint {
  label: string;
  detail: string;
}

export interface SystemMetric {
  value: string;
  label: string;
}

export interface SystemTranslation {
  id: SystemCaseStudy['id'];
  title: string;
  clientOrCompany: string;
  domain: string;
  category: SystemCaseStudy['category'];
  categoryLabel: string;
  summary: string;
  metrics?: SystemMetric[];
  deliverables: SystemSpecPoint[];
  stack: string[];
}

export interface PortfolioTranslation {
  meta: {
    title: string;
  };
  header: {
    skipLink: string;
    primaryNavAria: string;
    languageSelectLabel: string;
    nav: {
      services: string;
      systems: string;
      experience: string;
      skills: string;
      contact: string;
    };
    cta: string;
    themeSwitchToLight: string;
    themeSwitchToDark: string;
  };
  hero: {
    eyebrowRole: string;
    location: string;
    availabilityBadge: string;
    headline: string;
    about: string;
    downloadCvCta: string;
    secondaryCta: string;
    portraitAriaLabel: string;
    portraitLabel: string;
    portraitHint: string;
  };
  services: {
    index: string;
    title: string;
    description: string;
    technologiesSuffix: string;
    items: ServiceTranslation[];
  };
  systems: {
    index: string;
    title: string;
    description: string;
    filterGroupAria: string;
    shippedBadge: string;
    architectureLabel: string;
    stackSuffix: string;
    filters: Record<'all' | SystemCaseStudy['category'], string>;
    items: SystemTranslation[];
  };
  experience: {
    index: string;
    title: string;
    description: string;
    focusSuffix: string;
    items: ExperienceTranslation[];
  };
  skills: {
    index: string;
    title: string;
    description: string;
    playLabel: string;
    pauseLabel: string;
    playAria: string;
    pauseAria: string;
    groupLabels: Record<SkillGroup['id'], string>;
  };
  contact: {
    index: string;
    title: string;
    description: string;
    emailCta: string;
    linkedinCta: string;
    githubCta: string;
    labels: {
      email: string;
      location: string;
      linkedin: string;
      github: string;
    };
    locationValue: string;
    copy: string;
    copied: string;
    copiedEmailAnnouncement: string;
  };
  footer: {
    dinoAlt: string;
    rights: string;
  };
}

export const DEFAULT_TRANSLATION: PortfolioTranslation = enTranslation;

/** Dynamically imports non-default locale dictionaries to keep initial bundle lean. */
export async function loadLocaleTranslation(locale: Locale): Promise<PortfolioTranslation> {
  switch (locale) {
    case 'id': {
      const mod = await import('./locales/id');
      return mod.idTranslation;
    }
    case 'zh': {
      const mod = await import('./locales/zh');
      return mod.zhTranslation;
    }
    case 'ja': {
      const mod = await import('./locales/ja');
      return mod.jaTranslation;
    }
    case 'en':
    default:
      return enTranslation;
  }
}
