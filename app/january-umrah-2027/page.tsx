import Link from 'next/link';
import Image from 'next/image';
import {headers} from 'next/headers';
import type {Metadata} from 'next';
import {defaultLocale,isLocale} from '@/lib/i18n';
import {SEO_PAGES,SITE_URL,localizedMetadata,localizedPath} from '@/lib/seo';

export const dynamic='force-dynamic';

export async function generateMetadata():Promise<Metadata>{
  const raw=(await headers()).get('x-he-locale');
  const locale=raw==='so'||raw==='ar'?raw:'en';
  return localizedMetadata('/january-umrah-2027',locale,SEO_PAGES['/january-umrah-2027']);
}

const content={
 en:{
  eyebrow:'JANUARY 2027 · SOMALI UMRAH JOURNEY',
  title:'A meaningful Umrah journey for Somali Muslims abroad.',
  intro:'A thoughtfully arranged 13-day / 12-night journey for Somali families and travellers living in the USA, UK, Canada, Europe and Australia.',
  price:'$2,450',per:'per guest',duration:'13 days / 12 nights',flights:'International flights are not included',
  includedTitle:'Your January Special includes',
  included:['Premium accommodation in Makkah and Madinah','Daily breakfast','Private Hyundai Staria arranged for the group for included journey movements','Makkah and Madinah Ziyarat','A Jeddah experience, including Somali-market shopping where scheduled in the confirmed itinerary','SIM card with internet','Journey coordination and support','Saudi tourist visa application arrangements, subject to eligibility and official approval','Travel health insurance, subject to policy terms, limits and exclusions'],
  timingTitle:'January 2027 departure dates',
  timing:'Planned departures: January 1, 5, 10, 15 and 20, 2027. Select your preferred date in the request form. Final availability is confirmed by our team.',
  processTitle:'A request is the first step',
  process:'Submitting a journey request does not confirm a booking, issue a flight ticket or guarantee visa approval. Our team will review your details, check the arrangements and contact you before any booking is confirmed.',
  cta:'Request the January journey',secondary:'View the journey details',
  note:'The final itinerary and included arrangements are confirmed with each guest before payment and booking confirmation.'
 },
 so:{
  eyebrow:'JANAAYO 2027 · SAFARKA CUMRADA EE SOOMAALIDA',
  title:'Safar Cumro oo qiimo leh oo loogu talagalay Muslimiinta Soomaaliyeed ee dibadda ku nool.',
  intro:'Safar si taxaddar leh loo qorsheeyay oo ah 13 maalmood iyo 12 habeen, kuna habboon qoysaska iyo dadka Soomaaliyeed ee ku nool USA, UK, Canada, Yurub iyo Australia.',
  price:'$2,450',per:'qofkiiba',duration:'13 maalmood / 12 habeen',flights:'Duulimaadyada caalamiga ah kuma jiraan',
  includedTitle:'Waxa ku jira Safarka Gaarka ah ee Janaayo',
  included:['Hoteello heer sare ah oo ku yaal Makkah iyo Madiinah','Quraac maalinle ah','Hyundai Staria gaar ah oo kooxda loogu diyaariyo dhaqdhaqaaqyada safarka ee ku jira barnaamijka','Ziyaaro Makkah iyo Madiinah','Khibradda Jeddah, oo ay ku jirto booqashada Suuqa Soomaalida marka lagu daro jadwalka la xaqiijiyay','SIM card leh internet','Isku-duwid iyo taageero inta safarka lagu jiro','Diyaarinta codsiga fiisaha dalxiiska Sacuudiga, iyadoo ku xiran u-qalmitaanka iyo oggolaanshaha rasmiga ah','Caymiska caafimaadka safarka, iyadoo la raacayo shuruudaha, xaddidaadaha iyo waxyaabaha ka reeban caymiska'],
  timingTitle:'Taariikhaha bixitaanka ee Janaayo 2027',
  timing:'Taariikhaha qorshaysan waa 1, 5, 10, 15 iyo 20 Janaayo 2027. Ka dooro taariikhda aad doorbidayso foomka codsiga. Kooxdayadu waxay xaqiijin doontaa helitaanka ugu dambeeya.',
  processTitle:'Codsigu waa tallaabada koowaad',
  process:'Dirista codsiga safarku ma xaqiijinayso booking, ma soo saarayso tigidh duulimaad, mana dammaanad qaaddo fiiso. Kooxdayadu waxay dib u eegaysaa faahfaahintaada, hubinaysaa qabanqaabada, kadibna way kula soo xiriiraysaa ka hor xaqiijinta booking-ka.',
  cta:'Codso safarka Janaayo',secondary:'Eeg faahfaahinta safarka',
  note:'Jadwalka ugu dambeeya iyo adeegyada ku jira waxaa marti kasta lala xaqiijinayaa ka hor lacag-bixinta iyo xaqiijinta booking-ka.'
 },
 ar:{
  eyebrow:'يناير 2027 · رحلة عمرة للمسلمين الصوماليين',
  title:'رحلة عمرة هادفة للمسلمين الصوماليين المقيمين في الخارج.',
  intro:'رحلة مدروسة لمدة 13 يومًا و12 ليلة للعائلات والمسافرين الصوماليين المقيمين في الولايات المتحدة والمملكة المتحدة وكندا وأوروبا وأستراليا.',
  price:'2,450 دولارًا',per:'للضيف الواحد',duration:'13 يومًا / 12 ليلة',flights:'الرحلات الدولية غير مشمولة',
  includedTitle:'يشمل عرض يناير الخاص',
  included:['إقامة راقية في مكة والمدينة','إفطار يومي','سيارة Hyundai Staria خاصة بالمجموعة للتنقلات الواردة في البرنامج','زيارات مكة والمدينة','تجربة جدة، بما فيها التسوق في السوق الصومالي عند إدراجه في البرنامج المؤكد','شريحة اتصال مع إنترنت','تنسيق ودعم طوال الرحلة','ترتيبات طلب التأشيرة السياحية السعودية وفق الأهلية والموافقة الرسمية','تأمين صحي للسفر وفق شروط الوثيقة وحدود التغطية والاستثناءات'],
  timingTitle:'مواعيد الانطلاق في يناير 2027',
  timing:'مواعيد الانطلاق المخططة: 1 و5 و10 و15 و20 يناير 2027. اختر الموعد المناسب في نموذج الطلب، ويؤكد فريقنا التوافر النهائي.',
  processTitle:'الطلب هو الخطوة الأولى',
  process:'إرسال طلب الرحلة لا يعني تأكيد الحجز أو إصدار تذكرة طيران أو ضمان الموافقة على التأشيرة. سيراجع فريقنا التفاصيل ويتحقق من الترتيبات ويتواصل معك قبل تأكيد أي حجز.',
  cta:'اطلب رحلة يناير',secondary:'عرض تفاصيل الرحلة',
  note:'يتم تأكيد البرنامج النهائي والخدمات المشمولة مع كل ضيف قبل الدفع وتأكيد الحجز.'
 }
} as const;

