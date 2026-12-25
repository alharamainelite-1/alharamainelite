export type GuideSection = { title: string; body: string };
export type GuideFaq = { question: string; answer: string };
export type GuideLocaleContent = {
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
};
export type GuideEntry = { slug: string; category: 'diaspora' | 'country' | 'region'; en: GuideLocaleContent; so: GuideLocaleContent };

export const GUIDES: GuideEntry[] = [
  {
    slug: 'umrah-for-somali-muslims-abroad',
    category: 'diaspora',
    en: {
      title: 'Umrah Planning for Somali Muslims Living Abroad',
      description: 'A practical guide for Somali families and friends in the diaspora comparing Umrah packages, coordinating a group and choosing an expected travel period.',
      intro: 'Planning Umrah while living abroad often means bringing together relatives and friends who have work, school and family commitments in different places. ALHARAMAIN ELITE is designed around Somali Muslims living abroad, with two clearly priced 10-day / 9-night journeys, small groups and personal coordination. This guide explains how to prepare a useful request without needing every travel detail decided in advance.',
      sections: [
        { title: '1. Start with the people travelling', body: 'List the adults, children and infants who may travel, then agree who is ready to join the same journey. Our standard shared-group planning is designed around 5–8 guests. If your family wants to travel only with people you invite, use the separate Family & Friends private-journey request; it is reviewed individually and is not priced by the public per-person calculator.' },
        { title: '2. Choose between the two published journeys', body: 'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest. Both are 10 days / 9 nights. Review each package page for its current inclusions and the confirmed itinerary. The published prices are for the package described on our website; international flights and personal expenses are not included unless they are expressly confirmed in writing in your final itinerary.' },
        { title: '3. Use an expected travel period', body: 'You do not need to have purchased an international flight before sending an initial request. Share an expected date, month or travel window and tell us how flexible your group can be. Availability, final arrangements and any departure details are checked with you before confirmation.' },
        { title: '4. Agree how your group will communicate', body: 'A group may include relatives in several cities or countries. Choose one main contact person, agree whether English or Somali is preferred, and keep the expected travel period and package choice clear for everyone. Our website supports English, Somali and Arabic; our growth content and diaspora guidance focus on English and Somali.' },
        { title: '5. Check travel documents independently', body: 'Passport validity, visa eligibility and entry requirements depend on each traveller’s nationality and circumstances and can change. Check the current official Saudi visa information for every passport holder before making non-refundable arrangements. A journey request is not a visa approval or booking confirmation.' },
        { title: '6. Understand the request and payment steps', body: 'Submitting the online form starts a conversation; it does not confirm a booking. Our team reviews the details, follows up, and provides the final itinerary and payment instructions. At launch, payment is handled by manual bank transfer according to the instructions provided by the team. Do not send money to account details received from an unverified source.' },
        { title: '7. Prepare a clear request', body: 'Before submitting, have the preferred package, approximate number of guests, country of residence, expected travel period and a reachable phone or WhatsApp contact ready. Add any important needs in the notes field. The clearer the request, the easier it is for the team to respond with relevant next steps.' }
      ],
      faqs: [
        { question: 'Are international flights included in the published package prices?', answer: 'No. International flights are not included unless they are expressly listed in your final confirmed itinerary.' },
        { question: 'Do I need a confirmed flight date to request a journey?', answer: 'No. An expected date or approximate travel period is enough to begin the request.' },
        { question: 'Can our family request a private journey?', answer: 'Yes. Use the Family & Friends page for a private group request. It is reviewed individually and receives a tailored quote after availability is checked.' },
        { question: 'Does sending the form confirm our booking?', answer: 'No. The team must review the request, provide the final itinerary and payment instructions, and confirm the booking separately.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Soomaalida Dibadda Ku Nool',
      description: 'Hage wax ku ool ah oo ka caawinaya qoysaska iyo saaxiibbada Soomaaliyeed ee dibadda inay doortaan baakadka Cumrada, isku dubbaridaan kooxda, una qorsheeyaan waqtiga safarka.',
      intro: "Qorshaynta Cumrada adigoo dibadda ku nool waxay badanaa ka dhigan tahay in la isku waafajiyo qoys iyo saaxiibbo ku kala nool magaalooyin kala duwan, isla markaana leh shaqo, waxbarasho iyo masuuliyado qoys. ALHARAMAIN ELITE waxaa loogu talagalay Muslimiinta Soomaaliyeed ee dibadda ku nool, iyadoo leh laba safar oo qiimahoodu cad yahay, muddo 10 maalmood iyo 9 habeen ah, kooxo yaryar iyo isku-dubbarid gaar ah. Hagahan wuxuu sharxayaa sida loo diyaariyo codsi cad adigoon marka hore dhammaan faahfaahinta go'aamin.",
      sections: [
        { title: '1. Ka bilow dadka safarka gelaya', body: 'Qor tirada dadka waaweyn, carruurta iyo dhallaanka laga yaabo inay safraan, kadibna go’aami cidda diyaar u ah inay isla safarto. Qorshaha kooxaha wadaagga ah wuxuu ku salaysan yahay 5–8 marti. Haddii qoyskaagu doonayo inuu la safro oo keliya dad uu isagu doortay, isticmaal bogga gaarka ah ee Qoyska & Saaxiibbada; codsigaas si gaar ah ayaa loo qiimeeyaa, mana isticmaalo xisaabiyaha qiimaha guud.' },
        { title: '2. Dooro labada safar ee qiimahoodu cad yahay', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Ka eeg bogga baakad kasta adeegyada hadda ku jira iyo barnaamijka la xaqiijinayo. Duulimaadyada caalamiga ah iyo kharashaadka gaarka ahi kuma jiraan qiimaha la daabacay ilaa si cad loogu qoro barnaamijkaaga kama dambaysta ah.' },
        { title: '3. Sheeg muddada safarka ee aad filayso', body: 'Uma baahnid inaad hore u iibsato tigidh diyaaradeed si aad codsi bilow ah u dirto. Nala wadaag taariikh la filayo, bil ama muddo aad safri kartaan, una sheeg kooxda inta ay dabacsanaan karto. Helitaanka, qorshaha ugu dambeeya iyo faahfaahinta bixitaanka waxaa lagula hubinayaa ka hor xaqiijinta.' },
        { title: '4. Go’aami sida kooxdu u wada xiriirayso', body: 'Kooxdu waxay ka koobnaan kartaa qaraabo ku kala nool magaalooyin ama dalal kala duwan. Doorta hal qof oo xiriirka hormuud ka ah, isla markaana go’aamiya in English ama Soomaali la doorbidayo. Website-ku wuxuu taageeraa English, Soomaali iyo Carabi; kobcinta nuxurka iyo hagayaasha qurbajoogta waxaan mudnaanta siinaynaa English iyo Soomaali.' },
        { title: '5. Si gaar ah u hubi dukumentiyada safarka', body: 'Ansaxnimada baasaboorka, u-qalmitaanka fiisaha iyo shuruudaha gelitaanka waxay ku xiran yihiin dhalashada iyo xaaladda qof kasta, wayna isbeddeli karaan. Ka hubi xogta rasmiga ah ee fiisaha Sacuudiga qof kasta ka hor inta aanad samayn qorshe aan lacagtiisa la soo celin karin. Codsiga safarku ma aha oggolaansho fiiso ama xaqiijin booking.' },
        { title: '6. Faham tallaabooyinka codsiga iyo lacag-bixinta', body: 'Dirista foomka internetka waxay bilaabaysaa wada-hadal; ma xaqiijinayso booking. Kooxdayadu waxay dib u eegtaa faahfaahinta, way kula soo xiriirtaa, waxayna kuu soo gudbisaa barnaamijka ugu dambeeya iyo tilmaamaha lacag-bixinta. Bilowga, lacag-bixintu waxay ku dhacaysaa wareejin bangi oo gacanta lagu maamulo iyadoo la raacayo tilmaamaha kooxda. Ha u dirin lacag akoon aan laga xaqiijin ilo rasmi ah.' },
        { title: '7. Diyaari codsi faahfaahsan', body: 'Ka hor intaadan dirin codsiga, diyaari baakadka aad rabto, tirada martida ee qiyaasta ah, dalka aad degan tahay, muddada safarka iyo lambar telefoon ama WhatsApp oo shaqaynaya. Ku dar baahiyaha kale ee muhiimka ah qaybta qoraalka. Codsi cad wuxuu kooxda u sahlayaa inay bixiso jawaab kugu habboon.' }
      ],
      faqs: [
        { question: 'Duulimaadyada caalamiga ah ma ku jiraan qiimaha baakadka?', answer: 'Maya. Duulimaadyada caalamiga ah kuma jiraan haddii aan si cad loogu qorin barnaamijkaaga kama dambaysta ah ee la xaqiijiyey.' },
        { question: 'Ma u baahanahay taariikh duulimaad oo la xaqiijiyey si aan codsi u diro?', answer: 'Maya. Taariikh la filayo ama muddo qiyaas ah ayaa ku filan in codsiga la bilaabo.' },
        { question: 'Qoyskeennu ma codsan karaa safar gaar ah?', answer: 'Haa. Isticmaal bogga Qoyska & Saaxiibbada. Codsiga si gaar ah ayaa loo eegaa, kadibna qiime gaar ah ayaa la diyaariyaa marka helitaanka la hubiyo.' },
        { question: 'Dirista foomku ma xaqiijinaysaa booking-keena?', answer: 'Maya. Kooxdu waa inay dib u eegtaa codsiga, kuu soo gudbisaa barnaamijka kama dambaysta ah iyo tilmaamaha lacag-bixinta, kadibna si gooni ah u xaqiijisaa booking-ka.' }
      ]
    }
  },
  {
    slug: 'umrah-from-uk-for-somali-muslims',
    category: 'country',
    en: {
      title: 'How Somali Muslims Can Plan Umrah from the UK',
      description: 'A UK-focused Umrah planning guide for Somali families in London, Birmingham, Manchester, Leicester, Bristol, Cardiff and other communities.',
      intro: 'For Somali Muslims living in the United Kingdom, an Umrah group may bring together relatives from London, the Midlands, the North West and other parts of the country. Start with the group and an expected travel period, then compare the published journey options and request the details that matter to your household.',
      sections: [
        { title: 'Coordinate people across UK cities', body: 'Decide who is travelling and select one person to coordinate the group conversation. A group may include family members from London, Birmingham, Manchester, Leicester, Bristol or Cardiff. Do not assume everyone must depart from the same airport; tell the team where each traveller is based so the practical arrangements can be reviewed.' },
        { title: 'Compare the two journeys clearly', body: 'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest. Both are 10 days / 9 nights. Review the package pages for the actual inclusions. International flights are not included unless they are specifically confirmed in the final itinerary, so do not compare the website package price with a competitor’s flight-inclusive price as though they cover the same services.' },
        { title: 'Plan around your expected period', body: 'Work, school holidays and family commitments can affect when the group can travel. Choose an expected month or date range first. The journey request form accepts an expected travel date; confirmed flights are not needed just to start the conversation.' },
        { title: 'Make communication easy for the household', body: 'Choose English or Somali as the main communication language and share the same package information with every traveller. One group contact helps avoid conflicting dates, guest counts or expectations. Important itinerary and payment terms should be read before the booking is confirmed.' },
        { title: 'Check passports and Saudi entry rules', body: 'Visa options are determined by each traveller’s passport and current rules. Check the official Saudi visa platform for each person and avoid relying on an old screenshot or another traveller’s eligibility. Do this before buying non-refundable travel items.' },
        { title: 'Send the request with the right details', body: 'Include the home city for each traveller, guest count, package preference and expected travel period. If people are travelling from different UK cities, mention this in the notes so the team can understand the arrangement before preparing the final itinerary.' }
      ],
      faqs: [
        { question: 'Can relatives from different UK cities request one group journey?', answer: 'Yes. Include each traveller’s city and the shared expected period in the request so the team can review the arrangement.' },
        { question: 'Do the published prices include flights from London or another UK airport?', answer: 'No. International flights are not included unless specifically confirmed in the final itinerary.' },
        { question: 'Can we start planning before school holiday dates are final?', answer: 'Yes. An expected month or travel window is enough for an initial request, subject to later availability checks.' }
      ]
    },
    so: {
      title: 'Sida Muslimiinta Soomaalida Ugu Qorshayn Karaan Cumrada UK',
      description: 'Hage ku saabsan qorshaynta Cumrada ee qoysaska Soomaaliyeed ee London, Birmingham, Manchester, Leicester, Bristol, Cardiff iyo magaalooyin kale oo UK ah.',
      intro: 'Muslimiinta Soomaaliyeed ee ku nool Boqortooyada Midowday waxay isku keeni karaan qaraabo ku kala nool London, Midlands, Waqooyi-galbeed iyo gobollo kale. Ku bilow kooxda iyo muddada safarka ee aad filayso, kadibna isbarbar dhig labada safar ee la daabacay oo codso faahfaahinta muhiimka u ah qoyskaaga.',
      sections: [
        { title: 'Isku dubbarid dadka ku kala nool magaalooyinka UK', body: 'Go’aami cidda safreysa, una dooro hal qof inuu isku dubbarido wada-hadalka kooxda. Kooxdu waxay ka iman kartaa London, Birmingham, Manchester, Leicester, Bristol ama Cardiff. Ha u qaadan in qof walba uu ka duulayo hal garoon; kooxda u sheeg halka qof kasta degan yahay si loo eego habaynta ku habboon.' },
        { title: 'Si cad u barbar dhig labada safar', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Ka eeg bogagga baakadaha adeegyada dhabta ah ee ku jira. Duulimaadyada caalamiga ahi kuma jiraan haddii aan si gaar ah loogu xaqiijin barnaamijka kama dambaysta ah; sidaas darteed qiimaha boggeena ha la barbar dhigin qiime tartame oo duulimaad ku jiro sidii inay isku adeeg yihiin.' },
        { title: 'Qorshee muddada aad filayso', body: 'Shaqada, fasaxyada dugsiga iyo masuuliyadaha qoyska waxay saameyn karaan waqtiga safarka. Marka hore doorta bil ama muddo aad filaysaan. Foomka codsigu wuxuu aqbalayaa taariikh la filayo; tigidh diyaaradeed oo la xaqiijiyey looma baahna si wada-hadalku u bilaabmo.' },
        { title: 'Fududee wada-xiriirka qoyska', body: 'Dooro English ama Soomaali inay noqoto luqadda xiriirka, kadibna dhammaan dadka safreya la wadaag xogta baakadka. Hal qof oo kooxda xiriiriya wuxuu yareynayaa isku dhexyaaca taariikhaha, tirada martida iyo filashada. Akhri shuruudaha barnaamijka iyo lacag-bixinta ka hor xaqiijinta booking-ka.' },
        { title: 'Hubi baasaboorrada iyo shuruudaha gelitaanka Sacuudiga', body: 'Ikhtiyaarrada fiisuhu waxay ku xiran yihiin baasaboorka qof kasta iyo shuruucda hadda jirta. Ka hubi goobta rasmiga ah ee fiisaha Sacuudiga qof kasta, hana ku tiirsanaan sawir hore ama u-qalmitaanka qof kale. Samee hubintan ka hor inta aan la iibsan wax aan lacagtiisa la soo celin karin.' },
        { title: 'Dir codsi ay ku jiraan faahfaahinta saxda ah', body: 'Ku dar magaalada uu qof kasta deggan yahay, tirada martida, baakadka aad doorbidaysaan iyo muddada safarka. Haddii dadka ay ka kala safrayaan magaalooyin UK ah, ku sheeg qoraalka si kooxdu u fahanto habaynta ka hor diyaarinta barnaamijka kama dambaysta ah.' }
      ],
      faqs: [
        { question: 'Qaraabo ka kala nool magaalooyinka UK ma codsan karaan hal safar kooxeed?', answer: 'Haa. Ku dar magaalada qof kasta iyo muddada safarka ee ay wadaagaan si kooxdu u eegto habaynta.' },
        { question: 'Qiimaha la daabacay ma ku jiraan duulimaadyada London ama garoon kale oo UK ah?', answer: 'Maya. Duulimaadyada caalamiga ahi kuma jiraan haddii aan si gaar ah loogu xaqiijin barnaamijka kama dambaysta ah.' },
        { question: 'Ma bilaabi karnaa qorshaynta ka hor inta aan fasaxyada dugsigu caddaan?', answer: 'Haa. Bil ama muddo safar oo la filayo ayaa ku filan codsi bilow ah, iyadoo helitaanka dambe la hubinayo.' }
      ]
    }
  },
  {
    slug: 'umrah-from-usa-for-somali-muslims',
    category: 'country',
    en: {
      title: 'Planning Umrah from the USA for Somali Muslims',
      description: 'A practical guide for Somali Muslims in Minneapolis, Saint Paul, Columbus, Seattle, Washington DC, Atlanta and other US communities.',
      intro: 'Somali families in the United States may be spread across large metropolitan areas and different time zones. A strong Umrah request begins with a realistic guest list, a shared expected travel period and a clear understanding of what the published package price includes.',
      sections: [
        { title: 'Bring the group together before requesting', body: 'Decide which relatives and friends are genuinely ready to travel together. ALHARAMAIN ELITE plans its small-group journeys around 5–8 guests. For families across Minneapolis and Saint Paul, or people coordinating from other US cities, name one main contact and collect each traveller’s city and preferred contact details.' },
        { title: 'Understand the package and flight distinction', body: 'SIGNATURE costs $2,000 per guest and ELITE costs $2,500 per guest. Both are 10 days / 9 nights. International flights from the United States are not included unless your final itinerary expressly says otherwise. This matters when comparing package prices with operators who advertise a combined flight, visa and hotel price.' },
        { title: 'Choose a travel window that works across time zones', body: 'A shared month or approximate date range is useful when relatives need to coordinate work, school and family schedules. Do not wait until every traveller has bought a ticket. Send the expected travel period first and discuss the confirmed itinerary with the team.' },
        { title: 'Think about departure logistics without assuming a flight is included', body: 'Tell us whether the group is based in Minneapolis–Saint Paul, Columbus, Seattle, Washington DC, Atlanta or another city. The team can understand the origin context, but the website package does not promise a specific airline, route, fare or departure airport. International flight arrangements must be checked and confirmed separately.' },
        { title: 'Check entry requirements for every passport', body: 'A group may include travellers with different citizenships and residency statuses. Saudi visa eligibility can differ between them. Check official current requirements for each passport holder and do not assume that one person’s visa route applies to the whole family.' },
        { title: 'Submit one clear group request', body: 'Select SIGNATURE or ELITE, provide the number of guests, share the expected travel period and list the cities where travellers live. If the family is not ready to travel as a shared group, use the private Family & Friends request instead.' }
      ],
      faqs: [
        { question: 'Can relatives from Minneapolis and another US city travel together?', answer: 'You can submit one request and explain where each traveller lives. The team will review the practical arrangement before confirming the itinerary.' },
        { question: 'Are flights from the USA included?', answer: 'International flights are not included in the published package prices unless explicitly stated in the final confirmed itinerary.' },
        { question: 'Can I request a journey if the group is still deciding between months?', answer: 'Yes. Share the expected period and explain your flexibility in the request notes.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Muslimiinta Soomaalida ee USA',
      description: 'Hage wax ku ool ah oo loogu talagalay Soomaalida ku nool Minneapolis, Saint Paul, Columbus, Seattle, Washington DC, Atlanta iyo magaalooyin kale oo Mareykanka ah.',
      intro: 'Qoysaska Soomaaliyeed ee Mareykanka ku nool waxay ku kala baahsan yihiin magaalooyin waaweyn iyo aagag waqti oo kala duwan. Codsi Cumro oo wanaagsan wuxuu ka bilaabmaa liis marti oo macquul ah, muddo safar oo la wadaago iyo faham cad oo ku saabsan waxa qiimaha baakadka ku jira.',
      sections: [
        { title: 'Kooxda isku keen ka hor codsiga', body: 'Go’aami qaraabada iyo saaxiibbada dhab ahaantii diyaar u ah inay wada safraan. ALHARAMAIN ELITE waxay qorshaysaa safarrada kooxaha yaryar ee 5–8 marti ah. Qoysaska Minneapolis iyo Saint Paul ama kuwa magaalooyin kale ku kala nool, u dooro hal qof oo xiriirka hormuud ka ah, ururi magaalada iyo xogta xiriirka qof kasta.' },
        { title: 'Faham farqiga u dhexeeya baakadka iyo duulimaadka', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Duulimaadyada caalamiga ah ee Mareykanka kama jiraan qiimaha haddii aan barnaamijkaaga kama dambaysta ahi si cad u sheegin. Arrintani waa muhiim marka qiimaha lala barbar dhigayo shirkado xayeysiinaya duulimaad, fiiso iyo hoteel oo hal qiime ku jira.' },
        { title: 'Dooro waqti u shaqaynaya dadka ku kala nool saacadaha kala duwan', body: 'Bil ama muddo qiyaas ah ayaa waxtar leh marka qaraabadu isku waafajinayaan shaqo, dugsi iyo masuuliyadaha qoyska. Ha sugin in qof walba tigidh iibsado. Marka hore dir muddada safarka ee aad filaysaan, kadibna kooxda kala hadal barnaamijka la xaqiijinayo.' },
        { title: 'Ka fikir habaynta bixitaanka adigoon u qaadan in duulimaadku ku jiro', body: 'Noo sheeg haddii kooxdu ku sugan tahay Minneapolis–Saint Paul, Columbus, Seattle, Washington DC, Atlanta ama magaalo kale. Kooxdu waxay fahmi kartaa halka dadka ka kala nool yihiin, laakiin baakadka website-ku ma ballanqaadayo shirkad diyaaradeed, marin, qiime ama garoon gaar ah. Duulimaadyada caalamiga ah waa in si gooni ah loo hubiyaa loona xaqiijiyaa.' },
        { title: 'Hubi shuruudaha gelitaanka baasaboorka qof kasta', body: 'Kooxdu waxay yeelan kartaa dad leh dhalashooyin iyo xaalado deggenaansho kala duwan. U-qalmitaanka fiisaha Sacuudigu wuu ku kala duwanaan karaa. Ka hubi shuruudaha rasmiga ah ee hadda jira qof kasta, hana u qaadan in habka fiisaha hal qof uu ku habboon yahay qoyska oo dhan.' },
        { title: 'Dir hal codsi kooxeed oo cad', body: 'Dooro SIGNATURE ama ELITE, sheeg tirada martida, muddada safarka ee aad filayso, iyo magaalooyinka ay dadka safreya ku nool yihiin. Haddii qoysku uusan diyaar u ahayn koox wadaag ah, isticmaal codsiga gaarka ah ee Qoyska & Saaxiibbada.' }
      ],
      faqs: [
        { question: 'Qaraabo jooga Minneapolis iyo magaalo kale oo Mareykanka ah ma wada safri karaan?', answer: 'Waxaad diri kartaan hal codsi, adigoo sharxaya meesha qof kasta degan yahay. Kooxdu waxay dib u eegaysaa habaynta ka hor xaqiijinta barnaamijka.' },
        { question: 'Duulimaadyada Mareykanka ma ku jiraan?', answer: 'Duulimaadyada caalamiga ahi kuma jiraan qiimaha baakadka ilaa si cad loogu sheego barnaamijka kama dambaysta ah ee la xaqiijiyey.' },
        { question: 'Ma codsan karaa safar haddii kooxdu weli ka fikirayso bilo kala duwan?', answer: 'Haa. Nala wadaag muddada aad filayso iyo dabacsanaanta aad ku leedahay qaybta faallooyinka.' }
      ]
    }
  },
  {
    slug: 'umrah-from-canada-for-somali-muslims',
    category: 'country',
    en: {
      title: 'Umrah Planning from Canada for Somali Families',
      description: 'A Canada-focused guide for Somali Muslims in Toronto, Ottawa, Edmonton, Calgary and other communities planning an Umrah journey.',
      intro: 'Planning from Canada can involve relatives in different provinces, long domestic journeys and several passport or residency situations within one family. Keep the first step simple: agree on the guests, select a package and share an expected travel period.',
      sections: [
        { title: 'Coordinate relatives across provinces', body: 'Families may be based in Toronto or the Greater Toronto Area, Ottawa, Edmonton, Calgary or elsewhere. Add each traveller’s city to the request instead of assuming one departure arrangement fits everybody. One family contact can help keep the guest count and expected period consistent.' },
        { title: 'Compare the published prices and inclusions', body: 'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest. Both are 10 days / 9 nights. Review the package details carefully. International flights from Canada are not included unless expressly stated in the final itinerary, and services not listed as included should not be assumed.' },
        { title: 'Use a flexible expected travel period', body: 'A confirmed flight date is not required for the initial journey request. Share a preferred month or date range and mention if the group can travel outside that window. The team will review availability and discuss the practical arrangements with you.' },
        { title: 'Keep document checks individual', body: 'Canadian citizens, permanent residents and travellers holding other passports may have different visa requirements. Check the current official Saudi visa guidance for each traveller’s actual passport and circumstances before making non-refundable arrangements.' },
        { title: 'Choose the right request path', body: 'Use the standard journey request for the published small-group options. If your family wants a private group made up only of people you invite, use Family & Friends and provide the group details for a tailored review.' }
      ],
      faqs: [
        { question: 'Can a group include family members from different Canadian cities?', answer: 'Yes. List the cities for the travellers and provide one expected travel period so the team can review the arrangement.' },
        { question: 'Are flights from Toronto or other Canadian airports included?', answer: 'No. International flights are not included unless expressly confirmed in the final itinerary.' },
        { question: 'What if some family members have different passports?', answer: 'Visa eligibility must be checked for each passport holder individually using current official information.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Qoysaska Soomaaliyeed ee Canada',
      description: 'Hage loogu talagalay Soomaalida Toronto, Ottawa, Edmonton, Calgary iyo bulshooyinka kale ee Canada ee doonaya inay qorsheeyaan Cumro.',
      intro: 'Qorshaynta Canada waxay keeni kartaa qaraabo ku nool gobollo kala duwan, masaafooyin safar gudaha ah iyo xaalado baasaboorrada ama deggenaanshaha oo kala duwan. Tallaabada koowaad ka dhig mid fudud: isku raaca martida, doorta baakadka, kadibna nala wadaaga muddada safarka ee aad filaysaan.',
      sections: [
        { title: 'Isku dubbarid qaraabada ku kala nool gobollada', body: 'Qoysasku waxay ku kala noolaan karaan Toronto ama Greater Toronto Area, Ottawa, Edmonton, Calgary ama magaalooyin kale. Ku qor magaalada qof kasta codsiga halkii aad ka qaadan lahayd in hal hab bixitaan uu qof walba ku habboon yahay. Hal qof oo qoyska xiriiriya wuxuu caawin karaa in tirada martida iyo muddada la filayo isku mid ahaadaan.' },
        { title: 'Isbarbar dhig qiimaha iyo adeegyada la daabacay', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Si taxaddar leh u akhri faahfaahinta baakadka. Duulimaadyada caalamiga ah ee Canada kuma jiraan haddii aan si cad loogu sheegin barnaamijka kama dambaysta ah; adeeg aan lagu darin ha u qaadan inuu ku jiro.' },
        { title: 'Isticmaal muddo safar oo dabacsan', body: 'Taariikh duulimaad oo la xaqiijiyey looma baahna codsiga bilowga ah. Nala wadaag bil ama taariikho qiyaas ah, una sheeg haddii kooxdu safri karto waqti ka baxsan muddadaas. Kooxdu waxay hubin doontaa helitaanka, kadibna waxay kaala hadli doontaa habaynta.' },
        { title: 'Dukumentiyada qof kasta si gaar ah u hubi', body: 'Muwaadiniinta Canada, dadka deggenaanshaha joogtada ah haysta iyo dadka wata baasaboorrada kale waxay yeelan karaan shuruudo fiiso oo kala duwan. Ka hubi xogta rasmiga ah ee fiisaha Sacuudiga baasaboorka iyo xaaladda qof kasta ka hor qorshe aan lacagtiisa la soo celin karin.' },
        { title: 'Dooro habka codsiga kugu habboon', body: 'Isticmaal foomka codsiga safarka caadiga ah haddii aad dooranayso baakadaha kooxaha yaryar ee la daabacay. Haddii qoyskaagu doonayo koox gaar ah oo ay ku jiraan oo keliya dadka aad doorataan, isticmaal Qoyska & Saaxiibbada si codsiga si gaar ah dib loogu eego.' }
      ],
      faqs: [
        { question: 'Kooxdu ma ka koobnaan kartaa qaraabo ku kala nool magaalooyin kala duwan oo Canada ah?', answer: 'Haa. Ku qor magaalooyinka dadka safreya, una sheeg hal muddo safar oo la filayo si kooxdu u eegto habaynta.' },
        { question: 'Duulimaadyada Toronto ama garoomada kale ee Canada ma ku jiraan?', answer: 'Maya. Duulimaadyada caalamiga ahi kuma jiraan haddii aan si cad loogu xaqiijin barnaamijka kama dambaysta ah.' },
        { question: 'Maxaa dhacaya haddii xubnaha qoysku wataan baasaboorrado kala duwan?', answer: 'U-qalmitaanka fiisaha waa in qof kasta si gaar ah looga hubiyaa xogta rasmiga ah ee hadda jirta.' }
      ]
    }
  },
  {
    slug: 'umrah-from-europe-for-somali-muslims',
    category: 'region',
    en: {
      title: 'Umrah Planning in Europe for Somali Muslims',
      description: 'A Europe-wide Umrah planning guide for Somali Muslims in Sweden, Denmark, the Netherlands, Germany, Italy, Finland, Norway and nearby communities.',
      intro: 'Somali Muslims in Europe live across different countries, languages and travel systems. A practical Umrah plan begins with a shared group, an expected travel period and clear communication—not with assumptions that every country has the same departure options. ALHARAMAIN ELITE offers English and Somali website guidance for diaspora families considering its two published 10-day / 9-night journeys.',
      sections: [
        { title: 'Start with your country and city', body: 'Tell us whether the group is based in Sweden, Denmark, the Netherlands, Germany, Italy, Finland, Norway or another European country, and list the city for each traveller. Our current city guides include Stockholm, Gothenburg, Malmö, Copenhagen, Amsterdam, Rotterdam, The Hague, Tilburg, Frankfurt, Rome, Milan, Turin, Oslo and Helsinki. A city guide is planning information; it is not a statement that we operate an office or scheduled departure there.' },
        { title: 'Decide whether the group is shared or private', body: 'Our published small-group journeys are planned around 5–8 guests. If you want to travel only with relatives or friends you invite, use the Family & Friends private-journey request. That request is assessed separately and receives a tailored quote after availability is reviewed.' },
        { title: 'Compare the two journeys before deciding', body: 'SIGNATURE is $2,000 per guest; ELITE is $2,500 per guest. Both are 10 days / 9 nights. Check the package pages for current inclusions. International flights from Europe are not included unless they are explicitly confirmed in your final itinerary. Do not assume a route, carrier, airport or airfare based on a city page.' },
        { title: 'Coordinate people who live in different countries', body: 'Some families may have relatives in Sweden and Denmark, or friends in the Netherlands and Norway. Choose one coordinator, record each traveller’s city and passport situation privately, and share one expected travel window. The final arrangements depend on the group details and availability reviewed by the team.' },
        { title: 'Check visa requirements by passport', body: 'Residence in an EU or European country does not by itself determine Saudi visa eligibility. Each traveller should check the current official Saudi visa rules against the passport they will use. Do not rely on another family member’s eligibility or old visa information.' },
        { title: 'Plan around family, work and school calendars', body: 'If the group is considering Ramadan, school holidays or summer leave, begin the conversation early and keep more than one possible travel window where practical. This is a planning suggestion, not a promise that a specific date or departure is available. Availability must be confirmed by the team.' },
        { title: 'Request a review rather than assuming a booking', body: 'Send the preferred package, guest count, country and city, expected period and main contact details. The form is a request only. The booking becomes confirmed only after the team reviews the request and provides the final itinerary and payment instructions.' }
      ],
      faqs: [
        { question: 'Do you have scheduled departures from every European city listed?', answer: 'No. City pages help visitors understand the planning process. They do not promise a local office or scheduled departure. Specific arrangements are checked individually.' },
        { question: 'Are flights from Europe included in SIGNATURE or ELITE?', answer: 'International flights are not included unless they are specifically stated in the final confirmed itinerary.' },
        { question: 'Can a family from two European countries travel together?', answer: 'You can submit one request and explain each traveller’s city and expected availability. The team will review the practical arrangement before confirmation.' },
        { question: 'Which languages can I use?', answer: 'The website is available in English, Somali and Arabic. We are prioritising English and Somali for diaspora content and customer-facing guidance.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Soomaalida Ku Nool Yurub',
      description: 'Hage guud oo ku saabsan qorshaynta Cumrada ee Soomaalida Sweden, Denmark, Netherlands, Finland, Norway iyo bulshooyinka ku dhow.',
      intro: 'Muslimiinta Soomaaliyeed ee Yurub ku nool waxay ku kala nool yihiin dalal, luqado iyo nidaamyo safar oo kala duwan. Qorshe Cumro oo habboon wuxuu ka bilaabmaa koox la isku raacay, muddo safar oo la filayo iyo wada-xiriir cad—mana aha in la u qaato in dal kasta leeyahay fursado bixitaan oo isku mid ah. ALHARAMAIN ELITE waxay bixisaa hagitaan website oo English iyo Soomaali ah oo loogu talagalay qoysaska qurbaha ee ka fikiraya labada safar ee 10 maalmood iyo 9 habeen.',
      sections: [
        { title: 'Ka bilow dalka iyo magaalada aad joogtaan', body: 'Noo sheeg haddii kooxdu ku sugan tahay Sweden, Denmark, Netherlands, Germany, Italy, Finland, Norway ama dal kale oo Yurub ah, kuna qor magaalada qof kasta. Hagayaasha magaalooyinkayaga hadda waxaa ku jira Stockholm, Gothenburg, Malmö, Copenhagen, Amsterdam, Rotterdam, The Hague, Tilburg, Frankfurt, Rome, Milan, Turin, Oslo iyo Helsinki. Bogga magaalada waa xog qorshayn; macnaheedu ma aha inaan halkaas ku leenahay xafiis ama bixitaanno jadwalaysan.' },
        { title: 'Go’aami in kooxdu wadaag tahay ama gaar loo leeyahay', body: 'Safarrada kooxaha yaryar ee la daabacay waxaa loo qorsheeyaa 5–8 marti. Haddii aad rabto inaad la safarto oo keliya qaraabada ama saaxiibbada aad doorato, isticmaal codsiga gaarka ah ee Qoyska & Saaxiibbada. Codsigaas si gooni ah ayaa loo qiimeeyaa, waxaana loo diyaariyaa qiime gaar ah marka helitaanka la hubiyo.' },
        { title: 'Isbarbar dhig labada safar ka hor go’aanka', body: 'SIGNATURE waa $2,000 marti kasta; ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Ka eeg bogagga baakadaha adeegyada hadda ku jira. Duulimaadyada caalamiga ah ee Yurub kuma jiraan haddii aan si cad loogu xaqiijin barnaamijkaaga kama dambaysta ah. Ha u qaadan marin, shirkad diyaaradeed, garoon ama qiime duulimaad oo ku salaysan bogga magaalada.' },
        { title: 'Isku dubbarid dadka ku kala nool dalal kala duwan', body: 'Qoysaska qaarkood waxay qaraabo ku yeelan karaan Sweden iyo Denmark, ama saaxiibbo Netherlands iyo Norway. Doorta hal qof oo isku dubbarida, si gaar ah u ururi magaalada iyo xaaladda baasaboorka qof kasta, kadibna wadaaga hal muddo safar oo la filayo. Habaynta ugu dambaysa waxay ku xiran tahay faahfaahinta kooxda iyo helitaanka ay kooxdu hubiso.' },
        { title: 'Shuruudaha fiisaha ku hubi baasaboorka qof kasta', body: 'Deggenaanshaha dal ka tirsan EU ama Yurub kaligiis ma go’aamiyo u-qalmitaanka fiisaha Sacuudiga. Qof kasta waa inuu shuruudaha rasmiga ah ee hadda jira ka hubiyaa baasaboorka uu ku safri doono. Ha ku tiirsanaan u-qalmitaanka qof kale ama xog fiiso oo duug ah.' },
        { title: 'Qorshee fasaxyada qoyska, shaqada iyo dugsiga', body: 'Haddii kooxdu ka fikirayso Ramadan, fasaxyada dugsiga ama fasaxa xagaaga, wada-hadalka hore u bilaaba, una diyaariya wax ka badan hal muddo safar haddii ay suurtagal tahay. Tani waa talo qorshayn, mana aha ballanqaad in taariikh ama bixitaan gaar ahi bannaan yahay. Kooxdu waa inay hubisaa helitaanka.' },
        { title: 'Codso dib-u-eegis, hana u qaadan booking', body: 'Dir baakadka aad dooratay, tirada martida, dalka iyo magaalada, muddada safarka iyo xogta xiriirka qofka hormuudka ah. Foomku waa codsi oo keliya. Booking-ku wuxuu xaqiijismayaa marka kooxdu codsiga dib u eegto oo ay bixiso barnaamijka kama dambaysta ah iyo tilmaamaha lacag-bixinta.' }
      ],
      faqs: [
        { question: 'Ma leedahay bixitaanno jadwalaysan oo ka socda magaalo kasta oo Yurub ah?', answer: 'Maya. Bogagga magaalooyinku waxay sharxayaan habka qorshaynta; ma ballanqaadaan xafiis maxalli ah ama bixitaan jadwalaysan. Habaynta gaarka ah si gooni ah ayaa loo hubiyaa.' },
        { question: 'Duulimaadyada Yurub ma ku jiraan SIGNATURE ama ELITE?', answer: 'Duulimaadyada caalamiga ahi kuma jiraan ilaa si cad loogu sheego barnaamijka kama dambaysta ah ee la xaqiijiyey.' },
        { question: 'Qoys ku kala nool laba dal oo Yurub ah ma wada safri karaa?', answer: 'Waxaad diri kartaan hal codsi, adigoo sharxaya magaalada qof kasta iyo waqtiga uu safri karo. Kooxdu waxay dib u eegaysaa habaynta ka hor xaqiijinta.' },
        { question: 'Luqadee ayaan ku isticmaali karaa?', answer: 'Website-ku wuxuu ku shaqeeyaa English, Soomaali iyo Carabi. Waxaan mudnaanta siinaynaa English iyo Soomaali marka la horumarinayo nuxurka loogu talagalay akhristayaasha iyo qurbajoogta.' }
      ]
    }
  },
  {
    slug: 'umrah-from-sweden-and-denmark-for-somali-muslims',
    category: 'country',
    en: {
      title: 'Umrah Planning from Sweden and Denmark for Somali Muslims',
      description: 'Guidance for Somali families in Stockholm, Gothenburg, Malmö and Copenhagen comparing Umrah plans and coordinating a group.',
      intro: 'Sweden and Denmark are useful starting points for reaching Somali families across the Nordic region. The key is to plan around the travellers’ actual cities and documents, rather than assuming one departure arrangement fits everyone.',
      sections: [
        { title: 'Use the city guide that matches your home base', body: 'Our current city guides cover Stockholm, Gothenburg, Malmö and Copenhagen, with Oslo and Helsinki listed separately. They provide local planning context only; they do not claim that ALHARAMAIN ELITE operates an office, flight route or fixed departure from those cities.' },
        { title: 'Coordinate across the Øresund and Nordic region', body: 'A family may have people in Copenhagen and Malmö, or relatives in several Swedish cities. Share each traveller’s city and one expected travel window. Keep the guest list accurate so the team can review how the group could be arranged.' },
        { title: 'Compare packages and understand what is excluded', body: 'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest. Both are 10 days / 9 nights. International flights are not included unless expressly confirmed in the final itinerary. Check the current package pages for inclusions and ask the team about any service that is not clear.' },
        { title: 'Confirm visa eligibility by passport', body: 'The country where a person lives is not always the country that determines their visa options. Check each traveller’s current Saudi visa eligibility using the passport they will use. Rules can change, so rely on official information rather than old travel posts.' },
        { title: 'Send the expected period and group details', body: 'A confirmed flight date is not required to begin. Share the preferred month or date range, the number of guests and the cities represented in the group. The team will review availability and respond with next steps.' }
      ],
      faqs: [
        { question: 'Can a group combine travellers from Copenhagen and Malmö?', answer: 'You may submit one request and list the cities of all travellers. The team will review the practical arrangement before confirming anything.' },
        { question: 'Do you sell flights from Stockholm or Copenhagen as part of these published prices?', answer: 'No. International flights are not included unless they are expressly included in the final confirmed itinerary.' },
        { question: 'Do your city pages mean you have a local office there?', answer: 'No. They are planning guides for people living in those cities, not claims of local offices or guaranteed departures.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Soomaalida Sweden iyo Denmark',
      description: 'Hage loogu talagalay qoysaska Soomaaliyeed ee Stockholm, Gothenburg, Malmö iyo Copenhagen si ay u fahmaan qorshaynta Cumrada iyo isku-dubbaridka kooxda.',
      intro: 'Sweden iyo Denmark waa meel wanaagsan oo laga bilaabo qorshaynta qoysaska Soomaaliyeed ee gobolka Nordic. Waxa ugu muhiimsan waa in qorshaha lagu saleeyo magaalooyinka dhabta ah iyo dukumentiyada dadka safreya, halkii laga qaadan lahaa in hal hab bixitaan uu qof walba ku habboon yahay.',
      sections: [
        { title: 'Isticmaal hagaha magaalada aad degan tahay', body: 'Hagayaasha magaalooyinkayaga hadda waxay daboolayaan Stockholm, Gothenburg, Malmö iyo Copenhagen, halka Oslo iyo Helsinki si gaar ah loo taxay. Waxay bixiyaan macluumaad qorshayn oo maxalli ah oo keliya; ma sheegayaan in ALHARAMAIN ELITE halkaas ku leedahay xafiis, marin diyaaradeed ama bixitaan go’an.' },
        { title: 'Isku dubbarid qoysaska ku kala nool Øresund iyo Nordic', body: 'Qoys wuxuu yeelan karaa dad ku nool Copenhagen iyo Malmö, ama qaraabo ku kala nool magaalooyin Sweden ah. Nala wadaag magaalada qof kasta iyo hal muddo safar oo la filayo. Liiska martida si sax ah u diyaari si kooxdu u eegto habaynta suurtagalka ah.' },
        { title: 'Isbarbar dhig baakadaha oo faham waxa ka maqan', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Duulimaadyada caalamiga ahi kuma jiraan ilaa si cad loogu xaqiijiyo barnaamijka kama dambaysta ah. Ka eeg bogagga baakadaha adeegyada ku jira, kooxda weydii adeeg kasta oo aan kuu caddayn.' },
        { title: 'U-qalmitaanka fiisaha ku xaqiiji baasaboorka', body: 'Dalka uu qofku degan yahay mar walba ma aha dalka go’aamiya ikhtiyaarkiisa fiiso. Ka hubi u-qalmitaanka fiisaha Sacuudiga ee hadda jira adigoo adeegsanaya baasaboorka uu qofku ku safri doono. Shuruucdu way isbeddeli karaan, sidaas darteed ku tiirsanow xog rasmi ah oo cusub.' },
        { title: 'Dir muddada la filayo iyo faahfaahinta kooxda', body: 'Taariikh duulimaad oo la xaqiijiyey looma baahna bilowga. Nala wadaag bisha ama taariikhaha qiyaasta ah, tirada martida iyo magaalooyinka kooxda ka kooban tahay. Kooxdu waxay hubin doontaa helitaanka, kadibna waxay kuu soo jawaabi doontaa tallaabooyinka xiga.' }
      ],
      faqs: [
        { question: 'Kooxdu ma isku dari kartaa dad jooga Copenhagen iyo Malmö?', answer: 'Waxaad diri kartaan hal codsi oo aad ku taxdaan magaalooyinka dadka safreya. Kooxdu waxay dib u eegaysaa habaynta ka hor inta aan wax la xaqiijin.' },
        { question: 'Qiimaha la daabacay ma ku jiraan duulimaadyada Stockholm ama Copenhagen?', answer: 'Maya. Duulimaadyada caalamiga ahi kuma jiraan ilaa si cad loogu daro barnaamijka kama dambaysta ah ee la xaqiijiyey.' },
        { question: 'Bogagga magaalooyinku ma ka dhigan yihiin inaad halkaas xafiis ku leedihiin?', answer: 'Maya. Waa hagayaal qorshayn oo loogu talagalay dadka magaalooyinkaas ku nool, mana sheegayaan inay jiraan xafiisyo ama bixitaanno la damaanad qaaday.' }
      ]
    }
  },
  {
    slug: 'umrah-from-netherlands-for-somali-muslims',
    category: 'country',
    en: {
      title: 'Umrah Planning from the Netherlands for Somali Muslims',
      description: 'A practical Umrah planning guide for Somali families in Amsterdam, Rotterdam and other Dutch cities.',
      intro: 'Somali families in the Netherlands may be coordinating relatives across the Randstad and other regions. Make the first request useful by listing each traveller’s city, the number of guests and a flexible expected travel period.',
      sections: [
        { title: 'List the cities represented in your family', body: 'If your group includes people in Amsterdam, Rotterdam or another Dutch city, include each traveller’s city in the request. These pages are planning guides, not confirmation of a local ALHARAMAIN ELITE office or a scheduled departure from the Netherlands.' },
        { title: 'Choose the package that matches your group', body: 'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest; both are 10 days / 9 nights. Review the exact package inclusions. International flights are not included unless they are written into the final confirmed itinerary.' },
        { title: 'Plan around work and family responsibilities', body: 'A broad travel window can help relatives align leave and school dates. Share an expected month or date range first, then discuss availability and any final arrangements with the team.' },
        { title: 'Check each traveller’s visa status separately', body: 'Dutch residence, EU nationality and another passport are different situations. Saudi visa eligibility depends on the traveller’s actual passport and current rules. Confirm it using official information before purchasing non-refundable items.' },
        { title: 'Use the right enquiry route', body: 'For a standard small-group journey, submit the normal request. For a private group made up only of your chosen family and friends, use the Family & Friends page to request an individually reviewed quote.' }
      ],
      faqs: [
        { question: 'Can family members from Amsterdam and Rotterdam be included in one request?', answer: 'Yes. List the home city of each traveller and share the common expected travel period.' },
        { question: 'Are flights from the Netherlands included?', answer: 'International flights are not included unless explicitly confirmed in the final itinerary.' },
        { question: 'Does the city page guarantee a departure from Amsterdam?', answer: 'No. City pages explain the planning process for residents; all departure and availability details must be confirmed individually.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Soomaalida Netherlands',
      description: 'Hage qorshaynta Cumrada loogu talagalay qoysaska Soomaaliyeed ee Amsterdam, Rotterdam iyo magaalooyinka kale ee Netherlands.',
      intro: 'Qoysaska Soomaaliyeed ee Netherlands waxay qaraabo ku yeelan karaan Randstad iyo gobollo kale. Codsiga koowaad ka dhig mid waxtar leh adigoo qoraya magaalada qof kasta, tirada martida iyo muddo safar oo dabacsan oo aad filayso.',
      sections: [
        { title: 'Qor magaalooyinka ay qoysku ku kala nool yihiin', body: 'Haddii kooxdaadu ay ku jiraan dad jooga Amsterdam, Rotterdam ama magaalo kale oo Netherlands ah, ku dar magaalada qof kasta codsiga. Bogaggani waa hagayaal qorshayn, mana xaqiijinayaan xafiis ALHARAMAIN ELITE ah ama bixitaan jadwalaysan oo Netherlands ka baxaya.' },
        { title: 'Dooro baakadka ku habboon kooxdaada', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta; labaduba waa 10 maalmood iyo 9 habeen. Dib u eeg adeegyada saxda ah ee baakadka. Duulimaadyada caalamiga ahi kuma jiraan ilaa lagu qoro barnaamijka kama dambaysta ah ee la xaqiijiyey.' },
        { title: 'Qorshee shaqada iyo masuuliyadaha qoyska', body: 'Muddo safar oo ballaaran ayaa ka caawin karta qaraabada inay isku waafajiyaan fasaxa shaqada iyo dugsiga. Marka hore nala wadaag bil ama taariikho qiyaas ah, kadibna kala hadal kooxda helitaanka iyo habaynta ugu dambaysa.' },
        { title: 'Xaaladda fiisaha qof kasta si gaar ah u hubi', body: 'Deggenaanshaha Netherlands, dhalashada EU iyo baasaboorka dal kale waa xaalado kala duwan. U-qalmitaanka fiisaha Sacuudiga wuxuu ku xiran yahay baasaboorka dhabta ah ee qofka iyo shuruucda hadda jirta. Ku xaqiiji xog rasmi ah ka hor iibsi aan lacagtiisa la soo celin karin.' },
        { title: 'Isticmaal habka codsiga ee kugu habboon', body: 'Safarka koox yar ee caadiga ah u dir codsiga safarka. Haddii aad rabto koox gaar ah oo ka kooban qoyska iyo saaxiibbada aad adigu dooratay, isticmaal bogga Qoyska & Saaxiibbada si loo qiimeeyo codsi qiime gaar ah.' }
      ],
      faqs: [
        { question: 'Qaraabo Amsterdam iyo Rotterdam jooga ma lagu dari karaa hal codsi?', answer: 'Haa. Qor magaalada qof kasta, una sheeg muddada safarka ee aad wada filaysaan.' },
        { question: 'Duulimaadyada Netherlands ma ku jiraan?', answer: 'Duulimaadyada caalamiga ahi kuma jiraan ilaa si cad loogu xaqiijiyo barnaamijka kama dambaysta ah.' },
        { question: 'Bogga magaalada ma damaanad qaadayaa bixitaan Amsterdam ka baxaya?', answer: 'Maya. Bogagga magaalooyinku waxay sharxayaan qorshaynta dadka halkaas deggan; bixitaanka iyo helitaanka waa in si gaar ah loo xaqiijiyaa.' }
      ]
    }
  },

  {
    slug: 'umrah-from-australia-for-somali-muslims',
    category: 'country',
    en: {
      title: 'Planning Umrah from Australia for Somali Muslims',
      description: 'A practical Umrah planning guide for Somali families in Sydney, Melbourne, Brisbane and other Australian communities.',
      intro: 'Somali families in Australia may be coordinating relatives across long distances, different work schedules and school calendars. Start with a realistic guest list and an expected travel period, then compare the two published journeys before requesting a personal review.',
      sections: [
        { title: 'Coordinate your group across Australian cities', body: 'Decide who is travelling and choose one main contact person for the group. Your family may include people in Sydney, Melbourne, Brisbane or other cities. List the home city of each traveller so the team can understand the group arrangement; do not assume everyone must use the same airport.' },
        { title: 'Compare the two published journeys', body: 'SIGNATURE is $2,000 per guest and ELITE is $2,500 per guest. Both are 10 days / 9 nights. Review the package pages for their current inclusions and the final itinerary before making a decision.' },
        { title: 'Share an expected travel period', body: 'Work leave, school terms and family commitments can affect when everyone is available. An expected month or approximate travel window is enough to begin a request. You do not need to purchase an international flight before the team reviews your enquiry.' },
        { title: 'Understand the flight and departure arrangements', body: 'International flights from Australia are not included in the published package prices unless they are expressly confirmed in your final itinerary. A city page or airport reference does not promise a local office, airline, route, fare or scheduled departure. All departure details must be reviewed separately.' },
        { title: 'Check each traveller’s documents', body: 'A family may include people travelling on different passports or holding different residency statuses. Visa eligibility and entry requirements depend on each traveller’s circumstances and current official rules. Check each passport separately before making non-refundable arrangements.' },
        { title: 'Send one clear journey request', body: 'Include the number of adults, children and infants, each traveller’s city, your package preference and an expected travel period. Tell the team about important group needs in the notes so the final arrangements can be reviewed with you.' }
      ],
      faqs: [
        { question: 'Are flights from Australia included in SIGNATURE or ELITE?', answer: 'No. International flights are not included unless they are expressly confirmed in the final itinerary.' },
        { question: 'Can family members from Sydney, Melbourne and Brisbane request one journey?', answer: 'Yes. Submit one request and list the home city of each traveller. The team will review the practical arrangements before confirming the itinerary.' },
        { question: 'Do I need to have bought flights before contacting the team?', answer: 'No. An expected date or approximate travel period is enough to start the conversation.' },
        { question: 'Does an Australian city page mean you have a local office or fixed departure there?', answer: 'No. City pages are planning guides only. Offices, routes and scheduled departures are not implied.' }
      ]
    },
    so: {
      title: 'Qorshaynta Cumrada ee Soomaalida Australia',
      description: 'Hage qorshaynta Cumrada oo loogu talagalay qoysaska Soomaaliyeed ee Sydney, Melbourne, Brisbane iyo magaalooyinka kale ee Australia.',
      intro: 'Qoysaska Soomaaliyeed ee Australia waxay qaraabo ku yeelan karaan magaalooyin aad u kala fog, jadwal shaqo iyo fasaxyo dugsi oo kala duwan. Ku bilow liis marti oo macquul ah iyo muddada safarka ee aad filayso, kadibna isbarbar dhig labada safar ka hor intaadan dirin codsi dib loo eegayo.',
      sections: [
        { title: 'Isku dubbarid kooxda ku kala nool magaalooyinka Australia', body: 'Go’aami cidda safreysa, una dooro hal qof oo xiriirka kooxda hormuud ka noqda. Qoyskaagu wuxuu yeelan karaa dad jooga Sydney, Melbourne, Brisbane ama magaalooyin kale. Qor magaalada qof kasta si kooxdu u fahanto habaynta; ha u qaadan in qof walba uu isticmaalayo hal garoon.' },
        { title: 'Isbarbar dhig labada safar ee la daabacay', body: 'SIGNATURE waa $2,000 marti kasta, ELITE-na waa $2,500 marti kasta. Labaduba waa 10 maalmood iyo 9 habeen. Ka eeg bogagga baakadaha adeegyada hadda ku jira iyo barnaamijka kama dambaysta ah ka hor go’aanka.' },
        { title: 'Nala wadaag muddada safarka ee aad filayso', body: 'Fasaxa shaqada, jadwalka dugsiga iyo masuuliyadaha qoyska waxay saameyn karaan waqtiga safarka. Bil ama muddo qiyaas ah ayaa ku filan in codsiga la bilaabo. Uma baahnid inaad tigidh diyaaradeed oo caalami ah iibsato ka hor inta kooxdu dib u eegin codsigaaga.' },
        { title: 'Faham duulimaadyada iyo habaynta bixitaanka', body: 'Duulimaadyada caalamiga ah ee Australia ka imanaya kuma jiraan qiimaha baakadaha la daabacay ilaa si cad loogu xaqiijiyo barnaamijkaaga kama dambaysta ah. Bogga magaalada ama tixraaca garoonku ma ballanqaadayo xafiis maxalli ah, shirkad diyaaradeed, marin, qiime ama bixitaan jadwalaysan. Faahfaahinta bixitaanka si gaar ah ayaa loo eegaa.' },
        { title: 'Hubi dukumentiyada qof kasta', body: 'Qoyska waxaa ku jiri kara dad wata baasaboorro kala duwan ama leh xaalado deggenaansho oo kala duwan. U-qalmitaanka fiisaha iyo shuruudaha gelitaanka waxay ku xiran yihiin xaaladda qof kasta iyo xeerarka rasmiga ah ee hadda jira. Baasaboorka qof kasta si gooni ah u hubi ka hor kharash aan la soo celin karin.' },
        { title: 'Dir hal codsi safar oo cad', body: 'Ku dar tirada dadka waaweyn, carruurta iyo dhallaanka, magaalada qof kasta, baakadka aad rabtaan iyo muddada safarka ee aad filaysaan. Baahiyaha kooxda ee muhiimka ah ku qor faallooyinka si qorshaha ugu dambeeya idinla eego.' }
      ],
      faqs: [
        { question: 'Duulimaadyada Australia ma ku jiraan SIGNATURE ama ELITE?', answer: 'Maya. Duulimaadyada caalamiga ahi kuma jiraan ilaa si cad loogu xaqiijiyo barnaamijka kama dambaysta ah.' },
        { question: 'Qoys ka kala socda Sydney, Melbourne iyo Brisbane ma codsan karaa hal safar?', answer: 'Haa. Hal codsi dir oo qor magaalada qof kasta. Kooxdu waxay dib u eegaysaa habaynta ka hor xaqiijinta barnaamijka.' },
        { question: 'Ma khasab baa inaan tigidh iibsado ka hor inta aan kooxda la xiriirin?', answer: 'Maya. Taariikh la filayo ama muddo qiyaas ah ayaa ku filan in wada-hadalku bilowdo.' },
        { question: 'Bogga magaalada Australia ma ka dhigan yahay inaad xafiis ama bixitaan go’an halkaas ku leedihiin?', answer: 'Maya. Bogagga magaalooyinku waa hagayaal qorshayn oo keliya. Ma muujinayaan xafiis, marin diyaaradeed ama bixitaan jadwalaysan.' }
      ]
    }
  }
  ,
  {
    slug: 'ramadan-umrah-2027-for-somali-families',
    category: 'diaspora',
    en: {
      title: 'Ramadan Umrah 2027: Dates, Price and Planning for Somali Families',
      description: 'A practical guide to Ramadan Umrah 1448 AH for Somali families abroad: expected dates, the $3,950 package, flights and visa arrangements, and the request-based booking process.',
      intro: 'Planning Umrah during Ramadan 1448 AH takes early coordination, especially when relatives are travelling from different countries. This guide explains the expected departure dates, the ALHARAMAIN ELITE Ramadan package and what happens after you submit a journey request.',
      sections: [
        { title: 'The Ramadan 1448 AH planning dates', body: 'The current expected planning departures are 8 February 2027 (1 Ramadan), 17 February 2027 (10 Ramadan) and 27 February 2027 (20 Ramadan). The corresponding expected return dates are 20 February, 1 March and 11 March 2027. These dates are planning estimates based on the Umm al-Qura calendar, not final religious declarations. Ramadan and Eid dates must be checked against official announcements; no automatic moon-sighting adjustment is assumed.' },
        { title: 'What the Ramadan package costs', body: 'The RAMADAN UMRAH package is $3,950 USD per guest for 13 days / 12 nights. The estimate is calculated by multiplying the number of guests by $3,950. For example, two guests are $7,900 and four guests are $15,800. The price is displayed in USD.' },
        { title: 'What is included', body: 'The package includes international flight arrangements, Umrah visa arrangements, accommodation, transportation, the approved Umrah services and the Makkah, Madinah and Jeddah experiences. The Jeddah experience includes a visit to the Somali Market. Specific airline, flight schedule, hotel and visa issuance details are coordinated with the customer and are only treated as confirmed when verified by the team.' },
        { title: 'How the request-based booking process works', body: 'Choose one of the available departures, enter the number of guests and submit your contact details. Our team receives the request and follows up to discuss flight arrangements, visa requirements, accommodation, payment and remaining details. Sending the form does not confirm a booking, issue a ticket, confirm visa issuance or mark a payment as received.' },
        { title: 'Planning from the USA, UK, Canada and Europe', body: 'Somali families may be spread across cities and countries. Tell the team each traveller’s country and city of residence, preferred contact method and any flexibility around the expected departure. The request does not promise a flight from a particular airport; the actual routing is coordinated after the request.' },
        { title: 'Prepare your family before submitting', body: 'Agree on the likely guest count, select the departure that best fits your family, check that each traveller can provide the required passport and visa information when requested, and nominate a main contact person. Avoid paying for non-refundable travel arrangements before the team has confirmed the details with you.' }
      ],
      faqs: [
        { question: 'How much is the Ramadan Umrah 2027 package?', answer: '$3,950 USD per guest for 13 days / 12 nights. The estimated total is the guest count multiplied by $3,950.' },
        { question: 'Are flights and the Umrah visa included?', answer: 'Yes. International flight arrangements and Umrah visa arrangements are included in the package price. Actual flights and visa issuance are coordinated and verified with each customer.' },
        { question: 'Are the departure dates final?', answer: 'No. They are expected planning dates and remain subject to official Ramadan and Eid announcements.' },
        { question: 'Does submitting a request confirm my booking?', answer: 'No. The request starts the coordination process. The team must complete arrangements with you and separately confirm the booking.' },
        { question: 'Can I request a departure from my city?', answer: 'You can provide your city and country of residence. A specific departure airport or flight route is not promised until the flight arrangements have been checked.' }
      ]
    },
    so: {
      title: 'Cumrada Ramadaanka 2027: Taariikhaha, Qiimaha iyo Qorshaynta Qoysaska Soomaalida',
      description: 'Hage ku saabsan Cumrada Ramadaan 1448 AH ee qoysaska Soomaaliyeed ee dibadda: taariikhaha la filayo, qiimaha $3,950, diyaarinta duulimaadyada iyo fiisaha, iyo habka codsiga safarka.',
      intro: 'Qorshaynta Cumrada Ramadaanka 1448 AH waxay u baahan tahay isku-dubbarid hore, gaar ahaan marka qaraabadu ka kala safrayaan dalal kala duwan. Hagahani wuxuu sharxayaa taariikhaha la filayo, xirmada ALHARAMAIN ELITE iyo waxa dhacaya marka aad dirto codsiga safarka.',
      sections: [
        { title: 'Taariikhaha qorshaynta Ramadaan 1448 AH', body: 'Taariikhaha bixitaanka ee hadda la filayo waa 8 Febraayo 2027 (1 Ramadaan), 17 Febraayo 2027 (10 Ramadaan) iyo 27 Febraayo 2027 (20 Ramadaan). Taariikhaha soo noqoshada ee la filayo waa 20 Febraayo, 1 Maarso iyo 11 Maarso 2027. Kuwani waa taariikho qorshayn oo ku salaysan jadwalka Umm al-Qura, mana aha go’aan diini ah oo kama dambays ah. Bilowga Ramadaan iyo Ciidda waa in lagu hubiyaa ogeysiisyada rasmiga ah; si toos ah looma samaynayo wax-ka-beddel ku salaysan aragti dayax oo la qiyaasay.' },
        { title: 'Qiimaha xirmada Cumrada Ramadaanka', body: 'Xirmada RAMADAN UMRAH waa $3,950 USD qofkiiba, muddadeeduna waa 13 maalmood iyo 12 habeen. Wadarta waxaa lagu xisaabiyaa tirada martida oo lagu dhufto $3,950. Tusaale ahaan, laba qof waa $7,900, afar qofna waa $15,800. Qiimaha waxaa lagu muujinayaa doolarka Maraykanka.' },
        { title: 'Waxyaabaha ku jira xirmada', body: 'Xirmadu waxay ka kooban tahay diyaarinta duulimaadyada caalamiga ah, diyaarinta fiisaha Cumrada, hoyga, gaadiidka, adeegyada Cumrada ee la ansixiyay iyo waayo-aragnimada Makkah, Madiinah iyo Jeddah. Khibradda Jeddah waxaa ku jira booqashada Suuqa Soomaalida. Faahfaahinta shirkadda diyaaradda, jadwalka duulimaadka, hoteelka iyo bixinta fiisaha waxaa lala qorsheeyaa macmiilka, waxaana loo aqoonsanayaa kuwo la xaqiijiyay oo keliya marka kooxda hubiso.' },
        { title: 'Sida uu u shaqeeyo habka codsiga safarka', body: 'Dooro mid ka mid ah bixitaannada la heli karo, geli tirada martida, kadibna dir faahfaahinta xiriirkaaga. Kooxdayadu waxay helaysaa codsiga, wayna kula soo xiriiraysaa si ay ugala hadasho duulimaadyada, shuruudaha fiisaha, hoyga, lacag-bixinta iyo faahfaahinta kale. Dirista foomku ma xaqiijinayso booking, ma soo saarayso tigidh, mana xaqiijinayso bixinta fiisaha ama helitaanka lacag.' },
        { title: 'Qorshaynta safarka USA, UK, Canada iyo Yurub', body: 'Qoysaska Soomaaliyeed waxay ku kala noolaan karaan magaalooyin iyo dalal kala duwan. Kooxda u sheeg dalka iyo magaalada uu qof kasta deggan yahay, habka xiriirka aad doorbidayso iyo dabacsanaanta taariikhda safarka. Codsigu ma ballanqaadayo duulimaad ka baxaya garoon gaar ah; waddada duulimaadka waxaa la qorsheeyaa marka codsiga la helo.' },
        { title: 'Waxyaabaha qoyskaagu diyaarinayo ka hor codsiga', body: 'Ku heshiiya tirada martida ee la filayo, doorta bixitaanka qoyska ugu habboon, hubiya in qof kasta keeni karo baasaboorka iyo xogta fiisaha marka la codsado, una magacaaba hal qof oo xiriirka hormuud ka ah. Ka fogow bixinta kharash safar oo aan la soo celin karin ka hor inta kooxda aysan kula xaqiijin faahfaahinta.' }
      ],
      faqs: [
        { question: 'Waa imisa qiimaha Cumrada Ramadaanka 2027?', answer: '$3,950 USD qofkiiba, muddo 13 maalmood iyo 12 habeen ah. Wadarta qiyaasta ah waa tirada martida oo lagu dhufto $3,950.' },
        { question: 'Duulimaadyada iyo fiisaha Cumrada ma ku jiraan?', answer: 'Haa. Qiimaha xirmada waxaa ku jira diyaarinta duulimaadyada caalamiga ah iyo fiisaha Cumrada. Duulimaadyada dhabta ah iyo bixinta fiisaha waxaa lala qorsheeyaa macmiil kasta waana la hubiyaa.' },
        { question: 'Taariikhaha bixitaanku ma yihiin kuwo kama dambays ah?', answer: 'Maya. Waa taariikho qorshayn oo la filayo, waxayna ku xiran yihiin ogeysiisyada rasmiga ah ee Ramadaan iyo Ciidda.' },
        { question: 'Dirista codsigu ma xaqiijinaysaa booking-kayga?', answer: 'Maya. Codsigu wuxuu bilaabayaa isku-dubbaridka. Kooxdu waa inay kula dhammaystirtaa qabanqaabada kadibna si gooni ah u xaqiijisaa booking-ka.' },
        { question: 'Ma codsan karaa bixitaan ka imanaya magaaladayda?', answer: 'Waxaad sheegi kartaa magaalada iyo dalka aad degan tahay. Garoon ama waddo duulimaad gaar ah lama ballanqaadayo ilaa la hubiyo qabanqaabada duulimaadka.' }
      ]
    }
  }
];

export const getGuide = (slug: string) => GUIDES.find((guide) => guide.slug === slug);
