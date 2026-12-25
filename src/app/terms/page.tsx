import Link from 'next/link';

export default function TermsPage() {
    return (
        <main className="bg-main-background px-5 py-14">
            <article className="mx-auto max-w-4xl rounded-3xl border border-border-subtle bg-white p-8 sm:p-12">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                    Marketplace terms
                </p>
                <h1 className="mt-3 text-3xl font-bold">Bechedaw marketplace terms</h1>
                <p className="mt-5 leading-7 text-secondary-text">
                    Use accurate account information, list items you have the right to sell, and
                    describe each item honestly. Seller accounts and listings may be reviewed before
                    publication. Buyers should complete payment through the checkout flow and
                    confirm delivery only after receiving their order. Do not take payment or move a
                    transaction off platform when using Bechedaw buyer protection.
                </p>
                <p className="mt-4 leading-7 text-secondary-text">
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
