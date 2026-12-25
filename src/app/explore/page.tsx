import { Suspense } from 'react';
import { BrowseListings } from '@/screens/listings/BrowseListings';

export default function ExplorePage() {
    return (
        <Suspense fallback={<main className="p-10">Loading marketplace…</main>}>
            <BrowseListings />
        </Suspense>
    );
}
