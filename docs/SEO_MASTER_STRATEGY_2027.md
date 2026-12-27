# ALHARAMAIN ELITE — SEO Master Strategy 2027

**Status:** Working strategy / evidence register  
**Prepared:** 28 December 2026 (Asia/Riyadh)  
**Repository:** alharamainelite-1/alharamainelite  
**Production domain:** https://www.alharamainelite.com  
**SEO languages:** English (80%) and Somali (20%). Arabic remains a supported interface language, not an SEO campaign language.

## 1. Executive decisions

1. Prioritize the existing Ramadan page at /ramadan-umrah and its Somali counterpart at /so/ramadan-umrah. Do not create duplicate Ramadan country pages before Search Console, GA4, and lead data are available.
2. Publish the management-approved January 2027 Special at USD $2,450 per guest, 10 days / 9 nights, with ELITE-level accommodation and private Hyundai Staria group transport. Do not publish unapproved departure dates or claim availability.
3. Keep the English homepage as the default entry point. Keep Arabic UI routes functional but exclude them from the SEO sitemap and mark their metadata noindex,follow; do not remove the Arabic interface.
4. Do not create more city pages. The repository already contains 35 city routes generated from one shared template. Leave the existing routes unchanged for now; do not noindex, consolidate, or remove them until the correct Search Console and commercial data can show whether any already perform. Validate demand, usefulness, and conversion value before expanding or investing further.
5. Do not use demographic population figures as a proxy for keyword demand. All keyword search volumes and difficulty values remain Not Verified until Google Ads Keyword Planner, Search Console, or another reputable keyword dataset is connected.
6. Keep the Ramadan booking process explicit: a request is not a confirmed booking; management reviews the request and coordinates flights, visa eligibility/approval, accommodation, payment, and final confirmation.

## 2. Existing project audit

### Architecture and deployment

- Next.js application, TypeScript, Supabase database, Vercel hosting.
- Existing GitHub repository: https://github.com/alharamainelite-1/alharamainelite.
- Production Vercel deployment was returned as READY, target production, with aliases for www.alharamainelite.com and alharamainelite.com.
- Vercel reports the apex domain redirects to www.alharamainelite.com using HTTP 308. Both domain records are verified.
- Production deployment commit observed: 27b750964db611bb7fc341b8f261042c70d1569f.
- GitHub combined commit status returned Vercel success. This is not a substitute for a fresh PR build or browser QA.

### Existing SEO routes

Existing relevant routes include:
- /, /packages, /packages/elite, /january-umrah-2027
- /packages/signature remains a legacy route redirected to /packages and excluded from public sitemap discovery; its underlying package record is preserved but inactive.
- /ramadan-umrah
- /umrah-from-usa, /umrah-from-uk, /umrah-from-canada, /umrah-from-australia, /umrah-from-europe
- /umrah-from-city and 35 city detail routes
- /guides and diaspora guide articles

The /january-umrah-2027 route is created in the January campaign branch with English, Somali and Arabic UI copy; only English and Somali are indexable. Arabic remains noindex.

### Existing technical findings

| Finding | Status | Action |
|---|---|---|
| English and Somali localization exists | Verified | Preserve |
| Arabic UI exists | Verified | Preserve UI; no Arabic SEO campaign |
| Sitemap included Arabic core routes | Verified in source | Updated in this branch to list English and Somali only |
| Hreflang helper included Arabic | Verified in source | Updated in this branch to expose English and Somali alternates only |
| Arabic routes inherited indexable metadata | Verified in source | Updated common metadata and city metadata to noindex Arabic UI routes |
| Ramadan title did not explicitly name Somali audience | Verified in source | Updated English and Somali Ramadan title/description |
| Ramadan form had legacy event names | Verified in source | Added required campaign event names while retaining legacy event names |
| Language switcher did not emit language_selected | Verified in source | Added event |
| General request form sent city/country fields to GA4 | Verified in source | Removed those fields from analytics payloads |
| Homepage and public standard-departure API could include OPEN placeholder rows with request_enabled=false and no package_id | Verified in source + read-only DB check | Updated both queries to expose only request-enabled rows linked to a package |
| GA4 property ownership / live data | Not verified | Correct GA4 connection required |
| Search Console performance for this domain | Not verified | Correct property connection required |
| Public production page rendering and Core Web Vitals | Pending | Run browser/PageSpeed and URL inspection after PR deployment |
| Indexing status in Google | Not verified | Verify through the correct Search Console property |
| Vercel runtime error on /api/departures | Partially verified | 3 occurrences in the last 7 days, PGRST303 'JWT issued at future' (last seen 23 Dec 2026); investigate token/server clock and re-test after deployment |

### Data-access blocker

