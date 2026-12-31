'use client';

import { useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { ConfirmDialog, type Confirmation } from '@/components/ui/dialog';
import { FilterBar } from '@/components/ui/filters';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useAction } from '@/hooks/use-action';
import { useTable } from '@/hooks/use-table';
import { conditionLabel, count, money, shortDate } from '@/lib/format';
import { apiSend } from '@/services/api';
import { ProductCell } from '../shared/ProductCell';
import { DashboardPage } from '../shared/Shell';

type SellerListing = {
    _id: string;
    title: string;
    price: number;
    category: string;
    condition: string;
    status: string;
    views: number;
    image?: string;
    isFeatured?: boolean;
    isHidden?: boolean;
    isPaused?: boolean;
    rejectionReason?: string;
    createdAt: string;
};

const add = (
    <ButtonLink href="/dashboard/seller/listings/create">
        <Icon name="plus" className="size-4" />
        Create Listing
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
        <DashboardPage title="My Listings" action={add}>
            <FilterBar
                label="Listing status"
                tabs={[
                    { value: '', label: 'All', count: table.counts?.total },
                    { value: 'approved', label: 'Active', count: table.counts?.active },
                    { value: 'pending', label: 'Pending', count: table.counts?.pending },
                    { value: 'sold', label: 'Sold', count: table.counts?.sold },
                    ...(table.counts?.rejected
                        ? [{ value: 'rejected', label: 'Rejected', count: table.counts.rejected }]
                        : []),
                ]}
                active={table.filters.status ?? ''}
                onTab={(status) => table.filter({ status })}
                search="Search listings..."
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
                        header: 'Product',
                        primary: true,
                        cell: (listing) => (
                            <ProductCell image={listing.image} title={listing.title}>
                                {listing.category} • {conditionLabel(listing.condition)}
                                {listing.status === 'rejected' && listing.rejectionReason && (
                                    <span className="line-clamp-2 text-danger">
                                        {listing.rejectionReason}
                                    </span>
                                )}
                            </ProductCell>
                        ),
                    },
                    {
                        header: 'Price',
                        cell: (listing) => (
                            <strong className="whitespace-nowrap font-semibold tabular-nums">
                                {money(listing.price)}
                            </strong>
                        ),
                    },
                    {
                        header: 'Status',
                        cell: (listing) => (
                            <span className="inline-flex flex-wrap gap-1.5 @max-4xl:justify-end">
                                {listing.isPaused && listing.status === 'approved' ? (
                                    <StatusBadge status="paused" />
                                ) : (
                                    <StatusBadge
                                        status={
                                            listing.status === 'approved' ? 'active' : listing.status
                                        }
                                        label={
                                            listing.status === 'pending'
                                                ? 'Pending Approval'
                                                : undefined
                                        }
                                    />
                                )}
                                {listing.isFeatured && (
                                    <StatusBadge status="active" label="Featured" />
                                )}
                                {listing.isHidden && <StatusBadge status="hidden" />}
                            </span>
                        ),
                    },
                    {
                        header: 'Views',
                        cell: (listing) => (
                            <span className="tabular-nums text-body-muted">
                                {count(listing.views)}
                            </span>
                        ),
                    },
                    {
                        header: 'Date',
                        cell: (listing) => (
                            <span className="text-label-md font-normal text-body-muted">
                                {shortDate(listing.createdAt)}
                            </span>
                        ),
                    },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (listing) => (
                            <span className="inline-flex gap-1.5">
                                <ButtonLink
                                    href={`/dashboard/seller/listings/${listing._id}/edit`}
                                    variant="soft"
                                    size="sm"
                                    aria-label={`Edit ${listing.title}`}
                                >
                                    Edit
                                </ButtonLink>
                                <Button
                                    variant="soft-danger"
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
