'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useState } from 'react';
import { Icon, type IconName } from '@/components/shared/icon';
import { Logo } from '@/components/shared/logo';
import { NotificationBell } from '@/components/shared/notification-bell';
import { Avatar } from '@/components/ui/media';
import { ErrorState, FullPageSpinner } from '@/components/ui/feedback';
import { useApi } from '@/hooks/use-api';
import { useRequiredSession } from '@/hooks/use-required-session';
import { count } from '@/lib/format';
import type { Role } from '@/lib/types';
import { useSession } from '@/providers/session';

/** The last part lists pages that have no menu item of their own but belong to this one. */
type NavItem = [label: string, slug: string, icon: IconName, related?: string[]];
const menus: Record<Role, { note: string; items: NavItem[] }> = {
    user: {
        note: 'Buyer Account',
        items: [
            ['Overview', '', 'dashboard'],
            ['My Orders', 'orders', 'package'],
            ['Payments', 'payments', 'card'],
            ['Wishlist', 'wishlist', 'heart'],
            ['My Reviews', 'reviews', 'star'],
            ['Become a Seller', 'become-seller', 'store'],
            ['Profile Settings', 'profile', 'settings'],
        ],
    },
    seller: {
        note: 'Seller Studio',
        items: [
            ['Overview', '', 'dashboard'],
            ['My Listings', 'listings', 'tag'],
            ['Create Listing', 'listings/create', 'plus-circle'],
            ['My Sales', 'sales', 'trend', ['payments']],
            ['My Purchases', 'purchases', 'bag', ['wishlist', 'reviews']],
            ['Profile Settings', 'profile', 'settings'],
        ],
    },
    admin: {
        note: 'Admin Console',
        items: [
            ['Overview', '', 'dashboard'],
            ['Users', 'users', 'people'],
            ['Sellers', 'sellers', 'store'],
            ['Listings', 'listings', 'layers'],
            ['Categories', 'categories', 'categories'],
            ['Orders', 'orders', 'package'],
            ['Transactions', 'transactions', 'card'],
            ['Reviews', 'reviews', 'star'],
        ],
    },
};

/** Selling pages stay locked until an admin approves the seller. */
const sellingPages = ['listings', 'listings/create', 'sales'];

/** What is waiting for the admin team, and the totals on the filter tabs. */
export type AdminCounts = {
    pendingApplications: number;
    rejectedApplications: number;
    approvedSellers: number;
    pendingListings: number;
    activeListings: number;
    refundRequests: number;
};

const ShellContext = createContext<{ openMenu: () => void; note: string; counts?: AdminCounts }>({
    openMenu: () => {},
    note: '',
});
export const useAdminCounts = () => useContext(ShellContext).counts;

