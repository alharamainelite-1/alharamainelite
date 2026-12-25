'use client';
import {useState} from 'react';
type Row={id:string;visa_status:string;insurance_status:string;internal_notes:string|null;flight_status:string;airline:string|null;flight_number:string|null;outbound_departure_at:string|null;return_departure_at:string|null;ticket_status:string;ticket_reference:string|null;visa_documents_status:string;visa_submission_reference:string|null;visa_issued_at:string|null};
const visaOptions=[['NOT_STARTED','Not started'],['DOCUMENTS_PENDING','Customer details pending'],['SUBMITTED','Application submitted'],['UNDER_REVIEW','Under processing'],['ISSUED','Issued'],['REJECTED','Unable to issue'],['NOT_REQUIRED','Not required']];
const insuranceOptions=[['NOT_STARTED','Not started'],['PENDING','In progress'],['ISSUED','Issued'],['NOT_REQUIRED','Not required']];
const flightOptions=[['NOT_STARTED','Not started'],['ARRANGEMENT_PENDING','Arrangement pending'],['CUSTOMER_OPTIONS_PENDING','Waiting for customer options'],['ITINERARY_PROPOSED','Itinerary proposed'],['BOOKED','Booked'],['CANCELLED','Cancelled'],['NOT_REQUIRED','Not required']];
const ticketOptions=[['NOT_ISSUED','Not issued'],['PENDING','Pending issuance'],['ISSUED','Issued'],['CANCELLED','Cancelled']];
const docOptions=[['NOT_STARTED','Not started'],['PENDING','Pending'],['RECEIVED','Received'],['INCOMPLETE','Incomplete'],['NOT_REQUIRED','Not required']];
const empty:Row={id:'',visa_status:'NOT_STARTED',insurance_status:'NOT_STARTED',internal_notes:'',flight_status:'NOT_STARTED',airline:'',flight_number:'',outbound_departure_at:'',return_departure_at:'',ticket_status:'NOT_ISSUED',ticket_reference:'',visa_documents_status:'NOT_STARTED',visa_submission_reference:'',visa_issued_at:''};
export function VisaInsuranceStatusForm({bookingId,initial}:{bookingId:string;initial:Partial<Row>|null}){
 const [form,setForm]=useState<Row>({...empty,...initial});
 const [saving,setSaving]=useState(false),[message,setMessage]=useState('');
 const change=(key:keyof Row,value:string)=>setForm(old=>({...old,[key]:value}));
 async function save(){setSaving(true);setMessage('');try{const r=await fetch('/api/admin/visa-insurance',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({booking_id:bookingId,...form})});const j=await r.json();if(!r.ok)throw new Error(j.error||'Unable to save');setForm({...form,...j.travel});setMessage('Saved successfully');}catch(e){setMessage(e instanceof Error?e.message:'Unable to save');}finally{setSaving(false)}}
 return <div className="mt-4 grid gap-4 rounded-xl border border-forest/10 bg-[#faf8f2] p-4">
  <h3 className="font-semibold text-forest">Flight coordination</h3>
  <div className="grid gap-3 sm:grid-cols-2">
   <label className="grid gap-1 text-xs font-semibold text-forest">Flight arrangement status<select value={form.flight_status} onChange={e=>change('flight_status',e.target.value)}>{flightOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Ticket issuance status<select value={form.ticket_status} onChange={e=>change('ticket_status',e.target.value)}>{ticketOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Airline<input value={form.airline||''} onChange={e=>change('airline',e.target.value)}/></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Flight number<input value={form.flight_number||''} onChange={e=>change('flight_number',e.target.value)}/></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Outbound date and time<input type="datetime-local" value={(form.outbound_departure_at||'').slice(0,16)} onChange={e=>change('outbound_departure_at',e.target.value)}/></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Return date and time<input type="datetime-local" value={(form.return_departure_at||'').slice(0,16)} onChange={e=>change('return_departure_at',e.target.value)}/></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Ticket reference<input value={form.ticket_reference||''} onChange={e=>change('ticket_reference',e.target.value)}/></label>
  </div>
  <h3 className="mt-2 font-semibold text-forest">Visa coordination</h3>
  <div className="grid gap-3 sm:grid-cols-2">
   <label className="grid gap-1 text-xs font-semibold text-forest">Visa processing status<select value={form.visa_status} onChange={e=>change('visa_status',e.target.value)}>{visaOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Required documents status<select value={form.visa_documents_status} onChange={e=>change('visa_documents_status',e.target.value)}>{docOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Visa submission reference<input value={form.visa_submission_reference||''} onChange={e=>change('visa_submission_reference',e.target.value)}/></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Visa issuance date<input type="date" value={(form.visa_issued_at||'').slice(0,10)} onChange={e=>change('visa_issued_at',e.target.value)}/></label>
   <label className="grid gap-1 text-xs font-semibold text-forest">Health insurance status<select value={form.insurance_status} onChange={e=>change('insurance_status',e.target.value)}>{insuranceOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
  </div>
  <label className="grid gap-1 text-xs font-semibold text-forest">Internal notes<textarea maxLength={2000} rows={2} value={form.internal_notes||''} onChange={e=>change('internal_notes',e.target.value)} placeholder="Internal booking-level notes"/></label>
  <div className="flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-xs text-forest/60">{message}</p><button type="button" disabled={saving} onClick={save} className="btn btn-primary px-5 py-2 text-sm disabled:opacity-50">{saving?'Saving…':'Save travel coordination'}</button></div>
 </div>;
}