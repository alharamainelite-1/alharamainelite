import type { Metadata } from 'next';
import Link from 'next/link';
import { getCurrentStaff } from '@/lib/supabase/auth';
import { AdminLogout } from '@/components/admin/AdminLogout';
import { AdminLanguageSelector } from '@/components/admin/AdminLanguageSelector';
import { getAdminLocale } from '@/lib/admin-locale';
import { adminText } from '@/lib/admin-text';
import { ADMIN_ACCESS, areaForAdminPath } from '@/lib/admin-access';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { robots: { index: false, follow: false } };

type NavItem = { en: string; ar: string; href: string; roles?: string[] };
type NavGroup = { key: string; en: string; ar: string; items: NavItem[] };

const nav: NavItem[] = [
  { en: 'Dashboard', ar: 'لوحة القيادة', href: '/admin' },
  { en: 'General Management Results', ar: 'نتائج الإدارة العامة والقرارات', href: '/admin/general-management', roles: ['SUPER_ADMIN'] },

  { en: 'Journey Requests', ar: 'طلبات الرحلات', href: '/admin/requests', roles: [...ADMIN_ACCESS.requests] },
  { en: 'Family & Friends', ar: 'العائلة والأصدقاء — عروض الأسعار', href: '/admin/family-friends', roles: ['SUPER_ADMIN', 'SALES', 'CUSTOMER_SERVICE'] },
  { en: 'Customers', ar: 'العملاء', href: '/admin/guests', roles: [...ADMIN_ACCESS.guests] },
  { en: 'Guest Care', ar: 'رعاية الضيوف', href: '/admin/guest-care', roles: [...ADMIN_ACCESS.guestSupport] },
  { en: 'Communications', ar: 'التواصل', href: '/admin/communications', roles: [...ADMIN_ACCESS.communications] },
  { en: 'Reviews', ar: 'التقييمات', href: '/admin/reviews', roles: [...ADMIN_ACCESS.reviews] },
  { en: 'Influencer Partners', ar: 'شركاء المؤثرين', href: '/admin/influencer-partners', roles: [...ADMIN_ACCESS.influencers] },

  { en: 'Journeys', ar: 'الرحلات', href: '/admin/journeys', roles: [...ADMIN_ACCESS.journeys] },
  { en: 'Bookings', ar: 'الحجوزات', href: '/admin/bookings', roles: [...ADMIN_ACCESS.bookings] },
  { en: 'Groups', ar: 'المجموعات', href: '/admin/groups', roles: [...ADMIN_ACCESS.groups] },
  { en: 'Journey Coordinator Workspace', ar: 'مساحة منسق الرحلات', href: '/admin/journey-workspace', roles: ['SUPER_ADMIN', 'JOURNEY_COORDINATOR', 'OPERATIONS_MANAGER', 'OPERATIONS_SUPERVISOR'] },
  { en: 'Departure Schedule', ar: 'جدول مواعيد الانطلاق', href: '/admin/departures', roles: [...ADMIN_ACCESS.departures] },
  { en: 'Ramadan Campaign 1448 AH', ar: 'حملة رمضان 1448هـ', href: '/admin/ramadan', roles: [...ADMIN_ACCESS.ramadan] },

  { en: 'Operations', ar: 'المهام التشغيلية', href: '/admin/operations', roles: [...ADMIN_ACCESS.operations] },
  { en: 'Operations Lead', ar: 'قيادة العمليات', href: '/admin/operations-lead', roles: ['SUPER_ADMIN', 'OPERATIONS_MANAGER'] },
  { en: 'Operations Supervision', ar: 'إشراف العمليات', href: '/admin/operations-supervision', roles: ['SUPER_ADMIN', 'OPERATIONS_SUPERVISOR', 'OPERATIONS_MANAGER'] },
  { en: 'Operational Booking Requests', ar: 'طلبات الحجوزات التشغيلية', href: '/admin/operations-booking-requests', roles: [...ADMIN_ACCESS.operationsBookingRequests] },
  { en: 'Staff Tasks & Handover', ar: 'مهام الموظفين والتسليم', href: '/admin/staff-tasks', roles: [...ADMIN_ACCESS.staffTasks] },
  { en: 'Visa & Insurance', ar: 'التأشيرات والتأمين', href: '/admin/visa-insurance', roles: ['SUPER_ADMIN', 'OPERATIONS_MANAGER', 'OPERATIONS', 'SALES'] },
  { en: 'Hosts', ar: 'المضيفون', href: '/admin/hosts', roles: [...ADMIN_ACCESS.hosts] },
  { en: 'Hotels', ar: 'الفنادق', href: '/admin/hotels', roles: [...ADMIN_ACCESS.hotels] },
  { en: 'Transportation', ar: 'النقل والمركبات', href: '/admin/transportation', roles: [...ADMIN_ACCESS.transportation] },
  { en: 'Train Bookings', ar: 'حجوزات القطارات', href: '/admin/train', roles: [...ADMIN_ACCESS.train] },
  { en: 'My Host Tasks', ar: 'مهامي كمضيف', href: '/admin/host-tasks', roles: [...ADMIN_ACCESS.hostTasks] },

  { en: 'Finance Center', ar: 'المركز المالي', href: '/admin/finance', roles: [...ADMIN_ACCESS.finance] },
  { en: 'Payments', ar: 'المدفوعات', href: '/admin/payments', roles: [...ADMIN_ACCESS.payments] },
  { en: 'Expenses', ar: 'المصروفات', href: '/admin/expenses', roles: [...ADMIN_ACCESS.expenses] },
  { en: 'Custody', ar: 'العهد', href: '/admin/custody', roles: [...ADMIN_ACCESS.custody] },
  { en: 'Reports', ar: 'التقارير', href: '/admin/reports', roles: [...ADMIN_ACCESS.reports] },

  { en: 'Team & Permissions', ar: 'الفريق والصلاحيات', href: '/admin/team', roles: [...ADMIN_ACCESS.team] },
  { en: 'Staff Monitoring', ar: 'متابعة أداء الموظفين', href: '/admin/staff-monitoring', roles: [...ADMIN_ACCESS.staffMonitoring] },
  { en: 'Audit Logs', ar: 'سجل التدقيق والنشاط', href: '/admin/audit-logs', roles: [...ADMIN_ACCESS.audit] },
  { en: 'Settings', ar: 'الإعدادات', href: '/admin/settings', roles: [...ADMIN_ACCESS.settings] },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const staff = await getCurrentStaff();
  const locale = await getAdminLocale();
  const t = adminText[locale];

  if (!staff) {
    return (
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale} className="admin-shell min-h-screen min-w-0 overflow-x-hidden bg-[#f3f0e7]">
        <div className="border-b border-forest/10 bg-forest text-white">
          <div className="container flex min-h-16 items-center justify-between">
            <Link href="/admin/login" className="font-semibold tracking-wide">ALHARAMAIN ELITE <span className="text-gold">/ ADMIN</span></Link>
            <AdminLanguageSelector />
          </div>
        </div>
        {children}
      </div>
    );
  }

  const role = staff.profile.role;
  const visibleNav = nav.filter(item =>
    (!item.roles || item.roles.includes(role)) &&
    (() => {
      const area = areaForAdminPath(item.href);
      return !area || staff.profile.permissions?.[area]?.view !== false;
    })()
  );

  const roleNav: Record<string, string[]> = {
    SALES: ['/admin/ramadan', '/admin/requests', '/admin/family-friends', '/admin/guests', '/admin/journeys', '/admin/communications', '/admin/staff-tasks', '/admin/visa-insurance'],
    BOOKINGS: ['/admin/bookings', '/admin/guests', '/admin/communications', '/admin/staff-tasks', '/admin/operations-booking-requests'],
    OPERATIONS_BOOKINGS: ['/admin/operations-booking-requests', '/admin/bookings', '/admin/transportation', '/admin/train'],
    FINANCE: ['/admin/ramadan', '/admin/finance', '/admin/custody', '/admin/bookings', '/admin/payments', '/admin/expenses', '/admin/reports'],
    OPERATIONS_MANAGER: ['/admin/ramadan', '/admin/guests', '/admin/journeys', '/admin/bookings', '/admin/visa-insurance', '/admin/departures', '/admin/operations', '/admin/groups', '/admin/hosts', '/admin/hotels', '/admin/train', '/admin/transportation', '/admin/operations-lead', '/admin/operations-supervision', '/admin/journey-workspace', '/admin/operations-booking-requests', '/admin/guest-care', '/admin/staff-tasks'],
    OPERATIONS_SUPERVISOR: ['/admin/ramadan', '/admin/departures', '/admin/operations', '/admin/groups', '/admin/hosts', '/admin/hotels', '/admin/train', '/admin/transportation', '/admin/operations-supervision', '/admin/journey-workspace', '/admin/operations-booking-requests', '/admin/guest-care', '/admin/staff-tasks'],
    JOURNEY_COORDINATOR: ['/admin/operations', '/admin/groups', '/admin/journey-workspace', '/admin/operations-booking-requests', '/admin/guest-care', '/admin/staff-tasks'],
    OPERATIONS: ['/admin/operations', '/admin/hosts', '/admin/hotels', '/admin/transportation', '/admin/train', '/admin/visa-insurance', '/admin/operations-booking-requests', '/admin/staff-tasks'],
    MARKETING: ['/admin/communications'],
    CUSTOMER_SERVICE: ['/admin/ramadan', '/admin/requests', '/admin/family-friends', '/admin/guests', '/admin/journeys', '/admin/bookings', '/admin/communications', '/admin/staff-tasks', '/admin/guest-care'],
    HOST: ['/admin/host-tasks'],
    SUPER_ADMIN: nav.map(item => item.href),
  };

  const allowed = [...(roleNav[role] || []), '/admin/staff-tasks'];
  const filteredNav = visibleNav.filter(item => item.href === '/admin' || allowed.includes(item.href));

  const sectionFor = (href: string): string => {
    if (['/admin', '/admin/general-management'].includes(href)) return 'dashboard';
    if (['/admin/requests', '/admin/family-friends', '/admin/guests', '/admin/guest-care', '/admin/communications', '/admin/reviews', '/admin/influencer-partners'].includes(href)) return 'customers';
    if (['/admin/journeys', '/admin/bookings', '/admin/groups', '/admin/journey-workspace', '/admin/departures', '/admin/ramadan'].includes(href)) return 'journeys';
    if (['/admin/operations', '/admin/operations-lead', '/admin/operations-supervision', '/admin/operations-booking-requests', '/admin/staff-tasks', '/admin/visa-insurance', '/admin/hosts', '/admin/hotels', '/admin/transportation', '/admin/train', '/admin/host-tasks'].includes(href)) return 'operations';
    if (['/admin/finance', '/admin/payments', '/admin/expenses', '/admin/custody', '/admin/reports'].includes(href)) return 'finance';
    if (['/admin/team', '/admin/staff-monitoring', '/admin/audit-logs', '/admin/settings'].includes(href)) return 'team';
    return 'dashboard';
  };

  const groupMeta: Record<string, { en: string; ar: string }> = {
    dashboard: { en: 'Dashboard', ar: 'لوحة القيادة' },
    customers: { en: 'Customers & Requests', ar: 'العملاء والطلبات' },
    journeys: { en: 'Journey Control', ar: 'إدارة الرحلات والحجوزات' },
    operations: { en: 'Operations & Resources', ar: 'العمليات والموارد' },
    finance: { en: 'Finance Center', ar: 'المركز المالي' },
    team: { en: 'Team & Governance', ar: 'الفريق والحوكمة' },
  };

  const navGroupKeys = ['dashboard', 'customers', 'journeys', 'operations', 'finance', 'team'] as const;
  const navGroups: NavGroup[] = navGroupKeys
    .map(key => ({ key, ...groupMeta[key], items: filteredNav.filter(item => sectionFor(item.href) === key) }))
    .filter(group => group.items.length > 0);

  const label = (item: NavItem) => locale === 'ar' ? item.ar : item.en;
  const roleLabel = (r: string) => locale === 'ar'
    ? ({ SUPER_ADMIN: 'المدير العام', OPERATIONS_MANAGER: 'مدير العمليات', OPERATIONS_SUPERVISOR: 'مشرف العمليات', JOURNEY_COORDINATOR: 'منسق الرحلات', OPERATIONS: 'موظف العمليات', OPERATIONS_BOOKINGS: 'مسؤول الحجوزات التشغيلية', SALES: 'المبيعات', BOOKINGS: 'الحجوزات', MARKETING: 'التسويق', CUSTOMER_SERVICE: 'خدمة العملاء', FINANCE: 'المالية', HOST: 'المضيف' } as Record<string, string>)[r] || r
    : r.replaceAll('_', ' ');

  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale} className="admin-shell min-h-screen min-w-0 max-w-full overflow-x-hidden bg-[#f3f0e7]">
      <div className="border-b border-forest/10 bg-forest text-white">
        <div className="container flex min-h-16 flex-wrap items-center justify-between gap-3 py-2 sm:flex-nowrap sm:py-0">
          <Link href="/admin" className="font-semibold tracking-wide">ALHARAMAIN ELITE <span className="text-gold">/ ADMIN</span></Link>
          <div className="flex items-center gap-3">
            <AdminLanguageSelector />
            <div className={locale === 'ar' ? 'text-left' : 'text-right'}>
              <div className="break-words">{staff.profile.full_name || staff.user.email}</div>
              <div className="mt-1 text-white/55">{roleLabel(role)}</div>
            </div>
            <AdminLogout locale={locale} />
          </div>
        </div>
      </div>
      <div className="container grid min-w-0 gap-4 py-4 sm:gap-5 sm:py-5 lg:grid-cols-[230px_minmax(0,1fr)] xl:gap-7 xl:py-7">
        <aside className="card h-fit min-w-0 p-2">
          <div className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest/40">{t.workspace}</div>
          <nav className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {navGroups.map(group => (
              <section key={group.key} className="min-w-0">
                <h2 className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest/45">{locale === 'ar' ? group.ar : group.en}</h2>
                <div className="grid gap-1">
                  {group.items.map(item => (
                    <Link key={item.href} href={item.href} className="min-w-0 rounded-xl px-3 py-2 text-sm text-forest transition hover:bg-[#f2eee3] hover:text-gold">
                      {label(item)}
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
