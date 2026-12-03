export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { SITE_URL, localizedPath } from '@/lib/seo';
import { CITY_SEO } from '@/lib/city-seo';

const routes = ['', 'packages', 'packages/signature', 'packages/elite', 'family-friends', 'umrah-from-uk', 'umrah-from-usa', 'umrah-from-canada', 'umrah-from-city', 'experience', 'womens-umrah', 'makkah', 'madinah', 'jeddah', 'hotels', 'transportation', 'about', 'reviews', 'faq', 'request-journey', 'partner-program', 'contact', 'privacy', 'terms', 'booking-policy', 'guides', 'guides/umrah-for-somali-muslims-abroad', 'guides/umrah-from-uk-for-somali-muslims', 'guides/umrah-from-usa-for-somali-muslims', 'guides/umrah-from-canada-for-somali-muslims'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const core = routes.flatMap((path) => {
    if (path.startsWith('guides')) return [{ url: SITE_URL + '/' + path, changeFrequency: 'monthly' as const, priority: 0.8 }];
    const basePath = path ? '/' + path : '/';
    return (['en', 'so', 'ar'] as const).map((locale) => ({
      url: SITE_URL + localizedPath(basePath, locale),
      changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const,
      priority: path === '' ? 1 : path.startsWith('packages') || path.startsWith('umrah-from-') || path === 'request-journey' ? 0.9 : path === 'partner-program' ? 0.8 : 0.7,
    }));
  });
  const cityPages = CITY_SEO.flatMap((city) => (['en', 'so', 'ar'] as const).map((locale) => ({
    url: SITE_URL + localizedPath('/umrah-from-city/' + city.slug, locale),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  })));
  return [...core, ...cityPages];
}
