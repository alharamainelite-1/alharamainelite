import Link from 'next/link';
import Image from 'next/image';
import {notFound,redirect} from 'next/navigation';
import {headers} from 'next/headers';
import {packages} from '@/lib/site';
import {defaultLocale,isLocale} from '@/lib/i18n';
import type {Metadata} from 'next';
import { SEO_PAGES, SITE_URL, localizedMetadata, localizedPath } from '@/lib/seo';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import ItineraryAccordion from '@/components/ItineraryAccordion';
import {Check, Hotel, Utensils, Car, MapPinned, Smartphone, Headphones, Plane, Globe2, ShieldCheck} from 'lucide-react';

export const dynamic='force-dynamic';
export const revalidate=0;

function riyadhToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}

const hero='https://images.pexels.com/photos/32839113/pexels-photo-32839113.jpeg?auto=compress&cs=tinysrgb&w=2200';

export async function generateMetadata({params}:{params:Promise<{slug:string}>}): Promise<Metadata> {
  const {slug}=await params;
  if(slug==='signature') return {robots:{index:false,follow:true}};
  const path=`/packages/${slug}`;
  const base=SEO_PAGES[path];
  if(!base) return {};
  const h=await headers();
  const localeHeader=h.get('x-he-locale');
  const locale=localeHeader==='so'||localeHeader==='ar'?localeHeader:'en';
  return localizedMetadata(path,locale,base);
}

