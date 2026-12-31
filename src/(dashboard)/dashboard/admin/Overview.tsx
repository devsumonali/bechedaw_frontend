'use client';

import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { BlockSkeleton, ErrorState } from '@/components/ui/feedback';
import { Avatar } from '@/components/ui/media';
import { Panel, Pill, StatTile } from '@/components/ui/panel';
import { DataTable } from '@/components/ui/table';
import { useApi } from '@/hooks/use-api';
import { count, money, orderNumber, shortDate } from '@/lib/format';
import type { MonthRow, Order, Page, Role } from '@/lib/types';
import { BarList, monthlyChange, MonthlyChart, RevenueBars } from '../shared/Charts';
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

const root = '/dashboard/admin';
const orderStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'];

export function AdminOverview() {
    const { data, error, loading, reload } = useApi<{ data: Analytics }>('/api/admin/dashboard');
    const stats = data?.data;
    const pendingSellers = stats?.applications.pending ?? 0;
    const delivered = stats?.orders.byStatus.delivered ?? 0;
    const change = stats && monthlyChange(stats.monthly);
    return (
        <DashboardPage
            title="Admin Dashboard Overview"
            eyebrow="Platform Operations"
            action={
                pendingSellers > 0 && (
                    <Link
                        href={`${root}/sellers`}
                        className="inline-flex h-10 items-center gap-2 rounded-btn bg-soft-peach px-4 font-label text-label-md font-semibold transition-colors hover:bg-warm-coral"
                    >
                        <Icon name="badge" className="size-4" />
                        {count(pendingSellers)} Pending {pendingSellers === 1 ? 'Seller' : 'Sellers'}
                    </Link>
                )
            }
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <div className="grid gap-lg">
                    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-4">
                        <StatTile label="Total Revenue" icon="card" value={stats && money(stats.revenue.total)}>
                            {change && <Pill>{change}</Pill>}
                        </StatTile>
                        <StatTile label="Total Users" icon="people" value={stats && count(stats.users.total)}>
                            {count(stats?.users.buyers)} buyers
                        </StatTile>
                        <StatTile label="Total Sellers" icon="store" value={stats && count(stats.sellers.total)}>
                            {count(stats?.sellers.approved)} approved · {count(stats?.sellers.pending)} pending
                        </StatTile>
                        <StatTile label="Pending Seller Apps" icon="file" value={stats && count(pendingSellers)} isPeach>
                            <Link href={`${root}/sellers`} className="font-semibold text-primary hover:underline">
                                Review
                            </Link>
                        </StatTile>
                        <StatTile label="Total Listings" icon="layers" value={stats && count(stats.listings.total)}>
                            {count(stats?.listings.sold)} sold
                        </StatTile>
                        <StatTile label="Active Listings" icon="check-circle" value={stats && count(stats.listings.active)}>
                            <Pill isPeach>{count(stats?.listings.pending)} Pending</Pill>
                        </StatTile>
                        <StatTile
                            label="Total Orders"
                            icon="package"
                            value={
                                stats &&
                                `${count(stats.orders.total)} ${stats.orders.total === 1 ? 'Order' : 'Orders'}`
                            }
                            className="sm:col-span-2"
                        >
                            {count(delivered)} delivered · {money(stats?.revenue.platformFees)} commission
                            (3%) · {money(stats?.revenue.refunded)} refunded
                        </StatTile>
                    </div>
                    {stats && (
                        <>
                            <div className="grid gap-lg xl:grid-cols-2">
                                <Panel
                                    title="Monthly Sales Value"
                                    description="Paid orders across Bangladesh (BDT)"
                                    action={<Pill>{stats.monthly.at(-1)?.month.slice(0, 4)}</Pill>}
                                >
                                    <RevenueBars
                                        rows={stats.monthly}
                                        emptyText="Sales appear here after the first paid order."
                                    />
                                </Panel>
                                <PendingApprovals />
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
                                    className="xl:col-span-2"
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

/** Three things that wait for an admin, with one of each kind first. */
function PendingApprovals() {
    const query = 'limit=3';
    const applications = useApi<Page<{ _id: string; businessName: string; applicantName: string }>>(
        `/api/admin/applications?status=pending&${query}`,
    );
    const listings = useApi<Page<{ _id: string; title: string; price: number }>>(
        `/api/admin/listings?status=pending&${query}`,
    );
    const refunds = useApi<Page<Order>>(`/api/admin/orders?refund=requested&${query}`);
    const sources = [applications, listings, refunds];
    const isReady = sources.every((source) => source.data || source.error);
    const failed = sources.find((source) => source.error);
    const items = [
        ...(applications.data?.data ?? []).map((item) => ({
            key: item._id,
            kind: 'Seller Application',
            text: item.businessName || item.applicantName,
            href: `${root}/sellers/${item._id}`,
            button: 'Review NID',
        })),
        ...(listings.data?.data ?? []).map((item) => ({
            key: item._id,
            kind: 'Listing Approval',
            text: `${item.title} — ${money(item.price)}`,
            href: `${root}/listings/${item._id}`,
            button: 'Inspect',
        })),
        ...(refunds.data?.data ?? []).map((item) => ({
            key: item._id,
            kind: 'Refund Request',
            text: `Order ${orderNumber(item._id)} • ${item.listingTitle}`,
            href: `${root}/orders/${item._id}`,
            button: 'Open Order',
        })),
    ];
    const shown = items
        .map((item) => ({
            ...item,
            place: items.filter(({ kind }) => kind === item.kind).indexOf(item),
        }))
        .sort((a, b) => a.place - b.place)
        .slice(0, 3);
    return (
        <Panel
            title="Pending Approvals"
            description="Seller applications, listings, and refund requests."
        >
            {failed ? (
                <ErrorState message={failed.error} onRetry={failed.reload} />
            ) : !isReady ? (
                <BlockSkeleton />
            ) : shown.length ? (
                <ul className="grid gap-3">
                    {shown.map((item) => (
                        <li
                            key={item.key}
                            className="flex items-center justify-between gap-3 rounded-media border border-border-subtle bg-light-green-surface p-3"
                        >
                            <div className="min-w-0">
                                <Pill isPeach={item.kind !== 'Listing Approval'}>{item.kind}</Pill>
                                <p className="mt-1 truncate font-label text-label-lg">{item.text}</p>
                            </div>
                            <ButtonLink
                                href={item.href}
                                size="sm"
                                variant={item.kind === 'Refund Request' ? 'secondary' : 'primary'}
                                aria-label={`${item.button}: ${item.text}`}
                            >
                                {item.button}
                            </ButtonLink>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="rounded-media bg-light-green-surface px-6 py-10 text-center text-body-md text-body-muted">
                    Nothing is waiting for you.
                </p>
            )}
        </Panel>
    );
}
