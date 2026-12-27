import type { Metadata } from 'next';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alharamainelite.com';

export const SEO_PAGES: Record<string, { title: string; description: string }> = {
  '/': { title: 'Umrah Packages for Somali Muslims Abroad | ALHARAMAIN ELITE', description: 'Plan a 10-day, 9-night Umrah. January Special is $2,450 per guest, with personal support. International flights are not included.' },
  '/packages': { title: 'Compare Umrah Packages for Somali Muslims | ALHARAMAIN ELITE', description: 'Explore the January Special Umrah journey for Somali Muslims abroad: 10 days / 9 nights, $2,450 per guest and private Hyundai Staria group transport.' },
  '/ramadan-umrah': { title: 'Somali Ramadan Umrah Package 2027 — $3,950 | ALHARAMAIN ELITE', description: 'A 13-day / 12-night Ramadan Umrah journey for Somali Muslims and families abroad, with international flight and Umrah visa arrangements included. Request your journey.' },
  '/family-friends': { title: 'Private Family & Friends Umrah for Somali Families | AlHaramain Elite', description: 'Plan a private 10-day, 9-night Umrah journey for your family or friends. Designed with Somali families abroad in mind, with personal coordination and a tailored quote.' },
  
  '/packages/elite': { title: 'January Special Umrah Journey — $2,450 per Guest', description: 'A 10-day / 9-night January Special Umrah journey at $2,450 per guest, with luxury accommodation and private Hyundai Staria group transport. International flights are not included.' },
  '/january-umrah-2027': { title: 'January 2027 Umrah for Somali Muslims | ALHARAMAIN ELITE', description: 'A 10-day / 9-night January Umrah journey for Somali Muslims abroad. $2,450 per guest, private Hyundai Staria group transport. Flights excluded.' },
  '/experience': { title: 'The AlHaramain Elite Umrah Experience', description: 'Explore how AlHaramain Elite brings together Makkah, Madinah, Jeddah, accommodation, transportation and personal journey support for small groups.' },
  '/womens-umrah': { title: "Women's Umrah Journeys for Somali Travelers", description: 'Explore AlHaramain Elite Women’s Umrah planning for small groups, with clear packages, personal communication and support confirmed in the final itinerary.' },
  '/makkah': { title: 'Makkah Umrah Experience | AlHaramain Elite', description: 'Plan a thoughtful Makkah stay with accommodation, transportation and ziyarat arranged according to the confirmed Umrah itinerary.' },
  '/madinah': { title: 'Madinah Umrah Experience | AlHaramain Elite', description: 'Explore a planned Madinah stay with accommodation and ziyarat, with private group transport arranged as part of the January Special itinerary.' },
  '/jeddah': { title: 'Jeddah Experience for Umrah Travelers | AlHaramain Elite', description: 'Discover a planned Jeddah experience with culture, shopping and an opportunity to visit the Somali Market where included in the journey.' },
  '/hotels': { title: 'Umrah Hotels in Makkah and Madinah | AlHaramain Elite', description: 'Learn how AlHaramain Elite selects and confirms accommodation in Makkah and Madinah for each journey.' },
  '/transportation': { title: 'Umrah Transportation | AlHaramain Elite', description: 'Learn about private transport for confirmed journey movements, including the private Hyundai Staria arranged for the January Special group.' },
  '/about': { title: 'About AlHaramain Elite | Somali Umrah Travel', description: 'Learn about AlHaramain Elite and its focus on premium Umrah journeys for Somali Muslims living in the diaspora.' },
  '/reviews': { title: 'Guest Experiences | AlHaramain Elite', description: 'Verified guest experiences from AlHaramain Elite will be published here when available.' },
  '/faq': { title: 'Umrah FAQ | AlHaramain Elite', description: 'Clear answers about the January Special Umrah journey, flights, expected travel dates, groups, payment, visa and private group transportation.' },
  '/request-journey': { title: 'Request Your Umrah Journey | AlHaramain Elite', description: 'Choose your Umrah journey, guest count and expected travel period, then send a request to AlHaramain Elite for personal follow-up.' },
  '/contact': { title: 'Contact AlHaramain Elite | Umrah Travel Support', description: 'Contact AlHaramain Elite about your Umrah journey, expected travel period, package choice and group details.' },
  '/privacy': { title: 'Privacy Policy | AlHaramain Elite', description: 'Learn how AlHaramain Elite handles information submitted through journey requests, contact and website analytics.' },
  '/terms': { title: 'Terms of Use | AlHaramain Elite', description: 'Read the basic terms for using the AlHaramain Elite website and submitting an Umrah journey request.' },
  '/booking-policy': { title: 'Booking & Payment Policy | AlHaramain Elite', description: 'Understand the AlHaramain Elite journey request, confirmation, payment and flight-inclusion process.' },
  '/umrah-from-usa': { title: 'Umrah from the USA for Somali Muslims | AlHaramain Elite', description: 'Plan a premium small-group Umrah journey from the United States for Somali Muslims, with transparent packages and personal support.' },
  '/umrah-from-uk': { title: 'Umrah from the UK for Somali Muslims | AlHaramain Elite', description: 'Plan a premium small-group Umrah journey from the United Kingdom for Somali Muslims, with transparent packages and personal support.' },
  '/umrah-from-canada': { title: 'Umrah from Canada for Somali Muslims | AlHaramain Elite', description: 'Plan a premium small-group Umrah journey from Canada for Somali Muslims, with transparent packages and personal support.' },
  '/umrah-from-australia': { title: 'Umrah from Australia for Somali Muslims | ALHARAMAIN ELITE', description: 'Plan a 10-day / 9-night Umrah journey for Somali Muslims in Australia. Compare SIGNATURE and ELITE, coordinate your group and share an expected travel period.' },
  '/umrah-from-europe': { title: 'Umrah Planning in Europe for Somali Muslims | ALHARAMAIN ELITE', description: 'Plan a premium 10-day / 9-night Umrah journey for Somali Muslims across Europe. Compare SIGNATURE and ELITE, coordinate a 5–8 guest group and request personal guidance.' },
  '/umrah-from-city': { title: 'Umrah from Cities for Somali Muslims | AlHaramain Elite', description: 'Explore city-specific Umrah planning guides for Somali Muslims in the USA, UK, Canada, Australia and Europe, with transparent packages and personal support.' },
};

