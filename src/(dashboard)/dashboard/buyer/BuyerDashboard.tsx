'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { DashboardFrame } from '../DashboardFrame';
import { useMemberSession } from '@/hooks/use-member-session';
import { apiRequest } from '@/services/api';
import { Icon } from '@/components/shared/icon';

type Order = {
    _id: string;
    listingId: string;
    listingTitle?: string;
    amount: number;
    status: string;
    createdAt?: string;
};
type Data = {
    totalOrders: number;
    totalSpent: number;
    wishlistCount: number;
    recentOrders: Order[];
    recentReviews: Array<{ _id: string; rating: number; comment: string }>;
};
const cash = (x: number) => `৳ ${Number(x || 0).toLocaleString('en-BD')}`;

export function BuyerDashboard() {
    const session = useMemberSession('buyer');
    const [data, setData] = useState<Data | null>(null);
    const [error, setError] = useState('');
    useEffect(() => {
        if (!session.ready) return;
        apiRequest<{ data: Data }>('/api/dashboard/buyer')
            .then((r) => setData(r.data))
            .catch((e: Error) => setError(e.message));
    }, [session.ready]);
    if (!session.ready)
        return (
            <div className="grid min-h-screen place-items-center">
                <div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" role="status" aria-label="Loading buyer dashboard" />
            </div>
        );
    return (
        <DashboardFrame role="buyer" name={session.name} logout={session.logout}>
            <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-linear-to-r from-soft-mint to-soft-peach p-5 sm:p-7">
                <div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs text-primary">
                        <Icon name="check-circle" className="mr-1 inline size-3.5 align-[-2px]" />Verified Buyer Account
                    </span>
                    <h1 className="mt-3 text-2xl font-bold">
                        Welcome back, {session.name.split(' ')[0]}!
                    </h1>
                    <p className="mt-1 text-sm text-secondary-text">
                        Keep track of your orders and saved listings.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Link
                        href="/explore"
                        className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                    >
                        Explore Deals
                    </Link>
                    <Link
                        href="/dashboard/buyer/become-seller"
                        className="rounded-full border border-border-subtle bg-white px-4 py-3 text-sm transition hover:border-primary"
                    >
                        Become a Seller
                    </Link>
                </div>
            </section>
            {error && (
                <p role="alert" className="mt-4 rounded-xl bg-soft-coral p-3 text-sm">
                    {error}
                </p>
            )}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    [
                        'Total Orders',
                        data?.totalOrders ?? '—',
                        'My recent purchases',
                        '/dashboard/buyer/orders',
                    ],
                    [
                        'Total Amount Spent',
                        data ? cash(data.totalSpent) : '—',
                        'Paid orders',
                        '/dashboard/buyer/orders',
                    ],
                    [
                        'Wishlist Count',
                        data?.wishlistCount ?? '—',
                        'Saved listings',
                        '/dashboard/buyer/wishlist',
                    ],
                    [
                        'Recent Reviews',
                        data?.recentReviews.length ?? '—',
                        'Your feedback',
                        '/dashboard/buyer/reviews',
                    ],
                ].map(([label, value, sub, href]) => (
                    <Link
                        key={String(label)}
                        href={String(href)}
                        className="group rounded-2xl border border-border-subtle bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm"
                    >
                        <p className="text-xs text-secondary-text">{label}</p>
                        <p className="mt-3 truncate text-2xl font-bold">{value}</p>
                        <p className="mt-2 text-xs text-primary">{sub}</p>
                    </Link>
                ))}
            </div>
            <section className="mt-5 rounded-2xl border border-border-subtle bg-white p-5">
                <h2 className="font-semibold">Quick Actions</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                        ['Browse Marketplace', 'Find verified deals', '/explore'],
                        ['Track My Orders', 'See shipment updates', '/dashboard/buyer/orders'],
                        ['Saved Wishlist', 'Review saved items', '/dashboard/buyer/wishlist'],
                        [
                            'Seller Application',
                            'Apply to start selling',
                            '/dashboard/buyer/become-seller',
                        ],
                    ].map(([title, sub, href]) => (
                        <Link
                            key={title}
                            href={String(href)}
                            className="rounded-xl border border-border-subtle bg-surface-container-low p-4 transition hover:border-primary hover:bg-soft-mint"
                        >
                            <p className="text-sm font-semibold">{title}</p>
                            <p className="mt-1 text-xs text-secondary-text">{sub}</p>
                        </Link>
                    ))}
                </div>
            </section>
            <div className="mt-5 grid gap-4 xl:grid-cols-[1.6fr_.8fr]">
                <section className="rounded-2xl border border-border-subtle bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold">Recent Orders</h2>
                            <p className="mt-1 text-xs text-secondary-text">
                                Your latest purchases and delivery updates.
                            </p>
                        </div>
                        <Link
                            href="/dashboard/buyer/orders"
                            className="rounded-full border px-4 py-2 text-xs"
                        >
                            View All
                        </Link>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left text-sm">
                            <thead className="text-xs text-secondary-text">
                                <tr>
                                    <th className="py-2">Order ID</th>
                                    <th>Listing</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-subtle">
                                {(data?.recentOrders || []).map((order) => (
                                    <tr key={order._id} className="transition-colors hover:bg-main-background/60">
                                        <td className="whitespace-nowrap py-3 pr-3 text-xs">#{order._id.slice(0, 8)}</td>
                                        <td className="max-w-56 truncate pr-3 text-xs">{order.listingTitle || 'Marketplace item'}</td>
                                        <td className="whitespace-nowrap pr-3 text-xs">{cash(order.amount)}</td>
                                        <td className="capitalize">
                                            <span className="whitespace-nowrap rounded-full bg-soft-mint px-2.5 py-1 text-xs text-primary-hover">{order.status.replaceAll('_', ' ')}</span>
                                        </td>
                                        <td>
                                            <Link
                                                href={`/dashboard/buyer/orders/${order._id}`}
                                                className="rounded-full bg-surface-container-low px-3 py-1.5 text-xs transition hover:bg-soft-mint"
                                            >
                                                Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {!data?.recentOrders.length && (
                            <p className="py-8 text-center text-sm text-secondary-text">
                                Orders will appear here after checkout.
                            </p>
                        )}
                    </div>
                </section>
                <section className="rounded-2xl border border-border-subtle bg-white p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold">Recent Reviews</h2>
                        <Link
                            href="/dashboard/buyer/reviews"
                            className="text-xs font-semibold text-primary"
                        >
                            See all
                        </Link>
                    </div>
                    <div className="mt-4 space-y-3">
                        {data?.recentReviews.length ? (
                            data.recentReviews.slice(0, 3).map((review) => (
                                <article
                                    key={review._id}
                                    className="rounded-xl border border-border-subtle bg-surface-container-low p-4"
                                >
                                    <div className="flex items-center justify-between gap-2 text-sm">
                                        <span className="font-semibold">Verified purchase</span>
                                        <span className="font-semibold text-warm-coral">
                                            <Icon name="star-filled" className="mr-1 inline size-3.5 align-[-2px]" />{review.rating.toFixed(1)}
                                        </span>
                                    </div>
                                    <p className="mt-2 line-clamp-3 text-xs leading-5 text-secondary-text">
                                        {review.comment}
                                    </p>
                                </article>
                            ))
                        ) : (
                            <p className="rounded-xl bg-main-background p-4 text-sm text-secondary-text">
                                Your reviews will appear here after you review a purchase.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </DashboardFrame>
    );
}
