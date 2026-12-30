import type { Metadata } from 'next';
import { AdminApplicationDetails } from '@/(dashboard)/dashboard/admin/ApplicationDetails';

export const metadata: Metadata = { title: 'Seller Application' };

export default async function Page({ params }: PageProps<'/dashboard/admin/sellers/[id]'>) {
    const { id } = await params;
    return <AdminApplicationDetails key={id} id={id} />;
}
