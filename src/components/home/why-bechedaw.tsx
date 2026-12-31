import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';

const plain = 'bg-white-surface';
const mint = 'bg-soft-mint text-primary';
const reasons = [
    {
        icon: 'badge',
        title: 'Verified Sellers',
        body: 'Every seller submits NID documentation and business details for manual admin approval, keeping scammers out of your feed.',
        size: 'lg:col-span-7',
        card: 'bg-linear-to-br from-white-surface to-light-green-surface',
        tone: mint,
    },
    {
        icon: 'eye',
        title: 'Moderated Listings',
        body: 'Each listing is checked for accurate photos, honest condition grading, and fair market pricing.',
        size: 'lg:col-span-5',
        card: 'bg-linear-to-br from-white-surface to-soft-mint/60',
        tone: `${plain} text-primary`,
    },
    {
        icon: 'shield',
        title: 'Secure Payments',
        body: 'Pay with bKash, Nagad, or cards through SSLCommerz, and follow your order until it arrives.',
        size: 'lg:col-span-4',
        card: 'bg-linear-to-br from-white-surface to-main-background',
        tone: 'bg-soft-peach text-[#b8543a]',
    },
    {
        icon: 'chat',
        title: 'Community Reviews',
        body: 'Verified buyer feedback helps you choose dependable local sellers with confidence.',
        size: 'lg:col-span-4',
        card: 'bg-linear-to-br from-white-surface to-light-green-surface',
        tone: mint,
    },
    {
        icon: 'sparkle',
        title: 'AI Shopping Assistant',
        body: 'Describe your budget and city in plain words to surface matching verified deals.',
        size: 'sm:col-span-2 lg:col-span-4',
        card: 'bg-soft-peach',
        tone: `${plain} text-primary`,
    },
] as const;

export function WhyBechedaw() {
    return (
        <section
            id="why-bechedaw"
            className="scroll-mt-20 border-t border-border-subtle bg-linear-to-b from-soft-mint to-main-background py-2xl lg:py-section"
        >
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                    Why Choose Bechedaw?
                </h2>
                <p className="mt-xs text-body-lg text-body-muted">
                    Built from the ground up for safe, transparent second-hand commerce in
                    Bangladesh.
                </p>
                <div className="mt-2xl grid gap-lg sm:grid-cols-2 lg:grid-cols-12">
                    {reasons.map((reason, index) => (
                        <Reveal key={reason.title} delay={index * 0.06} className={reason.size}>
                            <article
                                className={`h-full rounded-card border border-border-subtle p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)] transition-all duration-card-hover hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(22,133,107,0.08)] lg:p-xl ${reason.card}`}
                            >
                                <span
                                    className={`grid size-12 place-items-center rounded-media border border-border-subtle ${reason.tone}`}
                                >
                                    <Icon name={reason.icon} className="size-5" />
                                </span>
                                <h3 className="mt-md font-title text-title-lg">{reason.title}</h3>
                                <p className="mt-xs text-body-md text-body-muted">{reason.body}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
