import Link from 'next/link';
import Image from 'next/image';
import {headers} from 'next/headers';
import {defaultLocale,isLocale,messages} from '@/lib/i18n';
import {getSupabaseAdmin,getSupabasePublicServer} from '@/lib/supabase/server';
import {ArrowRight,ShieldCheck,Users,HeartHandshake,Hotel,TrainFront,Car,MapPinned,Star} from 'lucide-react';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {SITE_URL,localizedPath} from '@/lib/seo';
import TrackedLink from '@/components/marketing/TrackedLink';

const hero='https://images.pexels.com/photos/32839113/pexels-photo-32839113.jpeg?auto=compress&cs=tinysrgb&w=2200';
const madinahImage='https://images.pexels.com/photos/18360295/pexels-photo-18360295.jpeg?auto=compress&cs=tinysrgb&w=1800';
const jeddahImage='https://images.pexels.com/photos/34744920/pexels-photo-34744920.jpeg?auto=compress&cs=tinysrgb&w=1800';
const serviceImages={
  hotel:'https://content.skyscnr.com/available/2085004568/2085004568_WxH.jpg',
  transport:'https://sayartii.com/uploads/cars/17592186052033/d9acc57eb466bb72fe2341d9aa65911a5e072973_med.jpg',
  train:'https://image.idntimes.com/post/20250219/cara-naik-kereta-cepat-haramain-apa-saja-cara-naik-kereta-cepat-haramain-haramain-express-tiba-di-stasiun-tujuan-9cde86371d7fc78c91ae80a6ffab250e-3d3be380aeea0bc392a046548d082d21.jpg?tr=w-1200',
  jeddah:'https://scenenow.com/Content/editor_api/images/Artboard%208%20%281%29-cab2d0df-6870-4b32-88c8-3cc934ad4964.jpg'
};

