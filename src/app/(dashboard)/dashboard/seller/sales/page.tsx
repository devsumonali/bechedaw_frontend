import type { Metadata } from 'next';
import { SellerSales } from '@/(dashboard)/dashboard/seller/Sales';

export const metadata: Metadata = { title: 'My Sales' };

export default function Page() {
    return <SellerSales />;
}
