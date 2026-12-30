'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import type { Role } from '@/lib/types';
import { useSession } from '@/providers/session';

/**
 * Sends visitors to the right place when they cannot use a page. This is only for convenience:
 * the API checks the token and role on every request.
 */
export function useRequiredSession(...roles: Role[]) {
    const router = useRouter();
    const session = useSession();
    const { user, status } = session;
    const isAllowed = Boolean(user && roles.includes(user.role));
    const isFormerBuyer = user?.role === 'seller' && roles.includes('user');
    useEffect(() => {
        if (status !== 'ready' || isAllowed) return;
        // A buyer who became a seller may still follow an old link to the buyer dashboard.
        if (user) router.replace(isFormerBuyer ? '/dashboard/seller' : '/unauthorized');
        else {
            const here = `${window.location.pathname}${window.location.search}`;
            router.replace(`/login?next=${encodeURIComponent(here)}`);
        }
    }, [status, isAllowed, isFormerBuyer, user, router]);
    return { ...session, user: isAllowed ? user : null };
}
