'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { Photo } from '@/components/ui/media';
import { conditionLabel, count, money } from '@/lib/format';
import type { Category, ListingCardData } from '@/lib/types';

const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: [0.2, 0, 0, 1] as const },
});

export function HomeHero({
    categories,
    highlight,
    listingCount,
}: {
    categories: Category[];
    highlight?: ListingCardData;
    listingCount: number;
}) {
    const router = useRouter();
    function search(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const query = new URLSearchParams();
        for (const name of ['q', 'category']) {
            const value = String(form.get(name) ?? '').trim();
            if (value) query.set(name, value);
        }
        router.push(`/explore${query.size ? `?${query}` : ''}`);
    }
    return (
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#E9F5EF_0%,#FFF9F1_52%,#FCEFE8_100%)] py-2xl lg:py-section">
            <div className="relative mx-auto grid max-w-container-max grid-cols-1 items-center gap-2xl px-lg lg:grid-cols-12 lg:px-xl">
                <div className="flex flex-col gap-lg lg:col-span-7">
                    <motion.p
                        {...enter(0)}
                        className="inline-flex items-center gap-2 self-start rounded-full border border-border-subtle bg-white-surface/90 px-md py-1.5 font-label text-label-md text-primary-text shadow-[0_4px_14px_rgba(41,60,53,0.04)]"
                    >
                        <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                        <Icon name="shield" className="size-4 text-primary" />
                        Bangladesh’s Trusted Community Marketplace
                    </motion.p>
                    <motion.h1
                        {...enter(0)}
                        className="font-display text-display-lg-mobile text-primary-text lg:text-display-lg"
                    >
                        Find Great Deals. Give Good Things a{' '}
                        <span className="bg-linear-to-r from-primary to-primary-hover bg-clip-text text-transparent">
                            New Life.
                        </span>
                    </motion.h1>
                    <motion.p
                        {...enter(0.08)}
                        className="max-w-144 text-pretty text-body-lg text-body-muted"
                    >
                        Discover pre-loved treasures, shop smarter, and give your unused items a new
                        home with a trusted community in Bangladesh.
                    </motion.p>
                    <motion.form
                        {...enter(0.16)}
                        role="search"
                        onSubmit={search}
                        className="flex max-w-168 flex-col gap-sm rounded-card border border-border-subtle bg-white-surface p-sm shadow-[0_14px_40px_rgba(41,60,53,0.07)] transition-colors sm:flex-row sm:items-center sm:rounded-btn"
                    >
                        <label className="flex flex-1 items-center">
                            <Icon name="search" className="ml-md size-4 shrink-0 text-primary" />
                            <input
                                name="q"
                                type="search"
                                placeholder="What are you looking for today?"
                                aria-label="Search products"
                                className="h-11 w-full min-w-0 bg-transparent px-sm text-body-md outline-none placeholder:text-body-muted"
                            />
                        </label>
                        <span aria-hidden="true" className="h-6 w-px bg-border-subtle max-sm:hidden" />
                        <select
                            name="category"
                            aria-label="Category"
                            className="h-11 cursor-pointer bg-transparent px-sm font-label text-label-lg outline-none"
                        >
                            <option value="">All Categories</option>
                            {categories.map((category) => (
                                <option key={category._id} value={category._id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <Button type="submit">Search</Button>
                    </motion.form>
                    <motion.div {...enter(0.24)} className="flex flex-wrap items-center gap-md">
                        <ButtonLink href="/sell" size="lg">
                            Start Selling
                            <Icon name="arrow" className="size-4" />
                        </ButtonLink>
                        <ButtonLink href="/explore" size="lg" variant="secondary">
                            Explore Listings
                        </ButtonLink>
                    </motion.div>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: [0.2, 0, 0, 1] }}
                    className="relative lg:col-span-5"
                >
                    <div className="overflow-hidden rounded-card border border-border-subtle bg-white-surface p-sm shadow-[0_24px_56px_rgba(41,60,53,0.1)]">
                        <Image
                            src="/images/home/image_1.webp"
                            alt="A pre-loved camera, phone, lamp, and books on a sunlit table"
                            width={1200}
                            height={900}
                            preload
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="aspect-4/3 w-full rounded-media object-cover"
                        />
                    </div>
                    {highlight && (
                        <Link
                            href={`/listings/${highlight._id}`}
                            className="absolute -bottom-6 -left-4 hidden max-w-80 items-center gap-md rounded-card border border-border-subtle bg-white-surface p-sm pr-lg shadow-[0_16px_38px_rgba(41,60,53,0.12)] transition-colors hover:border-primary sm:flex"
                        >
                            <span className="relative size-14 shrink-0 overflow-hidden rounded-md bg-soft-mint">
                                <Photo src={highlight.image} alt="" sizes="56px" />
                            </span>
                            <span className="min-w-0">
                                <span className="block truncate text-label-md">
                                    {highlight.title}
                                </span>
                                <span className="block text-label-lg tabular-nums text-primary">
                                    {money(highlight.price)}
                                </span>
                            </span>
                            <span className="shrink-0 rounded-full bg-soft-mint px-sm py-xs text-label-sm">
                                {conditionLabel(highlight.condition)}
                            </span>
                        </Link>
                    )}
                    {listingCount > 0 && (
                        <div className="absolute -right-3 -top-4 hidden items-center gap-sm rounded-btn border border-border-subtle bg-white-surface py-sm pl-sm pr-md shadow-[0_14px_32px_rgba(41,60,53,0.1)] sm:flex">
                            <span className="grid size-9 place-items-center rounded-full border border-border-subtle bg-soft-mint text-primary">
                                <Icon name="badge" className="size-4" />
                            </span>
                            <p>
                                <span className="block font-label text-label-md tabular-nums">
                                    {count(listingCount)} Reviewed{' '}
                                    {listingCount === 1 ? 'Item' : 'Items'}
                                </span>
                                <span className="block text-label-sm text-body-muted">
                                    On sale right now
                                </span>
                            </p>
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
