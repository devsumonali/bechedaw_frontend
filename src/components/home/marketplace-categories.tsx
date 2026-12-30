import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';
import { Photo } from '@/components/ui/media';
import { count } from '@/lib/format';
import type { Category } from '@/lib/types';

export function CategoryCard({ category }: { category: Category }) {
    return (
        <Link
            href={`/explore?category=${encodeURIComponent(category._id)}`}
            className="group flex h-full flex-col gap-md rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_8px_30px_rgba(41,60,53,0.04)] transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_16px_40px_rgba(22,133,107,0.08)]"
        >
            <div className="relative aspect-4/3 overflow-hidden rounded-media bg-light-green-surface">
                <Photo
                    src={category.image}
                    alt=""
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-card-hover group-hover:scale-105"
                />
            </div>
            <div className="flex flex-1 items-start justify-between gap-md px-xs">
                <div>
                    <h3 className="font-title text-title-lg text-primary-text">{category.name}</h3>
                    {category.description && (
                        <p className="mt-0.5 line-clamp-2 text-label-lg font-normal text-body-muted">
                            {category.description}
                        </p>
                    )}
                    <p className="mt-1 text-label-lg tabular-nums text-primary-hover">
                        {count(category.count)} {category.count === 1 ? 'listing' : 'listings'}
                    </p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-soft-mint text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon name="diagonal" className="size-4" />
                </span>
            </div>
        </Link>
    );
}

export function MarketplaceCategories({ categories }: { categories: Category[] }) {
    if (!categories.length) return null;
    return (
        <section
            id="categories"
            className="scroll-mt-24 bg-linear-to-b from-soft-mint via-light-green-surface to-soft-mint/60 py-2xl lg:py-section"
        >
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl flex flex-col justify-between gap-md md:flex-row md:items-end">
                    <div>
                        <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                            Explore by Category
                        </h2>
                        <p className="mt-xs text-body-lg text-body-muted">
                            Find exactly what you need, all in one place.
                        </p>
                    </div>
                    <Link
                        href="/categories"
                        className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
                    >
                        Browse all categories
                        <Icon name="arrow" className="size-4" />
                    </Link>
                </div>
                <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
                    {categories.slice(0, 6).map((category, index) => (
                        <Reveal key={category._id} delay={(index % 3) * 0.06}>
                            <CategoryCard category={category} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
