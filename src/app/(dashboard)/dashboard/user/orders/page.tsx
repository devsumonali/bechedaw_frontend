import type { Metadata } from 'next';
import { OrdersPage } from '@/(dashboard)/dashboard/shared/Orders';

export const metadata: Metadata = { title: 'My Orders' };

export default function Page() {
    return <OrdersPage title="My Orders" basePath="/dashboard/user/orders" />;
}
