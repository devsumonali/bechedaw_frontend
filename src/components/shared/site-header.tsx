'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/shared/icon';

const links = [
    ['Home', '/'],
    ['Browse Listings', '/explore'],
    ['Categories', '/categories'],
    ['About Us', '/about'],
    ['Contact', '/contact'],
];

export function SiteHeader() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    return (
        <header className="sticky top-0 z-50 border-b border-border-subtle bg-white-surface/90 shadow-[0_4px_20px_rgba(41,60,53,0.03)] backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-container-max items-center justify-between gap-lg px-lg lg:px-xl">
                <Link
                    href="/"
                    aria-label="Bechedaw.com home"
                    className="group flex shrink-0 items-center gap-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <span className="flex size-10 items-center justify-center rounded-md bg-linear-to-br from-primary to-primary-hover text-white shadow-sm transition-transform duration-state-change group-hover:scale-105">
                        <Icon name="camera" className="size-5" />
                    </span>
                    <span className="font-title text-title-lg tracking-tight text-primary-text">
                        Bechedaw<span className="text-primary">.com</span>
                    </span>
                </Link>
                <nav aria-label="Primary Navigation" className="hidden items-center gap-lg lg:flex">
                    {links.map(([label, href]) => {
                        const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
                        return (
                        <Link
                            key={label}
                            href={href}
                            aria-current={isActive ? 'page' : undefined}
                            className={`rounded-btn px-sm py-xs font-label text-label-lg transition-colors duration-state-change ${isActive ? 'bg-soft-mint font-semibold text-primary-hover hover:bg-soft-mint' : 'text-primary-text hover:bg-light-green-surface hover:text-primary'}`}
                        >
                            {label}
                        </Link>
                        );
                    })}
                </nav>
                <div className="hidden shrink-0 items-center gap-sm md:flex">
                    <Link
                        href="/explore"
                        aria-label="Search listings"
                        className="flex size-10 items-center justify-center rounded-btn border border-border-subtle bg-main-background text-primary-text transition-colors hover:border-primary hover:bg-soft-mint hover:text-primary"
                    >
                        <Icon name="search" className="size-4" />
                    </Link>
                    <Link
                        href="/login"
                        className="flex h-10 items-center justify-center rounded-btn px-md font-label text-label-lg text-primary-text transition-colors hover:bg-soft-mint"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className="flex h-10 items-center justify-center rounded-btn border border-border-subtle bg-white-surface px-md font-label text-label-lg text-primary-text transition-colors hover:border-primary hover:bg-soft-mint"
                    >
                        Register
                    </Link>
                    <Link
                        href="/sell"
                        className="flex h-10 items-center justify-center rounded-btn bg-linear-to-r from-primary to-primary-hover px-lg font-label text-label-lg text-white shadow-sm transition-all hover:from-primary-hover hover:to-primary"
                    >
                        Start Selling
                    </Link>
                </div>
                <button
                    type="button"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    className="flex size-10 items-center justify-center rounded-btn border border-border-subtle bg-main-background text-primary-text md:hidden"
                >
                    <Icon name={open ? 'close' : 'menu'} className="size-5" />
                </button>
            </div>
            {open && (
                <div className="border-t border-border-subtle bg-white-surface px-lg py-lg lg:hidden">
                    <nav aria-label="Mobile Navigation" className="flex flex-col gap-md">
                        {links.map(([label, href]) => {
                            const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
                            return (
                            <Link
                                key={label}
                                href={href}
                                onClick={() => setOpen(false)}
                                aria-current={isActive ? 'page' : undefined}
                                className={`rounded-xl px-3 py-2 font-label text-label-lg transition-colors ${isActive ? 'bg-soft-mint font-semibold text-primary-hover' : 'text-primary-text hover:bg-light-green-surface hover:text-primary'}`}
                            >
                                {label}
                            </Link>
                            );
                        })}
                        <div className="flex flex-wrap gap-sm border-t border-border-subtle pt-md">
                            <Link
                                href="/login"
                                className="flex h-10 items-center justify-center rounded-btn border border-border-subtle px-lg font-label text-label-lg"
                            >
                                Login
                            </Link>
                            <Link
                                href="/sell"
                                className="flex h-10 items-center justify-center rounded-btn bg-primary px-lg font-label text-label-lg text-white"
                            >
                                Start Selling
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
