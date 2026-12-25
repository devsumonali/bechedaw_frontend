import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export function MarketplaceCta() {
    return (
        <section className="bg-gradient-to-r from-primary to-primary-hover py-2xl text-white lg:py-16">
            <div className="mx-auto flex max-w-container-max flex-col items-center gap-lg px-lg text-center lg:px-xl">
                <span className="flex size-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
                    <Icon name="sparkle" className="size-5" />
                </span>
                <h2 className="max-w-[48rem] font-headline text-headline-md-mobile text-white lg:text-headline-md">
                    Ready to Discover Your Next Great Find?
                </h2>
                <p className="max-w-[42rem] font-body text-body-lg text-white/85">
                    Join a growing community of smart buyers and responsible sellers across
                    Bangladesh.
                </p>
                <div className="flex flex-wrap justify-center gap-md">
                    <Link
                        href="/explore"
                        className="flex h-14 items-center justify-center gap-sm rounded-btn bg-white-surface px-xl font-label text-label-lg text-primary shadow-sm transition-colors hover:bg-soft-mint"
                    >
                        Explore Marketplace
                        <Icon name="arrow" className="size-4" />
                    </Link>
                    <Link
                        href="/sell"
                        className="flex h-14 items-center justify-center rounded-btn border border-white/60 px-xl font-label text-label-lg text-white transition-colors hover:bg-white/10"
                    >
                        Become a Seller
                    </Link>
                </div>
            </div>
        </section>
    );
}
