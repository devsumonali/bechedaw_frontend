'use client';

import { useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { ConfirmDialog, type Confirmation } from '@/components/ui/dialog';
import { FilterBar } from '@/components/ui/filters';
import { Photo } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useAction } from '@/hooks/use-action';
import { useTable } from '@/hooks/use-table';
import { count, money, shortDate } from '@/lib/format';
import { apiSend } from '@/services/api';
import { DashboardPage } from '../shared/Shell';

type SellerListing = {
    _id: string;
    title: string;
    price: number;
    status: string;
    views: number;
    image?: string;
    isFeatured?: boolean;
    isHidden?: boolean;
    rejectionReason?: string;
    createdAt: string;
};

const add = (
    <ButtonLink href="/dashboard/seller/listings/create">
        <Icon name="plus" className="size-4" />
        Add Listing
    </ButtonLink>
);

export function SellerListings() {
    const table = useTable<SellerListing>('/api/seller/listings');
    const { run } = useAction();
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const isFiltered = Boolean(table.filters.status || table.filters.q);
    const remove = (listing: SellerListing) =>
        setConfirmation({
            title: 'Delete this listing?',
            message: `“${listing.title}” will be removed from the marketplace. You cannot undo this.`,
            confirmLabel: 'Delete Listing',
            danger: true,
            onConfirm: async () => {
                const isDone = await run(
                    () => apiSend('DELETE', `/api/seller/listings/${listing._id}`),
                    'Listing deleted.',
                );
                if (isDone) table.reload();
                return isDone;
            },
        });
    return (
        <DashboardPage title="My Listings" actions={add}>
            <FilterBar
                label="Listing status"
                tabs={[
                    { value: '', label: 'All' },
                    { value: 'approved', label: 'Active' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'sold', label: 'Sold' },
                    { value: 'rejected', label: 'Rejected' },
                ]}
                active={table.filters.status ?? ''}
                onTab={(status) => table.filter({ status })}
                search="Search your listings"
                onSearch={(q) => table.filter({ q })}
            />
            <DataTable
                caption="My listings"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'tag',
                    title: isFiltered ? 'No matching listings' : 'You have no listings yet',
                    message: isFiltered
                        ? 'Try another status or search word.'
                        : 'Add your first item. It goes live after an admin approves it.',
                    action: isFiltered ? undefined : add,
                }}
                columns={[
                    {
                        header: 'Item',
                        primary: true,
                        cell: (listing) => (
                            <span className="flex items-center gap-3">
                                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-soft-mint">
                                    <Photo src={listing.image} alt="" sizes="48px" />
                                </span>
                                <span className="min-w-0">
                                    <span className="line-clamp-1 font-semibold">{listing.title}</span>
                                    {listing.status === 'rejected' && listing.rejectionReason && (
                                        <span className="line-clamp-2 text-label-md font-normal text-danger">
                                            {listing.rejectionReason}
                                        </span>
                                    )}
                                </span>
                            </span>
                        ),
                    },
                    { header: 'Price', numeric: true, cell: (listing) => money(listing.price) },
                    { header: 'Views', numeric: true, cell: (listing) => count(listing.views) },
                    {
                        header: 'Status',
                        cell: (listing) => (
                            <span className="inline-flex flex-wrap gap-1.5">
                                <StatusBadge
                                    status={listing.status === 'approved' ? 'active' : listing.status}
                                />
                                {listing.isFeatured && (
                                    <StatusBadge status="active" label="Featured" />
                                )}
                                {listing.isHidden && <StatusBadge status="hidden" />}
                            </span>
                        ),
                    },
                    { header: 'Added', cell: (listing) => shortDate(listing.createdAt) },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (listing) =>
                            listing.status !== 'sold' && (
                                <span className="inline-flex gap-2">
                                    <ButtonLink
                                        href={`/dashboard/seller/listings/${listing._id}/edit`}
                                        variant="secondary"
                                        size="sm"
                                        aria-label={`Edit ${listing.title}`}
                                    >
                                        Edit
                                    </ButtonLink>
                                    <Button
                                        variant="danger-outline"
                                        size="sm"
                                        aria-label={`Delete ${listing.title}`}
                                        onClick={() => remove(listing)}
                                    >
                                        Delete
                                    </Button>
                                </span>
                            ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
            {confirmation && (
                <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            )}
        </DashboardPage>
    );
}
