import type { Metadata } from 'next';
import { OrdersPage } from '@/(dashboard)/dashboard/shared/Orders';

export const metadata: Metadata = { title: 'Sales' };

export default function Page() {
    return <OrdersPage title="Sales" basePath="/dashboard/seller/sales" isSales />;
}
