'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Photo } from '@/components/ui/media';
import { Details, Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useApi } from '@/hooks/use-api';
import { conditionLabel, count, dateTime, money } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';
import { RecordPlaceholder } from './RecordPage';
import { useConfirm } from './use-confirm';

type Listing = {
    _id: string;
    title: string;
    description: string;
    images: string[];
    price: number;
    previousPrice?: number;
    condition: string;
    location: string;
    category: string;
    sellerId: string;
    sellerName: string;
    seller?: { sellerStatus?: string };
    status: string;
    views: number;
    isFeatured?: boolean;
    isHidden?: boolean;
    rejectionReason?: string;
    deletedAt?: string;
    createdAt: string;
};

export function AdminListingDetails({ id }: { id: string }) {
    const router = useRouter();
    const path = `/api/admin/listings/${encodeURIComponent(id)}`;
    const { data, error, reload } = useApi<{ data: Listing }>(path);
    const { confirm, dialog } = useConfirm(reload);
    const [active, setActive] = useState(0);
    const list: [string, string] = ['Listings', '/dashboard/admin/listings'];
    if (!data || error) return <RecordPlaceholder title="Listing" list={list} error={error} />;
    const listing = data.data;
    const isLive = ['approved', 'active'].includes(listing.status) && !listing.isHidden;
    const isPending = listing.status === 'pending' && !listing.deletedAt;
    const images = listing.images ?? [];
    return (
        <DashboardPage
            title={isPending ? 'Listing Approval' : 'Listing Details'}
            trail={[['Admin', '/dashboard/admin'], list]}
            reference={`#${listing._id.slice(0, 8).toUpperCase()}`}
            actions={
                !listing.deletedAt && (
                    <>
                        {isPending && (
                            <>
                                <Button
                                    variant="soft-danger"
                                    onClick={() =>
                                        confirm({
                                            title: 'Reject this listing?',
                                            message: 'The seller sees your reason and can submit again.',
                                            confirmLabel: 'Reject Listing',
                                            danger: true,
                                            input: {
                                                label: 'Reason',
                                                placeholder: 'For example: the photos do not show the item.',
                                                minLength: 5,
                                            },
                                            method: 'PATCH',
                                            path: `${path}/moderate`,
                                            body: (reason) => ({ status: 'rejected', reason }),
                                            done: 'Listing rejected.',
                                        })
                                    }
                                >
                                    Reject
                                </Button>
                                <Button
                                    onClick={() =>
                                        confirm({
                                            title: 'Approve this listing?',
                                            message: 'Buyers can see and order it right away.',
                                            confirmLabel: 'Approve Listing',
                                            method: 'PATCH',
                                            path: `${path}/moderate`,
                                            body: () => ({ status: 'approved' }),
                                            done: 'Listing approved.',
                                        })
                                    }
                                >
                                    Approve Listing
                                </Button>
                            </>
                        )}
                        {isLive && (
                            <Button
                                onClick={() =>
                                    confirm({
                                        title: listing.isFeatured
                                            ? 'Stop featuring this listing?'
                                            : 'Feature this listing?',
                                        message: listing.isFeatured
                                            ? 'It stays on sale without the Featured badge.'
                                            : 'It appears first in the featured section of the home page.',
                                        confirmLabel: listing.isFeatured ? 'Stop Featuring' : 'Feature Listing',
                                        method: 'PATCH',
                                        path: `${path}/feature`,
                                        body: () => ({ isFeatured: !listing.isFeatured }),
                                        done: listing.isFeatured
                                            ? 'Listing is no longer featured.'
                                            : 'Listing featured.',
                                    })
                                }
                            >
                                {listing.isFeatured ? 'Stop Featuring' : 'Feature Listing'}
                            </Button>
                        )}
                        {listing.status !== 'sold' && (
                            <Button
                                variant="danger-outline"
                                onClick={() =>
                                    confirm({
                                        title: 'Remove this listing?',
                                        message:
                                            'It disappears from the marketplace, and the seller gets a notification. You cannot undo this.',
                                        confirmLabel: 'Remove Listing',
                                        danger: true,
                                        input: { label: 'Reason (optional)' },
                                        method: 'DELETE',
                                        path,
                                        body: (reason) => ({ reason }),
                                        done: 'Listing removed.',
                                        onDone: () => router.push(list[1]),
                                    })
                                }
                            >
                                Remove Listing
                            </Button>
                        )}
                    </>
                )
            }
        >
            <div className="grid items-start gap-lg xl:grid-cols-12">
                <Panel className="xl:col-span-8">
                    <div className="relative aspect-16/10 overflow-hidden rounded-media bg-light-green-surface">
                        <Photo
                            src={images[active]}
                            alt={listing.title}
                            sizes="(max-width: 1280px) 100vw, 60vw"
                            className="object-contain"
                        />
                    </div>
                    {images.length > 1 && (
                        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-8">
                            {images.map((image, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    aria-label={`Show photo ${index + 1}`}
                                    aria-pressed={index === active}
                                    onClick={() => setActive(index)}
                                    className={`relative aspect-square overflow-hidden rounded-xl border-2 ${index === active ? 'border-primary' : 'border-border-subtle'}`}
                                >
                                    <Photo src={image} alt="" sizes="90px" />
                                </button>
                            ))}
                        </div>
                    )}
                    <h2 className="mt-lg font-headline text-headline-md-mobile">{listing.title}</h2>
                    <p className="mt-3 whitespace-pre-line text-body-md text-body-muted">
                        {listing.description}
                    </p>
                </Panel>
                <Panel
                    title="Moderation Summary"
                    action={
                        <StatusBadge
                            status={listing.status === 'approved' ? 'active' : listing.status}
                        />
                    }
                    className="xl:col-span-4"
                >
                    <Details
                        items={[
                            ['Price', money(listing.price)],
                            ...((listing.previousPrice
                                ? [['Previous price', money(listing.previousPrice)]]
                                : []) as Array<[string, string]>),
                            ['Condition', conditionLabel(listing.condition)],
                            ['Category', listing.category],
                            ['Location', listing.location],
                            [
                                'Seller',
                                <Link
                                    key="seller"
                                    href={`/dashboard/admin/users/${listing.sellerId}`}
                                    className="text-primary hover:underline"
                                >
                                    {listing.sellerName}
                                    {listing.seller?.sellerStatus === 'approved' && ' (Verified)'}
                                </Link>,
                            ],
                            ['Views', count(listing.views)],
                            ['Submitted', dateTime(listing.createdAt)],
                            ...((listing.rejectionReason
                                ? [['Rejection reason', listing.rejectionReason]]
                                : []) as Array<[string, string]>),
                        ]}
                    />
                </Panel>
            </div>
            {dialog}
        </DashboardPage>
    );
}
