import type { Metadata } from 'next';
import { ListingDetails } from '@/screens/listings/ListingDetails';

export const metadata: Metadata = { title: 'Listing Details' };

export default async function ListingPage({ params }: PageProps<'/listings/[id]'>) {
    const { id } = await params;
    return <ListingDetails key={id} id={id} />;
}