- GSC Wizard connection was not available for ALHARAMAIN ELITE because the account reported an expired trial / no active subscription.
- The available Windsor.ai Search Console connector exposed only sc-domain:dukaanso.app, not ALHARAMAIN ELITE. No data from that unrelated property was used.
- No verified GA4 property connection for ALHARAMAIN ELITE was available.
- Consequently, impressions, clicks, CTR, positions, organic sessions, conversion rate, and real query demand are Not Verified.

## 3. Approved commercial facts

### Ramadan 1448 AH / 2027

- Price: USD 3,950 per guest.
- Duration: 13 days / 12 nights.
- International flights included.
- Umrah visa arrangements included, subject to eligibility and approval.
- Private vehicle transportation throughout the included itinerary.
- Local SIM or eSIM included.
- Jeddah experience includes a visit to the Somali Market.
- Group size: 6–9 guests.
- A customer may submit a request for 1–9 guests. Management manually combines compatible confirmed and paid bookings into groups.
- Multiple independent groups may depart on the same date. Nine guests in one group does not close a departure.
- Management manually creates/assigns groups. Do not automatically turn small bookings into private journeys or combine different packages/dates.
- A journey request is not confirmation, a ticket, or a visa approval.

Expected travel dates (not guarantees):
| Departure | Expected return |
|---|---|
| 1 Ramadan — 8 February 2027 | 20 February 2027 |
| 10 Ramadan — 17 February 2027 | 1 March 2027 |
| 20 Ramadan — 27 February 2027 | 11 March 2027 |

**Database check (read-only, 26 Dec 2026):** Supabase project vpeagpnsljoaaafrtbed contains three open Ramadan rows under seasonal_key = 'ramadan-1448', with the above departure and expected return dates and group_size = 9. No rows were returned for the literal key 'ramadan-umrah'; the actual stored key is 'ramadan-1448'. The public departures API mapping was verified in source: package=ramadan-umrah resolves the active ramadan-umrah package and filters seasonal_key = 'ramadan-1448' with request_enabled = true. A read-only query confirmed all three expected rows are OPEN and request_enabled = true, with no capacity_guests or max_groups cap. No booking/customer data was queried.

### Commercial wording requiring final management verification

The existing Ramadan page currently lists accommodation and a broad item labelled “Approved Umrah services”. The Ramadan package row in Supabase confirms the USD 3,950 price, 13 days / 12 nights, active status, seasonal status, and flight/visa flags, but the packages table has no accommodation/inclusions fields. These two page claims are therefore not independently verified by the package record or the approved facts in this brief. Keep them out of newly drafted content until management confirms the exact inclusion wording; review the existing page before release.

### January 2027 — approved January Special

- Price: **USD $2,450 per guest** (management approved 28 December 2026; replaces the prior $2,500 public offer price for this January campaign).
- Duration: **10 days / 9 nights**.
- International flights are not included.
- ELITE-level accommodation in Makkah and Madinah and daily breakfast.
- Private Hyundai Staria arranged for the group for the included transfers, Ziyarat, local movements and Jeddah experience. Do not mention Haramain Train as an inclusion in this offer.
- Makkah and Madinah Ziyarat; Jeddah experience including Somali Market shopping where scheduled; SIM with internet; journey coordination and support.
- Saudi tourist visa application arrangements subject to eligibility and official approval; travel health insurance subject to policy terms, limits and exclusions.
- SIGNATURE ($2,000) is temporarily hidden from public discovery; preserve the record for possible reactivation.
- No specific January departure dates have been approved. The form accepts an expected travel period; do not show inactive placeholders as bookable.
- A journey request is not a confirmed booking, flight ticket or visa approval.

The January campaign branch adds `/january-umrah-2027`, updates the public offer and request estimate to $2,450, replaces train messaging with the private group vehicle, and adds a Supabase migration to set SIGNATURE inactive and update ELITE price/currency/positioning. The migration must be applied through the normal release process; no production database mutation was made during branch preparation.

## 4. Keyword research register

**Measurement rule:** all volumes, trends, and keyword difficulty values below are Not Verified. Intent is a strategic classification based on wording and visible public search results, not measured volume. Public SERP review found travel providers explicitly positioning Somali-speaking or Somali-group Umrah journeys, which supports relevance of Somali-specific language but does not establish volume.

### English clusters

