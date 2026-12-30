import type { Metadata } from 'next';
import { AdminCategoryEditor } from '@/(dashboard)/dashboard/admin/CategoryEditor';

export const metadata: Metadata = { title: 'Add Category' };

export default function Page() {
    return <AdminCategoryEditor />;
}
