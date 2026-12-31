'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { BlockSkeleton, EmptyState, ErrorState, FullPageSpinner } from '@/components/ui/feedback';
import { Photo } from '@/components/ui/media';
import { Breadcrumb } from '@/components/ui/page-intro';
import { Details, Panel } from '@/components/ui/panel';
import { useApi } from '@/hooks/use-api';
import { useRequiredSession } from '@/hooks/use-required-session';
import { conditionLabel, errorMessage, money } from '@/lib/format';
import { apiSend } from '@/services/api';

type Listing = {
    _id: string;
    title: string;
    price: number;
    images: string[];
    location: string;
    condition: string;
    sellerId: string;
};
type Profile = { name: string; phone: string; address: string };

const fields = [
    ['shippingName', 'Full Name', 'name', 'text', 'Full name'],
    ['shippingPhone', 'Phone Number', 'tel', 'tel', '01XXXXXXXXX'],
    ['shippingCity', 'City / District', 'address-level2', 'text', 'Dhaka'],
] as const;

export function Checkout({ listingId }: { listingId: string }) {
    const { user, status } = useRequiredSession('user', 'seller');
    const listing = useApi<{ data: { listing: Listing; seller?: { name?: string; businessName?: string } } }>(
        user ? `/api/listings/${encodeURIComponent(listingId)}?view=0` : null,
    );
    const profile = useApi<{ data: Profile }>(user ? '/api/profile' : null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function pay(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const shipping = Object.fromEntries(new FormData(event.currentTarget));
        setBusy(true);
        setError('');
        try {
            const order = await apiSend<{ data: { _id: string } }>('POST', '/api/orders', {
                listingId,
                ...shipping,
            });
            const payment = await apiSend<{ data: { redirectUrl: string } }>(
                'POST',
                '/api/payments',
                { orderId: order.data._id },
            );
            window.location.assign(payment.data.redirectUrl);
        } catch (cause) {
            setError(errorMessage(cause, 'Checkout could not start.'));
            setBusy(false);
        }
    }

    if (status === 'error')
        return (
            <main className="mx-auto min-h-[60vh] max-w-3xl px-lg py-3xl">
                <ErrorState message="Bechedaw could not be reached. Refresh the page to try again." />
            </main>
        );
    if (!user) return <FullPageSpinner label="Checking your account" />;
    const item = listing.data?.data.listing;
    if (listing.error || item?.sellerId === user.id)
        return (
            <main className="mx-auto min-h-[60vh] max-w-3xl px-lg py-3xl">
                <EmptyState
                    icon="tag"
                    title={listing.error ? 'This item cannot be bought' : 'This is your own listing'}
                    action={<ButtonLink href="/explore">Browse Listings</ButtonLink>}
                >
                    {listing.error || 'You cannot buy an item that you are selling.'}
                </EmptyState>
            </main>
        );
    const saved = profile.data?.data;
    const seller = listing.data?.data.seller;
    const sellerName = seller?.businessName || seller?.name || 'Bechedaw seller';
    const isReady = item && (saved || profile.error);
    return (
        <main className="min-h-[70vh] bg-main-background px-lg py-xl">
            <div className="mx-auto max-w-container-max lg:px-sm">
                <Breadcrumb
                    trail={item ? [[item.title, `/listings/${item._id}`]] : []}
                    current="Checkout"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <h1 className="font-headline text-headline-md-mobile lg:text-headline-md">
                        Secure Checkout
                    </h1>
                    <p className="flex items-center gap-1.5 font-label text-label-lg text-primary">
                        <Icon name="lock" className="size-4" />
                        Payment held until delivery
                    </p>
                </div>
                {!isReady ? (
                    <div className="mt-lg">
                        <BlockSkeleton />
                    </div>
                ) : (
                    <form
                        onSubmit={pay}
                        className="mt-lg grid items-start gap-lg lg:grid-cols-[1.4fr_1fr]"
                    >
                        <div className="grid gap-lg">
                            <Panel
                                title="1. Delivery Address"
                                description="The seller uses these details to send your item."
                                className="lg:p-xl"
                            >
                                <div className="grid gap-md sm:grid-cols-2">
                                    {fields.map(([name, label, autoComplete, type, placeholder]) => (
                                        <label key={name} className="font-label text-label-lg">
                                            {label}
                                            <input
                                                required
                                                name={name}
                                                type={type}
                                                autoComplete={autoComplete}
                                                placeholder={placeholder}
                                                minLength={2}
                                                defaultValue={
                                                    name === 'shippingName'
                                                        ? saved?.name
                                                        : name === 'shippingPhone'
                                                          ? saved?.phone
                                                          : ''
                                                }
                                                className="field mt-1.5 font-normal"
                                            />
                                        </label>
                                    ))}
                                    <label className="font-label text-label-lg sm:col-span-2">
                                        Street Address
                                        <textarea
                                            required
                                            name="shippingStreet"
                                            autoComplete="street-address"
                                            minLength={8}
                                            maxLength={300}
                                            rows={3}
                                            defaultValue={saved?.address}
                                            placeholder="House, road, area, and postal code"
                                            className="field mt-1.5 font-normal"
                                        />
                                    </label>
                                </div>
                            </Panel>
                            <Panel title="2. Payment Method" className="lg:p-xl">
                                <div className="flex items-center gap-md rounded-media border-2 border-primary bg-soft-mint p-md">
                                    <Icon name="card" className="size-6 shrink-0 text-primary" />
                                    <div className="min-w-0 flex-1">
                                        <p className="font-title text-title-md">SSLCommerz</p>
                                        <p className="text-label-md font-normal text-body-muted">
                                            You choose the method on the next page.
                                        </p>
                                    </div>
                                    <Icon name="check-circle" className="size-5 shrink-0 text-primary" />
                                </div>
                                <ul className="mt-md grid gap-2 sm:grid-cols-3">
                                    {[
                                        ['bKash & Nagad', 'Mobile wallets'],
                                        ['Visa & Mastercard', 'Debit or credit card'],
                                        ['Net banking', 'Bangladeshi banks'],
                                    ].map(([name, note]) => (
                                        <li
                                            key={name}
                                            className="rounded-media border border-border-subtle bg-main-background p-md"
                                        >
                                            <span className="block font-label text-label-lg">{name}</span>
                                            <span className="text-label-md font-normal text-body-muted">
                                                {note}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </Panel>
                        </div>
                        <Panel title="Order Summary" className="lg:p-xl">
                            <div className="flex items-center gap-3 rounded-media border border-border-subtle bg-light-green-surface p-md">
                                <span className="relative size-20 shrink-0 overflow-hidden rounded-media bg-soft-mint">
                                    <Photo src={item.images[0]} alt="" sizes="80px" />
                                </span>
                                <div className="min-w-0">
                                    <p className="line-clamp-2 font-title text-title-md">
                                        {item.title}
                                    </p>
                                    <p className="text-label-lg font-normal text-body-muted">
                                        Seller: {sellerName}
                                    </p>
                                    <p className="text-label-md font-normal text-body-muted">
                                        {conditionLabel(item.condition)} · {item.location}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 border-t border-border-subtle">
                                <Details
                                    items={[
                                        ['Subtotal', money(item.price)],
                                        [
                                            'Total',
                                            <span
                                                key="total"
                                                className="font-title text-title-lg text-primary"
                                            >
                                                {money(item.price)}
                                            </span>,
                                        ],
                                    ]}
                                />
                            </div>
                            {error && (
                                <p
                                    role="alert"
                                    className="mb-3 rounded-media bg-soft-coral px-4 py-3 text-body-md"
                                >
                                    {error}
                                </p>
                            )}
                            <Button type="submit" size="lg" busy={busy} className="w-full">
                                {busy ? 'Opening Payment Page' : `Confirm & Pay ${money(item.price)}`}
                            </Button>
                            <p className="mt-3 flex items-start gap-2 text-label-lg font-normal text-body-muted">
                                <Icon name="lock" className="mt-0.5 size-4 shrink-0 text-primary" />
                                The item is reserved for 20 minutes. Your payment is held until you
                                confirm delivery.
                            </p>
                        </Panel>
                    </form>
                )}
            </div>
        </main>
    );
}
