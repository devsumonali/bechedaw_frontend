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
            action={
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
                            className="flex items-center gap-md rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <span className="relative size-18 shrink-0 overflow-hidden rounded-media bg-soft-mint">
                                <Photo src={category.image} alt="" sizes="72px" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <h2 className="font-title text-title-md">{category.name}</h2>
                                <p className="text-label-md font-normal text-body-muted">
                                    {count(category.activeCount)} active{' '}
                                    {category.activeCount === 1 ? 'listing' : 'listings'}
                                </p>
                                {category.isActive === false && (
                                    <span className="mt-1 inline-block">
                                        <StatusBadge status="hidden" label="Inactive" />
                                    </span>
                                )}
                            </div>
                            <div className="flex shrink-0 gap-1.5">
                                <ButtonLink
                                    href={`${base}/${category._id}/edit`}
                                    variant="soft"
                                    size="sm"
                                    aria-label={`Edit ${category.name}`}
                                >
                                    Edit
                                </ButtonLink>
                                <Button
                                    variant="soft-danger"
                                    size="icon"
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
                                    <Icon name="trash" className="size-4" />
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