| Cluster | Candidate phrases | Intent | Recommended URL | Volume / KD |
|---|---|---|---|---|
| Core Somali Umrah | Umrah for Somalis; Umrah packages for Somali Muslims; Somali Umrah travel agency; Somali Umrah group; Umrah for Somali families; premium Umrah for Somalis | Commercial / transactional | /, /packages | Not Verified |
| Ramadan 2027 | Somali Ramadan Umrah 2027; Ramadan Umrah package for Somalis; Somali Ramadan Umrah group; Ramadan Umrah for Somali families; premium Ramadan Umrah for Somalis | Transactional | /ramadan-umrah | Not Verified |
| Ramadan from country | Ramadan Umrah from USA for Somalis; Ramadan Umrah from UK for Somalis; Ramadan Umrah from Canada for Somalis; Ramadan Umrah from Norway for Somalis; Ramadan Umrah from Australia for Somalis | Transactional / local planning | Existing country pages only after content and data review; otherwise section on Ramadan page | Not Verified |
| January 2027 | Somali January Umrah 2027; January Umrah package for Somalis; January Umrah for Somali families; winter Umrah for Somalis; Somali Umrah package $2,450 | Commercial / seasonal | /january-umrah-2027 | Not Verified; price and inclusions approved, dates pending |
| City modifiers | Somali Umrah from Minneapolis; Somali Umrah from St Paul; Somali Umrah from Columbus Ohio; Somali Umrah from Seattle; Somali Umrah from St Cloud; Somali Umrah from Columbia Heights; Somali Umrah from Rochester; Somali Umrah from London; Somali Umrah from Brent; Somali Umrah from Ealing; Somali Umrah from Enfield; Somali Umrah from Birmingham; Somali Umrah from Bristol; Somali Umrah from Manchester; Somali Umrah from Newham; Somali Umrah from Leicester; Somali Umrah from Toronto; Somali Umrah from Edmonton; Somali Umrah from Ottawa; Somali Umrah from Oslo; Somali Umrah from Melbourne | Local transactional | Existing city pages only after validation | Not Verified |

### Somali clusters — provisional wording requiring native review

| Cluster | Candidate phrases | Intent | Recommended URL | Validation |
|---|---|---|---|---|
| General | Cumrada Soomaalida; Safarka Cumrada Soomaalida; Kooxda Cumrada Soomaalida; Cumrada qoysaska Soomaaliyeed | Commercial / informational | /, /so/ramadan-umrah | Not Verified; native review pending |
| Package | Xirmada Cumrada Soomaalida; Xirmada Cumrada ee Soomaalida | Commercial | /so/ramadan-umrah | Not Verified; native review pending |
| January | Cumrada Janaayo 2027; Xirmada Cumrada Janaayo | Seasonal commercial | Internal draft only | Not Verified; management approval pending |
| Ramadan | Cumrada Ramadaanka 2027; Xirmada Cumrada Ramadaanka ee Soomaalida; Safarka Cumrada Ramadaanka | Seasonal transactional | /so/ramadan-umrah | Not Verified; native review pending |


### Keyword evidence register — per cluster

All metrics are deliberately left Not Verified. “Public SERP review” is qualitative evidence of wording and intent only; it is not a search-volume source.

| Cluster | Language | Target geography | Campaign | Search volume | Trend / seasonality | Difficulty / competition | Intent | Recommended landing page | Source and access date |
|---|---|---|---|---|---|---|---|---|---|
| Core Somali Umrah | English | USA, UK, Canada, Europe, Australia | Evergreen | Not Verified | Not Verified | Not Verified | Commercial / transactional | / and /packages | Public SERP wording review; 26 Dec 2026. GSC and Keyword Planner data unavailable. |
| Ramadan 2027 | English | Diaspora markets; country split not measured | Ramadan 2027 | Not Verified | Seasonal intent expected; measured trend Not Verified | Not Verified | Transactional | /ramadan-umrah | Public SERP wording review; 26 Dec 2026. GSC and Keyword Planner data unavailable. |
| Ramadan country modifiers | English | USA, UK, Canada, Norway, Australia | Ramadan 2027 | Not Verified | Not Verified | Not Verified | Transactional / local planning | Existing country pages only after validation; otherwise /ramadan-umrah | No market-specific query dataset; 26 Dec 2026. |
| January 2027 | English | USA, UK, Canada, Europe, Australia | January 2027 | Not Verified | Not Verified | Not Verified | Seasonal commercial | Internal draft: /january-umrah-2027 | No volume data; 26 Dec 2026. Management approval pending. |
| City modifiers | English | Minneapolis, St Paul, Columbus, Seattle, St Cloud, Columbia Heights, Rochester, London, Brent, Ealing, Enfield, Birmingham, Bristol, Manchester, Newham, Leicester, Toronto, Edmonton, Ottawa, Oslo, Melbourne | Evergreen / January / Ramadan only if supported | Not Verified | Not Verified | Not Verified | Local transactional | Existing city routes only after validation | No city-level GSC/GA4 data; 26 Dec 2026. |
| General Somali Umrah | Somali | Somali diaspora markets | Evergreen | Not Verified | Not Verified | Not Verified | Commercial / informational | / and /so/ramadan-umrah | Provisional phrase research; native editor and keyword-volume validation pending; 26 Dec 2026. |
| Somali package wording | Somali | Somali diaspora markets | Evergreen / Ramadan | Not Verified | Not Verified | Not Verified | Commercial | /so/ramadan-umrah | Provisional phrase research; native editor and keyword-volume validation pending; 26 Dec 2026. |
| Somali January wording | Somali | USA, UK, Canada, Europe, Australia | January 2027 | Not Verified | Not Verified | Not Verified | Seasonal commercial | Internal draft only | No volume data; native review and management approval pending; 26 Dec 2026. |
| Somali Ramadan wording | Somali | USA, UK, Canada, Europe, Australia | Ramadan 2027 | Not Verified | Not Verified | Not Verified | Seasonal transactional | /so/ramadan-umrah | Provisional phrase research; native editor and keyword-volume validation pending; 26 Dec 2026. |

