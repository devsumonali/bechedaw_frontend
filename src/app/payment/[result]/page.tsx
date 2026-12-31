import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { IconName } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';
import { PaidSummary } from '@/screens/checkout/PaidSummary';
import { MessageCard } from '@/screens/errors/MessageCard';

type Result = { label: string; title: string; body: string; icon: IconName; tone: string };
const good = 'bg-soft-mint text-primary';
const waiting = 'bg-soft-peach text-[#b8543a]';
const bad = 'bg-soft-coral text-danger';
const results: Record<string, Result> = {
    success: {
        label: 'Payment Protected',
        title: 'Payment Confirmed!',
        body: 'Your order is confirmed, and the seller has been told to send your item. We hold the payment until you confirm delivery.',
        icon: 'check-circle',
        tone: good,
    },
    processing: {
        label: 'Payment Processing',
        title: 'Payment is being checked',
        body: 'The payment provider has not confirmed this payment yet. Your order updates by itself, so please do not pay again.',
        icon: 'clock',
        tone: waiting,
    },
    late: {
        label: 'Refund on the Way',
        title: 'Your payment arrived too late',
        body: 'The item was no longer reserved when the payment arrived. We have asked our team to refund you in full.',
        icon: 'refresh',
        tone: waiting,
    },
    duplicate: {
        label: 'Extra Payment',
        title: 'This order was already paid',
        body: 'We received a second payment for the same order. Our team will review it and return the extra amount.',
        icon: 'refresh',
        tone: waiting,
    },
    cancel: {
        label: 'Transaction Cancelled',
        title: 'Payment cancelled',
        body: 'You were not charged. The item stays reserved for a short time if you want to try again.',
        icon: 'close',
        tone: bad,
    },
    fail: {
        label: 'Transaction Declined',
        title: 'Payment Could Not Be Completed',
        body: 'You can try again with the same or another payment method. If money left your account, contact us with your order number.',
        icon: 'alert',
        tone: bad,
    },
    invalid: {
        label: 'Not Verified',
        title: 'Payment could not be verified',
        body: 'We could not match this payment to an order. If money left your account, contact us with your transaction number.',
        icon: 'alert',
        tone: bad,
    },
};

export async function generateMetadata({
    params,
}: PageProps<'/payment/[result]'>): Promise<Metadata> {
    const { result } = await params;
    return { title: Object.hasOwn(results, result) ? results[result].label : 'Payment result' };
}

/** /payment/success, /payment/fail, /payment/cancel, and the rarer results listed above. */
export default async function PaymentResult({
    params,
    searchParams,
}: PageProps<'/payment/[result]'>) {
    const [{ result: outcome }, { order }] = await Promise.all([params, searchParams]);
    if (!Object.hasOwn(results, outcome)) notFound();
    const result = results[outcome];
    const orderId = typeof order === 'string' ? order : '';
    const canRetry = ['fail', 'cancel'].includes(outcome);
    return (
        <MessageCard
            icon={result.icon}
            tone={result.tone}
            label={result.label}
            title={result.title}
            text={result.body}
            actions={
                <>
                    <ButtonLink
                        href={orderId ? `/dashboard/orders/${encodeURIComponent(orderId)}` : '/dashboard'}
                    >
                        {canRetry ? 'Retry Payment' : outcome === 'success' ? 'Track My Order' : 'View Order'}
                    </ButtonLink>
                    <ButtonLink href="/explore" variant="secondary">
                        Continue Shopping
                    </ButtonLink>
                </>
            }
        >
            {orderId && <PaidSummary orderId={orderId} />}
        </MessageCard>
    );
}
