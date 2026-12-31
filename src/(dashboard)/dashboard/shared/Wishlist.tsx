'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SaveButton } from '@/components/listings/ListingCard';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { EmptyState, ErrorState, ListingGridSkeleton } from '@/components/ui/feedback';
import { FilterSelect } from '@/components/ui/filters';
import { Photo } from '@/components/ui/media';
import { useApi } from '@/hooks/use-api';
import { conditionLabel, money } from '@/lib/format';
import type { ListingCardData } from '@/lib/types';
import { useSession } from '@/providers/session';
import { DashboardPage } from './Shell';

const isCheaper = (item: ListingCardData) => Number(item.previousPrice) > item.price;
const grid = 'sm:grid-cols-2 xl:grid-cols-3';

export function WishlistPage() {
    const { data, error, reload } = useApi<{ data: ListingCardData[] }>('/api/wishlist');
    const { saved } = useSession();
    const [sort, setSort] = useState('saved');
    // An item disappears as soon as its heart is switched off.
    const items = data?.data.filter((item) => saved.includes(item._id));
    const dropped = items?.filter(isCheaper).length ?? 0;
    items?.sort((a, b) =>
        sort === 'low'
            ? a.price - b.price
            : sort === 'high'
              ? b.price - a.price
              : sort === 'dropped'
                ? Number(isCheaper(b)) - Number(isCheaper(a))
                : saved.indexOf(b._id) - saved.indexOf(a._id),
    );
    return (
        <DashboardPage
            title="Saved Wishlist"
            action={<ButtonLink href="/explore">Browse More</ButtonLink>}
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : !items ? (
                <ListingGridSkeleton count={3} className={grid} />
            ) : items.length ? (
                <>
                    <div className="mb-lg flex flex-wrap items-center justify-between gap-3">
                        <p className="text-body-md text-body-muted">
                            <strong className="text-primary-text">
                                {items.length} saved {items.length === 1 ? 'item' : 'items'}
                            </strong>{' '}
                            •{' '}
                            {dropped
                                ? `${dropped} dropped in price`
                                : 'We notify you when a price drops'}
                        </p>
                        <FilterSelect
                            label="Sort saved items"
                            value={sort}
                            options={[
                                ['saved', 'Recently saved'],
                                ['dropped', 'Price drops first'],
                                ['low', 'Price: low to high'],
                                ['high', 'Price: high to low'],
                            ]}
                            onChange={setSort}
                        />
                    </div>
                    <ul className={`grid gap-lg ${grid}`}>
                        {items.map((item) => (
                            <WishlistCard key={item._id} item={item} />
                        ))}
                    </ul>
                </>
            ) : (
                <EmptyState
                    icon="heart"
                    title="Your Wishlist is Empty"
                    action={<ButtonLink href="/explore">Explore Marketplace</ButtonLink>}
                >
                    Tap the heart on any item to save it here and get price-drop alerts.
                </EmptyState>
            )}
        </DashboardPage>
    );
}

function WishlistCard({ item }: { item: ListingCardData }) {
    const { toggleSaved } = useSession();
    const href = `/listings/${item._id}`;
    const isSold = item.status === 'sold';
    const label = isSold ? 'Sold' : isCheaper(item) ? 'Price Dropped' : '';
    return (
        <li className="flex flex-col rounded-card border border-border-subtle bg-white-surface p-md">
            <div className="relative aspect-4/3 overflow-hidden rounded-media bg-soft-mint">
                <Photo src={item.image} alt="" sizes="(max-width: 640px) 100vw, 33vw" />
                {label && (
                    <span
                        className={`absolute left-sm top-sm rounded-full px-3 py-1 text-label-sm font-semibold ${isSold ? 'bg-white-surface' : 'bg-soft-peach'}`}
                    >
                        {label}
                    </span>
                )}
                <div className="absolute right-sm top-sm">
                    <SaveButton listingId={item._id} title={item.title} />
                </div>
            </div>
            <p className="mt-md text-label-md font-normal text-body-muted">
                {conditionLabel(item.condition)} • {item.location}
            </p>
            <h2 className="mt-0.5 line-clamp-2 font-title text-title-md">
                <Link href={href} className="hover:text-primary">
                    {item.title}
                </Link>
            </h2>
            <p className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="font-title text-title-lg tabular-nums">{money(item.price)}</span>
                {isCheaper(item) && (
                    <s className="text-label-md tabular-nums text-body-muted">
                        {money(item.previousPrice)}
                    </s>
                )}
            </p>
            <div className="mt-auto flex gap-2 pt-md">
                {isSold ? (
                    <Button disabled variant="secondary" className="flex-1">
                        Sold
                    </Button>
                ) : (
                    <ButtonLink href={`/checkout/${item._id}`} className="flex-1">
                        Buy Now
                    </ButtonLink>
                )}
                <Button
                    variant="secondary"
                    size="icon-md"
                    aria-label={`Remove ${item.title} from wishlist`}
                    onClick={() => void toggleSaved(item._id)}
                >
                    <Icon name="trash" className="size-4" />
                </Button>
            </div>
        </li>
    );
}
