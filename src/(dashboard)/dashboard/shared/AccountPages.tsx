'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { ListingCard } from '@/components/listings/ListingCard';
import { Button, ButtonLink } from '@/components/ui/button';
import {
    BlockSkeleton,
    EmptyState,
    ErrorState,
    ListingGridSkeleton,
} from '@/components/ui/feedback';
import { Avatar } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { Panel, Stars } from '@/components/ui/panel';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { useTable } from '@/hooks/use-table';
import { shortDate } from '@/lib/format';
import { compressImage } from '@/lib/images';
import type { ListingCardData } from '@/lib/types';
import { useSession } from '@/providers/session';
import { apiSend } from '@/services/api';
import { DashboardPage } from './Shell';

export function WishlistPage() {
    const { data, error, reload } = useApi<{ data: ListingCardData[] }>('/api/wishlist');
    const { saved } = useSession();
    // An item disappears as soon as its heart is switched off.
    const items = data?.data.filter((item) => saved.includes(item._id));
    return (
        <DashboardPage title="Wishlist" badge={items?.length ? `${items.length} saved` : undefined}>
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : !items ? (
                <ListingGridSkeleton count={4} className="sm:grid-cols-2 xl:grid-cols-4" />
            ) : items.length ? (
                <>
                    <p className="mb-lg text-body-md text-body-muted">
                        We notify you when the price of a saved item drops.
                    </p>
                    <div className="grid gap-lg sm:grid-cols-2 xl:grid-cols-4">
                        {items.map((item) => (
                            <ListingCard key={item._id} listing={item} />
                        ))}
                    </div>
                </>
            ) : (
                <EmptyState
                    icon="heart"
                    title="Your wishlist is empty"
                    action={<ButtonLink href="/explore">Browse Listings</ButtonLink>}
                >
                    Select the heart on any item to save it here.
                </EmptyState>
            )}
        </DashboardPage>
    );
}

type MyReview = {
    _id: string;
    orderId: string;
    listingTitle?: string;
    rating: number;
    comment: string;
    createdAt: string;
};

export function ReviewsPage() {
    const table = useTable<MyReview>('/api/reviews/mine');
    return (
        <DashboardPage title="My Reviews">
            {table.error ? (
                <ErrorState message={table.error} onRetry={table.reload} />
            ) : !table.rows ? (
                <BlockSkeleton blocks={3} />
            ) : table.rows.length ? (
                <ul className="grid gap-lg md:grid-cols-2">
                    {table.rows.map((review) => (
                        <li
                            key={review._id}
                            className="flex flex-col rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Stars rating={review.rating} />
                                <span className="text-label-lg font-normal text-body-muted">
                                    {shortDate(review.createdAt)}
                                </span>
                            </div>
                            <p className="mt-3 flex-1 text-body-md">{review.comment}</p>
                            <Link
                                href={`/dashboard/orders/${review.orderId}`}
                                className="mt-3 border-t border-border-subtle pt-3 text-label-lg text-primary hover:underline"
                            >
                                {review.listingTitle ?? 'View order'}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState icon="star" title="You have not written a review yet">
                    You can review an order after it is delivered.
                </EmptyState>
            )}
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}

type Profile = {
    name: string;
    email: string;
    image: string | null;
    phone: string;
    address: string;
    role: string;
    businessName: string;
    businessDescription: string;
};

export function ProfilePage() {
    const { data, error, reload } = useApi<{ data: Profile }>('/api/profile');
    return (
        <DashboardPage title="Profile Settings">
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : data ? (
                <ProfileForm profile={data.data} />
            ) : (
                <BlockSkeleton />
            )}
        </DashboardPage>
    );
}

function ProfileForm({ profile }: { profile: Profile }) {
    const { refresh } = useSession();
    const { busy, run } = useAction();
    const [image, setImage] = useState(profile.image);
    const [name, setName] = useState(profile.name);
    const isSeller = profile.role === 'seller';
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const fields = Object.fromEntries(new FormData(event.currentTarget));
        await run(async () => {
            await apiSend('PUT', '/api/profile', {
                ...fields,
                // Send the picture only when it changed.
                ...(image === profile.image ? {} : { image: image ?? '' }),
            });
            await refresh();
        }, 'Profile saved.');
    }
    return (
        <form onSubmit={submit} className="grid max-w-3xl gap-lg">
            <Panel title="Personal Details">
                <div className="flex flex-wrap items-center gap-md">
                    <Avatar name={name} image={image} className="size-20 text-headline-md-mobile" />
                    <div className="flex flex-wrap gap-3">
                        <label className="inline-flex h-11 cursor-pointer items-center rounded-btn border border-border-subtle px-6 font-label text-label-lg transition-colors focus-within:border-primary hover:border-primary hover:bg-soft-mint">
                            Change Picture
                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="sr-only"
                                onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    event.target.value = '';
                                    if (file)
                                        void run(async () =>
                                            setImage(await compressImage(file, 400, 200_000)),
                                        );
                                }}
                            />
                        </label>
                        {image && (
                            <Button variant="ghost" onClick={() => setImage(null)}>
                                Remove Picture
                            </Button>
                        )}
                    </div>
                </div>
                <div className="mt-lg grid gap-md sm:grid-cols-2">
                    <label className="font-label text-label-lg">
                        Full name
                        <input
                            required
                            name="name"
                            minLength={2}
                            maxLength={100}
                            autoComplete="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className="font-label text-label-lg">
                        Email address
                        <input
                            disabled
                            value={profile.email}
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className="font-label text-label-lg">
                        Phone number
                        <input
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            maxLength={20}
                            defaultValue={profile.phone}
                            placeholder="01XXXXXXXXX"
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className="font-label text-label-lg">
                        Address
                        <input
                            name="address"
                            autoComplete="street-address"
                            maxLength={250}
                            defaultValue={profile.address}
                            placeholder="House, road, area, city"
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                </div>
            </Panel>
            {isSeller && (
                <Panel title="Business Details" description="Buyers see this on your listings.">
                    <div className="grid gap-md">
                        <label className="font-label text-label-lg">
                            Business name
                            <input
                                required
                                name="businessName"
                                minLength={2}
                                maxLength={120}
                                defaultValue={profile.businessName || profile.name}
                                className="field mt-1.5 font-normal"
                            />
                        </label>
                        <label className="font-label text-label-lg">
                            Business description
                            <textarea
                                name="businessDescription"
                                maxLength={1500}
                                rows={4}
                                defaultValue={profile.businessDescription}
                                className="field mt-1.5 font-normal"
                            />
                        </label>
                    </div>
                </Panel>
            )}
            <Button type="submit" busy={busy} className="justify-self-start">
                Save Changes
            </Button>
        </form>
    );
}
