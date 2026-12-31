'use client';

import Link from 'next/link';
import { useState, type PointerEvent } from 'react';
import { ListingCard, SaveButton } from '@/components/listings/ListingCard';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState, Skeleton } from '@/components/ui/feedback';
import { Avatar, Photo } from '@/components/ui/media';
import { Breadcrumb } from '@/components/ui/page-intro';
import { Panel } from '@/components/ui/panel';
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
    const isVerified = seller?.sellerStatus === 'approved';
    const before = Number(listing.previousPrice) || 0;
    const saving = before > listing.price ? Math.round((1 - listing.price / before) * 100) : 0;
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
                                      `/categories/${encodeURIComponent(category._id)}`,
                                  ] as [string, string],
                              ]
                            : []),
                    ]}
                    current={listing.title}
                />
                <div className="mt-lg grid items-start gap-xl lg:grid-cols-[1.44fr_1fr]">
                    <Gallery images={listing.images} title={listing.title}>
                        {listing.isFeatured && (
                            <span className="absolute left-4 top-4 rounded-full bg-soft-peach px-4 py-1.5 font-label text-label-md font-semibold">
                                Featured
                            </span>
                        )}
                    </Gallery>
                    <section className="rounded-card border border-border-subtle bg-white-surface p-lg shadow-[0_8px_30px_rgba(41,60,53,0.05)] lg:p-xl">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-soft-mint px-4 py-1 font-label text-label-md">
                                {conditionLabel(listing.condition)}
                            </span>
                            {category && (
                                <span className="rounded-full bg-soft-peach px-4 py-1 font-label text-label-md">
                                    {category.name}
                                </span>
                            )}
                            <span className="ml-auto text-label-md font-normal text-body-muted">
                                Listed {shortDate(listing.createdAt)}
                            </span>
                        </div>
                        <h1 className="mt-md font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                            {listing.title}
                        </h1>
                        <p className="mt-3 flex flex-wrap items-center gap-3 border-b border-border-subtle pb-md">
                            <span className="font-headline text-headline-lg-mobile tabular-nums text-primary lg:text-headline-lg">
                                {money(listing.price)}
                            </span>
                            {saving > 0 && (
                                <>
                                    <s className="text-body-lg tabular-nums text-body-muted">
                                        {money(listing.previousPrice)}
                                    </s>
                                    <span className="rounded-full bg-soft-mint px-3 py-1 font-label text-label-md">
                                        Save {saving}%
                                    </span>
                                </>
                            )}
                        </p>
                        <p className="mt-md grid grid-cols-2 gap-3 text-label-lg font-medium">
                            <span className="flex items-center gap-2">
                                <Icon name="pin" className="size-4 shrink-0 text-primary" />
                                {listing.location}
                            </span>
                            <span className="flex items-center gap-2">
                                <Icon name="eye" className="size-4 shrink-0 text-primary" />
                                {count(listing.views)} views
                            </span>
                        </p>
                        <div className="mt-lg flex flex-wrap gap-2">
                            {isOwn ? (
                                <ButtonLink
                                    href={`/dashboard/seller/listings/${listing._id}/edit`}
                                    size="lg"
                                    className="flex-1"
                                >
                                    Edit Your Listing
                                </ButtonLink>
                            ) : user?.role === 'admin' ? (
                                <ButtonLink
                                    href={`/dashboard/admin/listings/${listing._id}`}
                                    size="lg"
                                    className="flex-1"
                                >
                                    Open in Admin Console
                                </ButtonLink>
                            ) : (
                                <>
                                    <ButtonLink
                                        href={`/checkout/${listing._id}`}
                                        size="lg"
                                        className="flex-1"
                                    >
                                        <Icon name="bag" className="size-4" />
                                        Buy Now
                                    </ButtonLink>
                                    <SaveButton
                                        listingId={listing._id}
                                        title={listing.title}
                                        isWide
                                    />
                                </>
                            )}
                        </div>
                        <p className="mt-lg flex gap-3 rounded-media border border-border-subtle bg-light-green-surface p-md text-label-md font-normal text-body-muted">
                            <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-primary" />
                            <span>
                                <strong className="block text-label-lg text-primary-text">
                                    Bechedaw Buyer Protection
                                </strong>
                                Your payment is held securely until you confirm delivery.
                            </span>
                        </p>
                        <div className="mt-lg flex flex-wrap items-center gap-3 border-t border-border-subtle pt-md">
                            <Avatar
                                name={sellerName}
                                image={seller?.image}
                                className="size-12 text-title-md"
                            />
                            <div className="min-w-0 flex-1 basis-40">
                                <h2 className="flex items-center gap-1.5 font-title text-title-md">
                                    <span className="truncate">{sellerName}</span>
                                    {isVerified && (
                                        <Icon name="badge" className="size-4 shrink-0 text-primary" />
                                    )}
                                </h2>
                                <p className="text-label-md font-normal text-body-muted">
                                    {sellerReviewCount
                                        ? `${sellerRating.toFixed(1)} ★ (${count(sellerReviewCount)} ${sellerReviewCount === 1 ? 'review' : 'reviews'})`
                                        : 'No reviews yet'}
                                    {isVerified && ' · Verified Seller'}
                                </p>
                            </div>
                            <ButtonLink
                                href={`/explore?seller=${encodeURIComponent(listing.sellerId)}`}
                                variant="secondary"
                                size="sm"
                            >
                                View Items
                            </ButtonLink>
                        </div>
                    </section>
                </div>
                <div className="mt-xl grid items-start gap-xl lg:grid-cols-[1.44fr_1fr]">
                    <div className="grid gap-xl">
                        <Panel title="Product Description" className="lg:p-xl">
                            <p className="whitespace-pre-line text-body-md text-body-muted">
                                {listing.description}
                            </p>
                        </Panel>
                        <Panel title="Specifications" className="lg:p-xl">
                            <dl className="grid gap-x-lg text-body-md sm:grid-cols-2">
                                {[
                                    ['Condition', conditionLabel(listing.condition)],
                                    ['Category', category?.name ?? 'Other'],
                                    ['Location', listing.location],
                                    ['Listed on', shortDate(listing.createdAt)],
                                ].map(([label, text]) => (
                                    <div
                                        key={label}
                                        className="flex justify-between gap-3 border-b border-border-subtle py-3"
                                    >
                                        <dt className="text-body-muted">{label}</dt>
                                        <dd className="text-right font-semibold">{text}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Panel>
                    </div>
                    <div className="grid gap-xl">
                        <Panel
                            title={`Seller Reviews${sellerReviewCount ? ` (${count(sellerReviewCount)})` : ''}`}
                            className="lg:p-xl"
                        >
                            {reviews.length ? (
                                <ul className="grid gap-md">
                                    {reviews.map((review) => (
                                        <li
                                            key={review._id}
                                            className="rounded-media border border-border-subtle bg-main-background p-md"
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-title text-label-lg">
                                                    {review.reviewerName}
                                                </span>
                                                <span
                                                    aria-label={`${review.rating} out of 5 stars`}
                                                    role="img"
                                                    className="text-label-md font-semibold text-primary"
                                                >
                                                    {review.rating.toFixed(1)} ★
                                                </span>
                                            </div>
                                            <p className="mt-1 text-body-md text-body-muted">
                                                {review.comment}
                                            </p>
                                            <p className="mt-1 text-label-sm text-body-muted">
                                                {shortDate(review.createdAt)}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="rounded-media bg-light-green-surface p-lg text-center text-body-md text-body-muted">
                                    This seller has no reviews yet.
                                </p>
                            )}
                        </Panel>
                        {seller?.businessDescription && (
                            <Panel title="About the Seller" className="lg:p-xl">
                                <p className="text-body-md text-body-muted">
                                    {seller.businessDescription}
                                </p>
                                <p className="mt-3 text-label-md text-body-muted">
                                    {count(sellerSales)} completed{' '}
                                    {sellerSales === 1 ? 'sale' : 'sales'}
                                    {seller.createdAt &&
                                        ` · Member since ${new Date(seller.createdAt).getFullYear()}`}
                                </p>
                            </Panel>
                        )}
                    </div>
                </div>
                {related.length > 0 && (
                    <section className="mt-2xl">
                        <div className="mb-lg flex items-end justify-between gap-3">
                            <h2 className="font-headline text-headline-md-mobile">Related Products</h2>
                            <Link
                                href={category ? `/categories/${encodeURIComponent(category._id)}` : '/explore'}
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

/** The large photo follows the pointer when it is zoomed. A tap or click turns the zoom on and off. */
function Gallery({
    images,
    title,
    children,
}: {
    images: string[];
    title: string;
    children?: React.ReactNode;
}) {
    const [active, setActive] = useState(0);
    const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
    const follow = (event: PointerEvent<HTMLButtonElement>) => {
        const box = event.currentTarget.getBoundingClientRect();
        return {
            x: ((event.clientX - box.left) / box.width) * 100,
            y: ((event.clientY - box.top) / box.height) * 100,
        };
    };
    return (
        <section aria-label="Photos" className="min-w-0">
            <div className="rounded-card border border-border-subtle bg-white-surface p-sm shadow-[0_8px_30px_rgba(41,60,53,0.05)]">
                <button
                    type="button"
                    aria-pressed={Boolean(zoom)}
                    aria-label={zoom ? 'Zoom out' : 'Zoom in on this photo'}
                    onPointerMove={(event) => {
                        if (event.pointerType === 'mouse') setZoom(follow(event));
                    }}
                    onPointerLeave={(event) => {
                        if (event.pointerType === 'mouse') setZoom(null);
                    }}
                    onClick={() => setZoom(zoom ? null : { x: 50, y: 50 })}
                    className="relative block aspect-4/3 w-full cursor-zoom-in overflow-hidden rounded-media bg-soft-mint"
                >
                    <span
                        className="absolute inset-0 transition-transform duration-card-hover"
                        style={
                            zoom
                                ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` }
                                : undefined
                        }
                    >
                        <Photo
                            src={images[active]}
                            alt={title}
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            preload
                        />
                    </span>
                    {children}
                    {!zoom && (
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-btn bg-white-surface px-4 py-2 font-label text-label-md shadow-sm">
                            <Icon name="zoom" className="size-4 text-primary" />
                            Hover or tap to zoom
                        </span>
                    )}
                </button>
            </div>
            {images.length > 1 && (
                <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            type="button"
                            aria-label={`Show photo ${index + 1}`}
                            aria-pressed={index === active}
                            onClick={() => setActive(index)}
                            className={`rounded-media border-2 bg-white-surface p-1 transition-colors ${index === active ? 'border-primary' : 'border-border-subtle hover:border-primary/60'}`}
                        >
                            <span className="relative block aspect-4/3 overflow-hidden rounded-xl">
                                <Photo src={image} alt="" sizes="180px" />
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </section>
    );
}