export function stripLocale(pathname: string) {
  const clean = pathname.split('?')[0].replace(/\/+$/, '') || '/';
  return clean.replace(/^\/(so|ar)(?=\/|$)/, '') || '/';
}

export function localizedPath(path: string, locale: 'en' | 'so' | 'ar') {
  const clean = path === '/' ? '' : path.replace(/^\//, '');
  return locale === 'en' ? (`/${clean}`.replace(/\/$/, '') || '/') : (`/${locale}/${clean}`.replace(/\/$/, '') || `/${locale}`);
}

export function hreflangAlternates(path: string) {
  const clean = stripLocale(path);
  return {
    en: `${SITE_URL}${localizedPath(clean, 'en')}`,
    so: `${SITE_URL}${localizedPath(clean, 'so')}`,
    'x-default': `${SITE_URL}${localizedPath(clean, 'en')}`,
  };
}

const LOCALIZED_SEO: Record<'so' | 'ar', Record<string, { title: string; description: string }>> = {
  so: {
    '/': { title: 'Cumro Janaayo 2027 oo loogu talagalay Soomaalida Dibadda | ALHARAMAIN ELITE', description: 'Safarka gaarka ah ee Janaayo: 10 maalmood iyo 9 habeen, $2,450 qofkiiba, hoy heer sare ah iyo Hyundai Staria gaar u ah kooxda. Duulimaadyada caalamiga ah kuma jiraan.' },
    '/packages': { title: 'Safarka Cumrada Janaayo ee Soomaalida | ALHARAMAIN ELITE', description: 'Safarka gaarka ah ee Janaayo ee Muslimiinta Soomaalida dibadda: 10 maalmood iyo 9 habeen, $2,450 qofkiiba iyo Hyundai Staria gaar u ah kooxda.' },
    '/ramadan-umrah': { title: 'Cumrada Ramadaanka 2027 — $3,950 USD Qofkiiba | ALHARAMAIN ELITE', description: 'Cumrada Ramadaan 1448 AH ee qoysaska Soomaaliyeed dibadda: 13 maalmood iyo 12 habeen, diyaarinta duulimaadyada caalamiga ah iyo fiisaha Cumrada waa ku jiraan.' },
    '/family-friends': { title: 'Cumro Gaar ah oo Qoyska iyo Saaxiibbada ah | AlHaramain Elite', description: 'Qorshee safar Cumro oo gaar ah oo 10 maalmood iyo 9 habeen ah, adiga, qoyskaaga ama saaxiibbadaa. Waxaa loo habeeyey qoysaska Soomaaliyeed ee dibadda ku nool, iyadoo la helayo qorsheyn iyo qiime kuu gaar ah.' },
    
    '/packages/elite': { title: 'Safarka Gaarka ah ee Janaayo — $2,450 Marti Kasta', description: 'Safar Cumro oo 10 maalmood iyo 9 habeen ah, $2,450 marti kasta, leh hoy heer sare ah iyo Hyundai Staria gaar u ah kooxda.' },
    '/january-umrah-2027': { title: 'Cumrada Janaayo 2027 ee Muslimiinta Soomaalida | ALHARAMAIN ELITE', description: 'Safar Cumro 10 maalmood iyo 9 habeen ah oo loogu talagalay Soomaalida dibadda. $2,450 qofkiiba iyo Hyundai Staria gaar u ah kooxda. Duulimaadyadu kuma jiraan.' },
    '/experience': { title: 'Khibradda Cumrada ee AlHaramain Elite', description: 'Baro sida Makkah, Madiinah, Jeddah, hoyga, gaadiidka iyo taageerada safarka loogu diyaariyo kooxo yaryar.' },
    '/womens-umrah': { title: 'Cumrada Haweenka ee Muslimiinta Soomaalida', description: 'Qorshayn Cumro oo loogu talagalay haweenka iyo kooxo yaryar, iyadoo la siinayo xiriir iyo taageero gaar ah.' },
    '/makkah': { title: 'Khibradda Cumrada ee Makkah | AlHaramain Elite', description: 'Qorshee joogitaan Makkah oo ay ku jiraan hoy, gaadiid iyo ziyaraat sida ku cad qorshaha safarka.' },
    '/madinah': { title: 'Khibradda Cumrada ee Madiinah | AlHaramain Elite', description: 'Joogitaan Madiinah oo leh hoy iyo ziyaraat sida ku cad qorshaha. تتوفر سيارة Hyundai Staria خاصة بالمجموعة للتنقلات المشمولة في برنامج يناير.' },
    '/jeddah': { title: 'Khibradda Jeddah ee Xujayda Cumrada | AlHaramain Elite', description: 'Khibrad Jeddah oo qorshaysan, oo leh dhaqan, suuqyo iyo fursad lagu booqdo Suuqa Soomaalida marka uu ku jiro safarka.' },
    '/hotels': { title: 'Hoteellada Cumrada ee Makkah iyo Madiinah | AlHaramain Elite', description: 'Baro sida loo doorto loona xaqiijiyo hoteellada Makkah iyo Madiinah safar kasta.' },
    '/transportation': { title: 'Gaadiidka Cumrada | AlHaramain Elite', description: 'Baro gaadiidka الخاص الذي يتم ترتيبه للحركات المشمولة في البرنامج، بما في ذلك سيارة Hyundai Staria الخاصة بمجموعة يناير.' },
    '/about': { title: 'Ku Saabsan AlHaramain Elite | Cumrada Soomaalida', description: 'Wax ka baro AlHaramain Elite iyo diiradda ay saarto safarrada Cumrada ee Muslimiinta Soomaalida dibadda.' },
    '/reviews': { title: 'Khibradaha Martida | AlHaramain Elite', description: 'Khibradaha martida ee la xaqiijiyay waxaa halkan lagu daabici doonaa marka la helo.' },
    '/faq': { title: 'Su’aalaha Cumrada ee Inta Badan La Isweydiiyo | AlHaramain Elite', description: 'Jawaabo cad oo ku saabsan xirmooyinka Cumrada, duulimaadyada, taariikhda la filayo, kooxaha, lacag bixinta iyo gaadiidka.' },
    '/request-journey': { title: 'Codso Safarkaaga Cumrada | AlHaramain Elite', description: 'Dooro safarkaaga, tirada martida iyo muddada safarka la filayo, kadib codsiga u dir AlHaramain Elite.' },
    '/contact': { title: 'La Xiriir AlHaramain Elite | Taageerada Cumrada', description: 'La xiriir AlHaramain Elite si aad uga hadasho safarkaaga Cumrada, muddada la filayo iyo faahfaahinta kooxda.' },
    '/privacy': { title: 'Siyaasadda Asturnaanta | AlHaramain Elite', description: 'Baro sida AlHaramain Elite u maamusho xogta laga diro codsiyada safarka, xiriirka iyo analytics.' },
    '/terms': { title: 'Shuruudaha Isticmaalka | AlHaramain Elite', description: 'Akhri shuruudaha aasaasiga ah ee isticmaalka website-ka iyo dirista codsiga Cumrada.' },
    '/booking-policy': { title: 'Siyaasadda Booking iyo Lacag-bixinta | AlHaramain Elite', description: 'Faham habka codsiga, xaqiijinta, lacag-bixinta iyo duulimaadyada ee AlHaramain Elite.' },
    '/umrah-from-usa': { title: 'Cumro ka Tagaysa USA ee Muslimiinta Soomaalida | AlHaramain Elite', description: 'Qorshee safar Cumro oo koox yar ah oo ka imanaya Mareykanka, leh qiime cad iyo taageero gaar ah.' },
    '/umrah-from-uk': { title: 'Cumro ka Tagaysa UK ee Muslimiinta Soomaalida | AlHaramain Elite', description: 'Qorshee safar Cumro oo koox yar ah oo ka imanaya Boqortooyada Midowday, leh qiime cad iyo taageero gaar ah.' },
    '/umrah-from-city': { title: 'Hagaha Cumrada ee Magaalooyinka Muslimiinta Soomaalida | AlHaramain Elite', description: 'Sahami hagayaasha magaalooyinka ee qorshaynta Cumrada Muslimiinta Soomaalida ee UK, USA, Canada, Australia iyo Yurub.' },
    '/umrah-from-canada': { title: 'Cumro ka Tagaysa Canada ee Muslimiinta Soomaalida | AlHaramain Elite', description: 'Qorshee safar Cumro oo koox yar ah oo ka imanaya Canada, leh qiime cad iyo taageero gaar ah.' },
    '/umrah-from-australia': { title: 'Cumro ka Tagaysa Australia ee Muslimiinta Soomaalida | ALHARAMAIN ELITE', description: 'Qorshee safar Cumro oo 10 maalmood iyo 9 habeen ah oo loogu talagalay Soomaalida Australia. Isbarbar dhig SIGNATURE iyo ELITE, isku dubbarid kooxdaada, lana wadaag muddada safarka.' },
    '/umrah-from-europe': { title: 'Qorshaynta Cumrada ee Soomaalida Yurub | ALHARAMAIN ELITE', description: 'Qorshee safar Cumro oo 10 maalmood iyo 9 habeen ah oo loogu talagalay Soomaalida Yurub. Isbarbar dhig SIGNATURE iyo ELITE, isku dubbarid 5–8 marti, helna taageero gaar ah.' },
  },
  ar: {
    '/': { title: 'عمرة يناير 2027 للمسلمين الصوماليين | ALHARAMAIN ELITE', description: 'رحلة يناير الخاصة لمدة 10 أيام و9 ليالٍ بسعر 2,450 دولارًا للضيف، مع إقامة راقية وسيارة Hyundai Staria خاصة بالمجموعة. الطيران الدولي غير مشمول.' },
    '/packages': { title: 'رحلة عمرة يناير للمسلمين الصوماليين | ALHARAMAIN ELITE', description: 'رحلة يناير الخاصة للمسلمين الصوماليين في الخارج: 10 أيام و9 ليالٍ، بسعر 2,450 دولارًا للضيف وسيارة Hyundai Staria خاصة بالمجموعة.' },
    '/ramadan-umrah': { title: 'عمرة رمضان 2027 — 3,950 دولارًا للضيف | ALHARAMAIN ELITE', description: 'عمرة رمضان 1448هـ للعائلات الصومالية في الخارج: 13 يومًا و12 ليلة، تشمل ترتيبات الطيران الدولي وتأشيرة العمرة.' },
    '/family-friends': { title: 'عمرة خاصة للعائلة والأصدقاء الصوماليين | AlHaramain Elite', description: 'خططوا لرحلة عمرة خاصة لمدة 10 أيام و9 ليالٍ للعائلة أو الأصدقاء، مع مراعاة احتياجات العائلات الصومالية في الخارج وتنسيق شخصي وعرض سعر مخصص.' },
    
    '/packages/elite': { title: 'رحلة يناير الخاصة — 2,450 دولارًا للضيف', description: 'رحلة عمرة لمدة 10 أيام و9 ليالٍ بسعر 2,450 دولارًا للضيف، مع إقامة فاخرة وسيارة Hyundai Staria خاصة بالمجموعة.' },
    '/january-umrah-2027': { title: 'عمرة يناير 2027 للمسلمين الصوماليين | ALHARAMAIN ELITE', description: 'رحلة عمرة لمدة 10 أيام و9 ليالٍ بسعر 2,450 دولارًا للضيف، مع سيارة Hyundai Staria خاصة بالمجموعة. الطيران الدولي غير مشمول.' },
    '/experience': { title: 'تجربة العمرة مع AlHaramain Elite', description: 'اكتشف كيف نجمع بين مكة والمدينة وجدة والإقامة والتنقلات والدعم الشخصي في رحلة متكاملة.' },
    '/womens-umrah': { title: 'رحلات عمرة للنساء من المسلمات الصوماليات', description: 'تخطيط رحلات عمرة للمجموعات الصغيرة مع تواصل شخصي ودعم وترتيبات واضحة.' },
    '/makkah': { title: 'تجربة العمرة في مكة | AlHaramain Elite', description: 'خطط لإقامتك في مكة مع السكن والتنقلات والزيارات وفق برنامج الرحلة المؤكد.' },
    '/madinah': { title: 'تجربة العمرة في المدينة المنورة | AlHaramain Elite', description: 'إقامة في المدينة مع السكن والزيارات وفق البرنامج المؤكد. وتشمل ELITE رحلتي قطار الحرمين من مكة إلى المدينة ومن المدينة إلى مطار جدة.' },
    '/jeddah': { title: 'تجربة جدة للمسافرين للعمرة | AlHaramain Elite', description: 'اكتشف تجربة جدة المخططة التي تجمع الثقافة والتسوق وزيارة السوق الصومالي عند تضمينه في الرحلة.' },
    '/hotels': { title: 'فنادق العمرة في مكة والمدينة | AlHaramain Elite', description: 'تعرف على طريقة اختيار وتأكيد أماكن الإقامة في مكة والمدينة لكل رحلة.' },
    '/transportation': { title: 'تنقلات العمرة | AlHaramain Elite', description: 'تعرف على التنقلات الخاصة للحركات المدرجة في البرنامج المؤكد ورحلتي قطار الحرمين المشمولتين في ELITE: من مكة إلى المدينة ومن المدينة إلى مطار جدة.' },
    '/about': { title: 'عن AlHaramain Elite | عمرة للمسلمين الصوماليين', description: 'تعرف على AlHaramain Elite وتركيزها على رحلات العمرة الراقية للمسلمين الصوماليين في الخارج.' },
    '/reviews': { title: 'تجارب الضيوف | AlHaramain Elite', description: 'سيتم نشر تجارب الضيوف الموثقة هنا عند توفرها.' },
    '/faq': { title: 'الأسئلة الشائعة عن العمرة | AlHaramain Elite', description: 'إجابات واضحة حول باقات العمرة والرحلات الجوية وتاريخ السفر المتوقع والمجموعات والدفع والتنقلات.' },
    '/request-journey': { title: 'اطلب رحلة العمرة | AlHaramain Elite', description: 'اختر الرحلة وعدد الضيوف والفترة المتوقعة للسفر، ثم أرسل طلبك لفريق AlHaramain Elite.' },
    '/contact': { title: 'تواصل مع AlHaramain Elite | دعم العمرة', description: 'تواصل معنا بشأن رحلة العمرة والفترة المتوقعة للسفر وتفاصيل المجموعة والباقات.' },
    '/privacy': { title: 'سياسة الخصوصية | AlHaramain Elite', description: 'تعرف على كيفية تعامل AlHaramain Elite مع البيانات المرسلة عبر طلبات الرحلات والتواصل والتحليلات.' },
    '/terms': { title: 'شروط الاستخدام | AlHaramain Elite', description: 'اقرأ الشروط الأساسية لاستخدام موقع AlHaramain Elite وإرسال طلب رحلة العمرة.' },
    '/booking-policy': { title: 'سياسة الحجز والدفع | AlHaramain Elite', description: 'تعرف على مراحل طلب الرحلة والتأكيد والدفع والرحلات الجوية في AlHaramain Elite.' },
    '/umrah-from-usa': { title: 'العمرة من الولايات المتحدة للمسلمين الصوماليين | AlHaramain Elite', description: 'خطط لرحلة عمرة راقية ضمن مجموعة صغيرة من الولايات المتحدة مع أسعار واضحة ودعم شخصي.' },
    '/umrah-from-uk': { title: 'العمرة من المملكة المتحدة للمسلمين الصوماليين | AlHaramain Elite', description: 'خطط لرحلة عمرة راقية ضمن مجموعة صغيرة من المملكة المتحدة مع أسعار واضحة ودعم شخصي.' },
    '/umrah-from-city': { title: 'العمرة من المدن للمسلمين الصوماليين | AlHaramain Elite', description: 'استكشف أدلة تخطيط العمرة حسب المدينة للمسلمين الصوماليين في المملكة المتحدة والولايات المتحدة وكندا وأستراليا وأوروبا.' },
    '/umrah-from-canada': { title: 'العمرة من كندا للمسلمين الصوماليين | AlHaramain Elite', description: 'خطط لرحلة عمرة راقية ضمن مجموعة صغيرة من كندا مع أسعار واضحة ودعم شخصي.' },
    '/umrah-from-australia': { title: 'العمرة من أستراليا للمسلمين الصوماليين | ALHARAMAIN ELITE', description: 'خطط لرحلة عمرة لمدة 10 أيام و9 ليالٍ للصوماليين في أستراليا. قارن بين SIGNATURE وELITE ونسّق مجموعتك وشارك الفترة المتوقعة للسفر.' },
    '/umrah-from-europe': { title: 'تخطيط العمرة للمسلمين الصوماليين في أوروبا | ALHARAMAIN ELITE', description: 'خطط لرحلة عمرة راقية لمدة 10 أيام و9 ليالٍ للصوماليين في أوروبا. قارن بين SIGNATURE وELITE ونسّق مجموعة صغيرة واحصل على متابعة شخصية.' },
  },
};

export function localizedMetadata(path: string, locale: 'en' | 'so' | 'ar', base: { title: string; description: string }): Metadata {
  const cleanPath = stripLocale(path);
  const localized = locale === 'en' ? base : (LOCALIZED_SEO[locale][cleanPath] || base);
  const canonical = localizedPath(cleanPath, locale);
  return {
    title: localized.title,
    description: localized.description,
    alternates: { canonical, languages: hreflangAlternates(cleanPath) },
    openGraph: { title: localized.title, description: localized.description, type: 'website', url: `${SITE_URL}${canonical}`, images: [{ url: `${SITE_URL}/brand/alharamainelite-logo.png`, width: 1200, height: 1200, alt: 'ALHARAMAIN ELITE' }] },
    twitter: { card: 'summary_large_image', title: localized.title, description: localized.description, images: [`${SITE_URL}/brand/alharamainelite-logo.png`] },
    robots: locale === 'ar' ? { index: false, follow: true } : { index: true, follow: true },
  };
}