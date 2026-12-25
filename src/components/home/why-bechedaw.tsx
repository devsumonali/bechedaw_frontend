import { Icon } from '@/components/shared/icon';

const reasons = [
    [
        'user',
        'Verified Sellers',
        'Every seller submits NID documentation and business details for manual admin approval, keeping scammers out of your feed.',
    ],
    [
        'shield',
        'Moderated Listings',
        'Each listing is checked for accurate photos, honest condition grading, and fair market pricing.',
    ],
    [
        'lock',
        'Secure Payments',
        'Pay with bKash, Nagad, cards via SSLCommerz, or Stripe with order tracking.',
    ],
    [
        'people',
        'Community Reviews',
        'Verified buyer feedback helps you choose dependable local sellers with confidence.',
    ],
    [
        'sparkle',
        'AI Shopping Assistant',
        'Describe your budget and city in plain words to surface matching verified deals.',
    ],
    [
        'search',
        'Smart Discovery',
        'Find useful local listings with curated categories and helpful search filters.',
    ],
] as const;

export function WhyBechedaw() {
    return (
        <section
            id="why-bechedaw"
            className="scroll-mt-20 bg-gradient-to-b from-light-green-surface to-main-background py-2xl lg:py-section"
        >
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl text-center">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Why Choose Bechedaw?
                    </h2>
                    <p className="mx-auto mt-xs max-w-[42rem] font-body text-body-lg text-body-muted">
                        Built from the ground up for safe, transparent second-hand commerce in
                        Bangladesh.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3">
                    {reasons.map(([icon, title, body]) => (
                        <article
                            key={title}
                            className="flex items-start gap-md rounded-card border border-border-subtle bg-white-surface p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)] transition-all duration-card-hover hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(22,133,107,0.08)]"
                        >
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-soft-mint text-primary">
                                <Icon name={icon} className="size-5" />
                            </span>
                            <div>
                                <h3 className="font-title text-title-md text-primary-text">
                                    {title}
                                </h3>
                                <p className="mt-xs font-body text-body-md text-body-muted">
                                    {body}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
