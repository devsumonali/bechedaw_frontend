import type { Metadata } from 'next';
import { AdminListingDetails } from '@/(dashboard)/dashboard/admin/ListingDetails';

export const metadata: Metadata = { title: 'Listing Details' };

export default async function Page({ params }: PageProps<'/dashboard/admin/listings/[id]'>) {
    const { id } = await params;
    return <AdminListingDetails key={id} id={id} />;
}
