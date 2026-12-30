import type { Metadata } from 'next';
import { SellerListings } from '@/(dashboard)/dashboard/seller/Listings';

export const metadata: Metadata = { title: 'My Listings' };

export default function Page() {
    return <SellerListings />;
}
