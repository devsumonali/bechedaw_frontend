import { AdminShell } from "@/components/dashboard/admin/admin-shell";

export default function AdminLayout({ children }: LayoutProps<"/dashboard/admin">) { return <AdminShell>{children}</AdminShell>; }
