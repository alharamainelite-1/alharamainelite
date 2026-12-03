import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import { SITE_URL, localizedPath } from '@/lib/seo';
import { CITY_SEO } from '@/lib/city-seo';
import { GUIDES, getGuide } from '@/lib/guide-content';

type GuideLocale = 'en' | 'so';

const ui = {
  en: {
    label: 'UMRAH PLANNING GUIDE · SOMALI DIASPORA',
    cityEyebrow: 'CITY PLANNING GUIDES',
    cityTitle: 'Explore planning information for your city',
    cityText: 'These pages explain local planning context for Somali Muslims living in each city. They do not imply a local office or guaranteed departure.',
    faqTitle: 'Questions families often ask',
    nextTitle: 'Take the next step when your group is ready',
    nextText: 'Compare the two published journeys or send an expected travel period and guest details to our team.',
    packages: 'Compare packages',
    request: 'Request your journey',
    family: 'Private Family & Friends journey',
    allGuides: 'All Umrah guides',
    allCities: 'All city guides',
    home: 'Home',
    guides: 'Guides',
    note: 'A journey request is not a booking confirmation. Final availability, itinerary and payment instructions are confirmed by the team.',
  },
  so: {
    label: 'HAGAHA QORSHEYNTA CUMRADA · QURBAJOOGTA SOOMAALIYEED',
    cityEyebrow: 'HAGAYAASHA QORSHEYNTA MAGAALOOYINKA',
    cityTitle: 'Eeg macluumaadka qorshaynta magaaladaada',
    cityText: 'Bogaggani waxay sharxayaan macluumaadka qorshaynta ee Soomaalida magaalo kasta ku nool. Macnaheedu ma aha in xafiis maxalli ah ama bixitaan la damaanad qaaday jiro.',
    faqTitle: 'Su’aalaha ay qoysasku inta badan weydiiyaan',
    nextTitle: 'Qaado tallaabada xigta marka kooxdaadu diyaar noqoto',
    nextText: 'Isbarbar dhig labada safar ee la daabacay ama kooxda nala wadaag muddada safarka iyo faahfaahinta martida.',
    packages: 'Isbarbar dhig baakadaha',
    request: 'Codso safarkaaga',
    family: 'Safar gaar ah oo Qoyska & Saaxiibbada ah',
    allGuides: 'Dhammaan hagayaasha Cumrada',
    allCities: 'Dhammaan hagayaasha magaalooyinka',
    home: 'Bogga Hore',
    guides: 'Hagayaasha',
    note: 'Codsiga safarku ma aha xaqiijin booking. Helitaanka ugu dambeeya, barnaamijka iyo tilmaamaha lacag-bixinta waxaa xaqiijiya kooxda.',
  },
} as const;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const h = await headers();
  const locale: GuideLocale = h.get('x-he-locale') === 'so' ? 'so' : 'en';
  const content = guide[locale];
  const canonical = localizedPath('/guides/' + slug, locale);
  return {
    title: content.title + ' | ALHARAMAIN ELITE',
    description: content.description,
    alternates: {
      canonical: `${SITE_URL}${canonical}`,
      languages: {
        en: `${SITE_URL}/guides/${slug}`,
        so: `${SITE_URL}/so/guides/${slug}`,
        'x-default': `${SITE_URL}/guides/${slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url: `${SITE_URL}${canonical}`,
      type: 'article',
      images: [`${SITE_URL}/brand/alharamainelite-logo.png`],
    },
    twitter: { card: 'summary_large_image', title: content.title, description: content.description, images: [`${SITE_URL}/brand/alharamainelite-logo.png`] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const h = await headers();
  const locale: GuideLocale = h.get('x-he-locale') === 'so' ? 'so' : 'en';
  const content = guide[locale];
  const t = ui[locale];
  let cityCodes: string[] = [];
  if (slug.includes('-uk-')) cityCodes = ['UK'];
  else if (slug.includes('-usa-')) cityCodes = ['USA'];
  else if (slug.includes('-canada-')) cityCodes = ['Canada'];
  else if (slug.includes('sweden-and-denmark')) cityCodes = ['Sweden', 'Denmark'];
  else if (slug.includes('netherlands')) cityCodes = ['Netherlands'];
  else if (slug.includes('australia')) cityCodes = ['Australia'];
  else if (slug.includes('europe')) cityCodes = ['Sweden', 'Denmark', 'Netherlands', 'Finland', 'Norway', 'Germany', 'Italy'];
  const cityLinkLimit = cityCodes.includes('Germany') && cityCodes.includes('Italy') ? 16 : 8;
  const cityLinks = (cityCodes.length ? CITY_SEO.filter((city) => cityCodes.includes(city.countryCode)) : CITY_SEO).slice(0, cityLinkLimit);
  const pageUrl = `${SITE_URL}${localizedPath('/guides/' + slug, locale)}`;
  const packagesUrl = `${SITE_URL}${localizedPath('/packages', locale)}`;
  const requestUrl = `${SITE_URL}${localizedPath('/request-journey', locale)}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    inLanguage: locale,
    author: { '@type': 'Organization', name: 'ALHARAMAIN ELITE', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'ALHARAMAIN ELITE', url: SITE_URL },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE_URL}${localizedPath('/', locale)}` },
      { '@type': 'ListItem', position: 2, name: t.guides, item: `${SITE_URL}${localizedPath('/guides', locale)}` },
      { '@type': 'ListItem', position: 3, name: content.title, item: pageUrl },
    ],
  };

  return (
    <main className="section">
      <article className="container max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-forest/55">
          <Link href={localizedPath('/', locale)} className="hover:text-forest">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={localizedPath('/guides', locale)} className="hover:text-forest">{t.guides}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-forest/75">{content.title}</span>
        </nav>
        <header>
          <p className="eyebrow">{t.label}</p>
          <h1 className="serif mt-4 text-5xl leading-tight text-forest md:text-7xl">{content.title}</h1>
          <p className="mt-7 text-xl leading-9 text-forest/65">{content.intro}</p>
        </header>

        <div className="mt-12 space-y-10">
          {content.sections.map((section, index) => (
            <section key={section.title}>
              <p className="eyebrow">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="serif mt-2 text-3xl text-forest md:text-4xl">{section.title}</h2>
              <p className="mt-4 leading-8 text-forest/70">{section.body}</p>
            </section>
          ))}
        </div>

        <section className="mt-14 rounded-[28px] bg-[#f7f3ea] p-8 md:p-10">
          <p className="eyebrow">{t.cityEyebrow}</p>
          <h2 className="serif mt-3 text-3xl text-forest md:text-4xl">{t.cityTitle}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-forest/65">{t.cityText}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {cityLinks.map((city) => (
              <Link key={city.slug} href={localizedPath('/umrah-from-city/' + city.slug, locale)} className="rounded-2xl border border-forest/10 bg-white p-4 transition hover:border-gold">
                <span className="text-xs uppercase tracking-[.16em] text-gold">{city.country}</span>
                <span className="mt-1 block font-semibold text-forest">{city.city}</span>
              </Link>
            ))}
          </div>
          <Link href={localizedPath('/umrah-from-city', locale)} className="mt-6 inline-flex font-semibold text-gold">{t.allCities} →</Link>
        </section>

        <section className="mt-14">
          <h2 className="serif text-3xl text-forest md:text-4xl">{t.faqTitle}</h2>
          <div className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
            {content.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-2 font-semibold text-forest marker:hidden">{faq.question}</summary>
                <p className="mt-3 max-w-3xl leading-7 text-forest/65">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-[28px] bg-forest p-8 text-white md:p-10">
          <p className="eyebrow">{t.nextTitle}</p>
          <h2 className="serif mt-3 text-4xl md:text-5xl">{t.nextTitle}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/70">{t.nextText}</p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/55">{t.note}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={localizedPath('/packages', locale)} className="btn border border-white/30 text-white">{t.packages}</Link>
            <Link href={localizedPath('/request-journey', locale)} className="btn bg-gold text-forest">{t.request}</Link>
            <Link href={localizedPath('/family-friends', locale)} className="btn border border-white/30 text-white">{t.family}</Link>
          </div>
        </section>
        <div className="mt-8 text-sm text-forest/55">
          <Link href={localizedPath('/guides', locale)} className="underline">{t.allGuides}</Link>
          {' · '}
          <Link href={localizedPath('/packages', locale)} className="underline">{t.packages}</Link>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </main>
  );
}
