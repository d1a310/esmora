import rawPages from './seoPages.json';
import type { Language } from './esmoraData';

export type BrandWorldKey = 'esmora' | 'twinsled' | 'tugonx' | 'chetrefyl' | 'business';

export interface SeoServiceLocale {
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Lead: string;
  h1Accent: string;
  lead: string;
  specTitle: string;
  specBadge: string;
  specs: { label: string; value: string; pct: number }[];
  techStack: string[];
  highlights: { label: string; value: string }[];
  sections: {
    code: string;
    heading: string;
    body: string;
    bullets: string[];
  }[];
  caseStudies: {
    name: string;
    tag: string;
    url: string;
    summary: string;
  }[];
  faqs: {
    code: string;
    q: string;
    a: string;
  }[];
  whatsappMessage: string;
}

export interface SeoServicePageRecord {
  slug: string;
  path: string;
  code: string;
  brandWorld: BrandWorldKey;
  tr: SeoServiceLocale;
  en: SeoServiceLocale;
}

export const SEO_SERVICE_PAGES: SeoServicePageRecord[] =
  rawPages as SeoServicePageRecord[];

export function findSeoServicePage(pathname: string): SeoServicePageRecord | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return SEO_SERVICE_PAGES.find((p) => p.path === clean) ?? null;
}

export function getServiceLocale(
  page: SeoServicePageRecord,
  lang: Language
): SeoServiceLocale {
  return lang === 'en' ? page.en : page.tr;
}
