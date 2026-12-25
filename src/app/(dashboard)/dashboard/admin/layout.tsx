import { AdminLayout } from '@/layouts/AdminLayout';

export default function AdminDashboardLayout({ children }: LayoutProps<'/dashboard/admin'>) {
    return <AdminLayout>{children}</AdminLayout>;
}
