import Link from 'next/link';
import Script from 'next/script';
import {headers} from 'next/headers';
import {defaultLocale, isLocale, type Locale} from '@/lib/i18n';
import {localizedPath, SITE_URL} from '@/lib/seo';
import {CITY_SEO} from '@/lib/city-seo';

type Market = { country:string; countryCode:string; slug:string; title:string; intro:string; cities:string[]; metaTitle:string; metaDescription:string; localized:{so:{title:string;intro:string};ar:{title:string;intro:string}} };

const copy = {
  en: {
    planning: 'Planning from', planningTitle: 'A clear path from interest to journey.',
    planningText: (country:string) => `ALHARAMAIN ELITE offers two clearly priced small-group Umrah journeys for Somali Muslims living in ${country}: SIGNATURE at $2,000 per guest and ELITE at $2,500 per guest. Both are 10 days / 9 nights. International flights and personal expenses are not included unless expressly confirmed in the final itinerary.`,
    diasporaEyebrow:'Somali diaspora', diasporaTitle:'A service shaped around language, culture and small groups.',
    diasporaText:'English, Somali and Arabic support is built into the experience. You can choose your preferred language, tell us your group size and share an expected travel period before your final itinerary is confirmed.',
    readGuide:'Read the diaspora planning guide', questions:'Questions before you request?', essentials:'Start with the essentials.',
    flight:'Do I need confirmed flights?', flightAnswer:'No. You can provide an expected date or approximate travel period when you begin your request.',
    price:'What are the package prices?', priceAnswer:'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest.',
    start:'How do I start?', startAnswer:'Choose a journey, tell us how many people are travelling and submit your request. Groups are generally planned for 5–8 guests; smaller parties may be matched with compatible guests.',
    ready:'Ready to plan?', readyTitle:'Begin your journey request.', readyText:'Tell us where you are, who is travelling and the period you expect to travel.',
    explore:'Explore Umrah journeys', request:'Request your journey', how:'How it works',
    choose:'Choose your journey', chooseText:'Select SIGNATURE or ELITE.',
    group:'Choose your group', groupText:'Groups are generally planned for 5–8 guests. Smaller parties can still request a journey and may be matched with compatible guests.',
    period:'Share your period', periodText:'An expected travel date or approximate period is enough to start.',
    speak:'Speak with us', speakText:'We review your request and continue the details with you.'
  },
  so: {
    planning: 'Qorshaynta laga bilaabo', planningTitle: 'Jid cad oo ka bilaabma xiisaha ilaa safarka.',
    planningText: (country:string) => `ALHARAMAIN ELITE waxay siisaa Muslimiinta Soomaalida ku nool ${country} laba safar Cumro oo qiimahoodu cad yahay: SIGNATURE $2,000 qofkiiba iyo ELITE $2,500 qofkiiba. Labaduba waa 10 maalmood / 9 habeen. Duulimaadyada caalamiga ah iyo kharashaadka gaarka ah kuma jiraan haddii aan si cad loogu xaqiijin barnaamijka ugu dambeeya.`,
    diasporaEyebrow:'Qurba-joogta Soomaaliyeed', diasporaTitle:'Adeeg fahmaya luqadda, dhaqanka iyo kooxaha yaryar.',
    diasporaText:'Waxaan taageernaa English, Soomaali iyo Carabi. Waxaad dooran kartaa luqadda aad rabto, sheegtaa tirada kooxdaada, oo nala wadaagtaa muddada aad filayso ka hor inta aan la xaqiijin qorshaha ugu dambeeya.',
    readGuide:'Akhri hagaha qorshaynta qurbajoogta', questions:'Su’aalo ka hor codsiga?', essentials:'Ka bilow waxyaabaha muhiimka ah.',
    flight:'Ma u baahanahay duulimaad la xaqiijiyey?', flightAnswer:'Maya. Waxaad bixin kartaa taariikh la filayo ama muddo qiyaas ah markaad bilowdo codsiga.',
    price:'Waa maxay qiimaha safarradu?', priceAnswer:'SIGNATURE waa $2,000 qofkiiba, ELITE-na waa $2,500 qofkiiba.',
    start:'Sideen ku bilaabaa?', startAnswer:'Dooro safarka, noo sheeg tirada martida kula safreysa, kadibna dir codsiga. Haddii aad ka yar tihiin 5, waxaan kaala shaqayn karnaa in Group-ka lagu waafajiyo marti kale oo ku habboon.',
    ready:'Diyaar ma u tahay qorshaynta?', readyTitle:'Bilow codsiga safarkaaga.', readyText:'Noo sheeg meesha aad joogto, cidda safreysa iyo muddada aad filayso.',
    explore:'Sahami safarrada Cumrada', request:'Codso safarkaaga', how:'Sida ay u shaqeyso',
    choose:'Dooro safarkaaga', chooseText:'Dooro SIGNATURE ama ELITE.',
    group:'Dooro kooxdaada', groupText:'Group-ka guud ahaan waxaa loo qorsheeyaa 5–8 marti. Haddii aad ka yar tihiin, weli waad codsan kartaan, waxaana la eegi karaa in lagugu daro Group kale oo ku habboon.',
    period:'Sheeg muddadaada', periodText:'Taariikh la filayo ama muddo qiyaas ah ayaa ku filan bilowga.',
    speak:'Nala hadal', speakText:'Waxaan dib u eegaynaa codsigaaga, kadibna faahfaahinta kula sii wadaynaa.'
  },
  ar: {
    planning: 'التخطيط من', planningTitle: 'خط واضح من الاهتمام إلى الرحلة.',
    planningText: (country:string) => `تقدم ALHARAMAIN ELITE للمسلمين الصوماليين المقيمين في ${country} رحلتي عمرة ضمن مجموعات صغيرة وبأسعار واضحة: SIGNATURE بسعر 2,000 دولار للضيف وELITE بسعر 2,500 دولار للضيف. مدة كل رحلة 10 أيام و9 ليالٍ. الرحلات الدولية والمصاريف الشخصية غير مشمولة ما لم يتم تأكيدها صراحة في البرنامج النهائي.`,
    diasporaEyebrow:'الجالية الصومالية', diasporaTitle:'خدمة تراعي اللغة والثقافة والمجموعات الصغيرة.',
    diasporaText:'ندعم الإنجليزية والصومالية والعربية ضمن تجربة الرحلة. يمكنك اختيار لغتك المفضلة وتحديد عدد الضيوف ومشاركة الفترة المتوقعة للسفر قبل تأكيد البرنامج النهائي.',
    readGuide:'اقرأ دليل تخطيط العمرة للمغتربين', questions:'أسئلة قبل طلب الرحلة؟', essentials:'ابدأ بالأساسيات.',
    flight:'هل أحتاج إلى رحلة طيران مؤكدة؟', flightAnswer:'لا. يمكنك إدخال تاريخ متوقع أو فترة تقريبية عند بدء الطلب.',
    price:'ما أسعار الرحلات؟', priceAnswer:'SIGNATURE بسعر 2,000 دولار للضيف وELITE بسعر 2,500 دولار للضيف.',
    start:'كيف أبدأ؟', startAnswer:'اختر الرحلة وأخبرنا بعدد المسافرين ثم أرسل طلبك. يُخطط عادةً لمجموعات من 5 إلى 8 ضيوف، ويمكن مراجعة إمكانية ضم المجموعات الأصغر إلى مجموعة مناسبة.',
    ready:'هل أنت مستعد للتخطيط؟', readyTitle:'ابدأ طلب رحلتك.', readyText:'أخبرنا أين تقيم ومن سيسافر معك والفترة التي تتوقع السفر خلالها.',
    explore:'استكشف رحلات العمرة', request:'اطلب رحلتك', how:'كيف تعمل الرحلة',
    choose:'اختر رحلتك', chooseText:'اختر SIGNATURE أو ELITE.',
    group:'حدد مجموعتك', groupText:'يُخطط عادةً لمجموعات من 5 إلى 8 ضيوف. ويمكن للمجموعات الأصغر إرسال طلب، ثم نراجع إمكانية تنسيقها مع ضيوف مناسبين.',
    period:'شارك الفترة', periodText:'يكفي تاريخ متوقع أو فترة تقريبية للبدء.',
    speak:'تحدث معنا', speakText:'نراجع طلبك ونكمل التفاصيل معك مباشرة.'
  }
} as const;

