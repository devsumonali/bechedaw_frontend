import type { Metadata } from 'next';
import { WishlistPage } from '@/(dashboard)/dashboard/shared/Wishlist';

export const metadata: Metadata = { title: 'Wishlist' };

export default function Page() {
    return <WishlistPage />;
}
