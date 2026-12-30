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
    ['shippingName', 'Receiver’s name', 'name', 'text', 'Full name'],
    ['shippingPhone', 'Mobile number', 'tel', 'tel', '01XXXXXXXXX'],
    ['shippingCity', 'City or district', 'address-level2', 'text', 'Dhaka'],
] as const;

export function Checkout({ listingId }: { listingId: string }) {
    const { user, status } = useRequiredSession('user', 'seller');
    const listing = useApi<{ data: { listing: Listing } }>(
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
    const isReady = item && (saved || profile.error);
    return (
        <main className="min-h-[70vh] bg-main-background px-lg py-xl">
            <div className="mx-auto max-w-5xl">
                <Breadcrumb
                    trail={item ? [[item.title, `/listings/${item._id}`]] : []}
                    current="Checkout"
                />
                <h1 className="mt-3 font-headline text-headline-md-mobile lg:text-headline-md">
                    Secure Checkout
                </h1>
                {!isReady ? (
                    <div className="mt-lg">
                        <BlockSkeleton />
                    </div>
                ) : (
                    <form
                        onSubmit={pay}
                        className="mt-lg grid items-start gap-lg lg:grid-cols-[1.4fr_1fr]"
                    >
                        <Panel
                            title="Delivery Details"
                            description="The seller uses these details to send your item."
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
                                    Street address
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
                        <Panel title="Order Summary">
                            <div className="flex items-center gap-3">
                                <span className="relative size-20 shrink-0 overflow-hidden rounded-media bg-soft-mint">
                                    <Photo src={item.images[0]} alt="" sizes="80px" />
                                </span>
                                <div className="min-w-0">
                                    <p className="line-clamp-2 font-title text-title-md">
                                        {item.title}
                                    </p>
                                    <p className="text-label-lg font-normal text-body-muted">
                                        {conditionLabel(item.condition)} · {item.location}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 border-t border-border-subtle">
                                <Details
                                    items={[
                                        ['Item price', money(item.price)],
                                        [
                                            'Total to pay',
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
                                {busy ? 'Opening Payment Page' : 'Pay with SSLCommerz'}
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
