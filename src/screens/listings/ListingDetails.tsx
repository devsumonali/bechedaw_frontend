'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ListingCard, SaveButton } from '@/components/listings/ListingCard';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState, Skeleton } from '@/components/ui/feedback';
import { Avatar, Photo } from '@/components/ui/media';
import { Breadcrumb } from '@/components/ui/page-intro';
import { Details, Panel, Stars } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { conditionLabel, count, money, shortDate } from '@/lib/format';
import type { ListingCardData } from '@/lib/types';
import { useSession } from '@/providers/session';

type Detail = {
    listing: {
        _id: string;
        title: string;
        description: string;
        images: string[];
        price: number;
        previousPrice?: number;
        condition: string;
        location: string;
        sellerId: string;
        views: number;
        isFeatured?: boolean;
        createdAt: string;
    };
    seller?: {
        name?: string;
        image?: string;
        businessName?: string;
        businessDescription?: string;
        sellerStatus?: string;
        createdAt?: string;
    };
    category?: { _id: string; name: string };
    reviews: Array<{
        _id: string;
        rating: number;
        comment: string;
        reviewerName: string;
        createdAt: string;
    }>;
    related: ListingCardData[];
    sellerRating: number;
    sellerReviewCount: number;
    sellerSales: number;
};

export function ListingDetails({ id }: { id: string }) {
    const { data, error } = useApi<{ data: Detail }>(`/api/listings/${encodeURIComponent(id)}`);
    const { user } = useSession();
    const [active, setActive] = useState(0);
    if (error)
        return (
            <main className="mx-auto min-h-[65vh] max-w-3xl px-lg py-3xl">
                <EmptyState
                    icon="tag"
                    title="Listing unavailable"
                    action={<ButtonLink href="/explore">Browse Listings</ButtonLink>}
                >
                    {error}
                </EmptyState>
            </main>
        );
    if (!data)
        return (
            <main
                role="status"
                aria-label="Loading listing"
                className="mx-auto grid min-h-[65vh] max-w-container-max gap-xl px-lg py-2xl lg:grid-cols-[1.3fr_1fr] lg:px-xl"
            >
                <Skeleton className="aspect-4/3 rounded-card" />
                <div className="space-y-4">
                    <Skeleton className="h-8 w-28" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-40 w-full" />
                    <Skeleton className="h-14 w-full rounded-btn" />
                </div>
            </main>
        );

    const { listing, seller, category, reviews, related } = data.data;
    const { sellerRating, sellerReviewCount, sellerSales } = data.data;
    const sellerName = seller?.businessName || seller?.name || 'Bechedaw seller';
    const isOwn = user?.id === listing.sellerId;
    return (
        <main className="bg-main-background pb-3xl pt-lg">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <Breadcrumb
                    trail={[
                        ['Browse Listings', '/explore'],
                        ...(category
                            ? [
                                  [
                                      category.name,
                                      `/explore?category=${encodeURIComponent(category._id)}`,
                                  ] as [string, string],
                              ]
                            : []),
                    ]}
                    current={listing.title}
                />
                <div className="mt-lg grid items-start gap-xl lg:grid-cols-[1.3fr_1fr]">
                    <section aria-label="Photos">
                        <div className="relative aspect-4/3 overflow-hidden rounded-card border border-border-subtle bg-white-surface">
                            <Photo
                                src={listing.images[active]}
                                alt={listing.title}
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                preload
                            />
                            {listing.isFeatured && (
                                <span className="absolute left-4 top-4 rounded-full bg-warm-coral px-4 py-1.5 font-label text-label-md font-semibold">
                                    Featured
                                </span>
                            )}
                        </div>
                        {listing.images.length > 1 && (
                            <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                                {listing.images.map((image, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        aria-label={`Show photo ${index + 1}`}
                                        aria-pressed={index === active}
                                        onClick={() => setActive(index)}
                                        className={`relative aspect-square overflow-hidden rounded-media border-2 bg-white-surface transition-colors ${index === active ? 'border-primary' : 'border-border-subtle hover:border-primary/60'}`}
                                    >
                                        <Photo src={image} alt="" sizes="110px" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </section>
                    <section className="rounded-card border border-border-subtle bg-white-surface p-lg lg:p-xl">
                        <div className="flex items-center justify-between gap-3">
                            <span className="rounded-full bg-soft-mint px-4 py-1.5 font-label text-label-md font-semibold text-primary-hover">
                                {conditionLabel(listing.condition)}
                            </span>
                            <SaveButton listingId={listing._id} title={listing.title} />
                        </div>
                        <h1 className="mt-4 font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                            {listing.title}
                        </h1>
                        <p className="mt-3 flex flex-wrap items-baseline gap-3">
                            <span className="font-headline text-headline-lg-mobile tabular-nums text-primary">
                                {money(listing.price)}
                            </span>
                            {Number(listing.previousPrice) > listing.price && (
                                <s className="text-title-lg font-normal tabular-nums text-body-muted">
                                    {money(listing.previousPrice)}
                                </s>
                            )}
                        </p>
                        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-body-md text-body-muted">
                            <span className="inline-flex items-center gap-1.5">
                                <Icon name="pin" className="size-4 text-primary" />
                                {listing.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Icon name="clock" className="size-4 text-primary" />
                                Listed {shortDate(listing.createdAt)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Icon name="eye" className="size-4 text-primary" />
                                {count(listing.views)} views
                            </span>
                        </p>
                        {isOwn ? (
                            <ButtonLink
                                href={`/dashboard/seller/listings/${listing._id}/edit`}
                                size="lg"
                                className="mt-6 w-full"
                            >
                                Edit Your Listing
                            </ButtonLink>
                        ) : user?.role === 'admin' ? (
                            <ButtonLink
                                href={`/dashboard/admin/listings/${listing._id}`}
                                size="lg"
                                className="mt-6 w-full"
                            >
                                Open in Admin Console
                            </ButtonLink>
                        ) : (
                            <ButtonLink
                                href={`/checkout/${listing._id}`}
                                size="lg"
                                className="mt-6 w-full"
                            >
                                Buy Now
                            </ButtonLink>
                        )}
                        <p className="mt-4 flex gap-3 rounded-media bg-light-green-surface p-4 text-label-lg font-normal text-body-muted">
                            <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-primary" />
                            <span>
                                <strong className="block text-primary-text">Buyer protection</strong>
                                We hold your payment until you confirm that the item arrived.
                            </span>
                        </p>
                        <div className="mt-5 border-t border-border-subtle pt-5">
                            <div className="flex items-center gap-3">
                                <Avatar
                                    name={sellerName}
                                    image={seller?.image}
                                    className="size-12 text-title-md"
                                />
                                <div className="min-w-0">
                                    <h2 className="truncate font-title text-title-md">{sellerName}</h2>
                                    <p className="text-label-lg font-normal text-body-muted">
                                        {seller?.sellerStatus === 'approved'
                                            ? 'Verified seller'
                                            : 'Seller'}
                                        {seller?.createdAt &&
                                            ` since ${new Date(seller.createdAt).getFullYear()}`}
                                    </p>
                                </div>
                            </div>
                            {seller?.businessDescription && (
                                <p className="mt-3 text-body-md text-body-muted">
                                    {seller.businessDescription}
                                </p>
                            )}
                            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-label-lg">
                                {sellerReviewCount ? (
                                    <span className="inline-flex items-center gap-1.5">
                                        <Icon name="star-filled" className="size-4 text-warm-coral" />
                                        {sellerRating.toFixed(1)} ({count(sellerReviewCount)}{' '}
                                        {sellerReviewCount === 1 ? 'review' : 'reviews'})
                                    </span>
                                ) : (
                                    <span className="font-normal text-body-muted">
                                        No reviews yet
                                    </span>
                                )}
                                <span>{count(sellerSales)} completed sales</span>
                            </p>
                        </div>
                    </section>
                </div>
                <div className="mt-xl grid items-start gap-xl lg:grid-cols-[1.3fr_1fr]">
                    <div className="grid gap-xl">
                        <Panel title="Description">
                            <p className="whitespace-pre-line text-body-lg text-body-muted">
                                {listing.description}
                            </p>
                        </Panel>
                        <Panel title="Seller Reviews">
                            {reviews.length ? (
                                <ul className="divide-y divide-border-subtle">
                                    {reviews.map((review) => (
                                        <li key={review._id} className="py-4 first:pt-0 last:pb-0">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="font-title text-title-md">
                                                    {review.reviewerName}
                                                </span>
                                                <Stars rating={review.rating} />
                                            </div>
                                            <p className="mt-2 text-body-md text-body-muted">
                                                {review.comment}
                                            </p>
                                            <p className="mt-1 text-label-md font-normal text-body-muted">
                                                {shortDate(review.createdAt)}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-body-md text-body-muted">
                                    This seller has no reviews yet.
                                </p>
                            )}
                        </Panel>
                    </div>
                    <Panel title="Item Details">
                        <Details
                            items={[
                                ['Condition', conditionLabel(listing.condition)],
                                ['Category', category?.name ?? 'Other'],
                                ['Location', listing.location],
                                ['Listed on', shortDate(listing.createdAt)],
                            ]}
                        />
                    </Panel>
                </div>
                {related.length > 0 && (
                    <section className="mt-2xl">
                        <div className="mb-lg flex items-end justify-between gap-3">
                            <h2 className="font-headline text-headline-md-mobile">Similar Items</h2>
                            <Link
                                href={`/explore?category=${encodeURIComponent(category?._id ?? '')}`}
                                className="font-label text-label-lg text-primary hover:underline"
                            >
                                See more
                            </Link>
                        </div>
                        <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((item) => (
                                <ListingCard key={item._id} listing={item} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
