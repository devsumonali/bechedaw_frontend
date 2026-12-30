import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Terms & Conditions' };

export default function TermsPage() {
    return (
        <main className="bg-main-background px-5 py-14">
            <article className="mx-auto max-w-4xl rounded-card border border-border-subtle bg-white p-8 sm:p-12">
                <h1 className="font-headline text-headline-md-mobile lg:text-headline-md">Bechedaw marketplace terms</h1>
                <p className="mt-5 leading-7 text-body-muted text-body-lg">
                    Use accurate account information, list items you have the right to sell, and
                    describe each item honestly. Seller accounts and listings may be reviewed before
                    publication. Buyers should complete payment through the checkout flow and
                    confirm delivery only after receiving their order. Do not take payment or move a
                    transaction off platform when using Bechedaw buyer protection.
                </p>
                <p className="mt-4 leading-7 text-body-muted text-body-lg">
                    Listings, reviews, and accounts that violate applicable law or these marketplace
                    rules may be removed or restricted. Contact the support team if an order or
                    account needs review.
                </p>
                <Link href="/contact" className="mt-6 inline-block text-primary underline">
                    Contact support
                </Link>
            </article>
        </main>
    );
}
