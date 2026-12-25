'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';
import { Icon } from '@/components/shared/icon';

type Item = {
    _id: string;
    title: string;
    description?: string;
    images?: string[];
    image?: string;
    price: number;
    condition?: string;
    location?: string;
    category?: string;
    categoryId?: string;
    createdAt?: string;
    specifications?: Record<string, string>;
    specs?: Record<string, string>;
    sellerId?: string;
};
type Review = {
    _id: string;
    rating: number;
    comment: string;
    reviewerName?: string;
    createdAt?: string;
};
type Detail = {
    listing: Item;
    seller?: { name?: string; businessName?: string; image?: string; sellerStatus?: string };
    category?: { name?: string };
    reviews: Review[];
    related: Item[];
    sellerRating: number;
    sellerReviewCount: number;
};
const money = (amount: number) => `৳${Number(amount || 0).toLocaleString('en-BD')}`;
const fallbackImage = '/images/home/image_1.webp';

export function ListingDetails({ id }: { id: string }) {
    const [data, setData] = useState<Detail | null>(null);
    const [activeImage, setActiveImage] = useState(0);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(true);
    const [notice, setNotice] = useState('');
    useEffect(() => {
        apiRequest<{ data: Detail }>(`/api/listings/${encodeURIComponent(id)}`)
            .then((r) => setData(r.data))
            .catch((e: Error) => setError(e.message))
            .finally(() => setBusy(false));
    }, [id]);
    if (busy)
        return (
            <main className="min-h-[65vh] bg-main-background px-5 py-16">
                <div className="mx-auto max-w-6xl animate-pulse rounded-3xl bg-white p-10">
                    Loading listing…
                </div>
            </main>
        );
    if (error || !data)
        return (
            <main className="min-h-[65vh] bg-main-background px-5 py-16">
                <div className="mx-auto max-w-4xl rounded-2xl border bg-white p-8">
                    <h1 className="text-2xl font-bold">Listing unavailable</h1>
                    <p className="mt-2 text-secondary-text">
                        {error || 'This listing may have been removed or sold.'}
                    </p>
                    <Link href="/explore" className="mt-5 inline-block text-primary underline">
                        Browse listings
                    </Link>
                </div>
            </main>
        );
    const { listing, seller, reviews, related } = data;
    const images = listing.images?.length ? listing.images : [listing.image || fallbackImage];
    const selected = images[Math.min(activeImage, images.length - 1)];
    async function save() {
        try {
            await apiRequest(`/api/dashboard/wishlist/${encodeURIComponent(listing._id)}`, {
                method: 'PUT',
            });
            setNotice('Saved to your wishlist.');
        } catch (e) {
            setNotice(
                e instanceof Error
                    ? `${e.message} Sign in to save listings.`
                    : 'Please sign in to save.',
            );
        }
    }
    return (
        <main className="min-h-screen bg-main-background px-4 pb-16 pt-6 sm:px-6">
            <div className="mx-auto max-w-6xl">
                <p className="mb-5 text-xs text-secondary-text">
                    <Link href="/">Home</Link> › <Link href="/explore">Electronics</Link> ›{' '}
                    {listing.title}
                </p>
                <div className="grid gap-6 lg:grid-cols-[1.35fr_.9fr]">
                    <section>
                        <div className="relative aspect-[1.25] overflow-hidden rounded-2xl border border-border-subtle bg-white">
                            {selected.startsWith('data:') ? (
                                <Image
                                    src={selected}
                                    alt={listing.title}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover"
                                />
                            ) : (
                                <Image
                                    src={selected}
                                    alt={listing.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover"
                                />
                            )}
                        </div>
                        <div className="mt-3 grid grid-cols-4 gap-3">
                            {images.slice(0, 4).map((image, index) => (
                                <button
                                    key={`${image.slice(0, 40)}-${index}`}
                                    onClick={() => setActiveImage(index)}
                                    aria-label={`Show image ${index + 1}`}
                                    className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white ${index === activeImage ? 'border-primary' : 'border-border-subtle'}`}
                                >
                                    {image.startsWith('data:') ? (
                                        <Image
                                            src={image}
                                            alt=""
                                            fill
                                            unoptimized
                                            sizes="20vw"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <Image
                                            src={image}
                                            alt=""
                                            fill
                                            sizes="20vw"
                                            className="object-cover"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </section>
                    <aside className="h-fit rounded-2xl border border-border-subtle bg-white p-5 sm:p-6">
                        <div className="flex items-center justify-between text-xs">
                            <span className="rounded-full bg-soft-mint px-3 py-1 text-primary">
                                {listing.condition || 'Pre-owned'}
                            </span>
                            <span className="text-secondary-text">
                                {listing.createdAt
                                    ? `Listed ${new Date(listing.createdAt).toLocaleDateString()}`
                                    : 'Verified listing'}
                            </span>
                        </div>
                        <h1 className="mt-4 text-2xl font-bold leading-tight">{listing.title}</h1>
                        <div className="mt-3 flex items-baseline gap-3">
                            <p className="text-3xl font-bold text-primary">
                                {money(listing.price)}
                            </p>
                        </div>
                        <div className="mt-4 flex justify-between border-y border-border-subtle py-3 text-sm">
                            <span>⌖ {listing.location || 'Bangladesh'}</span>
                            <span>{data.category?.name || listing.category || 'Marketplace'}</span>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Link
                                href={`/checkout/${listing._id}`}
                                className="flex h-12 flex-1 items-center justify-center rounded-full bg-primary font-semibold text-white hover:bg-primary-hover"
                            >
                                Buy Now
                            </Link>
                            <button
                                onClick={save}
                                className="h-12 rounded-full border border-border-subtle px-5 hover:bg-soft-mint"
                            >
                                <Icon name="heart" className="mr-1 inline size-4 align-[-3px]" />Save
                            </button>
                        </div>
                        {notice && (
                            <p role="status" className="mt-3 text-sm text-primary">
                                {notice}
                            </p>
                        )}
                        <div className="mt-4 rounded-xl bg-surface-container-low p-4 text-sm">
                            <p className="font-semibold text-primary">Bechedaw Buyer Protection</p>
                            <p className="mt-1 text-xs text-secondary-text">
                                Payment stays secure through SSLCommerz while your order is
                                processed.
                            </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
                            <div>
                                <p className="font-semibold">
                                    {seller?.businessName || seller?.name || 'Verified seller'}
                                </p>
                                <p className="mt-1 text-xs text-secondary-text">
                                    <Icon name="star-filled" className="mr-1 inline size-3.5 align-[-2px]" /> {Number(data.sellerRating || 0).toFixed(1)} ·{' '}
                                    {data.sellerReviewCount} reviews ·{' '}
                                    {seller?.sellerStatus === 'approved'
                                        ? 'Verified Seller'
                                        : 'Seller'}
                                </p>
                            </div>
                            <Link href="/explore" className="rounded-full border px-4 py-2 text-xs">
                                More listings
                            </Link>
                        </div>
                    </aside>
                </div>
                <div className="mt-7 grid gap-5 lg:grid-cols-[1.35fr_.9fr]">
                    <div className="space-y-5">
                        <section className="rounded-2xl border border-border-subtle bg-white p-5">
                            <h2 className="font-semibold">Product Description</h2>
                            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-secondary-text">
                                {listing.description || 'Seller has not provided a description.'}
                            </p>
                        </section>
                        <section className="rounded-2xl border border-border-subtle bg-white p-5">
                            <h2 className="font-semibold">Specifications</h2>
                            <dl className="mt-4 grid grid-cols-2 gap-x-5">
                                {Object.entries(
                                    listing.specifications ||
                                        listing.specs || {
                                            Condition: listing.condition || 'Pre-owned',
                                            Location: listing.location || 'Bangladesh',
                                            Category:
                                                data.category?.name ||
                                                listing.category ||
                                                'Marketplace',
                                        },
                                ).map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex justify-between gap-2 border-b border-border-subtle py-3 text-sm"
                                    >
                                        <dt className="text-secondary-text">{label}</dt>
                                        <dd className="text-right font-medium">{String(value)}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    </div>
                    <section className="rounded-2xl border border-border-subtle bg-white p-5">
                        <h2 className="font-semibold">Seller Reviews ({data.sellerReviewCount})</h2>
                        <div className="mt-3 space-y-3">
                            {reviews.length ? (
                                reviews.map((review) => (
                                    <article
                                        key={review._id}
                                        className="rounded-xl border border-border-subtle bg-main-background p-4"
                                    >
                                        <div className="flex justify-between text-sm">
                                            <span className="font-medium">
                                                {review.reviewerName || 'Verified buyer'}
                                            </span>
                                            <span className="text-primary">
                                                <Icon name="star-filled" className="mr-1 inline size-3.5 align-[-2px]" />{review.rating}.0
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm text-secondary-text">
                                            {review.comment}
                                        </p>
                                    </article>
                                ))
                            ) : (
                                <p className="rounded-xl bg-main-background p-4 text-sm text-secondary-text">
                                    No seller reviews yet.
                                </p>
                            )}
                        </div>
                    </section>
                </div>
                {!!related.length && (
                    <section className="mt-7">
                        <h2 className="text-xl font-bold">Related Products</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((item, index) => (
                                <Link
                                    href={`/listings/${item._id}`}
                                    key={item._id}
                                    className="overflow-hidden rounded-2xl border border-border-subtle bg-white p-2"
                                >
                                    <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                                        {(item.images?.[0] || fallbackImage).startsWith('data:') ? (
                                            <Image
                                                src={item.images?.[0] || fallbackImage}
                                                alt=""
                                                fill
                                                unoptimized
                                                sizes="25vw"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <Image
                                                src={
                                                    item.images?.[0] ||
                                                    `/images/home/image_${index + 1}.webp`
                                                }
                                                alt=""
                                                fill
                                                sizes="25vw"
                                                className="object-cover"
                                            />
                                        )}
                                    </div>
                                    <p className="mt-3 line-clamp-1 px-1 text-sm font-medium">
                                        {item.title}
                                    </p>
                                    <p className="px-1 pb-2 text-sm font-bold text-primary">
                                        {money(item.price)}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
