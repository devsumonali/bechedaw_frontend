'use client';

import { useApi } from '@/hooks/use-api';
import { count } from '@/lib/format';

type Home = { data: { stats: { listingCount: number; sellerCount: number; soldCount: number } } };

export function ImpactStats() {
    const { data, error } = useApi<Home>('/api/home');
    if (error) return null;
    const stats = data?.data.stats;
    const items = [
        ['Items Rehomed', stats?.soldCount, 'Electronics, furniture, books, and appliances given a second life.'],
        ['Verified Sellers', stats?.sellerCount, 'Reviewed and approved by our admin team before they can sell.'],
        ['Items on Sale', stats?.listingCount, 'Every listing is checked before buyers can see it.'],
    ] as const;
    return (
        <section className="border-y border-border-subtle bg-main-background py-2xl lg:py-20">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <h2 className="font-headline text-headline-md-mobile lg:text-headline-md">
                    Community Impact
                </h2>
                <p className="mt-xs text-body-lg text-body-muted">
                    Real numbers from buyers and sellers on Bechedaw.
                </p>
                <div className="mt-xl grid gap-lg md:grid-cols-3">
                    {items.map(([label, value, text]) => (
                        <article
                            key={label}
                            className="rounded-card border border-border-subtle bg-white-surface p-lg lg:p-xl"
                        >
                            {value === undefined ? (
                                <div aria-hidden="true" className="d-skeleton h-12 w-28 bg-soft-mint" />
                            ) : (
                                <p className="font-headline text-headline-lg-mobile tabular-nums text-primary lg:text-headline-lg">
                                    {count(value)}
                                </p>
                            )}
                            <h3 className="mt-1 font-title text-title-md">{label}</h3>
                            <p className="mt-1 text-body-md text-body-muted">{text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
