'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';
import { Icon } from '@/components/shared/icon';
import { useMemberSession } from '@/hooks/use-member-session';

type Listing = { _id: string; title: string; price: number; images?: string[]; location?: string };
export function Checkout({ listingId }: { listingId: string }) {
    const session = useMemberSession('buyer');
    const [listing, setListing] = useState<Listing | null>(null);
    const [address, setAddress] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    useEffect(() => {
        apiRequest<{ data: { listing: Listing } }>(`/api/listings/${encodeURIComponent(listingId)}`)
            .then((r) => setListing(r.data.listing))
            .catch((e: Error) => setError(e.message));
    }, [listingId]);
    async function pay(event: React.FormEvent) {
        event.preventDefault();
        setBusy(true);
        setError('');
        try {
            const order = await apiRequest<{ data: { _id: string } }>('/api/dashboard/orders', {
                method: 'POST',
                body: JSON.stringify({ listingId, shippingAddress: address }),
            });
            const payment = await apiRequest<{ data: { redirectUrl: string } }>('/api/payments', {
                method: 'POST',
                body: JSON.stringify({ orderId: order.data._id }),
            });
            window.location.assign(payment.data.redirectUrl);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Checkout could not start.');
            setBusy(false);
        }
    }
    if (!session.ready)
        return <main className="min-h-[65vh] bg-main-background p-12">Checking account…</main>;
    return (
        <main className="min-h-[70vh] bg-main-background px-4 py-12">
            <div className="mx-auto max-w-[48rem]">
                <Link href="/explore" className="text-sm text-primary">
                    <Icon name="back" className="mr-1 inline size-4 align-[-3px]" />Back to listings
                </Link>
                <h1 className="mt-4 text-3xl font-bold">Secure Checkout</h1>
                <p className="mt-2 text-sm text-secondary-text">
                    Review the item and provide your delivery address.
                </p>
                {error && (
                    <p role="alert" className="mt-4 rounded-xl bg-soft-coral p-4 text-sm">
                        {error}
                    </p>
                )}
                <form onSubmit={pay} className="mt-6 grid gap-5 md:grid-cols-[1fr_300px]">
                    <section className="rounded-2xl border border-border-subtle bg-white p-5">
                        <label className="block text-sm font-medium">
                            Delivery address
                            <textarea
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                minLength={10}
                                required
                                rows={5}
                                placeholder="House, road, area, city, postal code"
                                className="mt-2 w-full rounded-xl border border-border-subtle p-3"
                            />
                        </label>
                        <p className="mt-3 text-xs text-secondary-text">
                            Use an address where the courier can contact and deliver to you.
                        </p>
                    </section>
                    <aside className="h-fit rounded-2xl border border-border-subtle bg-white p-5">
                        <p className="text-xs text-secondary-text">Order summary</p>
                        <h2 className="mt-2 font-semibold">{listing?.title || 'Loading item…'}</h2>
                        <div className="mt-4 flex justify-between border-t py-3 text-sm">
                            <span>Item amount</span>
                            <b>৳ {Number(listing?.price || 0).toLocaleString('en-BD')}</b>
                        </div>
                        <div className="flex justify-between border-t py-3 text-sm">
                            <span>Total</span>
                            <b className="text-primary">
                                ৳ {Number(listing?.price || 0).toLocaleString('en-BD')}
                            </b>
                        </div>
                        <button
                            disabled={busy || !listing}
                            className="mt-3 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
                        >
                            {busy ? 'Opening secure payment…' : 'Continue to payment'}
                        </button>
                        <p className="mt-3 text-center text-[11px] text-secondary-text">
                            Payments are validated by SSLCommerz before orders are confirmed.
                        </p>
                    </aside>
                </form>
            </div>
        </main>
    );
}