export function DashboardShell({ role, children }: { role: Role; children: React.ReactNode }) {
    const { user, status, logout, refresh } = useRequiredSession(role);
    const pathname = usePathname();
    const [isOpen, setOpen] = useState(false);
    // The path is part of the address, so the counts load again whenever another screen opens.
    const { data } = useApi<{ data: AdminCounts }>(
        user?.role === 'admin' ? `/api/admin/counts?for=${encodeURIComponent(pathname)}` : null,
    );
    const counts = data?.data;
    const waiting: Record<string, number | undefined> = {
        sellers: counts?.pendingApplications,
        listings: counts?.pendingListings,
        orders: counts?.refundRequests,
    };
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
    const canSell = user.sellerStatus === 'approved' && !user.isSuspended;
    const isLocked = role === 'seller' && !canSell;
    const page = pathname.slice(root.length + 1);
    const isIn = (slug: string) => page === slug || page.startsWith(`${slug}/`);
    // "Create Listing" sits inside "My Listings", so the longest match is the current item.
    const [, current = ''] =
        items
            .filter(([, slug, , related = []]) => slug && [slug, ...related].some(isIn))
            .sort((a, b) => b[1].length - a[1].length)[0] ?? [];
    const navigation = (
        <>
            <div className="flex h-20 shrink-0 items-center px-6">
                <Logo note={role === 'admin' ? note : undefined} />
            </div>
            <nav aria-label={note} className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                {items.map(([label, slug, icon]) => {
                    if (isLocked && sellingPages.includes(slug))
                        return (
                            <span
                                key={slug}
                                title="Opens after an admin approves your account"
                                className="flex items-center gap-3 px-4 py-2.5 font-label text-label-lg font-medium text-secondary-text"
                            >
                                <Icon name={icon} className="size-4 shrink-0" />
                                {label}
                                <Icon name="lock" className="ml-auto size-3.5 shrink-0" />
                                <span className="sr-only">(locked)</span>
                            </span>
                        );
                    const isStatus = isLocked && !slug;
                    const isActive = slug === current && (slug !== '' || page === '' || isLocked);
                    return (
                        <Link
                            key={slug}
                            href={slug ? `${root}/${slug}` : root}
                            onClick={() => setOpen(false)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex items-center gap-3 rounded-input px-4 py-2.5 font-label text-label-lg transition-colors ${isActive ? 'bg-soft-mint text-primary-text' : 'font-medium text-body-muted hover:bg-light-green-surface hover:text-primary-text'}`}
                        >
                            <Icon name={isStatus ? 'clock' : icon}
                                className={`size-4 shrink-0 ${isActive ? 'text-primary' : ''}`}
                            />
                            {isStatus ? 'Application Status' : label}
                            {role === 'admin' && Boolean(waiting[slug]) && (
                                <span className="ml-auto rounded-full bg-soft-peach px-2.5 py-0.5 text-label-sm font-semibold tabular-nums text-primary-text">
                                    {count(waiting[slug])}
                                    <span className="sr-only"> waiting</span>
                                </span>
                            )}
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
        <ShellContext value={{ openMenu: () => setOpen(true), note, counts }}>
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
        </ShellContext>
    );
}

/** One dashboard screen: a sticky title bar with the content below it. */
export function DashboardPage({
    title,
    eyebrow,
    trail = [],
    reference,
    badge,
    action,
    actions,
    children,
}: {
    title: string;
    /** The small line above the title. The breadcrumb takes its place on inner pages. */
    eyebrow?: string;
    trail?: Array<[string, string]>;
    /** A short number that follows the breadcrumb, such as an order ID. */
    reference?: string;
    badge?: React.ReactNode;
    /** The main button of the page. It sits in the title bar, or under it on phones. */
    action?: React.ReactNode;
    /** Buttons for one record. They sit in the title bar, or above the content on small screens. */
    actions?: React.ReactNode;
    children: React.ReactNode;
}) {
    const { openMenu, note } = useContext(ShellContext);
    const { user } = useSession();
    const pathname = usePathname();
    const [, parent = ''] = trail.at(-1) ?? [];
    const isInner = Boolean(parent) && parent !== pathname;
    const isVerifiedSeller = user?.role === 'seller' && user.sellerStatus === 'approved';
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
                {isInner && (
                    <Link
                        href={parent}
                        aria-label={`Back to ${trail.at(-1)![0]}`}
                        className="grid size-10 shrink-0 place-items-center rounded-full border border-border-subtle transition-colors hover:border-primary hover:bg-soft-mint max-sm:hidden"
                    >
                        <Icon name="back" className="size-4" />
                    </Link>
                )}
                <div className="min-w-0 flex-1">
                    {trail.length === 0 ? (
                        <p className="truncate text-label-md font-normal text-body-muted">
                            {eyebrow ?? note}
                        </p>
                    ) : (
                        <nav
                            aria-label="Breadcrumb"
                            className="flex gap-1.5 truncate text-label-md font-normal text-body-muted"
                        >
                            {trail.map(([label, href], index) => (
                                <span key={href} className="flex gap-1.5">
                                    <Link href={href} className="hover:text-primary hover:underline">
                                        {label}
                                    </Link>
                                    {index < trail.length - 1 && <span aria-hidden="true">/</span>}
                                </span>
                            ))}
                            {reference && <span>/ {reference}</span>}
                        </nav>
                    )}
                    <div className="flex items-center gap-3">
                        <h1 className="truncate font-headline text-title-lg sm:text-headline-md-mobile">
                            {title}
                        </h1>
                    </div>
                </div>
                {badge && (
                    <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 font-label text-label-md font-semibold text-primary-hover sm:inline-flex">
                        {badge}
                    </span>
                )}
                {action && <div className="max-sm:hidden">{action}</div>}
                {actions && <div className="flex gap-2 max-xl:hidden">{actions}</div>}
                <NotificationBell />
                <Avatar name={user?.name} image={user?.image} />
                {isVerifiedSeller && (
                    <div className="max-w-40 leading-tight max-xl:hidden">
                        <p className="truncate font-label text-label-md font-semibold">{user.name}</p>
                        <p className="text-label-sm text-primary">Verified Seller</p>
                    </div>
                )}
            </header>
            <main className="mx-auto w-full max-w-container-max p-4 sm:p-lg">
                {(action || badge) && (
                    <div className="mb-md flex flex-wrap items-center gap-3 sm:hidden">
                        {action}
                        {badge && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 font-label text-label-md font-semibold text-primary-hover">
                                {badge}
                            </span>
                        )}
                    </div>
                )}
                {actions && (
                    <div className="mb-lg flex flex-wrap items-center gap-3 xl:hidden">{actions}</div>
                )}
                {children}
            </main>
        </>
    );
}
