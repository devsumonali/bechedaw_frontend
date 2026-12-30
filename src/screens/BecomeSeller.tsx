'use client';

import { SellerApplication } from '@/components/account/SellerApplication';
import { Icon, type IconName } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { BlockSkeleton } from '@/components/ui/feedback';
import { PageIntro } from '@/components/ui/page-intro';
import { Panel } from '@/components/ui/panel';
import { useSession } from '@/providers/session';

const steps: Array<[IconName, string, string]> = [
    ['file', 'Send your application', 'Add your business name, a description, and an NID or document.'],
    ['badge', 'Get reviewed', 'An admin checks your details and tells you the decision.'],
    ['tag', 'List your items', 'Add photos, a price, and an honest condition.'],
    ['card', 'Get paid', 'Your payout is released after delivery, less a 3% platform fee.'],
];

export function BecomeSeller() {
    const { user, status } = useSession();
    return (
        <main className="min-h-screen bg-main-background pb-3xl">
            <PageIntro
                title="Become a Seller"
                description="Turn things you no longer need into money, and reach buyers across Bangladesh."
            />
            <div className="mx-auto grid max-w-container-max items-start gap-xl px-lg py-xl lg:grid-cols-[1fr_1.3fr] lg:px-xl">
                <ol className="grid gap-md">
                    {steps.map(([icon, title, body], index) => (
                        <li
                            key={title}
                            className="flex gap-md rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <span className="grid size-11 shrink-0 place-items-center rounded-media bg-soft-mint text-primary">
                                <Icon name={icon} className="size-5" />
                            </span>
                            <div>
                                <h2 className="font-title text-title-md">
                                    {index + 1}. {title}
                                </h2>
                                <p className="mt-1 text-body-md text-body-muted">{body}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                {status === 'loading' ? (
                    <BlockSkeleton />
                ) : user && user.role !== 'admin' ? (
                    <SellerApplication />
                ) : (
                    <Panel title={user ? 'You are signed in as an admin' : 'Start with an account'}>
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
            </div>
        </main>
    );
}
