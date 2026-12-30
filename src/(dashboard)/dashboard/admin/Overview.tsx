'use client';

import Link from 'next/link';
import { Icon, type IconName } from '@/components/shared/icon';
import { ErrorState } from '@/components/ui/feedback';
import { Avatar } from '@/components/ui/media';
import { Panel, StatTile } from '@/components/ui/panel';
import { DataTable } from '@/components/ui/table';
import { useApi } from '@/hooks/use-api';
import { count, money, shortDate } from '@/lib/format';
import type { MonthRow, Role } from '@/lib/types';
import { BarList, MonthlyChart } from '../shared/Charts';
import { DashboardPage } from '../shared/Shell';

type Analytics = {
    users: { total: number; buyers: number };
    sellers: { total: number; approved: number; pending: number };
    listings: { total: number; active: number; pending: number; sold: number; rejected: number };
    orders: { total: number; byStatus: Record<string, number> };
    revenue: { total: number; refunded: number; platformFees: number };
    applications: {
        pending: number;
        monthly: Array<{ month: string; approved: number; rejected: number }>;
    };
    monthly: MonthRow[];
    categories: Array<{ name: string; count: number }>;
    topSellers: Array<{
        _id: string;
        name: string;
        orders: number;
        revenue: number;
        listings: number;
    }>;
    recentUsers: Array<{ _id: string; name: string; email: string; role: Role; createdAt: string }>;
    refundRequests: number;
};

const orderStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'];

