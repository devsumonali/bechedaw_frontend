import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export default async function CheckoutResult({ searchParams }: PageProps<'/checkout/result'>) {
    const { status, order } = await searchParams;
    const success = status === 'success';
    const processing = status === 'processing';
    return (
        <main className="grid min-h-[70vh] place-items-center bg-main-background px-5 py-12">
            <section className="w-full max-w-[36rem] rounded-2xl border border-border-subtle bg-white p-8 text-center">
                <div
                    className={`mx-auto grid size-14 place-items-center rounded-full text-2xl ${success ? 'bg-soft-mint text-primary' : processing ? 'bg-soft-peach text-primary' : 'bg-soft-coral text-red-700'}`}
                >
                    {success ? <Icon name="check-circle" className="size-7" /> : processing ? <Icon name="clock" className="size-7" /> : <Icon name="alert" className="size-7" />}
                </div>
                <h1 className="mt-4 text-2xl font-bold">
                    {success ? 'Payment confirmed' : processing ? 'Payment is processing' : 'Payment not completed'}
                </h1>
                <p className="mt-2 text-sm text-secondary-text">
                    {success
                        ? `Order ${order ? `#${String(order).slice(0, 10)} ` : ''}is now confirmed. The seller can prepare your shipment.`
                        : processing
                          ? 'Your payment provider is still confirming the transaction. Check your orders in a moment for the latest status.'
                          : 'Your payment was not confirmed. If money was deducted, contact support with your transaction details.'}
                </p>
                <div className="mt-6 flex justify-center gap-3">
                    <Link
                        href="/dashboard/buyer/orders"
                        className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                    >
                        View my orders
                    </Link>
                    <Link href="/explore" className="rounded-full border px-5 py-3 text-sm">
                        Continue browsing
                    </Link>
                </div>
            </section>
        </main>
    );
}
