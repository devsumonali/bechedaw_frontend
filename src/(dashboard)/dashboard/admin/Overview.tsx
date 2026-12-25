'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { apiRequest } from '@/services/api';

type Month = { _id: { year: number; month: number }; total: number; revenue: number };
type DashboardData = {
    counts: Record<string, number>;
    pendingSellers: number;
    pendingListings: number;
    recentUsers: Array<Record<string, unknown>>;
    monthlyOrders?: Month[];
};
const cards = [
    { key: 'users', label: 'Total users', icon: 'people', href: 'users', tone: 'bg-soft-mint text-primary' },
    { key: 'sellers', label: 'Verified sellers', icon: 'badge', href: 'sellers', tone: 'bg-soft-peach text-warm-coral' },
    { key: 'listings', label: 'Total listings', icon: 'camera', href: 'listings', tone: 'bg-soft-mint text-primary' },
    { key: 'orders', label: 'Orders', icon: 'bag', href: 'orders', tone: 'bg-soft-peach text-warm-coral' },
    { key: 'categories', label: 'Categories', icon: 'pin', href: 'categories', tone: 'bg-soft-mint text-primary' },
    { key: 'reviews', label: 'Reviews', icon: 'star', href: 'reviews', tone: 'bg-soft-peach text-warm-coral' },
] as const;
const cash = (value: number) => `৳ ${Number(value || 0).toLocaleString('en-BD')}`;

export function DashboardHome() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [error, setError] = useState('');
    useEffect(() => {
        apiRequest<{ data: DashboardData }>('/api/admin/dashboard')
            .then((result) => setData(result.data))
            .catch((e: Error) => setError(e.message));
    }, []);

    const months = (data?.monthlyOrders || []).slice(-6);
    const maxRevenue = Math.max(1, ...months.map((month) => month.revenue));
    return (
        <div className="min-w-0">
            <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-xs text-secondary-text">Platform operations</p>
                    <h1 className="mt-1 font-headline text-headline-md">Marketplace overview</h1>
                    <p className="mt-1 text-sm text-secondary-text">A live snapshot of your community marketplace.</p>
                </div>
                <Link href="/" className="rounded-full border border-border-subtle bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-main-background">View marketplace</Link>
            </header>
            {error && <p role="alert" className="mb-4 rounded-xl bg-soft-coral p-4 text-sm">{error}</p>}

            <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
                {cards.map((card) => (
                    <Link href={`/dashboard/admin/${card.href}`} key={card.key} className="group min-w-0 rounded-2xl border border-border-subtle bg-white p-4 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md sm:p-5">
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-xs text-secondary-text">{card.label}</p>
                            <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${card.tone}`}><Icon name={card.icon} className="size-4" /></span>
                        </div>
                        <p className="mt-4 truncate text-2xl font-bold">{data ? (data.counts[card.key] ?? 0).toLocaleString('en-BD') : '—'}</p>
                        <p className="mt-1 text-[11px] text-secondary-text">Open {card.label.toLowerCase()}</p>
                    </Link>
                ))}
            </div>

            <div className="mt-4 grid min-w-0 gap-4 xl:grid-cols-[1.2fr_.8fr]">
                <section className="min-w-0 rounded-2xl border border-border-subtle bg-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div><h2 className="font-title text-title-md">Marketplace activity</h2><p className="mt-1 text-xs text-secondary-text">Paid order revenue over the last six months</p></div>
                        <span className="rounded-full bg-soft-mint px-3 py-1 text-xs font-semibold text-primary">{cash(data?.counts.revenue || 0)} all time</span>
                    </div>
                    {months.length ? <div className="mt-6 flex h-48 items-end gap-2 border-b border-border-subtle px-1 sm:gap-4">
                        {months.map((month) => {
                            const height = Math.max(8, Math.round((month.revenue / maxRevenue) * 100));
                            const label = new Date(month._id.year, month._id.month - 1).toLocaleString('en', { month: 'short' });
                            return <div key={`${month._id.year}-${month._id.month}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                                <span className="text-[10px] text-secondary-text">{month.total}</span>
                                <div title={`${label}: ${cash(month.revenue)}`} className="w-full max-w-12 rounded-t-lg bg-primary transition-[height]" style={{ height: `${height}%` }} />
                                <span className="pb-2 text-[10px] text-secondary-text">{label}</span>
                            </div>;
                        })}
                    </div> : <div className="mt-5 grid h-44 place-items-center rounded-xl bg-main-background px-4 text-center text-sm text-secondary-text">{data ? 'Order activity will appear here when orders are placed.' : 'Loading marketplace activity…'}</div>}
                </section>

                <section className="min-w-0 rounded-2xl border border-border-subtle bg-white p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3"><div><h2 className="font-title text-title-md">Needs attention</h2><p className="mt-1 text-xs text-secondary-text">Reviews waiting for your team</p></div><Icon name="sparkle" className="size-5 text-primary" /></div>
                    <div className="mt-4 space-y-3">
                        <Link href="/dashboard/admin/applications" className="flex items-center justify-between gap-3 rounded-xl bg-main-background p-4 transition hover:bg-soft-mint"><span className="min-w-0"><span className="block text-sm font-semibold">Seller applications</span><span className="mt-1 block text-xs text-secondary-text">Identity verification queue</span></span><b className="rounded-full bg-white px-3 py-1.5 text-sm">{data?.pendingSellers ?? '—'}</b></Link>
                        <Link href="/dashboard/admin/listings" className="flex items-center justify-between gap-3 rounded-xl bg-main-background p-4 transition hover:bg-soft-mint"><span className="min-w-0"><span className="block text-sm font-semibold">Listings for review</span><span className="mt-1 block text-xs text-secondary-text">Moderate new marketplace items</span></span><b className="rounded-full bg-white px-3 py-1.5 text-sm">{data?.pendingListings ?? '—'}</b></Link>
                    </div>
                </section>
            </div>

            <section className="mt-4 min-w-0 overflow-hidden rounded-2xl border border-border-subtle bg-white">
                <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-4"><div><h2 className="font-title text-title-md">Recently registered</h2><p className="mt-1 text-xs text-secondary-text">Newest community accounts</p></div><Link href="/dashboard/admin/users" className="shrink-0 text-xs font-semibold text-primary hover:underline">View all</Link></div>
                {data?.recentUsers.length ? <div className="divide-y divide-border-subtle">
                    {data.recentUsers.map((user, index) => <div key={String(user._id ?? user.email ?? index)} className="flex min-w-0 items-center gap-3 px-5 py-3.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-soft-mint text-xs font-bold text-primary">{String(user.name || 'M').slice(0, 2).toUpperCase()}</span>
                        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{String(user.name || 'New member')}</p><p className="truncate text-xs text-secondary-text">{String(user.email || '')}</p></div>
                        <span className="rounded-full bg-main-background px-3 py-1 text-xs capitalize text-secondary-text">{String(user.role || 'buyer')}</span>
                    </div>)}
                </div> : <p className="px-5 py-10 text-center text-sm text-secondary-text">{data ? 'New member accounts will appear here.' : 'Loading recent accounts…'}</p>}
            </section>
        </div>
    );
}
