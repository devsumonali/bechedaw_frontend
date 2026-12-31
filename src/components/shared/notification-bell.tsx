'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { useDismiss } from '@/hooks/use-dismiss';
import { dateTime } from '@/lib/format';
import type { Notification } from '@/lib/types';
import { apiSend } from '@/services/api';

export function NotificationBell() {
    const [isOpen, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss<HTMLDivElement>(isOpen, close);
    const { data, error, reload } = useApi<{ data: Notification[] }>('/api/notifications');
    const { busy, run } = useAction();
    const items = data?.data ?? [];
    const unread = items.filter((item) => !item.read).length;
    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                aria-expanded={isOpen}
                aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
                onClick={() => {
                    if (!isOpen) reload();
                    setOpen(!isOpen);
                }}
                className="relative grid size-10 place-items-center rounded-full border border-border-subtle bg-white-surface transition-colors hover:border-primary hover:bg-soft-mint"
            >
                <Icon name="bell" className="size-4" />
                {unread > 0 && (
                    <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-warm-coral px-1 text-[11px] font-bold leading-5 text-primary-text">
                        {unread > 9 ? '9+' : unread}
                    </span>
                )}
            </button>
            {isOpen && (
                <div className="fixed inset-x-4 top-20 z-50 rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_24px_60px_rgba(41,60,53,0.16)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-96">
                    <div className="flex items-center justify-between gap-3 px-1">
                        <h2 className="font-title text-title-md">Notifications</h2>
                        {unread > 0 && (
                            <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                    void run(async () => {
                                        await apiSend('PATCH', '/api/notifications/read');
                                        reload();
                                    })
                                }
                                className="font-label text-label-md font-semibold text-primary hover:underline"
                            >
                                Mark all as read
                            </button>
                        )}
                    </div>
                    <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
                        {items.map((item) => (
                            <Link
                                key={item._id}
                                href={item.link || '/dashboard'}
                                onClick={close}
                                className={`block rounded-media p-3 transition-colors hover:bg-light-green-surface ${item.read ? 'bg-main-background' : 'bg-soft-mint'}`}
                            >
                                <span className="block font-title text-label-lg">{item.title}</span>
                                <span className="mt-0.5 block text-label-md font-normal text-body-muted">
                                    {item.message}
                                </span>
                                <span className="mt-1 block text-label-sm text-body-muted">
                                    {dateTime(item.createdAt)}
                                </span>
                            </Link>
                        ))}
                        {!items.length && (
                            <p className="py-8 text-center text-body-md text-body-muted">
                                {error || (data ? 'You’re all caught up.' : 'Loading…')}
                            </p>
                        )}
                    </div>
                    <Link
                        href="/notifications"
                        onClick={close}
                        className="mt-3 block rounded-btn border border-border-subtle py-2 text-center font-label text-label-md font-semibold transition-colors hover:border-primary hover:bg-soft-mint"
                    >
                        See All Notifications
                    </Link>
                </div>
            )}
        </div>
    );
}
