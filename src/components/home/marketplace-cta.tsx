import { ButtonLink } from '@/components/ui/button';

export function MarketplaceCta() {
    return (
        <section className="border-t border-border-subtle bg-linear-to-br from-soft-peach via-soft-mint to-soft-peach py-2xl lg:py-section">
            <div className="mx-auto flex max-w-container-max flex-col items-center gap-lg px-lg text-center lg:px-xl">
                <h2 className="max-w-192 font-headline text-headline-lg-mobile text-primary-text lg:text-headline-lg">
                    Ready to Discover Your Next Great Find?
                </h2>
                <p className="max-w-xl text-body-lg text-body-muted">
                    Join a growing community of smart buyers and responsible sellers across
                    Bangladesh.
                </p>
                <div className="flex flex-wrap justify-center gap-md">
                    <ButtonLink href="/explore" size="lg">
                        Explore Marketplace
                    </ButtonLink>
                    <ButtonLink href="/sell" size="lg" variant="secondary">
                        Become a Seller
                    </ButtonLink>
                </div>
            </div>
        </section>
    );
}
