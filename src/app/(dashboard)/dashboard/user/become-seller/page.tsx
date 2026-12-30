import type { Metadata } from 'next';
import { BecomeSellerPage } from '@/(dashboard)/dashboard/user/BecomeSeller';

export const metadata: Metadata = { title: 'Become a Seller' };

export default function Page() {
    return <BecomeSellerPage />;
}
