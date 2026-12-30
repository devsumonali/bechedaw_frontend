import type { Metadata } from 'next';
import { AdminOrders } from '@/(dashboard)/dashboard/admin/Orders';

export const metadata: Metadata = { title: 'Manage Orders' };

export default async function Page({ searchParams }: PageProps<'/dashboard/admin/orders'>) {
    const { refund } = await searchParams;
    return <AdminOrders showRefunds={refund === 'requested'} />;
}