const labels={
  en:{
    included:'What your journey includes',
    includedIntro:'Everything below is arranged as part of your confirmed journey, so you know exactly what you are paying for.',
    coreTitle:'Included in this journey',
    eliteTitle:'January Special — group transport',
    not:'Not included',
    notIntro:'International flights, personal expenses and any service not expressly confirmed in your final itinerary are not included.',
    ready:'Ready when you are',
    request:'Request this journey',
    compare:'Compare journeys',
    duration:'13 days / 12 nights',
    flights:'International flights are not included',
    eliteHotel:'Luxury hotels in Makkah & Madinah',
    eliteHotelDesc:'A higher accommodation level in Makkah and Madinah, confirmed in your final itinerary.',
    features:[
      ['Premium hotels in Makkah & Madinah','Comfortable, carefully selected accommodation for your stay.'],
      ['Daily breakfast','Breakfast included throughout the journey according to the confirmed hotel arrangement.'],
      ['Private transport','Private transport is arranged for transfers, Ziyarat and journey activities listed in your confirmed itinerary.'],
      ['Makkah & Madinah ziyarat','Guided ziyarat to selected sites in the two Holy Cities as planned in your journey.'],
      ['Jeddah experience','A curated Jeddah experience, including cultural and shopping time where included in your itinerary.'],
      ['SIM card with internet','A SIM card with internet to help you stay connected during your journey.'],
      ['Journey support','Personal coordination and support throughout the planning and confirmed journey.'],
      ['Saudi tourist visa','Our team arranges the Saudi tourist visa application and follows it through, subject to eligibility and government approval.'],
      ['Travel health insurance','Travel health insurance arranged for your journey, subject to the policy terms, limits and exclusions.']
    ],
    eliteExtra:[['Private Hyundai Staria for the group','A private group vehicle is arranged for included journey movements.']],
    notList:['International flights','Personal expenses','Services not expressly confirmed in the final itinerary']
  },
  so:{
    included:'Waxa safarkaagu ku jiro',
    includedIntro:'Wax kasta oo hoos ku qoran waxaa lagu diyaarinayaa safarkaaga la xaqiijiyay, si aad si cad u ogaato waxa qiimahaagu daboolayo.',
    coreTitle:'Waxa safarkaaga ku jira',
    eliteTitle:'Safarka gaarka ah ee Janaayo — gaadiidka kooxda',
    not:'Kuma jiraan',
    notIntro:'Duulimaadyada caalamiga ah, kharashaadka gaarka ah iyo adeeg kasta oo aan si cad loogu xaqiijin jadwalka ugu dambeeya kuma jiraan qiimaha safarka.',
    ready:'Markaad diyaar tahay',
    request:'Codso safarkan',
    compare:'Is barbar dhig safarrada',
    duration:'13 maalmood / 12 habeen',
    flights:'Duulimaadyada caalamiga ah kuma jiraan',
    eliteHotel:'Hoteello luxury ah oo ku yaal Makkah iyo Madiinah',
    eliteHotelDesc:'Hoy heer sare ah oo Makkah iyo Madiinah ah, sida lagu xaqiijiyo jadwalka ugu dambeeya.',
    features:[
      ['Hoteello heer sare ah oo Makkah iyo Madiinah ah','Hoy raaxo leh oo si taxaddar leh loo doortay muddada safarkaaga.'],
      ['Quraac maalinle ah','Quraac maalinle ah sida lagu xaqiijiyay qorshaha hoteelka.'],
      ['Gaadiid gaar ah','Gaadiid gaar ah ayaa loo qorsheeyaa wareejinta, Ziyaraat-ka iyo hawlaha ku jira jadwalka safarkaaga la xaqiijiyay.'],
      ['Ziyaraat Makkah iyo Madiinah','Ziyaraat hagitaan leh oo lagu booqdo goobaha la qorsheeyay ee labada magaalo ee barakeysan.'],
      ['Khibradda Jeddah','Khibrad Jeddah oo la qorsheeyay, oo ay ku jiraan dhaqan iyo dukaamaysi marka ay ku jiraan barnaamijka.'],
      ['SIM internet leh','SIM internet leh si aad ula xiriirto dadkaaga inta safarka lagu jiro.'],
      ['Taageerada safarka','Xiriir iyo taageero qofeed inta lagu jiro qorsheynta iyo safarka la xaqiijiyay.'],
      ['Fiisaha dalxiiska Sacuudiga','Kooxdayadu waxay kuu diyaarinaysaa codsiga fiisaha dalxiiska waxayna la soconaysaa habraaciisa, iyadoo ku xiran u-qalmitaanka iyo oggolaanshaha dowladda.'],
      ['Caymiska caafimaadka safarka','Caymis caafimaad oo safarkaaga loo diyaariyo, iyadoo la raacayo shuruudaha, xaddidaadaha iyo waxyaabaha ka reeban ee caymiska.']
    ],
    eliteExtra:[['Hyundai Staria gaar ah oo kooxda loo diyaariyay','Gaari gaar ah ayaa kooxda loogu diyaarinayaa dhaqdhaqaaqyada ku jira safarka.']],
    notList:['Duulimaadyada caalamiga ah','Kharashaadka gaarka ah','Adeegyada aan si cad loogu xaqiijin jadwalka ugu dambeeya']
  },
  ar:{
    included:'ما الذي تتضمنه رحلتك؟',
    includedIntro:'كل ما يلي يتم ترتيبه ضمن رحلتك المؤكدة، لتعرف بوضوح ما يشمله السعر.',
    coreTitle:'مشمول في هذه الرحلة',
    eliteTitle:'عرض يناير الخاص — تنقلات المجموعة',
    not:'غير مشمول',
    notIntro:'لا تشمل الأسعار الرحلات الدولية والمصاريف الشخصية وأي خدمة لم يتم تأكيدها صراحة في برنامج الرحلة النهائي.',
    ready:'عندما تكون مستعدًا',
    request:'اطلب هذه الرحلة',
    compare:'مقارنة الرحلات',
    duration:'13 يومًا / 12 ليلة',
    flights:'الرحلات الدولية غير مشمولة',
    eliteHotel:'فنادق فاخرة في مكة والمدينة',
    eliteHotelDesc:'مستوى إقامة أعلى في مكة والمدينة، وفق ما يتم تأكيده في برنامج رحلتك النهائي.',
    features:[
      ['فنادق راقية في مكة والمدينة','إقامة مريحة يتم اختيارها بعناية طوال الرحلة.'],
      ['وجبة إفطار يومية','وجبة إفطار يومية وفق ترتيب الفندق المؤكد.'],
      ['تنقلات خاصة','تُرتَّب تنقلات خاصة للانتقالات والزيارات والأنشطة الواردة في برنامج رحلتك المؤكد.'],
      ['زيارات مكة والمدينة','زيارات بإرشاد إلى مواقع مختارة في المدينتين المقدستين وفق البرنامج.'],
      ['تجربة جدة','تجربة مختارة في جدة تشمل الثقافة والتسوق حيث يتم تضمينها في البرنامج.'],
      ['شريحة إنترنت','شريحة اتصال مع إنترنت لتبقى على تواصل خلال الرحلة.'],
      ['دعم ومساندة الرحلة','تنسيق ودعم شخصي خلال مرحلة التخطيط والرحلة المؤكدة.'],
      ['التأشيرة السياحية السعودية','يتولى فريقنا ترتيب طلب التأشيرة السياحية السعودية ومتابعته، وفق أهلية الضيف وموافقة الجهات المختصة.'],
      ['التأمين الصحي للسفر','نرتب التأمين الصحي للرحلة وفق شروط الوثيقة وحدود التغطية والاستثناءات.']
    ],
    eliteExtra:[['سيارة Hyundai Staria خاصة بالمجموعة','يتم تخصيص سيارة خاصة بالمجموعة للتنقلات المشمولة في برنامج الرحلة.']],
    notList:['الرحلات الدولية','المصاريف الشخصية','الخدمات غير المؤكدة صراحة في البرنامج النهائي']
  }
} as const;


