'use client';

import { useState } from 'react';
import { ListingResults, LocationOptions } from '@/components/listings/ListingResults';
import { Icon } from '@/components/shared/icon';
import { Button } from '@/components/ui/button';
import { FilterSelect } from '@/components/ui/filters';
import { PageIntro } from '@/components/ui/page-intro';
import { useApi } from '@/hooks/use-api';
import { listingSorts, readForm, useListingSearch } from '@/hooks/use-listing-search';
import { conditions, count } from '@/lib/format';
import type { Category } from '@/lib/types';

const heading = 'float-left mb-2 w-full font-label text-label-lg';

export function BrowseListings() {
    const search = useListingSearch('/explore');
    const { value, update, info, range } = search;
    const [isList, setList] = useState(false);
    const [isFilterOpen, setFilterOpen] = useState(false);
    const { data: categoryData } = useApi<{ data: Category[] }>('/api/categories');
    const categories = categoryData?.data ?? [];
    const chosenConditions = value('condition').split(',').filter(Boolean);
    const activeCategory = categories.find(
        (item) =>
            item._id === value('category') ||
            item.name.toLowerCase() === value('category').toLowerCase(),
    );
    const store = value('seller') ? search.listings?.[0]?.sellerName : '';
    return (
        <main className="min-h-screen bg-main-background pb-3xl">
            <PageIntro
                title={
                    value('seller')
                        ? `Items from ${store || 'This Seller'}`
                        : (activeCategory?.name ?? 'Discover Your Next Great Find')
                }
                trail={
                    activeCategory || value('seller') ? [['Browse Listings', '/explore']] : []
                }
                description={
                    activeCategory?.description ||
                    'Browse reviewed pre-owned listings across Bangladesh.'
                }
                aside={
                    <form
                        key={value('q')}
                        role="search"
                        onSubmit={(event) => update(readForm(event))}
                        className="flex items-center gap-2 rounded-btn border border-border-subtle bg-white-surface p-1 pl-5 shadow-[0_8px_30px_rgba(41,60,53,0.05)]"
                    >
                        <Icon name="search" className="size-4 shrink-0 text-body-muted" />
                        <input
                            name="q"
                            type="search"
                            defaultValue={value('q')}
                            aria-label="Search listings"
                            placeholder="Search phones, desks, bikes…"
                            className="h-10 min-w-0 flex-1 bg-transparent text-body-md outline-none placeholder:text-body-muted"
                        />
                        <Button type="submit">Search</Button>
                    </form>
                }
            />

            <div className="mx-auto grid max-w-container-max items-start gap-xl px-lg py-xl lg:grid-cols-[284px_1fr] lg:px-xl lg:py-2xl">
                <div className="min-w-0">
                    <Button
                        variant="secondary"
                        className="w-full lg:hidden"
                        aria-expanded={isFilterOpen}
                        onClick={() => setFilterOpen(!isFilterOpen)}
                    >
                        <Icon name="sliders" className="size-4" />
                        {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
                        {search.activeFilters > 0 && ` (${search.activeFilters})`}
                    </Button>
                    <aside
                        aria-label="Filters"
                        className={`mt-md divide-y divide-border-subtle rounded-card border border-border-subtle bg-white-surface p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)] *:py-md lg:mt-0 lg:block ${isFilterOpen ? '' : 'hidden'}`}
                    >
                        <div className="flex min-h-9 items-center justify-between pt-0!">
                            <h2 className="flex items-center gap-2 font-title text-title-md">
                                <Icon name="sliders" className="size-4 text-primary" />
                                Filters
                            </h2>
                            {search.activeFilters > 0 && (
                                <button
                                    type="button"
                                    onClick={search.clear}
                                    className="rounded-btn bg-soft-mint px-3 py-1.5 font-label text-label-md transition-colors hover:bg-primary hover:text-white"
                                >
                                    Clear all
                                </button>
                            )}
                        </div>
                        <fieldset>
                            <legend className={heading}>Category</legend>
                            <div className="clear-both">
                                {[{ _id: '', name: 'All categories', count: -1 }, ...categories].map(
                                    (item) => (
                                        <label
                                            key={item._id}
                                            className="flex cursor-pointer items-center gap-2.5 py-1 text-body-md hover:text-primary"
                                        >
                                            <input
                                                type="radio"
                                                name="category"
                                                checked={(activeCategory?._id ?? '') === item._id}
                                                onChange={() => update({ category: item._id })}
                                                className="size-4 shrink-0 accent-primary"
                                            />
                                            <span className="min-w-0 flex-1">{item.name}</span>
                                            {item.count >= 0 && (
                                                <span className="text-label-md tabular-nums text-body-muted">
                                                    {count(item.count)}
                                                </span>
                                            )}
                                        </label>
                                    ),
                                )}
                            </div>
                        </fieldset>
                        <fieldset>
                            <legend className={heading}>Condition</legend>
                            <div className="clear-both">
                                {conditions.map((condition) => (
                                    <label
                                        key={condition.value}
                                        className="flex cursor-pointer items-center gap-2.5 py-1 text-body-md hover:text-primary"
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
                            className="pb-0!"
                        >
                            <fieldset>
                                <legend className={heading}>Price Range (৳)</legend>
                                <div className="clear-both grid grid-cols-2 gap-2">
                                    {(['minPrice', 'maxPrice'] as const).map((name) => (
                                        <input
                                            key={name}
                                            name={name}
                                            type="number"
                                            min={0}
                                            inputMode="numeric"
                                            defaultValue={value(name)}
                                            aria-label={
                                                name === 'minPrice' ? 'Minimum price' : 'Maximum price'
                                            }
                                            placeholder={name === 'minPrice' ? 'Min' : 'Max'}
                                            className="field"
                                        />
                                    ))}
                                </div>
                            </fieldset>
                            <label className="mt-md block font-label text-label-lg">
                                Location
                                <select
                                    name="location"
                                    defaultValue={value('location')}
                                    className="field mt-2 font-normal"
                                >
                                    <LocationOptions current={value('location')} />
                                </select>
                            </label>
                            <Button type="submit" className="mt-md w-full">
                                Apply Filters
                            </Button>
                        </form>
                    </aside>
                </div>

                <section aria-label="Results" className="min-w-0">
                    <div className="mb-lg flex flex-wrap items-center justify-between gap-3 rounded-card border border-border-subtle bg-white-surface p-md sm:pl-lg">
                        <p aria-live="polite" className="text-label-lg font-normal text-body-muted">
                            {!info || !range ? (
                                'Finding listings…'
                            ) : info.total ? (
                                <>
                                    Showing{' '}
                                    <strong className="text-primary-text">
                                        {range[0]}–{range[1]}
                                    </strong>{' '}
                                    of{' '}
                                    <strong className="text-primary-text">{count(info.total)}</strong>{' '}
                                    reviewed {info.total === 1 ? 'listing' : 'listings'}
                                </>
                            ) : (
                                'No listings found'
                            )}
                        </p>
                        <div className="flex items-center gap-2">
                            <FilterSelect
                                label="Sort listings"
                                value={search.sort}
                                options={listingSorts}
                                onChange={(sort) => update({ sort })}
                            />
                            {(['grid', 'list'] as const).map((view) => {
                                const isActive = isList === (view === 'list');
                                return (
                                    <button
                                        key={view}
                                        type="button"
                                        aria-label={view === 'grid' ? 'Grid view' : 'List view'}
                                        aria-pressed={isActive}
                                        onClick={() => setList(view === 'list')}
                                        className={`hidden size-11 place-items-center rounded-full border transition-colors sm:grid ${isActive ? 'border-primary bg-primary text-white' : 'border-border-subtle bg-main-background hover:border-primary'}`}
                                    >
                                        <Icon name={view} className="size-4" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <ListingResults
                        search={search}
                        isList={isList}
                        columns="sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-4"
                    />
                </section>
            </div>
        </main>
    );
}
