import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FullPageSpinner } from '@/components/ui/feedback';
import { CategoryPage } from '@/screens/listings/CategoryPage';

export const metadata: Metadata = { title: 'Category' };

export default async function CategoryRoute({ params }: PageProps<'/categories/[id]'>) {
    const { id } = await params;
    return (
        <Suspense fallback={<FullPageSpinner label="Opening the category" />}>
            <CategoryPage key={id} id={decodeURIComponent(id)} />
        </Suspense>
    );
}
