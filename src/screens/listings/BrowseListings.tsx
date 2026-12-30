'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ListingCard } from '@/components/listings/ListingCard';
import { Icon } from '@/components/shared/icon';
import { Button } from '@/components/ui/button';
import { EmptyState, ErrorState, ListingGridSkeleton } from '@/components/ui/feedback';
import { PageIntro } from '@/components/ui/page-intro';
import { Pagination } from '@/components/ui/pagination';
import { useApi } from '@/hooks/use-api';
import { conditions, count } from '@/lib/format';
import type { Category, ListingCardData, Page } from '@/lib/types';

const PAGE_SIZE = 12;
const sorts = [
    ['newest', 'Newest listed'],
    ['featured', 'Featured first'],
    ['popular', 'Most viewed'],
    ['price-low', 'Price: low to high'],
    ['price-high', 'Price: high to low'],
];
const filterNames = ['q', 'category', 'condition', 'minPrice', 'maxPrice', 'location'] as const;

/** The address bar holds every filter, so a search can be shared, refreshed, and undone with Back. */
export function BrowseListings() {
    const router = useRouter();
    const params = useSearchParams();
    const [isList, setList] = useState(false);
    const [isFilterOpen, setFilterOpen] = useState(false);
    const value = (name: string) => params.get(name) ?? '';
    const sort = value('sort') || 'newest';
    const page = Math.max(1, Number(value('page')) || 1);
    const chosenConditions = value('condition').split(',').filter(Boolean);

    const query = new URLSearchParams({ sort, page: String(page), limit: String(PAGE_SIZE) });
    for (const name of filterNames) if (value(name)) query.set(name, value(name));
    const { data, error, loading, reload } = useApi<Page<ListingCardData>>(
        `/api/listings?${query}`,
    );
    const { data: categoryData } = useApi<{ data: Category[] }>('/api/categories');
    const categories = categoryData?.data ?? [];
    const activeCategory = categories.find(
        (item) =>
            item._id === value('category') ||
            item.name.toLowerCase() === value('category').toLowerCase(),
    );
    const listings = data?.data;
    const info = data?.pagination;
    const activeFilters = filterNames.filter((name) => value(name)).length;

    function update(changes: Record<string, string>) {
        const next = new URLSearchParams(params);
        next.delete('page');
        for (const [name, text] of Object.entries(changes))
            if (text) next.set(name, text);
            else next.delete(name);
        router.push(`/explore${next.size ? `?${next}` : ''}`, { scroll: 'page' in changes });
    }
    const readForm = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        return Object.fromEntries(
            [...new FormData(event.currentTarget)].map(([name, text]) => [name, String(text).trim()]),
        );
    };

    const grid = isList ? 'grid-cols-1' : 'sm:grid-cols-2 xl:grid-cols-3';
    return (
        <main className="min-h-screen bg-main-background pb-3xl">
            <PageIntro
                title={activeCategory ? activeCategory.name : 'Discover Your Next Great Find'}
                trail={activeCategory ? [['Browse Listings', '/explore']] : []}
                description={
                    activeCategory?.description ||
                    'Browse reviewed pre-owned listings across Bangladesh.'
                }
            >
                <form
                    key={value('q')}
                    role="search"
                    onSubmit={(event) => update(readForm(event))}
                    className="mt-lg flex max-w-3xl items-center gap-2 rounded-btn border border-border-subtle bg-white-surface p-1.5 pl-5 focus-within:border-primary"
                >
                    <Icon name="search" className="size-4 shrink-0 text-primary" />
                    <input
                        name="q"
                        type="search"
                        defaultValue={value('q')}
                        aria-label="Search listings"
                        placeholder="Search phones, desks, bikes…"
                        className="h-11 min-w-0 flex-1 bg-transparent text-body-md outline-none placeholder:text-body-muted"
                    />
                    <Button type="submit">Search</Button>
                </form>
            </PageIntro>

            <div className="mx-auto grid max-w-container-max items-start gap-lg px-lg py-xl lg:grid-cols-[280px_1fr] lg:px-xl">
                <div className="lg:sticky lg:top-24">
                    <Button
                        variant="secondary"
                        className="w-full lg:hidden"
                        aria-expanded={isFilterOpen}
                        onClick={() => setFilterOpen(!isFilterOpen)}
                    >
                        <Icon name="sliders" className="size-4" />
                        {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
                        {activeFilters > 0 && ` (${activeFilters})`}
                    </Button>
                    <aside
                        aria-label="Filters"
                        className={`mt-md rounded-card border border-border-subtle bg-white-surface p-lg lg:mt-0 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto ${isFilterOpen ? '' : 'hidden'}`}
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="font-title text-title-lg">Filters</h2>
                            {activeFilters > 0 && (
                                <button
                                    type="button"
                                    onClick={() => router.push('/explore', { scroll: false })}
                                    className="font-label text-label-lg text-primary hover:underline"
                                >
                                    Clear all
                                </button>
                            )}
                        </div>
                        <h3 className="mt-md font-title text-title-md">Category</h3>
                        <ul className="mt-2 space-y-0.5">
                            {[{ _id: '', name: 'All categories', count: -1 }, ...categories].map(
                                (item) => {
                                    const isActive = (activeCategory?._id ?? '') === item._id;
                                    return (
                                        <li key={item._id}>
                                            <button
                                                type="button"
                                                aria-pressed={isActive}
                                                onClick={() => update({ category: item._id })}
                                                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-body-md transition-colors ${isActive ? 'bg-soft-mint font-semibold text-primary-hover' : 'hover:bg-light-green-surface'}`}
                                            >
                                                {item.name}
                                                {item.count >= 0 && (
                                                    <span className="text-label-md tabular-nums text-body-muted">
                                                        {count(item.count)}
                                                    </span>
                                                )}
                                            </button>
                                        </li>
                                    );
                                },
                            )}
                        </ul>
                        <fieldset className="mt-md border-t border-border-subtle pt-md">
                            <legend className="float-left mb-2 w-full font-title text-title-md">
                                Condition
                            </legend>
                            <div className="clear-both space-y-1">
                                {conditions.map((condition) => (
                                    <label
                                        key={condition.value}
                                        className="flex cursor-pointer items-center gap-2.5 py-1 text-body-md"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={chosenConditions.includes(condition.value)}
                                            onChange={(event) =>
                                                update({
                                                    condition: (event.target.checked
                                                        ? [...chosenConditions, condition.value]
                                                        : chosenConditions.filter(
                                                              (item) => item !== condition.value,
                                                          )
                                                    ).join(','),
                                                })
                                            }
                                            className="size-4 accent-primary"
                                        />
                                        {condition.label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <form
                            key={['minPrice', 'maxPrice', 'location'].map(value).join('|')}
                            onSubmit={(event) => {
                                update(readForm(event));
                                setFilterOpen(false);
                            }}
                            className="mt-md border-t border-border-subtle pt-md"
                        >
                            <fieldset>
                                <legend className="font-title text-title-md">Price range (৳)</legend>
                                <div className="mt-2 grid grid-cols-2 gap-2">
                                    <input
                                        name="minPrice"
                                        type="number"
                                        min={0}
                                        inputMode="numeric"
                                        defaultValue={value('minPrice')}
                                        aria-label="Minimum price"
                                        placeholder="Min"
                                        className="field"
                                    />
                                    <input
                                        name="maxPrice"
                                        type="number"
                                        min={0}
                                        inputMode="numeric"
                                        defaultValue={value('maxPrice')}
                                        aria-label="Maximum price"
                                        placeholder="Max"
                                        className="field"
                                    />
                                </div>
                            </fieldset>
                            <label className="mt-md block font-title text-title-md">
                                Location
                                <input
                                    name="location"
                                    defaultValue={value('location')}
                                    placeholder="City or area"
                                    className="field mt-2 font-body font-normal"
                                />
                            </label>
                            <Button type="submit" className="mt-md w-full">
                                Apply Filters
                            </Button>
                        </form>
                    </aside>
                </div>

                <section aria-label="Results" className="min-w-0">
                    <div className="mb-lg flex flex-wrap items-center justify-between gap-3">
                        <p aria-live="polite" className="text-body-md text-body-muted">
                            {info ? (
                                info.total ? (
                                    <>
                                        Showing{' '}
                                        <strong className="text-primary-text">
                                            {(info.page - 1) * PAGE_SIZE + 1}–
                                            {Math.min(info.page * PAGE_SIZE, info.total)}
                                        </strong>{' '}
                                        of{' '}
                                        <strong className="text-primary-text">
                                            {count(info.total)}
                                        </strong>{' '}
                                        {info.total === 1 ? 'listing' : 'listings'}
                                    </>
                                ) : (
                                    'No listings found'
                                )
                            ) : (
                                'Finding listings…'
                            )}
                        </p>
                        <div className="flex items-center gap-2">
                            <select
                                aria-label="Sort listings"
                                value={sort}
                                onChange={(event) => update({ sort: event.target.value })}
                                className="h-11 rounded-btn border border-border-subtle bg-white-surface px-4 font-label text-label-lg"
                            >
                                {sorts.map(([id, label]) => (
                                    <option key={id} value={id}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                            {(['grid', 'list'] as const).map((view) => {
                                const isActive = isList === (view === 'list');
                                return (
                                    <button
                                        key={view}
                                        type="button"
                                        aria-label={view === 'grid' ? 'Grid view' : 'List view'}
                                        aria-pressed={isActive}
                                        onClick={() => setList(view === 'list')}
                                        className={`hidden size-11 place-items-center rounded-full border transition-colors sm:grid ${isActive ? 'border-primary bg-primary text-white' : 'border-border-subtle bg-white-surface hover:border-primary'}`}
                                    >
                                        <Icon name={view} className="size-4" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    {error ? (
                        <ErrorState message={error} onRetry={reload} />
                    ) : !listings ? (
                        <ListingGridSkeleton count={6} className={grid} />
                    ) : listings.length ? (
                        <div
                            aria-busy={loading}
                            className={`grid gap-lg transition-opacity ${grid} ${loading ? 'opacity-55' : ''}`}
                        >
                            {listings.map((listing) => (
                                <ListingCard key={listing._id} listing={listing} isWide={isList} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No matching listings"
                            action={
                                <Button variant="secondary" onClick={() => router.push('/explore')}>
                                    Clear Search and Filters
                                </Button>
                            }
                        >
                            Try a different word, a wider price range, or another area.
                        </EmptyState>
                    )}
                    <Pagination
                        info={info}
                        onChange={(next) => update({ page: next > 1 ? String(next) : '' })}
                    />
                </section>
            </div>
        </main>
    );
}
