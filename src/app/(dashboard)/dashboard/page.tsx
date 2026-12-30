'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ErrorState, FullPageSpinner } from '@/components/ui/feedback';
import { useRequiredSession } from '@/hooks/use-required-session';
import { dashboardFor } from '@/lib/site';

/** Opens the dashboard that belongs to the signed-in account. */
export default function DashboardIndex() {
    const router = useRouter();
    const { user, status, refresh } = useRequiredSession('user', 'seller', 'admin');
    useEffect(() => {
        if (user) router.replace(dashboardFor(user.role));
    }, [user, router]);
    if (status === 'error')
        return (
            <main className="mx-auto max-w-2xl px-lg py-3xl">
                <ErrorState
                    message="Your account could not be loaded. Check your connection."
                    onRetry={() => void refresh()}
                />
            </main>
        );
    return <FullPageSpinner label="Opening your dashboard" />;
}
