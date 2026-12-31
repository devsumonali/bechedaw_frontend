'use client';

import { ListingResults, LocationOptions } from '@/components/listings/ListingResults';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState, ErrorState, FullPageSpinner } from '@/components/ui/feedback';
import { FilterSelect } from '@/components/ui/filters';
import { Photo } from '@/components/ui/media';
import { Breadcrumb } from '@/components/ui/page-intro';
import { useApi } from '@/hooks/use-api';
import { listingSorts, readForm, useListingSearch } from '@/hooks/use-listing-search';
import { conditions, count } from '@/lib/format';
import type { Category } from '@/lib/types';

export function CategoryPage({ id }: { id: string }) {
    const { data, error, reload } = useApi<{ data: Category[] }>('/api/categories');
    const category = data?.data.find((item) => item._id === id);
    if (category) return <CategoryListings category={category} />;
    if (!data && !error) return <FullPageSpinner label="Opening the category" />;
    return (
        <main className="mx-auto min-h-[65vh] max-w-3xl px-lg py-3xl">
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <EmptyState
                    icon="tag"
                    title="This category is not available"
                    action={<ButtonLink href="/categories">See All Categories</ButtonLink>}
                >
                    It may have been renamed or removed.
                </EmptyState>
            )}
        </main>
    );
}

function CategoryListings({ category }: { category: Category }) {
    const path = `/categories/${encodeURIComponent(category._id)}`;
    const search = useListingSearch(path, { category: category._id });
    const { value, update } = search;
    return (
        <main className="min-h-screen bg-main-background pb-3xl">
            <section className="border-b border-border-subtle bg-soft-mint">
                <div className="mx-auto grid max-w-container-max items-center gap-xl px-lg py-xl md:grid-cols-[1fr_minmax(0,40%)] lg:px-xl lg:py-2xl">
                    <div>
                        <Breadcrumb trail={[['Categories', '/categories']]} current={category.name} />
                        <h1 className="mt-3 font-headline text-headline-lg-mobile lg:text-headline-lg">
                            {category.name}
                        </h1>
                        <p className="mt-3 max-w-xl text-body-lg text-body-muted">
                            {category.description ||
                                `Pre-owned ${category.name.toLowerCase()} from reviewed sellers across Bangladesh.`}
                        </p>
                        <div className="mt-lg flex flex-wrap items-center gap-2">
                            <span className="inline-flex h-10 items-center rounded-btn border border-border-subtle bg-white-surface px-4 font-label text-label-md tabular-nums">
                                {count(category.count)} Active{' '}
                                {category.count === 1 ? 'Listing' : 'Listings'}
                            </span>
                            <ButtonLink
                                href={`/explore?category=${encodeURIComponent(category._id)}`}
                                variant="secondary"
                                size="sm"
                                className="h-10"
                            >
                                <Icon name="sliders" className="size-4 text-primary" />
                                More Filters
                            </ButtonLink>
                        </div>
                    </div>
                    <div className="relative aspect-4/3 w-full overflow-hidden rounded-card border border-border-subtle bg-white-surface shadow-[0_20px_48px_rgba(41,60,53,0.08)]">
                        <Photo
                            src={category.image}
                            alt=""
                            sizes="(max-width: 768px) 100vw, 40vw"
                            preload
                        />
                    </div>
                </div>
            </section>
            <div className="mx-auto max-w-container-max px-lg py-xl lg:px-xl lg:py-2xl">
                <div className="mb-lg flex flex-wrap items-center gap-3 rounded-card border border-border-subtle bg-white-surface p-md">
                    <form
                        key={value('q')}
                        role="search"
                        onSubmit={(event) => update(readForm(event))}
                        className="flex h-11 min-w-0 flex-1 basis-64 items-center gap-2 rounded-btn border border-border-subtle bg-main-background pl-4 pr-1 lg:max-w-md"
                    >
                        <input
                            name="q"
                            type="search"
                            defaultValue={value('q')}
                            aria-label={`Search within ${category.name}`}
                            placeholder={`Search within ${category.name}…`}
                            className="min-w-0 flex-1 bg-transparent text-body-md outline-none placeholder:text-body-muted"
                        />
                        <button
                            type="submit"
                            aria-label="Search"
                            className="grid size-9 shrink-0 place-items-center rounded-full text-primary hover:bg-soft-mint"
                        >
                            <Icon name="search" className="size-4" />
                        </button>
                    </form>
                    <div className="flex flex-wrap gap-2 max-sm:w-full max-sm:*:w-full lg:ml-auto">
                        <FilterSelect
                            label="Condition"
                            value={value('condition')}
                            options={[
                                ['', 'Condition: All'],
                                ...conditions.map((item): [string, string] => [
                                    item.value,
                                    item.label,
                                ]),
                            ]}
                            onChange={(condition) => update({ condition })}
                        />
                        <select
                            aria-label="Location"
                            value={value('location')}
                            onChange={(event) => update({ location: event.target.value })}
                            className="h-11 rounded-btn border border-border-subtle bg-main-background px-4 font-label text-label-lg"
                        >
                            <LocationOptions current={value('location')} />
                        </select>
                        <FilterSelect
                            label="Sort listings"
                            value={search.sort}
                            options={listingSorts}
                            onChange={(sort) => update({ sort })}
                        />
                    </div>
                </div>
                <ListingResults search={search} columns="sm:grid-cols-2 lg:grid-cols-4" />
            </div>
        </main>
    );
}
