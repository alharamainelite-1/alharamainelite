'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ChevronDown,Check,Car} from 'lucide-react';
import {localizedPath} from '@/lib/seo';

type Props={
  locale:'en'|'so'|'ar';
  slug:'signature'|'elite';
};

const days={
  en:[
    ['Day 1','Arrival in Makkah'],
    ['Day 2','Umrah'],
    ['Day 3','Makkah programme and Ziyarat'],
    ['Day 4','Makkah programme and worship'],
    ['Day 5','Makkah programme and personal time'],
    ['Day 6','Jeddah experience · Somali Market · return to Makkah'],
    ['Day 7','Makkah → Madinah'],
    ['Day 8','Madinah programme and Ziyarat'],
    ['Day 9','Madinah programme and worship'],
    ['Day 10','Madinah visits and personal time'],
    ['Day 11','Madinah at leisure'],
    ['Day 12','Final full day in Madinah'],
    ['Day 13','Departure · Madinah → Jeddah Airport']
  ],
  so:[
    ['Maalinta 1','Imaatinka Makkah'],
    ['Maalinta 2','Cumro'],
    ['Maalinta 3','Barnaamijka Makkah iyo Ziyaaro'],
    ['Maalinta 4','Barnaamijka Makkah iyo cibaado'],
    ['Maalinta 5','Barnaamijka Makkah iyo waqti qofeed'],
    ['Maalinta 6','Khibradda Jeddah · Suuqa Soomaalida · ku soo laabashada Makkah'],
    ['Maalinta 7','Makkah → Madiinah'],
    ['Maalinta 8','Barnaamijka Madiinah iyo Ziyaaro'],
    ['Maalinta 9','Barnaamijka Madiinah iyo cibaado'],
    ['Maalinta 10','Booqashooyinka Madiinah iyo waqti qofeed'],
    ['Maalinta 11','Nasasho Madiinah'],
    ['Maalinta 12','Maalinta buuxda ee ugu dambeysa Madiinah'],
    ['Maalinta 13','Bixitaanka · Madiinah → Madaarka Jeddah']
  ],
  ar:[
    ['اليوم 1','الوصول إلى مكة'],
    ['اليوم 2','العمرة'],
    ['اليوم 3','برنامج مكة والزيارات'],
    ['اليوم 4','برنامج مكة والعبادة'],
    ['اليوم 5','برنامج مكة والوقت الشخصي'],
    ['اليوم 6','تجربة جدة · السوق الصومالي · العودة إلى مكة'],
    ['اليوم 7','مكة → المدينة'],
    ['اليوم 8','برنامج المدينة والزيارات'],
    ['اليوم 9','برنامج المدينة والعبادة'],
    ['اليوم 10','زيارات المدينة والوقت الشخصي'],
    ['اليوم 11','يوم مفتوح في المدينة'],
    ['اليوم 12','آخر يوم كامل في المدينة'],
    ['اليوم 13','المغادرة · المدينة → مطار جدة']
  ]
} as const;

export default function PackageItineraryPreview({locale,slug}:Props){
  const [open,setOpen]=useState(false);
  const t={
    en:{button:'View 13-day itinerary',close:'Hide itinerary',summary:'6 nights Makkah · Jeddah experience · 6 nights Madinah',transport:'Private transport for included journey movements',elite:'Private Hyundai Staria arranged for the group for included journey movements',details:'See full journey details'},
    so:{button:'Eeg jadwalka 13-ka maalmood',close:'Qari jadwalka',summary:'6 habeen Makkah · Khibradda Jeddah · 6 habeen Madiinah',transport:'Gaadiid gaar ah oo loogu talagalay dhaqdhaqaaqyada ku jira safarka',elite:'Hyundai Staria gaar ah oo kooxda loogu diyaariyay dhaqdhaqaaqyada safarka',details:'Eeg faahfaahinta safarka'},
    ar:{button:'عرض برنامج الرحلة لمدة 13 يومًا',close:'إخفاء البرنامج',summary:'6 ليالٍ في مكة · تجربة جدة · 6 ليالٍ في المدينة',transport:'تنقلات خاصة للأنشطة المدرجة ضمن الرحلة',elite:'سيارة Hyundai Staria خاصة بالمجموعة للتنقلات المشمولة في البرنامج',details:'عرض تفاصيل الرحلة'}
  }[locale];

  return <div className='mt-7 border-t border-forest/10 pt-6'>
    <button type='button' onClick={()=>setOpen(v=>!v)} aria-expanded={open} className='flex w-full items-center justify-between gap-4 rounded-2xl border border-forest/10 bg-[#f7f3ea] p-4 text-start transition hover:border-gold/50'>
      <span><span className='block text-sm font-semibold text-forest'>{t.button}</span><span className='mt-1 block text-xs leading-5 text-forest/50'>{t.summary}</span></span>
      <span className={'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-gold transition-transform '+(open?'rotate-180':'')}><ChevronDown size={19}/></span>
    </button>
    {open&&<div className='mt-3 rounded-2xl border border-forest/10 bg-white p-4'>
      <div className='grid gap-3 sm:grid-cols-2'>
        <div className='rounded-xl bg-[#f7f3ea] p-4 text-sm font-semibold text-forest'><Check className='mr-2 inline text-gold' size={16}/>{t.transport}</div>
        {slug==='elite'&&<div className='rounded-xl bg-forest p-4 text-sm font-semibold text-white'><Car className='mr-2 inline text-gold' size={16}/>{t.elite}</div>}
      </div>
      <div className='mt-4 grid gap-2'>
        {days[locale].map(([day,title],i)=><div key={day} className='flex items-center gap-3 rounded-xl border border-forest/10 px-3 py-3 text-sm'>
          <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-gold'>{i+1}</span>
          <span className='font-medium text-forest'>{day}</span>
          <span className='ml-auto text-end text-forest/60'>{title}</span>
        </div>)}
      </div>
      <Link href={localizedPath('/packages/'+slug,locale)} className='mt-4 block text-center text-sm font-semibold text-forest underline decoration-gold decoration-2 underline-offset-4'>{t.details}</Link>
      <button type='button' onClick={()=>setOpen(false)} className='mt-3 block w-full text-center text-xs text-forest/45'>{t.close}</button>
    </div>}
  </div>;
}
