import type { Metadata } from 'next';
import { AdminCategoryEditor } from '@/(dashboard)/dashboard/admin/CategoryEditor';

export const metadata: Metadata = { title: 'Edit Category' };

export default async function Page({ params }: PageProps<'/dashboard/admin/categories/[id]/edit'>) {
    const { id } = await params;
    return <AdminCategoryEditor key={id} id={id} />;
}
