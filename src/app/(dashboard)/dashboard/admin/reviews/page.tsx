import type { Metadata } from 'next';
import { AdminReviews } from '@/(dashboard)/dashboard/admin/Reviews';

export const metadata: Metadata = { title: 'Manage Reviews' };

export default function Page() {
    return <AdminReviews />;
}
