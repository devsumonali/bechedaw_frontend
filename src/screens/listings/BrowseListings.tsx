'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Icon } from '@/components/shared/icon';
import { apiRequest } from '@/services/api';

type Listing = {
    _id: string;
    title: string;
    description?: string;
    images?: string[];
    image?: string;
    price: number;
    condition?: string;
    location?: string;
};
type Result = {
    success: boolean;
    data: Listing[];
    pagination: { page: number; pages: number; total: number };
};
type Category = { _id: string; name: string; count?: number };
const money = (amount: number) => `৳${Number(amount || 0).toLocaleString('en-BD')}`;
const conditions = [
    ['new', 'New'],
    ['like-new', 'Like New'],
    ['used', 'Gently Used'],
    ['refurbished', 'Refurbished'],
];

export function BrowseListings() {
    const params = useSearchParams();
    const [items, setItems] = useState<Listing[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [q, setQ] = useState(params.get('q') || params.get('search') || '');
    const [category, setCategory] = useState(params.get('category') || '');
    const [condition, setCondition] = useState('');
    const [sort, setSort] = useState('newest');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [location, setLocation] = useState('');
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(0);
    const [total, setTotal] = useState(0);
    const [busy, setBusy] = useState(true);
    const [error, setError] = useState('');
    const [listView, setListView] = useState(false);

    useEffect(() => {
        let live = true;
        apiRequest<{ data: Category[] }>('/api/categories')
            .then((r) => {
                if (live) setCategories(r.data || []);
            })
            .catch(() => {
                if (live) setCategories([]);
            });
        return () => {
            live = false;
        };
    }, []);

    useEffect(() => {
        let live = true;
        const load = async () => {
            setBusy(true);
            const query = new URLSearchParams({
                q,
                category,
                condition,
                sort,
                minPrice,
                maxPrice,
                location,
                page: String(page),
                limit: '12',
            });
            try {
                const result = await apiRequest<Result>(`/api/listings?${query}`);
                if (live) {
                    setItems(result.data || []);
                    setPages(result.pagination?.pages || 0);
                    setTotal(result.pagination?.total || result.data?.length || 0);
                    setError('');
                }
            } catch (e) {
                if (live) setError(e instanceof Error ? e.message : 'Unable to load listings.');
            } finally {
                if (live) setBusy(false);
            }
        };
        void load();
        return () => {
            live = false;
        };
    }, [q, category, condition, sort, minPrice, maxPrice, location, page]);

    const inputClass =
        'mt-1 h-11 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm text-primary-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10';
    const setFilter = (setter: (value: string) => void, value: string) => {
        setter(value);
        setPage(1);
    };

    return (
        <main className="min-h-screen bg-main-background pb-16">
            <section className="border-b border-border-subtle bg-linear-to-r from-soft-mint via-main-background to-soft-peach">
                <div className="mx-auto max-w-container-max px-5 py-10 sm:py-14 lg:px-xl">
                    <p className="text-sm text-secondary-text">
                        <Link href="/">Home</Link> <span className="px-2">/</span> Marketplace
                    </p>
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="font-label text-label-sm font-semibold uppercase tracking-[.16em] text-primary">
                                Verified community finds
                            </p>
                            <h1 className="mt-2 font-headline text-headline-md-mobile text-primary-text sm:text-headline-md">
                                Browse Listings
                            </h1>
                            <p className="mt-2 text-body-md text-body-muted">
                                Browse local pre-loved listings from trusted sellers across
                                Bangladesh.
                            </p>
                        </div>
                        <Link
                            href="/sell"
                            className="inline-flex h-12 items-center gap-2 rounded-btn bg-primary px-5 font-label text-label-md font-semibold text-white transition hover:bg-primary-hover"
                        >
                            List an item <Icon name="arrow" className="size-4" />
                        </Link>
                    </div>
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            setPage(1);
                        }}
                        className="mt-6 flex max-w-[48rem] flex-col gap-2 rounded-btn border border-border-subtle bg-white p-2 shadow-sm sm:flex-row"
                    >
                        <label className="flex min-w-0 flex-1 items-center gap-2 px-3">
                            <Icon name="search" className="size-4 shrink-0 text-primary" />
                            <input
                                value={q}
                                onChange={(e) => setFilter(setQ, e.target.value)}
                                placeholder="Search listings, brands, or locations"
                                aria-label="Search listings"
                                className="h-11 min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"
                            />
                        </label>
                        <button className="h-11 rounded-btn bg-primary px-6 font-label text-label-md font-semibold text-white hover:bg-primary-hover">
                            Search listings
                        </button>
                    </form>
                </div>
            </section>

            <div className="mx-auto grid max-w-container-max items-start gap-5 px-5 py-8 lg:grid-cols-12 lg:px-xl">
                <aside className="h-fit rounded-card border border-border-subtle bg-white p-5 lg:sticky lg:top-24 lg:col-span-3">
                    <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                        <h2 className="font-title text-title-md">Filters</h2>
                        <button
                            type="button"
                            onClick={() => {
                                setCategory('');
                                setCondition('');
                                setMinPrice('');
                                setMaxPrice('');
                                setLocation('');
                                setPage(1);
                            }}
                            className="text-xs font-semibold text-primary hover:underline"
                        >
                            Clear all
                        </button>
                    </div>
                    <label className="mt-4 block text-label-md font-semibold">
                        Category
                        <select
                            value={category}
                            onChange={(e) => setFilter(setCategory, e.target.value)}
                            className={inputClass}
                        >
                            <option value="">All categories</option>
                            {categories.map((item) => (
                                <option key={item._id} value={item._id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <fieldset className="mt-5 border-t border-border-subtle pt-4">
                        <legend className="font-label text-label-md font-semibold">
                            Condition
                        </legend>
                        <div className="mt-3 space-y-2.5">
                            {conditions.map(([value, label]) => (
                                <label
                                    key={value}
                                    className="flex cursor-pointer items-center gap-2.5 text-sm text-primary-text"
                                >
                                    <input
                                        type="checkbox"
                                        checked={condition === value}
                                        onChange={() =>
                                            setFilter(
                                                setCondition,
                                                condition === value ? '' : value,
                                            )
                                        }
                                        className="size-4 rounded accent-primary"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <div className="mt-5 border-t border-border-subtle pt-4">
                        <h3 className="font-label text-label-md font-semibold">Price range</h3>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            <label className="text-xs text-secondary-text">
                                Minimum
                                <input
                                    type="number"
                                    min="0"
                                    value={minPrice}
                                    onChange={(e) => setFilter(setMinPrice, e.target.value)}
                                    placeholder="৳ 0"
                                    className={inputClass}
                                />
                            </label>
                            <label className="text-xs text-secondary-text">
                                Maximum
                                <input
                                    type="number"
                                    min="0"
                                    value={maxPrice}
                                    onChange={(e) => setFilter(setMaxPrice, e.target.value)}
                                    placeholder="No limit"
                                    className={inputClass}
                                />
                            </label>
                        </div>
                    </div>
                    <label className="mt-5 block border-t border-border-subtle pt-4 text-label-md font-semibold">
                        Location
                        <input
                            value={location}
                            onChange={(e) => setFilter(setLocation, e.target.value)}
                            placeholder="City or area"
                            className={inputClass}
                        />
                    </label>
                    <button
                        type="button"
                        onClick={() => setPage(1)}
                        className="mt-5 h-11 w-full rounded-btn bg-primary font-label text-label-md font-semibold text-white hover:bg-primary-hover"
                    >
                        Apply filters
                    </button>
                </aside>

                <section className="min-w-0 lg:col-span-9">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-card border border-border-subtle bg-white px-4 py-3 sm:px-5">
                        <p aria-live="polite" className="text-sm text-body-muted">
                            {busy ? (
                                'Finding listings…'
                            ) : (
                                <>
                                    Showing{' '}
                                    <strong className="text-primary-text">
                                        {items.length ? (page - 1) * 12 + 1 : 0}–
                                        {Math.min(page * 12, total)}
                                    </strong>{' '}
                                    of{' '}
                                    <strong className="text-primary-text">
                                        {total.toLocaleString('en-BD')}
                                    </strong>{' '}
                                    listings
                                </>
                            )}
                        </p>
                        <div className="flex items-center gap-2">
                            <label className="sr-only" htmlFor="sort-listings">
                                Sort listings
                            </label>
                            <select
                                id="sort-listings"
                                value={sort}
                                onChange={(e) => setFilter(setSort, e.target.value)}
                                className="h-10 rounded-btn border border-border-subtle bg-main-background px-3 text-xs font-medium"
                            >
                                <option value="newest">Newest listed</option>
                                <option value="popular">Featured first</option>
                                <option value="price-low">Price: low to high</option>
                                <option value="price-high">Price: high to low</option>
                            </select>
                            <button
                                type="button"
                                aria-label="Grid view"
                                aria-pressed={!listView}
                                onClick={() => setListView(false)}
                                className={`grid size-10 place-items-center rounded-btn border ${!listView ? 'border-primary bg-primary text-white' : 'border-border-subtle bg-white'}`}
                            >
                                <Icon name="grid" className="size-4" />
                            </button>
                            <button
                                type="button"
                                aria-label="List view"
                                aria-pressed={listView}
                                onClick={() => setListView(true)}
                                className={`grid size-10 place-items-center rounded-btn border ${listView ? 'border-primary bg-primary text-white' : 'border-border-subtle bg-white'}`}
                            >
                                <Icon name="list" className="size-4" />
                            </button>
                        </div>
                    </div>
                    {error && (
                        <div
                            role="alert"
                            className="mb-4 rounded-xl border border-soft-coral bg-soft-peach p-4 text-sm text-primary-text"
                        >
                            {error}
                        </div>
                    )}
                    {busy ? (
                        <div
                            className={`grid gap-4 ${listView ? 'grid-cols-1' : 'sm:grid-cols-2 xl:grid-cols-4'}`}
                            aria-label="Loading listings"
                        >
                            {Array.from({ length: 8 }, (_, index) => (
                                <div
                                    key={index}
                                    className="animate-pulse rounded-card border border-border-subtle bg-white p-2"
                                >
                                    <div className="aspect-4/3 rounded-media bg-light-green-surface" />
                                    <div className="mt-3 h-4 w-3/4 rounded bg-light-green-surface" />
                                    <div className="mt-2 h-5 w-1/2 rounded bg-soft-mint" />
                                </div>
                            ))}
                        </div>
                    ) : !items.length ? (
                        <div className="rounded-card border border-border-subtle bg-white px-6 py-16 text-center">
                            <div className="mx-auto grid size-14 place-items-center rounded-full bg-soft-mint text-primary">
                                <Icon name="search" className="size-6" />
                            </div>
                            <h2 className="mt-4 font-title text-title-lg">
                                No matching listings yet
                            </h2>
                            <p className="mt-2 text-sm text-secondary-text">
                                Try a different search or clear a filter to see more finds.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setQ('');
                                    setCategory('');
                                    setCondition('');
                                    setMinPrice('');
                                    setMaxPrice('');
                                    setLocation('');
                                }}
                                className="mt-5 rounded-btn border border-border-subtle px-5 py-2.5 text-sm font-semibold hover:border-primary"
                            >
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <div
                            className={`grid items-stretch gap-4 ${listView ? 'grid-cols-1' : 'sm:grid-cols-2 xl:grid-cols-4'}`}
                        >
                            {items.map((item, index) => {
                                const image =
                                    item.images?.[0] ||
                                    item.image ||
                                    `/images/home/image_${(index % 16) + 1}.webp`;
                                return (
                                    <Link
                                        href={`/listings/${item._id}`}
                                        key={item._id}
                                        className={`group rounded-card border border-border-subtle bg-white p-2 shadow-[0_8px_24px_rgba(41,60,53,0.04)] transition hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_16px_36px_rgba(22,133,107,0.08)] ${listView ? 'flex gap-4' : 'flex flex-col'}`}
                                    >
                                        <div
                                            className={`relative shrink-0 overflow-hidden rounded-media bg-light-green-surface ${listView ? 'aspect-square w-32 sm:w-44' : 'aspect-4/3 w-full'}`}
                                        >
                                            <Image
                                                src={image}
                                                alt={item.title}
                                                fill
                                                unoptimized={image.startsWith('data:')}
                                                sizes={
                                                    listView
                                                        ? '180px'
                                                        : '(max-width: 768px) 50vw, 25vw'
                                                }
                                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                            />
                                            <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary-text">
                                                {item.condition || 'Pre-owned'}
                                            </span>
                                        </div>
                                        <div className="flex min-w-0 flex-1 flex-col justify-between p-1.5">
                                            <div>
                                                <p className="line-clamp-2 font-title text-title-md text-primary-text">
                                                    {item.title}
                                                </p>
                                                <p className="mt-2 text-xs text-secondary-text">
                                                    {item.location || 'Bangladesh'} · Verified
                                                    seller
                                                </p>
                                            </div>
                                            <p className="mt-3 border-t border-border-subtle pt-3 font-title text-title-lg tabular-nums text-primary">
                                                {money(item.price)}
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                    {pages > 1 && (
                        <nav
                            aria-label="Pagination"
                            className="mt-8 flex flex-wrap items-center justify-center gap-2"
                        >
                            <button
                                disabled={page <= 1}
                                onClick={() => setPage((value) => value - 1)}
                                className="h-10 rounded-btn border border-border-subtle bg-white px-4 text-sm disabled:opacity-40"
                            >
                                Previous
                            </button>
                            {Array.from({ length: Math.min(pages, 5) }, (_, index) => {
                                const number = index + 1;
                                return (
                                    <button
                                        key={number}
                                        aria-current={number === page ? 'page' : undefined}
                                        onClick={() => setPage(number)}
                                        className={`size-10 rounded-btn border text-sm ${number === page ? 'border-primary bg-primary font-semibold text-white' : 'border-border-subtle bg-white hover:border-primary'}`}
                                    >
                                        {number}
                                    </button>
                                );
                            })}
                            <button
                                disabled={page >= pages}
                                onClick={() => setPage((value) => value + 1)}
                                className="h-10 rounded-btn border border-border-subtle bg-white px-4 text-sm disabled:opacity-40"
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </section>
            </div>
        </main>
    );
}
