'use client';

import {useState} from 'react';
import type {FormEvent} from 'react';
import {useRouter} from 'next/navigation';
import {getSupabaseBrowser} from '@/lib/supabase/browser';

type Locale = 'en' | 'so' | 'ar';

const formCopy: Record<Locale, {
  fullName: string;
  email: string;
  password: string;
  whatsapp: string;
  country: string;
  creating: string;
  submit: string;
  existing: string;
  signIn: string;
  success: string;
  duplicate: string;
  noUser: string;
  genericError: string;
}> = {
  en: {
    fullName: 'Full name',
    email: 'Email',
    password: 'Password',
    whatsapp: 'WhatsApp number',
    country: 'Country',
    creating: 'Creating your partner account…',
    submit: 'Become a Partner',
    existing: 'Already a partner? Sign in',
    signIn: 'Sign in',
    success: 'Your partner account has been created. Please check your email and confirm your address before signing in.',
    duplicate: 'An account with this email already exists. Please sign in or reset your password.',
    noUser: 'Unable to create your partner account. Please try again.',
    genericError: 'Unable to create your partner account. Please try again.',
  },
  so: {
    fullName: 'Magaca oo buuxa',
    email: 'Iimaylka',
    password: 'Furaha sirta ah',
    whatsapp: 'Lambarka WhatsApp',
    country: 'Dalka',
    creating: 'Akoonka wada-hawlgalaha waa la abuurayaa…',
    submit: 'Noqo Wada-hawlgal',
    existing: 'Hore ma u tahay wada-hawlgal? Gal',
    signIn: 'Gal',
    success: 'Akoonkaaga wada-hawlgalaha waa la sameeyey. Fadlan iimaylkaaga ka xaqiiji cinwaankaaga ka hor intaadan gelin.',
    duplicate: 'Akoon hore ayaa ku jira iimaylkan. Fadlan gal ama dib u deji furaha sirta ah.',
    noUser: 'Akoonka wada-hawlgalaha lama samayn karin. Fadlan isku day mar kale.',
    genericError: 'Akoonka wada-hawlgalaha lama samayn karin. Fadlan isku day mar kale.',
  },
  ar: {
    fullName: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    whatsapp: 'رقم واتساب',
    country: 'الدولة',
    creating: 'جارٍ إنشاء حساب الشريك…',
    submit: 'انضم كشريك',
    existing: 'لديك حساب شريك بالفعل؟ تسجيل الدخول',
    signIn: 'تسجيل الدخول',
    success: 'تم إنشاء حساب الشريك. يرجى مراجعة بريدك الإلكتروني وتأكيد عنوانك قبل تسجيل الدخول.',
    duplicate: 'يوجد حساب بالفعل بهذا البريد الإلكتروني. يرجى تسجيل الدخول أو إعادة تعيين كلمة المرور.',
    noUser: 'تعذر إنشاء حساب الشريك. يرجى المحاولة مرة أخرى.',
    genericError: 'تعذر إنشاء حساب الشريك. يرجى المحاولة مرة أخرى.',
  },
};

export function PartnerRegistrationForm({locale = 'en'}: {locale?: Locale}) {
  const router = useRouter();
  const text = formCopy[locale];
  const [form,setForm] = useState({fullName:'',email:'',password:'',whatsapp:'',country:''});
  const [error,setError] = useState('');
  const [message,setMessage] = useState('');
  const [loading,setLoading] = useState(false);
  const update = (k:keyof typeof form,v:string) => setForm(f=>({...f,[k]:v}));

  async function submit(e:FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const supabase = getSupabaseBrowser();
      const {data,error:signUpError} = await supabase.auth.signUp({
        email:form.email,
        password:form.password,
        options:{data:{full_name:form.fullName},emailRedirectTo:window.location.origin+'/auth/confirm?next=/partner/dashboard'}
      });
      if(signUpError) throw signUpError;
      const identities = data.user?.identities || [];
      if(!data.user) throw new Error(text.noUser);
      if(identities.length===0) throw new Error(text.duplicate);
      const profile = await fetch('/api/partners/register',{
        method:'POST',
        headers:{'content-type':'application/json'},
        body:JSON.stringify({fullName:form.fullName,email:form.email,whatsapp:form.whatsapp,country:form.country,userId:data.user.id})
      });
      const profileData = await profile.json();
      if(!profile.ok) throw new Error(profileData.error||text.genericError);
      if(data.session) {
        router.push('/partner/dashboard');
        return;
      }
      setMessage(text.success);
      setForm(f=>({...f,password:''}));
    } catch(e) {
      const errorMessage = e instanceof Error ? e.message : '';
      setError(errorMessage || text.genericError);
    } finally {
      setLoading(false);
    }
  }

  return <form onSubmit={submit} className="mt-7 grid gap-5">
    <label>{text.fullName}<input required value={form.fullName} onChange={e=>update('fullName',e.target.value)} autoComplete="name"/></label>
    <label>{text.email}<input required type="email" value={form.email} onChange={e=>update('email',e.target.value)} autoComplete="email"/></label>
    <label>{text.password}<input required minLength={8} type="password" value={form.password} onChange={e=>update('password',e.target.value)} autoComplete="new-password"/></label>
    <label>{text.whatsapp}<input required value={form.whatsapp} onChange={e=>update('whatsapp',e.target.value)} placeholder="+44…" autoComplete="tel"/></label>
    <label>{text.country}<input required value={form.country} onChange={e=>update('country',e.target.value)} autoComplete="country-name"/></label>
    {error&&<div role="alert" className="border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div>}
    {message&&<div role="status" className="border border-forest/10 bg-forest/5 p-4 text-sm text-forest">{message}</div>}
    <button disabled={loading} className="btn btn-primary w-full">{loading?text.creating:text.submit}</button>
    <a href="/partner-login" className="text-center text-sm font-semibold text-gold">{text.existing}</a>
  </form>;
}
