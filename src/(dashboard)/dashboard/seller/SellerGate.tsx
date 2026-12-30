'use client';

import { usePathname } from 'next/navigation';
import { SellerApplication } from '@/components/account/SellerApplication';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/feedback';
import { useSession } from '@/providers/session';
import { DashboardPage } from '../shared/Shell';

/** Selling needs an approved account. Buying and profile pages stay open to every seller. */
const openPages = ['purchases', 'wishlist', 'reviews', 'profile', 'payments'];

export function SellerGate({ children }: { children: React.ReactNode }) {
    const { user } = useSession();
    const section = usePathname().split('/')[3] ?? '';
    if (openPages.includes(section)) return children;
    if (user?.sellerStatus !== 'approved')
        return (
            <DashboardPage title="Seller Status">
                <div className="max-w-3xl">
                    <SellerApplication />
                </div>
            </DashboardPage>
        );
    if (user.isSuspended)
        return (
            <DashboardPage title="Seller Status">
                <EmptyState
                    icon="lock"
                    title="Your seller account is suspended"
                    action={<ButtonLink href="/contact">Contact Support</ButtonLink>}
                >
                    Your listings are hidden, and you cannot manage sales. Contact our support team
                    to have your account reviewed.
                </EmptyState>
            </DashboardPage>
        );
    return children;
}
