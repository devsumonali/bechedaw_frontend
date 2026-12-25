import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export type MarketplaceCategory = { name: string; count: number; image: string };

export const starterCategories: MarketplaceCategory[] = [
    { name: 'Electronics', count: 1420, image: 'image_3.webp' },
    { name: 'Furniture', count: 860, image: 'image_4.webp' },
    { name: 'Vehicles', count: 510, image: 'image_5.webp' },
    { name: 'Books', count: 1190, image: 'image_6.webp' },
    { name: 'Fashion', count: 940, image: 'image_7.webp' },
    { name: 'Home Appliances', count: 635, image: 'image_8.webp' },
];

export function MarketplaceCategories({ categories }: { categories: MarketplaceCategory[] }) {
    return (
        <section
            id="categories"
            className="scroll-mt-24 bg-gradient-to-b from-soft-mint via-light-green-surface to-soft-mint/60 py-2xl lg:py-section"
        >
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl flex flex-col justify-between gap-md md:flex-row md:items-end">
                    <div>
                        <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                            Explore by Category
                        </h2>
                        <p className="mt-xs font-body text-body-lg text-body-muted">
                            Find exactly what you need, all in one place.
                        </p>
                    </div>
                    <Link
                        href="/categories"
                        className="flex h-12 self-start items-center justify-center gap-xs rounded-btn border border-border-subtle bg-white-surface px-lg font-label text-label-lg text-primary-text shadow-sm transition-colors hover:border-primary hover:bg-soft-mint md:self-auto"
                    >
                        Browse all categories
                        <Icon name="arrow" className="size-4 text-primary" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => (
                        <Link
                            key={category.name}
                            href={`/explore?category=${encodeURIComponent(category.name)}`}
                            className="group flex flex-col gap-md rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_8px_30px_rgba(41,60,53,0.04)] transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_16px_40px_rgba(22,133,107,0.08)]"
                        >
                            <div className="aspect-[4/3] w-full overflow-hidden rounded-media bg-light-green-surface">
                                <Image
                                    src={
                                        category.image.startsWith('http')
                                            ? category.image
                                            : `/images/home/${category.image}`
                                    }
                                    alt={category.name}
                                    width={640}
                                    height={480}
                                    unoptimized
                                    className="h-full w-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                                />
                            </div>
                            <div className="flex items-center justify-between px-xs">
                                <div>
                                    <h3 className="font-title text-title-md text-primary-text">
                                        {category.name}
                                    </h3>
                                    <p className="font-label text-label-md tabular-nums text-body-muted">
                                        {category.count.toLocaleString('en-BD')} listings
                                    </p>
                                </div>
                                <span className="flex size-10 items-center justify-center rounded-btn bg-soft-mint text-primary-text transition-colors group-hover:bg-primary group-hover:text-white">
                                    <Icon name="diagonal" className="size-4" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
