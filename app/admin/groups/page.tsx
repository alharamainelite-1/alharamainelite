import {getSupabaseAdmin} from '@/lib/supabase/server';
import {GroupForm} from '@/components/admin/GroupForm';
import {GroupMemberForm} from '@/components/admin/GroupMemberForm';
import {getAdminLocale} from '@/lib/admin-locale';
import {adminText} from '@/lib/admin-text';
import {getCurrentStaff} from '@/lib/supabase/auth';
import Link from 'next/link';
import {GroupCoordinatorForm} from '@/components/admin/GroupCoordinatorForm';

function compatible(a:any,b:any){
  if(a.package_id!==b.package_id) return false;
  if((a.lead_source||'PUBLIC')!==(b.lead_source||'PUBLIC')) return false;
  if(a.departure_id||b.departure_id) return a.departure_id===b.departure_id;
  if(a.expected_travel_date&&b.expected_travel_date) return a.expected_travel_date===b.expected_travel_date;
  if(a.expected_period_start&&b.expected_period_start){
    const ae=a.expected_period_end||a.expected_period_start;
    const be=b.expected_period_end||b.expected_period_start;
    return a.expected_period_start<=be&&b.expected_period_start<=ae;
  }
  return false;
}

function suggest(bookings:any[],ramadanPackageIds:Set<string>){
  const results:any[]=[];
  const seen=new Set<string>();
  // Greedy bounded matching avoids exponential recursive search as request volume grows.
  for(const anchor of bookings){
    const ramadan=ramadanPackageIds.has(anchor.package_id);
    const min=ramadan?6:5;
    const max=ramadan?9:8;
    const chosen:any[]=[];
    let total=Number(anchor.guest_count||0);
    if(total>max) continue;
    const candidates=bookings.filter(x=>x.id!==anchor.id&&compatible(anchor,x)).sort((a,b)=>Number(b.guest_count||0)-Number(a.guest_count||0));
    for(const candidate of candidates){
      const next=Number(candidate.guest_count||0);
      if(next>0&&total+next<=max){chosen.push(candidate);total+=next;}
      if(total===max) break;
    }
    if(total>=min&&total<=max){
      const all=[anchor,...chosen];
      const key=all.map(x=>x.id).sort().join('|');
      if(!seen.has(key)){seen.add(key);results.push({anchor,members:chosen,total});}
    }
  }
  return results.sort((a,b)=>Number(b.total===9)-Number(a.total===9)||a.members.length-b.members.length);
}

