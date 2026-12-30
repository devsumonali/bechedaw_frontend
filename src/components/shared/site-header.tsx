'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useState, type FormEvent } from 'react';
import { Icon, type IconName } from '@/components/shared/icon';
import { Logo } from '@/components/shared/logo';
import { NotificationBell } from '@/components/shared/notification-bell';
import { ButtonLink } from '@/components/ui/button';
import { Avatar } from '@/components/ui/media';
import { useDismiss } from '@/hooks/use-dismiss';
import { dashboardFor, mainLinks } from '@/lib/site';
import type { SessionUser } from '@/lib/types';
import { useSession } from '@/providers/session';

function accountLinks(user: SessionUser): Array<[string, string, IconName]> {
    const home = dashboardFor(user.role);
    if (user.role === 'admin') return [['Admin Dashboard', home, 'chart']];
    if (user.role === 'seller')
        return [
            ['Seller Dashboard', home, 'chart'],
            ['My Listings', `${home}/listings`, 'tag'],
            ['My Orders', `${home}/purchases`, 'bag'],
            ['Wishlist', `${home}/wishlist`, 'heart'],
            ['Profile Settings', `${home}/profile`, 'settings'],
        ];
    return [
        ['My Dashboard', home, 'chart'],
        ['My Orders', `${home}/orders`, 'bag'],
        ['Wishlist', `${home}/wishlist`, 'heart'],
        ['Profile Settings', `${home}/profile`, 'settings'],
    ];
}

const menuItem =
    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left font-label text-label-lg text-primary-text transition-colors hover:bg-soft-mint hover:text-primary-hover';

function AccountMenu({ user, logout }: { user: SessionUser; logout: () => Promise<void> }) {
    const [isOpen, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss<HTMLDivElement>(isOpen, close);
    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                aria-expanded={isOpen}
                aria-label="Account menu"
                onClick={() => setOpen(!isOpen)}
                className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-white-surface p-0.5 pr-2.5 transition-colors hover:border-primary"
            >
                <Avatar name={user.name} image={user.image} className="size-9 text-label-md" />
                <Icon name="down" className="size-4 text-body-muted" />
            </button>
            {isOpen && (
                <div className="absolute right-0 top-12 z-50 w-64 rounded-card border border-border-subtle bg-white-surface p-2 shadow-[0_24px_60px_rgba(41,60,53,0.16)]">
                    <div className="border-b border-border-subtle px-3 pb-3 pt-2">
                        <p className="truncate font-title text-title-md">{user.name}</p>
                        <p className="truncate text-label-md font-normal text-body-muted">
                            {user.email}
                        </p>
                    </div>
                    <nav aria-label="Account" className="py-2">
                        {accountLinks(user).map(([label, href, icon]) => (
                            <Link key={href} href={href} onClick={close} className={menuItem}>
                                <Icon name={icon} className="size-4 text-primary" />
                                {label}
                            </Link>
                        ))}
                    </nav>
                    <button
                        type="button"
                        onClick={() => void logout()}
                        className={`${menuItem} border-t border-border-subtle`}
                    >
                        <Icon name="logout" className="size-4 text-danger" />
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}

function SearchBar({ onDone, className = '' }: { onDone?: () => void; className?: string }) {
    const router = useRouter();
    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get('q') ?? '').trim();
        router.push(query ? `/explore?q=${encodeURIComponent(query)}` : '/explore');
        onDone?.();
    }
    return (
        <form
            role="search"
            onSubmit={submit}
            className={`flex h-11 items-center rounded-btn border border-border-subtle bg-main-background pl-4 pr-1 transition-colors focus-within:border-primary focus-within:bg-white-surface ${className}`}
        >
            <input
                name="q"
                type="search"
                aria-label="Search listings"
                placeholder="Search listings"
                className="min-w-0 flex-1 bg-transparent text-label-lg font-normal outline-none placeholder:text-body-muted"
            />
            <button
                type="submit"
                aria-label="Search"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-soft-mint text-primary transition-colors hover:bg-primary hover:text-white"
            >
                <Icon name="search" className="size-4" />
            </button>
        </form>
    );
}

export function SiteHeader() {
    const pathname = usePathname();
    const { user, status, logout } = useSession();
    const [isOpen, setOpen] = useState(false);
    const isCurrent = (href: string) =>
        pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
    const linkClass = (href: string) =>
        `rounded-btn px-3 py-2 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${isCurrent(href) ? 'bg-soft-mint text-primary-hover' : 'text-primary-text hover:bg-light-green-surface hover:text-primary'}`;
    return (
        <header className="sticky top-0 z-50 border-b border-border-subtle bg-white-surface shadow-[0_4px_20px_rgba(41,60,53,0.03)]">
            <div className="mx-auto flex h-20 max-w-container-max items-center gap-md px-lg xl:px-xl">
                <Logo />
                <nav aria-label="Primary" className="hidden items-center xl:flex">
                    {mainLinks.map(([label, href]) => (
                        <Link
                            key={href}
                            href={href}
                            aria-current={isCurrent(href) ? 'page' : undefined}
                            className={linkClass(href)}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <SearchBar className="ml-auto hidden w-full max-w-72 min-w-44 md:flex" />
                <div className="ml-auto flex shrink-0 items-center gap-sm md:ml-0">
                    {user ? (
                        <>
                            <NotificationBell />
                            <AccountMenu user={user} logout={logout} />
                        </>
                    ) : status === 'loading' ? (
                        <span aria-hidden="true" className="d-skeleton h-10 w-24 rounded-btn bg-soft-mint" />
                    ) : (
                        <>
                            <ButtonLink href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">
                                Login
                            </ButtonLink>
                            <ButtonLink href="/register" variant="secondary" size="sm" className="hidden sm:inline-flex">
                                Register
                            </ButtonLink>
                            <ButtonLink href="/sell" size="sm" className="hidden lg:inline-flex">
                                Start Selling
                            </ButtonLink>
                        </>
                    )}
                    <button
                        type="button"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen(!isOpen)}
                        className="grid size-10 place-items-center rounded-full border border-border-subtle bg-main-background text-primary-text xl:hidden"
                    >
                        <Icon name={isOpen ? 'close' : 'menu'} className="size-5" />
                    </button>
                </div>
            </div>
            {isOpen && (
                <div
                    id="mobile-menu"
                    className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border-subtle bg-white-surface px-lg py-lg xl:hidden"
                >
                    <SearchBar className="mb-md md:hidden" onDone={() => setOpen(false)} />
                    <nav aria-label="Mobile" className="flex flex-col gap-1">
                        {mainLinks.map(([label, href]) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                aria-current={isCurrent(href) ? 'page' : undefined}
                                className={linkClass(href)}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>
                    {!user && status !== 'loading' && (
                        <div className="mt-md flex flex-wrap gap-sm border-t border-border-subtle pt-md lg:hidden">
                            <ButtonLink href="/login" variant="secondary" size="sm" onClick={() => setOpen(false)}>
                                Login
                            </ButtonLink>
                            <ButtonLink href="/register" variant="secondary" size="sm" onClick={() => setOpen(false)}>
                                Register
                            </ButtonLink>
                            <ButtonLink href="/sell" size="sm" onClick={() => setOpen(false)}>
                                Start Selling
                            </ButtonLink>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
