'use client';
import {trackEvent} from '@/lib/analytics';
export function RamadanWhatsAppLink({label}:{label:string}){
 return <a href="https://wa.me/966579120989?text=Hello%20ALHARAMAIN%20ELITE%2C%20I%20would%20like%20to%20ask%20about%20the%20Ramadan%20Umrah%201448%20AH%20package." target="_blank" rel="noreferrer" className="btn border border-white/35 text-white" onClick={()=>trackEvent('ramadan_whatsapp_click',{source:'ramadan-landing-page'})}>{label}</a>;
}