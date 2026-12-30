import type { Metadata } from 'next';
import { BecomeSeller } from '@/screens/BecomeSeller';

export const metadata: Metadata = {
    title: 'Become a Seller',
    description: 'Apply to sell pre-owned items on Bechedaw.',
};

export default function BecomeSellerPage() {
    return <BecomeSeller />;
}
