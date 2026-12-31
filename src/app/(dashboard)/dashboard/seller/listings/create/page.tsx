import type { Metadata } from 'next';
import { ListingEditor } from '@/(dashboard)/dashboard/seller/ListingEditor';

export const metadata: Metadata = { title: 'Create New Listing' };

export default function Page() {
    return <ListingEditor />;
}