const copy={
  en:{
    journeys:'OUR UMRAH JOURNEYS',choose:'CHOOSE THE JOURNEY THAT FITS YOUR PEOPLE.',packageIntro:'Two clear journeys. Transparent pricing. Thoughtful arrangements for small groups.',
    familyFriendsLabel:'PRIVATE GROUP JOURNEY',familyFriendsTitle:'Umrah together, your way',familyFriendsDesc:'Planning Umrah with family or friends? Tell us about your group and preferred travel period. We will prepare a tailored proposal based on your needs—without a fixed package price.',familyFriendsCta:'Request a private group quote',
    premium:'Premium experience',higher:'Higher level',perGuest:'per guest',view:'View journey',
    signature:'Comfortable & meaningful',elite:'A higher level of comfort',
    signatureDesc:'Premium hotels, breakfast, private transportation, ziyarat, Jeddah experience, SIM and journey support.',
    eliteDesc:'Luxury accommodation, breakfast, two Haramain Train journeys (Makkah to Madinah and Madinah to Jeddah Airport), private transport for included local movements, ziyarat, Jeddah experience, SIM and journey support.',
    limitedJourneys:'LIMITED JOURNEYS',limitedJourneysText:'Only a limited number of journeys available.',upcoming:'Upcoming dates',viewAllDates:'View all dates',
    details:'A COMPLETE JOURNEY',detailsText:'Everything you need for a smooth, comfortable and meaningful journey.',
    essentials:['Premium Hotels','Private Transportation','Haramain Train in ELITE','Jeddah Experience'],
    essentialDescriptions:['Accommodation in Makkah and Madinah, with the hotel details confirmed in your final itinerary.','Private transport is arranged for the transfers and visits listed in your confirmed itinerary.','ELITE includes two Haramain Train journeys: Makkah to Madinah and Madinah to Jeddah Airport. SIGNATURE does not include the train.','Explore local markets, culture and shopping in Jeddah as part of your journey.'],
    reviews:'GUEST EXPERIENCES',reviewsTitle:'Real experiences. Real people.',
    empty:'Your experience can be next.',emptyText:'We do not publish invented testimonials. Once our first guests share verified feedback, their words and city will appear here.',
    destinations:'BEYOND UMRAH',destTitle:'Discover Makkah, Madinah & Jeddah',destText:'The sacred cities and the wider experience, thoughtfully arranged around your journey.',
    makkah:'The Sacred Mosque',madinah:'The Prophet’s Mosque',jeddah:'Culture & the Red Sea',explore:'Explore',
    process:'FROM INTEREST TO JOURNEY',request:'Request your journey',chat:'Chat on WhatsApp',
    steps:[['01','Choose','Select Signature or Elite.'],['02','Tell us your people','Tell us how many guests are travelling and your expected travel period.'],['03','Speak with us','We review the request and continue with you directly.'],['04','Confirm','Your final itinerary and payment instructions come before confirmation.']],
    highlights:['Premium service','Small groups','Personal support','Thoughtful planning'],statsTitle:'OUR JOURNEY SO FAR',completed:'Completed journeys',served:'Guests served',launching:'We are now welcoming our first journeys'
  },
  so:{
    journeys:'SAFARRADEENNA CUMRADA',choose:'DOORO SAFARKA KU HABBOON DADKAAGA.',packageIntro:'Laba safar oo cad. Qiime cad. Qorshe taxaddar leh oo loogu talagalay kooxo yaryar.',
    familyFriendsLabel:'SAFAR GAAR AH OO QOYSKA IYO ASXAABTA',familyFriendsTitle:'Cumro wadajir ah, sida aad rabtaan',familyFriendsDesc:'Ma qorshaynaysaan Cumro qoys ama saaxiibbo? Noo sheeg tirada kooxda iyo muddada safarka aad doorbidaysaan. Waxaan idiin diyaarin doonnaa soo-jeedin ku habboon baahiyihiinna, qiimahana si gaar ah ayaa loo xisaabinayaa.',familyFriendsCta:'Codso qiimeyn koox gaar ah',
    premium:'Khibrad heer sare ah',higher:'Heer ka sarreeya',perGuest:'qofkiiba',view:'Eeg safarka',
    signature:'Raaxo & macne',elite:'Heer raaxo oo sarreeya',
    signatureDesc:'Hoteello heer sare ah, quraac, gaadiid gaar ah, ziyaraat, khibradda Jeddah, SIM iyo taageero safar.',
    eliteDesc:'Hoy luxury ah, quraac, laba safar oo Haramain Train ah (Makkah ilaa Madiinah iyo Madiinah ilaa Madaarka Jeddah), gaadiid gaar ah oo loogu talagalay dhaqdhaqaaqyada ku jira safarka, ziyaraat, khibradda Jeddah, SIM iyo taageero safar.',
    limitedJourneys:'SAFARRADA XADDIDAN',limitedJourneysText:'Kaliya tiro kooban oo safarro ah ayaa la heli karaa.',upcoming:'Taariikhaha soo socda',viewAllDates:'Eeg dhammaan taariikhaha',
    details:'SAFAR DHAMMEYSTIRAN',detailsText:'Wax kasta oo aad u baahan tahay safar fudud, raaxo leh oo macno leh.',
    essentials:['Hoteello Heer Sare','Gaadiid Gaar ah','Haramain Train','Khibradda Jeddah'],
    essentialDescriptions:['Hoyga Makkah iyo Madiinah, iyadoo faahfaahinta hoteellada lagu xaqiijinayo jadwalka ugu dambeeya.','Gaadiid gaar ah ayaa loo qorsheeyaa wareejinta iyo booqashooyinka ku jira jadwalka safarkaaga la xaqiijiyay.','ELITE waxaa ku jira laba safar oo Haramain Train ah: Makkah ilaa Madiinah iyo Madiinah ilaa Madaarka Jeddah. SIGNATURE kuma jiro tareenka.','Sahami suuqyada, dhaqanka iyo wax iibsiga Jeddah oo qayb ka ah safarkaaga.'],
    reviews:'KHIBRADA MARTIDA',reviewsTitle:'Khibrado dhab ah. Dad dhab ah.',
    empty:'Khibraddaadu waxay noqon kartaa tan xigta.',emptyText:'Ma daabacno markhaatiyo la sameeyay. Marka martideenna ugu horreysa ay bixiyaan faallo la xaqiijiyay, magacooda iyo magaaladooda ayaa halkan kasoo muuqan doona.',
    destinations:'WAX KA BADAN CUMRO',destTitle:'Baro Makkah, Madiinah & Jeddah',destText:'Magaalooyinka barakeysan iyo khibradda ku xeeran, si taxaddar leh loogu habeeyay safarkaaga.',
    makkah:'Masjidka Xaramka',madinah:'Masjidka Nabiga',jeddah:'Dhaqanka & Badda Cas',explore:'Sahami',
    process:'LAGA BILAABO XIISAHA ILAA SAFARKA',request:'Codso safarkaaga',chat:'Nala hadal WhatsApp',
    steps:[['01','Dooro','Dooro Signature ama Elite.'],['02','Sheeg dadkaaga','Noo sheeg tirada martida kula safreysa iyo muddada aad filayso.'],['03','Nala hadal','Waxaan dib u eegaynaa codsiga oo si toos ah ayaan kula sii wadaynaa.'],['04','Xaqiiji','Jadwalka ugu dambeeya iyo tilmaamaha lacag-bixinta ayaa yimaada ka hor xaqiijinta.']],
    highlights:['Adeeg heer sare ah','Kooxo yaryar','Taageero qofeed','Qorshe taxaddar leh'],statsTitle:'SAFARKEENNA ILLAA HADDANA',completed:'Safarro la dhammeeyay',served:'Marti la adeegay',launching:'Hadda waxaan soo dhoweynaynaa safarradii ugu horreeyay'
  },
  ar:{
    journeys:'رحلات العمرة لدينا',choose:'اختر الرحلة التي تناسب مجموعتك.',packageIntro:'رحلتان واضحتان. أسعار شفافة. وترتيبات مدروسة للمجموعات الصغيرة.',
    familyFriendsLabel:'رحلة خاصة للمجموعة',familyFriendsTitle:'عمرة تجمع العائلة والأصدقاء',familyFriendsDesc:'هل تخططون للعمرة مع العائلة أو الأصدقاء؟ أخبرونا عن مجموعتكم والفترة المتوقعة للسفر، وسنعد لكم عرضًا يناسب احتياجاتكم، مع تسعير مخصص بدلًا من سعر باقة ثابت.',familyFriendsCta:'اطلب عرضًا خاصًا للمجموعة',
    premium:'تجربة راقية',higher:'مستوى أعلى',perGuest:'للضيف',view:'استكشف الرحلة',
    signature:'راحة ومعنى',elite:'مستوى أعلى من الراحة',
    signatureDesc:'فنادق راقية، إفطار، تنقلات خاصة، زيارات، تجربة جدة، شريحة إنترنت ودعم الرحلة.',
    eliteDesc:'إقامة فاخرة وإفطار ورحلتا قطار الحرمين (من مكة إلى المدينة، ومن المدينة إلى مطار جدة)، مع تنقلات خاصة للحركات المحلية المدرجة في البرنامج والزيارات وتجربة جدة وشريحة إنترنت ودعم الرحلة.',
    limitedJourneys:'رحلات محدودة',limitedJourneysText:'يتوفر عدد محدود فقط من الرحلات.',upcoming:'المواعيد القادمة',viewAllDates:'عرض جميع المواعيد',
    details:'رحلة متكاملة',detailsText:'كل ما تحتاجه لرحلة سلسة ومريحة وذات معنى.',
    essentials:['فنادق راقية','تنقلات خاصة','قطار الحرمين','تجربة جدة'],
    essentialDescriptions:['إقامة في مكة والمدينة، مع تأكيد تفاصيل الفندق ضمن برنامج رحلتك النهائي.','تُرتَّب تنقلات خاصة للانتقالات والزيارات الواردة في برنامج رحلتك المؤكد.','تشمل ELITE رحلتي قطار الحرمين: من مكة إلى المدينة، ومن المدينة إلى مطار جدة. ولا يشمل القطار باقة SIGNATURE.','استكشف الأسواق والثقافة والتسوق في جدة كجزء من رحلتك.'],
    reviews:'تجارب الضيوف',reviewsTitle:'تجارب حقيقية. أشخاص حقيقيون.',
    empty:'قد تكون تجربتك التالية.',emptyText:'لا ننشر شهادات مختلقة. عندما يشارك ضيوفنا الأوائل تجارب موثقة، سيظهر اسم الضيف ومدينته هنا.',
    destinations:'أكثر من العمرة',destTitle:'اكتشف مكة والمدينة وجدة',destText:'المدن المقدسة وما حول الرحلة، بترتيب مدروس يتناسب مع تجربتك.',
    makkah:'المسجد الحرام',madinah:'المسجد النبوي',jeddah:'الثقافة والبحر الأحمر',explore:'استكشف',
    process:'من الاهتمام إلى الرحلة',request:'اطلب رحلتك',chat:'تحدث معنا عبر واتساب',
    steps:[['01','اختر','اختر SIGNATURE أو ELITE.'],['02','أخبرنا عن مجموعتك','أخبرنا بعدد الضيوف المسافرين معك والفترة المتوقعة.'],['03','تحدث معنا','نراجع الطلب ونكمل معك مباشرة.'],['04','أكد','يصلك البرنامج النهائي وتعليمات الدفع قبل تأكيد الحجز.']],
    highlights:['خدمة راقية','مجموعات صغيرة','دعم شخصي','تخطيط مدروس'],statsTitle:'رحلتنا حتى الآن',completed:'رحلات مكتملة',served:'ضيوف تم خدمتهم',launching:'نرحب الآن بأولى رحلاتنا'
  }
} as const;

