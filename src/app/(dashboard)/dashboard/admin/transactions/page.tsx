import type { Metadata } from 'next';
import { AdminTransactions } from '@/(dashboard)/dashboard/admin/Transactions';

export const metadata: Metadata = { title: 'Manage Transactions' };

export default function Page() {
    return <AdminTransactions />;
}
