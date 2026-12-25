import { Checkout } from '@/screens/listings/Checkout';

export default async function CheckoutPage({ params }: PageProps<'/checkout/[listingId]'>) {
    const { listingId } = await params;
    return <Checkout listingId={listingId} />;
}