Do not repeat “Somali” unnaturally in every paragraph. Use it in titles, headings, intros, FAQs, and local context only where it clarifies the intended audience.

### Keyword data collection template

For each term, capture: exact query; language; country/city; source; date accessed; data period; average monthly searches; trend/seasonality; competition or difficulty; intent; landing URL; and confidence. If the source does not provide a field, enter Not Verified rather than estimating.

## 5. Qualitative SERP and competitor observations

**Snapshot:** public search-result review on 26 Dec 2026. This is qualitative SERP evidence only; it is not keyword-volume, ranking, or demand measurement.

| Search theme | Observed public results | What it establishes | What it does not establish |
|---|---|---|---|
| Somali Umrah agency / packages | STS Somalia describes group and private Umrah, Somali-speaking support, and package services; AQAB Travel explicitly describes Hajj/Umrah services for Somali people | Somali-specific service positioning is already used in the market | Search volume or demand from diaspora cities |
| Umrah from Minneapolis | Ummah Travels markets Umrah to the Midwest, with Somali/English support; Yusra Tour and Travel lists a Minneapolis winter group and family-reunion journeys | Minneapolis has visible local competition and relevant community-oriented offerings | Exact query volume, conversions, or that the observed result ranks for the exact Somali-modified query |
| Ramadan 2027 Umrah | Hoggaan Travels has a Ramadan 2027 page focused on groups departing Mogadishu and separately addresses people living abroad | Seasonal Ramadan competition exists and Somali-language audience context is commercially relevant | Direct equivalence to ALHARAMAIN ELITE's diaspora-origin product, dates, or price |
| Somali-language phrase variants | Search results include Somali-language agency copy, but this pass did not establish reliable search-volume evidence for the exact proposed phrases such as "Cumrada Ramadaanka" | Somali-language content exists in the category | Natural query popularity, spelling preference, or measurable demand for any specific phrase |

**Strategic implication:** differentiate ALHARAMAIN ELITE around Somali diaspora origin markets (USA/UK/Canada/Europe/Australia), clear USD pricing, the 13-day/12-night Ramadan itinerary, Jeddah Somali Market experience, request sizes of 1–9 guests, management-created 6–9 guest groups, and a transparent non-confirmation request process. Do not position the product as a Mogadishu departure unless that is separately approved.

Observed pages (accessed 26 Dec 2026):
- STS Somalia: https://scoutsts.com/umrah
- AQAB Travel: https://aqabtravel.com/about-us-2/
- Ummah Travels: https://ummahtravels.org/services
- Yusra Tour and Travel: https://www.yusraumrahajj.com/umrah
- Hoggaan Travels Ramadan 2027: https://www.hoggaantravels.com/en/guides/ramadan-umrah-2027

## 6. Geographic evidence register

Population data is a market-sizing signal only. It is not search demand and not booking demand.

