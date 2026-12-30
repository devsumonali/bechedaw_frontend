import { DashboardShell } from '@/(dashboard)/dashboard/shared/Shell';

export default function AdminLayout({ children }: LayoutProps<'/dashboard/admin'>) {
    return <DashboardShell role="admin">{children}</DashboardShell>;
}