export default async function Home(){
  const raw=(await headers()).get('x-he-locale');
  const locale=isLocale(raw ?? undefined)?(raw ?? defaultLocale) as 'en' | 'so' | 'ar':defaultLocale;
  const t=messages[locale].home;
  const nav=messages[locale].nav;
  const localPath=(path:string)=>localizedPath(path,locale);
  const durationLabel=locale==='ar'?'10 أيام / 9 ليالٍ':locale==='so'?'10 maalmood / 9 habeen':'10 days / 9 nights';
  const c=copy[locale];
  const ramadanFeature={
    en:{eyebrow:'SEASONAL FEATURE · RAMADAN 1448 AH',title:'Make this Ramadan a journey to remember',description:'A thoughtfully coordinated Ramadan Umrah experience for Somali families and Muslims living abroad.',price:'$3,950',per:'per guest',duration:'13 days / 12 nights',includes:'International flights and Umrah visa arrangements included',jeddah:'Includes a visit to the Somali Market in Jeddah',connectivity:'Local internet SIM or eSIM included',cta:'Explore Ramadan Umrah',note:'Send a request to discuss your preferred dates. Your request is not a confirmed booking.'},
    so:{eyebrow:'SAFAR XILLIYEED · RAMADAAN 1448 AH',title:'Ramadaankan ka dhig safar xusuus mudan',description:'Safar Cumro Ramadaan ah oo si taxaddar leh loogu habeeyay qoysaska Soomaaliyeed iyo Muslimiinta dibadda ku nool.',price:'$3,950',per:'qofkiiba',duration:'13 maalmood / 12 habeen',includes:'Duulimaadyada caalamiga ah iyo diyaarinta fiisaha Cumrada waa ku jiraan',jeddah:'Waxaa ku jira booqashada Suuqa Soomaalida ee Jeddah',cta:'Sahami Cumrada Ramadaanka',note:'Dir codsi si aan uga wada hadalno taariikhaha aad doorbidayso. Codsigu ma aha booking la xaqiijiyay.'},
    ar:{eyebrow:'عرض موسمي · رمضان 1448هـ',title:'اجعل رمضان هذا العام رحلة لا تُنسى',description:'رحلة عمرة رمضانية بتنسيق مدروس للعائلات الصومالية والمسلمين المقيمين خارج البلاد.',price:'3,950 دولارًا',per:'للضيف الواحد',duration:'13 يومًا / 12 ليلة',includes:'تشمل ترتيبات الطيران الدولي وتأشيرة العمرة',jeddah:'تشمل زيارة السوق الصومالي في جدة',connectivity:'شريحة إنترنت محلية أو eSIM مشمولة',cta:'استكشف عمرة رمضان',note:'أرسل طلبًا لمناقشة المواعيد المناسبة لك. إرسال الطلب لا يعني تأكيد الحجز.'}
  }[locale];
  let reviews:any[]=[];
  try{
    const {data}=await getSupabasePublicServer().from('reviews').select('guest_name,country,city,rating,review_text,review_date').eq('status','PUBLISHED').eq('verified',true).order('review_date',{ascending:false}).limit(8);
    reviews=data||[];
  }catch{reviews=[]}

  let upcomingDepartures:any[]=[];
  try{
    const {data:departures}=await getSupabaseAdmin().from('departures')
      .select('id,departure_date,duration_nights,group_size,max_groups,status,public_label,package_id,request_enabled')
      .is('seasonal_key',null).eq('status','OPEN').eq('request_enabled',true).not('package_id','is',null).gte('departure_date',new Date().toISOString().slice(0,10))
      .order('departure_date',{ascending:true});
    const ids=(departures||[]).map((d:any)=>d.id);
    const {data:bookings}=ids.length
      ? await getSupabaseAdmin().from('bookings').select('departure_id,guest_count,status').in('departure_id',ids).in('status',['CONFIRMED','PAYMENT_RECEIVED','PREPARING','ACTIVE'])
      : {data:[]};
    const reserved=new Map<string,number>();
    for(const b of bookings||[]) reserved.set(b.departure_id,(reserved.get(b.departure_id)||0)+Number(b.guest_count||0));
    upcomingDepartures=(departures||[]).map((d:any)=>{
      const reservedGuests=reserved.get(d.id)||0;
      const capacityPerGroup=Number(d.group_size||8);
      const seatsInCurrentGroup=reservedGuests%capacityPerGroup;
      const availableSeats=capacityPerGroup-seatsInCurrentGroup;
      const maxGroups=d.max_groups==null?null:Number(d.max_groups);
      const groupsFilled=Math.floor(reservedGuests/capacityPerGroup);
      return {
        id:d.id,
        monthLabel:new Intl.DateTimeFormat(locale==='ar'?'ar-SA':locale==='so'?'so-SO':'en-US',{month:'long',year:'numeric'}).format(new Date(d.departure_date+'T12:00:00Z')),
        dayLabel:new Intl.DateTimeFormat(locale==='ar'?'ar-SA':locale==='so'?'so-SO':'en-US',{day:'numeric',month:'short'}).format(new Date(d.departure_date+'T12:00:00Z')),
        fullLabel:new Intl.DateTimeFormat(locale==='ar'?'ar-SA':locale==='so'?'so-SO':'en-US',{day:'numeric',month:'long',year:'numeric'}).format(new Date(d.departure_date+'T12:00:00Z')),
        availableSeats:maxGroups!=null&&groupsFilled>=maxGroups?0:availableSeats
      };
    }).filter((d:any)=>d.availableSeats>0);
  }catch{upcomingDepartures=[]}

  const highlights=[[c.highlights[0],ShieldCheck],[c.highlights[1],Users],[c.highlights[2],HeartHandshake],[c.highlights[3],MapPinned]] as const;
  const serviceCards=[
    {label:c.essentials[0],description:c.essentialDescriptions[0],Icon:Hotel,image:serviceImages.hotel,href:'/hotels'},
    {label:c.essentials[1],description:c.essentialDescriptions[1],Icon:Car,image:serviceImages.transport,href:'/transportation'},
    {label:c.essentials[2],description:c.essentialDescriptions[2],Icon:TrainFront,image:serviceImages.train,href:'/transportation'},
    {label:c.essentials[3],description:c.essentialDescriptions[3],Icon:MapPinned,image:serviceImages.jeddah,href:'/jeddah'},
  ] as const;
  const packageDepartures=upcomingDepartures.slice(0,4);
  const packages=[
    {name:'SIGNATURE',price:'$2,000',tag:c.premium,title:c.signature,desc:c.signatureDesc,image:hero,href:'/packages/signature'},
    {name:'ELITE',price:'$2,500',tag:c.higher,title:c.elite,desc:c.eliteDesc,image:madinahImage,href:'/packages/elite'}
  ];

  return <div>
    {upcomingDepartures.length>0&&<section className="bg-[#063F35] py-6 text-white sm:py-8">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl border border-[#C9A227]/45 bg-gradient-to-br from-[#063F35] via-[#08483D] to-[#063F35] px-5 py-6 shadow-[0_18px_50px_rgba(6,63,53,0.18)] sm:px-9 sm:py-8">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#C9A227]/15"/>
          <div className="pointer-events-none absolute -right-5 -top-12 h-44 w-44 rounded-full border border-[#C9A227]/10"/>
          <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <div className="mb-3 flex items-center gap-2"><span className="h-px w-7 bg-[#C9A227]"/><span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DCC27E]">ALHARAMAIN ELITE</span></div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DCC27E]">{locale==='ar'?'أقرب موعد انطلاق':locale==='so'?'Taariikhda safarka ee ugu dhow':'NEXT DEPARTURE'} · {upcomingDepartures[0].fullLabel}</p>
              <h2 className="font-serif text-2xl leading-tight text-white sm:text-3xl">{locale==='ar'?'ابدأ التخطيط لرحلة عمرتك القادمة':locale==='so'?'Qorshee safarkaaga Cumrada ee xiga':'Plan your next Umrah journey'}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">{locale==='ar'?'يسعدنا مساعدتكم في التخطيط لرحلة العمرة. أرسلوا طلبكم وسيتواصل معكم فريقنا لمتابعة التفاصيل.':locale==='so'?'Waxaan ku farxi doonnaa inaan kaa caawinno qorsheynta Cumradaada. Dir codsigaaga, kooxdayaduna way kula soo xiriiri doontaa.':'We would be delighted to help you plan your Umrah journey. Send a request and our team will follow up with you.'}</p>
            </div>
            <Link href={localPath(`/request-journey?departure=${encodeURIComponent(upcomingDepartures[0].id)}`)} className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#C9A227] px-5 py-3 text-xs font-bold tracking-wide text-[#063F35] transition hover:bg-[#D8B94B]">{locale==='ar'?'اطلب رحلتك القادمة':locale==='so'?'Codso safarkaaga xiga':'BEGIN YOUR JOURNEY'} <ArrowRight size={15}/></Link>
          </div>
          <p className="relative mt-5 border-t border-white/10 pt-3 text-[9px] tracking-[0.18em] text-white/45">A JOURNEY WORTH REMEMBERING.</p>
        </div>
      </div>
    </section>}

    <section className="relative min-h-[76vh] overflow-hidden bg-forest text-white">
      <Image src={hero} alt="Kaaba at Masjid al-Haram in Makkah" fill priority sizes="100vw" className="object-cover opacity-55"/>
      <div className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/70 to-forest/15"/>
      <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent"/>
      <div className="container relative flex min-h-[76vh] items-center py-24">
        <div className="max-w-3xl">
          <div className="eyebrow">{t.eyebrow}</div>
          <h1 className="serif mt-5 text-6xl leading-[.95] md:text-8xl">{t.title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/85">{t.intro}</p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">{t.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={localPath("/packages")} className="btn bg-gold text-forest">{t.explore}<ArrowRight size={16} className="ml-2"/></Link>
            <Link href={localPath("/request-journey")} className="btn border border-white/40 text-white">{nav.plan}</Link>
          </div>
        </div>
      </div>
    </section>



    <section className="bg-[#f7f3ea] py-10 md:py-14">
      <div className="container">
        <article className="relative isolate overflow-hidden rounded-[30px] border border-[#C9A227]/35 bg-[#063F35] text-white shadow-[0_24px_70px_rgba(6,63,53,.16)]">
          <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[48%]">
            <Image src="https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Ramadan atmosphere at the Grand Mosque in Makkah" fill sizes="(max-width: 768px) 100vw, 48vw" className="object-cover opacity-55 md:opacity-80"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#063F35] via-[#063F35]/65 to-[#063F35]/20 md:bg-gradient-to-r md:from-[#063F35] md:via-[#063F35]/35 md:to-transparent"/>
          </div>
          <div className="relative max-w-3xl px-6 py-9 sm:px-9 md:px-12 md:py-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/45 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#E5CC87]">{ramadanFeature.eyebrow}</div>
            <h2 className="serif mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">{ramadanFeature.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">{ramadanFeature.description}</p>
            <div className="mt-7 flex flex-wrap items-end gap-x-7 gap-y-3">
              <div><div className="serif text-4xl text-[#E5CC87]">{ramadanFeature.price}</div><div className="mt-1 text-xs text-white/65">{ramadanFeature.per}</div></div>
              <div className="text-sm leading-6 text-white/85">{ramadanFeature.duration}<br/>{ramadanFeature.includes}</div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-white/80">
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-2">{ramadanFeature.jeddah}</span>
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-2">{ramadanFeature.connectivity}</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href={localPath('/ramadan-umrah')} className="inline-flex items-center gap-2 rounded-md bg-[#C9A227] px-6 py-3 text-sm font-bold text-[#063F35] transition hover:bg-[#D8B94B]">{ramadanFeature.cta}<ArrowRight size={16}/></Link>
              <span className="max-w-md text-[11px] leading-5 text-white/55">{ramadanFeature.note}</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={c.journeys} title={c.choose}>{c.packageIntro}</SectionHeading>
        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {packages.map((p)=><article key={p.name} className="overflow-hidden rounded-[28px] border border-forest/10 bg-white shadow-[0_25px_80px_rgba(6,63,53,.08)]">
            <div className="relative h-64 overflow-hidden"><Image src={p.image} alt={`${p.name} Umrah journey`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-forest/75 to-transparent"/>
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-forest">{p.tag}</span>
            </div>
            <div className="p-7 md:p-8">
              <div className="eyebrow">{p.name}</div><h2 className="serif mt-2 text-3xl text-forest">{p.title}</h2>
              <div className="serif mt-3 text-5xl text-forest">{p.price}</div><div className="mt-1 text-sm text-forest/45">{c.perGuest} · {durationLabel}</div>
              <p className="mt-5 text-sm leading-6 text-forest/65">{p.desc}</p>
              <div className="mt-6 rounded-2xl border border-forest/10 bg-[#f7f3ea] p-4">
                <div className="text-[11px] font-bold uppercase tracking-[.18em] text-forest">{c.limitedJourneys}</div>
                <p className="mt-1 text-xs leading-5 text-forest/55">{c.limitedJourneysText}</p>
                {packageDepartures.length>0&&<div className="mt-4">
                  <div className="mb-2 text-[9px] font-bold uppercase tracking-[.16em] text-forest/45">{c.upcoming}</div>
                  <div className="flex flex-wrap gap-2">
                    {packageDepartures.map((d:any)=><Link key={d.id} href={localPath('/request-journey?departure='+encodeURIComponent(d.id))} className="rounded-full border border-forest/15 bg-white px-3 py-2 text-[11px] font-bold tracking-wide text-forest transition hover:border-gold hover:bg-gold">{d.dayLabel}</Link>)}
                  </div>
                  <Link href={localPath("/request-journey")} className="mt-3 inline-flex items-center text-[10px] font-bold uppercase tracking-[.14em] text-forest/65 hover:text-forest">{c.viewAllDates}<ArrowRight size={13} className="ml-1"/></Link>
                </div>}
              </div>
              <TrackedLink href={localPath(p.href)} eventName="package_selection" eventParams={{package:p.name.toLowerCase(),source:"home-page"}} className="btn btn-primary mt-5 w-full">{c.view}<ArrowRight size={16} className="ml-2"/></TrackedLink>
            </div>
          </article>)}
        </div>
        <article className="mt-7 overflow-hidden rounded-[28px] border border-[#C9A227]/40 bg-[#063F35] text-white shadow-[0_25px_80px_rgba(6,63,53,.14)]">
          <div className="grid md:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-[220px] md:min-h-[300px]">
              <Image src={hero} alt={c.familyFriendsTitle} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#063F35]/65 via-transparent to-transparent md:bg-gradient-to-r"/>
            </div>
            <div className="flex flex-col items-start justify-center p-6 sm:p-8 md:p-10">
              <div className="text-[10px] font-bold uppercase tracking-[.22em] text-[#DCC27E]">{c.familyFriendsLabel}</div>
              <h2 className="serif mt-3 text-3xl leading-tight sm:text-4xl">{c.familyFriendsTitle}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">{c.familyFriendsDesc}</p>
              <Link href={localPath("/family-friends")} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A227] px-5 py-3 text-sm font-bold text-[#063F35] transition hover:bg-[#D8B94B] sm:w-auto">{c.familyFriendsCta}<ArrowRight size={16}/></Link>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section className="border-b border-forest/10 bg-white py-5">
      <div className="container grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {highlights.map(([label,Icon])=><div key={label} className="flex items-center gap-3 text-sm text-forest/70"><Icon size={19} className="text-gold"/><span>{label}</span></div>)}
      </div>
    </section>

    <section className="border-y border-forest/10 bg-[#f7f3ea] py-8">
      <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['10','DAYS / 9 NIGHTS','10 أيام / 9 ليالٍ','10 MAALMOOD / 9 HABEEN'],
          ['5–8','GUESTS / GROUP','ضيوف / مجموعة','MARTI / KOX'],
          ['3','LANGUAGES','لغات','Luqadood'],
          ['2','PREMIUM JOURNEYS','رحلتان مميزتان','2 SAFAR OO HEER SARE AH']
        ].map(([value,en,ar,so])=><div key={value+en} className="card bg-white p-6">
          <div className="serif text-4xl text-forest">{value}</div>
          <div className="mt-2 text-xs font-bold uppercase tracking-[.16em] text-forest/60">{locale==='ar'?ar:locale==='so'?so:en}</div>
        </div>)}
      </div>
    </section>

    <section className="section bg-[#f7f3ea]">
      <div className="container">
        <SectionHeading eyebrow={c.details} title={c.detailsText}/>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {serviceCards.map((card)=>{const Icon=card.Icon;return <Link href={localPath(card.href)} key={card.label} className="group overflow-hidden rounded-[24px] border border-forest/10 bg-white shadow-[0_18px_60px_rgba(6,63,53,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(6,63,53,.12)]">
            <div className="relative h-52 overflow-hidden md:h-56">
              <Image src={card.image} alt={`${card.label} for the Umrah journey`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"/>
              <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-white text-forest shadow-lg"><Icon size={24} className="text-gold"/></span>
            </div>
            <div className="p-6 md:p-7">
              <h3 className="serif text-2xl text-forest">{card.label}</h3>
              <p className="mt-3 text-sm leading-7 text-forest/60">{card.description}</p>
              <span className="mt-5 inline-flex items-center text-sm font-semibold text-gold">{c.explore} <ArrowRight size={16} className="ml-2 transition group-hover:translate-x-1"/></span>
            </div>
          </Link>})}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={c.reviews} title={c.reviewsTitle}/>
        {reviews.length>0 ? <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r:any)=><article key={String(r.guest_name)+String(r.review_date)} className="card p-6"><div className="flex gap-1">{Array.from({length:Math.min(5,Math.max(0,Number(r.rating)||0))}).map((_,i)=><Star key={i} size={15} fill="currentColor" className="text-gold"/>)}</div><p className="mt-4 text-sm leading-6 text-forest/70">“{r.review_text}”</p><div className="mt-6 border-t border-forest/10 pt-4"><div className="font-semibold text-forest">{r.guest_name}</div><div className="text-xs text-forest/50">{r.city||r.country}</div></div></article>)}
        </div> : <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="card p-7 md:p-9">
          <div className="eyebrow">{c.reviews}</div>
          <h3 className="serif mt-3 text-3xl text-forest">{c.empty}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-forest/60">{c.emptyText}</p>
          <Link href={localPath("/request-journey")} className="btn btn-primary mt-6">{c.request}</Link>
        </div>
        </div>}
      </div>
    </section>

    <section className="section bg-white">
      <div className="container">
        <SectionHeading eyebrow={c.destinations} title={c.destTitle}>{c.destText}</SectionHeading>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          <Destination href={localPath("/makkah")} image={hero} title={c.makkah} label="Makkah" explore={c.explore}/>
          <Destination href={localPath("/madinah")} image={madinahImage} title={c.madinah} label="Madinah" explore={c.explore}/>
          <Destination href={localPath("/jeddah")} image={jeddahImage} title={c.jeddah} label="Jeddah" explore={c.explore}/>
        </div>
      </div>
    </section>

    <section className="section bg-forest text-white">
      <div className="container grid gap-8 md:grid-cols-[1.2fr_.8fr] md:items-center">
        <div><div className="eyebrow">{c.process}</div><h2 className="serif mt-4 text-5xl">{t.finalTitle}</h2><p className="mt-4 max-w-2xl leading-8 text-white/70">{t.finalText}</p><div className="mt-7 flex flex-wrap gap-3"><Link href={localPath("/request-journey")} className="btn bg-gold text-forest">{c.request}</Link><TrackedLink href="https://wa.me/966579120989" eventName="whatsapp_click" eventParams={{source:"home-final-cta"}} className="btn border border-white/30 text-white" target="_blank" rel="noreferrer">{c.chat}</TrackedLink></div></div>
        <div className="grid gap-3 sm:grid-cols-2">{c.steps.map(([n,title,text])=><div className="rounded-2xl border border-white/10 bg-white/5 p-5" key={n}><div className="eyebrow">{n}</div><h3 className="serif mt-2 text-2xl">{title}</h3><p className="mt-2 text-sm leading-6 text-white/60">{text}</p></div>)}</div>
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':SITE_URL+'/#website','name':'ALHARAMAIN ELITE','url':SITE_URL,'inLanguage':['en','so','ar']},{'@type':'WebPage','@id':SITE_URL+'/#webpage','url':SITE_URL,'name':t.title,'isPartOf':{'@id':SITE_URL+'/#website'}}]})}} />
  </div>;
}

function Destination({href,image,title,label,explore}:{href:string;image:string;title:string;label:string;explore:string}){
  return <Link href={href} className="group relative h-80 overflow-hidden rounded-[28px]"><Image src={image} alt={`${label} Umrah experience`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"/><div className="absolute bottom-6 left-6 text-white"><div className="eyebrow text-gold">{label}</div><div className="serif mt-1 text-3xl">{title}</div><span className="mt-3 inline-flex items-center text-sm">{explore}<ArrowRight size={15} className="ml-2"/></span></div></Link>;
}