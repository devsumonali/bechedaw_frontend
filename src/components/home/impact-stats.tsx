'use client';

import { StatTile } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { count } from '@/lib/format';

type Home = { data: { stats: { listingCount: number; sellerCount: number; soldCount: number } } };

export function ImpactStats() {
    const { data, error } = useApi<Home>('/api/home');
    if (error) return null;
    const stats = data?.data.stats;
    const show = (value?: number) => (stats ? count(value) : undefined);
    return (
        <section className="bg-main-background py-2xl">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <h2 className="font-headline text-headline-md-mobile lg:text-headline-md">
                    Bechedaw Today
                </h2>
                <div className="mt-lg grid gap-lg sm:grid-cols-3">
                    <StatTile label="Items sold" value={show(stats?.soldCount)} note="Given a second life" icon="heart" />
                    <StatTile label="Verified sellers" value={show(stats?.sellerCount)} note="Reviewed by our team" icon="badge" />
                    <StatTile label="Items on sale" value={show(stats?.listingCount)} note="Checked before going live" icon="tag" />
                </div>
            </div>
        </section>
    );
}
