export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { SITE_URL, localizedPath } from '@/lib/seo';
import { CITY_SEO } from '@/lib/city-seo';
import { GUIDES } from '@/lib/guide-content';

function languageAlternates(path: string, locales: readonly ('en' | 'so' | 'ar')[]) {
  return {
    languages: Object.fromEntries([
      ...locales.map((locale) => [locale, SITE_URL + localizedPath(path, locale)]),
      ['x-default', SITE_URL + localizedPath(path, 'en')],
    ]),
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

export default function sitemap(): MetadataRoute.Sitemap {
  const core = routes.flatMap((path) => {
    const basePath = path ? '/' + path : '/';
    return (['en', 'so', 'ar'] as const).map((locale) => ({
      url: SITE_URL + localizedPath(basePath, locale),
      alternates: languageAlternates(basePath, ['en', 'so', 'ar']),
      changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const,
      priority: path === '' ? 1 : path.startsWith('packages') || path.startsWith('umrah-from-') || path === 'request-journey' ? 0.9 : path === 'partner-program' ? 0.8 : 0.7,
    }));
  });

  // Diaspora guides are intentionally published and indexed in English and Somali.
  const guidePaths = ['guides', ...GUIDES.map((guide) => 'guides/' + guide.slug)];
  const guides = guidePaths.flatMap((path) => (['en', 'so'] as const).map((locale) => ({
    url: SITE_URL + localizedPath('/' + path, locale),
    alternates: languageAlternates('/' + path, ['en', 'so']),
    changeFrequency: 'monthly' as const,
    priority: path === 'guides' ? 0.8 : 0.85,
  })));

  const cityPages = CITY_SEO.flatMap((city) => (['en', 'so', 'ar'] as const).map((locale) => ({
    url: SITE_URL + localizedPath('/umrah-from-city/' + city.slug, locale),
    alternates: languageAlternates('/umrah-from-city/' + city.slug, ['en', 'so', 'ar']),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  })));

  return [...core, ...guides, ...cityPages];
}
