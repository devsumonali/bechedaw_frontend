import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { Icon } from '@/components/shared/icon';
import { Logo } from '@/components/shared/logo';
import { NewsletterForm } from '@/components/shared/newsletter-form';
import { mainLinks, site } from '@/lib/site';

const supportLinks = [
    ['Become a Seller', '/become-a-seller'],
    ['Shopping Assistant', '/ai-assistant'],
    ['Terms & Conditions', '/terms'],
    ['Privacy Policy', '/privacy'],
] as const;

const socials = [
    ['Facebook', site.socials.facebook, FaFacebookF],
    ['X', site.socials.x, FaXTwitter],
    ['Instagram', site.socials.instagram, FaInstagram],
    ['LinkedIn', site.socials.linkedin, FaLinkedinIn],
] as const;

const heading = 'mb-md font-title text-title-md text-primary-text';
const list = 'flex flex-col items-start gap-sm text-body-md text-body-muted';

export function SiteFooter() {
    return (
        <footer className="border-t border-border-subtle bg-white-surface">
            <div className="mx-auto grid max-w-container-max gap-2xl px-lg py-2xl sm:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_1.2fr_1.5fr] lg:px-xl">
                <div className="flex flex-col items-start gap-md">
                    <Logo />
                    <p className="max-w-96 text-body-md text-body-muted">
                        A community marketplace in Bangladesh for quality pre-owned goods, with
                        reviewed sellers and payments held until delivery.
                    </p>
                    <ul className="flex gap-sm">
                        {socials.map(([label, href, SocialIcon]) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Bechedaw on ${label}`}
                                    className="grid size-10 place-items-center rounded-full border border-border-subtle text-primary-text transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                >
                                    <SocialIcon aria-hidden="true" className="size-4" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <nav aria-label="Quick links">
                    <h2 className={heading}>Quick Links</h2>
                    <div className={list}>
                        {[...mainLinks, ...supportLinks].map(([label, href]) => (
                            <Link key={href} href={href} className="hover:text-primary">
                                {label}
                            </Link>
                        ))}
                    </div>
                </nav>
                <div>
                    <h2 className={heading}>Contact</h2>
                    <address className={`${list} gap-3 not-italic`}>
                        <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-primary">
                            <Icon name="mail" className="size-4 text-primary" />
                            {site.email}
                        </a>
                        <a
                            href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}
                            className="flex items-center gap-2 hover:text-primary"
                        >
                            <Icon name="phone" className="size-4 text-primary" />
                            {site.phone}
                        </a>
                        <span className="flex items-start gap-2">
                            <Icon name="pin" className="mt-1 size-4 shrink-0 text-primary" />
                            {site.address}
                        </span>
                        <span className="flex items-start gap-2">
                            <Icon name="clock" className="mt-1 size-4 shrink-0 text-primary" />
                            {site.hours}
                        </span>
                    </address>
                </div>
                <div>
                    <h2 className={heading}>Stay Updated</h2>
                    <p className="mb-md text-body-md text-body-muted">
                        Weekly deals and community updates in your inbox.
                    </p>
                    <NewsletterForm />
                </div>
            </div>
            <div className="border-t border-border-subtle bg-main-background">
                <div className="mx-auto flex max-w-container-max flex-col gap-xs px-lg py-md text-label-md font-normal text-body-muted sm:flex-row sm:items-center sm:justify-between lg:px-xl">
                    <span>© 2026 Bechedaw.com. All rights reserved. Made for Bangladesh.</span>
                    <span>Currency: BDT (৳) · Secure payments by SSLCommerz</span>
                </div>
            </div>
        </footer>
    );
}
