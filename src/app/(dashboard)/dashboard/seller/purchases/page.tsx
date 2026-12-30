import type { Metadata } from 'next';
import { OrdersPage } from '@/(dashboard)/dashboard/shared/Orders';

export const metadata: Metadata = { title: 'My Purchases' };

export default function Page() {
    return <OrdersPage title="My Purchases" basePath="/dashboard/seller/purchases" />;
}
