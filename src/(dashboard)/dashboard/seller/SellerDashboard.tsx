'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { DashboardFrame } from '../DashboardFrame';
import { useMemberSession } from '@/hooks/use-member-session';
import { apiRequest } from '@/services/api';

type Data = {
    totalListings: number;
    activeListings: number;
    pendingListings: number;
    soldListings: number;
    totalOrders: number;
    totalRevenue: number;
    pendingShipments: number;
    monthlySales: Array<{ _id: { month: number; year: number }; revenue: number }>;
    recentOrders: Array<{
        _id: string;
        listingId: string;
        listingTitle?: string;
        buyerName?: string;
        amount: number;
        status: string;
    }>;
};
const cash = (x: number) => `৳ ${Number(x || 0).toLocaleString('en-BD')}`;

export function SellerDashboard() {
    const session = useMemberSession('seller');
    const [data, setData] = useState<Data | null>(null);
    const [error, setError] = useState('');
    useEffect(() => {
        if (!session.ready || session.sellerStatus !== 'approved') return;
        apiRequest<{ data: Data }>('/api/dashboard/seller')
            .then((r) => setData(r.data))
            .catch((e: Error) => setError(e.message));
    }, [session.ready, session.sellerStatus]);
    if (!session.ready)
        return (
            <div className="grid min-h-screen place-items-center">
                <div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
            </div>
        );
    if (session.sellerStatus !== 'approved')
        return (
            <DashboardFrame role="seller" name={session.name} logout={session.logout}>
                <div className="mx-auto max-w-[48rem] rounded-2xl border border-border-subtle bg-white p-6 sm:p-9">
                    <span className="rounded-full bg-soft-peach px-3 py-1 text-xs text-primary-text">
                        Seller verification required
                    </span>
                    <h1 className="mt-4 text-2xl font-bold">Complete your seller application</h1>
                    <p className="mt-2 text-sm leading-6 text-secondary-text">
                        Submit your store information and NID document. An admin will review your
                        application before you can publish listings or manage sales.
                    </p>
                    <Link
                        href="/dashboard/seller/become-seller"
                        className="mt-5 inline-block rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                    >
                        Continue application
                    </Link>
                </div>
            </DashboardFrame>
        );
    const stats = [
        ['Total Sales Revenue', cash(data?.totalRevenue || 0), 'Paid order value'],
        ['Total Listings', data?.totalListings ?? '—', 'All categories'],
        ['Active Listings', data?.activeListings ?? '—', 'Live now'],
        ['Pending Listings', data?.pendingListings ?? '—', 'In review'],
        ['Sold Products', data?.soldListings ?? '—', 'Completed sales'],
        ['Pending Shipments', data?.pendingShipments ?? '—', 'Ship paid orders'],
    ];
    return (
        <DashboardFrame role="seller" name={session.name} logout={session.logout}>
            <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs text-secondary-text">Verified Seller Studio</p>
                    <h1 className="text-2xl font-bold">Seller Overview</h1>
                </div>
                <Link
                    href="/dashboard/seller/create-listing"
                    className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                >
                    ＋ New Listing
                </Link>
            </header>
            {error && (
                <p role="alert" className="mb-4 rounded-xl bg-soft-coral p-3 text-sm">
                    {error}
                </p>
            )}
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map(([label, value, note]) => (
                    <article
                        key={label}
                        className="rounded-2xl border border-border-subtle bg-white p-5"
                    >
                        <p className="text-xs text-secondary-text">{label}</p>
                        <p className="mt-3 text-2xl font-bold">{value}</p>
                        <p className="mt-2 text-xs text-primary">{note}</p>
                    </article>
                ))}
            </div>
            <div className="mt-5 grid gap-4 xl:grid-cols-[.85fr_1.15fr]">
                <section className="rounded-2xl border border-border-subtle bg-white p-5">
                    <h2 className="font-semibold">Monthly Sales</h2>
                    <p className="mt-1 text-xs text-secondary-text">
                        Recent six months revenue (BDT)
                    </p>
                    <div className="mt-6 flex h-36 items-end gap-2">
                        {(data?.monthlySales || []).slice(-6).map((month, i) => {
                            const max = Math.max(
                                1,
                                ...(data?.monthlySales || []).map((m) => m.revenue),
                            );
                            const height = Math.max(8, (month.revenue / max) * 100);
                            return (
                                <div
                                    key={`${month._id.year}-${month._id.month}-${i}`}
                                    className="flex flex-1 flex-col items-center gap-2"
                                >
                                    <div
                                        title={cash(month.revenue)}
                                        className="w-full rounded-t-md bg-primary"
                                        style={{ height: `${height}%` }}
                                    />
                                    <span className="text-[10px] text-secondary-text">
                                        {new Date(
                                            month._id.year,
                                            month._id.month - 1,
                                        ).toLocaleString('en', { month: 'short' })}
                                    </span>
                                </div>
                            );
                        })}
                        {!data?.monthlySales.length && (
                            <p className="self-center text-sm text-secondary-text">
                                Sales will appear after payments are confirmed.
                            </p>
                        )}
                    </div>
                </section>
                <section className="rounded-2xl border border-border-subtle bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold">Recent Orders</h2>
                            <p className="mt-1 text-xs text-secondary-text">
                                Orders awaiting dispatch or recently delivered.
                            </p>
                        </div>
                        <Link
                            href="/dashboard/seller/sales"
                            className="rounded-full border px-4 py-2 text-xs"
                        >
                            Manage Sales
                        </Link>
                    </div>
                    <div className="mt-4 space-y-2">
                        {(data?.recentOrders || []).map((order) => (
                            <div
                                key={order._id}
                                className="grid grid-cols-[1fr_1fr_auto] gap-2 border-t border-border-subtle py-3 text-xs"
                            >
                                <span>{order.listingTitle || `#${order._id.slice(0, 8)}`}</span>
                                <span>{cash(order.amount)}</span>
                                <span className="capitalize">
                                    {order.status.replaceAll('_', ' ')}
                                </span>
                            </div>
                        ))}
                        {!data?.recentOrders.length && (
                            <p className="py-8 text-center text-sm text-secondary-text">
                                Your sales will show up here.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </DashboardFrame>
    );
}
