import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';

const items = [
    ['user', 'Verified Sellers', 'Every seller is NID-checked and admin-approved before listing.'],
    ['lock', 'Secure Payments', 'Protected BDT checkout through SSLCommerz.'],
    ['people', 'Trusted Community', 'Real buyer reviews and transparent seller ratings.'],
    ['shield', 'Moderated Listings', 'Every product is reviewed for quality and honest pricing.'],
] as const;

export function TrustIndicators() {
    return (
        <section className="border-y border-border-subtle bg-white-surface py-2xl">
            <div className="mx-auto grid max-w-container-max grid-cols-1 gap-lg px-lg sm:grid-cols-2 lg:grid-cols-4 lg:px-xl">
                {items.map(([icon, title, body], index) => (
                    <Reveal key={title} delay={index * 0.06}>
                    <article
                        className="h-full flex items-start gap-md rounded-card border border-border-subtle bg-linear-to-br from-main-background/70 to-white-surface p-md transition-colors hover:border-primary/50"
                    >
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-linear-to-br from-soft-mint to-light-green-surface text-primary">
                            <Icon name={icon} className="size-5" />
                        </span>
                        <div>
                            <h2 className="font-title text-title-md text-primary-text">{title}</h2>
                            <p className="font-body text-body-md text-body-muted">{body}</p>
                        </div>
                    </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
