import type { Metadata } from 'next';
import { AdminCategories } from '@/(dashboard)/dashboard/admin/Categories';

export const metadata: Metadata = { title: 'Manage Categories' };

export default function Page() {
    return <AdminCategories />;
}
