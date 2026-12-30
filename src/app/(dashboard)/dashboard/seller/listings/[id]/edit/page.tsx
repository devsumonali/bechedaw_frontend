import type { Metadata } from 'next';
import { ListingEditor } from '@/(dashboard)/dashboard/seller/ListingEditor';

export const metadata: Metadata = { title: 'Edit Listing' };

export default async function Page({ params }: PageProps<'/dashboard/seller/listings/[id]/edit'>) {
    const { id } = await params;
    return <ListingEditor key={id} id={id} />;
}
