'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export function HomeHero({ onSearch }: { onSearch: (query: string, category: string) => void }) {
    return (
        <section
            className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#E9F5EF_0%,#FFF9F1_52%,#FCEFE8_100%)] py-2xl lg:py-section"
            id="top"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 size-[460px] rounded-full bg-soft-mint opacity-80 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 left-8 size-[340px] rounded-full bg-soft-peach opacity-75 blur-3xl"
            />
            <div className="relative mx-auto grid max-w-container-max grid-cols-1 items-center gap-xl px-lg lg:grid-cols-12 lg:gap-2xl lg:px-xl">
                <div className="flex flex-col gap-lg lg:col-span-7">
                    <div className="inline-flex self-start items-center gap-sm rounded-full border border-border-subtle bg-white-surface/90 px-md py-xs shadow-[0_4px_14px_rgba(41,60,53,0.04)] backdrop-blur-sm">
                        <span className="size-2 rounded-full bg-primary" />
                        <Icon name="shield" className="size-4 text-primary" />
                        <span className="font-label text-label-md text-primary-text">
                            Bangladesh&apos;s Trusted Community Marketplace
                        </span>
                    </div>
                    <h1 className="font-display text-display-lg-mobile text-primary-text lg:text-display-lg">
                        Find Great Deals. Give Good Things a{' '}
                        <span className="bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
                            New Life.
                        </span>
                    </h1>
                    <p className="max-w-[36rem] text-pretty font-body text-body-lg text-body-muted">
                        Discover pre-loved treasures, shop smarter, and give your unused items a new
                        home with a trusted community.
                    </p>
                    <form
                        action="#featured"
                        onSubmit={(event) => {
                            event.preventDefault();
                            const form = new FormData(event.currentTarget);
                            onSearch(
                                String(form.get('search') ?? ''),
                                String(form.get('category') ?? ''),
                            );
                            document
                                .getElementById('featured')
                                ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="flex max-w-[42rem] flex-col items-stretch gap-sm rounded-btn border border-border-subtle bg-white-surface/95 p-sm shadow-[0_14px_40px_rgba(41,60,53,0.07)] backdrop-blur-sm transition-all focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:flex-row sm:items-center"
                    >
                        <div className="relative flex flex-1 items-center">
                            <Icon name="search" className="ml-md size-4 shrink-0 text-primary" />
                            <input
                                id="hero-search-input"
                                name="search"
                                type="search"
                                placeholder="What are you looking for today?"
                                aria-label="Search products"
                                className="h-10 w-full border-0 bg-transparent px-sm text-body-md text-primary-text placeholder:text-body-muted outline-none focus:ring-0"
                            />
                        </div>
                        <div className="hidden h-6 w-px bg-border-subtle sm:block" />
                        <select
                            name="category"
                            aria-label="Select category"
                            className="h-10 cursor-pointer border-0 bg-transparent pl-sm pr-lg font-label text-label-md text-primary-text outline-none focus:ring-0"
                        >
                            <option value="">All Categories</option>
                            <option>Electronics</option>
                            <option>Furniture</option>
                            <option>Vehicles</option>
                            <option>Books</option>
                            <option>Fashion</option>
                            <option>Home Appliances</option>
                        </select>
                        <button
                            type="submit"
                            className="flex h-12 shrink-0 items-center justify-center gap-xs rounded-btn bg-gradient-to-r from-primary to-primary-hover px-xl font-label text-label-lg text-white shadow-sm transition-all hover:from-primary-hover hover:to-primary"
                        >
                            Search
                        </button>
                    </form>
                    <div className="flex flex-wrap items-center gap-md pt-xs">
                        <Link
                            href="#featured"
                            className="flex h-14 items-center justify-center gap-sm rounded-btn bg-gradient-to-r from-primary to-primary-hover px-xl font-label text-label-lg text-white shadow-[0_10px_24px_rgba(22,133,107,0.2)] transition-all hover:from-primary-hover hover:to-primary"
                        >
                            Explore Listings
                            <Icon name="arrow" className="size-4" />
                        </Link>
                        <Link
                            href="/sell"
                            className="flex h-14 items-center justify-center gap-sm rounded-btn border border-border-subtle bg-white-surface px-xl font-label text-label-lg text-primary-text shadow-sm transition-colors hover:border-primary hover:bg-soft-mint"
                        >
                            Start Selling
                        </Link>
                    </div>
                </div>
                <div className="relative lg:col-span-5">
                    <div className="overflow-hidden rounded-xl border border-border-subtle bg-gradient-to-br from-white-surface to-soft-mint/40 p-sm shadow-[0_24px_56px_rgba(41,60,53,0.1)]">
                        <Image
                            src="/images/home/image_1.webp"
                            alt="Curated pre-loved camera, smartphone, lamp, and books on a warm sunlit table"
                            width={1200}
                            height={900}
                            className="aspect-[4/3] w-full rounded-media object-cover"
                        />
                    </div>
                    <div className="absolute -bottom-6 -left-6 hidden items-center gap-md rounded-card border border-border-subtle bg-white-surface/95 p-sm pr-lg shadow-[0_16px_38px_rgba(41,60,53,0.12)] backdrop-blur-md sm:flex">
                        <Image
                            src="/images/home/image_2.webp"
                            alt="Canon EOS M50"
                            width={56}
                            height={56}
                            className="size-14 rounded-md bg-soft-mint object-cover"
                        />
                        <div>
                            <p className="font-label text-label-md text-primary-text">
                                Canon EOS M50
                            </p>
                            <p className="font-label text-label-lg tabular-nums text-primary">
                                ৳42,000
                            </p>
                        </div>
                        <span className="rounded-full bg-soft-mint px-sm py-xs font-label text-label-sm text-primary-text">
                            Like New
                        </span>
                    </div>
                    <div className="absolute -right-4 -top-4 hidden items-center gap-sm rounded-btn border border-border-subtle bg-white-surface/95 px-md py-sm shadow-[0_14px_32px_rgba(41,60,53,0.1)] backdrop-blur-md sm:flex">
                        <span className="flex size-8 items-center justify-center rounded-full border border-border-subtle bg-gradient-to-br from-soft-mint to-light-green-surface text-primary">
                            <Icon name="badge" className="size-4" />
                        </span>
                        <div>
                            <p className="font-label text-label-md tabular-nums text-primary-text">
                                12,400+ Verified Items
                            </p>
                            <p className="font-label text-label-sm text-body-muted">
                                Dhaka · Chattogram · Sylhet
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
