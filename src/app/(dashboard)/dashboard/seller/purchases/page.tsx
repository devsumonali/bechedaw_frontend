import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/button';
import { PurchasesPage } from '@/(dashboard)/dashboard/shared/Orders';

export const metadata: Metadata = { title: 'My Purchases' };

export default function Page() {
    return (
        <PurchasesPage
            title="My Purchases"
            basePath="/dashboard/seller/purchases"
            links={
                <>
                    <ButtonLink href="/dashboard/seller/wishlist" variant="secondary" size="sm">
                        Wishlist
                    </ButtonLink>
                    <ButtonLink href="/dashboard/seller/reviews" variant="secondary" size="sm">
                        My Reviews
                    </ButtonLink>
                </>
            }
        />
    );
}
