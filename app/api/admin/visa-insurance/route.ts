import {NextResponse} from 'next/server';
import {revalidatePath} from 'next/cache';
import {getCurrentStaff} from '@/lib/supabase/auth';
import {getSupabaseAdmin} from '@/lib/supabase/server';
const ROLES=['SUPER_ADMIN','OPERATIONS_MANAGER','OPERATIONS','SALES'];
const VISA=['NOT_STARTED','DOCUMENTS_PENDING','SUBMITTED','UNDER_REVIEW','ISSUED','REJECTED','NOT_REQUIRED'];
const INSURANCE=['NOT_STARTED','PENDING','ISSUED','NOT_REQUIRED'];
const FLIGHT=['NOT_STARTED','ARRANGEMENT_PENDING','CUSTOMER_OPTIONS_PENDING','ITINERARY_PROPOSED','BOOKED','CANCELLED','NOT_REQUIRED'];
const TICKET=['NOT_ISSUED','PENDING','ISSUED','CANCELLED'];
const DOCS=['NOT_STARTED','PENDING','RECEIVED','INCOMPLETE','NOT_REQUIRED'];
async function authorized(){const staff=await getCurrentStaff();if(!staff)return {staff:null,response:NextResponse.json({error:'Unauthorized.'},{status:401})};if(!ROLES.includes(staff.profile.role))return {staff,response:NextResponse.json({error:'Access denied.'},{status:403})};return {staff,response:null};}
export async function PATCH(req:Request){
 const {staff,response}=await authorized();if(response)return response;
 const b=await req.json().catch(()=>null) as any;
 if(!b?.booking_id||!VISA.includes(b.visa_status)||!INSURANCE.includes(b.insurance_status)||!FLIGHT.includes(b.flight_status)||!TICKET.includes(b.ticket_status)||!DOCS.includes(b.visa_documents_status))return NextResponse.json({error:'Invalid travel status.'},{status:400});
 if(b.ticket_status==='ISSUED'&&!String(b.ticket_reference||'').trim())return NextResponse.json({error:'A ticket reference is required before marking a ticket issued.'},{status:400});
 if(b.visa_status==='ISSUED'&&(!String(b.visa_submission_reference||'').trim()||!b.visa_issued_at))return NextResponse.json({error:'A visa reference and issuance date are required before marking a visa issued.'},{status:400});
 if(b.flight_status==='BOOKED'&&(!String(b.airline||'').trim()||!String(b.flight_number||'').trim()))return NextResponse.json({error:'Airline and flight number are required before marking the flight booked.'},{status:400});
 const notes=String(b.internal_notes||'').trim();
 if(notes.length>2000)return NextResponse.json({error:'Notes exceed the allowed length.'},{status:400});
 const s=getSupabaseAdmin();
 const {data:booking,error:bookingError}=await s.from('bookings').select('id').eq('id',b.booking_id).is('archived_at',null).maybeSingle();
 if(bookingError||!booking)return NextResponse.json({error:'Booking not found.'},{status:404});
 const {data:before}=await s.from('booking_travel_admin').select('*').eq('booking_id',booking.id).maybeSingle();
 const values={booking_id:booking.id,visa_status:b.visa_status,insurance_status:b.insurance_status,internal_notes:notes||null,updated_by:staff!.profile.id,updated_at:new Date().toISOString(),
 flight_status:b.flight_status,airline:String(b.airline||'').trim()||null,flight_number:String(b.flight_number||'').trim()||null,
 outbound_departure_at:b.outbound_departure_at||null,return_departure_at:b.return_departure_at||null,
 ticket_status:b.ticket_status,ticket_reference:String(b.ticket_reference||'').trim()||null,
 ticket_issued_at:b.ticket_status==='ISSUED'?(before?.ticket_issued_at||new Date().toISOString()):null,
 visa_documents_status:b.visa_documents_status,visa_submission_reference:String(b.visa_submission_reference||'').trim()||null,
 visa_issued_at:b.visa_issued_at?new Date(b.visa_issued_at).toISOString():null};
 const {data,error}=await s.from('booking_travel_admin').upsert(values,{onConflict:'booking_id'}).select('*').single();
 if(error)return NextResponse.json({error:'Unable to save travel status.'},{status:500});
 await s.from('audit_logs').insert({actor_id:staff!.profile.id,action:'BOOKING_TRAVEL_STATUS_UPDATED',entity_type:'booking_travel_admin',entity_id:data.id,before_data:before||null,after_data:data});
 revalidatePath('/admin/visa-insurance');return NextResponse.json({travel:data});
}