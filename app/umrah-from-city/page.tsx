import type {Metadata} from 'next';
import Link from 'next/link';
import {headers} from 'next/headers';
import {CITY_SEO} from '@/lib/city-seo';
import {SEO_PAGES,localizedMetadata} from '@/lib/seo';
import {isLocale,defaultLocale,type Locale} from '@/lib/i18n';
import {localizedPath,SITE_URL} from '@/lib/seo';

export async function generateMetadata():Promise<Metadata>{
  const h=await headers(); const raw=h.get('x-he-locale'); const locale:Locale=isLocale(raw??undefined)?(raw as Locale):defaultLocale;
  return localizedMetadata('/umrah-from-city',locale,SEO_PAGES['/umrah-from-city']);
}

export default async function CityHub(){
  const h=await headers(); const raw=h.get('x-he-locale'); const locale:Locale=isLocale(raw??undefined)?(raw as Locale):defaultLocale;
  const labels={
    en:{eyebrow:'SOMALI UMRAH · CITY GUIDES',title:'Umrah planning from your city.',intro:'Explore city-specific planning guides for Somali Muslims living abroad. Each guide explains the journey structure, group size, expected travel period and local departure context.',request:'Request your journey',groups:'City guides'},
    so:{eyebrow:'CUMRO SOOMAALI AH · HAGAAYAAL MAGAALO',title:'Qorshaynta Cumrada laga bilaabo magaaladaada.',intro:'Sahami hagayaal magaalooyin gaar ah oo loogu talagalay Muslimiinta Soomaalida dibadda ku nool. Hagaha kasta wuxuu sharxayaa qaabka safarka, tirada kooxda, muddada la filayo iyo macluumaadka bixitaanka.',request:'Codso safarkaaga',groups:'Hagayaasha magaalooyinka'},
    ar:{eyebrow:'عمرة للصوماليين · أدلة المدن',title:'خطط للعمرة من مدينتك.',intro:'استكشف أدلة تخطيط حسب المدينة للمسلمين الصوماليين المقيمين في الخارج. يوضح كل دليل هيكل الرحلة وعدد الضيوف والفترة المتوقعة وسياق المغادرة المحلي.',request:'اطلب رحلتك',groups:'أدلة المدن'}
  }[locale];
  const countries=[...new Set(CITY_SEO.map(x=>x.country))];
  const marketLabels = locale==='so'
    ? {title:'Hagayaasha suuqyada',text:'Ka bilow hagaha dalka ama gobolka, kadib dooro magaalada ay kooxdaadu ku nooshahay.',uk:'Boqortooyada Midowday',usa:'Mareykanka',canada:'Canada',australia:'Australia',europe:'Yurub'}
    : locale==='ar'
      ? {title:'أدلة الأسواق',text:'ابدأ بدليل البلد أو المنطقة، ثم اختر المدينة التي تقيم فيها مجموعتك.',uk:'المملكة المتحدة',usa:'الولايات المتحدة',canada:'كندا',australia:'أستراليا',europe:'أوروبا'}
      : {title:'Explore by market',text:'Start with the country or regional guide, then choose the city where your group lives.',uk:'United Kingdom',usa:'United States',canada:'Canada',australia:'Australia',europe:'Europe'};
  const markets=[
    {href:'/umrah-from-uk',label:marketLabels.uk},
    {href:'/umrah-from-usa',label:marketLabels.usa},
    {href:'/umrah-from-canada',label:marketLabels.canada},
    {href:'/umrah-from-australia',label:marketLabels.australia},
    {href:'/umrah-from-europe',label:marketLabels.europe},
  ];
  return <div>
    <section className="bg-forest text-white"><div className="container py-24 md:py-32"><div className="max-w-4xl"><div className="eyebrow">{labels.eyebrow}</div><h1 className="serif mt-5 text-5xl md:text-7xl">{labels.title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-white/75">{labels.intro}</p><Link href={localizedPath("/request-journey",locale)} className="btn mt-8 bg-gold text-forest">{labels.request}</Link></div></div></section>
    <section className="section"><div className="container">
      <div className="max-w-3xl"><div className="eyebrow">{marketLabels.title}</div><p className="mt-3 leading-7 text-forest/60">{marketLabels.text}</p></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{markets.map(m=><Link key={m.href} href={localizedPath(m.href,locale)} className="card p-5 font-semibold text-forest transition hover:border-gold">{m.label}<span className="mt-2 block text-sm font-normal text-forest/55">{labels.groups} →</span></Link>)}</div>
      <div className="mt-14 eyebrow">{labels.groups}</div>
      <div className="mt-8 space-y-12">
        {countries.map(country=><div key={country}><h2 className="serif text-3xl text-forest md:text-4xl">{country}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{CITY_SEO.filter(x=>x.country===country).map(city=><Link key={city.slug} href={localizedPath(`/umrah-from-city/${city.slug}`,locale)} className="card p-5 hover:border-gold"><div className="eyebrow">{city.countryCode}</div><h3 className="mt-2 font-semibold text-forest">{city.city}</h3><p className="mt-2 text-sm leading-6 text-forest/55">{city.description}</p></Link>)}</div></div>)}
      </div>
    </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'CollectionPage','@id':SITE_URL+'/umrah-from-city#webpage','url':SITE_URL+'/umrah-from-city','name':labels.title,'description':labels.intro},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Home','item':SITE_URL},{'@type':'ListItem','position':2,'name':'Umrah from Cities','item':SITE_URL+'/umrah-from-city'}]},{'@type':'ItemList','name':labels.groups,'numberOfItems':CITY_SEO.length,'itemListElement':CITY_SEO.map((city,index)=>({'@type':'ListItem','position':index+1,'name':city.city,'url':SITE_URL+'/umrah-from-city/'+city.slug}))}]})}} />
  </div>;
}
