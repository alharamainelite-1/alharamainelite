import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentStaff } from '@/lib/supabase/auth';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { getAdminLocale } from '@/lib/admin-locale';

const CLOSED_TASK_STATUSES = ['COMPLETED', 'CLOSED', 'CANCELLED', 'VERIFIED'];

export default async function JourneyCoordinatorWorkspace() {
  const locale = await getAdminLocale();
  const isArabic = locale === 'ar';
  const copy = isArabic ? {
    title: 'مساحة منسق الرحلات', description: 'مركز متابعة للمجموعات المسندة، وعدد الضيوف، والمهام التنفيذية المرتبطة بكل رحلة. تبقى صلاحيات تغيير المجموعة أو اعتماد الحجز وفق أدوار الإدارة الحالية.',
    loadError: 'تعذر تحميل بعض بيانات الرحلات أو المهام. راجع صلاحيات قاعدة البيانات وسجل الأخطاء قبل اتخاذ إجراء تشغيلي.',
    assignedGroups: 'المجموعات المسندة', openTasks: 'المهام المفتوحة', completedTasks: 'المهام المكتملة',
    groupsTitle: 'المجموعات والرحلات', groupsDescription: 'متابعة الإشغال والمهام دون اعتبار سعة المجموعة حدًا لقبول طلبات العملاء.', manageGroups: 'إدارة المجموعات',
    groupFile: 'ملف المجموعة والرحلة', unspecifiedDate: 'موعد غير محدد', assignedGuests: 'الضيوف المسندون', totalTasks: 'إجمالي المهام', needsFollowUp: 'مهام تحتاج متابعة',
    task: 'المهمة', dateTime: 'التاريخ والوقت', status: 'الحالة', operationalTask: 'مهمة تشغيلية', unspecified: 'غير محددة',
    groupDetails: 'تفاصيل المجموعة وإسناد الحجوزات', operationsSchedule: 'المهام والجدول التشغيلي', supplierRequests: 'طلبات الموردين',
    noGroups: 'لا توجد مجموعات مسندة إلى حسابك بعد. اطلب من مدير العمليات إسناد مجموعة لك.',
    upcomingTitle: 'المهام القادمة', group: 'المجموعة', date: 'التاريخ', noUpcoming: 'لا توجد مهام قادمة مسجلة.',
  } : {
    title: 'Journey Coordinator Workspace', description: 'A focused workspace for assigned groups, guest counts and execution tasks linked to each journey. Group changes and booking approvals remain governed by existing admin roles.',
    loadError: 'Some journey or task data could not be loaded. Review database permissions and error logs before taking operational action.',
    assignedGroups: 'Assigned groups', openTasks: 'Open tasks', completedTasks: 'Completed tasks',
    groupsTitle: 'Groups & journeys', groupsDescription: 'Monitor occupancy and execution without treating group capacity as a limit on customer request intake.', manageGroups: 'Manage groups',
    groupFile: 'Group & journey file', unspecifiedDate: 'Date not specified', assignedGuests: 'Assigned guests', totalTasks: 'Total tasks', needsFollowUp: 'Tasks needing follow-up',
    task: 'Task', dateTime: 'Date & time', status: 'Status', operationalTask: 'Operations task', unspecified: 'Not specified',
    groupDetails: 'Group details & booking assignment', operationsSchedule: 'Operations tasks & schedule', supplierRequests: 'Supplier requests',
    noGroups: 'No groups are assigned to your account yet. Ask the Operations Manager to assign a group.',
    upcomingTitle: 'Upcoming tasks', group: 'Group', date: 'Date', noUpcoming: 'No upcoming tasks are recorded.',
  };
  const staff = await getCurrentStaff();
  if (!staff) redirect('/admin/login');

  const allowedRoles = ['SUPER_ADMIN', 'JOURNEY_COORDINATOR', 'OPERATIONS_MANAGER', 'OPERATIONS_SUPERVISOR'];
  if (!allowedRoles.includes(staff.profile.role)) redirect('/admin');

  const supabase = getSupabaseAdmin();
  const isCoordinator = staff.profile.role === 'JOURNEY_COORDINATOR';

  let groups: Array<{
    id: string;
    group_id: string | null;
    status: string | null;
    capacity: number | null;
    departure_period_start: string | null;
    departure_period_end: string | null;
    operations_coordinator_id: string | null;
  }> = [];
  let tasks: Array<{
    id: string;
    task_id: string | null;
    group_id: string | null;
    status: string | null;
    date: string | null;
    start_time: string | null;
    end_time: string | null;
    task_type: string | null;
    assigned_staff_id: string | null;
  }> = [];
  let memberRows: Array<{ group_id: string; guest_count: number | null }> = [];
  let loadError = false;

  let groupQuery = supabase
    .from('groups')
    .select('id,group_id,status,capacity,departure_period_start,departure_period_end,operations_coordinator_id')
    .order('departure_period_start', { ascending: true })
    .limit(200);
  if (isCoordinator) groupQuery = groupQuery.eq('operations_coordinator_id', staff.profile.id);

  const groupResult = await groupQuery;
  if (groupResult.error) {
    loadError = true;
  } else {
    groups = groupResult.data || [];
    const groupIds = groups.map((group) => group.id);

    // Keep the service-role query scoped to the coordinator's assigned groups.
    // The service client bypasses RLS, so filtering only after fetching is insufficient.
    if (!isCoordinator || groupIds.length > 0) {
      let taskQuery = supabase
        .from('operations_tasks')
        .select('id,task_id,group_id,status,date,start_time,end_time,task_type,assigned_staff_id')
        .order('date', { ascending: true })
        .order('start_time', { ascending: true })
        .limit(500);
      if (isCoordinator) taskQuery = taskQuery.in('group_id', groupIds);
      const taskResult = await taskQuery;
      if (taskResult.error) loadError = true;
      else tasks = taskResult.data || [];
    }

    if (groupIds.length) {
      const membersResult = await supabase
        .from('group_members')
        .select('group_id,guest_count')
        .in('group_id', groupIds)
        .limit(1000);
      if (membersResult.error) loadError = true;
      else memberRows = membersResult.data || [];
    }
  }

  const groupIds = new Set(groups.map((group) => group.id));
  const visibleTasks = isCoordinator ? tasks.filter((task) => !!task.group_id && groupIds.has(task.group_id)) : tasks;
  const openTasks = visibleTasks.filter((task) => !CLOSED_TASK_STATUSES.includes(task.status || ''));
  const completedTasks = visibleTasks.filter((task) => ['COMPLETED', 'VERIFIED', 'CLOSED'].includes(task.status || ''));
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Riyadh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  const upcomingTasks = openTasks.filter((task) => !!task.date && task.date >= today).slice(0, 8);

  const guestsForGroup = (groupId: string) =>
    memberRows.filter((member) => member.group_id === groupId).reduce((total, member) => total + Number(member.guest_count || 0), 0);
  const tasksForGroup = (groupId: string) => visibleTasks.filter((task) => task.group_id === groupId);
  const dateRange = (group: (typeof groups)[number]) => {
    if (group.departure_period_start && group.departure_period_end) {
      return group.departure_period_start + ' — ' + group.departure_period_end;
    }
    return group.departure_period_start || copy.unspecifiedDate;
  };

  return (
    <section className="pb-12">
      <div className="eyebrow">JOURNEY EXECUTION</div>
      <h1 className="serif mt-2 text-4xl text-forest">{copy.title}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-forest/60">
        مركز متابعة للمجموعات المسندة، وعدد الضيوف، والمهام التنفيذية المرتبطة بكل رحلة. تبقى صلاحيات تغيير المجموعة أو اعتماد الحجز وفق أدوار الإدارة الحالية.
      </p>

      {loadError && (
        <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          تعذر تحميل بعض بيانات الرحلات أو المهام. راجع صلاحيات قاعدة البيانات وسجل الأخطاء قبل اتخاذ إجراء تشغيلي.
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: copy.assignedGroups, value: groups.length },
          { label: copy.openTasks, value: openTasks.length },
          { label: copy.completedTasks, value: completedTasks.length },
        ].map((item) => (
          <div key={item.label} className="card p-5">
            <div className="text-sm text-forest/60">{item.label}</div>
            <div className="serif mt-2 text-4xl text-forest">{item.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="serif text-2xl text-forest">{copy.groupsTitle}</h2>
          <p className="mt-1 text-sm text-forest/55">{copy.groupsDescription}</p>
        </div>
        <Link className="btn btn-outline" href="/admin/groups">{copy.manageGroups}</Link>
      </div>

      <div className="mt-4 grid gap-4">
        {groups.map((group) => {
          const assignedGuests = guestsForGroup(group.id);
          const groupTasks = tasksForGroup(group.id);
          const openGroupTasks = groupTasks.filter((task) => !CLOSED_TASK_STATUSES.includes(task.status || ''));
          return (
            <article key={group.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="eyebrow">{group.group_id || group.id.slice(0, 8)}</div>
                  <h3 className="mt-1 text-xl font-semibold text-forest">{copy.groupFile}</h3>
                  <p className="mt-1 text-sm text-forest/60">{dateRange(group)}</p>
                </div>
                <span className="rounded-full bg-[#f7f3ea] px-3 py-1 text-xs">{group.status || 'غير محددة'}</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#f7f3ea] p-3">
                  <div className="text-xs text-forest/55">{copy.assignedGuests}</div>
                  <div className="mt-1 text-lg font-semibold text-forest">{assignedGuests} / {group.capacity ?? '—'}</div>
                </div>
                <div className="rounded-xl bg-[#f7f3ea] p-3">
                  <div className="text-xs text-forest/55">{copy.totalTasks}</div>
                  <div className="mt-1 text-lg font-semibold text-forest">{groupTasks.length}</div>
                </div>
                <div className="rounded-xl bg-[#f7f3ea] p-3">
                  <div className="text-xs text-forest/55">{copy.needsFollowUp}</div>
                  <div className="mt-1 text-lg font-semibold text-forest">{openGroupTasks.length}</div>
                </div>
              </div>
              {groupTasks.length > 0 && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead className="border-b border-forest/10 text-right text-xs text-forest/50">
                      <tr><th className="py-2">{copy.task}</th><th className="py-2">{copy.dateTime}</th><th className="py-2">{copy.status}</th></tr>
                    </thead>
                    <tbody>
                      {groupTasks.slice(0, 5).map((task) => (
                        <tr key={task.id} className="border-b border-forest/5 last:border-0">
                          <td className="py-3">{task.task_type || task.task_id || 'مهمة تشغيلية'}</td>
                          <td className="py-3">{task.date || '—'} {task.start_time || ''}{task.end_time ? ' – ' + task.end_time : ''}</td>
                          <td className="py-3">{task.status || 'غير محددة'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <Link className="btn btn-outline" href="/admin/groups">{copy.groupDetails}</Link>
                <Link className="btn btn-outline" href="/admin/operations">{copy.operationsSchedule}</Link>
                <Link className="btn btn-outline" href="/admin/operations-booking-requests">{copy.supplierRequests}</Link>
              </div>
            </article>
          );
        })}
        {groups.length === 0 && (
          <div className="card p-8 text-center text-sm text-forest/55">
            لا توجد مجموعات مسندة إلى حسابك بعد. اطلب من مدير العمليات إسناد مجموعة لك.
          </div>
        )}
      </div>

      <div className="mt-8">
        <h2 className="serif text-2xl text-forest">{copy.upcomingTitle}</h2>
        <div className="card mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead className="border-b border-forest/10 bg-[#faf8f2] text-right">
              <tr><th className="px-4 py-3">{copy.task}</th><th className="px-4 py-3">{copy.group}</th><th className="px-4 py-3">{copy.date}</th><th className="px-4 py-3">{copy.status}</th></tr>
            </thead>
            <tbody>
              {upcomingTasks.length === 0 ? (
                <tr><td colSpan={4} className="px-4 py-8 text-center text-forest/45">لا توجد مهام قادمة مسجلة.</td></tr>
              ) : upcomingTasks.map((task) => (
                <tr key={task.id} className="border-b border-forest/5 last:border-0">
                  <td className="px-4 py-3">{task.task_type || task.task_id || 'مهمة تشغيلية'}</td>
                  <td className="px-4 py-3">{groups.find((group) => group.id === task.group_id)?.group_id || '—'}</td>
                  <td className="px-4 py-3">{task.date || '—'} {task.start_time || ''}</td>
                  <td className="px-4 py-3">{task.status || 'غير محددة'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
