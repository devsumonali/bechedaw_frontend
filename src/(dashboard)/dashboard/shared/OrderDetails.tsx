'use client';

import { useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, buttonClass, ButtonLink } from '@/components/ui/button';
import { ConfirmDialog, type Confirmation } from '@/components/ui/dialog';
import { BlockSkeleton, EmptyState } from '@/components/ui/feedback';
import { Avatar, Photo } from '@/components/ui/media';
import { Details, Panel, Pill, Stars } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { conditionLabel, dateTime, money, orderNumber } from '@/lib/format';
import type { Order } from '@/lib/types';
import { apiSend, downloadFile } from '@/services/api';
import { OrderTimeline } from './OrderTimeline';
import { ReviewForm } from './ReviewForm';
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
        </>
    );

    const canAskRefund =
        isBuyer &&
        order.paymentStatus === 'paid' &&
        ['confirmed', 'shipped', 'delivered'].includes(order.status) &&
        !order.refundRequest;
    const askRefund = () =>
        setConfirmation({
            title: 'Request a refund',
            message: 'An admin reviews your request. You can ask once for each order.',
            confirmLabel: 'Send Request',
            input: {
                label: 'What went wrong?',
                placeholder: 'For example: the item is not as described.',
                minLength: 10,
            },
            onConfirm: (reason) => act('POST', 'refund', 'Refund request sent.', { reason }),
        });
    const paid = order.payments?.find((payment) => payment.status === 'paid');
    const other = isBuyer ? order.seller : order.buyer;
    return (
        <DashboardPage
            title="Order Details"
            trail={trail}
            reference={orderNumber(order._id)}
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
            <div className="grid items-start gap-lg xl:grid-cols-12">
                <Panel
                    title="Order Timeline"
                    description={progress[order.status]}
                    action={
                        <StatusBadge status={hasOpenRefund ? 'requested' : order.status} />
                    }
                    className="xl:col-span-12"
                >
                    <OrderTimeline order={order} />
                </Panel>
                <div className="grid gap-lg xl:col-span-8">
                    <Panel title="Product Summary">
                        <div className="flex flex-wrap items-center gap-md rounded-media border border-border-subtle bg-light-green-surface p-md">
                            <span className="relative size-24 shrink-0 overflow-hidden rounded-media bg-soft-mint">
                                <Photo src={order.listingImage} alt="" sizes="96px" />
                            </span>
                            <div className="min-w-0 flex-1 basis-48">
                                {order.listing && <Pill>{conditionLabel(order.listing.condition)}</Pill>}
                                <p className="mt-1 font-title text-title-md">{order.listingTitle}</p>
                                <p className="text-label-lg font-normal text-body-muted">
                                    Qty: 1{order.listing?.location && ` • ${order.listing.location}`}
                                </p>
                            </div>
                            <p className="font-title text-title-lg tabular-nums">
                                {money(order.amount)}
                            </p>
                        </div>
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
                    {Boolean(order.payments?.length) && (
                        <Panel title="Payment History">
                            <ul className="divide-y divide-border-subtle text-label-lg font-normal">
                                {order.payments!.map((payment) => (
                                    <li
                                        key={payment._id}
                                        className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                                    >
                                        <span className="min-w-0">
                                            <span className="block break-all font-semibold">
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
                        </Panel>
                    )}
                </div>
                <div className="grid gap-lg xl:col-span-4">
                    <Panel title={isBuyer ? 'Seller Information' : 'Buyer Information'}>
                        <div className="flex items-center gap-3">
                            <Avatar
                                name={isBuyer ? order.sellerName : order.buyerName}
                                className="size-12 text-title-md"
                            />
                            <div className="min-w-0">
                                <p className="truncate font-title text-title-md">
                                    {isBuyer ? order.sellerName : order.buyerName}
                                </p>
                                <p className="text-label-md font-normal text-body-muted">
                                    {other?.phone || 'No phone number'}
                                </p>
                            </div>
                        </div>
                        {other?.email && (
                            <a
                                href={`mailto:${other.email}`}
                                className={buttonClass({ variant: 'secondary' }, 'mt-md w-full')}
                            >
                                <Icon name="chat" className="size-4" />
                                {isBuyer ? 'Message Seller' : 'Message Buyer'}
                            </a>
                        )}
                    </Panel>
                    <Panel title="Shipping Information">
                        <address className="text-body-md not-italic">
                            <strong className="block text-label-lg">{order.shippingName}</strong>
                            <span className="block text-body-muted">{order.shippingAddress}</span>
                            <span className="block text-body-muted">{order.shippingPhone}</span>
                        </address>
                    </Panel>
                    <Panel title="Payment Information">
                        <Details
                            items={[
                                ['Subtotal', money(order.amount)],
                                [
                                    isPaid ? 'Total Paid' : 'Total',
                                    <strong key="total" className="text-title-md">
                                        {money(order.amount)}
                                    </strong>,
                                ],
                                ['Status', <StatusBadge key="status" status={order.paymentStatus} />],
                                ...(paid
                                    ? [
                                          [
                                              'Method',
                                              <Pill key="method">{paid.method}</Pill>,
                                          ] as [string, React.ReactNode],
                                      ]
                                    : []),
                            ]}
                        />
                        {canAskRefund && (
                            <Button variant="danger-outline" onClick={askRefund} className="mt-md w-full">
                                Request Refund
                            </Button>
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

const progress: Record<string, string> = {
    pending: 'The order starts after the payment is confirmed.',
    confirmed: 'The payment is confirmed. The seller is preparing the item.',
    shipped: 'The item is on the way. The payment is held until delivery is confirmed.',
    delivered: 'The item was delivered.',
    cancelled: 'This order was cancelled.',
    refunded: 'The payment was returned to the buyer.',
};

function ReviewPanel({ order, onDone }: { order: Order; onDone: () => void }) {
    if (order.review)
        return (
            <Panel title="Your Review">
                <Stars rating={order.review.rating} />
                <p className="mt-2 text-body-md">{order.review.comment}</p>
            </Panel>
        );
    if (order.paymentStatus !== 'paid') return null;
    return (
        <Panel
            title="Leave a Review"
            description={`Share your experience with ${order.sellerName} to help the community.`}
        >
            <ReviewForm orderId={order._id} onDone={onDone} />
        </Panel>
    );
}