export default async function GroupsPage({searchParams}:{searchParams:Promise<{pendingPage?:string}>}){
  const params=await searchParams;
  const pendingPage=Math.max(1,Number(params.pendingPage)||1);
  const pendingPageSize=25;
  const staff=await getCurrentStaff();
  if(!staff)return null;
  const locale=await getAdminLocale();
  const t=adminText[locale];
  const canManage=['SUPER_ADMIN','OPERATIONS_MANAGER','OPERATIONS_SUPERVISOR'].includes(staff.profile.role);
  const canAssignMembers=['SUPER_ADMIN','OPERATIONS_MANAGER'].includes(staff.profile.role);
  let groups:any[]=[];let packages:any[]=[];let bookings:any[]=[];let members:any[]=[];let hosts:any[]=[];let hotels:any[]=[];let coordinators:any[]=[];let bookingCount=0;let error='';
  try{
    const s=getSupabaseAdmin();
    const [g,p,b,m,h,ht]=await Promise.all([
      (()=>{let q=s.from('groups').select('id,group_id,package_id,departure_id,departure_period_start,departure_period_end,capacity,status,host_id,operations_coordinator_id,hotel_makkah_id,hotel_madinah_id,hotel_jeddah_id,departure:departures(departure_date,status)').order('created_at',{ascending:false}).limit(50);if(['OPERATIONS','JOURNEY_COORDINATOR'].includes(staff.profile.role))q=q.eq('operations_coordinator_id',staff.profile.id);return q;})(),
      s.from('packages').select('id,name,slug').eq('active',true).order('name'),
      s.from('bookings').select('id,booking_id,guest_count,status,payment_status,package_id,lead_source,departure_id,expected_travel_date,expected_period_start,expected_period_end,group_matching_status,journey_preference',{count:'exact'}).eq('status','CONFIRMED').eq('payment_status','RECEIVED').order('created_at',{ascending:false}).range((pendingPage-1)*pendingPageSize,pendingPage*pendingPageSize-1),
      s.from('group_members').select('id,group_id,booking_id,guest_count').limit(300),
      s.from('hosts').select('id,name').eq('status','AVAILABLE').order('name').limit(100),
      s.from('hotels').select('id,name,city').eq('availability_status','AVAILABLE').order('name').limit(100)
    ]);
    const {data:coordinatorRows,error:coordinatorError}=await s.from('profiles').select('id,full_name').eq('role','JOURNEY_COORDINATOR').order('full_name').limit(100);
    const dbError=g.error||p.error||b.error||m.error||h.error||ht.error||coordinatorError;
    if(dbError)throw dbError;
    groups=g.data||[];packages=p.data||[];members=m.data||[];hosts=h.data||[];hotels=ht.data||[];coordinators=coordinatorRows||[];bookingCount=b.count||0;
    const grouped=new Set(members.map((x:any)=>x.booking_id));
    bookings=(b.data||[]).filter((x:any)=>!grouped.has(x.id)&&x.journey_preference!=='PRIVATE'&&x.group_matching_status!=='PRIVATE_JOURNEY');
  }catch(e){error=e instanceof Error?e.message:'Unable to load groups.'}

  const pending=canManage?bookings.filter((x:any)=>x.group_matching_status!=='GROUPED'&&x.group_matching_status!=='PRIVATE_JOURNEY'):[];
  const pendingPageCount=Math.max(1,Math.ceil(Number(bookingCount||0)/pendingPageSize));
  const ramadanPackageIds=new Set(packages.filter((p:any)=>p.slug==='ramadan-umrah').map((p:any)=>p.id));
  const suggestions=suggest(pending,ramadanPackageIds);
  // Nine-guest non-Ramadan requests need a special arrangement and must not
  // appear in the shared-group assignment picker.
  const assignableBookings=bookings.filter((booking:any)=>Number(booking.guest_count)<= (ramadanPackageIds.has(booking.package_id)?9:8));
  const packageName=(id:string)=>packages.find((p:any)=>p.id===id)?.name||'—';
  const period=(x:any)=>x.expected_travel_date||x.expected_period_start||x.expected_period_end||'—';

  return <section className="pb-12">
    <div className="eyebrow">{locale==='ar'?'إدارة العمليات':'Operations manager'}</div>
    <h1 className="serif mt-2 text-4xl text-forest">{t.page.groups}</h1>
    <p className="mt-2 text-sm text-forest/55">{locale==='ar'?'تنشئ الإدارة كل مجموعة يدويًا وتُسند إليها الحجوزات المؤكدة والمدفوعة. المجموعات العادية من 5 إلى 8 ضيوف، ومجموعات رمضان من 6 إلى 9 ضيوف. ويمكن إنشاء مجموعات متعددة للموعد نفسه.':'Your team creates every group manually and assigns confirmed, fully paid bookings. Standard groups hold 5–8 guests; Ramadan groups hold 6–9 guests. Multiple groups can be created for the same departure.'}</p>

    {pending.length>0&&<div className="mt-6 rounded-2xl border border-gold/40 bg-[#fffaf0] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="eyebrow text-gold">التجميع الذكي</div>
          <h2 className="serif mt-2 text-3xl text-forest">طلبات تحتاج إلى ضم لمجموعة</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-forest/65">تظهر هنا الحجوزات المؤكدة والمدفوعة غير المسندة إلى مجموعة. تساعد الاقتراحات فريق الإدارة في اختيار الحجوزات المتوافقة، لكن إنشاء المجموعة وإسناد كل حجز إليها يتمان يدويًا بموافقة الإدارة. مجموعة رمضان تضم 6 إلى 9 ضيوف، ويمكن إنشاء عدة مجموعات في التاريخ نفسه.</p>
        </div>
        <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-forest">{pending.length} طلب</div>
      </div>
      <div className="mt-5 grid gap-4">
        {pending.map((b:any)=>{
          const s=suggestions.find((x:any)=>x.anchor.id===b.id);
          return <div key={b.id} className="rounded-2xl bg-white p-5 ring-1 ring-forest/10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <b className="text-forest">{b.booking_id}</b>
                  <span className="rounded-full bg-[#f7f3ea] px-3 py-1 text-xs font-semibold text-forest">{b.guest_count} ضيف</span>
                  <span className="rounded-full bg-[#f7f3ea] px-3 py-1 text-xs font-semibold text-forest">{packageName(b.package_id)}</span>
                  <span className="rounded-full bg-[#f7f3ea] px-3 py-1 text-xs font-semibold text-forest">{b.group_matching_status||'NEEDS_MATCHING'}</span>{Number(b.guest_count)>8&&!ramadanPackageIds.has(b.package_id)&&<span className="rounded-full bg-[#fff4d6] px-3 py-1 text-xs font-semibold text-forest">{locale==='ar'?'ترتيب خاص مطلوب':'Special arrangement required'}</span>}
                </div>
                <div className="mt-2 text-xs text-forest/50">{period(b)} · {b.lead_source==='WOMENS_UMRAH'?'عمرة النساء':'عمرة عامة'}</div>
              </div>
              <Link href={'/admin/journeys/'+b.id} className="btn btn-outline">فتح الرحلة</Link>
            </div>
            <div className="mt-4 rounded-xl bg-[#f7f3ea] p-4">
              {s?<><div className="text-xs font-semibold text-forest/45">اقتراح مطابقة</div><div className="mt-2 flex flex-wrap gap-2">{[s.anchor,...s.members].map((x:any)=><span key={x.id} className="rounded-full bg-white px-3 py-2 text-xs font-bold text-forest">{x.booking_id} · {x.guest_count}</span>)}<span className="px-2 py-2 text-xs font-bold text-gold">= {s.total} ضيوف</span></div></>:<div className="text-sm text-forest/60">{Number(b.guest_count)>8&&!ramadanPackageIds.has(b.package_id)?(locale==='ar'?'هذا الطلب يتجاوز سعة المجموعة المشتركة المعتادة لهذه الباقة. نسّق الترتيب المناسب يدويًا؛ لا ترفض الطلب بسبب السعة.':'This request exceeds the standard shared-group size for this package. Coordinate a suitable arrangement manually; do not reject it because of capacity.'):(locale==='ar'?'لا توجد مطابقة متوافقة حاليًا. سيبقى الطلب في قائمة المتابعة.':'No compatible match is available yet. The request remains in the follow-up queue.')}</div>}
            </div>
          </div>;
        })}
      </div>
      {pendingPageCount>1&&<nav aria-label="Pending booking pages" className="mt-5 flex items-center justify-between gap-3 text-sm">
        <Link aria-disabled={pendingPage<=1} className={pendingPage<=1?'pointer-events-none opacity-40 underline':'underline'} href={pendingPage>2?'/admin/groups?pendingPage='+String(pendingPage-1):'/admin/groups'}>السابق</Link>
        <span className="text-forest/60">صفحة {pendingPage} من {pendingPageCount}</span>
        <Link aria-disabled={pendingPage>=pendingPageCount} className={pendingPage>=pendingPageCount?'pointer-events-none opacity-40 underline':'underline'} href={'/admin/groups?pendingPage='+String(pendingPage+1)}>التالي</Link>
      </nav>}
    </div>}

    {canManage&&<GroupForm packages={packages} hosts={hosts} hotels={hotels}/>}{canAssignMembers&&<GroupMemberForm groups={groups.map((r:any)=>({id:r.id,group_id:r.group_id}))} bookings={assignableBookings.filter((x:any)=>x.status==='CONFIRMED'&&x.payment_status==='RECEIVED')}/>}
    {error&&<div className="mt-6 border border-red-200 bg-red-50 p-4">{error}</div>}

    <div className="card mt-6 overflow-x-auto"><table className="w-full min-w-[1100px] text-left text-sm"><thead><tr>{(locale==='ar'?['المجموعة','موعد الانطلاق','الباقة','الفترة','السعة','المنسق المسؤول','المضيف','الفنادق','الحالة']:['Group','Departure','Package','Period','Capacity','Coordinator','Host','Hotels','Status']).map(h=><th key={h} className="px-4 py-4">{h}</th>)}</tr></thead><tbody>
      {groups.length===0?<tr><td colSpan={9} className="p-12 text-center text-forest/45">{t.common.noGroups}</td></tr>:groups.map((r:any)=><tr key={r.id}><td className="px-4 py-4 font-semibold">{r.group_id||'—'}</td><td className="px-4 py-4">{r.departure?.departure_date||r.departure_period_start||'—'}</td><td className="px-4 py-4">{packageName(r.package_id)}</td><td className="px-4 py-4">{r.departure_period_start||r.departure_period_end?(r.departure_period_start||'—')+' → '+(r.departure_period_end||'—'):'—'}</td><td className="px-4 py-4">{r.capacity||0} <span className="text-forest/40">· {members.filter((m:any)=>m.group_id===r.id).reduce((n:number,m:any)=>n+Number(m.guest_count||0),0)} assigned</span></td><td className="px-4 py-4">{canManage?<GroupCoordinatorForm groupId={r.id} currentCoordinatorId={r.operations_coordinator_id||null} coordinators={coordinators}/>:coordinators.find((x:any)=>x.id===r.operations_coordinator_id)?.full_name||(locale==='ar'?'غير مسند':'Unassigned')}</td><td className="px-4 py-4">{r.host_id?(locale==='ar'?'مُسند':'Assigned'):(locale==='ar'?'غير مُسند':'Unassigned')}</td><td className="px-4 py-4">{[r.hotel_makkah_id,r.hotel_madinah_id,r.hotel_jeddah_id].filter(Boolean).length}/3</td><td className="px-4 py-4">{r.status||'—'}</td></tr>)}
    </tbody></table></div>
  </section>;
}