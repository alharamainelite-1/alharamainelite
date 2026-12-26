import {redirect} from 'next/navigation';
import {getCurrentStaff} from '@/lib/supabase/auth';
import {getSupabaseAdmin} from '@/lib/supabase/server';
import {RamadanDepartureControls} from '@/components/admin/RamadanDepartureControls';
import {RequestStatusForm} from '@/components/admin/RequestStatusForm';
const ROLES=['SUPER_ADMIN','OPERATIONS_MANAGER','OPERATIONS_SUPERVISOR','SALES','CUSTOMER_SERVICE','FINANCE'];
export default async function RamadanAdminPage(){
 const staff=await getCurrentStaff();if(!staff)redirect('/admin/login');if(!ROLES.includes(staff.profile.role))redirect('/admin');
 const db=getSupabaseAdmin();const {data:pkg}=await db.from('packages').select('id,price,currency').eq('slug','ramadan-umrah').maybeSingle();
 if(!pkg)return <section><h1 className="serif text-3xl">Ramadan Campaign 1448 AH</h1><p>Ramadan package record not found.</p></section>;
 const [{count:total},{count:newCount},{count:contacted},{count:arranging},{count:waiting},{count:confirmed},{count:awaitingPayment},{data:departures},{data:requests}]=await Promise.all([
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','NEW_REQUEST'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','CONTACTED'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','ARRANGEMENTS_IN_PROGRESS'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','WAITING_FOR_CUSTOMER'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','CONFIRMED'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','AWAITING_PAYMENT'),
  db.from('departures').select('id,hijri_departure_label,departure_date,expected_return_date,request_enabled,status').eq('package_id',pkg.id).eq('seasonal_key','ramadan-1448').order('departure_date'),
  db.from('journey_requests').select('id,reference,status,guest_count,estimated_total,currency,created_at,preferred_contact_method,departure_id,customers(full_name,email,whatsapp,country,city),departures(hijri_departure_label,departure_date)').eq('package_id',pkg.id).order('created_at',{ascending:false}).limit(100)
 ]);
 const {data:campaignBookings}=await db.from('bookings').select('booking_id,payment_status,status,guest_count').eq('package_id',pkg.id).neq('status','CANCELLED');
 const bookingIds=(campaignBookings||[]).map((b:any)=>b.booking_id);
 const {data:travelRows}=bookingIds.length?await db.from('booking_travel_admin').select('booking_id,flight_status,visa_status,ticket_status').in('booking_id',bookingIds):{data:[] as any[]};
 const travel=(travelRows||[]);
 const paymentPending=(campaignBookings||[]).filter((b:any)=>b.payment_status!=='RECEIVED').length;
 const fullyPaid=(campaignBookings||[]).filter((b:any)=>b.payment_status==='RECEIVED').length;
 const flightPending=travel.filter((x:any)=>!['BOOKED','NOT_REQUIRED'].includes(x.flight_status)).length;
 const visaPending=travel.filter((x:any)=>!['ISSUED','NOT_REQUIRED'].includes(x.visa_status)).length;
 const departureGuestCounts=new Map<string,number>();
 let departureOffset=0;
 const departurePageSize=1000;
 while(true){
  const {data:departureRequests,error:departureRequestsError}=await db.from('journey_requests').select('departure_id,guest_count').eq('package_id',pkg.id).neq('status','CANCELLED').not('departure_id','is',null).order('created_at',{ascending:true}).range(departureOffset,departureOffset+departurePageSize-1);
  if(departureRequestsError)throw departureRequestsError;
  for(const request of departureRequests||[]){
   if(request.departure_id)departureGuestCounts.set(request.departure_id,(departureGuestCounts.get(request.departure_id)||0)+Number(request.guest_count||0));
  }
  if(!departureRequests||departureRequests.length<departurePageSize)break;
  departureOffset+=departurePageSize;
 }
 const canManageDepartures=['SUPER_ADMIN','OPERATIONS_MANAGER','OPERATIONS_SUPERVISOR'].includes(staff.profile.role);
 const canViewCustomerRequests=['SUPER_ADMIN','SALES','CUSTOMER_SERVICE'].includes(staff.profile.role);
 const cards=[['Total Ramadan requests',total],['Awaiting contact',newCount],['Customers contacted',contacted],['Arrangements in progress',arranging],['Waiting for customer',waiting],['Awaiting payment',awaitingPayment],['Confirmed',confirmed],['Payment pending',paymentPending],['Fully paid',fullyPaid],['Flight arrangements pending',flightPending],['Visa arrangements pending',visaPending]];
 return <section className="pb-12"><div className="eyebrow">Seasonal campaign operations</div><h1 className="serif mt-2 text-4xl text-forest">Ramadan Campaign 1448 AH</h1><p className="mt-2 text-sm text-forest/60">RAMADAN UMRAH · $3,950 USD per guest · 13 days / 12 nights</p><div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value])=><div className="card p-5" key={String(label)}><div className="text-xs text-forest/55">{label}</div><div className="serif mt-2 text-3xl text-forest">{Number(value||0)}</div></div>)}</div><h2 className="serif mt-10 mb-4 text-3xl text-forest">Departure management</h2><p className="mb-5 text-sm text-forest/60">Each date accepts unlimited requests. The operations team creates multiple groups of 6–9 guests under the same date and closes requests manually.</p>{canManageDepartures?<RamadanDepartureControls initial={(departures||[]).map((d:any)=>({...d,reserved_guests:departureGuestCounts.get(d.id)||0})) as any[]}/>:<p className="rounded-xl bg-[#f7f3ea] p-4 text-sm text-forest/60">Departure dates and capacity are managed by authorized operations management.</p>}{canViewCustomerRequests&&<><h2 className="serif mt-10 mb-4 text-3xl text-forest">Ramadan customer requests</h2><div className="card overflow-x-auto"><table className="w-full min-w-[980px] text-left text-sm"><thead className="border-b border-forest/10 bg-[#faf8f2]"><tr>{['Reference','Customer','Departure','Guests','Estimate','Status','Contact'].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{(requests||[]).map((r:any)=><tr key={r.id} className="border-b border-forest/8"><td className="px-4 py-4 font-semibold">{r.reference}</td><td className="px-4 py-4"><div className="font-semibold">{r.customers?.full_name||'—'}</div><div className="text-xs text-forest/50">{r.customers?.country||''} · {r.customers?.city||''}</div></td><td className="px-4 py-4">{r.departures?.hijri_departure_label||'—'}<div className="text-xs text-forest/50">{r.departures?.departure_date||''}</div></td><td className="px-4 py-4">{r.guest_count}</td><td className="px-4 py-4">{r.currency} {Number(r.estimated_total||0).toLocaleString()}</td><td className="px-4 py-4"><RequestStatusForm id={r.id} status={r.status} reference={r.reference}/></td><td className="px-4 py-4"><div className="flex flex-col gap-2"><a className="text-forest underline" target="_blank" rel="noreferrer" href={'https://wa.me/'+String(r.customers?.whatsapp||'').replace(/[^0-9]/g,'')}>WhatsApp</a>{r.customers?.email&&<a className="text-forest underline" href={'mailto:'+r.customers.email}>Email</a>}</div></td></tr>)}{(!requests||requests.length===0)&&<tr><td colSpan={7} className="px-4 py-10 text-center text-forest/50">No Ramadan requests received yet.</td></tr>}</tbody></table></div></>}</section>;
}