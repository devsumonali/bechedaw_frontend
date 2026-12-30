import { DashboardShell } from '@/(dashboard)/dashboard/shared/Shell';

export default function UserLayout({ children }: LayoutProps<'/dashboard/user'>) {
    return <DashboardShell role="user">{children}</DashboardShell>;
}
