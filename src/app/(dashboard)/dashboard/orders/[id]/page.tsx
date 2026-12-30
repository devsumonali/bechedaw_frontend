'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FullPageSpinner } from '@/components/ui/feedback';
import { useRequiredSession } from '@/hooks/use-required-session';

const sections = {
    user: '/dashboard/user/orders',
    seller: '/dashboard/seller/purchases',
    admin: '/dashboard/admin/orders',
};

/** Notifications and emails link here because a buyer can become a seller after ordering. */
export default function OrderRedirect() {
    const router = useRouter();
    const { id } = useParams<{ id: string }>();
    const { user } = useRequiredSession('user', 'seller', 'admin');
    useEffect(() => {
        if (user) router.replace(`${sections[user.role]}/${id}`);
    }, [user, id, router]);
    return <FullPageSpinner label="Opening your order" />;
}
