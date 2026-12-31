import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';

const steps = [
    ['Create Your Account', 'Sign up as a buyer or apply for NID-verified seller status in minutes.', 'user'],
    ['Discover or List Products', 'Browse curated listings with smart filters or upload photos to sell.', 'search'],
    ['Complete a Secure Transaction', 'Pay safely in BDT through SSLCommerz. We hold the payment until delivery.', 'card'],
    ['Receive & Share a Review', 'Confirm delivery, enjoy your find, and rate the seller for the community.', 'star'],
] as const;

export function BuyingSteps() {
    return (
        <section className="border-t border-border-subtle bg-white-surface py-2xl lg:py-section">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl text-center">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Buying and Selling Made Simple
                    </h2>
                    <p className="mt-xs text-body-lg text-body-muted">
                        Four clear steps from discovery to delivery.
                    </p>
                </div>
                <ol className="relative grid gap-xl sm:grid-cols-2 lg:grid-cols-4 lg:gap-lg">
                    <li
                        aria-hidden="true"
                        className="absolute inset-x-[12.5%] top-8 border-t-2 border-dashed border-border-subtle max-lg:hidden"
                    />
                    {steps.map(([title, body, icon], index) => (
                        <li key={title} className="relative">
                            <Reveal
                                delay={index * 0.06}
                                className="flex flex-col items-center text-center"
                            >
                                <span className="grid size-16 place-items-center rounded-full border-2 border-primary/40 bg-light-green-surface text-primary shadow-[0_8px_24px_rgba(22,133,107,0.1)]">
                                    <Icon name={icon} className="size-6" />
                                </span>
                                <span className="mt-md rounded-full bg-soft-mint px-3 py-1 text-label-sm">
                                    Step 0{index + 1}
                                </span>
                                <h3 className="mt-3 font-title text-title-md">{title}</h3>
                                <p className="mt-2 max-w-64 text-body-md text-body-muted">{body}</p>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
