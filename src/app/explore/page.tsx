import type { Metadata } from 'next';
import { FullPageSpinner } from '@/components/ui/feedback';
import { Suspense } from 'react';
import { BrowseListings } from '@/screens/listings/BrowseListings';

export const metadata: Metadata = { title: 'Browse Listings' };

export default function ExplorePage() {
    return (
        <Suspense fallback={<FullPageSpinner label="Loading" />}>
            <BrowseListings />
        </Suspense>
    );
}
