import Image from 'next/image';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';

export function SellerPromo() {
    return (
        <section id="sell" className="bg-main-background pb-2xl lg:pb-section">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="grid items-center gap-xl rounded-card border border-border-subtle bg-linear-to-br from-soft-peach via-main-background to-soft-mint p-lg shadow-[0_20px_55px_rgba(41,60,53,0.05)] md:grid-cols-2 md:p-xl lg:gap-2xl lg:p-3xl">
                    <div className="flex flex-col items-start gap-md">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white-surface px-md py-1.5 font-label text-label-md">
                            <Icon name="tag" className="size-4 text-warm-coral" />
                            Sell with Zero Hassle
                        </span>
                        <h2 className="max-w-112 font-headline text-headline-md-mobile text-primary-text lg:text-headline-lg">
                            Your Unused Items Deserve a New Home.
                        </h2>
                        <p className="max-w-lg text-body-lg text-body-muted">
                            Turn the things you no longer need into something valuable. List in
                            minutes, reach buyers near you, and get paid securely.
                        </p>
                        <ButtonLink href="/sell" size="lg" variant="coral">
                            Start Selling Today
                            <Icon name="arrow" className="size-4" />
                        </ButtonLink>
                    </div>
                    <div className="overflow-hidden rounded-card border border-border-subtle bg-white-surface p-sm shadow-[0_20px_55px_rgba(41,60,53,0.08)]">
                        <Image
                            src="/images/home/image_15.webp"
                            alt="Neatly packed pre-loved items ready for their next owner"
                            width={1280}
                            height={960}
                            className="aspect-4/3 w-full rounded-media object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
