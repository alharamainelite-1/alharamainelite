import {redirect} from 'next/navigation';
import {getCurrentStaff} from '@/lib/supabase/auth';
import {getSupabaseAdmin} from '@/lib/supabase/server';
import {RamadanDepartureControls} from '@/components/admin/RamadanDepartureControls';
const ROLES=['SUPER_ADMIN','OPERATIONS_MANAGER','OPERATIONS_SUPERVISOR','SALES','CUSTOMER_SERVICE','FINANCE'];
export default async function RamadanAdminPage(){
 const staff=await getCurrentStaff();if(!staff)redirect('/admin/login');if(!ROLES.includes(staff.profile.role))redirect('/admin');
 const db=getSupabaseAdmin();const {data:pkg}=await db.from('packages').select('id,price,currency').eq('slug','ramadan-umrah').maybeSingle();
 if(!pkg)return <section><h1 className="serif text-3xl">Ramadan Campaign 1448 AH</h1><p>Ramadan package record not found.</p></section>;
 const [{count:total},{count:newCount},{count:contacted},{count:arranging},{count:waiting},{count:confirmed},{count:awaitingPayment},{data:departures}]=await Promise.all([
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','NEW_REQUEST'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','CONTACTED'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','ARRANGEMENTS_IN_PROGRESS'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','WAITING_FOR_CUSTOMER'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','CONFIRMED'),
  db.from('journey_requests').select('*',{count:'exact',head:true}).eq('package_id',pkg.id).eq('ramadan_stage','AWAITING_PAYMENT'),
  db.from('departures').select('id,hijri_departure_label,departure_date,expected_return_date,request_enabled,capacity_guests,status').eq('package_id',pkg.id).eq('seasonal_key','ramadan-1448').order('departure_date')
 ]);
 const cards=[['Total Ramadan requests',total],['Awaiting contact',newCount],['Customers contacted',contacted],['Arrangements in progress',arranging],['Waiting for customer',waiting],['Awaiting payment',awaitingPayment],['Confirmed',confirmed]];
 return <section className="pb-12"><div className="eyebrow">Seasonal campaign operations</div><h1 className="serif mt-2 text-4xl text-forest">Ramadan Campaign 1448 AH</h1><p className="mt-2 text-sm text-forest/60">RAMADAN UMRAH · $3,950 USD per guest · 13 days / 12 nights</p><div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value])=><div className="card p-5" key={String(label)}><div className="text-xs text-forest/55">{label}</div><div className="serif mt-2 text-3xl text-forest">{Number(value||0)}</div></div>)}</div><h2 className="serif mt-10 mb-4 text-3xl text-forest">Departure management</h2><p className="mb-5 text-sm text-forest/60">Set capacity and verify expected dates before enabling public requests. Capacity is intentionally unset until an administrator configures it.</p><RamadanDepartureControls initial={(departures||[]) as any[]}/><p className="mt-8 text-sm text-forest/55">Customer request details and contact follow-up remain in the existing Journey Requests workspace, filtered by the Ramadan Umrah package.</p></section>;
}