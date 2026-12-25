'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/shared/icon';

const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const items = [
    { label: 'Overview', href: '/dashboard/admin', icon: 'sparkle' },
    { label: 'Users', href: '/dashboard/admin/users', icon: 'people' },
    { label: 'Sellers', href: '/dashboard/admin/sellers', icon: 'badge' },
    { label: 'Seller Applications', href: '/dashboard/admin/applications', icon: 'people' },
    { label: 'Listings', href: '/dashboard/admin/listings', icon: 'camera' },
    { label: 'Categories', href: '/dashboard/admin/categories', icon: 'pin' },
    { label: 'Orders', href: '/dashboard/admin/orders', icon: 'heart' },
    { label: 'Transactions', href: '/dashboard/admin/transactions', icon: 'shield' },
    { label: 'Reviews', href: '/dashboard/admin/reviews', icon: 'star' },
] as const;

export function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [ready, setReady] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    useEffect(() => {
        let live = true;
        fetch(`${api}/api/auth/get-session`, { credentials: 'include' })
            .then(async (response) => {
                const data = await response.json();
                if (!live) return;
                if (!data?.user) router.replace('/login');
                else if (data.user.role !== 'admin') router.replace('/');
                else setReady(true);
            })
            .catch(() => {
                if (live) router.replace('/login');
            });
        return () => {
            live = false;
        };
    }, [router]);
    async function logout() {
        try {
            await fetch(`${api}/api/auth/sign-out`, { method: 'POST', credentials: 'include' });
        } finally {
            router.replace('/login');
        }
    }
    const active =
        items.find((item) => item.href === pathname) ??
        items.find((item) => item.href !== '/dashboard/admin' && pathname.startsWith(item.href));
    const sidebar = (
        <>
            <Link href="/" className="flex items-center gap-2.5 px-5 py-5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon name="camera" className="size-5" />
                </span>
                <span>
                    <span className="block font-title text-label-lg font-bold text-primary-text">
                        Bechedaw.com
                    </span>
                    <span className="font-body text-label-sm text-secondary-text">
                        Admin Console
                    </span>
                </span>
            </Link>
            <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3 py-3">
                {items.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active?.href === item.href ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-btn px-3 py-2.5 font-label text-label-md transition-colors ${active?.href === item.href ? 'bg-soft-mint font-semibold text-primary-hover hover:bg-soft-mint' : 'text-primary-text hover:bg-light-green-surface hover:text-primary'}`}
                    >
                        <Icon name={item.icon} className="size-4 shrink-0" />
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>
            <div className="border-t border-border-subtle p-3">
                <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-btn px-3 py-2.5 text-left font-label text-label-md text-primary-text hover:bg-soft-coral"
                >
                    <span className="text-lg leading-none">↪</span>Logout
                </button>
            </div>
        </>
    );
    return (
        <div className="min-h-screen bg-main-background text-primary-text">
            {ready ? (
                <>
                    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-border-subtle bg-white-surface lg:flex">
                        {sidebar}
                    </aside>
                    <div className="min-h-screen min-w-0 lg:pl-[252px]">
                        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 border-b border-border-subtle bg-white-surface px-4 py-2 sm:px-7">
                            <button
                                onClick={() => setMobileOpen(true)}
                                className="shrink-0 rounded-lg border border-border-subtle p-2 transition-colors hover:bg-main-background lg:hidden"
                                aria-label="Open admin menu"
                            >
                                <Icon name="menu" className="size-5" />
                            </button>
                            <p className="min-w-0 flex-1 truncate font-title text-title-md font-bold">
                                {active?.label || 'Admin Console'}
                            </p>
                            <Link
                                href="/"
                                className="shrink-0 font-label text-label-md text-primary hover:underline"
                            >
                                View marketplace
                            </Link>
                        </header>
                        <main className="mx-auto w-full max-w-[1408px] min-w-0 p-4 sm:p-6 lg:p-7">{children}</main>
                    </div>
                    {mobileOpen && (
                        <div
                            className="fixed inset-0 z-40 bg-primary-text/30 lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        >
                            <aside
                                className="flex h-full w-[min(82vw,270px)] flex-col bg-white-surface shadow-xl"
                                onClick={(event) => event.stopPropagation()}
                            >
                                {sidebar}
                            </aside>
                        </div>
                    )}
                </>
            ) : (
                <div className="grid min-h-screen place-items-center">
                    <div
                        className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary"
                        aria-label="Checking admin access"
                    />
                </div>
            )}
        </div>
    );
}
