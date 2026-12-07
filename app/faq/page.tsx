import {headers} from 'next/headers';
import {defaultLocale,isLocale,pageCopy} from '@/lib/i18n';

export default async function FAQ(){
  const raw=(await headers()).get('x-he-locale');
  const l=isLocale(raw ?? undefined)?(raw ?? defaultLocale) as 'en' | 'so' | 'ar':defaultLocale;
  const t=pageCopy[l].faq;
  return <section className="section">
    <div className="container max-w-4xl">
      <div className="eyebrow">{t.eyebrow}</div>
      <h1 className="serif mt-4 text-6xl text-forest">{t.title}</h1>
      <div className="mt-10 space-y-4">{t.items.map(([q,a])=><details className="card p-6" key={q}><summary className="cursor-pointer font-semibold text-forest">{q}</summary><p className="mt-4 leading-7 text-forest/60">{a}</p></details>)}</div>
    </div>
  </section>;
}
