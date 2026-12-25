'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { apiRequest } from '@/services/api';

const buyerItems = [
    ['Overview', '', 'sparkle'],
    ['My Orders', 'orders', 'heart'],
    ['Wishlist', 'wishlist', 'star'],
    ['My Reviews', 'reviews', 'badge'],
    ['Become a Seller', 'become-seller', 'camera'],
    ['Profile Settings', 'profile', 'people'],
];
const sellerItems = [
    ['Overview', '', 'sparkle'],
    ['My Listings', 'listings', 'camera'],
    ['Create Listing', 'create-listing', 'badge'],
    ['My Sales', 'sales', 'heart'],
    ['My Purchases', 'purchases', 'bag'],
    ['Profile Settings', 'profile', 'people'],
];

export function DashboardFrame({
    role,
    name,
    children,
    logout,
}: {
    role: 'buyer' | 'seller';
    name: string;
    children: React.ReactNode;
    logout: () => void;
}) {
    const pathname = usePathname();
    const items = role === 'buyer' ? buyerItems : sellerItems;
    const root = `/dashboard/${role}`;
    const sellerSub = role === 'seller' && pathname === `${root}/create-listing`;
    const [notifications, setNotifications] = useState<
        Array<{ _id: string; title: string; message: string; read?: boolean }>
    >([]);
    const [notificationOpen, setNotificationOpen] = useState(false);
    useEffect(() => {
        apiRequest<{
            data: Array<{ _id: string; title: string; message: string; read?: boolean }>;
        }>('/api/dashboard/notifications')
            .then((result) => setNotifications(result.data || []))
            .catch(() => undefined);
    }, []);
    async function markRead() {
        try {
            await apiRequest('/api/dashboard/notifications/read', { method: 'PATCH' });
            setNotifications((current) => current.map((item) => ({ ...item, read: true })));
        } catch {
            /* Keep the notification panel available if the network is down. */
        }
    }
    const active =
        items.find(
            (item) =>
                item[1] &&
                (pathname === `${root}/${item[1]}` || pathname.startsWith(`${root}/${item[1]}/`)),
        ) || (pathname === root || sellerSub ? items[0] : items[0]);
    const nav = (
        <>
            <Link href="/" className="flex items-center gap-2.5 px-5 py-5">
                <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
                    <Icon name="camera" className="size-5" />
                </span>
                <span className="font-title text-sm font-bold">Bechedaw.com</span>
            </Link>
            <nav className="flex-1 space-y-1 px-3 py-3">
                {items.map(([label, slug, icon]) => (
                    <Link
                        key={slug}
                        href={slug ? `${root}/${slug}` : root}
                        aria-current={active?.[1] === slug ? 'page' : undefined}
                        className={`flex cursor-pointer items-center gap-3 rounded-full px-3 py-2.5 text-sm transition-colors ${active?.[1] === slug ? 'bg-soft-mint font-semibold text-primary-hover hover:bg-soft-mint' : 'text-primary-text hover:bg-light-green-surface hover:text-primary'}`}
                    >
                        <Icon name={icon as 'sparkle'} className="size-4" />
                        {label}
                    </Link>
                ))}
            </nav>
            <div className="border-t border-border-subtle p-3">
                <button
                    onClick={logout}
                    className="w-full cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm hover:bg-soft-coral"
                >
                    <Icon name="logout" className="mr-2 inline size-4 align-[-2px]" />Logout
                </button>
            </div>
        </>
    );
    return (
        <div className="min-h-screen bg-main-background text-primary-text">
            <aside className="fixed inset-y-0 left-0 hidden w-[250px] flex-col border-r border-border-subtle bg-white lg:flex">
                {nav}
            </aside>
            <div className="min-h-screen min-w-0 lg:pl-[250px]">
                <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 border-b border-border-subtle bg-white px-4 py-2 sm:px-7">
                    <div className="min-w-0">
                        <p className="text-[11px] text-secondary-text">
                            {role === 'seller' ? 'Verified Seller Studio' : 'Buyer Account'}
                        </p>
                        <p className="text-sm font-semibold">{active?.[0] || 'Dashboard'}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <Link
                            href="/explore"
                            className="hidden rounded-full bg-soft-mint px-4 py-2 text-xs font-semibold text-primary-hover transition-colors hover:bg-light-green-surface sm:inline-flex"
                        >
                            Browse Listings
                        </Link>
                        <div className="relative">
                            <button
                                onClick={() => setNotificationOpen((open) => !open)}
                                aria-label="Notifications"
                                aria-expanded={notificationOpen}
                                className="relative grid size-9 cursor-pointer place-items-center rounded-full border border-border-subtle transition-colors hover:bg-main-background"
                            >
                                <Icon name="bell" className="size-4" />
                                {notifications.some((item) => !item.read) && (
                                    <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-warm-coral" />
                                )}
                            </button>
                            {notificationOpen && (
                                <div className="absolute right-0 top-11 z-40 w-[min(88vw,360px)] rounded-2xl border border-border-subtle bg-white p-4 shadow-xl">
                                    <div className="flex items-center justify-between">
                                        <h2 className="font-semibold">Notifications</h2>
                                        <button
                                            onClick={() => void markRead()}
                                            className="text-xs text-primary"
                                        >
                                            Mark all read
                                        </button>
                                    </div>
                                    <div className="mt-3 max-h-80 space-y-2 overflow-y-auto">
                                        {notifications.length ? (
                                            notifications.map((item) => (
                                                <article
                                                    key={item._id}
                                                    className={`rounded-xl p-3 text-sm ${item.read ? 'bg-main-background' : 'bg-soft-mint'}`}
                                                >
                                                    <p className="font-semibold">{item.title}</p>
                                                    <p className="mt-1 text-xs text-secondary-text">
                                                        {item.message}
                                                    </p>
                                                </article>
                                            ))
                                        ) : (
                                            <p className="py-5 text-center text-sm text-secondary-text">
                                                You’re all caught up.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        <span className="grid size-9 place-items-center rounded-full bg-soft-mint text-xs font-bold">
                            {name.slice(0, 2).toUpperCase()}
                        </span>
                        <span className="hidden max-w-36 truncate text-xs sm:block">{name}</span>
                    </div>
                </header>
                <nav
                    aria-label={`${role} dashboard`}
                    className="flex gap-1 overflow-x-auto border-b border-border-subtle bg-white px-3 py-2 lg:hidden"
                >
                    {items.map(([label, slug]) => (
                        <Link
                            key={slug}
                            href={slug ? `${root}/${slug}` : root}
                        aria-current={active?.[1] === slug ? 'page' : undefined}
                        className={`shrink-0 rounded-full px-3 py-2 text-xs transition-colors ${active?.[1] === slug ? 'bg-soft-mint font-semibold text-primary-hover hover:bg-soft-mint' : 'text-secondary-text hover:bg-light-green-surface hover:text-primary'}`}
                        >
                            {label}
                        </Link>
                    ))}
                    <button
                        onClick={logout}
                        className="ml-auto shrink-0 rounded-full px-3 py-2 text-xs text-secondary-text hover:bg-soft-coral"
                    >
                        Log out
                    </button>
                </nav>
                <main className="mx-auto w-full max-w-container-max min-w-0 p-4 sm:p-6 lg:p-7">{children}</main>
            </div>
        </div>
    );
}
