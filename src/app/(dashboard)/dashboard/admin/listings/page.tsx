import type { Metadata } from 'next';
import { AdminListings } from '@/(dashboard)/dashboard/admin/Listings';

export const metadata: Metadata = { title: 'Manage Listings' };

export default function Page() {
    return <AdminListings />;
}
