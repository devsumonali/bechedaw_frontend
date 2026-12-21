import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export function AuthPanel({ register = false }: { register?: boolean }) {
    return (
        <aside
            className={`hidden w-[38%] flex-col justify-between bg-gradient-to-br from-[#e9f5ef] to-[#fcf0e8] p-9 lg:flex ${register ? 'min-h-[620px]' : 'min-h-[560px]'}`}
        >
            <Link
                href="/"
                className="flex items-center gap-2 font-title text-title-md font-bold text-primary-text"
            >
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon name="camera" className="size-5" />
                </span>
                Bechedaw.com
            </Link>
            <div>
                {register ? (
                    <>
                        <h1 className="max-w-[20rem] font-headline text-headline-md text-primary-text">
                            Join Bangladesh’s Most Trusted Pre-Loved Marketplace.
                        </h1>
                        <p className="mt-3 max-w-[22rem] font-body text-body-md text-body-muted">
                            Buy safely with verified community members, or share your pre-loved
                            finds with local buyers.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="max-w-[20rem] font-headline text-headline-md text-primary-text">
                            Welcome Back to Your Community Marketplace.
                        </h1>
                        <p className="mt-3 max-w-[22rem] font-body text-body-md text-body-muted">
                            Track your orders, manage your wishlist, or list pre-loved items with
                            buyer protection.
                        </p>
                        <Image
                            src="/images/home/image_1.webp"
                            alt="A thoughtful collection of pre-loved finds"
                            width={420}
                            height={290}
                            className="mt-5 h-44 w-full rounded-2xl object-cover"
                        />
                    </>
                )}
            </div>
            <p className="flex items-center gap-2 font-label text-label-sm text-primary-hover">
                <Icon name="shield" className="size-4" />
                Protected by SSLCommerz &amp; Stripe
            </p>
        </aside>
    );
}
