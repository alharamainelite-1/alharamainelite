import type {Metadata} from 'next';
import {headers} from 'next/headers';
import {SEO_PAGES,localizedMetadata} from '@/lib/seo';
import {isLocale,defaultLocale,type Locale} from '@/lib/i18n';
import {MarketLandingPage} from '@/components/marketing/MarketLandingPage';

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const raw = h.get('x-he-locale');
  const locale: Locale = isLocale(raw ?? undefined) ? (raw as Locale) : defaultLocale;
  return localizedMetadata('/umrah-from-australia', locale, SEO_PAGES['/umrah-from-australia']);
}

export default function AustraliaPage(){
  return <MarketLandingPage market={{
    country: 'Australia', countryCode: 'Australia', slug: 'australia',
    title: 'Umrah from Australia for Somali Muslims',
    intro: 'A premium, small-group Umrah planning experience for Somali Muslims living in Australia. Compare the two published journeys, coordinate family members across cities and share your expected travel period in English or Somali.',
    cities: ['Sydney','Melbourne','Brisbane'],
    metaTitle: 'Umrah from Australia for Somali Muslims | ALHARAMAIN ELITE',
    metaDescription: 'Plan a 10-day / 9-night Umrah journey for Somali Muslims in Australia. Compare SIGNATURE and ELITE, coordinate your group and share an expected travel period.',
    localized:{
      so:{
        title:'Cumro laga bilaabo Australia oo loogu talagalay Muslimiinta Soomaalida',
        intro:'Qorshayn Cumro oo koox yar ah oo loogu talagalay Muslimiinta Soomaalida ku nool Australia. Isbarbar dhig labada safar, isku dubbarid qoyska magaalooyin kala duwan ku nool, lana wadaag muddada safarka ee aad filayso adigoo isticmaalaya Soomaali ama English.'
      },
      ar:{
        title:'العمرة من أستراليا للمسلمين الصوماليين',
        intro:'تخطيط رحلة عمرة ضمن مجموعة صغيرة للمسلمين الصوماليين المقيمين في أستراليا. قارن بين الرحلتين، ونسّق أفراد العائلة في المدن المختلفة، وشارك الفترة المتوقعة للسفر بالإنجليزية أو الصومالية.'
      }
    }
  }} />;
}
