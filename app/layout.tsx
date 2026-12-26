import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { siteConfig } from '@/lib/site';
import { headers } from 'next/headers';
import { isLocale, defaultLocale, type Locale } from '@/lib/i18n';
import { SEO_PAGES, SITE_URL, localizedMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const localeHeader = h.get('x-he-locale');
  const locale: Locale = isLocale(localeHeader ?? undefined) ? (localeHeader as Locale) : defaultLocale;
  const path = h.get('x-he-path') || '/';
  const base = SEO_PAGES[path] || SEO_PAGES['/'];
  return {
    metadataBase: new URL(SITE_URL),
    ...localizedMetadata(path, locale, base),
    applicationName: siteConfig.name,
    robots: locale === 'ar' ? { index: false, follow: true } : { index: true, follow: true },
    verification: { google: 'I8fq5FxZOgeBrw6JZfWTaS7GNpChbxA36iNidqaP5VM' },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/brand/alharamainelite-icon.png', sizes: '256x256', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
  };
}

export const viewport = { themeColor: '#063F35', colorScheme: 'light' };

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#organization`,
  name: siteConfig.brandName,
  url: SITE_URL,
  description: siteConfig.description,
  telephone: siteConfig.whatsapp,
  areaServed: 'Worldwide',
  knowsLanguage: ['English','Somali','Arabic'],
};



const umrahServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Premium Umrah Journeys for Somali Muslims',
  serviceType: 'Umrah travel planning',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: ['United Kingdom','United States','Canada','Europe','Australia'],
  availableLanguage: ['English','Somali','Arabic'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'ALHARAMAIN ELITE Umrah Journeys',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'SIGNATURE Umrah Journey',
        price: '2000',
        priceCurrency: 'USD',
        url: SITE_URL + '/packages/signature',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'ELITE Umrah Journey',
        price: '2500',
        priceCurrency: 'USD',
        url: SITE_URL + '/packages/elite',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Ramadan 1448 AH Umrah Journey',
        description: '13 days / 12 nights for Somali Muslims and families abroad. International flights included; Umrah visa arrangements subject to eligibility and official approval.',
        price: '3950',
        priceCurrency: 'USD',
        url: SITE_URL + '/ramadan-umrah',
      },
    ],
  },
};
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.brandName,
  url: SITE_URL,
  inLanguage: ['en', 'so', 'ar'],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const localeHeader = h.get('x-he-locale');
  const locale: Locale = isLocale(localeHeader ?? undefined) ? localeHeader as Locale : defaultLocale;
  const currentPath = h.get('x-he-path') || '/';
  const nonce = h.get('x-nonce') || undefined;
  const isAdmin = currentPath === '/admin' || currentPath.startsWith('/admin/');

  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <body>
      <SiteHeader locale={locale} />
      <main>{children}</main>
      <SiteFooter locale={locale} />
      <Script id="organization-schema" nonce={nonce} type="application/ld+json">{JSON.stringify(structuredData)}</Script>
      <Script id="website-schema" nonce={nonce} type="application/ld+json">{JSON.stringify(websiteSchema)}</Script>
      <Script id="umrah-service-schema" nonce={nonce} type="application/ld+json">{JSON.stringify(umrahServiceSchema)}</Script>
      {!isAdmin && <>
        <Script nonce={nonce} src="https://www.googletagmanager.com/gtag/js?id=G-S4SCC036K4" strategy="afterInteractive" />
        <Script nonce={nonce} id="google-analytics" strategy="afterInteractive" dangerouslySetInnerHTML={{__html:"window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-S4SCC036K4');"}} />
      </>}
    </body>
  </html>;
}
