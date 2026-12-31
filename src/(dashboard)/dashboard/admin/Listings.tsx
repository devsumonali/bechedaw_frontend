'use client';

import { ButtonLink } from '@/components/ui/button';
import { FilterBar, FilterSelect } from '@/components/ui/filters';
import { Photo } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useApi } from '@/hooks/use-api';
import { useTable } from '@/hooks/use-table';
import { count, money } from '@/lib/format';
import type { Category } from '@/lib/types';
import { DashboardPage, useAdminCounts } from '../shared/Shell';

type Row = {
    _id: string;
    title: string;
    image?: string;
    sellerName: string;
    category: string;
    price: number;
    status: string;
    isFeatured?: boolean;
    isHidden?: boolean;
};

export function AdminListings() {
    const table = useTable<Row>('/api/admin/listings', { status: 'pending' });
    const { data } = useApi<{ data: Category[] }>('/api/categories');
    const counts = useAdminCounts();
    const isPending = table.filters.status === 'pending';
    return (
        <DashboardPage
            title="Manage Listings"
            trail={[
                ['Admin', '/dashboard/admin'],
                ['Listings', '/dashboard/admin/listings'],
            ]}
            badge={
                table.info && `${count(table.info.total)} ${isPending ? 'Pending Approval' : 'Found'}`
            }
        >
            <FilterBar
                label="Listing status"
                tabs={[
                    { value: 'pending', label: 'Pending Approval', count: counts?.pendingListings },
                    { value: 'active', label: 'Active', count: counts?.activeListings },
                    { value: 'featured', label: 'Featured' },
                    { value: 'sold', label: 'Sold' },
                    { value: 'rejected', label: 'Rejected' },
                    { value: '', label: 'All' },
                ]}
                active={table.filters.status}
                onTab={(status) => table.filter({ status })}
                search="Search title, description, or location"
                onSearch={(q) => table.filter({ q })}
            >
                <FilterSelect
                    label="Category"
                    value={table.filters.category ?? ''}
                    options={[
                        ['', 'All categories'],
                        ...(data?.data ?? []).map((item): [string, string] => [item._id, item.name]),
                    ]}
                    onChange={(category) => table.filter({ category })}
                />
                <FilterSelect
                    label="Sort listings"
                    value={table.filters.sort ?? ''}
                    options={[
                        ['', 'Newest first'],
                        ['oldest', 'Oldest first'],
                        ['price-low', 'Price: low to high'],
                        ['price-high', 'Price: high to low'],
                        ['popular', 'Most viewed'],
                    ]}
                    onChange={(sort) => table.filter({ sort })}
                />
            </FilterBar>
            <DataTable
                caption="Listings"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'package',
                    title:
                        isPending && !table.filters.q && !table.filters.category
                            ? 'Nothing is waiting for approval'
                            : 'No matching listings',
                }}
                columns={[
                    {
                        header: 'Product',
                        primary: true,
                        cell: (row) => (
                            <span className="flex items-center gap-3">
                                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-soft-mint">
                                    <Photo src={row.image} alt="" sizes="48px" />
                                </span>
                                <span className="line-clamp-2 font-semibold">{row.title}</span>
                            </span>
                        ),
                    },
                    { header: 'Seller', cell: (row) => row.sellerName },
                    { header: 'Category', cell: (row) => row.category },
                    { header: 'Price', numeric: true, cell: (row) => money(row.price) },
                    {
                        header: 'Status',
                        cell: (row) => (
                            <span className="inline-flex flex-wrap gap-1.5">
                                <StatusBadge
                                    status={row.status === 'approved' ? 'active' : row.status}
                                />
                                {row.isFeatured && <StatusBadge status="active" label="Featured" />}
                                {row.isHidden && <StatusBadge status="hidden" />}
                            </span>
                        ),
                    },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (row) => (
                            <ButtonLink
                                href={`/dashboard/admin/listings/${row._id}`}
                                variant={row.status === 'pending' ? 'primary' : 'soft'}
                                size="sm"
                            >
                                {row.status === 'pending' ? 'Inspect & Approve' : 'View'}
                            </ButtonLink>
                        ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}
