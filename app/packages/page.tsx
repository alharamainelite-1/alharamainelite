import Link from 'next/link';
import {headers} from 'next/headers';
import {defaultLocale,isLocale} from '@/lib/i18n';
import {packages} from '@/lib/site';
import PackageItineraryPreview from '@/components/PackageItineraryPreview';
import {getSupabaseAdmin} from '@/lib/supabase/server';
import {localizedPath} from '@/lib/seo';
import TrackedLink from '@/components/marketing/TrackedLink';

export const dynamic='force-dynamic';
export const revalidate=0;

function departureLabel(date:string,locale:string){return new Intl.DateTimeFormat(locale==='ar'?'ar-SA':locale==='so'?'so-SO':'en-US',{day:'numeric',month:'short',year:'numeric'}).format(new Date(date+'T12:00:00Z'));}
function riyadhToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}

const images={
  signature:'https://images.pexels.com/photos/32839113/pexels-photo-32839113.jpeg?auto=compress&cs=tinysrgb&w=2200',
  elite:'https://images.pexels.com/photos/18360295/pexels-photo-18360295.jpeg?auto=compress&cs=tinysrgb&w=1800',
};

const copy={
  en:{
    availableDepartures:'Available departure dates',noDepartures:'No open dates at the moment. Contact our team for a suitable date.',eyebrow:'Our Umrah journeys',title:'CHOOSE THE JOURNEY THAT FITS YOUR PEOPLE.',intro:'Created for Somali Muslims living in the UK, USA, Canada, Europe and Australia. Compare two 10-day / 9-night journeys with transparent per-guest pricing and thoughtful personal support.',perGuest:'per guest',
    best:'Best for',signatureBest:'Guests who want premium comfort, private transport for the included journey movements and a calm small-group experience.',eliteBest:'Guests who want a higher accommodation level, private transport for included local movements and the added convenience of two Haramain Train journeys.',
    notIncluded:'Always clear',notText:'International flights, personal expenses and any service not expressly confirmed in your final itinerary are not included.',
    request:'Plan this journey',compare:'At a glance',compareText:'Both journeys share the same thoughtful foundation. ELITE adds a higher accommodation level and Two Haramain Train journeys: Makkah → Madinah and Madinah → Jeddah Airport.',
    processTitle:'FROM INTEREST TO JOURNEY',process:[['01','Choose','Select Signature or Elite and tell us how many guests are travelling.'],['02','Share your period','You can give an expected date or an approximate travel period. A confirmed flight date is not required.'],['03','Speak with us','We review your request and continue the details with you on WhatsApp.'],['04','Confirm','Your final itinerary and payment instructions are provided before the booking is confirmed.']],
    note:'No hidden package price. Your estimate is simply price × guests.',
    familyTitle:'FAMILY & FRIENDS',familyBest:'A private Umrah journey created exclusively for your family or friends. Your group stays together — we never add unrelated customers.',familyDetails:['Private group, just your people','Personalised arrangements after checking availability','10 days / 9 nights','A tailored quote prepared by our team'],familyCta:'Request a private quote',familyTag:'Private journey',familyNoPrice:'No automatic price. We review your group and travel plans, check availability, then prepare your quote.',
    duration:'10 days / 9 nights',features:['Premium hotels in Makkah & Madinah','Daily breakfast','Private transport for included journey movements','Guided Makkah & Madinah ziyarat','Jeddah experience','Cultural experiences as applicable','SIM card with internet','Journey support','Saudi tourist visa arranged by our team, subject to eligibility and approval','Travel health insurance arranged for your journey, subject to policy terms','Small group structure'],eliteHotel:'Luxury hotels in Makkah & Madinah',eliteExtra:['Haramain Train'],premium:'Premium level',higher:'Higher level'
  },
  so:{
    availableDepartures:'Taariikhaha safarka ee furan',noDepartures:'Hadda ma jiraan taariikho furan. Nala soo xiriir si aan kuu helno taariikh kugu habboon.',eyebrow:'Safarradeenna Cumrada',title:'DOORO SAFARKA KU HABBOON DADKAAGA.',intro:'Waxaa loo habeeyey Muslimiinta Soomaaliyeed ee ku nool UK, USA, Canada, Yurub iyo Australia. Isbarbar dhig laba safar oo 10 maalmood iyo 9 habeen ah, leh qiime qofkiiba oo cad iyo taageero gaar ah.',perGuest:'qofkiiba',
    best:'Ku habboon',signatureBest:'Martida rabta raaxo heer sare ah, qorshe cad iyo khibrad koox yar oo deggan.',eliteBest:'Martida rabta hoy heer sare ah iyo faa’iidada Haramain Train marka uu ku habboon yahay qorshaha.',
    notIncluded:'Wax walba si cad',notText:'Duulimaadyada caalamiga ah, kharashaadka gaarka ah iyo adeeg kasta oo aan si cad loogu xaqiijin jadwalka ugu dambeeya kuma jiraan.',
    request:'Qorshee safarkan',compare:'Marka la soo koobo',compareText:'Labada safar waxay wadaagaan aasaas isku mid ah. ELITE wuxuu ku daraa heer hoy oo sare iyo Haramain Train marka uu ku habboon yahay.',
    processTitle:'LAGA BILAABO XIISAHA ILAA SAFARKA',process:[['01','Dooro','Dooro Signature ama Elite oo sheeg tirada martida.'],['02','Sheeg muddada','Waxaad bixin kartaa taariikh la filayo ama muddo qiyaas ah. Taariikh duulimaad la xaqiijiyay looma baahna.'],['03','Nala hadal','Waxaan dib u eegaynaa codsigaaga, kadibna faahfaahinta kula sii wadaynaa WhatsApp.'],['04','Xaqiiji','Jadwalka ugu dambeeya iyo tilmaamaha lacag-bixinta ayaa lagu siinayaa ka hor xaqiijinta booking-ka.']],
    note:'Qiime qarsoon ma jiro. Qiyaastu waa qiimaha qofkiiba × tirada martida.',
    familyTitle:'QOYSKA & SAAXIIBBADA',familyBest:'Safar Cumro oo gaar u ah qoyskaaga ama saaxiibbadaa. Kooxdiinnu waxay wada safri doontaan — macaamiil kale laguma dari doono.',familyDetails:['Koox gaar ah oo dadkiinna keliya ah','Qorshe gaar ah kadib hubinta helitaanka','10 maalmood / 9 habeen','Kooxdayadu waxay idiin diyaarinaysaa qiime gaar ah'],familyCta:'Codso qiime gaar ah',familyTag:'Safar gaar ah',familyNoPrice:'Qiime si otomaatig ah looma xisaabiyo. Waxaan dib u eegaynaa kooxdaada iyo qorshaha safarka, hubinaynaa helitaanka, kadibna waxaan diyaarinaynaa qiime.',
    duration:'10 maalmood / 9 habeen',features:['Hoteello heer sare ah oo ku yaal Makkah iyo Madiinah','Quraac maalinle ah','Gaadiid gaar ah sida ku cad qorshaha safarka','Ziyaaro la hagayo oo Makkah iyo Madiinah ah','Khibradda Jeddah','Khibrado dhaqameed marka ay khuseeyaan','SIM card leh internet','Taageero inta safarku socdo','Fiisaha dalxiiska Sacuudiga oo kooxdeennu kuu diyaarinayso, iyadoo ku xiran u-qalmitaanka iyo oggolaanshaha','Caymis caafimaad safar oo aan kuu diyaarinayno, iyadoo la raacayo shuruudaha caymiska','Qaab koox yar ah'],eliteHotel:'Hoteello luxury ah oo ku yaal Makkah iyo Madiinah',eliteExtra:['Tareenka Xaramaynka'],premium:'Heer sare',higher:'Heer ka sarreeya'
  },
  ar:{
    availableDepartures:'مواعيد الانطلاق المتاحة',noDepartures:'لا توجد مواعيد مفتوحة حاليًا. تواصل معنا لاختيار موعد مناسب.',eyebrow:'رحلات العمرة لدينا',title:'اختر الرحلة التي تناسب مجموعتك.',intro:'صُممت مع مراعاة المسلمين الصوماليين المقيمين في المملكة المتحدة والولايات المتحدة وكندا وأوروبا وأستراليا. قارن بين رحلتين لمدة 10 أيام و9 ليالٍ بأسعار واضحة لكل ضيف ودعم شخصي.',perGuest:'للضيف',
    best:'مناسبة لمن',signatureBest:'من يريد راحة راقية وترتيبات واضحة وتجربة هادئة ضمن مجموعة صغيرة.',eliteBest:'من يريد مستوى إقامة أعلى مع ميزة قطار الحرمين حيث يناسب البرنامج.',
    notIncluded:'كل شيء واضح',notText:'الرحلات الدولية والمصاريف الشخصية وأي خدمة لم يتم تأكيدها صراحة في برنامجك النهائي غير مشمولة.',
    request:'خطط لهذه الرحلة',compare:'في لمحة',compareText:'تشترك الرحلتان في الأساس نفسه. وتضيف ELITE مستوى إقامة أعلى وقطار الحرمين حيث يناسب البرنامج.',
    processTitle:'من الاهتمام إلى الرحلة',process:[['01','اختر','اختر SIGNATURE أو ELITE وحدد عدد الضيوف.'],['02','شارك الفترة','يمكنك إرسال تاريخ متوقع أو فترة تقريبية. لا تحتاج إلى تاريخ رحلة طيران مؤكد.'],['03','تحدث معنا','نراجع طلبك ونكمل التفاصيل معك عبر واتساب.'],['04','أكد','نرسل البرنامج النهائي وتعليمات التحويل البنكي قبل تأكيد الحجز.']],
    note:'لا توجد أسعار مخفية. التقدير ببساطة: سعر الضيف × عدد الضيوف.',
    familyTitle:'العائلة والأصدقاء',familyBest:'رحلة عمرة خاصة لعائلتكم أو أصدقائكم وحدكم. تبقون مجموعة واحدة، ولن نضم إليكم عملاء من مجموعات أخرى.',familyDetails:['رحلة خاصة بمجموعتكم فقط','ترتيبات مخصصة بعد التحقق من التوافر','10 أيام / 9 ليالٍ','فريقنا يعد لكم عرض سعر مخصصًا'],familyCta:'اطلب عرض سعر خاصًا',familyTag:'رحلة خاصة',familyNoPrice:'لا يوجد سعر تلقائي. نراجع تفاصيل مجموعتكم وموعد السفر ونتحقق من التوافر، ثم نعد عرض السعر المناسب.',
    duration:'10 أيام / 9 ليالٍ',features:['فنادق راقية في مكة والمدينة','إفطار يومي','تنقلات خاصة حسب البرنامج','زيارات إرشادية في مكة والمدينة','تجربة جدة','تجارب ثقافية حسب البرنامج','شريحة SIM مع إنترنت','دعم طوال الرحلة','استخراج التأشيرة السياحية السعودية من خلال فريقنا، وفق الأهلية وموافقة الجهات المختصة','ترتيب التأمين الصحي للسفر طوال الرحلة، وفق شروط الوثيقة وتغطيتها','تنظيم ضمن مجموعة صغيرة'],eliteHotel:'فنادق فاخرة في مكة والمدينة',eliteExtra:['قطار الحرمين'],premium:'مستوى راقٍ',higher:'مستوى أعلى'
  }
} as const;

