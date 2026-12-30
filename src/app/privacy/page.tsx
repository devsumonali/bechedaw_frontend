import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
    return (
        <main className="bg-main-background px-5 py-14">
            <article className="mx-auto max-w-4xl rounded-card border border-border-subtle bg-white p-8 sm:p-12">
                <h1 className="font-headline text-headline-md-mobile lg:text-headline-md">
                    How Bechedaw handles account information
                </h1>
                <p className="mt-5 leading-7 text-body-muted text-body-lg">
                    Bechedaw uses account, contact, listing, order, and review information to
                    operate the marketplace, protect users, and process support requests. Seller
                    verification documents are available to authorized administrators for
                    application review. Payment card information is handled by the configured
                    payment gateway; Bechedaw stores payment and order references needed to confirm
                    transactions.
                </p>
                <p className="mt-4 leading-7 text-body-muted text-body-lg">
                    Keep your login details private and provide only information needed for your
                    account or seller application. For questions about your stored information,
                    contact the support team.
                </p>
                <Link href="/contact" className="mt-6 inline-block text-primary underline">
                    Contact support
                </Link>
            </article>
        </main>
    );
}
