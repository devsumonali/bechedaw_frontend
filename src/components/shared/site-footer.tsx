import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import { NewsletterForm } from '@/components/shared/newsletter-form';

const links = [
    ['Home', '/'],
    ['Browse Listings', '/explore'],
    ['Categories', '/categories'],
    ['About Us', '/about'],
    ['Contact', '/contact'],
];
export function SiteFooter() {
    return (
        <footer id="footer" className="border-t border-border-subtle bg-white-surface">
            <div className="mx-auto grid max-w-container-max grid-cols-1 gap-2xl px-lg py-2xl md:grid-cols-2 lg:grid-cols-4 lg:px-xl">
                <div className="flex flex-col items-start gap-md">
                    <Link href="/" className="flex items-center gap-sm">
                        <span className="flex size-10 items-center justify-center rounded-md bg-gradient-to-br from-primary to-primary-hover text-white">
                            <Icon name="camera" className="size-5" />
                        </span>
                        <span className="font-title text-title-lg tracking-tight text-primary-text">
                            Bechedaw<span className="text-primary">.com</span>
                        </span>
                    </Link>
                    <p className="max-w-[24rem] font-body text-body-md text-body-muted">
                        A trusted community marketplace in Bangladesh for buying and selling quality
                        pre-owned goods with verified sellers and protected BDT payments.
                    </p>
                </div>
                <div>
                    <h2 className="mb-md font-title text-title-md text-primary-text">
                        Quick Links
                    </h2>
                    <nav className="flex flex-col gap-sm font-body text-body-md text-secondary-text">
                        {links.map(([label, href]) => (
                            <Link
                                key={label}
                                href={href}
                                className="transition-colors hover:text-primary"
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div>
                    <h2 className="mb-md font-title text-title-md text-primary-text">Support</h2>
                    <nav className="flex flex-col gap-sm font-body text-body-md text-secondary-text">
                        <Link href="/contact" className="hover:text-primary">
                            Help Center
                        </Link>
                        <Link href="/contact" className="hover:text-primary">
                            FAQs
                        </Link>
                        <Link href="/terms" className="hover:text-primary">
                            Terms &amp; Conditions
                        </Link>
                        <Link href="/privacy" className="hover:text-primary">
                            Privacy Policy
                        </Link>
                    </nav>
                </div>
                <div>
                    <h2 className="mb-md font-title text-title-md text-primary-text">
                        Stay Updated
                    </h2>
                    <p className="mb-md font-body text-body-md text-body-muted">
                        Weekly handpicked deals and community updates in your inbox.
                    </p>
                    <NewsletterForm />
                </div>
            </div>
            <div className="border-t border-border-subtle bg-main-background">
                <div className="mx-auto flex max-w-container-max flex-col gap-xs px-lg py-md font-label text-label-sm text-secondary-text sm:flex-row sm:items-center sm:justify-between lg:px-xl">
                    <span>© 2026 Bechedaw.com. All rights reserved. Made for Bangladesh.</span>
                    <span>Currency: BDT (৳) · Secure payments</span>
                </div>
            </div>
        </footer>
    );
}
