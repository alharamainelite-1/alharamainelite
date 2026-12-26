export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/dashboard', '/internal'] },
    ],
    sitemap: [`${SITE_URL}/sitemap-en.xml`, `${SITE_URL}/sitemap-so.xml`, `${SITE_URL}/sitemap.xml`],
  };
}
