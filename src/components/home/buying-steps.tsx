import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';

const steps = [
    [
        '01',
        'Create Your Account',
        'Sign up as a buyer or apply for NID-verified seller status in minutes.',
        'user',
    ],
    [
        '02',
        'Discover or List Products',
        'Browse curated listings with smart filters or upload photos to sell.',
        'search',
    ],
    [
        '03',
        'Complete a Secure Transaction',
        'Pay safely in BDT through SSLCommerz. We hold the payment until delivery.',
        'lock',
    ],
    [
        '04',
        'Receive & Share a Review',
        'Confirm delivery, enjoy your find, and rate the seller for the community.',
        'star',
    ],
] as const;

export function BuyingSteps() {
    return (
        <section className="bg-white-surface py-2xl lg:py-section">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl text-center">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Buying and Selling Made Simple
                    </h2>
                    <p className="mt-xs font-body text-body-lg text-body-muted">
                        Four clear steps from discovery to delivery.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map(([number, title, body, icon], index) => (
                        <Reveal key={number} delay={index * 0.06}>
                        <article
                            className="h-full relative flex flex-col items-start gap-md rounded-card border border-border-subtle bg-main-background p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)]"
                        >
                            <div className="flex w-full items-center justify-between">
                                <span className="font-display text-3xl font-extrabold text-primary/25">
                                    {number}
                                </span>
                                <span className="flex size-12 items-center justify-center rounded-md border border-border-subtle bg-soft-mint text-primary">
                                    <Icon name={icon} className="size-5" />
                                </span>
                            </div>
                            <h3 className="font-title text-title-md text-primary-text">{title}</h3>
                            <p className="font-body text-body-md text-body-muted">{body}</p>
                        </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
