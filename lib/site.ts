export const siteConfig = {
  name: 'ALHARAMAIN ELITE',
  brandName: 'ALHARAMAIN ELITE',
  tagline: 'A JOURNEY WORTH REMEMBERING.',
  description: 'Premium Umrah journeys thoughtfully designed for Somali Muslims around the world.',
  whatsapp: '+966 57 912 0989',
  whatsappDigits: '966579120989',
  groupMin: 1,
  groupMax: 8,
  languages: ['EN', 'SO', 'AR'] as const,
} as const;

export const packages = {
  signature: { slug: 'signature', name: 'SIGNATURE', price: 2000, duration: '10 days / 9 nights', positioning: 'Premium comfort and a complete Umrah journey, with private transport for the movements listed in your confirmed itinerary.' },
  elite: { slug: 'elite', name: 'JANUARY SPECIAL', price: 2450, duration: '13 days / 12 nights', positioning: 'A higher level of accommodation and experience, with a private Hyundai Staria arranged for the group for included journey movements.' },
} as const;

export const features = ['Premium hotels in Makkah & Madinah','Daily breakfast','Private transport for included journey movements','Guided Makkah & Madinah ziyarat','Jeddah experience','Cultural experiences as applicable','SIM card with internet','Journey support','Small group structure'] as const;
export const eliteExtra = ['Luxury hotels', 'Private Hyundai Staria for the group'] as const;
