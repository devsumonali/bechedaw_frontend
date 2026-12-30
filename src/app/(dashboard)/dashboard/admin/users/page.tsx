import type { Metadata } from 'next';
import { AdminUsers } from '@/(dashboard)/dashboard/admin/Users';

export const metadata: Metadata = { title: 'Manage Users' };

export default function Page() {
    return <AdminUsers />;
}
