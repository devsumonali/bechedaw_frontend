import type { Metadata } from 'next';
import { SellerOverview } from '@/(dashboard)/dashboard/seller/Overview';

export const metadata: Metadata = { title: 'Seller Dashboard' };

export default function Page() {
    return <SellerOverview />;
}