type ItineraryDay=[string,string,string,string,string];
type ItineraryCopy={available:string;eyebrow:string;title:string;intro:string;summary:string[];transportTitle:string;transportText:string;vehicleTitle:string;vehicleText:string;days:ItineraryDay[];clarity:string};

const itineraryCopy:Record<'en'|'so'|'ar',ItineraryCopy>={
  en:{
    available:'Available departures',
    eyebrow:'YOUR 13-DAY JOURNEY',title:'From Makkah to Madinah',intro:'Six nights in Makkah, including a Jeddah day experience, followed by six nights in Madinah.',
    summary:['6 NIGHTS · MAKKAH','JEDDAH EXPERIENCE','6 NIGHTS · MADINAH'],
    transportTitle:'Private transport for included journey movements',
    transportText:'A private Hyundai Staria is arranged for the group for included transfers, Ziyarat, local movements and the Jeddah Experience listed in your confirmed itinerary.',
    vehicleTitle:'PRIVATE HYUNDAI STARIA FOR THE GROUP',
    vehicleText:'Private group transport for the included journey movements in the confirmed itinerary.',
    days:[
      ['Arrival in Makkah','Airport welcome and assistance','Private transport to Makkah','Hotel check-in and rest','Makkah'],
      ['Umrah','Umrah arrangements and guidance','Time for worship and personal rest','Journey team support','Makkah'],
      ['Makkah Programme','Planned Makkah visits and Ziyarat','Private transport for included movements','Time for worship and reflection','Makkah'],
      ['Makkah Programme','Further Ziyarat and journey activities','Private transport','Personal worship and rest','Makkah'],
      ['Makkah Programme','Final full day in Makkah','Private transport for included activities','Prepare for the Jeddah Experience','Makkah'],
      ['Jeddah Experience','Travel from Makkah to Jeddah','Somali Market, shopping and selected cultural stops','Return to Makkah in the evening','Jeddah → Makkah'],
      ['Makkah → Madinah','Prepare and depart from Makkah','Private Hyundai Staria for the group','Hotel check-in and rest in Madinah','Makkah → Madinah'],
      ['Madinah Programme','Visit Masjid an-Nabawi and planned Ziyarat','Private transport for included movements','Time for worship and reflection','Madinah'],
      ['Madinah Programme','Continue planned Madinah visits','Private transport for included movements','Personal worship and rest','Madinah'],
      ['Madinah Programme','Further planned visits and time for worship','Private group transport for included movements','Personal rest','Madinah'],
      ['Madinah at Leisure','A balanced day for worship and personal time','Private group transport if listed in the itinerary','Prepare for departure','Madinah'],
      ['Final Madinah Day','Last full day in Madinah','Personal worship and final arrangements','Prepare for hotel check-out','Madinah'],
      ['Departure','Hotel check-out','Private Hyundai Staria for the group to Jeddah Airport','End of the journey','Madinah → Jeddah Airport']
    ],
    clarity:'Daily timings and activity order may be adjusted when needed for local or operational circumstances. The final confirmed itinerary takes priority.'
  },
  so:{
    available:'Taariikhaha la heli karo',
    eyebrow:'SAFARKA 13 MAALMOOD',title:'Makkah ilaa Madiinah',intro:'Lix habeen Makkah oo ay ku jirto booqashada Jeddah, kadib lix habeen Madiinah.',
    summary:['6 HABEEN · MAKKAH','KHIBRADDA JEDDAH','6 HABEEN · MADIINAH'],
    transportTitle:'Gaadiid gaar ah oo loogu talagalay dhaqdhaqaaqyada ku jira safarka',
    transportText:'Hyundai Staria gaar ah ayaa kooxda loogu diyaarinayaa wareejinta, Ziyaraat-ka, dhaqdhaqaaqyada gudaha iyo Khibradda Jeddah ee ku jira jadwalka safarkaaga la xaqiijiyay.',
    vehicleTitle:'HYUNDAI STARIA GAAR U AH KOXDA',
    vehicleText:'Gaadiid gaar ah oo kooxda loogu diyaariyay dhaqdhaqaaqyada ku jira jadwalka safarka.',
    days:[
      ['Imaatinka Makkah','Soo dhoweyn iyo caawimo garoonka','Gaadiid gaar ah oo Makkah lagu aado','Gelitaanka hoteelka iyo nasasho','Makkah'],
      ['Cumro','Qorshaynta iyo hagidda Cumrada','Waqti cibaado iyo nasasho','Taageerada kooxda safarka','Makkah'],
      ['Barnaamijka Makkah','Booqashooyin iyo Ziyaraat la qorsheeyay','Gaadiid gaar ah','Waqti cibaado iyo fikir','Makkah'],
      ['Barnaamijka Makkah','Ziyaraat iyo hawlo safar oo dheeraad ah','Gaadiid gaar ah','Cibaado iyo nasasho','Makkah'],
      ['Barnaamijka Makkah','Maalinta ugu dambeysa ee buuxda Makkah','Gaadiid gaar ah','U diyaar garowga Khibradda Jeddah','Makkah'],
      ['Khibradda Jeddah','Makkah → Jeddah','Suuqa Soomaalida, dukaamaysi iyo goobo dhaqan oo la doortay','Fiidkii Makkah ku soo laabasho','Jeddah → Makkah'],
      ['Makkah → Madiinah','U diyaar garowga iyo ka bixitaanka Makkah','Hyundai Staria gaar ah oo kooxda loo diyaariyay','Gelitaanka hoteelka iyo nasasho Madiinah','Makkah → Madiinah'],
      ['Barnaamijka Madiinah','Booqashada Masjidka Nabiga iyo Ziyaraat la qorsheeyay','Gaadiid gaar ah','Waqti cibaado iyo fikir','Madiinah'],
      ['Barnaamijka Madiinah','Sii wadista booqashooyinka Madiinah','Gaadiid gaar ah','Cibaado iyo nasasho','Madiinah'],
      ['Barnaamijka Madiinah','Booqashooyin dheeraad ah iyo waqti cibaado','Gaadiid gaar ah oo hawlaha ku jira','Nasasho qofeed','Madiinah'],
      ['Nasasho Madiinah','Maalin dheellitiran oo cibaado iyo waqti qofeed ah','Gaadiid gaar ah haddii jadwalku ku daro','U diyaar garowga bixitaanka','Madiinah'],
      ['Maalinta ugu dambeysa Madiinah','Maalinta buuxda ee ugu dambeysa Madiinah','Cibaado iyo qabanqaabada ugu dambeysa','U diyaar garowga ka bixitaanka hoteelka','Madiinah'],
      ['Bixitaanka','Ka bixitaanka hoteelka','Hyundai Staria gaar ah oo kooxda u qaadaya Madaarka Jeddah','Dhammaadka safarka','Madiinah → Madaarka Jeddah']
    ],
    clarity:'Waqtiyada iyo kala horreynta hawlaha waa la beddeli karaa marka loo baahdo sababo maxalli ama hawlgal. Jadwalka ugu dambeeya ee la xaqiijiyay ayaa mudnaanta leh.'
  },
  ar:{
    available:'مواعيد الانطلاق المتاحة',
    eyebrow:'رحلتك لمدة 13 يومًا',title:'من مكة إلى المدينة',intro:'ست ليالٍ في مكة تتخللها زيارة جدة، ثم ست ليالٍ في المدينة المنورة.',
    summary:['6 ليالٍ · مكة','تجربة جدة','6 ليالٍ · المدينة'],
    transportTitle:'تنقلات خاصة للأنشطة المدرجة ضمن الرحلة',
    transportText:'يتم تخصيص سيارة Hyundai Staria خاصة بالمجموعة للانتقالات والزيارات والتنقلات المحلية وتجربة جدة الواردة في برنامج الرحلة المؤكد.',
    vehicleTitle:'سيارة Hyundai Staria خاصة بالمجموعة',
    vehicleText:'تنقلات خاصة بالمجموعة للحركات المشمولة في برنامج الرحلة المؤكد.',
    days:[
      ['الوصول إلى مكة','استقبال ومساعدة في المطار','تنقلات خاصة إلى مكة','تسجيل الدخول إلى الفندق والراحة','مكة'],
      ['العمرة','ترتيب العمرة والإرشاد','وقت للعبادة والراحة الشخصية','دعم فريق الرحلة','مكة'],
      ['برنامج مكة','الزيارات والزيارات الدينية المخطط لها','تنقلات خاصة للأنشطة المدرجة','وقت للعبادة والتأمل','مكة'],
      ['برنامج مكة','زيارات وأنشطة إضافية ضمن الرحلة','تنقلات خاصة','وقت شخصي للعبادة والراحة','مكة'],
      ['برنامج مكة','آخر يوم كامل في مكة','تنقلات خاصة للأنشطة المدرجة','الاستعداد لتجربة جدة','مكة'],
      ['تجربة جدة','الانتقال من مكة إلى جدة','السوق الصومالي والتسوق ومواقع ثقافية مختارة','العودة إلى مكة مساءً','جدة → مكة'],
      ['مكة → المدينة','الاستعداد والمغادرة من مكة','سيارة Hyundai Staria خاصة بالمجموعة','تسجيل الدخول والراحة في المدينة','مكة → المدينة'],
      ['برنامج المدينة','زيارة المسجد النبوي والزيارات المخطط لها','تنقلات خاصة للأنشطة المدرجة','وقت للعبادة والتأمل','المدينة'],
      ['برنامج المدينة','استكمال الزيارات المخطط لها','تنقلات خاصة للأنشطة المدرجة','وقت شخصي للعبادة والراحة','المدينة'],
      ['برنامج المدينة','زيارات إضافية ووقت للعبادة','تنقلات خاصة للأنشطة المدرجة','راحة شخصية','المدينة'],
      ['وقت حر في المدينة','يوم متوازن للعبادة والوقت الشخصي','تنقلات خاصة إذا وردت في البرنامج','الاستعداد للمغادرة','المدينة'],
      ['اليوم الأخير في المدينة','آخر يوم كامل في المدينة','العبادة والترتيبات النهائية','الاستعداد لمغادرة الفندق','المدينة'],
      ['المغادرة','تسجيل الخروج من الفندق','سيارة Hyundai Staria خاصة بالمجموعة إلى مطار جدة','نهاية الرحلة','المدينة → مطار جدة']
    ],
    clarity:'قد يتم تعديل الأوقات وترتيب الأنشطة عند الحاجة بسبب الظروف المحلية أو التشغيلية. ويكون البرنامج النهائي المؤكد هو المرجع.'
  }
};

