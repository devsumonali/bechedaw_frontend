import Image from 'next/image';
import { ImpactStats } from '@/components/home/impact-stats';
import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';

export const metadata = {
    title: 'About Us',
    description:
        'Learn how Bechedaw makes second-hand shopping safer, warmer, and more effortless in Bangladesh.',
};

export default function AboutPage() {
    return (
        <main>
            <section className="border-b border-border-subtle bg-gradient-to-br from-main-background via-light-green-surface to-soft-mint">
                <div className="mx-auto grid max-w-container-max items-center gap-8 px-5 py-12 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-14 lg:px-xl lg:py-20">
                    <div>
                        <span className="mb-md inline-block rounded-full border border-border-subtle bg-white-surface px-md py-1 font-label text-label-md">
                            Our Story
                        </span>
                        <h1 className="max-w-[42rem] font-headline text-headline-md-mobile text-primary-text sm:text-headline-lg-mobile lg:text-headline-lg">
                            Making Second-Hand Shopping Safe, Warm, and Effortless in Bangladesh.
                        </h1>
                        <p className="mt-4 max-w-[36rem] font-body text-body-md leading-7 text-body-muted">
                            Bechedaw.com was built to replace risky classifieds with a verified
                            community marketplace where every buyer and seller feels protected.
                        </p>
                    </div>
                    <div className="relative mx-auto w-full max-w-[36rem]">
                        <div className="absolute -inset-2 rounded-card bg-white/70" />
                        <Image
                            src="/images/home/image_1.webp"
                            alt="A camera and useful pre-loved finds on a warm, sunlit desk"
                            width={960}
                            height={720}
                            preload
                            className="relative aspect-[4/3] w-full rounded-media border border-border-subtle object-cover shadow-[0_20px_48px_rgba(41,60,53,0.12)]"
                        />
                    </div>
                </div>
            </section>

            <section className="bg-white-surface py-12 sm:py-20">
                <div className="mx-auto grid max-w-container-max gap-lg px-5 md:grid-cols-2 lg:px-xl">
                    <article className="rounded-card border border-border-subtle bg-soft-mint p-5 sm:p-xl">
                        <span className="grid size-10 place-items-center rounded-xl bg-white text-primary">
                            <Icon name="compass" className="size-5" />
                        </span>
                        <h2 className="mt-4 font-title text-title-md text-primary-text">Our Mission</h2>
                        <p className="mt-2 font-body text-body-md text-body-muted">
                            To extend the life of quality products across Bangladesh by connecting
                            verified local sellers with smart buyers through transparent pricing
                            and protected BDT payments.
                        </p>
                    </article>
                    <article className="rounded-card border border-border-subtle bg-soft-peach p-5 sm:p-xl">
                        <span className="grid size-10 place-items-center rounded-xl bg-white text-warm-coral">
                            <Icon name="sun" className="size-5" />
                        </span>
                        <h2 className="mt-4 font-title text-title-md text-primary-text">Our Vision</h2>
                        <p className="mt-2 font-body text-body-md text-body-muted">
                            A circular community economy where pre-owned is the first choice—
                            reducing waste, saving families money, and empowering independent
                            sellers nationwide.
                        </p>
                    </article>
                </div>
            </section>

            <ImpactStats />

            <section className="bg-soft-mint px-5 py-12 text-center sm:py-16">
                <div className="mx-auto max-w-[48rem]">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text sm:text-headline-md">
                        Join the Bechedaw Community
                    </h2>
                    <p className="mx-auto mt-2 max-w-[36rem] text-body-md text-body-muted">
                        Start discovering verified deals or turn your unused items into cash today.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <ButtonLink href="/explore">Explore Marketplace</ButtonLink>
                        <ButtonLink href="/become-a-seller" variant="secondary">
                            Become a Seller
                        </ButtonLink>
                    </div>
                </div>
            </section>
        </main>
    );
}
