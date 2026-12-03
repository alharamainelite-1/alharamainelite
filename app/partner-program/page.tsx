import type { Metadata } from 'next';
import { headers } from 'next/headers';
import {PartnerRegistrationForm} from '@/components/partner/PartnerRegistrationForm';
import { SITE_URL } from '@/lib/seo';

type Locale = 'en' | 'so' | 'ar';

const copy: Record<Locale, {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  steps: [string, string, string];
  audience: string;
  formEyebrow: string;
  formTitle: string;
}> = {
  en: {
    title: 'ALHARAMAIN ELITE Partner Program | Referral Partners',
    description: 'Join the ALHARAMAIN ELITE Partner Program. Share meaningful Umrah journeys with your Somali community and earn commission on eligible, fully paid bookings.',
    eyebrow: 'ALHARAMAIN ELITE Partner Program',
    heading: 'Turn your influence into meaningful Umrah journeys.',
    intro: 'Share ALHARAMAIN ELITE with your Somali community and send interested guests directly to our website.',
    steps: ['Get your link', 'Share naturally', 'Grow journeys'],
    audience: 'For Somali creators and community pages in the UK, USA, Canada and Europe.',
    formEyebrow: 'Become a Partner',
    formTitle: 'Join ALHARAMAIN ELITE',
  },
  so: {
    title: 'Barnaamijka Wada-hawlgalayaasha ALHARAMAIN ELITE | Wada-hawlgalayaal',
    description: 'Ku biir barnaamijka wada-hawlgalayaasha ALHARAMAIN ELITE. La wadaag safarrada Cumrada bulshadaada Soomaaliyeed, kana hel gunnooyinka boosaska u qalma ee si buuxda loo bixiyey.',
    eyebrow: 'Barnaamijka Wada-hawlgalayaasha ALHARAMAIN ELITE',
    heading: 'Saameyntaada u beddel safarro Cumro oo macno leh.',
    intro: 'ALHARAMAIN ELITE la wadaag bulshadaada Soomaaliyeed, dadka danaynayana si toos ah ugu hagaaji boggayaga.',
    steps: ['Hel xiriirkaaga', 'La wadaag si dabiici ah', 'Kobci safarrada'],
    audience: 'Waxaa loogu talagalay hal-abuurayaasha Soomaaliyeed iyo bogagga bulshada ee UK, USA, Canada iyo Yurub.',
    formEyebrow: 'Noqo Wada-hawlgal',
    formTitle: 'Ku biir ALHARAMAIN ELITE',
  },
  ar: {
    title: 'برنامج شركاء ALHARAMAIN ELITE | شركاء الإحالة',
    description: 'انضم إلى برنامج شركاء ALHARAMAIN ELITE. شارك رحلات العمرة الهادفة مع مجتمعك الصومالي واحصل على عمولة عن الحجوزات المؤهلة والمدفوعة بالكامل.',
    eyebrow: 'برنامج شركاء ALHARAMAIN ELITE',
    heading: 'حوّل تأثيرك إلى رحلات عمرة ذات معنى.',
    intro: 'شارك ALHARAMAIN ELITE مع مجتمعك الصومالي، ووجّه المهتمين مباشرة إلى موقعنا.',
    steps: ['احصل على رابطك', 'شاركه بطريقتك', 'ساهم في المزيد من الرحلات'],
    audience: 'مخصص لصنّاع المحتوى الصوماليين وصفحات المجتمع في المملكة المتحدة والولايات المتحدة وكندا وأوروبا.',
    formEyebrow: 'كن شريكًا',
    formTitle: 'انضم إلى ALHARAMAIN ELITE',
  },
};

function getLocale(value: string | null): Locale {
  return value === 'so' || value === 'ar' ? value : 'en';
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale((await headers()).get('x-he-locale'));
  const page = copy[locale];
  const path = locale === 'en' ? '/partner-program' : `/${locale}/partner-program`;
  const image = `${SITE_URL}/brand/alharamainelite-logo.png`;
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        en: `${SITE_URL}/partner-program`,
        so: `${SITE_URL}/so/partner-program`,
        ar: `${SITE_URL}/ar/partner-program`,
        'x-default': `${SITE_URL}/partner-program`,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `${SITE_URL}${path}`,
      type: 'website',
      images: [{url:image,width:1200,height:1200,alt:'ALHARAMAIN ELITE'}],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}

export default async function PartnerProgramPage() {
  const locale = getLocale((await headers()).get('x-he-locale'));
  const page = copy[locale];
  return <main className="min-h-screen bg-ivory">
    <section className="section">
      <div className="container max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <div className="eyebrow">{page.eyebrow}</div>
            <h1 className="serif mt-4 text-5xl leading-[1.02] text-forest md:text-7xl">{page.heading}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-forest/60">{page.intro}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {page.steps.map((step, index) => <div className="card p-5" key={step}>
                <div className="eyebrow">0{index + 1}</div>
                <p className="mt-2 font-semibold text-forest">{step}</p>
              </div>)}
            </div>
            <p className="mt-6 text-sm text-forest/45">{page.audience}</p>
          </div>
          <div className="card p-7 md:p-9">
            <div className="eyebrow">{page.formEyebrow}</div>
            <h2 className="serif mt-3 text-3xl text-forest">{page.formTitle}</h2>
            <PartnerRegistrationForm locale={locale}/>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