export async function MarketLandingPage({market}:{market:Market}){
  const h = await headers();
  const rawLocale = h.get('x-he-locale');
  const locale: Locale = isLocale(rawLocale ?? undefined) ? (rawLocale as Locale) : defaultLocale;
  const t = copy[locale];
  const marketTitle = locale === 'so' ? market.localized.so.title : locale === 'ar' ? market.localized.ar.title : market.title;
  const marketIntro = locale === 'so' ? market.localized.so.intro : locale === 'ar' ? market.localized.ar.intro : market.intro;
  const durationText = locale === 'so' ? '10 maalmood / 9 habeen' : locale === 'ar' ? '10 أيام / 9 ليالٍ' : '10 days / 9 nights';
  const marketPath = localizedPath(`/umrah-from-${market.slug}`, locale);
  const requestHref = `${localizedPath('/request-journey', locale)}?source=market-${market.slug}`;
  const countryCode = market.countryCode === 'USA' ? 'USA' : market.countryCode === 'UK' ? 'UK' : market.countryCode;
  const europeCountryCodes = ['Sweden', 'Denmark', 'Netherlands', 'Finland', 'Norway', 'Germany', 'Italy'];
  const cityPages = (market.slug === 'europe' ? CITY_SEO.filter(city => europeCountryCodes.includes(city.countryCode)) : CITY_SEO.filter(city => city.countryCode === countryCode)).slice(0, 16);
  const marketGuideSlug = market.slug === 'uk' ? 'umrah-from-uk-for-somali-muslims' : market.slug === 'usa' ? 'umrah-from-usa-for-somali-muslims' : market.slug === 'canada' ? 'umrah-from-canada-for-somali-muslims' : market.slug === 'australia' ? 'umrah-from-australia-for-somali-muslims' : 'umrah-from-europe-for-somali-muslims';
  const pageUrl = `${SITE_URL}${marketPath}`;
  const breadcrumbHome = `${SITE_URL}${localizedPath('/', locale)}`;
  return <>
    <div>
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="container py-24 md:py-32">
          <div className="max-w-4xl">
            <div className="eyebrow">ALHARAMAIN ELITE · {market.countryCode}</div>
            <h1 className="serif mt-5 text-5xl leading-[.98] md:text-7xl">{marketTitle}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">{marketIntro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={localizedPath('/packages',locale)} className="btn bg-gold text-forest">{t.explore}</Link>
              <Link href={requestHref} className="btn border border-white/35 text-white">{t.request}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <div className="eyebrow">{t.planning} {market.country}</div>
              <h2 className="serif mt-3 text-4xl text-forest md:text-5xl">{t.planningTitle}</h2>
              <p className="mt-5 max-w-3xl leading-8 text-forest/65">{t.planningText(market.country)}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Link href={localizedPath('/packages/signature',locale)} className="card p-6 hover:border-gold"><div className="eyebrow">SIGNATURE</div><div className="serif mt-2 text-3xl text-forest">$2,000</div><p className="mt-2 text-sm text-forest/55">{locale==='ar'?'للضيف':locale==='so'?'qofkiiba':'per guest'} · {durationText}</p></Link>
                <Link href={localizedPath('/packages/elite',locale)} className="card p-6 hover:border-gold"><div className="eyebrow">ELITE</div><div className="serif mt-2 text-3xl text-forest">$2,500</div><p className="mt-2 text-sm text-forest/55">{locale==='ar'?'للضيف':locale==='so'?'qofkiiba':'per guest'} · {durationText}</p></Link>
              </div>
            </div>
            <aside className="card h-fit bg-[#f7f3ea] p-7">
              <div className="eyebrow">{t.how}</div>
              <ol className="mt-5 space-y-5">
                {[
                  ['01',t.choose,t.chooseText],
                  ['02',t.group,t.groupText],
                  ['03',t.period,t.periodText],
                  ['04',t.speak,t.speakText],
                ].map(([n,title,d])=><li key={n} className="border-b border-forest/10 pb-4"><div className="eyebrow">{n}</div><h3 className="mt-1 font-semibold text-forest">{title}</h3><p className="mt-1 text-sm leading-6 text-forest/55">{d}</p></li>)}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">{locale==='ar'?'دليل المدن':locale==='so'?'Hagaha Magaalooyinka':'City guides'}</div>
            <h2 className="serif mt-3 text-4xl text-forest md:text-5xl">{locale==='ar'?'العمرة من مدينتك':locale==='so'?'Cumro ka socota magaaladaada':'Umrah from your city'}</h2>
            <p className="mt-5 leading-8 text-forest/65">{locale==='ar'?'استكشف صفحة مدينتك للحصول على معلومات تخطيط أكثر تحديدًا.':locale==='so'?'Sahami bogga magaaladaada si aad u hesho macluumaad qorshayn oo gaar ah.':'Explore a city-specific planning page for more relevant local information.'}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cityPages.map(city=><Link key={city.slug} href={localizedPath(`/umrah-from-city/${city.slug}`,locale)} className="card p-5 hover:border-gold">
              <div className="eyebrow">{city.countryCode}</div>
              <div className="mt-2 font-semibold text-forest">{city.city}</div>
              <div className="mt-1 text-sm text-forest/55">{locale==='ar'?'دليل تخطيط العمرة':locale==='so'?'Hagaha qorshaynta Cumrada':'Umrah planning guide'}</div>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="section bg-[#f7f3ea]">
        <div className="container">
          <div className="max-w-3xl"><div className="eyebrow">{t.diasporaEyebrow}</div><h2 className="serif mt-3 text-4xl text-forest md:text-5xl">{t.diasporaTitle}</h2><p className="mt-5 leading-8 text-forest/65">{t.diasporaText}</p></div>
          <div className="mt-8 flex flex-wrap gap-3">{market.cities.map(c=><span key={c} className="rounded-full border border-forest/15 bg-white px-4 py-2 text-sm text-forest/70">{c}</span>)}</div>
          <Link href={localizedPath('/guides/'+marketGuideSlug,locale)} className="mt-7 inline-flex font-semibold text-gold">{t.readGuide} →</Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="max-w-3xl"><div className="eyebrow">{t.questions}</div><h2 className="serif mt-3 text-4xl text-forest">{t.essentials}</h2></div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="card p-6"><h3 className="font-semibold text-forest">{t.flight}</h3><p className="mt-2 text-sm leading-6 text-forest/60">{t.flightAnswer}</p></div>
            <div className="card p-6"><h3 className="font-semibold text-forest">{t.price}</h3><p className="mt-2 text-sm leading-6 text-forest/60">{t.priceAnswer}</p></div>
            <div className="card p-6"><h3 className="font-semibold text-forest">{t.start}</h3><p className="mt-2 text-sm leading-6 text-forest/60">{t.startAnswer}</p></div>
          </div>
          <div className="mt-10 rounded-[28px] bg-forest p-8 text-white md:p-10"><div className="eyebrow">{t.ready}</div><h2 className="serif mt-3 text-4xl">{t.readyTitle}</h2><p className="mt-4 max-w-2xl leading-7 text-white/70">{t.readyText}</p><Link href={requestHref} className="btn mt-7 bg-gold text-forest">{t.request}</Link></div>
        </div>
      </section>
    </div>

    <Script id="market-webpage-schema" type="application/ld+json">{JSON.stringify({
      '@context':'https://schema.org','@type':'WebPage','name':marketTitle,'description':marketIntro,'url':pageUrl,'inLanguage':locale,
      'about':{'@type':'Service','name':locale==='ar'?'تخطيط رحلة العمرة':locale==='so'?'Qorshaynta Safarka Cumrada':'Umrah Journey Planning','areaServed':market.slug === 'europe' ? {'@type':'Place','name':'Europe'} : {'@type':'Country','name':market.country}},
      'isPartOf':{'@type':'WebSite','name':'ALHARAMAIN ELITE','url':SITE_URL}
    })}</Script>
    <Script id="market-breadcrumb-schema" type="application/ld+json">{JSON.stringify({
      '@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
        {'@type':'ListItem','position':1,'name':locale==='ar'?'الرئيسية':locale==='so'?'Bogga Hore':'Home','item':breadcrumbHome},
        {'@type':'ListItem','position':2,'name':market.metaTitle,'item':pageUrl}
      ]
    })}</Script>
  </>;
}
