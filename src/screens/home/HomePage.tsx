'use client';

import { AiShopping } from '@/components/home/ai-shopping';
import { BuyingSteps } from '@/components/home/buying-steps';
import { CommunityStories, type CommunityStory } from '@/components/home/community-stories';
import { FeaturedListings } from '@/components/home/featured-listings';
import { HomeHero } from '@/components/home/home-hero';
import { MarketplaceCategories } from '@/components/home/marketplace-categories';
import { MarketplaceCta } from '@/components/home/marketplace-cta';
import { SellerPromo } from '@/components/home/seller-promo';
import { TrustIndicators } from '@/components/home/trust-indicators';
import { WhyBechedaw } from '@/components/home/why-bechedaw';
import { useApi } from '@/hooks/use-api';
import type { Category, ListingCardData } from '@/lib/types';

type Home = {
    categories: Category[];
    featured: ListingCardData[];
    testimonials: CommunityStory[];
    stats: { listingCount: number };
};

export function HomePage() {
    const { data, error, reload } = useApi<{ data: Home }>('/api/home');
    const home = data?.data;
    return (
        <main>
            <HomeHero
                categories={home?.categories ?? []}
                highlight={home?.featured[0]}
                listingCount={home?.stats.listingCount ?? 0}
            />
            <TrustIndicators />
            <MarketplaceCategories categories={home?.categories ?? []} />
            <FeaturedListings listings={home?.featured} error={error} onRetry={reload} />
            <SellerPromo />
            <BuyingSteps />
            <WhyBechedaw />
            <AiShopping />
            <CommunityStories stories={home?.testimonials ?? []} />
            <MarketplaceCta />
        </main>
    );
}
