'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, ButtonLink } from '@/components/ui/button';
import { ConfirmDialog, type Confirmation } from '@/components/ui/dialog';
import { BlockSkeleton, EmptyState } from '@/components/ui/feedback';
import { Photo } from '@/components/ui/media';
import { Details, Panel, Stars } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { conditionLabel, dateTime, money, orderNumber } from '@/lib/format';
import type { Order } from '@/lib/types';
import { apiSend, downloadFile } from '@/services/api';
import { OrderTimeline } from './OrderTimeline';
import { DashboardPage } from './Shell';

export function OrderDetails({
    id,
    listTitle,
    listPath,
}: {
    id: string;
    listTitle: string;
    listPath: string;
}) {
    const path = `/api/orders/${encodeURIComponent(id)}`;
    const { data, error, reload } = useApi<{ data: Order }>(path);
    const { busy, run } = useAction();
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const order = data?.data;
    const trail: Array<[string, string]> = [[listTitle, listPath]];
    if (error)
        return (
            <DashboardPage title="Order" trail={trail}>
                <EmptyState
                    icon="bag"
                    title="Order unavailable"
                    action={<ButtonLink href={listPath}>Back to {listTitle}</ButtonLink>}
                >
                    {error}
                </EmptyState>
            </DashboardPage>
        );
    if (!order)
        return (
            <DashboardPage title="Order" trail={trail}>
                <BlockSkeleton />
            </DashboardPage>
        );

    const isBuyer = order.viewerIs === 'buyer';
    const isPaid = ['paid', 'refunded'].includes(order.paymentStatus);
    const isAwaitingPayment =
        order.status === 'pending' && ['unpaid', 'failed'].includes(order.paymentStatus);
    const hasOpenRefund = order.refundRequest?.status === 'requested';
    const act = async (method: 'PATCH' | 'POST', action: string, done: string, body?: unknown) => {
        const isDone = await run(() => apiSend(method, `${path}/${action}`, body), done);
        if (isDone) reload();
        return isDone;
    };
    const pay = () =>
        run(async () => {
            const result = await apiSend<{ data: { redirectUrl: string } }>(
                'POST',
                '/api/payments',
                { orderId: id },
            );
            window.location.assign(result.data.redirectUrl);
        });

    const actions = (
        <>
            {isBuyer && isAwaitingPayment && (
                <>
                    <Button busy={busy} onClick={() => void pay()}>
                        Pay {money(order.amount)}
                    </Button>
                    <Button
                        variant="danger-outline"
                        onClick={() =>
                            setConfirmation({
                                title: 'Cancel this order?',
                                message: 'The item goes back on sale and other buyers can order it.',
                                confirmLabel: 'Cancel Order',
                                danger: true,
                                onConfirm: () => act('PATCH', 'cancel', 'Order cancelled.'),
                            })
                        }
                    >
                        Cancel Order
                    </Button>
                </>
            )}
            {!isBuyer && order.status === 'confirmed' && !hasOpenRefund && (
                <Button
                    onClick={() =>
                        setConfirmation({
                            title: 'Mark this order as shipped?',
                            message:
                                'Do this after you hand the item to the courier. The buyer gets a notification.',
                            confirmLabel: 'Mark as Shipped',
                            onConfirm: () => act('PATCH', 'ship', 'Order marked as shipped.'),
                        })
                    }
                >
                    <Icon name="truck" className="size-4" />
                    Mark as Shipped
                </Button>
            )}
            {order.status === 'shipped' && (
                <Button
                    onClick={() =>
                        setConfirmation({
                            title: 'Mark this order as delivered?',
                            message: isBuyer
                                ? 'Confirm only after you receive and check the item. This allows the payment to be released to the seller.'
                                : 'Confirm only after the buyer receives the item. The buyer gets a notification.',
                            confirmLabel: 'Mark as Delivered',
                            onConfirm: () => act('PATCH', 'deliver', 'Order marked as delivered.'),
                        })
                    }
                >
                    <Icon name="check-circle" className="size-4" />
                    Mark as Delivered
                </Button>
            )}
            {isPaid && (
                <Button
                    variant="secondary"
                    busy={busy}
                    onClick={() =>
                        void run(() => downloadFile(`${path}/receipt`, `bechedaw-receipt-${id.slice(0, 8)}.pdf`))
                    }
                >
                    <Icon name="download" className="size-4" />
                    Download Receipt
                </Button>
            )}
            {isBuyer &&
                order.paymentStatus === 'paid' &&
                ['confirmed', 'shipped', 'delivered'].includes(order.status) &&
                !order.refundRequest && (
                    <Button
                        variant="danger-outline"
                        onClick={() =>
                            setConfirmation({
                                title: 'Request a refund',
                                message:
                                    'An admin reviews your request. You can ask once for each order.',
                                confirmLabel: 'Send Request',
                                input: {
                                    label: 'What went wrong?',
                                    placeholder: 'For example: the item is not as described.',
                                    minLength: 10,
                                },
                                onConfirm: (reason) =>
                                    act('POST', 'refund', 'Refund request sent.', { reason }),
                            })
                        }
                    >
                        Request Refund
                    </Button>
                )}
        </>
    );

    const other = isBuyer ? order.seller : order.buyer;
    return (
        <DashboardPage
            title={`Order ${orderNumber(order._id)}`}
            trail={trail}
            badge={<StatusLabel order={order} />}
            actions={actions}
        >
            {order.refundRequest && (
                <div
                    role="status"
                    className={`mb-lg rounded-card px-lg py-md text-body-md ${order.refundRequest.status === 'rejected' ? 'bg-soft-coral' : 'bg-soft-mint'}`}
                >
                    <strong>
                        {
                            {
                                requested: 'Refund request under review.',
                                approved: 'Refund approved.',
                                rejected: 'Refund request rejected.',
                            }[order.refundRequest.status]
                        }
                    </strong>{' '}
                    {order.refundRequest.note || order.refundRequest.reason}
                </div>
            )}
            <div className="grid items-start gap-lg xl:grid-cols-[1.4fr_1fr]">
                <div className="grid gap-lg">
                    <Panel title="Item">
                        <div className="flex flex-wrap items-center gap-md">
                            <span className="relative size-24 shrink-0 overflow-hidden rounded-media bg-soft-mint">
                                <Photo src={order.listingImage} alt="" sizes="96px" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="font-title text-title-lg">{order.listingTitle}</p>
                                {order.listing && (
                                    <p className="text-body-md text-body-muted">
                                        {conditionLabel(order.listing.condition)} ·{' '}
                                        {order.listing.location}
                                    </p>
                                )}
                                <p className="mt-1 font-title text-title-lg text-primary">
                                    {money(order.amount)}
                                </p>
                            </div>
                        </div>
                    </Panel>
                    <Panel title="Order Timeline">
                        <OrderTimeline order={order} />
                    </Panel>
                    {isBuyer && order.status === 'delivered' && (
                        <ReviewPanel order={order} onDone={reload} />
                    )}
                    {!isBuyer && order.review && (
                        <Panel title="Buyer’s Review">
                            <Stars rating={order.review.rating} />
                            <p className="mt-2 text-body-md">{order.review.comment}</p>
                        </Panel>
                    )}
                </div>
                <div className="grid gap-lg">
                    <Panel title={isBuyer ? 'Seller' : 'Buyer'}>
                        <Details
                            items={[
                                ['Name', isBuyer ? order.sellerName : order.buyerName],
                                ...(other?.email
                                    ? [
                                          [
                                              'Email',
                                              <Link
                                                  key="email"
                                                  href={`mailto:${other.email}`}
                                                  className="text-primary hover:underline"
                                              >
                                                  {other.email}
                                              </Link>,
                                          ] as [string, React.ReactNode],
                                      ]
                                    : []),
                                ['Phone', other?.phone || 'Not provided'],
                            ]}
                        />
                    </Panel>
                    <Panel title="Delivery Address">
                        <address className="not-italic text-body-md">
                            <strong>{order.shippingName}</strong>
                            <br />
                            {order.shippingPhone}
                            <br />
                            <span className="text-body-muted">{order.shippingAddress}</span>
                        </address>
                    </Panel>
                    <Panel title="Payment">
                        <Details
                            items={[
                                ['Amount', money(order.amount)],
                                [
                                    'Status',
                                    <StatusBadge key="status" status={order.paymentStatus} />,
                                ],
                            ]}
                        />
                        {Boolean(order.payments?.length) && (
                            <ul className="mt-2 divide-y divide-border-subtle border-t border-border-subtle text-label-lg font-normal">
                                {order.payments!.map((payment) => (
                                    <li
                                        key={payment._id}
                                        className="flex items-center justify-between gap-3 py-3"
                                    >
                                        <span className="min-w-0">
                                            <span className="block break-all">
                                                {payment.transactionId}
                                            </span>
                                            <span className="text-body-muted">
                                                {payment.method} · {dateTime(payment.createdAt)}
                                            </span>
                                        </span>
                                        <StatusBadge status={payment.status} />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>
                </div>
            </div>
            {confirmation && (
                <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            )}
        </DashboardPage>
    );
}

const StatusLabel = ({ order }: { order: Order }) => (
    <span className="capitalize">{order.status}</span>
);

function ReviewPanel({ order, onDone }: { order: Order; onDone: () => void }) {
    const { busy, run } = useAction();
    const [rating, setRating] = useState(0);
    if (order.review)
        return (
            <Panel title="Your Review">
                <Stars rating={order.review.rating} />
                <p className="mt-2 text-body-md">{order.review.comment}</p>
            </Panel>
        );
    if (order.paymentStatus !== 'paid') return null;
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const comment = new FormData(event.currentTarget).get('comment');
        const isSent = await run(async () => {
            if (!rating) throw new Error('Choose a star rating first.');
            await apiSend('POST', `/api/orders/${encodeURIComponent(order._id)}/review`, {
                rating,
                comment,
            });
        }, 'Thank you. Your review is published.');
        if (isSent) onDone();
    }
    return (
        <Panel title="Leave a Review" description={`How was buying from ${order.sellerName}?`}>
            <form onSubmit={submit} className="grid gap-md">
                <fieldset>
                    <legend className="font-label text-label-lg">Rating</legend>
                    <div className="mt-1.5 flex gap-1">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <label
                                key={value}
                                className="cursor-pointer rounded-lg p-1 text-warm-coral focus-within:outline-2 focus-within:outline-primary"
                            >
                                <input
                                    type="radio"
                                    name="rating"
                                    value={value}
                                    checked={rating === value}
                                    onChange={() => setRating(value)}
                                    className="sr-only"
                                />
                                <span className="sr-only">
                                    {value} {value === 1 ? 'star' : 'stars'}
                                </span>
                                <Icon
                                    name={value <= rating ? 'star-filled' : 'star'}
                                    className="size-8"
                                />
                            </label>
                        ))}
                    </div>
                </fieldset>
                <label className="font-label text-label-lg">
                    Comment
                    <textarea
                        required
                        name="comment"
                        minLength={8}
                        maxLength={2000}
                        rows={4}
                        placeholder="Was the item as described? How was the delivery?"
                        className="field mt-1.5 font-normal"
                    />
                </label>
                <Button type="submit" busy={busy} className="justify-self-start">
                    Publish Review
                </Button>
            </form>
        </Panel>
    );
}
