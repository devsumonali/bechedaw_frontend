import type { Metadata } from 'next';
import { Icon, type IconName } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Payment result' };

type Result = { title: string; body: string; icon: IconName; tone: string };
const good = 'bg-soft-mint text-primary';
const waiting = 'bg-soft-peach text-[#b8543a]';
const bad = 'bg-soft-coral text-danger';
const results: Record<string, Result> = {
    success: {
        title: 'Payment confirmed',
        body: 'Your order is confirmed, and the seller has been told to send your item. We hold the payment until you confirm delivery.',
        icon: 'check-circle',
        tone: good,
    },
    processing: {
        title: 'Payment is being checked',
        body: 'The payment provider has not confirmed this payment yet. Your order updates by itself, so please do not pay again.',
        icon: 'clock',
        tone: waiting,
    },
    late: {
        title: 'Your payment arrived too late',
        body: 'The item was no longer reserved when the payment arrived. We have asked our team to refund you in full.',
        icon: 'refresh',
        tone: waiting,
    },
    duplicate: {
        title: 'This order was already paid',
        body: 'We received a second payment for the same order. Our team will review it and return the extra amount.',
        icon: 'refresh',
        tone: waiting,
    },
    cancel: {
        title: 'Payment cancelled',
        body: 'You were not charged. The item stays reserved for a short time if you want to try again.',
        icon: 'close',
        tone: bad,
    },
    fail: {
        title: 'Payment did not go through',
        body: 'You can try again with the same or another payment method. If money left your account, contact us with your order number.',
        icon: 'alert',
        tone: bad,
    },
    invalid: {
        title: 'Payment could not be verified',
        body: 'We could not match this payment to an order. If money left your account, contact us with your transaction number.',
        icon: 'alert',
        tone: bad,
    },
};

export default async function CheckoutResult({ searchParams }: PageProps<'/checkout/result'>) {
    const { status, order } = await searchParams;
    const result = results[String(status)] ?? results.invalid;
    const orderHref =
        typeof order === 'string' && order
            ? `/dashboard/orders/${encodeURIComponent(order)}`
            : '/dashboard';
    return (
        <main className="grid min-h-[70vh] place-items-center bg-main-background px-lg py-2xl">
            <section className="w-full max-w-xl rounded-card border border-border-subtle bg-white-surface p-xl text-center">
                <span className={`mx-auto grid size-16 place-items-center rounded-full ${result.tone}`}>
                    <Icon name={result.icon} className="size-8" />
                </span>
                <h1 className="mt-4 font-headline text-headline-md-mobile lg:text-headline-md">
                    {result.title}
                </h1>
                <p className="mt-2 text-body-lg text-body-muted">{result.body}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <ButtonLink href={orderHref}>View Order</ButtonLink>
                    <ButtonLink href="/explore" variant="secondary">
                        Continue Browsing
                    </ButtonLink>
                </div>
            </section>
        </main>
    );
}
