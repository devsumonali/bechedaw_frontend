import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export function AuthPanel({ register = false }: { register?: boolean }) {
    return (
        <aside
            className={`hidden w-[38%] flex-col justify-between bg-linear-to-br from-soft-mint to-[#fcf0e8] p-9 lg:flex ${register ? 'min-h-155' : 'min-h-140'}`}
        >
            <Link
                href="/"
                className="flex items-center gap-2 font-title text-title-md font-bold text-primary-text"
            >
                <span className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-primary to-primary-hover text-white">
                    <Icon name="bag" className="size-5" />
                </span>
                <span>
                    Bechedaw<span className="text-primary">.com</span>
                </span>
            </Link>
            <div>
                {register ? (
                    <>
                        <h1 className="max-w-80 font-headline text-headline-md text-primary-text">
                            Join Bangladesh’s Most Trusted Pre-Loved Marketplace.
                        </h1>
                        <p className="mt-3 max-w-88 font-body text-body-md text-body-muted">
                            Buy safely with verified community members, or share your pre-loved
                            finds with local buyers.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="max-w-80 font-headline text-headline-md text-primary-text">
                            Welcome Back to Your Community Marketplace.
                        </h1>
                        <p className="mt-3 max-w-88 font-body text-body-md text-body-muted">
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
            {register ? (
                <p className="flex gap-2 rounded-media border border-border-subtle bg-white-surface p-md text-label-md font-normal text-body-muted">
                    <Icon name="info" className="mt-0.5 size-4 shrink-0 text-primary" />
                    Seller accounts need NID verification and admin approval before publishing
                    listings.
                </p>
            ) : (
                <p className="flex items-center gap-2 font-label text-label-md text-primary-hover">
                    <Icon name="shield" className="size-4" />
                    Payments protected by SSLCommerz
                </p>
            )}
        </aside>
    );
}
