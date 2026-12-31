import type { Metadata } from 'next';
import { PurchasesPage } from '@/(dashboard)/dashboard/shared/Orders';

export const metadata: Metadata = { title: 'My Orders' };

export default function Page() {
    return <PurchasesPage title="My Orders" basePath="/dashboard/user/orders" />;
}
