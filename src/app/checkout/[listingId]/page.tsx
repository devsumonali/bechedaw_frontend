import type { Metadata } from 'next';
import { Checkout } from '@/screens/listings/Checkout';

export const metadata: Metadata = { title: 'Checkout' };

export default async function CheckoutPage({ params }: PageProps<'/checkout/[listingId]'>) {
    const { listingId } = await params;
    return <Checkout listingId={listingId} />;
}
