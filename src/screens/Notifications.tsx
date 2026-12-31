'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon, type IconName } from '@/components/shared/icon';
import { Button } from '@/components/ui/button';
import { BlockSkeleton, EmptyState, ErrorState, FullPageSpinner } from '@/components/ui/feedback';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { useRequiredSession } from '@/hooks/use-required-session';
import { dateTime } from '@/lib/format';
import type { Notification } from '@/lib/types';
import { apiSend } from '@/services/api';

const isPriceDrop = (item: Notification) => item.type === 'price_drop';
const isOrder = (item: Notification) => /^(order|payment|refund|payout|review)/.test(item.type ?? '');
const tabs = [
    { label: 'All', matches: () => true },
    { label: 'Orders', matches: isOrder },
    { label: 'Price Drops', matches: isPriceDrop },
];

const iconFor = (item: Notification): IconName =>
    isPriceDrop(item) ? 'tag' : isOrder(item) ? 'truck' : 'shield';

export function Notifications() {
    const { user, status } = useRequiredSession('user', 'seller', 'admin');
    const { data, error, reload } = useApi<{ data: Notification[] }>(
        user ? '/api/notifications' : null,
    );
    const { busy, run } = useAction();
    const [tab, setTab] = useState(0);
    if (!user && status !== 'error') return <FullPageSpinner label="Checking your account" />;
    const items = data?.data;
    const shown = items?.filter(tabs[tab].matches);
    return (
        <main className="min-h-[70vh] bg-main-background">
            <div className="mx-auto max-w-5xl px-lg py-xl lg:py-2xl">
                <div className="flex flex-wrap items-center justify-between gap-md">
                    <div>
                        <h1 className="font-headline text-headline-lg-mobile lg:text-[32px] lg:leading-10">
                            Notification Center
                        </h1>
                        <p className="mt-1 text-body-lg text-body-muted">
                            Stay updated on order shipments, price drops, and verification alerts.
                        </p>
                    </div>
                    <Button
                        variant="secondary"
                        busy={busy}
                        disabled={!items?.some((item) => !item.read)}
                        onClick={() =>
                            void run(async () => {
                                await apiSend('PATCH', '/api/notifications/read');
                                reload();
                            }, 'All notifications are read.')
                        }
                    >
                        Mark All as Read
                    </Button>
                </div>
                <div role="group" aria-label="Notification type" className="mt-lg flex flex-wrap gap-2">
                    {tabs.map(({ label }, index) => (
                        <button
                            key={label}
                            type="button"
                            aria-pressed={index === tab}
                            onClick={() => setTab(index)}
                            className={`h-10 rounded-btn border px-4 font-label text-label-lg transition-colors ${index === tab ? 'border-primary bg-primary text-white' : 'border-border-subtle bg-white-surface hover:border-primary'}`}
                        >
                            {label}
                            {index === 0 && items && ` (${items.length})`}
                        </button>
                    ))}
                </div>
                <div className="mt-lg">
                    {error || !user ? (
                        <ErrorState
                            message={error || 'Bechedaw could not be reached. Refresh the page to try again.'}
                            onRetry={user ? reload : undefined}
                        />
                    ) : !shown ? (
                        <BlockSkeleton blocks={3} />
                    ) : shown.length ? (
                        <ul className="grid gap-3">
                            {shown.map((item) => (
                                <li key={item._id}>
                                    <Link
                                        href={item.link || '/dashboard'}
                                        className={`flex gap-md rounded-card border p-lg transition-colors hover:border-primary ${
                                            item.read
                                                ? 'border-border-subtle bg-light-green-surface'
                                                : isPriceDrop(item)
                                                  ? 'border-l-4 border-warm-coral bg-white-surface'
                                                  : 'border-l-4 border-primary bg-white-surface'
                                        }`}
                                    >
                                        <span
                                            className={`grid size-11 shrink-0 place-items-center rounded-full ${isPriceDrop(item) ? 'bg-soft-peach text-[#b8543a]' : item.read ? 'bg-white-surface text-primary' : 'bg-soft-mint text-primary'}`}
                                        >
                                            <Icon name={iconFor(item)} className="size-5" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                                                <span className="font-title text-title-md">
                                                    {!item.read && <span className="sr-only">New: </span>}
                                                    {item.title}
                                                </span>
                                                <span className="text-label-md font-normal text-body-muted">
                                                    {dateTime(item.createdAt)}
                                                </span>
                                            </span>
                                            <span className="mt-1 block text-body-md text-body-muted">
                                                {item.message}
                                            </span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <EmptyState icon="bell" title="You’re all caught up">
                            {tab
                                ? 'There are no notifications of this type.'
                                : 'Updates about your orders and saved items appear here.'}
                        </EmptyState>
                    )}
                </div>
            </div>
        </main>
    );
}
