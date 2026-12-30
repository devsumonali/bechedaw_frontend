'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useState } from 'react';
import { Icon, type IconName } from '@/components/shared/icon';
import { Logo } from '@/components/shared/logo';
import { NotificationBell } from '@/components/shared/notification-bell';
import { Avatar } from '@/components/ui/media';
import { ErrorState, FullPageSpinner } from '@/components/ui/feedback';
import { useRequiredSession } from '@/hooks/use-required-session';
import type { Role } from '@/lib/types';
import { useSession } from '@/providers/session';

type NavItem = [label: string, slug: string, icon: IconName];
const menus: Record<Role, { note: string; items: NavItem[] }> = {
    user: {
        note: 'My Account',
        items: [
            ['Overview', '', 'chart'],
            ['My Orders', 'orders', 'bag'],
            ['Payments', 'payments', 'card'],
            ['Wishlist', 'wishlist', 'heart'],
            ['My Reviews', 'reviews', 'star'],
            ['Become a Seller', 'become-seller', 'badge'],
            ['Profile Settings', 'profile', 'settings'],
        ],
    },
    seller: {
        note: 'Seller Studio',
        items: [
            ['Overview', '', 'chart'],
            ['My Listings', 'listings', 'tag'],
            ['Sales', 'sales', 'truck'],
            ['Payments', 'payments', 'card'],
            ['My Purchases', 'purchases', 'bag'],
            ['Wishlist', 'wishlist', 'heart'],
            ['My Reviews', 'reviews', 'star'],
            ['Profile Settings', 'profile', 'settings'],
        ],
    },
    admin: {
        note: 'Admin Console',
        items: [
            ['Overview', '', 'chart'],
            ['Users', 'users', 'people'],
            ['Sellers', 'sellers', 'badge'],
            ['Listings', 'listings', 'package'],
            ['Categories', 'categories', 'tag'],
            ['Orders', 'orders', 'bag'],
            ['Transactions', 'transactions', 'card'],
            ['Reviews', 'reviews', 'star'],
        ],
    },
};

const MenuContext = createContext<() => void>(() => undefined);

export function DashboardShell({ role, children }: { role: Role; children: React.ReactNode }) {
    const { user, status, logout, refresh } = useRequiredSession(role);
    const pathname = usePathname();
    const [isOpen, setOpen] = useState(false);
    if (!user)
        return status === 'error' ? (
            <div className="mx-auto max-w-2xl px-lg py-3xl">
                <ErrorState
                    message="Your account could not be loaded. Check your connection."
                    onRetry={() => void refresh()}
                />
            </div>
        ) : (
            <FullPageSpinner label="Opening your dashboard" />
        );
    const root = `/dashboard/${role}`;
    const { note, items } = menus[role];
    const navigation = (
        <>
            <div className="flex h-20 items-center border-b border-border-subtle px-5">
                <Logo note={note} />
            </div>
            <nav aria-label={note} className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                {items.map(([label, slug, icon]) => {
                    const href = slug ? `${root}/${slug}` : root;
                    const isActive = slug
                        ? pathname === href || pathname.startsWith(`${href}/`)
                        : pathname === root;
                    return (
                        <Link
                            key={slug}
                            href={href}
                            onClick={() => setOpen(false)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex items-center gap-3 rounded-btn px-4 py-2.5 font-label text-label-lg transition-colors ${isActive ? 'bg-soft-mint text-primary-hover' : 'font-medium text-primary-text hover:bg-light-green-surface hover:text-primary'}`}
                        >
                            <Icon name={icon} className="size-4 shrink-0" />
                            {label}
                        </Link>
                    );
                })}
            </nav>
            <div className="space-y-1 border-t border-border-subtle p-3">
                <Link
                    href="/"
                    className="flex items-center gap-3 rounded-btn px-4 py-2.5 font-label text-label-lg font-medium hover:bg-light-green-surface hover:text-primary"
                >
                    <Icon name="back" className="size-4" />
                    Back to Marketplace
                </Link>
                <button
                    type="button"
                    onClick={() => void logout()}
                    className="flex w-full items-center gap-3 rounded-btn px-4 py-2.5 text-left font-label text-label-lg font-medium hover:bg-soft-coral"
                >
                    <Icon name="logout" className="size-4 text-danger" />
                    Logout
                </button>
            </div>
        </>
    );
    return (
        <MenuContext value={() => setOpen(true)}>
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-border-subtle bg-white-surface lg:flex">
                {navigation}
            </aside>
            <div className="min-w-0 lg:pl-[252px]">{children}</div>
            {isOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setOpen(false)}
                        className="absolute inset-0 bg-primary-text/40"
                    />
                    <aside className="relative flex h-full w-[min(84vw,290px)] flex-col bg-white-surface shadow-xl">
                        {navigation}
                    </aside>
                </div>
            )}
        </MenuContext>
    );
}

/** One dashboard screen: a sticky title bar with the content below it. */
export function DashboardPage({
    title,
    trail = [],
    badge,
    actions,
    children,
}: {
    title: string;
    trail?: Array<[string, string]>;
    badge?: React.ReactNode;
    actions?: React.ReactNode;
    children: React.ReactNode;
}) {
    const openMenu = useContext(MenuContext);
    const { user } = useSession();
    return (
        <>
            <header className="sticky top-0 z-20 flex min-h-20 items-center gap-3 border-b border-border-subtle bg-white-surface px-4 py-2 sm:px-lg">
                <button
                    type="button"
                    onClick={openMenu}
                    aria-label="Open menu"
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-border-subtle hover:bg-soft-mint lg:hidden"
                >
                    <Icon name="menu" className="size-5" />
                </button>
                <div className="min-w-0 flex-1">
                    {trail.length > 0 && (
                        <nav
                            aria-label="Breadcrumb"
                            className="flex gap-1.5 truncate text-label-md font-normal text-body-muted"
                        >
                            {trail.map(([label, href]) => (
                                <span key={href} className="flex gap-1.5">
                                    <Link href={href} className="hover:text-primary hover:underline">
                                        {label}
                                    </Link>
                                    <span aria-hidden="true">/</span>
                                </span>
                            ))}
                        </nav>
                    )}
                    <div className="flex items-center gap-3">
                        <h1 className="truncate font-headline text-title-lg sm:text-headline-md-mobile">
                            {title}
                        </h1>
                        {badge && (
                            <span className="hidden shrink-0 rounded-full bg-soft-mint px-3 py-1 font-label text-label-md font-semibold text-primary-hover sm:inline">
                                {badge}
                            </span>
                        )}
                    </div>
                </div>
                <NotificationBell />
                <Avatar name={user?.name} image={user?.image} />
            </header>
            <main className="mx-auto w-full max-w-container-max p-4 sm:p-lg">
                {actions && (
                    <div className="mb-lg flex flex-wrap items-center gap-3">{actions}</div>
                )}
                {children}
            </main>
        </>
    );
}