export default async function JanuaryUmrah2027(){
 const raw=(await headers()).get('x-he-locale');
 const locale=isLocale(raw??undefined)?(raw??defaultLocale) as 'en'|'so'|'ar':defaultLocale;
 const t=content[locale];
 const requestUrl=localizedPath('/request-journey',locale)+'?package=elite&source=january-2027';
 const structuredData={'@context':'https://schema.org','@type':'Service','name':'January 2027 Umrah Special for Somali Muslims','serviceType':'Umrah travel package','provider':{'@type':'TravelAgency','name':'ALHARAMAIN ELITE','url':SITE_URL},'description':'13 days / 12 nights, USD 2,450 per guest. ELITE-level accommodation and private Hyundai Staria group transport. International flights are not included.','offers':{'@type':'Offer','price':'2450','priceCurrency':'USD','description':'Per guest; international flights excluded.'}};
 return <main>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}} />
  <section className="relative overflow-hidden bg-forest text-white">
   <Image src="https://images.pexels.com/photos/18360295/pexels-photo-18360295.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="" fill priority sizes="100vw" className="object-cover opacity-20"/>
   <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/95 to-forest/75"/>
   <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,162,39,.24),transparent_42%)]"/>
   <div className="container relative py-20 md:py-28">
    <div className="max-w-4xl">
     <div className="eyebrow text-gold">{t.eyebrow}</div>
     <h1 className="serif mt-5 text-5xl leading-tight md:text-7xl">{t.title}</h1>
     <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{t.intro}</p>
     <div className="mt-8 flex flex-wrap items-end gap-5">
      <div><div className="serif text-5xl text-gold">{t.price}</div><div className="mt-1 text-sm text-white/65">{t.per}</div></div>
      <div className="text-sm text-white/75">{t.duration}<br/>{t.flights}</div>
     </div>
     <div className="mt-9 flex flex-wrap gap-3">
      <Link href={requestUrl} className="btn bg-gold text-forest">{t.cta}</Link>
      <a href="#included" className="btn border border-white/30 text-white">{t.secondary}</a>
     </div>
    </div>
   </div>
  </section>
  <section id="included" className="section bg-ivory">
   <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
    <div><div className="eyebrow">ALHARAMAIN ELITE</div><h2 className="serif mt-3 text-4xl text-forest md:text-5xl">{t.includedTitle}</h2></div>
    <div className="grid gap-3 sm:grid-cols-2">
     {t.included.map((item,i)=><div key={i} className="flex gap-3 rounded-2xl border border-forest/10 bg-white p-5 text-sm leading-6 text-forest/75"><span className="mt-1 text-gold">✓</span><span>{item}</span></div>)}
    </div>
   </div>
  </section>
  <section className="section">
   <div className="container grid gap-6 md:grid-cols-2">
    <div className="card p-7 md:p-9"><div className="eyebrow">{t.timingTitle}</div><p className="mt-4 leading-7 text-forest/65">{t.timing}</p></div>
    <div className="card p-7 md:p-9"><div className="eyebrow">{t.processTitle}</div><p className="mt-4 leading-7 text-forest/65">{t.process}</p></div>
   </div>
   <div className="container mt-6"><div className="rounded-2xl bg-forest p-6 text-white md:p-8"><p className="leading-7 text-white/75">{t.note}</p><Link href={requestUrl} className="btn mt-6 bg-gold text-forest">{t.cta}</Link></div></div>
  </section>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Service','name':'January 2027 Umrah Special for Somali Muslims','description':'A 13-day / 12-night January Umrah journey for Somali Muslims abroad, with ELITE-level accommodation and private Hyundai Staria group transport. International flights are not included.','provider':{'@type':'Organization','name':'ALHARAMAIN ELITE','url':SITE_URL},'offers':{'@type':'Offer','price':'2450','priceCurrency':'USD','url':SITE_URL+'/january-umrah-2027'}})}} />
 </main>;
}
