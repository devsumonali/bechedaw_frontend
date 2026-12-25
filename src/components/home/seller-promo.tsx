import Image from 'next/image';
import Link from 'next/link';

export function SellerPromo() {
    return (
        <section
            id="sell"
            className="bg-gradient-to-r from-soft-peach via-main-background to-soft-peach py-2xl lg:py-section"
        >
            <div className="mx-auto grid max-w-container-max items-center gap-xl px-lg md:grid-cols-2 lg:gap-2xl lg:px-xl">
                <div className="overflow-hidden rounded-card border border-border-subtle bg-white-surface p-sm shadow-[0_20px_55px_rgba(41,60,53,0.08)]">
                    <Image
                        src="/images/home/image_15.webp"
                        alt="Neatly packed pre-loved items ready for their next owner"
                        width={1280}
                        height={800}
                        className="aspect-[16/10] w-full rounded-media object-cover"
                    />
                </div>
                <div className="flex flex-col items-start gap-md">
                    <span className="inline-flex rounded-full bg-white-surface px-md py-xs font-label text-label-md font-semibold text-primary">
                        SELL WITH ZERO HASSLE
                    </span>
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Your Unused Items Deserve a New Home.
                    </h2>
                    <p className="max-w-[36rem] font-body text-body-lg text-body-muted">
                        Turn the things you no longer need into something valuable. List in minutes,
                        connect with verified buyers, and get paid securely.
                    </p>
                    <Link
                        href="/sell"
                        className="flex h-14 items-center justify-center rounded-btn bg-gradient-to-r from-primary to-primary-hover px-xl font-label text-label-lg text-white shadow-[0_10px_24px_rgba(22,133,107,0.2)] transition-all hover:from-primary-hover hover:to-primary"
                    >
                        Start Selling Today
                    </Link>
                </div>
            </div>
        </section>
    );
}
