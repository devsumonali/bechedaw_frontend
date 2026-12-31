'use client';

import { SellerApplication } from '@/components/account/SellerApplication';
import { Icon, type IconName } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { BlockSkeleton } from '@/components/ui/feedback';
import { Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useSession } from '@/providers/session';

const benefits: Array<[IconName, string]> = [
    ['badge', 'Verified Seller Trust Badge'],
    ['shield', 'Protected SSLCommerz Payouts'],
    ['trend', 'Full Sales & Listing Analytics Dashboard'],
];

const decisions: Array<{ status: string; icon: IconName; title: string; text: string; tone: string }> = [
    {
        status: 'pending',
        icon: 'clock',
        title: 'Under Admin Verification',
        text: 'Our team is checking your NID or business document. You get a notification with the decision.',
        tone: 'bg-soft-peach text-[#b8543a]',
    },
    {
        status: 'approved',
        icon: 'check-circle',
        title: 'You Are a Verified Seller!',
        text: 'Your seller dashboard is unlocked. You can now publish listings.',
        tone: 'bg-soft-mint text-primary',
    },
    {
        status: 'rejected',
        icon: 'alert',
        title: 'Document Unclear',
        text: 'Upload a clear photo of your NID to apply again.',
        tone: 'bg-soft-coral text-danger',
    },
];

export function BecomeSeller() {
    const { user, status } = useSession();
    return (
        <main className="min-h-screen bg-main-background">
            <div className="mx-auto max-w-container-max px-lg py-xl lg:px-xl lg:py-2xl">
                <section className="grid items-center gap-xl rounded-card border border-border-subtle bg-soft-mint p-lg md:grid-cols-[1.4fr_1fr] md:p-xl lg:gap-2xl lg:p-2xl">
                    <div>
                        <span className="inline-block rounded-full bg-white-surface px-md py-1 font-label text-label-md">
                            Seller Onboarding
                        </span>
                        <h1 className="mt-md max-w-xl font-headline text-headline-lg-mobile lg:text-headline-lg">
                            Turn Unused Items Into Income on Bechedaw.
                        </h1>
                        <p className="mt-3 max-w-xl text-body-lg text-body-muted">
                            Verified sellers earn buyer trust, reach shoppers across Bangladesh, and
                            receive their payout after each delivery, less a 3% platform fee.
                        </p>
                    </div>
                    <ul className="grid gap-2">
                        {benefits.map(([icon, label]) => (
                            <li
                                key={label}
                                className="flex items-center gap-3 rounded-media border border-border-subtle bg-white-surface p-md font-label text-label-lg"
                            >
                                <Icon name={icon} className="size-5 shrink-0 text-primary" />
                                {label}
                            </li>
                        ))}
                    </ul>
                </section>
                <div className="mt-xl grid items-start gap-xl lg:mt-2xl lg:grid-cols-[1.42fr_1fr]">
                    {status === 'loading' ? (
                        <BlockSkeleton />
                    ) : user && user.role !== 'admin' ? (
                        <SellerApplication />
                    ) : (
                        <Panel
                            title={user ? 'You are signed in as an admin' : 'Start with an account'}
                            className="lg:p-xl"
                        >
                            <p className="text-body-md text-body-muted">
                                {user
                                    ? 'Admin accounts manage the marketplace. Use a separate account to sell.'
                                    : 'Create a seller account, or sign in if you already buy on Bechedaw.'}
                            </p>
                            <div className="mt-5 flex flex-wrap gap-3">
                                {user ? (
                                    <ButtonLink href="/dashboard/admin">Open Admin Console</ButtonLink>
                                ) : (
                                    <>
                                        <ButtonLink href="/register?role=seller">
                                            Create a Seller Account
                                        </ButtonLink>
                                        <ButtonLink
                                            href="/login?next=/become-a-seller"
                                            variant="secondary"
                                        >
                                            Login
                                        </ButtonLink>
                                    </>
                                )}
                            </div>
                        </Panel>
                    )}
                    <section>
                        <h2 className="font-title text-title-lg">What Happens After You Apply</h2>
                        <ul className="mt-md grid gap-md">
                            {decisions.map((item) => (
                                <li
                                    key={item.status}
                                    className="flex gap-md rounded-card border border-border-subtle bg-white-surface p-lg"
                                >
                                    <span
                                        className={`grid size-10 shrink-0 place-items-center rounded-full ${item.tone}`}
                                    >
                                        <Icon name={item.icon} className="size-5" />
                                    </span>
                                    <div>
                                        <StatusBadge
                                            status={item.status}
                                            label={
                                                item.status === 'pending'
                                                    ? 'Pending Review'
                                                    : undefined
                                            }
                                        />
                                        <h3 className="mt-1.5 font-title text-title-md">
                                            {item.title}
                                        </h3>
                                        <p className="text-body-md text-body-muted">{item.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </main>
    );
}
