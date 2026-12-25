'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/shared/icon';

export type Listing = {
    id: string;
    name: string;
    description: string;
    category: string;
    price: number;
    previousPrice: number;
    location: string;
    image: string;
    condition: string;
    rating: string;
    featured?: boolean;
};

export const starterListings: Listing[] = [
    {
        id: 'iphone-13',
        name: 'iPhone 13 128GB — Midnight',
        description: 'Pre-owned Electronics in Like New condition.',
        category: 'Electronics',
        price: 48500,
        previousPrice: 78000,
        location: 'Dhanmondi, Dhaka',
        image: 'image_9.webp',
        condition: 'Like New',
        rating: '4.9',
        featured: true,
    },
    {
        id: 'study-desk',
        name: 'Solid Teak Wooden Study Desk',
        description: 'Pre-owned Furniture in Gently Used condition.',
        category: 'Furniture',
        price: 12800,
        previousPrice: 19500,
        location: 'Banani, Dhaka',
        image: 'image_10.webp',
        condition: 'Gently Used',
        rating: '4.8',
    },
    {
        id: 'canon-m50',
        name: 'Canon EOS M50 + 50mm Lens',
        description: 'Pre-owned Electronics in Like New condition.',
        category: 'Electronics',
        price: 42000,
        previousPrice: 64000,
        location: 'Uttara, Dhaka',
        image: 'image_2.webp',
        condition: 'Like New',
        rating: '5.0',
        featured: true,
    },
    {
        id: 'office-chair',
        name: 'Ergonomic Mesh Office Chair',
        description: 'Pre-owned Furniture in Good condition.',
        category: 'Furniture',
        price: 8900,
        previousPrice: 14500,
        location: 'Mirpur, Dhaka',
        image: 'image_16.webp',
        condition: 'Good',
        rating: '4.7',
    },
    {
        id: 'bicycle',
        name: 'City Hybrid Commuter Bicycle',
        description: 'Pre-owned Vehicles in Like New condition.',
        category: 'Vehicles',
        price: 15500,
        previousPrice: 24000,
        location: 'Nasirabad, Chattogram',
        image: 'image_11.webp',
        condition: 'Like New',
        rating: '4.8',
    },
    {
        id: 'headphones',
        name: 'ANC Bluetooth Headphones',
        description: 'Pre-owned Electronics in Mint condition.',
        category: 'Electronics',
        price: 6200,
        previousPrice: 11000,
        location: 'Gulshan, Dhaka',
        image: 'image_12.webp',
        condition: 'Mint',
        rating: '4.9',
    },
    {
        id: 'bookshelf',
        name: '4-Tier Minimalist Oak Bookshelf',
        description: 'Pre-owned Furniture in Gently Used condition.',
        category: 'Furniture',
        price: 7400,
        previousPrice: 11500,
        location: 'Zindabazar, Sylhet',
        image: 'image_13.webp',
        condition: 'Gently Used',
        rating: '4.6',
    },
    {
        id: 'washer',
        name: '7kg Front-Load Washing Machine',
        description: 'Pre-owned Home Appliances in Good condition.',
        category: 'Home Appliances',
        price: 26500,
        previousPrice: 42000,
        location: 'Mohammadpur, Dhaka',
        image: 'image_14.webp',
        condition: 'Good',
        rating: '4.8',
    },
];

