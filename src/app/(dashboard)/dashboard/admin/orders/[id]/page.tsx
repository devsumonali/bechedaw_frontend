import type { Metadata } from 'next';
import { AdminOrderDetails } from '@/(dashboard)/dashboard/admin/OrderDetails';

export const metadata: Metadata = { title: 'Order Details' };

export default async function Page({ params }: PageProps<'/dashboard/admin/orders/[id]'>) {
    const { id } = await params;
    return <AdminOrderDetails key={id} id={id} />;
}
