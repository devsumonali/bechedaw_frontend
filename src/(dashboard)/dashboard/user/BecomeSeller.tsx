'use client';

import { SellerApplication } from '@/components/account/SellerApplication';
import { DashboardPage } from '../shared/Shell';

export function BecomeSellerPage() {
    return (
        <DashboardPage title="Become a Seller">
            <SellerApplication />
        </DashboardPage>
    );
}
