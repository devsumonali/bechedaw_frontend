'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';
import { BlockSkeleton, EmptyState, ErrorState } from '@/components/ui/feedback';
import { ImageUpload } from '@/components/ui/image-upload';
import { Panel } from '@/components/ui/panel';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { conditions } from '@/lib/format';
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
};

const listPath = '/dashboard/seller/listings';
const MAX_PHOTOS = 8;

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
            title={id ? 'Edit Listing' : 'Add a Listing'}
            trail={[['My Listings', listPath]]}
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
                <ListingForm listing={current} categories={categories.data!.data} />
            )}
        </DashboardPage>
    );
}

function ListingForm({ listing, categories }: { listing?: Listing; categories: Category[] }) {
    const router = useRouter();
    const { busy, run } = useAction();
    const [images, setImages] = useState(listing?.images ?? []);
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = Object.fromEntries(new FormData(event.currentTarget));
        const isSaved = await run(
            async () => {
                if (!images.length) throw new Error('Add at least one photo.');
                await apiSend(
                    listing ? 'PUT' : 'POST',
                    `/api/seller/listings${listing ? `/${encodeURIComponent(listing._id)}` : ''}`,
                    { ...form, price: Number(form.price), images },
                );
            },
            listing ? 'Changes sent for review.' : 'Listing sent for review.',
        );
        if (isSaved) router.push(listPath);
    }
    const label = 'font-label text-label-lg';
    return (
        <form onSubmit={submit} className="grid max-w-4xl gap-lg">
            <p className="rounded-card bg-soft-mint px-lg py-md text-body-md">
                {listing
                    ? 'An admin checks every change. Your listing is hidden from buyers until it is approved again.'
                    : 'An admin checks every new listing before buyers can see it.'}
            </p>
            {listing?.status === 'rejected' && listing.rejectionReason && (
                <p role="status" className="rounded-card bg-soft-coral px-lg py-md text-body-md">
                    <strong>Why it was rejected:</strong> {listing.rejectionReason}
                </p>
            )}
            <Panel
                title="Photos"
                description={`Add up to ${MAX_PHOTOS} clear photos. The first one is the cover.`}
            >
                <ImageUpload images={images} max={MAX_PHOTOS} onChange={setImages} />
            </Panel>
            <Panel title="Item Details">
                <div className="grid gap-md sm:grid-cols-2">
                    <label className={`${label} sm:col-span-2`}>
                        Title
                        <input
                            required
                            name="title"
                            minLength={5}
                            maxLength={120}
                            defaultValue={listing?.title}
                            placeholder="Brand, model, and key detail"
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className={label}>
                        Category
                        <select
                            required
                            name="categoryId"
                            defaultValue={listing?.categoryId ?? ''}
                            className="field mt-1.5 font-normal"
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
                            className="field mt-1.5 font-normal"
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
                        Price (৳)
                        <input
                            required
                            name="price"
                            type="number"
                            min={10}
                            max={50_000_000}
                            step="0.01"
                            inputMode="numeric"
                            defaultValue={listing?.price}
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className={label}>
                        Location
                        <input
                            required
                            name="location"
                            minLength={2}
                            maxLength={100}
                            defaultValue={listing?.location}
                            placeholder="Dhanmondi, Dhaka"
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className={`${label} sm:col-span-2`}>
                        Description
                        <textarea
                            required
                            name="description"
                            minLength={20}
                            maxLength={5000}
                            rows={7}
                            defaultValue={listing?.description}
                            placeholder="Describe the age, any marks or faults, and what is included."
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                </div>
            </Panel>
            <div className="flex flex-wrap gap-3">
                <Button type="submit" busy={busy}>
                    {listing ? 'Save Changes' : 'Submit for Review'}
                </Button>
                <ButtonLink href={listPath} variant="secondary">
                    Cancel
                </ButtonLink>
            </div>
        </form>
    );
}
