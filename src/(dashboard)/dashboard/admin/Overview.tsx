'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/shared/icon';

const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
type DashboardData = {
    counts: Record<string, number>;
    pendingSellers: number;
    pendingListings: number;
    recentUsers: Array<Record<string, unknown>>;
};
const cards = [
    { key: 'users', label: 'Total users', icon: 'people', href: 'users' },
    { key: 'products', label: 'Listings', icon: 'camera', href: 'listings' },
    { key: 'orders', label: 'Orders', icon: 'heart', href: 'orders' },
    { key: 'categories', label: 'Categories', icon: 'pin', href: 'categories' },
] as const;

export function DashboardHome() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [error, setError] = useState('');
    useEffect(() => {
        fetch(`${api}/api/admin/dashboard`, { credentials: 'include' })
            .then(async (r) => {
                const body = await r.json();
                if (!r.ok) throw new Error(body.message || 'Unable to load dashboard data.');
                setData(body.data);
            })
            .catch((e) =>
                setError(e instanceof Error ? e.message : 'Unable to connect to the API.'),
            );
    }, []);
    return (
        <div>
            <div className="mb-6">
                <h1 className="font-headline text-headline-md">Marketplace overview</h1>
                <p className="mt-1 font-body text-body-md text-body-muted">
                    A live snapshot of your community marketplace.
                </p>
            </div>
            {error && (
                <p
                    role="alert"
                    className="mb-4 rounded-xl bg-soft-coral p-4 font-body text-label-md"
                >
                    {error}
                </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {cards.map((card) => (
                    <Link
                        href={`/dashboard/admin/${card.href}`}
                        key={card.key}
                        className="rounded-2xl border border-border-subtle bg-white-surface p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                        <span className="flex size-10 items-center justify-center rounded-xl bg-soft-mint text-primary">
                            <Icon name={card.icon} className="size-5" />
                        </span>
                        <p className="mt-4 font-label text-label-md text-secondary-text">
                            {card.label}
                        </p>
                        <p className="mt-1 font-title text-2xl font-bold">
                            {data ? (data.counts[card.key] ?? 0) : '—'}
                        </p>
                    </Link>
                ))}
            </div>
            <div className="mt-5 grid gap-4 xl:grid-cols-[1.3fr_.7fr]">
                <section className="rounded-2xl border border-border-subtle bg-white-surface p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-title text-title-md">Recently registered</h2>
                        <Link
                            href="/dashboard/admin/users"
                            className="font-label text-label-sm text-primary hover:underline"
                        >
                            View all
                        </Link>
                    </div>
                    {data?.recentUsers.length ? (
                        <div className="mt-4 divide-y divide-border-subtle">
                            {data.recentUsers.map((user, i) => (
                                <div
                                    key={String(user._id ?? user.email ?? i)}
                                    className="flex items-center justify-between gap-3 py-3"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate font-label text-label-md font-semibold">
                                            {String(user.name || 'New member')}
                                        </p>
                                        <p className="truncate font-body text-label-sm text-secondary-text">
                                            {String(user.email || '')}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-light-green-surface px-2.5 py-1 font-label text-label-sm capitalize text-primary-hover">
                                        {String(user.role || 'buyer')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="py-10 text-center font-body text-label-md text-secondary-text">
                            {data
                                ? 'New member accounts will appear here.'
                                : 'Loading recent accounts…'}
                        </p>
                    )}
                </section>
                <section className="rounded-2xl border border-border-subtle bg-white-surface p-5">
                    <h2 className="font-title text-title-md">Needs attention</h2>
                    <div className="mt-4 space-y-3">
                        <Link
                            href="/dashboard/admin/sellers"
                            className="flex items-center justify-between rounded-xl bg-main-background p-4"
                        >
                            <span className="font-body text-label-md">
                                Pending seller approvals
                            </span>
                            <b className="font-title text-title-md">
                                {data?.pendingSellers ?? '—'}
                            </b>
                        </Link>
                        <Link
                            href="/dashboard/admin/listings"
                            className="flex items-center justify-between rounded-xl bg-main-background p-4"
                        >
                            <span className="font-body text-label-md">Listings for review</span>
                            <b className="font-title text-title-md">
                                {data?.pendingListings ?? '—'}
                            </b>
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
