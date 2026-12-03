import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { SEO_PAGES, localizedMetadata } from '@/lib/seo';
import { isLocale, defaultLocale, type Locale } from '@/lib/i18n';
import { MarketLandingPage } from '@/components/marketing/MarketLandingPage';

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const raw = h.get('x-he-locale');
  const locale: Locale = isLocale(raw ?? undefined) ? (raw as Locale) : defaultLocale;
  return localizedMetadata('/umrah-from-europe', locale, SEO_PAGES['/umrah-from-europe']);
}

export default function EuropePage() {
  return (
    <MarketLandingPage market={{
      country: 'Europe',
      countryCode: 'Europe',
      slug: 'europe',
      title: 'Umrah Planning for Somali Muslims in Europe',
      intro: 'A premium, small-group Umrah planning experience for Somali Muslims living across Europe. Explore two transparent journeys, coordinate relatives across countries and share your expected travel period in English or Somali.',
      cities: ['Stockholm', 'Gothenburg', 'Malmö', 'Copenhagen', 'Amsterdam', 'Rotterdam', 'The Hague', 'Tilburg', 'Frankfurt', 'Rome', 'Milan', 'Turin', 'Oslo', 'Helsinki'],
      metaTitle: 'Umrah Planning for Somali Muslims in Europe | ALHARAMAIN ELITE',
      metaDescription: 'Plan a premium 10-day / 9-night Umrah journey for Somali Muslims in Europe. Compare SIGNATURE and ELITE, coordinate a 5–8 guest group and request a personal review.',
      localized: {
        so: {
          title: 'Qorshaynta Cumrada ee Soomaalida Ku Nool Yurub',
          intro: 'Qorshayn safar Cumro oo koox yar ah oo loogu talagalay Muslimiinta Soomaalida ee ku nool dalalka Yurub. Isbarbar dhig labada safar ee qiimahoodu cad yahay, isku dubbarid qaraabada dalal kala duwan ku nool, lana wadaag muddada safarka ee aad filayso adigoo isticmaalaya Soomaali ama English.'
        },
        ar: {
          title: 'تخطيط العمرة للمسلمين الصوماليين في أوروبا',
          intro: 'تجربة تخطيط لرحلة عمرة راقية ضمن مجموعة صغيرة للمسلمين الصوماليين في أوروبا. قارن بين الرحلتين، ونسّق أفراد العائلة المقيمين في دول مختلفة، وشارك الفترة المتوقعة للسفر.'
        }
      }
    }} />
  );
}
