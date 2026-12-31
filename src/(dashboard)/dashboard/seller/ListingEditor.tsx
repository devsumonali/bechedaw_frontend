'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { BlockSkeleton, EmptyState, ErrorState } from '@/components/ui/feedback';
import { ImageUpload } from '@/components/ui/image-upload';
import { Panel } from '@/components/ui/panel';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { conditions } from '@/lib/format';
import { locationGroups } from '@/lib/locations';
import type { Category } from '@/lib/types';
import { apiSend } from '@/services/api';
import { DashboardPage } from '../shared/Shell';

type Listing = {
    _id: string;
    title: string;
    description: string;
    price: number;
    categoryId: string;
    condition: string;
    location: string;
    images: string[];
    status: string;
    rejectionReason?: string;
    isLocked?: boolean;
    isPaused?: boolean;
};

const listPath = '/dashboard/seller/listings';
const MAX_PHOTOS = 6;

export function ListingEditor({ id }: { id?: string }) {
    const listing = useApi<{ data: Listing }>(
        id ? `/api/seller/listings/${encodeURIComponent(id)}` : null,
    );
    const categories = useApi<{ data: Category[] }>('/api/categories');
    const error = listing.error || categories.error;
    const isReady = categories.data && (!id || listing.data);
    const current = listing.data?.data;
    return (
        <DashboardPage
            title={id ? 'Edit Listing' : 'Create New Listing'}
            trail={id ? [['My Listings', listPath]] : []}
            badge={current?.status === 'approved' && (current.isPaused ? 'Paused' : 'Active on Marketplace')}
            action={
                <ButtonLink href={listPath} variant="secondary">
                    Cancel
                </ButtonLink>
            }
        >
            {error ? (
                <ErrorState
                    message={error}
                    onRetry={() => {
                        listing.reload();
                        categories.reload();
                    }}
                />
            ) : !isReady ? (
                <BlockSkeleton />
            ) : current && (current.isLocked || current.status === 'sold') ? (
                <EmptyState
                    icon="lock"
                    title="This listing is locked"
                    action={<ButtonLink href={listPath}>Back to My Listings</ButtonLink>}
                >
                    A buyer has ordered this item, so its details cannot change.
                </EmptyState>
            ) : (
                <ListingForm
                    listing={current}
                    categories={categories.data!.data}
                    onChange={listing.reload}
                />
            )}
        </DashboardPage>
    );
}

