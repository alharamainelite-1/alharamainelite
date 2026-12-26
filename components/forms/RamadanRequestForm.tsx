'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import {trackEvent} from '@/lib/analytics';
import {whatsappUrl} from '@/lib/whatsapp';
type Departure={id:string;departure_date:string;expected_return_date:string|null;hijri_departure_label:string|null;public_label:string|null};
type Locale='en'|'so'|'ar';
const copy={
 en:{departure:'Choose your departure',loading:'Loading available departures…',none:'There are no Ramadan departures currently open for requests. Please contact our team for an update.',guests:'Number of guests',name:'Full name',email:'Email address',phone:'WhatsApp / phone number',country:'Country of residence',city:'City of residence',contact:'Preferred contact method',whatsapp:'WhatsApp',emailContact:'Email',phoneContact:'Phone call',notes:'Additional notes (optional)',consent:'I agree to be contacted by ALHARAMAIN ELITE about this Ramadan Umrah request.',price:'Price per guest',total:'Estimated total',submit:'Submit Ramadan request',sending:'Submitting…',required:'Please complete all required fields and select an available departure.',error:'We could not submit your request. Please try again.',duration:'13 days / 12 nights',flight:'International flights and Umrah visa arrangements included',notice:'Submitting this request does not confirm your booking, issue flight tickets, or confirm visa issuance. Our team will contact you to coordinate the arrangements.',dateNote:'Expected dates based on planning calendar; subject to official confirmation.',whatsappCta:'Contact our team on WhatsApp',groupSize:'Groups are generally planned for approximately 6–9 guests per journey'},
 so:{departure:'Dooro taariikhda safarka',loading:'Waxaa la soo rarayaa taariikhaha la heli karo…',none:'Hadda ma jiraan safarro Ramadaan oo codsi laga diri karo. Fadlan kooxdayada kala xiriir wixii war ah.',guests:'Tirada martida',name:'Magaca oo buuxa',email:'Cinwaanka iimaylka',phone:'WhatsApp / lambarka telefoonka',country:'Dalka aad degan tahay',city:'Magaalada aad degan tahay',contact:'Habka xiriirka aad doorbidayso',whatsapp:'WhatsApp',emailContact:'Iimayl',phoneContact:'Wicitaan telefoon',notes:'Faahfaahin dheeraad ah (ikhtiyaari)',consent:'Waxaan oggolahay in ALHARAMAIN ELITE igala soo xiriirto codsigan Cumrada Ramadaanka.',price:'Qiimaha qofkiiba',total:'Wadarta qiyaasta',submit:'Dir codsiga Cumrada Ramadaanka',sending:'Waa la dirayaa…',required:'Fadlan buuxi meelaha loo baahan yahay oo dooro taariikh safar oo la heli karo.',error:'Codsiga lama diri karin. Fadlan mar kale isku day.',duration:'13 maalmood / 12 habeen',flight:'Duulimaadyada caalamiga ah iyo diyaarinta fiisaha Cumrada waa ku jiraan',notice:'Dirista codsigan ma xaqiijinayso booking, tigidh diyaaradeed ama bixinta fiiso. Kooxdayadu way kula soo xiriiri doontaa si ay u dhamaystirto qabanqaabada.',dateNote:'Taariikhaha la filayo waxay ku salaysan yihiin jadwalka qorshaynta; waxay sugayaan xaqiijin rasmi ah.',whatsappCta:'WhatsApp kala xiriir kooxdayada',groupSize:'Koox kasta waxaa guud ahaan loo qorsheeyaa qiyaastii 6–9 marti safarkiiba'},
 ar:{departure:'اختر موعد المغادرة',loading:'جارٍ تحميل مواعيد المغادرة المتاحة…',none:'لا توجد حاليًا مواعيد رمضان مفتوحة لاستقبال الطلبات. يرجى التواصل مع فريقنا لمعرفة المستجدات.',guests:'عدد الضيوف',name:'الاسم الكامل',email:'البريد الإلكتروني',phone:'واتساب / رقم الهاتف',country:'بلد الإقامة',city:'مدينة الإقامة',contact:'وسيلة التواصل المفضلة',whatsapp:'واتساب',emailContact:'البريد الإلكتروني',phoneContact:'مكالمة هاتفية',notes:'ملاحظات إضافية (اختياري)',consent:'أوافق على تواصل ALHARAMAIN ELITE معي بشأن طلب عمرة رمضان.',price:'السعر لكل ضيف',total:'التكلفة الإجمالية التقديرية',submit:'إرسال طلب عمرة رمضان',sending:'جارٍ الإرسال…',required:'يرجى استكمال البيانات المطلوبة واختيار موعد متاح.',error:'تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.',duration:'13 يومًا / 12 ليلة',flight:'تشمل ترتيبات الرحلات الدولية وتأشيرة العمرة',notice:'إرسال الطلب لا يؤكد الحجز ولا يصدر تذاكر الطيران أو يؤكد إصدار التأشيرة. سيتواصل معك فريقنا لاستكمال الترتيبات.',dateNote:'التواريخ المتوقعة وفق تقويم التخطيط، وتخضع للتأكيد الرسمي.',whatsappCta:'تواصل مع فريقنا عبر واتساب',groupSize:'يُخطط عادةً لأن تضم كل رحلة مجموعة من 6 إلى 9 ضيوف تقريبًا'}
};
function dateLabel(date:string,locale:Locale){return new Intl.DateTimeFormat(locale==='ar'?'ar-SA':locale==='so'?'so-SO':'en-US',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));}
export function RamadanRequestForm({locale}:{locale:Locale}){
 const router=useRouter();const t=copy[locale];
 const [departures,setDepartures]=useState<Departure[]>([]);const [loadingDates,setLoadingDates]=useState(true);
 const [departureId,setDepartureId]=useState('');const [guests,setGuests]=useState(1);
 const [form,setForm]=useState({fullName:'',email:'',whatsapp:'',country:'',city:'',preferredContactMethod:'WHATSAPP',additionalNotes:''});
 const started=useRef(false);
 const [consent,setConsent]=useState(false);const [loading,setLoading]=useState(false);const [error,setError]=useState('');
 useEffect(()=>{trackEvent('ramadan_package_view',{language:locale});},[locale]);
 useEffect(()=>{let live=true;fetch('/api/departures?package=ramadan-umrah',{cache:'no-store'}).then(r=>r.json()).then(v=>{if(live&&Array.isArray(v.departures)){setDepartures(v.departures);setDepartureId(v.departures[0]?.id||'');}}).catch(()=>{}).finally(()=>{if(live)setLoadingDates(false)});return()=>{live=false}},[]);
 const total=useMemo(()=>guests*3950,[guests]);
 function update(key:string,value:string){setForm(old=>({...old,[key]:value}));}
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setError('');if(!departureId||!consent){setError(t.required);return;}setLoading(true);try{
  const res=await fetch('/api/journey-requests',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...form,idempotencyKey:crypto.randomUUID(),packageSlug:'ramadan-umrah',guestCount:guests,departureId,expectedTravelDate:'',expectedPeriodStart:'',expectedPeriodEnd:'',expectedPeriodLabel:'Ramadan 1448 AH selected departure',preferredLanguage:locale,journeyPreference:'SHARED',contactConsent:consent,leadSource:'PUBLIC'})});
  const data=await res.json();if(!res.ok)throw new Error(data.error||'Request failed');
  trackEvent('ramadan_request_submitted',{guest_count:guests,total:data.total,language:locale,departure_id:departureId});
  router.push('/request-success?reference='+encodeURIComponent(data.reference)+'&total='+data.total+'&campaign=ramadan');
 }catch{setError(t.error)}finally{setLoading(false)}}
 const wa=whatsappUrl('Hello ALHARAMAIN ELITE, I would like to ask about the Ramadan Umrah 1448 AH package.');
 return <form onSubmit={submit} onFocusCapture={()=>{if(!started.current){started.current=true;trackEvent('ramadan_request_started',{language:locale});}}} className="card grid gap-5 p-6 md:p-8">
  <div><div className="eyebrow">RAMADAN UMRAH 1448 AH</div><h2 className="serif mt-2 text-3xl text-forest">{t.departure}</h2></div>
  {loadingDates?<p className="text-sm text-forest/60" role="status">{t.loading}</p>:departures.length===0?<div className="rounded-2xl bg-[#f7f3ea] p-5 text-sm leading-6 text-forest/70">{t.none}<a className="mt-3 block font-semibold underline" href={wa} target="_blank" rel="noreferrer" onClick={()=>trackEvent('ramadan_whatsapp_click',{source:'ramadan-form-empty'})}>{t.whatsappCta}</a></div>:<label className="block">{t.departure}<select required value={departureId} onChange={e=>{setDepartureId(e.target.value);trackEvent('ramadan_departure_selected',{departure_id:e.target.value})}}>{departures.map(d=><option key={d.id} value={d.id}>{d.hijri_departure_label||d.public_label} — {dateLabel(d.departure_date,locale)}{d.expected_return_date?' – '+dateLabel(d.expected_return_date,locale):''}</option>)}</select><span className="mt-2 block text-xs text-forest/50">{t.dateNote}</span></label>}
  <label>{t.guests}<input type="number" min="1" max="9" value={guests} onChange={e=>{const n=Math.max(1,Math.min(9,Number(e.target.value)||1));setGuests(n);trackEvent('ramadan_guest_count_changed',{guest_count:n})}}/></label>
  <div className="grid gap-4 sm:grid-cols-2">
   <label>{t.name}<input required minLength={2} maxLength={120} autoComplete="name" value={form.fullName} onChange={e=>update('fullName',e.target.value)}/></label>
   <label>{t.email}<input required type="email" autoComplete="email" value={form.email} onChange={e=>update('email',e.target.value)}/></label>
   <label>{t.phone}<input required minLength={7} maxLength={30} autoComplete="tel" value={form.whatsapp} onChange={e=>update('whatsapp',e.target.value)}/></label>
   <label>{t.country}<input required value={form.country} onChange={e=>update('country',e.target.value)}/></label>
   <label>{t.city}<input required value={form.city} onChange={e=>update('city',e.target.value)}/></label>
   <label>{t.contact}<select value={form.preferredContactMethod} onChange={e=>update('preferredContactMethod',e.target.value)}><option value="WHATSAPP">{t.whatsapp}</option><option value="EMAIL">{t.emailContact}</option><option value="PHONE">{t.phoneContact}</option></select></label>
  </div>
  <label>{t.notes}<textarea rows={4} maxLength={2000} value={form.additionalNotes} onChange={e=>update('additionalNotes',e.target.value)}/></label>
  <p className="text-xs leading-5 text-forest/60">{t.groupSize}</p>
  <div className="rounded-2xl border border-gold/30 bg-[#fffaf0] p-5"><div className="flex justify-between gap-4 text-sm"><span>{t.price}</span><b>$3,950 USD</b></div><div className="mt-3 flex justify-between gap-4 text-sm"><span>{t.guests}: {guests}</span><b className="serif text-2xl text-forest">\${total.toLocaleString('en-US')} USD</b></div><p className="mt-3 text-xs leading-5 text-forest/60">{t.duration} · {t.flight}</p></div>
  <label className="flex items-start gap-3 text-sm leading-6 text-forest/70"><input className="mt-1 h-4 w-4" type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>{t.consent}</span></label>
  <p className="text-xs leading-5 text-forest/55">{t.notice}</p>
  {error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
  <button className="btn btn-primary w-full" disabled={loading||loadingDates||departures.length===0}>{loading?t.sending:t.submit}</button>
 </form>;
}
