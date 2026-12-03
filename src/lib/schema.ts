import { SITE } from '../data';

export interface Crumb {
  name: string;
  path: string; // absolute site path, e.g. '/moving-to/dammam/'
}

const base = SITE.domain.replace(/\/$/, '');

export function absoluteUrl(path: string, lang: 'ar' | 'en' = 'ar') {
  const prefix = lang === 'en' ? '/en' : '';
  return `${base}${prefix}${path === '/' ? '/' : path}`;
}

export function breadcrumbJsonLd(crumbs: Crumb[], lang: 'ar' | 'en' = 'ar') {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path, lang),
    })),
  };
}

export function websiteJsonLd(lang: 'ar' | 'en' = 'ar') {
  const isAr = lang === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/`,
    name: isAr ? SITE.nameAr : SITE.nameEn,
    alternateName: isAr ? SITE.nameEn : SITE.nameAr,
    inLanguage: ['ar', 'en'],
    publisher: { '@id': `${base}/#business` },
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  lang?: 'ar' | 'en';
  areaServed?: object | object[];
}) {
  const lang = opts.lang ?? 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    provider: { '@id': `${base}/#business` },
    areaServed: opts.areaServed ?? [
      { '@type': 'City', name: 'Dammam' },
      { '@type': 'Country', name: 'Saudi Arabia' },
    ],
    url: absoluteUrl(opts.path, lang),
  };
}