export default async function Packages(){
  const raw=(await headers()).get('x-he-locale');
  const l=isLocale(raw ?? undefined)?(raw ?? defaultLocale) as 'en' | 'so' | 'ar':defaultLocale;
  const t=copy[l];
  let departures:{id:string;departure_date:string}[]=[];
  try{const {data,error}=await getSupabaseAdmin().from('departures').select('id,departure_date').is('seasonal_key',null).eq('status','OPEN').gte('departure_date',riyadhToday()).order('departure_date',{ascending:true}).limit(8);if(error)throw error;departures=data||[];}catch(error){console.error('public_package_departures_load_failed',error);}
  const notBoxes=l==='ar'?['الرحلات الدولية','المصاريف الشخصية','الخدمات غير المؤكدة']:l==='so'?['Duulimaadyada caalamiga ah','Kharashaadka gaarka ah','Adeegyada aan la xaqiijin']:['International flights','Personal expenses','Unconfirmed services'];
  const cards=[
    {p:packages.signature,image:images.signature,best:t.signatureBest,extra:t.features},
    {p:packages.elite,image:images.elite,best:t.eliteBest,extra:[t.eliteHotel,...t.features.slice(1),...t.eliteExtra]},
  ];
  return <div>
    <section className="relative overflow-hidden bg-forest text-white">
      <div className="absolute inset-0"><img src={images.signature} alt="" className="h-full w-full object-cover opacity-25"/><div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/55"/></div>
      <div className="container relative py-24 md:py-32"><div className="max-w-4xl"><div className="eyebrow">{t.eyebrow}</div><h1 className="serif mt-5 text-5xl leading-[.98] md:text-7xl">{t.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{t.intro}</p><div className="mt-8 flex flex-wrap gap-3"><Link href={localizedPath("/request-journey",l)} className="btn bg-gold text-forest">{t.request}</Link><a href="#compare" className="btn border border-white/35 text-white">{t.compare}</a></div></div></div>
    </section>
    <section className="section"><div className="container">
      <Link href={localizedPath('/ramadan-umrah',l)} className="mb-8 grid gap-5 overflow-hidden rounded-[28px] border border-gold/45 bg-forest p-7 text-white shadow-[0_20px_70px_rgba(6,63,53,.12)] md:grid-cols-[1fr_auto] md:items-center md:p-9"><div><div className="eyebrow text-gold">RAMADAN 1448 AH · SEASONAL JOURNEY</div><h2 className="serif mt-2 text-3xl md:text-4xl">{l==='ar'?'عمرة رمضان 2027':l==='so'?'Cumrada Ramadaanka 2027':'Ramadan Umrah 2027'}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">{l==='ar'?'13 يومًا و12 ليلة · ترتيبات الطيران والتأشيرة مشمولة':l==='so'?'13 maalmood iyo 12 habeen · duulimaadyo iyo fiiso ku jiraan':'13 days / 12 nights · Flights and visa arrangements included'}</p></div><div className="flex items-center justify-between gap-5 md:block md:text-right"><div className="serif text-3xl text-gold">$3,950</div><div className="text-xs text-white/65">{l==='ar'?'للضيف الواحد':l==='so'?'qofkiiba':'per guest'}</div><span className="mt-3 inline-flex text-sm font-semibold underline underline-offset-4">{l==='ar'?'اكتشف الباقة':l==='so'?'Eeg xirmada':'Explore package'} →</span></div></Link>
      <div className="grid gap-7 lg:grid-cols-3">
        {cards.map(({p,image,best,extra})=><article key={p.slug} className="overflow-hidden rounded-[28px] border border-forest/10 bg-white shadow-[0_28px_90px_rgba(6,63,53,.09)]">
          <div className="relative h-56 overflow-hidden"><img src={image} alt={l==='ar'?(p.slug==='elite'?'المدينة المنورة':'مكة المكرمة'):(l==='so'?(p.slug==='elite'?'Madiinah':'Makkah'):(p.slug==='elite'?'Madinah':'Makkah'))} className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent"/>
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white"><div><div className="eyebrow text-gold">{p.name}</div><div className="serif mt-1 text-3xl">{t.duration}</div></div><span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs backdrop-blur">{p.slug==='elite'?t.higher:t.premium}</span></div>
          </div>
          <div className="p-7 md:p-9"><div className="flex flex-wrap items-end justify-between gap-4"><div><div className="eyebrow">{t.best}</div><p className="mt-2 max-w-xl text-base leading-7 text-forest/65">{best}</p></div><div className="text-right"><div className="serif text-5xl text-forest">{'$'+p.price.toLocaleString()}</div><div className="text-sm text-forest/45">{t.perGuest}</div></div></div>
            <div className="mt-7 grid gap-3 border-t border-forest/10 pt-7 sm:grid-cols-2">{extra.map(f=><div key={f} className="flex gap-3 text-sm leading-6 text-forest/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"/>{f}</div>)}</div>
            <PackageItineraryPreview locale={l} slug={p.slug as 'signature'|'elite'}/>
            <div className="mt-7 rounded-2xl border border-gold/25 bg-[#f7f3ea] p-5"><div className="text-xs font-bold uppercase tracking-[.12em] text-[#9b6a10]">{t.availableDepartures}</div>{departures.length?<div className="mt-3 flex flex-wrap gap-2">{departures.map(d=><TrackedLink key={d.id} href={localizedPath('/request-journey',l)+'?package='+p.slug+'&departure='+encodeURIComponent(d.id)} eventName="package_selection" eventParams={{package:p.slug,source:"packages-departure-date"}} className="rounded-xl border border-forest/15 bg-white px-3 py-2 text-sm font-semibold text-forest transition hover:border-gold">{departureLabel(d.departure_date,l)}</TrackedLink>)}</div>:<p className="mt-2 text-sm leading-6 text-forest/60">{t.noDepartures}</p>}</div>
            <TrackedLink href={localizedPath('/packages/'+p.slug,l)} eventName="package_selection" eventParams={{package:p.slug,source:"packages-page"}} className="btn btn-primary mt-8 w-full">{t.request}</TrackedLink>
          </div>
        </article>)}
        <article className="overflow-hidden rounded-[28px] border border-gold/50 bg-white shadow-[0_28px_90px_rgba(6,63,53,.09)]">
          <div className="relative h-56 overflow-hidden">
            <img src="https://images.pexels.com/photos/8112552/pexels-photo-8112552.jpeg?auto=compress&cs=tinysrgb&w=1800" alt={t.familyTitle} className="h-full w-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent"/>
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="eyebrow text-gold">{t.familyTag}</div>
              <div className="serif mt-1 text-3xl">{t.familyTitle}</div>
              <div className="mt-2 text-sm text-white/85">{t.duration}</div>
            </div>
          </div>
          <div className="p-7 md:p-9">
            <div className="eyebrow">{t.best}</div>
            <p className="mt-2 text-base leading-7 text-forest/70">{t.familyBest}</p>
            <div className="mt-6 rounded-2xl border border-gold/30 bg-[#f7f3ea] p-5">
              <div className="serif text-2xl text-forest">{t.familyTag}</div>
              <p className="mt-2 text-sm leading-6 text-forest/70">{t.familyNoPrice}</p>
            </div>
            <div className="mt-6 grid gap-3 border-t border-forest/10 pt-6">
              {t.familyDetails.map(item=><div key={item} className="flex gap-3 text-sm leading-6 text-forest/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"/>{item}</div>)}
            </div>
            <Link href={localizedPath("/family-friends",l)} className="btn btn-primary mt-8 w-full">{t.familyCta}</Link>
          </div>
        </article>
      </div>
      <div id="compare" className="mt-10 grid gap-6 md:grid-cols-2"><div className="card p-7 md:p-8"><div className="eyebrow">SIGNATURE</div><h2 className="serif mt-2 text-3xl text-forest">$2,000 <span className="font-sans text-sm text-forest/45">/ {t.perGuest}</span></h2><p className="mt-3 leading-7 text-forest/60">{t.signatureBest}</p></div><div className="card border-gold p-7 md:p-8"><div className="eyebrow">ELITE</div><h2 className="serif mt-2 text-3xl text-forest">$2,500 <span className="font-sans text-sm text-forest/45">/ {t.perGuest}</span></h2><p className="mt-3 leading-7 text-forest/60">{t.eliteBest}</p></div></div>
      <div className="mt-10 rounded-[28px] bg-[#f7f3ea] p-7 md:p-10"><div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-center"><div><div className="eyebrow">{t.notIncluded}</div><h2 className="serif mt-3 text-3xl text-forest">{t.notText}</h2></div><div className="grid gap-3 sm:grid-cols-3">{notBoxes.map(x=><div key={x} className="border border-forest/10 bg-white p-4 text-sm text-forest/65">{x}</div>)}</div></div></div>
      <div className="mt-12"><div className="max-w-3xl"><div className="eyebrow">{t.processTitle}</div><h2 className="serif mt-3 text-4xl text-forest md:text-5xl">{t.compare}</h2></div><div className="mt-7 grid gap-4 md:grid-cols-4">{t.process.map(([n,title,text])=><div className="card p-6" key={n}><div className="eyebrow">{n}</div><h3 className="serif mt-3 text-2xl text-forest">{title}</h3><p className="mt-3 text-sm leading-6 text-forest/60">{text}</p></div>)}</div></div>
      <div className="mt-10 flex flex-col gap-5 rounded-[28px] bg-forest p-7 text-white md:flex-row md:items-center md:justify-between md:p-9"><div><div className="eyebrow">{t.compare}</div><p className="mt-2 max-w-3xl leading-7 text-white/70">{t.compareText}</p><p className="mt-3 text-sm text-gold">{t.note}</p></div><Link href={localizedPath("/request-journey",l)} className="btn shrink-0 bg-gold text-forest">{t.request}</Link></div>
    </div></section>
  </div>;
}
