'use client';

import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { EmptyState, ErrorState, ListingGridSkeleton } from '@/components/ui/feedback';
import { FilterBar } from '@/components/ui/filters';
import { Photo } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { useTable } from '@/hooks/use-table';
import { count } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';
import { useConfirm } from './use-confirm';

type Row = {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    isActive?: boolean;
    listingCount: number;
    activeCount: number;
};

const base = '/dashboard/admin/categories';

export function AdminCategories() {
    const table = useTable<Row>('/api/admin/categories');
    const { confirm, dialog } = useConfirm(table.reload);
    return (
        <DashboardPage
            title="Manage Categories"
            trail={[
                ['Admin', '/dashboard/admin'],
                ['Categories', base],
            ]}
            actions={
                <ButtonLink href={`${base}/create`}>
                    <Icon name="plus" className="size-4" />
                    Add Category
                </ButtonLink>
            }
        >
            <FilterBar
                label="Category status"
                tabs={[
                    { value: '', label: 'All' },
                    { value: 'active', label: 'Active' },
                    { value: 'inactive', label: 'Inactive' },
                ]}
                active={table.filters.status ?? ''}
                onTab={(status) => table.filter({ status })}
                search="Search categories"
                onSearch={(q) => table.filter({ q })}
            />
            {table.error ? (
                <ErrorState message={table.error} onRetry={table.reload} />
            ) : !table.rows ? (
                <ListingGridSkeleton count={6} className="sm:grid-cols-2 xl:grid-cols-3" />
            ) : table.rows.length ? (
                <ul className="grid gap-lg sm:grid-cols-2 xl:grid-cols-3">
                    {table.rows.map((category) => (
                        <li
                            key={category._id}
                            className="flex flex-col rounded-card border border-border-subtle bg-white-surface p-md"
                        >
                            <div className="relative aspect-video overflow-hidden rounded-media bg-soft-mint">
                                <Photo
                                    src={category.image}
                                    alt=""
                                    sizes="(max-width: 640px) 100vw, 33vw"
                                />
                            </div>
                            <div className="mt-md flex items-start justify-between gap-3">
                                <div>
                                    <h2 className="font-title text-title-lg">{category.name}</h2>
                                    <p className="text-label-lg font-normal text-body-muted">
                                        {count(category.activeCount)} active{' '}
                                        {category.activeCount === 1 ? 'listing' : 'listings'}
                                    </p>
                                </div>
                                {category.isActive === false && (
                                    <StatusBadge status="hidden" label="Inactive" />
                                )}
                            </div>
                            {category.description && (
                                <p className="mt-2 line-clamp-2 text-body-md text-body-muted">
                                    {category.description}
                                </p>
                            )}
                            <div className="mt-auto flex gap-3 pt-md">
                                <ButtonLink
                                    href={`${base}/${category._id}/edit`}
                                    variant="secondary"
                                    size="sm"
                                    className="flex-1"
                                    aria-label={`Edit ${category.name}`}
                                >
                                    Edit
                                </ButtonLink>
                                <Button
                                    variant="danger-outline"
                                    size="sm"
                                    className="flex-1"
                                    disabled={category.listingCount > 0}
                                    title={
                                        category.listingCount > 0
                                            ? 'A category with listings cannot be deleted. Deactivate it instead.'
                                            : undefined
                                    }
                                    aria-label={`Delete ${category.name}`}
                                    onClick={() =>
                                        confirm({
                                            title: `Delete ${category.name}?`,
                                            message: 'You cannot undo this.',
                                            confirmLabel: 'Delete Category',
                                            danger: true,
                                            method: 'DELETE',
                                            path: `/api/admin/categories/${encodeURIComponent(category._id)}`,
                                            done: 'Category deleted.',
                                        })
                                    }
                                >
                                    Delete
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState icon="tag" title="No matching categories">
                    Try another search, or add a category.
                </EmptyState>
            )}
            <Pagination info={table.info} onChange={table.setPage} />
            {dialog}
        </DashboardPage>
    );
}
