'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BlockSkeleton, EmptyState, ErrorState } from '@/components/ui/feedback';
import { FilterBar } from '@/components/ui/filters';
import { Pagination } from '@/components/ui/pagination';
import { Stars } from '@/components/ui/panel';
import { useTable } from '@/hooks/use-table';
import { count, shortDate } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';
import { useConfirm } from './use-confirm';

type Row = {
    _id: string;
    orderId: string;
    rating: number;
    comment: string;
    listingTitle?: string;
    reviewerName: string;
    sellerName: string;
    createdAt: string;
};

export function AdminReviews() {
    const table = useTable<Row>('/api/admin/reviews');
    const { confirm, dialog } = useConfirm(table.reload);
    return (
        <DashboardPage
            title="Manage Reviews"
            trail={[
                ['Admin', '/dashboard/admin'],
                ['Reviews', '/dashboard/admin/reviews'],
            ]}
            badge={
                table.info &&
                `${count(table.info.total)} ${table.info.total === 1 ? 'Review' : 'Reviews'}`
            }
        >
            <FilterBar
                label="Rating"
                tabs={[
                    { value: '', label: 'All' },
                    ...[5, 4, 3, 2, 1].map((rating) => ({
                        value: String(rating),
                        label: `${rating} ${rating === 1 ? 'Star' : 'Stars'}`,
                    })),
                ]}
                active={table.filters.rating ?? ''}
                onTab={(rating) => table.filter({ rating })}
                search="Search review, reviewer, or seller"
                onSearch={(q) => table.filter({ q })}
            />
            {table.error ? (
                <ErrorState message={table.error} onRetry={table.reload} />
            ) : !table.rows ? (
                <BlockSkeleton blocks={4} />
            ) : table.rows.length ? (
                <ul className="grid gap-md">
                    {table.rows.map((review) => (
                        <li
                            key={review._id}
                            className="flex flex-wrap items-center justify-between gap-md rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <div className="min-w-0 flex-1 basis-72">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <Stars rating={review.rating} />
                                    <span className="font-title text-title-md">
                                        {review.reviewerName} → {review.sellerName}
                                    </span>
                                </div>
                                <p className="mt-2 text-body-md">“{review.comment}”</p>
                                <p className="mt-1 text-label-md font-normal text-body-muted">
                                    <Link
                                        href={`/dashboard/admin/orders/${review.orderId}`}
                                        className="text-primary hover:underline"
                                    >
                                        {review.listingTitle ?? 'View order'}
                                    </Link>{' '}
                                    · {shortDate(review.createdAt)}
                                </p>
                            </div>
                            <Button
                                variant="danger-outline"
                                size="sm"
                                aria-label={`Remove the review by ${review.reviewerName}`}
                                onClick={() =>
                                    confirm({
                                        title: 'Remove this review?',
                                        message:
                                            'It disappears from the seller’s page and rating. You cannot undo this.',
                                        confirmLabel: 'Remove Review',
                                        danger: true,
                                        method: 'DELETE',
                                        path: `/api/admin/reviews/${encodeURIComponent(review._id)}`,
                                        done: 'Review removed.',
                                    })
                                }
                            >
                                Remove
                            </Button>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState icon="star" title="No matching reviews">
                    Buyers can review an order after it is delivered.
                </EmptyState>
            )}
            <Pagination info={table.info} onChange={table.setPage} />
            {dialog}
        </DashboardPage>
    );
}
