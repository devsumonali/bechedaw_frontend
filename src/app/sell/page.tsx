'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FullPageSpinner } from '@/components/ui/feedback';
import { useSession } from '@/providers/session';

/** "Start Selling" leads somewhere different for each kind of account. */
export default function SellPage() {
    const router = useRouter();
    const { user, status } = useSession();
    useEffect(() => {
        if (status === 'loading') return;
        router.replace(
            user?.role === 'seller' && user.sellerStatus === 'approved'
                ? '/dashboard/seller/listings/create'
                : '/become-a-seller',
        );
    }, [status, user, router]);
    return <FullPageSpinner label="Opening the seller page" />;
}
