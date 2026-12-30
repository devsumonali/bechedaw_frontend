import type { Metadata } from 'next';
import { WishlistPage } from '@/(dashboard)/dashboard/shared/AccountPages';

export const metadata: Metadata = { title: 'Wishlist' };

export default function Page() {
    return <WishlistPage />;
}
