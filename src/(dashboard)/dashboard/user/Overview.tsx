'use client';

import Link from 'next/link';
import { Icon, type IconName } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { ErrorState } from '@/components/ui/feedback';
import { Panel, Pill, StatTile } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { count, money, shortDate } from '@/lib/format';
import type { MonthRow } from '@/lib/types';
import { useSession } from '@/providers/session';
import { MonthlyChart } from '../shared/Charts';
import { RecentOrders, type RecentOrder } from '../shared/RecentOrders';
import { DashboardPage } from '../shared/Shell';

type Analytics = {
    totalOrders: number;
    totalSpent: number;
    arriving: number;
    reviewCount: number;
    wishlistCount: number;
    priceDrops: number;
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

const root = '/dashboard/user';
const plural = (amount: number, word: string) => `${count(amount)} ${word}${amount === 1 ? '' : 's'}`;

export function UserOverview() {
    const { user } = useSession();
    const { data, error, reload } = useApi<{ data: Analytics }>('/api/dashboard/user');
    const stats = data?.data;
    const actions: Array<[IconName, string, string, string]> = [
        ['compass', 'Browse Marketplace', 'Find reviewed deals', '/explore'],
        ['truck', 'Track My Orders', stats ? `${count(stats.arriving)} on the way` : '…', `${root}/orders`],
        ['heart', 'Saved Wishlist', stats ? `${plural(stats.wishlistCount, 'item')} saved` : '…', `${root}/wishlist`],
        ['badge', 'Seller Application', 'Apply or check the review', `${root}/become-seller`],
    ];
    return (
        <DashboardPage
            title="Dashboard Overview"
            action={
                <ButtonLink href="/explore" variant="soft">
                    <Icon name="search" className="size-4" />
                    Browse Listings
                </ButtonLink>
            }
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : (
                <div className="grid gap-lg">
                    <section className="flex flex-wrap items-center justify-between gap-lg rounded-card border border-border-subtle bg-linear-to-r from-soft-mint via-light-green-surface to-soft-peach p-lg sm:p-xl">
                        <div className="min-w-0">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white-surface px-3 py-1 font-label text-label-md font-semibold">
                                <Icon name="shield" className="size-3.5 text-primary" />
                                Buyer Account
                            </span>
                            <h2 className="mt-2 font-headline text-headline-md-mobile sm:text-headline-md">
                                Welcome back, {user?.name.split(' ')[0]}!
                            </h2>
                            <p className="mt-1 text-body-md text-body-muted">
                                {stats
                                    ? `You have ${plural(stats.arriving, 'order')} on the way and ${plural(stats.priceDrops, 'price drop')} in your wishlist.`
                                    : 'Loading your latest orders…'}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <ButtonLink href="/explore">
                                <Icon name="bag" className="size-4" />
                                Explore Deals
                            </ButtonLink>
                            <ButtonLink href={`${root}/become-seller`} variant="secondary">
                                Become a Seller
                            </ButtonLink>
                        </div>
                    </section>
                    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-4">
                        <StatTile label="Total Orders" icon="package" value={stats && count(stats.totalOrders)}>
                            {stats && <Pill>{count(stats.arriving)} on the way</Pill>}
                        </StatTile>
                        <StatTile label="Total Amount Spent" icon="card" value={stats && money(stats.totalSpent)} isPeach>
                            Without refunds
                        </StatTile>
                        <StatTile label="Wishlist Count" icon="heart" value={stats && count(stats.wishlistCount)}>
                            {Boolean(stats?.priceDrops) && (
                                <Pill isPeach>{plural(stats!.priceDrops, 'Price Drop')}</Pill>
                            )}
                        </StatTile>
                        <StatTile label="Reviews Given" icon="star" value={stats && count(stats.reviewCount)}>
                            Delivered orders
                        </StatTile>
                    </div>
                    <Panel title="Quick Actions">
                        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            {actions.map(([icon, label, note, href]) => (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        className={`flex h-full items-center gap-3 rounded-media border border-border-subtle p-md transition-colors hover:border-primary ${icon === 'badge' ? 'bg-soft-peach' : 'bg-light-green-surface'}`}
                                    >
                                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white-surface text-primary">
                                            <Icon name={icon} className="size-5" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block font-label text-label-lg">{label}</span>
                                            <span className="block text-label-md font-normal text-body-muted">
                                                {note}
                                            </span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </Panel>
                    {stats && (
                        <>
                            <div className="grid items-start gap-lg xl:grid-cols-12">
                                <RecentOrders
                                    orders={stats.recentOrders}
                                    basePath={`${root}/orders`}
                                    className="xl:col-span-8"
                                />
                                <Panel
                                    title="Recent Reviews"
                                    action={
                                        <Link
                                            href={`${root}/reviews`}
                                            className="font-label text-label-lg text-primary hover:underline"
                                        >
                                            See All
                                        </Link>
                                    }
                                    className="xl:col-span-4"
                                >
                                    {stats.recentReviews.length ? (
                                        <ul className="grid gap-3">
                                            {stats.recentReviews.map((review) => (
                                                <li
                                                    key={review._id}
                                                    className="rounded-media border border-border-subtle bg-light-green-surface p-md"
                                                >
                                                    <div className="flex items-start justify-between gap-3">
                                                        <p className="line-clamp-1 font-label text-label-lg">
                                                            {review.listingTitle ?? 'Marketplace item'}
                                                        </p>
                                                        <span
                                                            role="img"
                                                            aria-label={`${review.rating} out of 5 stars`}
                                                            className="inline-flex shrink-0 items-center gap-1 text-label-md font-semibold"
                                                        >
                                                            <Icon name="star-filled" className="size-3.5 text-warm-coral" />
                                                            {review.rating.toFixed(1)}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1 line-clamp-2 text-body-md text-body-muted">
                                                        “{review.comment}”
                                                    </p>
                                                    <p className="mt-1 text-label-md font-normal text-body-muted">
                                                        {shortDate(review.createdAt)}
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
                        </>
                    )}
                </div>
            )}
        </DashboardPage>
    );
}
