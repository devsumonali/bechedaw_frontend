'use client';

import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { ErrorState } from '@/components/ui/feedback';
import { Panel, StatTile } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { count, money } from '@/lib/format';
import type { MonthRow } from '@/lib/types';
import { BarList, MonthlyChart } from '../shared/Charts';
import { RecentOrders, type RecentOrder } from '../shared/RecentOrders';
import { DashboardPage } from '../shared/Shell';

type Analytics = {
    listings: { total: number; active: number; pending: number; sold: number; rejected: number };
    totalOrders: number;
    totalRevenue: number;
    pendingShipments: number;
    rating: number;
    reviewCount: number;
    monthly: MonthRow[];
    categories: Array<{ name: string; count: number; views: number }>;
    recentOrders: RecentOrder[];
};

export function SellerOverview() {
    const { data, error, reload } = useApi<{ data: Analytics }>('/api/dashboard/seller');
    const stats = data?.data;
    return (
        <DashboardPage
            title="Overview"
            actions={
                <ButtonLink href="/dashboard/seller/listings/create">
                    <Icon name="plus" className="size-4" />
                    Add Listing
                </ButtonLink>
            }
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <div className="grid gap-lg">
                    {stats && stats.pendingShipments > 0 && (
                        <Link
                            href="/dashboard/seller/sales"
                            className="flex items-center gap-3 rounded-card bg-soft-peach px-lg py-md text-body-md hover:underline"
                        >
                            <Icon name="truck" className="size-5 shrink-0 text-[#b8543a]" />
                            {stats.pendingShipments === 1
                                ? '1 paid order is waiting to be shipped.'
                                : `${stats.pendingShipments} paid orders are waiting to be shipped.`}
                        </Link>
                    )}
                    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-4">
                        <StatTile label="Revenue" value={stats && money(stats.totalRevenue)} note="Before the 3% platform fee" icon="card" />
                        <StatTile label="Total sales" value={stats && count(stats.totalOrders)} note="Paid orders" icon="bag" isCoral />
                        <StatTile label="Active listings" value={stats && count(stats.listings.active)} note={`${count(stats?.listings.total)} listings in total`} icon="tag" />
                        <StatTile
                            label="Seller rating"
                            value={stats && (stats.reviewCount ? stats.rating.toFixed(1) : 'None yet')}
                            note={`${count(stats?.reviewCount)} ${stats?.reviewCount === 1 ? 'review' : 'reviews'}`}
                            icon="star"
                            isCoral
                        />
                    </div>
                    {stats && (
                        <>
                            <div className="grid gap-lg xl:grid-cols-2">
                                <Panel title="Monthly Revenue" description="Last 6 months">
                                    <MonthlyChart
                                        rows={stats.monthly}
                                        series={[{ key: 'revenue', label: 'Revenue' }]}
                                        format={money}
                                        emptyText="Your revenue appears here after your first sale."
                                    />
                                </Panel>
                                <Panel title="Sales per Month" description="Last 6 months">
                                    <MonthlyChart
                                        rows={stats.monthly}
                                        series={[{ key: 'orders', label: 'Sales' }]}
                                        emptyText="Your sales appear here after your first order."
                                    />
                                </Panel>
                                <Panel title="Listings by Status">
                                    <BarList
                                        emptyText="Add a listing to see its status here."
                                        items={[
                                            { label: 'Active', value: stats.listings.active },
                                            { label: 'Pending review', value: stats.listings.pending },
                                            { label: 'Sold', value: stats.listings.sold },
                                            { label: 'Rejected', value: stats.listings.rejected },
                                        ]}
                                    />
                                </Panel>
                                <Panel title="Views by Category">
                                    <BarList
                                        emptyText="Views appear here when buyers open your listings."
                                        items={stats.categories.map((item) => ({
                                            label: item.name,
                                            value: item.views,
                                        }))}
                                    />
                                </Panel>
                            </div>
                            <RecentOrders
                                title="Recent Sales"
                                orders={stats.recentOrders}
                                basePath="/dashboard/seller/sales"
                                emptyText="Paid orders for your items appear here."
                                showBuyer
                            />
                        </>
                    )}
                </div>
            )}
        </DashboardPage>
    );
}
