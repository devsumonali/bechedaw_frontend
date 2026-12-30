import type { Metadata } from 'next';
import { ListingEditor } from '@/(dashboard)/dashboard/seller/ListingEditor';

export const metadata: Metadata = { title: 'Add a Listing' };

export default function Page() {
    return <ListingEditor />;
}
