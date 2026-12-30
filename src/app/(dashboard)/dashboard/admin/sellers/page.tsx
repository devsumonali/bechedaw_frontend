import type { Metadata } from 'next';
import { AdminSellers } from '@/(dashboard)/dashboard/admin/Sellers';

export const metadata: Metadata = { title: 'Manage Sellers' };

export default function Page() {
    return <AdminSellers />;
}
