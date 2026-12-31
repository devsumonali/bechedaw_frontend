'use client';

import { ListingCard } from '@/components/listings/ListingCard';
import { Button } from '@/components/ui/button';
import { EmptyState, ErrorState, ListingGridSkeleton } from '@/components/ui/feedback';
import { Pagination } from '@/components/ui/pagination';
import type { ListingSearch } from '@/hooks/use-listing-search';
import { locationGroups } from '@/lib/locations';

/** The listing grid of a search, with its loading, empty, and error states. */
export function ListingResults({
    search,
    isList = false,
    columns,
}: {
    search: ListingSearch;
    isList?: boolean;
    columns: string;
}) {
    const { listings, loading } = search;
    const grid = isList ? 'grid-cols-1' : columns;
    return (
        <>
            {search.error ? (
                <ErrorState message={search.error} onRetry={search.reload} />
            ) : !listings ? (
                <ListingGridSkeleton className={grid} />
            ) : listings.length ? (
                <div
                    aria-busy={loading}
                    className={`grid gap-md transition-opacity ${grid} ${loading ? 'opacity-55' : ''}`}
                >
                    {listings.map((listing) => (
                        <ListingCard key={listing._id} listing={listing} isWide={isList} />
                    ))}
                </div>
            ) : (
                <EmptyState
                    title="No Matching Listings Found"
                    action={
                        search.activeFilters > 0 && (
                            <Button onClick={search.clear}>Clear All Filters</Button>
                        )
                    }
                >
                    Try a different word, a wider price range, or another area.
                </EmptyState>
            )}
            <Pagination
                info={search.info}
                onChange={(next) => search.update({ page: next > 1 ? String(next) : '' })}
            />
        </>
    );
}

/** Every place a listing can be in, for a filter. Keeps a place that came from the address bar. */
export function LocationOptions({ current }: { current: string }) {
    const isListed =
        !current ||
        current === 'Dhaka' ||
        locationGroups.some((group) => group.options.some(([place]) => place === current));
    return (
        <>
            <option value="">All Bangladesh</option>
            <option value="Dhaka">All of Dhaka</option>
            {!isListed && <option value={current}>{current}</option>}
            {locationGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                    {group.options.map(([place, label]) => (
                        <option key={place} value={place}>
                            {label}
                        </option>
                    ))}
                </optgroup>
            ))}
        </>
    );
}
