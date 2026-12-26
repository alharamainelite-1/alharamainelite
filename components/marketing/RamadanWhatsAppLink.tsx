'use client';
import {trackEvent} from '@/lib/analytics';
import {whatsappUrl} from '@/lib/whatsapp';
export function RamadanWhatsAppLink({label}:{label:string}){
 const message='Hello ALHARAMAIN ELITE, I would like to ask about the Ramadan Umrah 1448 AH package.';
 return <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className="btn border border-white/35 text-white" onClick={()=>{trackEvent('whatsapp_click',{source:'ramadan-landing-page',campaign:'ramadan_1448_2027'});trackEvent('ramadan_whatsapp_click',{source:'ramadan-landing-page',campaign:'ramadan_1448_2027'});}}>{label}</a>;
}