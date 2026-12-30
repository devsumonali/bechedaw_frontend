'use client';

import { CategoryCard } from '@/components/home/marketplace-categories';
import { EmptyState, ErrorState, ListingGridSkeleton } from '@/components/ui/feedback';
import { PageIntro } from '@/components/ui/page-intro';
import { useApi } from '@/hooks/use-api';
import type { Category } from '@/lib/types';

export function CategoriesPage() {
    const { data, error, reload } = useApi<{ data: Category[] }>('/api/categories');
    return (
        <main className="min-h-screen bg-main-background pb-3xl">
            <PageIntro
                title="Marketplace Categories"
                description="Choose a category to see every item on sale in it."
            />
            <div className="mx-auto max-w-container-max px-lg py-xl lg:px-xl">
                {error ? (
                    <ErrorState message={error} onRetry={reload} />
                ) : !data ? (
                    <ListingGridSkeleton count={6} className="sm:grid-cols-2 lg:grid-cols-3" />
                ) : data.data.length ? (
                    <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
                        {data.data.map((category) => (
                            <CategoryCard key={category._id} category={category} />
                        ))}
                    </div>
                ) : (
                    <EmptyState icon="tag" title="Categories are being prepared">
                        Please check back soon.
                    </EmptyState>
                )}
            </div>
        </main>
    );
}
