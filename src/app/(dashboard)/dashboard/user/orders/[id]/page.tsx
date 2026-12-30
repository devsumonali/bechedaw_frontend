import type { Metadata } from 'next';
import { OrderDetails } from '@/(dashboard)/dashboard/shared/OrderDetails';

export const metadata: Metadata = { title: 'Order Details' };

export default async function Page({ params }: PageProps<'/dashboard/user/orders/[id]'>) {
    const { id } = await params;
    return <OrderDetails key={id} id={id} listTitle="My Orders" listPath="/dashboard/user/orders" />;
}
