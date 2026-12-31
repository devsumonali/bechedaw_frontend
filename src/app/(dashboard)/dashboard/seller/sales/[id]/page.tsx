import type { Metadata } from 'next';
import { OrderDetails } from '@/(dashboard)/dashboard/shared/OrderDetails';

export const metadata: Metadata = { title: 'Sale Details' };

export default async function Page({ params }: PageProps<'/dashboard/seller/sales/[id]'>) {
    const { id } = await params;
    return <OrderDetails key={id} id={id} listTitle="My Sales" listPath="/dashboard/seller/sales" />;
}
