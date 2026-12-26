import { getSitemapEntries } from '@/lib/sitemap-data';

export const dynamic = 'force-static';

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export function GET() {
  const entries = getSitemapEntries('en');
  const urls = entries.map((entry) => {
    const alternates = Object.entries(entry.alternates?.languages ?? {})
      .filter((item): item is [string, string] => typeof item[1] === 'string')
      .map(([language, href]) => typeof href === 'string' ? `<xhtml:link rel="alternate" hreflang="${escapeXml(language)}" href="${escapeXml(href)}" />` : '')
      .join('');
    const frequency = entry.changeFrequency ? `<changefreq>${entry.changeFrequency}</changefreq>` : '';
    const priority = typeof entry.priority === 'number' ? `<priority>${entry.priority.toFixed(1)}</priority>` : '';
    return `<url><loc>${escapeXml(entry.url)}</loc>${alternates}${frequency}${priority}</url>`;
  }).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