| Market / geography | Evidence | Definition and limitation | SEO decision |
|---|---|---|---|
| Hennepin County, Minnesota | 38,588 Somali alone or in combination in 2020 Census detailed race data | County geography, not Minneapolis city; 2020 Census | Strong demographic support for Minneapolis–St Paul market; query demand still unverified |
| Ramsey County / St Paul; Stearns County / St Cloud; Anoka County / Columbia Heights; Olmsted County / Rochester; King County / Seattle; Franklin County / Columbus | 2024 ACS 5-year detailed ancestry table B04006 includes a Somali ancestry category (B04006_082E); exact city/county estimates and margins of error were not extracted in this pass | Ancestry responses are not the same as Somali birthplace or self-identified ethnicity; county boundaries are not the same as city boundaries; capture estimates and margins of error before comparison | Demographic evidence partially verified; city-specific counts Not Verified; no city-page approval yet |
| England and Wales | 176,645 people identified as Somali in Census 2021 | ONS definition includes ethnic group, national identity, or both; not the same as Somalia-born | Strong national evidence |
| London | 62.4% of Somali-identified residents in England and Wales were in London; Brent represented 6.6% | ONS Census 2021 distribution | Prioritize London/Brent for local content testing |
| Brent, Ealing, Enfield and Newham | Borough-level Somali counts not extracted in this pass | London borough boundaries; extract exact ONS Census 2021 local-authority counts and definition before comparing | Candidate locations for research only; no borough page approval yet |
| Birmingham, Bristol, Manchester, Leicester | ONS identifies these as notable concentrations outside London | ONS report distribution; avoid treating the cited percentages as city population shares | Candidate locations for demand validation |
| City of Toronto | 19,810 Somali residents/origin cited in a City of Toronto report using 2021 Census context | Municipal boundary; check the report's exact definition before reusing as ancestry, ethnicity or birthplace | Candidate; do not substitute a Toronto CMA count |
| Edmonton CMA | Not verified in this pass | Statistics Canada table 98-10-0356-01 requires direct extraction for CMA and city boundaries | Candidate only; do not publish a number |
| Ottawa–Gatineau CMA | Not verified in this pass | CMA crosses municipal and provincial boundaries; Statistics Canada table 98-10-0356-01 requires direct extraction | Candidate only; do not publish a number |
| Norway | 27,769 Somalia-background immigrants and 16,975 Norwegian-born with immigrant parents in 2026 | National SSB categories; do not sum or compare with city-only counts without confirming definitions | Oslo is a candidate; get Oslo-specific current table before city page |
| Greater Melbourne | 4,229 Somalia-born residents in 2021; 9,931 Somali ancestry responses | ABS Greater Capital City Statistical Area; birthplace and ancestry are different measures | Demographic support for Melbourne; demand unverified |
| Sweden | 65,960 Somalia-born residents nationally in 2025 | SCB country-of-birth measure; not ancestry; city breakdown still required | Research only; Stockholm/Gothenburg candidate after city-level extraction |
| Netherlands | 41,072 people of Somali origin on 1 Jan 2022 (24,701 foreign-born; 16,371 born in Netherlands) | CBS origin definition; national total, not city distribution | Research only; Amsterdam/Rotterdam candidate after city-level extraction |
| Finland | 6,816 Somali foreign citizens on 31 Dec 2024 | Citizenship only; excludes Somali-origin Finnish citizens and is not an ancestry measure | Research only; no city page recommendation yet |
| Denmark | No sufficiently verified official city-level figure captured in this pass | Need Statistics Denmark origin/birthplace table extraction | Research only; no city page recommendation yet |

### Three separate evidence categories

| Evidence category | Current status | What is verified / missing |
|---|---|---|
| Demographic evidence | Partially verified | Official US, UK, Canada, Norway and Australia sources are recorded above. Several requested US city/county counts and some European city distributions still need direct extraction. |
| Search evidence | Not Verified | No correct ALHARAMAIN ELITE Search Console property or Keyword Planner export is available. No population figure is treated as keyword demand. |
| Commercial evidence | Not Verified | No correct GA4 connection or verified city-level inquiry, WhatsApp click, request submission, or paid booking export is available. Do not rank cities by assumed conversion potential. |

### Official / primary sources

1. US Census Bureau, 2020 Census DHC-A detailed Sub-Saharan African groups: https://www.census.gov/library/stories/2023/10/2020-census-dhc-a-black-population.html — accessed 26 Dec 2026; US county geography; detailed race alone or in combination; Hennepin County count.
2. US Census Bureau, 2024 ACS 5-year detailed ancestry table B04006: https://api.census.gov/data/2024/acs/acs5/groups/B04006.html — accessed 26 Dec 2026; variable B04006_082E is Somali ancestry estimate and B04006_082M is its margin of error; exact local counts not extracted in this pass.
3. US Census Bureau, 2024 ACS DP05 detailed race profiles: https://data.census.gov/table/ACSDP5Y2024.DP05 — accessed 26 Dec 2026; use the 5-year table and record estimate, margin of error, county/city geography, and table universe separately for Ramsey, Stearns, Anoka, Olmsted, King and Franklin Counties.
4. Office for National Statistics, Somali populations, England and Wales: https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/ethnicity/articles/somalipopulationsenglandandwales/census2021 — accessed 26 Dec 2026; Census 2021; ethnic group/national identity definition and local distribution.
5. City of Toronto, CreateTO report on Somali Centre: https://www.toronto.ca/legdocs/mmis/2024/ra/bgrd/backgroundfile-242932.pdf — accessed 26 Dec 2026; report dated 2 Feb 2024; cites 2021 Census and distinguishes Toronto city from broader Ontario context.
6. Statistics Canada Census 2021 table 98-10-0356-01: https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810035601 — use for direct extraction and validation of CMA origin counts before publishing.
7. Statistics Norway, immigrants and Norwegian-born to immigrant parents: https://www.ssb.no/en/innvandring-og-innvandrere/faktaside/innvandring — accessed 26 Dec 2026; 2026 national country-background figures.
8. Australian Bureau of Statistics, Greater Melbourne 2021 Country of Birth QuickStats: https://www.abs.gov.au/census/find-census-data/quickstats/2021/9224_2GMEL — accessed 26 Dec 2026; Greater Capital City Statistical Area; birthplace and ancestry are separate measures.
9. Statistics Sweden, Population by region, country of birth and sex, 2025: https://statistikdatabasen2.scb.se/en/table/TAB6646 — accessed 26 Dec 2026; national Somalia-born count; use regional filters for city analysis.
10. Statistics Netherlands, Sub-Saharan African origin population, 1 Jan 2022: https://www.cbs.nl/nl-nl/longread/rapportages/2023/inwoners-met-herkomst-sub-sahara-afrika/1-bevolking — accessed 26 Dec 2026; origin and birthplace split, national geography.
11. Statistics Finland, Gender Equality in Finland 2025, foreign citizens by citizenship at 31 Dec 2024: https://otos.stat.fi/server/api/core/bitstreams/50fc1448-3dc4-477a-ac73-03023df5e221/content — accessed 26 Dec 2026; citizenship measure only, not Somali ancestry.

