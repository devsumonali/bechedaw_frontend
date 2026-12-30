import type { Metadata } from 'next';
import { PaymentsPage } from '@/(dashboard)/dashboard/shared/Orders';

export const metadata: Metadata = { title: 'Payments' };

export default function Page() {
    return <PaymentsPage isSeller />;
}