function ListingForm({
    listing,
    categories,
    onChange,
}: {
    listing?: Listing;
    categories: Category[];
    onChange: () => void;
}) {
    const router = useRouter();
    const { busy, run } = useAction();
    const [images, setImages] = useState(listing?.images ?? []);
    const path = `/api/seller/listings${listing ? `/${encodeURIComponent(listing._id)}` : ''}`;
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = Object.fromEntries(new FormData(event.currentTarget));
        const isSaved = await run(
            async () => {
                if (!images.length) throw new Error('Add at least one photo.');
                await apiSend(listing ? 'PUT' : 'POST', path, {
                    ...form,
                    price: Number(form.price),
                    images,
                });
            },
            listing ? 'Changes sent for review.' : 'Listing sent for review.',
        );
        if (isSaved) router.push(listPath);
    }
    async function togglePause() {
        const isPaused = !listing?.isPaused;
        const isDone = await run(
            () => apiSend('PATCH', `${path}/pause`, { isPaused }),
            isPaused ? 'Listing paused. Buyers cannot see it now.' : 'Your listing is live again.',
        );
        if (isDone) onChange();
    }
    const label = 'font-label text-label-lg';
    const field = 'field mt-1.5 bg-main-background! font-normal';
    const isKnownPlace =
        !listing?.location ||
        locationGroups.some((group) => group.options.some(([value]) => value === listing.location));
    return (
        <form onSubmit={submit} className="grid items-start gap-lg lg:grid-cols-12">
            <Panel
                title={listing ? 'Update Product Information' : 'Product Details'}
                className="lg:col-span-7"
            >
                {listing?.status === 'rejected' && listing.rejectionReason && (
                    <p role="status" className="mb-md rounded-media bg-soft-coral p-4 text-body-md">
                        <strong>Why it was rejected:</strong> {listing.rejectionReason}
                    </p>
                )}
                <div className="grid gap-md sm:grid-cols-2">
                    <label className={`${label} sm:col-span-2`}>
                        Product Title
                        <input
                            required
                            name="title"
                            minLength={5}
                            maxLength={120}
                            defaultValue={listing?.title}
                            placeholder="e.g., Apple MacBook Air M2 256GB Space Gray"
                            className={field}
                        />
                    </label>
                    <label className={label}>
                        Category
                        <select
                            required
                            name="categoryId"
                            defaultValue={listing?.categoryId ?? ''}
                            className={field}
                        >
                            <option value="" disabled>
                                Choose a category
                            </option>
                            {categories.map((category) => (
                                <option key={category._id} value={category._id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className={label}>
                        Condition
                        <select
                            required
                            name="condition"
                            defaultValue={listing?.condition ?? ''}
                            className={field}
                        >
                            <option value="" disabled>
                                Choose a condition
                            </option>
                            {conditions.map((condition) => (
                                <option key={condition.value} value={condition.value}>
                                    {condition.label}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className={label}>
                        Price (BDT ৳)
                        <input
                            required
                            name="price"
                            type="number"
                            min={10}
                            max={50_000_000}
                            step="0.01"
                            inputMode="decimal"
                            defaultValue={listing?.price}
                            placeholder="45000"
                            className={field}
                        />
                    </label>
                    <label className={label}>
                        Location
                        <select
                            required
                            name="location"
                            defaultValue={listing?.location ?? ''}
                            className={field}
                        >
                            <option value="" disabled>
                                Choose a location
                            </option>
                            {!isKnownPlace && <option>{listing?.location}</option>}
                            {locationGroups.map((group) => (
                                <optgroup key={group.label} label={group.label}>
                                    {group.options.map(([value, text]) => (
                                        <option key={value} value={value}>
                                            {text}
                                        </option>
                                    ))}
                                </optgroup>
                            ))}
                        </select>
                    </label>
                    <label className={`${label} sm:col-span-2`}>
                        Description
                        <textarea
                            required
                            name="description"
                            minLength={20}
                            maxLength={4000}
                            rows={6}
                            defaultValue={listing?.description}
                            placeholder="Describe the item's age, battery health, included accessories, and reason for selling..."
                            className={field}
                        />
                    </label>
                </div>
            </Panel>
            <div className="grid gap-lg lg:col-span-5">
                <Panel
                    title={listing ? 'Current Photos' : 'Product Photos'}
                    description={`Upload up to ${MAX_PHOTOS} clear photos in natural light.`}
                >
                    <ImageUpload images={images} max={MAX_PHOTOS} onChange={setImages} />
                </Panel>
                <div className="grid gap-md rounded-card border border-border-subtle bg-soft-mint p-lg">
                    <p className="flex gap-3 text-body-md">
                        <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-primary" />
                        {listing
                            ? 'An admin checks every change. Buyers cannot see your listing until it is approved again.'
                            : 'An admin reviews every new listing to keep Bechedaw safe and scam-free.'}
                    </p>
                    <Button type="submit" busy={busy} className="w-full">
                        {listing ? 'Save Changes' : 'Submit for Approval'}
                    </Button>
                    {listing?.status === 'approved' && (
                        <Button
                            variant={listing.isPaused ? 'secondary' : 'soft-danger'}
                            disabled={busy}
                            onClick={() => void togglePause()}
                            className="w-full"
                        >
                            {listing.isPaused ? 'Resume Listing' : 'Pause Listing'}
                        </Button>
                    )}
                </div>
            </div>
        </form>
    );
}