export function AdminOverview() {
    const { data, error, loading, reload } = useApi<{ data: Analytics }>('/api/admin/dashboard');
    const stats = data?.data;
    const queue: Array<[IconName, number, string, string, string]> = stats
        ? [
              ['badge', stats.applications.pending, 'seller application', 'to review', 'sellers'],
              ['package', stats.listings.pending, 'listing', 'to approve', 'listings'],
              ['refresh', stats.refundRequests, 'refund request', 'to answer', 'orders?refund=requested'],
          ]
        : [];
    return (
        <DashboardPage title="Overview" trail={[['Admin', '/dashboard/admin']]}>
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <div className="grid gap-lg">
                    <div className="grid gap-md md:grid-cols-3">
                        {queue
                            .filter(([, amount]) => amount > 0)
                            .map(([icon, amount, noun, task, slug]) => (
                                <Link
                                    key={slug}
                                    href={`/dashboard/admin/${slug}`}
                                    className="flex items-center gap-3 rounded-card bg-soft-peach px-lg py-md text-body-md hover:underline"
                                >
                                    <Icon name={icon} className="size-5 shrink-0 text-[#b8543a]" />
                                    <span>
                                        <strong>{count(amount)}</strong> {noun}
                                        {amount === 1 ? '' : 's'} {task}
                                    </span>
                                </Link>
                            ))}
                    </div>
                    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-3">
                        <StatTile label="Total users" value={stats && count(stats.users.total)} note={`${count(stats?.users.buyers)} buyers`} icon="people" />
                        <StatTile label="Sellers" value={stats && count(stats.sellers.total)} note={`${count(stats?.sellers.approved)} approved · ${count(stats?.sellers.pending)} pending`} icon="badge" isCoral />
                        <StatTile label="Listings" value={stats && count(stats.listings.total)} note={`${count(stats?.listings.active)} active · ${count(stats?.listings.pending)} pending · ${count(stats?.listings.sold)} sold`} icon="package" />
                        <StatTile label="Total orders" value={stats && count(stats.orders.total)} note={`${count(stats?.orders.byStatus.delivered)} delivered`} icon="bag" isCoral />
                        <StatTile label="Total sales value" value={stats && money(stats.revenue.total)} note={`${money(stats?.revenue.refunded)} refunded`} icon="card" />
                        <StatTile label="Platform revenue" value={stats && money(stats.revenue.platformFees)} note="3% of paid orders" icon="chart" isCoral />
                    </div>
                    {stats && (
                        <>
                            <div className="grid gap-lg xl:grid-cols-2">
                                <Panel title="New Listings and Orders" description="Last 6 months">
                                    <MonthlyChart
                                        rows={stats.monthly}
                                        series={[
                                            { key: 'listings', label: 'Listings' },
                                            { key: 'orders', label: 'Orders', isCoral: true },
                                        ]}
                                        emptyText="Listings and orders appear here once the marketplace is in use."
                                    />
                                </Panel>
                                <Panel title="Monthly Sales Value" description="Paid orders, last 6 months">
                                    <MonthlyChart
                                        rows={stats.monthly}
                                        series={[{ key: 'revenue', label: 'Sales value' }]}
                                        format={money}
                                        emptyText="Sales appear here after the first paid order."
                                    />
                                </Panel>
                                <Panel title="Seller Application Decisions" description="Last 6 months">
                                    <MonthlyChart
                                        rows={stats.applications.monthly}
                                        series={[
                                            { key: 'approved', label: 'Approved' },
                                            { key: 'rejected', label: 'Rejected', isCoral: true },
                                        ]}
                                        emptyText="Decisions appear here after the first review."
                                    />
                                </Panel>
                                <Panel title="Orders by Status">
                                    <BarList
                                        emptyText="There are no orders yet."
                                        items={orderStatuses.map((status) => ({
                                            label: status[0].toUpperCase() + status.slice(1),
                                            value: stats.orders.byStatus[status] ?? 0,
                                        }))}
                                    />
                                </Panel>
                                <Panel title="Listings by Category">
                                    <BarList
                                        emptyText="There are no listings yet."
                                        items={stats.categories.map((item) => ({
                                            label: item.name,
                                            value: item.count,
                                        }))}
                                    />
                                </Panel>
                                <Panel
                                    title="Newest Members"
                                    action={
                                        <Link
                                            href="/dashboard/admin/users"
                                            className="font-label text-label-lg text-primary hover:underline"
                                        >
                                            View all
                                        </Link>
                                    }
                                >
                                    <ul className="divide-y divide-border-subtle">
                                        {stats.recentUsers.map((member) => (
                                            <li key={member._id}>
                                                <Link
                                                    href={`/dashboard/admin/users/${member._id}`}
                                                    className="flex items-center gap-3 py-2.5 hover:text-primary"
                                                >
                                                    <Avatar name={member.name} />
                                                    <span className="min-w-0 flex-1">
                                                        <span className="block truncate text-body-md font-semibold">
                                                            {member.name}
                                                        </span>
                                                        <span className="block truncate text-label-md font-normal text-body-muted">
                                                            {member.email}
                                                        </span>
                                                    </span>
                                                    <span className="text-label-md font-normal text-body-muted">
                                                        {shortDate(member.createdAt)}
                                                    </span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </Panel>
                            </div>
                            <section>
                                <h2 className="mb-md font-title text-title-lg">Top Sellers</h2>
                                <DataTable
                                    caption="Top sellers"
                                    rows={stats.topSellers}
                                    loading={loading}
                                    empty={{
                                        icon: 'badge',
                                        title: 'No sales yet',
                                        message: 'Sellers with paid orders appear here.',
                                    }}
                                    columns={[
                                        {
                                            header: 'Seller',
                                            primary: true,
                                            cell: (seller) => (
                                                <Link
                                                    href={`/dashboard/admin/users/${seller._id}`}
                                                    className="font-semibold hover:text-primary hover:underline"
                                                >
                                                    {seller.name}
                                                </Link>
                                            ),
                                        },
                                        { header: 'Listings', numeric: true, cell: (seller) => count(seller.listings) },
                                        { header: 'Orders', numeric: true, cell: (seller) => count(seller.orders) },
                                        { header: 'Sales value', numeric: true, cell: (seller) => money(seller.revenue) },
                                    ]}
                                />
                            </section>
                        </>
                    )}
                </div>
            )}
        </DashboardPage>
    );
}
