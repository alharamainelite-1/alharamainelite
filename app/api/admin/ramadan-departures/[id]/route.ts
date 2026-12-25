import {NextResponse} from 'next/server';
import {getCurrentStaff} from '@/lib/supabase/auth';
import {getSupabaseAdmin} from '@/lib/supabase/server';
const ROLES=['SUPER_ADMIN','OPERATIONS_MANAGER','OPERATIONS_SUPERVISOR'];
export async function PATCH(req:Request,{params}:{params:Promise<{id:string}>}){
 const staff=await getCurrentStaff();if(!staff)return NextResponse.json({error:'Unauthorized'},{status:401});if(!ROLES.includes(staff.profile.role))return NextResponse.json({error:'Forbidden'},{status:403});
 const {id}=await params;if(!/^[0-9a-f-]{36}$/i.test(id))return NextResponse.json({error:'Invalid departure'},{status:400});
 const body=await req.json();const capacity=body.capacity_guests===null?null:Number(body.capacity_guests);
 if(body.request_enabled===true&&(capacity===null||!Number.isInteger(capacity)||capacity<1))return NextResponse.json({error:'Configure a guest capacity before enabling requests.'},{status:400});
 const departureDate=String(body.departure_date||'');const returnDate=String(body.expected_return_date||'');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(departureDate)||!/^\d{4}-\d{2}-\d{2}$/.test(returnDate)||returnDate<=departureDate)return NextResponse.json({error:'Enter valid expected departure and return dates.'},{status:400});
 if(!['OPEN','CLOSED'].includes(body.status)||typeof body.request_enabled!=='boolean'||typeof body.hijri_departure_label!=='string'||body.hijri_departure_label.length>80)return NextResponse.json({error:'Invalid departure details.'},{status:400});
 const {data:pkg}=await getSupabaseAdmin().from('packages').select('id').eq('slug','ramadan-umrah').maybeSingle();if(!pkg)return NextResponse.json({error:'Ramadan package not found.'},{status:404});
 const {data,error}=await getSupabaseAdmin().from('departures').update({departure_date:departureDate,expected_return_date:returnDate,hijri_departure_label:body.hijri_departure_label,capacity_guests:capacity,request_enabled:body.request_enabled,status:body.status}).eq('id',id).eq('package_id',pkg.id).eq('seasonal_key','ramadan-1448').select('id').maybeSingle();
 if(error||!data)return NextResponse.json({error:'Unable to update this Ramadan departure.'},{status:400});
 return NextResponse.json({success:true});
}