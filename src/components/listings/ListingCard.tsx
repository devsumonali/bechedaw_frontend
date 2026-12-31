'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/shared/icon';
import { buttonClass } from '@/components/ui/button';
import { Photo } from '@/components/ui/media';
import { conditionLabel, money } from '@/lib/format';
import type { ListingCardData } from '@/lib/types';
import { useSession } from '@/providers/session';

export function SaveButton({
    listingId,
    title,
    isWide = false,
}: {
    listingId: string;
    title: string;
    /** Shows the word beside the heart. */
    isWide?: boolean;
}) {
    const router = useRouter();
    const { user, saved, toggleSaved } = useSession();
    const isSaved = saved.includes(listingId);
    // Admin accounts manage the marketplace and do not shop, so they have no wishlist.
    if (user?.role === 'admin') return null;
    return (
        <button
            type="button"
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
            onClick={() => {
                if (user) void toggleSaved(listingId);
                else router.push(`/login?next=${encodeURIComponent(`/listings/${listingId}`)}`);
            }}
            className={
                isWide
                    ? buttonClass({ variant: 'secondary', size: 'lg' })
                    : `grid size-10 place-items-center rounded-full border border-border-subtle bg-white-surface/95 shadow-sm transition-colors hover:text-primary ${isSaved ? 'text-primary' : 'text-primary-text'}`
            }
        >
            <Icon
                name="heart"
                className={`size-4 ${isSaved ? 'text-primary' : ''}`}
                fill={isSaved ? 'currentColor' : 'none'}
            />
            {isWide && (isSaved ? 'Saved' : 'Save')}
        </button>
    );
}

export function ListingCard({
    listing,
    isWide = false,
}: {
    listing: ListingCardData;
    isWide?: boolean;
}) {
    const href = `/listings/${listing._id}`;
    const isSold = listing.status === 'sold';
    return (
        <article
            className={`group flex h-full gap-md rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_8px_30px_rgba(41,60,53,0.05)] transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_16px_40px_rgba(22,133,107,0.09)] ${isWide ? 'flex-col sm:flex-row' : 'flex-col'}`}
        >
            <div
                className={`relative aspect-4/3 shrink-0 overflow-hidden rounded-media bg-soft-mint ${isWide ? 'w-full sm:w-60' : 'w-full'}`}
            >
                <Photo
                    src={listing.image}
                    alt={listing.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-card-hover group-hover:scale-105"
                />
                {(isSold || listing.isFeatured) && (
                    <span
                        className={`absolute left-sm top-sm rounded-full px-sm py-xs font-label text-label-sm font-semibold text-primary-text ${isSold ? 'bg-white-surface' : 'bg-soft-peach'}`}
                    >
                        {isSold ? 'Sold' : 'Featured'}
                    </span>
                )}
                <div className="absolute right-sm top-sm">
                    <SaveButton listingId={listing._id} title={listing.title} />
                </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-xs">
                    <span className="rounded-full bg-soft-mint px-sm py-xs font-label text-label-sm text-primary-text">
                        {conditionLabel(listing.condition)}
                    </span>
                    <span className="truncate font-label text-label-sm text-body-muted">
                        {listing.category}
                    </span>
                </div>
                <h3 className="mt-sm line-clamp-2 font-title text-title-md text-primary-text">
                    <Link href={href} className="hover:text-primary">
                        {listing.title}
                    </Link>
                </h3>
                <p className="mt-xs line-clamp-2 font-body text-label-lg font-normal text-body-muted">
                    {listing.description}
                </p>
                <div className="mt-auto pt-md">
                    <div className="flex flex-wrap items-baseline gap-x-sm border-t border-border-subtle pt-sm">
                        <span className="font-title text-title-lg tabular-nums text-primary">
                            {money(listing.price)}
                        </span>
                        {Number(listing.previousPrice) > listing.price && (
                            <span className="font-label text-label-md tabular-nums text-body-muted">
                                <span className="sr-only">Previous price </span>
                                <s>{money(listing.previousPrice)}</s>
                            </span>
                        )}
                    </div>
                    <div className="mt-xs flex items-center justify-between gap-sm font-label text-label-sm text-body-muted">
                        <span className="inline-flex min-w-0 items-center gap-xs">
                            <Icon name="pin" className="size-3.5 shrink-0 text-primary" />
                            <span className="truncate">{listing.location}</span>
                        </span>
                        {listing.sellerReviewCount > 0 && (
                            <span
                                className="inline-flex shrink-0 items-center gap-xs text-primary-text"
                                title={`Seller rating from ${listing.sellerReviewCount} reviews`}
                            >
                                <Icon name="star-filled" className="size-3.5 text-warm-coral" />
                                {listing.sellerRating.toFixed(1)}
                            </span>
                        )}
                    </div>
                    <Link
                        href={href}
                        className={buttonClass(
                            { variant: 'secondary' },
                            `mt-md w-full ${isWide ? 'sm:w-auto' : ''}`,
                        )}
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </article>
    );
}
