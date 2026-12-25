import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

const impact = [
    {
        value: '12,400+',
        label: 'Items rehomed',
        detail: 'Electronics, furniture, books, and appliances given a second life.',
        icon: 'heart',
        tone: 'text-primary',
    },
    {
        value: '3,200+',
        label: 'NID-verified sellers',
        detail: 'Manually reviewed and approved by our trust and safety team.',
        icon: 'badge',
        tone: 'text-primary',
    },
    {
        value: '৳4.8 Cr+',
        label: 'Saved by buyers',
        detail: 'Average 35–45% savings compared with brand-new retail prices.',
        icon: 'shield',
        tone: 'text-primary',
    },
] as const;

export const metadata = {
    title: 'About Us | Bechedaw.com',
    description:
        'Learn how Bechedaw makes second-hand shopping safer, warmer, and more effortless in Bangladesh.',
};

export default function AboutPage() {
    return (
        <main>
            <section className="border-b border-border-subtle bg-gradient-to-br from-main-background via-light-green-surface to-soft-mint">
                <div className="mx-auto grid max-w-container-max items-center gap-8 px-5 py-12 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-14 lg:px-xl lg:py-20">
                    <div>
                        <span className="inline-flex rounded-full border border-border-subtle bg-white px-3 py-1 font-label text-label-sm font-semibold text-primary">
                            Our Story
                        </span>
                        <h1 className="mt-4 max-w-[42rem] font-headline text-headline-md-mobile text-primary-text sm:text-headline-lg-mobile lg:text-headline-lg">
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
                            priority
                            className="relative aspect-[4/3] w-full rounded-media border border-border-subtle object-cover shadow-[0_20px_48px_rgba(41,60,53,0.12)]"
                        />
                    </div>
                </div>
            </section>

            <section className="bg-white-surface py-12 sm:py-16">
                <div className="mx-auto grid max-w-[1100px] gap-4 px-5 md:grid-cols-2 lg:px-xl">
                    <article className="rounded-card bg-soft-mint p-5 sm:p-7">
                        <span className="grid size-10 place-items-center rounded-xl bg-white text-primary">
                            <Icon name="badge" className="size-5" />
                        </span>
                        <h2 className="mt-4 font-title text-title-md text-primary-text">Our Mission</h2>
                        <p className="mt-2 font-body text-label-md leading-6 text-body-muted">
                            To extend the life of quality products across Bangladesh by connecting
                            verified local sellers with smart buyers through transparent pricing
                            and protected BDT payments.
                        </p>
                    </article>
                    <article className="rounded-card bg-soft-peach p-5 sm:p-7">
                        <span className="grid size-10 place-items-center rounded-xl bg-white text-warm-coral">
                            <Icon name="sparkle" className="size-5" />
                        </span>
                        <h2 className="mt-4 font-title text-title-md text-primary-text">Our Vision</h2>
                        <p className="mt-2 font-body text-label-md leading-6 text-body-muted">
                            A circular community economy where pre-owned is the first choice—
                            reducing waste, saving families money, and empowering independent
                            sellers nationwide.
                        </p>
                    </article>
                </div>
            </section>

            <section className="bg-main-background py-12 sm:py-16">
                <div className="mx-auto max-w-[1100px] px-5 lg:px-xl">
                    <div className="mb-6">
                        <h2 className="font-headline text-headline-md-mobile text-primary-text sm:text-headline-md">
                            Community Impact
                        </h2>
                        <p className="mt-1 text-label-md text-body-muted">
                            Real numbers from buyers and sellers across 64 districts.
                        </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {impact.map((item) => (
                            <article
                                key={item.label}
                                className="rounded-card border border-border-subtle bg-white p-5 sm:p-6"
                            >
                                <div className="flex items-center gap-2">
                                    <Icon name={item.icon} className={`size-5 ${item.tone}`} />
                                    <p className="font-headline text-2xl font-bold tabular-nums text-primary">
                                        {item.value}
                                    </p>
                                </div>
                                <h3 className="mt-2 font-title text-title-md">{item.label}</h3>
                                <p className="mt-1 text-label-sm leading-5 text-body-muted">
                                    {item.detail}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-soft-mint px-5 py-12 text-center sm:py-16">
                <div className="mx-auto max-w-[48rem]">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text sm:text-headline-md">
                        Join the Bechedaw Community
                    </h2>
                    <p className="mx-auto mt-2 max-w-[36rem] text-body-md text-body-muted">
                        Start discovering verified deals or turn your unused items into cash today.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/explore"
                            className="inline-flex h-11 items-center justify-center rounded-btn bg-primary px-5 font-label text-label-md font-semibold text-white transition hover:bg-primary-hover"
                        >
                            Explore Marketplace
                        </Link>
                        <Link
                            href="/sell"
                            className="inline-flex h-11 items-center justify-center rounded-btn border border-border-subtle bg-white px-5 font-label text-label-md font-semibold text-primary-text transition hover:border-primary"
                        >
                            Become a Seller
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
