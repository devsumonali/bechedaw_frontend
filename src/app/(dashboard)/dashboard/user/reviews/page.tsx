import type { Metadata } from 'next';
import { ReviewsPage } from '@/(dashboard)/dashboard/shared/Reviews';

export const metadata: Metadata = { title: 'My Reviews' };

export default function Page() {
    return <ReviewsPage />;
}