## 7. Page-to-keyword map

| Priority | Existing / proposed URL | Primary target | Action |
|---|---|---|---|
| P0 | / | Umrah for Somali Muslims abroad | Keep as English default; reinforce diaspora positioning |
| P0 | /packages | Umrah packages for Somali Muslims | Preserve as package comparison hub |
| P0 | /ramadan-umrah | Somali Ramadan Umrah package 2027 | Optimize existing page; one primary Ramadan conversion page |
| P0 | /so/ramadan-umrah | Cumrada Ramadaanka ee Soomaalida 2027 | Native Somali review and conversion QA |
| P1 | /umrah-from-usa | Umrah from USA for Somali Muslims | Retain existing route; no duplicate Ramadan-USA page yet |
| P1 | /umrah-from-uk | Umrah from UK for Somali Muslims | Retain existing route; no duplicate Ramadan-UK page yet |
| P1 | /umrah-from-canada | Umrah from Canada for Somali Muslims | Retain existing route; no duplicate Ramadan-Canada page yet |
| P2 | /umrah-from-australia, /umrah-from-europe | Country/region planning for Somali Muslims | Review market evidence and page usefulness |
| Draft only | /january-umrah-2027 | Somali January Umrah 2027 | Do not publish commercial claims until approved |
| Hold expansion | /umrah-from-city/* (35 existing routes) | City-modified Somali Umrah queries | No new pages; validate Search Console demand and unique local value first |

Avoid separate Ramadan country pages unless query and conversion data show distinct demand and the content can provide genuine market-specific help (departure airports, realistic routing guidance, local document considerations, language support, and clear next steps).

## 8. Content calendar

Because this plan begins on 26 December 2026, the January campaign window is imminent. A new page is unlikely to earn meaningful organic visibility in time without existing authority and query demand. Do not promise quick ranking.

| Timing | Campaign | Content / asset | Funnel | CTA | Publication rule |
|---|---|---|---|---|---|
| 26–31 Dec 2026 | Ramadan | Improve Ramadan page title, description, internal links, FAQ and booking explanation | Transactional | Request Ramadan journey | Approved facts only |
| 26–31 Dec 2026 | January | Internal draft: January Umrah for Somali families; winter planning checklist | Awareness / consideration | Contact team only if a confirmed offer exists | Do not publish price/date/inclusions until approved |
| 1–7 Jan 2027 | Ramadan | How the Ramadan Umrah request and group process works | Consideration | Start request | Explain 1–9 request size and management-led group assignment |
| 1–10 Jan 2027 | Ramadan | Ramadan Umrah preparation checklist for Somali families abroad | Awareness | Explore package | No unsupported visa guarantees |
| 8–15 Jan 2027 | Ramadan | Flights, visa arrangements and what happens after your request | Consideration | Request / WhatsApp | Explain eligibility, approval and confirmation steps |
| 10–20 Jan 2027 | Ramadan | Jeddah experience: visiting the Somali Market | Awareness / consideration | Explore Ramadan itinerary | Use genuine itinerary facts and original images |
| 15–25 Jan 2027 | Ramadan | Ramadan Umrah from the UK, USA and Canada: planning questions | Consideration | Request journey | One useful page section, not three duplicate pages |
| 20–31 Jan 2027 | Ramadan | FAQ refresh based on real customer questions | Decision | Submit request | Use anonymized real questions only |
| After each departure / journey | Evergreen | Guest experience and review collection | Trust / decision | Read verified reviews | Publish only with consent and verification |

## 9. Editorial assets prepared

- `docs/JANUARY_UMRAH_2027_CONTENT_DRAFT.md`: internal-only January planning page draft; publication hold until management approves commercial details.
- `docs/RAMADAN_CONTENT_DRAFTS_2027.md`: three English Ramadan article drafts covering group organization, preparation for Somali families abroad, and the Jeddah Somali Market experience, plus one provisional Somali translation about group organization. All Somali copy remains pending native review. These are editorial drafts, not public routes.

## 10. Conversion and analytics implementation

### Required events

- January: january_page_view, january_journey_request_started, january_journey_request_submitted — pending because the public January page/form is not approved or implemented.
- Ramadan: ramadan_page_view, ramadan_package_view, ramadan_departure_date_selected, ramadan_journey_request_started, ramadan_journey_request_submitted.
- General: whatsapp_click, language_selected.

Existing code already emitted ramadan_package_view, general whatsapp_click events in the site header/footer, and legacy ramadan_whatsapp_click on the Ramadan CTA. This branch adds the exact requested Ramadan event names, retains legacy event names to avoid breaking historic reporting, adds general whatsapp_click to the Ramadan CTA, and adds language_selected.

The general journey request form previously included city and country fields in GA4 request_submitted and generate_lead payloads. This branch removes those fields. Never send name, email, phone, passport, notes, or other guest form fields to GA4. Event parameters should be limited to campaign, landing path, language, package, guest count, departure ID, travel mode, and aggregate total where appropriate.

### Verification still required

- Confirm the correct GA4 property and measurement ID belong to ALHARAMAIN ELITE.
- Use GA4 DebugView / Realtime after preview deployment to verify the exact event names and parameter payloads.
- Verify that no PII is emitted.
- Verify the ramadan-umrah public departures API maps to stored seasonal_key = 'ramadan-1448' rows. The database currently contains the three expected open dates under that stored key.
- Do not create test bookings or mutate production customer records.

## 11. Technical SEO changes in this branch

- Sitemap now emits English and Somali URLs for core routes and city routes; Arabic interface routes remain accessible but are no longer listed as SEO sitemap URLs.
- Separate `/sitemap-en.xml` and `/sitemap-so.xml` files are generated from the same route inventory and listed in `robots.txt`; the existing combined `/sitemap.xml` is retained for compatibility.
- Hreflang alternates now expose English, Somali, and x-default only.
- Arabic interface routes are set to noindex,follow at the root layout level and in the shared SEO metadata helper; the city route's custom metadata follows the same rule.
- Ramadan English and Somali metadata and H1 headings now explicitly identify the Somali audience.
- The shared Umrah Service offer catalog now includes the approved Ramadan 1448 offer at USD 3,950, 13 days / 12 nights, with visa eligibility/approval caveat; it does not assert booking confirmation or availability.
- Ramadan landing page and request form explain in English, Somali and Arabic that customers may request 1–9 guests; groups contain 6–9; management manually combines compatible confirmed and paid bookings for the same package and departure date; small requests are not automatically private journeys; a nine-guest group does not close the departure; multiple groups may travel until management manually closes the date.
- Language switcher emits language_selected.
- Ramadan form emits the exact campaign event names while preserving legacy events.
- General journey analytics no longer send city or country form fields.
- Homepage and standard public departures API now exclude OPEN placeholders that are not request-enabled or linked to an active package.

Do not change existing canonical URL structure or add redirects. Review any page-specific metadata override that bypasses the shared helper before merging.

### Runtime monitoring finding

Vercel runtime error aggregation for the previous 7 days showed three failures across three users on /api/departures: PGRST303, message 'JWT issued at future', last observed 23 Dec 2026. This is not a keyword or content issue and is not changed by the SEO PR. Re-test the public departures endpoint after the preview/production deployment and investigate server-token clock skew or Supabase auth timing if it recurs.

## 12. Keyword and market research next steps

1. Restore access to the exact Search Console property sc-domain:alharamainelite.com or verified URL-prefix property.
2. Connect the correct GA4 property for alharamainelite.com.
3. Export 16 months of GSC query/page/country data. Filter terms containing Somali/Somalis/Somali Muslims and Umrah/Ramadan/January.
4. Export GA4 organic landing pages and event counts; compare lead submissions and WhatsApp clicks by country, landing page, language, and campaign.
5. Use Google Ads Keyword Planner for location-specific English and Somali keyword estimates. Record exact geography, language, date, and network settings. Mark unavailable metrics Not Verified.
6. Review Google Trends as a relative index only, never as monthly search volume.
7. Have a Somali-language editor review candidate phrases, page titles, FAQs, and the Somali Ramadan page for natural spelling, grammar, and intent.
8. Extract official city-level demographic tables before adding population statements to pages.
9. Only after the above, decide whether to keep, consolidate, or noindex existing city pages. Do not add more city routes before the evidence review.

## 13. Outstanding blockers and acceptance criteria

| Blocker | Needed | Acceptance criteria |
|---|---|---|
| GSC access | Active access to ALHARAMAIN ELITE property | Exported query/page/country performance for the correct domain |
| GA4 access | Correct GA4 property connection | DebugView and reports show required events with no PII |
| Keyword volume | Keyword Planner or reputable dataset | Each metric has source, date, geography, language and period |
| Somali language review | Native Somali editor | Approved copy and keyword variants |
| City route decision | Search + commercial data | Documented keep/consolidate/noindex decision for each route group |
| January commercial offer | Management approval | Approved price, inclusions, travel dates, and availability before publication |
| Production QA | PR preview and production checks | Build, lint, typecheck, URL, canonical, hreflang, form and mobile tests pass |

## 14. Release checklist

- [ ] Pull request reviewed and merged only after checks pass.
- [ ] Vercel preview build succeeds.
- [ ] npm run lint, npm run typecheck, and npm run build pass.
- [ ] English default and Somali switch work.
- [ ] Arabic UI still renders and is noindex.
- [ ] Sitemap includes English and Somali only.
- [ ] Canonicals are self-referential and hreflang pairs are reciprocal for English/Somali.
- [ ] Ramadan dates, price, duration, inclusions, group rules and request disclaimer are accurate.
- [ ] Public Ramadan API returns the three intended open departure dates.
- [ ] Ramadan events appear in GA4 DebugView with no guest PII.
- [ ] General form still submits; no test customer records are created.
- [ ] Production deployment and URL Inspection are verified after release.

---

**Evidence policy:** This document deliberately does not invent search volumes, keyword difficulty, traffic, rankings, testimonials, bookings, or demographic estimates. All values not explicitly sourced above remain Not Verified.


## Live SERP and competitor snapshot — 28 December 2026

**Method and limitations:** Manual organic-result review for Somali Umrah, Somali diaspora Umrah and January 2027 Umrah queries. This is a qualitative SERP snapshot, not a keyword-volume, difficulty, traffic or ranking report. Those metrics remain Not Verified until the ALHARAMAIN ELITE Search Console property and a keyword research source are connected.

### Relevant competing pages observed

- **Hoggaan Travels — diaspora Umrah:** explicitly addresses Somalis living in the USA, Canada, UK and Europe. Its page separates three customer journeys: sending parents from Mogadishu, joining an existing group in Makkah with one's own visa and ticket, and travelling together as a family. This is a close intent competitor for diaspora searches. https://www.hoggaantravels.com/en/umrah/diaspora
- **Hoggaan Travels — current group offer:** the indexed homepage advertises a January 2027 group departure from Mogadishu, seven days, business-class airfare, visa, hotels and train transport at a different price point. This is not an apples-to-apples comparison with ALHARAMAIN ELITE's ten-day offer where international flights are excluded. https://www.hoggaantravels.com/en
- **Ummah Travels:** a Minnesota-based agency that describes service to Somali communities in the Midwest and wider USA, with family/group Umrah, visa assistance and Somali/English support. This supports location-specific intent around Minneapolis and nearby cities. https://ummahtravels.org/
- **Scout Travel Solution:** publishes November–January Umrah offers from Somalia, including flight, hotel, transport, Ziyarah and support. Its origin and duration differ from the ALHARAMAIN ELITE diaspora offer. https://scouttravel.so/umrah/normal

### Strategic implications

1. Make the diaspora audience explicit in titles, H1s, introductory copy and FAQs: **Somali Muslims living abroad**, **Somali families in the USA, UK, Canada, Europe and Australia**. Do not target an undifferentiated “Muslim community” audience.
2. Explain the travel-origin model clearly. The January offer is for Somali diaspora guests arranging their international flights independently; it is not a Mogadishu-origin flight-inclusive package. State that flights are excluded above the fold and in FAQs.
3. Build helpful content around the three real customer paths seen in the SERP: travelling as a family from abroad, joining the group in Saudi Arabia, and coordinating travel for relatives. Do not claim a join-in option or separate ground-only price until operations approves it.
4. Use city pages only where there is genuine local relevance and distinct useful content. Minneapolis is supported by a visible Somali-serving competitor; other city pages must be assessed with Search Console and demand data before expansion.
5. Differentiate through the confirmed ten-day / nine-night journey, fixed **USD $2,450 per guest** price, private Hyundai Staria for the group, Jeddah Somali-market experience where scheduled, and clear request-first confirmation process.
6. Never compare the $2,450 price directly with flight-inclusive offers as if they were equivalent. Compare duration, origin, flight inclusion, hotels, transport and visa scope transparently.
7. Continue to mark keyword volumes, difficulty, rankings and expected traffic as **Not Verified**. Do not manufacture estimates from visible SERP results.

