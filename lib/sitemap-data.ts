import type { MetadataRoute } from 'next';
import { SITE_URL, localizedPath } from '@/lib/seo';
import { CITY_SEO } from '@/lib/city-seo';
import { GUIDES } from '@/lib/guide-content';

type SeoLocale = 'en' | 'so';

function languageAlternates(path: string) {
  return {
    languages: {
      en: SITE_URL + localizedPath(path, 'en'),
      so: SITE_URL + localizedPath(path, 'so'),
      'x-default': SITE_URL + localizedPath(path, 'en'),
    },
  };
}

const routes = [
  '', 'packages', 'packages/signature', 'packages/elite', 'ramadan-umrah', 'family-friends',
  'umrah-from-uk', 'umrah-from-usa', 'umrah-from-canada', 'umrah-from-australia', 'umrah-from-europe',
  'umrah-from-city', 'experience', 'womens-umrah', 'makkah', 'madinah',
  'jeddah', 'hotels', 'transportation', 'about', 'reviews', 'faq',
  'request-journey', 'partner-program', 'contact', 'privacy', 'terms',
  'booking-policy',
] as const;

export function getSitemapEntries(locale?: SeoLocale): MetadataRoute.Sitemap {
  const locales: readonly SeoLocale[] = locale ? [locale] : ['en', 'so'];
  const core = routes.flatMap((path) => {
    const basePath = path ? '/' + path : '/';
    return locales.map((currentLocale) => ({
      url: SITE_URL + localizedPath(basePath, currentLocale),
      alternates: languageAlternates(basePath),
      changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const,
      priority: path === '' ? 1 : path.startsWith('packages') || path.startsWith('umrah-from-') || path === 'request-journey' ? 0.9 : path === 'partner-program' ? 0.8 : 0.7,
    }));
  });

  const guidePaths = ['guides', ...GUIDES.map((guide) => 'guides/' + guide.slug)];
  const guides = guidePaths.flatMap((path) => locales.map((currentLocale) => ({
    url: SITE_URL + localizedPath('/' + path, currentLocale),
    alternates: languageAlternates('/' + path),
    changeFrequency: 'monthly' as const,
    priority: path === 'guides' ? 0.8 : 0.85,
  })));

  const cityPages = CITY_SEO.flatMap((city) => locales.map((currentLocale) => ({
    url: SITE_URL + localizedPath('/umrah-from-city/' + city.slug, currentLocale),
    alternates: languageAlternates('/umrah-from-city/' + city.slug),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  })));

  return [...core, ...guides, ...cityPages];
}