export function FeaturedListings({
    listings,
    loading,
    onFilter,
}: {
    listings: Listing[];
    loading: boolean;
    onFilter: (query: string, category: string) => void;
}) {
    const [saved, setSaved] = useState<string[]>([]);
    return (
        <section id="featured" className="scroll-mt-20 bg-main-background py-2xl lg:py-section">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl flex flex-col justify-between gap-md sm:flex-row sm:items-end">
                    <div>
                        <span className="font-label text-label-md font-semibold uppercase tracking-[.08em] text-primary">
                            A community of good finds
                        </span>
                        <h2 className="mt-xs font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                            Handpicked Finds for You
                        </h2>
                        <p className="mt-xs font-body text-body-lg text-body-muted">
                            Discover great products at prices worth exploring.
                        </p>
                    </div>
                    <Link
                        href="/explore"
                        className="flex h-12 self-start items-center justify-center gap-xs rounded-btn border border-border-subtle bg-white-surface px-lg font-label text-label-lg text-primary-text shadow-sm transition-colors hover:border-primary hover:bg-soft-mint sm:self-auto"
                    >
                        View All Listings
                        <Icon name="arrow" className="size-4 text-primary" />
                    </Link>
                </div>
                <form
                    action="#featured"
                    onSubmit={(e) => e.preventDefault()}
                    className="mb-lg flex flex-col gap-sm rounded-card border border-border-subtle bg-white-surface p-sm sm:flex-row"
                >
                    <label className="flex min-h-11 flex-1 items-center gap-sm px-sm">
                        <Icon name="search" className="size-4 text-primary" />
                        <input
                            aria-label="Filter listings"
                            placeholder="Search handpicked listings"
                            className="min-w-0 flex-1 border-0 bg-transparent text-label-md outline-none focus:ring-0"
                            onChange={(event) => onFilter(event.target.value, '')}
                        />
                    </label>
                    <select
                        aria-label="Filter by category"
                        className="h-11 rounded-btn border border-border-subtle bg-white-surface px-md font-label text-label-md"
                        onChange={(event) => onFilter('', event.target.value)}
                    >
                        <option value="">All Categories</option>
                        {[
                            'Electronics',
                            'Furniture',
                            'Vehicles',
                            'Books',
                            'Fashion',
                            'Home Appliances',
                        ].map((category) => (
                            <option key={category}>{category}</option>
                        ))}
                    </select>
                </form>
                {loading ? (
                    <div
                        className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-4"
                        aria-label="Loading featured listings"
                    >
                        {Array.from({ length: 8 }, (_, i) => (
                            <div
                                key={i}
                                className="animate-pulse rounded-card border border-border-subtle bg-white-surface p-md"
                            >
                                <div className="aspect-[4/3] rounded-media bg-soft-mint" />
                                <div className="mt-md h-4 w-20 rounded bg-light-green-surface" />
                                <div className="mt-sm h-5 w-4/5 rounded bg-light-green-surface" />
                                <div className="mt-md h-5 w-1/2 rounded bg-light-green-surface" />
                                <div className="mt-xl h-4 w-2/3 rounded bg-light-green-surface" />
                            </div>
                        ))}
                    </div>
                ) : listings.length ? (
                    <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-4">
                        {listings.map((item) => (
                            <article
                                key={item.id}
                                className="group flex h-full flex-col justify-between gap-md rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_8px_30px_rgba(41,60,53,0.05)] transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_16px_40px_rgba(22,133,107,0.09)]"
                            >
                                <div className="flex flex-col gap-md">
                                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-media bg-soft-mint">
                                        <Image
                                            src={
                                                item.image.startsWith('http')
                                                    ? item.image
                                                    : `/images/home/${item.image}`
                                            }
                                            alt={item.name}
                                            width={640}
                                            height={480}
                                            unoptimized
                                            className="h-full w-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                                        />
                                        {item.featured && (
                                            <span className="absolute left-sm top-sm rounded-full bg-warm-coral px-sm py-xs font-label text-label-sm font-semibold text-primary-text">
                                                Featured
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            aria-label={
                                                saved.includes(item.id)
                                                    ? 'Remove from wishlist'
                                                    : 'Save to wishlist'
                                            }
                                            onClick={() =>
                                                setSaved((current) =>
                                                    current.includes(item.id)
                                                        ? current.filter((id) => id !== item.id)
                                                        : [...current, item.id],
                                                )
                                            }
                                            className={`absolute right-sm top-sm flex size-10 items-center justify-center rounded-btn border border-border-subtle bg-white-surface/95 shadow-sm transition-colors ${saved.includes(item.id) ? 'text-primary' : 'text-primary-text hover:text-primary'}`}
                                        >
                                            <Icon
                                                name="heart"
                                                className="size-4"
                                                fill={
                                                    saved.includes(item.id)
                                                        ? 'currentColor'
                                                        : 'none'
                                                }
                                            />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between gap-xs">
                                        <span className="rounded-full bg-light-green-surface px-sm py-xs font-label text-label-sm text-primary-text">
                                            {item.condition}
                                        </span>
                                        <span className="font-label text-label-sm text-body-muted">
                                            {item.category}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="font-title text-title-md text-primary-text">
                                            {item.name}
                                        </h3>
                                        <p className="mt-xs font-body text-body-md text-body-muted">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-sm border-t border-border-subtle pt-sm">
                                    <div className="flex items-baseline gap-sm">
                                        <span className="font-title text-title-lg tabular-nums text-primary">
                                            ৳{item.price.toLocaleString('en-BD')}
                                        </span>
                                        <span className="font-label text-label-sm tabular-nums text-body-muted line-through">
                                            ৳{item.previousPrice.toLocaleString('en-BD')}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between font-label text-label-sm text-body-muted">
                                        <span className="inline-flex items-center gap-xs">
                                            <Icon name="pin" className="size-3.5 text-primary" />
                                            {item.location}
                                        </span>
                                        <span className="inline-flex items-center gap-xs text-primary-text">
                                            <Icon
                                                name="star"
                                                className="size-3.5 fill-warm-coral text-warm-coral"
                                            />
                                            {item.rating}
                                        </span>
                                    </div>
                                    <Link
                                        href={`/listings/${item.id}`}
                                        className="mt-xs flex h-10 items-center justify-center rounded-btn border border-border-subtle font-label text-label-md text-primary-text transition-colors hover:border-primary hover:bg-soft-mint"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-card border border-border-subtle bg-white-surface px-lg py-2xl text-center">
                        <h3 className="font-title text-title-md text-primary-text">
                            No listings found
                        </h3>
                        <p className="mt-xs font-body text-body-md text-body-muted">
                            Try another search or category to explore more pre-loved finds.
                        </p>
                        <button
                            type="button"
                            onClick={() => onFilter('', '')}
                            className="mt-md h-12 rounded-btn bg-primary px-lg font-label text-label-lg text-white hover:bg-primary-hover"
                        >
                            View All Listings
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
