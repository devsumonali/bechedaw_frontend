'use client';

import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { ErrorState } from '@/components/ui/feedback';
import { Panel, Pill, StatTile } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useApi } from '@/hooks/use-api';
import { count, money, orderNumber } from '@/lib/format';
import type { MonthRow } from '@/lib/types';
import { monthlyChange, RevenueBars } from '../shared/Charts';
import type { RecentOrder } from '../shared/RecentOrders';
import { DashboardPage } from '../shared/Shell';

type Analytics = {
    listings: { total: number; active: number; pending: number; sold: number; rejected: number };
    totalOrders: number;
    totalRevenue: number;
    pendingShipments: number;
    rating: number;
    reviewCount: number;
    monthly: MonthRow[];
    recentOrders: RecentOrder[];
};

const salesPath = '/dashboard/seller/sales';

export function SellerOverview() {
    const { data, error, reload } = useApi<{ data: Analytics }>('/api/dashboard/seller');
    const stats = data?.data;
    return (
        <DashboardPage
            title="Seller Overview"
            eyebrow="Verified Seller Studio"
            action={
                <ButtonLink href="/dashboard/seller/listings/create">
                    <Icon name="plus" className="size-4" />
                    New Listing
                </ButtonLink>
            }
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <div className="grid gap-lg">
                    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-3">
                        <StatTile label="Total Sales Revenue" icon="card" value={stats && money(stats.totalRevenue)}>
                            {stats && <Pill>{monthlyChange(stats.monthly)}</Pill>}
                        </StatTile>
                        <StatTile label="Total Listings" icon="layers" value={stats && count(stats.listings.total)}>
                            All categories
                        </StatTile>
                        <StatTile label="Active Listings" icon="check-circle" value={stats && count(stats.listings.active)}>
                            <span className="text-primary">Live now</span>
                        </StatTile>
                        <StatTile label="Pending Listings" icon="clock" value={stats && count(stats.listings.pending)} isPeach>
                            <Pill isPeach>In review</Pill>
                        </StatTile>
                        <StatTile label="Sold Products" icon="package" value={stats && count(stats.listings.sold)}>
                            {stats?.reviewCount ? `${stats.rating.toFixed(1)} avg rating` : 'No ratings yet'}
                        </StatTile>
                        <StatTile label="Pending Shipments" icon="truck" value={stats && count(stats.pendingShipments)} isPeach>
                            <Link href={salesPath} className="font-semibold text-primary hover:underline">
                                {stats?.pendingShipments ? 'Ship now' : 'View sales'}
                            </Link>
                        </StatTile>
                    </div>
                    {stats && (
                        <div className="grid items-start gap-lg xl:grid-cols-12">
                            <Panel
                                title="Monthly Sales"
                                description="Last 6 months revenue (BDT)"
                                action={<Pill>{stats.monthly.at(-1)?.month.slice(0, 4)}</Pill>}
                                className="xl:col-span-5"
                            >
                                <RevenueBars
                                    rows={stats.monthly}
                                    emptyText="Your revenue appears here after your first sale."
                                />
                            </Panel>
                            <Panel
                                title="Recent Orders"
                                description={`${count(stats.totalOrders)} ${stats.totalOrders === 1 ? 'order' : 'orders'} received in total.`}
                                action={
                                    <ButtonLink href={salesPath} variant="secondary" size="sm">
                                        Manage Sales
                                    </ButtonLink>
                                }
                                className="xl:col-span-7"
                            >
                                <RecentSales orders={stats.recentOrders} />
                            </Panel>
                        </div>
                    )}
                </div>
            )}
        </DashboardPage>
    );
}

function RecentSales({ orders }: { orders: RecentOrder[] }) {
    if (!orders.length)
        return (
            <p className="rounded-media bg-light-green-surface px-6 py-10 text-center text-body-md text-body-muted">
                Paid orders for your items appear here.
            </p>
        );
    // The narrowest screens keep the product, amount, and status.
    const optional = '@max-xl:hidden';
    return (
        <div className="@container">
            <table className="w-full text-left text-label-lg font-normal">
                <thead>
                    <tr className="border-b border-border-subtle font-label text-label-md text-body-muted">
                        <th scope="col" className={`py-2.5 pr-4 font-semibold ${optional}`}>Order ID</th>
                        <th scope="col" className="py-2.5 pr-4 font-semibold">Product</th>
                        <th scope="col" className={`py-2.5 pr-4 font-semibold ${optional}`}>Buyer</th>
                        <th scope="col" className="py-2.5 pr-4 font-semibold">Amount</th>
                        <th scope="col" className="py-2.5 text-right font-semibold">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td className={`whitespace-nowrap py-3.5 pr-4 font-semibold ${optional}`}>
                                {orderNumber(order._id)}
                            </td>
                            <td className="py-3.5 pr-4">
                                <Link
                                    href={`${salesPath}/${order._id}`}
                                    className="line-clamp-2 hover:text-primary hover:underline"
                                >
                                    {order.listingTitle}
                                </Link>
                            </td>
                            <td className={`py-3.5 pr-4 text-body-muted ${optional}`}>{order.buyerName}</td>
                            <td className="whitespace-nowrap py-3.5 pr-4 font-semibold tabular-nums">
                                {money(order.amount)}
                            </td>
                            <td className="py-3.5 text-right">
                                <StatusBadge status={order.status === 'confirmed' ? 'to_ship' : order.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
