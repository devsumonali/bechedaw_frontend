import Link from 'next/link';
import { ListingCard } from '@/components/listings/ListingCard';
import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState, ErrorState, ListingGridSkeleton } from '@/components/ui/feedback';
import type { ListingCardData } from '@/lib/types';

export function FeaturedListings({
    listings,
    error,
    onRetry,
}: {
    listings?: ListingCardData[];
    error?: string;
    onRetry: () => void;
}) {
    return (
        <section id="featured" className="scroll-mt-20 bg-main-background py-2xl lg:py-section">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl flex flex-col justify-between gap-md sm:flex-row sm:items-end">
                    <div>
                        <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                            Handpicked Finds for You
                        </h2>
                        <p className="mt-xs text-body-lg text-body-muted">
                            Featured items and the newest listings from reviewed sellers.
                        </p>
                    </div>
                    <Link
                        href="/explore"
                        className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
                    >
                        View all listings
                        <Icon name="arrow" className="size-4" />
                    </Link>
                </div>
                {error ? (
                    <ErrorState message={error} onRetry={onRetry} />
                ) : !listings ? (
                    <ListingGridSkeleton />
                ) : listings.length ? (
                    <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
                        {listings.map((listing, index) => (
                            <Reveal key={listing._id} delay={(index % 4) * 0.05}>
                                <ListingCard listing={listing} />
                            </Reveal>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        icon="tag"
                        title="No items are on sale yet"
                        action={<ButtonLink href="/sell">Sell the First Item</ButtonLink>}
                    >
                        New listings appear here as soon as they are approved.
                    </EmptyState>
                )}
            </div>
        </section>
    );
}