function departureLabel(date:string,locale:string){
  return new Intl.DateTimeFormat(locale==='ar'?'ar-SA':locale==='so'?'so-SO':'en-US',{day:'numeric',month:'short',year:'numeric'}).format(new Date(date+'T12:00:00Z'));
}

export default async function PackagePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const raw=(await headers()).get('x-he-locale');
  const l=isLocale(raw ?? undefined)?(raw ?? defaultLocale) as 'en' | 'so' | 'ar':defaultLocale;
  if(slug==='signature') redirect(localizedPath('/packages',l));
  const p=packages[slug as 'signature'|'elite'];
  if(!p) notFound();
  const t=labels[l];
  const includedFeatures=slug==='elite'?[[t.eliteHotel,t.eliteHotelDesc] as const,...t.features.slice(1)]:t.features;
  const positioning=l==='ar'
    ? (slug==='elite'?'مستوى إقامة أعلى مع سيارة Hyundai Staria خاصة بالمجموعة للتنقلات المشمولة.':'راحة راقية وتجربة عمرة متكاملة، مرتبة بعناية للمجموعات الصغيرة.')
    : l==='so'
      ? (slug==='elite'?'Heer sare oo hoy ah iyo Hyundai Staria gaar ah oo kooxda loogu diyaariyay dhaqdhaqaaqyada safarka.':'Raaxo heer sare ah iyo safar Cumro oo dhammaystiran, si taxaddar leh loogu diyaariyay kooxo yaryar.')
      : p.positioning;
  const itinerary=itineraryCopy[l];
  let departures:any[]=[];
  try{
    const {data}=await getSupabaseAdmin().from('departures').select('id,departure_date,status').is('seasonal_key',null).eq('status','OPEN').eq('request_enabled',true).not('package_id','is',null).in('departure_date',['2027-01-01','2027-01-05','2027-01-10','2027-01-15','2027-01-20']).gte('departure_date',riyadhToday()).order('departure_date',{ascending:true});
    departures=(data||[]).slice(0,8);
  }catch{departures=[]}
  const icons=[Hotel,Utensils,Car,MapPinned,MapPinned,Smartphone,Headphones,Globe2,ShieldCheck] as const;

  const packagePath = localizedPath(`/packages/${slug}`, l);
  const packageUrl = `${SITE_URL}${packagePath}`;
  const packageName = l === 'ar'
    ? `رحلة عمرة ${p.name}`
    : l === 'so'
      ? `Safarka Cumrada ${p.name}`
      : `${p.name} Umrah Journey`;

  // These pages describe a travel service requested and confirmed by our team,
  // not a retail product checkout. Use Service/Offer, not Product markup.
  const packageSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${packageUrl}#service`,
    name: packageName,
    serviceType: l === 'ar' ? 'باقة رحلة عمرة' : l === 'so' ? 'Xirmada safarka Cumrada' : 'Umrah travel package',
    description: positioning,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: ['United Kingdom', 'United States', 'Canada', 'Europe', 'Australia'],
    offers: {
      '@type': 'Offer',
      name: packageName,
      priceCurrency: 'USD',
      price: p.price,
      url: packageUrl,
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: l === 'ar' ? 'الرئيسية' : l === 'so' ? 'Bogga Hore' : 'Home', item: `${SITE_URL}${localizedPath('/', l)}` },
      { '@type': 'ListItem', position: 2, name: l === 'ar' ? 'الباقات' : l === 'so' ? 'Xirmooyinka' : 'Packages', item: `${SITE_URL}${localizedPath('/packages', l)}` },
      { '@type': 'ListItem', position: 3, name: p.name, item: packageUrl },
    ],
  };

  return <div>
    <section className='relative overflow-hidden bg-forest text-white'>
      <Image src={hero} alt='Makkah' fill priority className='object-cover opacity-30' sizes='100vw'/>
      <div className='absolute inset-0 bg-forest/80'/>
      <div className='container relative py-28 md:py-32'>
        <div className='eyebrow'>{p.name}</div>
        <h1 className='serif mt-4 text-7xl'>{p.name}</h1>
        <div className='mt-6 flex items-end gap-3'>
          <span className='serif text-6xl text-gold'>{'$'+p.price.toLocaleString()}</span>
          <span className='pb-2 text-white/60'>{l==='ar'?'/ ضيف':l==='so'?'/ marti':'/ guest'}</span>
        </div>
        <p className='mt-6 max-w-2xl text-lg leading-8 text-white/75'>{positioning}</p>
        <p className='mt-3 text-sm text-white/55'>{t.duration} · {t.flights}</p>
        <div className='mt-7 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm'>
          <div className='flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-gold'>{itinerary.available}</div>
          {departures.length>0
            ? <div className='mt-4 flex flex-wrap gap-2'>{departures.map((d:any)=><Link key={d.id} href={'/request-journey?package='+slug+'&departure='+encodeURIComponent(d.id)} className='rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:border-gold hover:bg-gold hover:text-forest'>{departureLabel(d.departure_date,l)}</Link>)}</div>
            : <p className='mt-3 text-sm text-white/60'>{l==='ar'?'لا توجد مواعيد مفتوحة حاليًا.':l==='so'?'Hadda ma jiraan taariikho furan.':'No open departures are currently listed.'}</p>}
        </div>
      </div>
    </section>

    <section className='section bg-ivory'>
      <div className='container'>
        <ItineraryAccordion
          locale={l}
          slug={slug as 'signature'|'elite'}
          eyebrow={itinerary.eyebrow}
          title={itinerary.title}
          intro={itinerary.intro}
          summary={itinerary.summary}
          transportTitle={itinerary.transportTitle}
          transportText={itinerary.transportText}
          vehicleTitle={itinerary.vehicleTitle}
          vehicleText={itinerary.vehicleText}
          days={itinerary.days}
          clarity={itinerary.clarity}
        />
      </div>
    </section>

    <section className='section bg-ivory'>
      <div className='container'>
        <details className='group mt-10'>
          <summary className='flex cursor-pointer list-none items-center justify-between gap-5 rounded-[24px] border border-forest/10 bg-white p-5 shadow-sm transition hover:border-gold/50 hover:shadow-md md:p-7 [&::-webkit-details-marker]:hidden'>
            <div className='min-w-0'>
              <div className='eyebrow'>{p.name}</div>
              <div className='mt-2 flex flex-wrap items-center gap-3'>
                <h2 className='serif text-3xl text-forest md:text-4xl'>{t.included}</h2>
                <span className='rounded-full bg-forest/5 px-3 py-1 text-xs font-semibold text-forest/60'>{includedFeatures.length + (slug==='elite'?t.eliteExtra.length:0)} {l==='ar'?'مزايا رئيسية':l==='so'?'adeeg':'key inclusions'}</span>
              </div>
              <p className='mt-2 max-w-3xl text-sm leading-6 text-forest/55'>{t.includedIntro}</p>
            </div>
            <span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-gold transition-transform group-open:rotate-180'><span className='text-2xl'>⌄</span></span>
          </summary>

          <div className='mt-4 grid gap-10 lg:grid-cols-[1fr_360px]'>
            <div>
              <div className='flex items-center gap-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold'><Check size={20}/></div>
                <h3 className='serif text-3xl text-forest'>{t.coreTitle}</h3>
              </div>
              <div className='mt-6 grid gap-4 sm:grid-cols-2'>
                {includedFeatures.map(([title,desc],i)=>{
                  const Icon=icons[i];
                  return <div key={title} className='group rounded-2xl border border-forest/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
                    <div className='flex items-start gap-4'>
                      <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-gold'><Icon size={20}/></div>
                      <div><h4 className='font-semibold text-forest'>{title}</h4><p className='mt-2 text-sm leading-6 text-forest/60'>{desc}</p></div>
                    </div>
                  </div>;
                })}
              </div>

              <div className='mt-10 rounded-2xl border border-gold/35 bg-white p-6'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold'><Car size={20}/></div>
                  <h3 className='serif text-2xl text-forest'>{t.eliteTitle}</h3>
                </div>
                {slug==='elite'
                  ? <div className='mt-5 grid gap-4'>{t.eliteExtra.map(([title,desc])=><div key={title} className='flex gap-4 rounded-xl bg-ivory p-5'><div className='mt-1 text-gold'><Check size={18}/></div><div><h4 className='font-semibold text-forest'>{title}</h4><p className='mt-1 text-sm leading-6 text-forest/60'>{desc}</p></div></div>)}</div>
                  : <p className='mt-4 text-sm leading-6 text-forest/55'>{l==='ar'?'تتضمن SIGNATURE جميع المزايا الأساسية الموضحة أعلاه.':l==='so'?'SIGNATURE wuxuu leeyahay dhammaan adeegyada muhiimka ah ee kor ku xusan.':'SIGNATURE includes all of the core inclusions listed above.'}</p>}
              </div>

              <div className='mt-10 rounded-2xl border border-forest/10 bg-white p-6'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full bg-forest text-gold'><Plane size={19}/></div>
                  <div><h3 className='font-semibold text-forest'>{t.not}</h3><p className='mt-1 text-sm text-forest/55'>{t.notIntro}</p></div>
                </div>
                <div className='mt-5 grid gap-3 border-t border-forest/10 pt-4 sm:grid-cols-2'>{t.notList.map((item)=><div key={item} className='flex items-center gap-3 text-sm text-forest/75'><Plane size={17} className='shrink-0 text-gold'/><span>{item}</span></div>)}</div>
              </div>
            </div>

            <aside className='card h-fit p-7 lg:sticky lg:top-28'>
              <div className='eyebrow'>{t.ready}</div>
              <p className='mt-4 leading-7 text-forest/65'>{l==='ar'?'لا تحتاج إلى تاريخ رحلة مؤكد للبدء. شاركنا الفترة المتوقعة وسيتواصل معك فريقنا.':l==='so'?'Uma baahnid taariikh duulimaad la xaqiijiyay. Sheeg muddada aad filayso, kooxdayaduna way kula soo xiriiri doontaa.':'You do not need a confirmed flight date to start. Share your expected travel date or period and our team will contact you personally. There is no need to have your international flight booked yet.'}</p>
              <Link href={'/request-journey?package='+slug} className='btn btn-primary mt-6 w-full'>{t.request}</Link>
              <Link href='/packages' className='btn btn-outline mt-3 w-full'>{t.compare}</Link>
            </aside>
          </div>
        </details>
      </div>
    </section>

    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(packageSchema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbSchema)}} />
  </div>;
}
