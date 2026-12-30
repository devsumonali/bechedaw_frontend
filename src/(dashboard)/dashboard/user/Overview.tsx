'use client';

import { ButtonLink } from '@/components/ui/button';
import { ErrorState } from '@/components/ui/feedback';
import { Panel, Stars, StatTile } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { count, money, shortDate } from '@/lib/format';
import type { MonthRow } from '@/lib/types';
import { MonthlyChart } from '../shared/Charts';
import { RecentOrders, type RecentOrder } from '../shared/RecentOrders';
import { DashboardPage } from '../shared/Shell';

type Analytics = {
    totalOrders: number;
    totalSpent: number;
    arriving: number;
    reviewCount: number;
    wishlistCount: number;
    monthly: MonthRow[];
    recentOrders: RecentOrder[];
    recentReviews: Array<{
        _id: string;
        rating: number;
        comment: string;
        createdAt: string;
        listingTitle?: string;
    }>;
};

export function UserOverview() {
    const { data, error, reload } = useApi<{ data: Analytics }>('/api/dashboard/user');
    const stats = data?.data;
    const show = (value?: number) => (stats ? count(value) : undefined);
    return (
        <DashboardPage
            title="Overview"
            actions={<ButtonLink href="/explore">Browse Listings</ButtonLink>}
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <div className="grid gap-lg">
                    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-4">
                        <StatTile label="Total orders" value={show(stats?.totalOrders)} note={`${count(stats?.arriving)} on the way`} icon="bag" />
                        <StatTile label="Total spent" value={stats && money(stats.totalSpent)} note="Refunds not included" icon="card" isCoral />
                        <StatTile label="Saved items" value={show(stats?.wishlistCount)} note="In your wishlist" icon="heart" />
                        <StatTile label="Reviews written" value={show(stats?.reviewCount)} note="For delivered orders" icon="star" isCoral />
                    </div>
                    {stats && (
                        <>
                            <div className="grid gap-lg xl:grid-cols-2">
                                <Panel title="Monthly Spending" description="Last 6 months">
                                    <MonthlyChart
                                        rows={stats.monthly}
                                        series={[{ key: 'revenue', label: 'Spent' }]}
                                        format={money}
                                        emptyText="Your spending appears here after your first order."
                                    />
                                </Panel>
                                <Panel title="Orders per Month" description="Last 6 months">
                                    <MonthlyChart
                                        rows={stats.monthly}
                                        series={[{ key: 'orders', label: 'Orders' }]}
                                        emptyText="Your orders appear here after your first purchase."
                                    />
                                </Panel>
                            </div>
                            <div className="grid items-start gap-lg xl:grid-cols-[1.4fr_1fr]">
                                <RecentOrders
                                    title="Recent Orders"
                                    orders={stats.recentOrders}
                                    basePath="/dashboard/user/orders"
                                    emptyText="You have not ordered anything yet."
                                />
                                <Panel title="Recent Reviews">
                                    {stats.recentReviews.length ? (
                                        <ul className="divide-y divide-border-subtle">
                                            {stats.recentReviews.map((review) => (
                                                <li key={review._id} className="py-3 first:pt-0">
                                                    <div className="flex items-center justify-between gap-3">
                                                        <Stars rating={review.rating} />
                                                        <span className="text-label-md font-normal text-body-muted">
                                                            {shortDate(review.createdAt)}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1.5 line-clamp-2 text-body-md">
                                                        {review.comment}
                                                    </p>
                                                    <p className="text-label-md font-normal text-body-muted">
                                                        {review.listingTitle}
                                                    </p>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="rounded-media bg-light-green-surface px-6 py-10 text-center text-body-md text-body-muted">
                                            Your reviews appear here.
                                        </p>
                                    )}
                                </Panel>
                            </div>
                        </>
                    )}
                </div>
            )}
        </DashboardPage>
    );
}
