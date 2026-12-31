'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';
import { BlockSkeleton, EmptyState, ErrorState } from '@/components/ui/feedback';
import { Photo } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { Pill, Stars } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { count, shortDate } from '@/lib/format';
import type { Page } from '@/lib/types';
import { ReviewForm } from './ReviewForm';
import { DashboardPage } from './Shell';

type MyReview = {
    _id: string;
    orderId: string;
    listingTitle?: string;
    listingImage?: string;
    sellerName?: string;
    rating: number;
    comment: string;
    createdAt: string;
};
type Awaiting = {
    _id: string;
    listingTitle: string;
    listingImage?: string;
    sellerName: string;
    deliveredAt?: string;
};

export function ReviewsPage() {
    const [page, setPage] = useState(1);
    const [editing, setEditing] = useState('');
    const { data, error, reload } = useApi<Page<MyReview> & { awaiting: Awaiting[] }>(
        `/api/reviews/mine?page=${page}`,
    );
    const total = data?.pagination.total;
    return (
        <DashboardPage title="My Reviews" badge={Boolean(total) && `${count(total)} Published`}>
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : !data ? (
                <BlockSkeleton blocks={3} />
            ) : (
                <div className="grid gap-md">
                    {data.awaiting.map((order) => (
                        <section
                            key={order._id}
                            className="flex flex-wrap items-center gap-md rounded-card border border-border-subtle bg-soft-peach p-lg"
                        >
                            <Thumbnail image={order.listingImage} />
                            <div className="min-w-0 flex-1 basis-56">
                                <p className="font-label text-label-md font-semibold">
                                    Awaiting Your Feedback
                                </p>
                                <h2 className="line-clamp-2 font-title text-title-md">
                                    {order.listingTitle}
                                </h2>
                                <p className="text-label-lg font-normal text-body-muted">
                                    Delivered on {shortDate(order.deliveredAt)} • Seller:{' '}
                                    {order.sellerName}
                                </p>
                            </div>
                            <ButtonLink href={`/dashboard/orders/${order._id}`}>
                                Write a Review
                            </ButtonLink>
                        </section>
                    ))}
                    {data.data.map((review) => (
                        <article
                            key={review._id}
                            className="rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <div className="flex flex-wrap items-center gap-md">
                                <Thumbnail image={review.listingImage} />
                                <div className="min-w-0 flex-1 basis-56">
                                    <h2 className="line-clamp-2 font-title text-title-md">
                                        <Link
                                            href={`/dashboard/orders/${review.orderId}`}
                                            className="hover:text-primary hover:underline"
                                        >
                                            {review.listingTitle ?? 'Marketplace item'}
                                        </Link>
                                    </h2>
                                    <p className="text-label-md font-normal text-body-muted">
                                        Seller: {review.sellerName} • Reviewed{' '}
                                        {shortDate(review.createdAt)}
                                    </p>
                                </div>
                                <span className="flex items-center gap-2 font-label text-label-lg">
                                    <Stars rating={review.rating} />
                                    {review.rating.toFixed(1)}
                                </span>
                            </div>
                            {editing === review._id ? (
                                <div className="mt-md border-t border-border-subtle pt-md">
                                    <ReviewForm
                                        orderId={review.orderId}
                                        review={review}
                                        onCancel={() => setEditing('')}
                                        onDone={() => {
                                            setEditing('');
                                            reload();
                                        }}
                                    />
                                </div>
                            ) : (
                                <>
                                    <p className="mt-md text-body-md text-body-muted">
                                        “{review.comment}”
                                    </p>
                                    <div className="mt-md flex items-center justify-between gap-3 border-t border-border-subtle pt-md">
                                        <Pill>Verified Purchase</Pill>
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={() => setEditing(review._id)}
                                        >
                                            Edit Review
                                        </Button>
                                    </div>
                                </>
                            )}
                        </article>
                    ))}
                    {!data.data.length && !data.awaiting.length && (
                        <EmptyState icon="star" title="You have not written a review yet">
                            You can review an order after it is delivered.
                        </EmptyState>
                    )}
                </div>
            )}
            <Pagination info={data?.pagination} onChange={setPage} />
        </DashboardPage>
    );
}

const Thumbnail = ({ image }: { image?: string }) => (
    <span className="relative size-16 shrink-0 overflow-hidden rounded-media bg-soft-mint">
        <Photo src={image} alt="" sizes="64px" />
    </span>
);
