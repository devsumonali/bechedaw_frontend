'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';
import { Icon } from '@/components/shared/icon';
import { DashboardFrame } from '../DashboardFrame';
import { useMemberSession } from '@/hooks/use-member-session';

type Order = {
    _id: string;
    listingId: string;
    listingTitle?: string;
    listingImage?: string;
    sellerName?: string;
    amount: number;
    status: string;
    paymentStatus?: string;
    shippingAddress?: string;
    createdAt?: string;
    shippedAt?: string;
    deliveredAt?: string;
};
const cash = (amount: number) => `৳${Number(amount || 0).toLocaleString('en-BD')}`;
const prettyStatus = (value: string) => value.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

export function BuyerOrderDetails({ id }: { id: string }) {
    const session = useMemberSession('buyer');
    const [order, setOrder] = useState<Order | null>(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let active = true;
        apiRequest<{ data: Order[] }>('/api/dashboard/orders?mode=purchases')
            .then((result) => { if (active) setOrder((result.data || []).find((item) => item._id === id) || null); })
            .catch((e: Error) => { if (active) setError(e.message); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [id]);
    if (!session.ready) return <div className="grid min-h-screen place-items-center"><div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" role="status" aria-label="Loading order details" /></div>;
    return (
        <DashboardFrame role="buyer" name={session.name} logout={session.logout}>
        <div className="mx-auto max-w-5xl">
            <Link href="/dashboard/buyer/orders" className="inline-flex items-center text-sm font-semibold text-primary hover:underline"><Icon name="back" className="mr-1 size-4" />Back to my orders</Link>
            <header className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div><p className="text-xs text-secondary-text">Buyer account · Order details</p><h1 className="mt-1 font-headline text-headline-md-mobile sm:text-headline-md">Order #{id.slice(0, 10)}</h1></div>
                {order && <span className="rounded-full bg-soft-mint px-3 py-1.5 text-xs font-semibold capitalize text-primary-hover">{prettyStatus(order.status)}</span>}
            </header>
            {loading ? <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_.7fr]"><div className="h-64 animate-pulse rounded-card bg-white"/><div className="h-64 animate-pulse rounded-card bg-white"/></div> : error ? <p role="alert" className="mt-5 rounded-xl bg-soft-peach p-4 text-sm">{error}</p> : !order ? <section className="mt-5 rounded-card border border-border-subtle bg-white p-8 text-center"><h2 className="font-title text-title-lg">Order not found</h2><p className="mt-2 text-sm text-secondary-text">This order may not belong to your account.</p></section> : <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
                <section className="rounded-card border border-border-subtle bg-white p-5 sm:p-6">
                    <h2 className="font-title text-title-md">Delivery progress</h2>
                    <ol className="mt-5 space-y-4">
                        {[['Order placed', order.createdAt], ['Payment', order.paymentStatus === 'paid' ? 'Payment confirmed' : prettyStatus(order.paymentStatus || 'pending')], ['Shipped', order.shippedAt], ['Delivered', order.deliveredAt]].map(([label, date], index) => {
                            const done = index === 0 || (index === 1 && order.paymentStatus === 'paid') || (index === 2 && !!order.shippedAt) || (index === 3 && !!order.deliveredAt);
                            return <li key={label} className="flex gap-3"><span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs ${done ? 'bg-primary text-white' : 'border border-border-subtle text-secondary-text'}`}>{done ? <Icon name="check" className="size-3.5" /> : index + 1}</span><div className="min-w-0 flex-1 border-b border-border-subtle pb-4"><p className="text-sm font-semibold">{label}</p><p className="mt-1 text-xs text-secondary-text">{date ? (date === 'Payment confirmed' ? date : new Date(date).toLocaleString()) : 'Waiting for update'}</p></div></li>;
                        })}
                    </ol>
                    {order.status === 'shipped' && <ConfirmDelivery order={order} onUpdated={() => setOrder({ ...order, status: 'delivered', deliveredAt: new Date().toISOString() })} />}
                </section>
                <aside className="h-fit rounded-card border border-border-subtle bg-white p-5 sm:p-6">
                    <h2 className="font-title text-title-md">Order summary</h2>
                    <Link href={`/listings/${order.listingId}`} className="mt-4 flex items-center gap-3 rounded-xl bg-main-background p-3 hover:bg-soft-mint">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-light-green-surface">{order.listingImage && <Image src={order.listingImage} alt="" fill unoptimized={order.listingImage.startsWith('data:')} sizes="64px" className="object-cover"/>}</div>
                        <span className="min-w-0"><span className="block line-clamp-2 text-sm font-semibold">{order.listingTitle || 'Marketplace item'}</span><span className="mt-1 block text-xs text-secondary-text">Seller: {order.sellerName || 'Verified seller'}</span></span>
                    </Link>
                    <dl className="mt-4 divide-y divide-border-subtle text-sm"><div className="flex justify-between py-3"><dt className="text-secondary-text">Order amount</dt><dd className="font-semibold">{cash(order.amount)}</dd></div><div className="flex justify-between py-3"><dt className="text-secondary-text">Payment</dt><dd className="capitalize">{prettyStatus(order.paymentStatus || 'pending')}</dd></div><div className="py-3"><dt className="text-secondary-text">Delivery address</dt><dd className="mt-1 whitespace-pre-line text-xs leading-5">{order.shippingAddress || 'Address not available'}</dd></div></dl>
                </aside>
            </div>}
        </div>
        </DashboardFrame>
    );
}

function ConfirmDelivery({ order, onUpdated }: { order: Order; onUpdated: () => void }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function confirm() {
        setBusy(true); setError('');
        try { await apiRequest(`/api/dashboard/orders/${order._id}/deliver`, { method: 'PATCH' }); onUpdated(); }
        catch (e) { setError(e instanceof Error ? e.message : 'Unable to confirm delivery.'); }
        finally { setBusy(false); }
    }
    return <div className="mt-2 rounded-xl bg-soft-mint p-4"><p className="text-sm font-semibold">Package arrived?</p><p className="mt-1 text-xs text-secondary-text">Confirm delivery after you have received the item.</p>{error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}<button disabled={busy} onClick={() => void confirm()} className="mt-3 rounded-btn bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover disabled:opacity-50">{busy ? 'Saving…' : 'Confirm delivery'}</button></div>;
}
