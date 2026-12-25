import Link from 'next/link';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { SITE_URL, localizedPath } from '@/lib/seo';
import { GUIDES } from '@/lib/guide-content';

type GuideLocale = 'en' | 'so';

const copy = {
  en: {
    eyebrow: 'UMRAH KNOWLEDGE · SOMALI DIASPORA',
    title: 'Practical Umrah guidance for Somali Muslims abroad.',
    intro: 'Clear, useful guidance for families and friends planning Umrah from the United Kingdom, United States, Canada and Europe. Compare the two journeys, coordinate your group and understand the steps before sending a request.',
    read: 'Read the guide',
    featured: 'Guidance by market',
    market: 'Market guides',
    diaspora: 'For the Somali diaspora',
    diasporaText: 'Start with the general guide if you are coordinating relatives across countries. Then use the country or regional guide for details relevant to where your group lives.',
    cities: 'Explore city planning pages',
    packages: 'Compare Umrah journeys',
    request: 'Request your journey',
  },
  so: {
    eyebrow: 'AQOONTA CUMRADA · QURBAJOOGTA SOOMAALIYEED',
    title: 'Hagayaal wax ku ool ah oo Cumrada loogu talagalay Soomaalida dibadda ku nool.',
    intro: 'Macluumaad cad oo waxtar leh oo loogu talagalay qoysaska iyo saaxiibbada qorshaynaya Cumro iyagoo jooga UK, USA, Canada iyo Yurub. Isbarbar dhig labada safar, isku dubbarid kooxdaada, fahamna tallaabooyinka ka hor dirista codsiga.',
    read: 'Akhri hagaha',
    featured: 'Hagayaal ku salaysan suuqa',
    market: 'Hagayaasha dalalka',
    diaspora: 'Loogu talagalay qurbajoogta Soomaaliyeed',
    diasporaText: 'Ka bilow hagaha guud haddii aad isku dubbaridayso qaraabo ku kala nool dalal kala duwan. Kadib isticmaal hagaha dalka ama gobolka si aad u hesho faahfaahin la xiriirta meesha kooxdu degan tahay.',
    cities: 'Eeg bogagga qorshaynta magaalooyinka',
    packages: 'Isbarbar dhig safarrada Cumrada',
    request: 'Codso safarkaaga',
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const locale: GuideLocale = h.get('x-he-locale') === 'so' ? 'so' : 'en';
  const t = copy[locale];
  const canonical = localizedPath('/guides', locale);
  return {
    title: locale === 'so' ? 'Hagayaasha Qorshaynta Cumrada ee Soomaalida Dibadda | ALHARAMAIN ELITE' : 'Umrah Planning Guides for Somali Muslims Abroad | ALHARAMAIN ELITE',
    description: t.intro,
    alternates: {
      canonical: `${SITE_URL}${canonical}`,
      languages: {
        en: `${SITE_URL}/guides`,
        so: `${SITE_URL}/so/guides`,
        'x-default': `${SITE_URL}/guides`,
      },
    },
    openGraph: { title: t.title, description: t.intro, url: `${SITE_URL}${canonical}`, type: 'website', images: [`${SITE_URL}/brand/alharamainelite-logo.png`] },
  };
}

export default async function Guides() {
  const h = await headers();
  const locale: GuideLocale = h.get('x-he-locale') === 'so' ? 'so' : 'en';
  const t = copy[locale];
  const ordered = [...GUIDES].sort((a, b) => {
    const rank = (slug: string) => slug === 'ramadan-umrah-2027-for-somali-families' ? 0 : slug === 'umrah-for-somali-muslims-abroad' ? 1 : slug === 'umrah-from-uk-for-somali-muslims' ? 2 : slug === 'umrah-from-usa-for-somali-muslims' ? 3 : slug === 'umrah-from-canada-for-somali-muslims' ? 4 : slug === 'umrah-from-europe-for-somali-muslims' ? 5 : 6;
    return rank(a.slug) - rank(b.slug);
  });
  const selected = ordered.map((guide) => ({ ...guide, content: guide[locale] }));
  return (
    <main className="section">
      <div className="container max-w-6xl">
        <div className="max-w-4xl">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="serif mt-4 text-5xl leading-tight text-forest md:text-7xl">{t.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-forest/65">{t.intro}</p>
        </div>
        <section className="mt-12">
          <div className="eyebrow">{t.featured}</div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {selected.map((guide) => (
              <article key={guide.slug} className="card flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-gold md:p-8">
                <div className="eyebrow">{guide.category === 'diaspora' ? t.diaspora : t.market}</div>
                <h2 className="serif mt-3 text-3xl text-forest">{guide.content.title}</h2>
                <p className="mt-3 flex-1 leading-7 text-forest/65">{guide.content.description}</p>
                <Link href={localizedPath('/guides/' + guide.slug, locale)} className="mt-6 inline-flex font-semibold text-gold">{t.read} <span aria-hidden="true" className="ms-2">→</span></Link>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-12 rounded-[28px] bg-[#f7f3ea] p-8 md:p-10">
          <p className="eyebrow">{t.diaspora}</p>
          <h2 className="serif mt-3 text-3xl text-forest md:text-4xl">{t.cities}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-forest/65">{t.diasporaText}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={localizedPath('/umrah-from-city', locale)} className="btn btn-outline">{t.cities}</Link>
            <Link href={localizedPath('/packages', locale)} className="btn btn-outline">{t.packages}</Link>
            <Link href={localizedPath('/request-journey', locale)} className="btn bg-forest text-white">{t.request}</Link>
          </div>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: t.title,
        description: t.intro,
        url: `${SITE_URL}${localizedPath('/guides', locale)}`,
        inLanguage: locale,
        mainEntity: { '@type': 'ItemList', itemListElement: selected.map((guide, index) => ({ '@type': 'ListItem', position: index + 1, name: guide.content.title, url: `${SITE_URL}${localizedPath('/guides/' + guide.slug, locale)}` })) },
      }) }} />
    </main>
  );
}
