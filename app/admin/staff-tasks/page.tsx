import {redirect} from 'next/navigation';
import {getCurrentStaff} from '@/lib/supabase/auth';
import {roleCanAccess} from '@/lib/admin-access';
import StaffTasksManager from '@/components/admin/StaffTasksManager';
export default async function StaffTasksPage(){
 const staff=await getCurrentStaff();
 if(!staff)redirect('/admin/login');
 if(!roleCanAccess(staff.profile.role,'staffTasks',staff.profile.permissions))redirect('/admin');
 return <section className="pb-12"><StaffTasksManager/></section>;
}
