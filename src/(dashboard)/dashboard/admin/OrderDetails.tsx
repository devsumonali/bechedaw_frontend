'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Photo } from '@/components/ui/media';
import { Details, Panel, Stars } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useApi } from '@/hooks/use-api';
import { dateTime, money, orderNumber } from '@/lib/format';
import type { Order } from '@/lib/types';
import { OrderTimeline } from '../shared/OrderTimeline';
import { DashboardPage } from '../shared/Shell';
import { RecordPlaceholder } from './RecordPage';
import { useConfirm } from './use-confirm';

export function AdminOrderDetails({ id }: { id: string }) {
    const path = `/api/admin/orders/${encodeURIComponent(id)}`;
    const { data, error, reload } = useApi<{ data: Order }>(path);
    const { confirm, dialog } = useConfirm(reload);
    const list: [string, string] = ['Orders', '/dashboard/admin/orders'];
    if (!data || error) return <RecordPlaceholder title="Order" list={list} error={error} />;
    const order = data.data;
    const payments = order.payments ?? [];
    const paid = payments.find((payment) => payment.status === 'paid');
    const request = order.refundRequest;
    const isRequested = request?.status === 'requested';
    const canRelease =
        order.status === 'delivered' &&
        Boolean(paid) &&
        paid?.settlementStatus !== 'settled' &&
        !isRequested;
    const refundPath = `${path}/refund`;
    const amount = money(paid?.amount ?? order.amount);
    return (
        <DashboardPage
            title="Admin Order Control"
            trail={[['Admin', '/dashboard/admin'], list]}
            reference={orderNumber(order._id)}
            actions={
                (paid || isRequested) && (
                    <>
                        {canRelease && (
                            <Button
                                onClick={() =>
                                    confirm({
                                        title: 'Release this payout?',
                                        message: `This records ${money(order.settlement?.payout)} as released to ${order.sellerName}. Send the money to the seller yourself; Bechedaw does not transfer it.`,
                                        confirmLabel: 'Release Escrow',
                                        method: 'POST',
                                        path: `${path}/payout`,
                                        done: 'Payout released.',
                                    })
                                }
                            >
                                Release Escrow
                            </Button>
                        )}
                        {isRequested && (
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    confirm({
                                        title: 'Reject this refund request?',
                                        message: 'The buyer sees your reason.',
                                        confirmLabel: 'Reject Request',
                                        danger: true,
                                        input: { label: 'Reason', minLength: 5 },
                                        method: 'POST',
                                        path: refundPath,
                                        body: (note) => ({ action: 'reject', note }),
                                        done: 'Refund request rejected.',
                                    })
                                }
                            >
                                Reject Request
                            </Button>
                        )}
                        {paid && (
                            <>
                                <Button
                                    variant="danger-outline"
                                    onClick={() =>
                                        confirm({
                                            title: 'Record a completed refund?',
                                            message: `Use this only after you returned ${amount} yourself, for example in the SSLCommerz merchant panel.`,
                                            confirmLabel: 'Record Refund',
                                            danger: true,
                                            input: { label: 'Refund reference', minLength: 5 },
                                            method: 'POST',
                                            path: refundPath,
                                            body: (note) => ({ action: 'manual', note }),
                                            done: 'Refund recorded.',
                                        })
                                    }
                                >
                                    Record Manual Refund
                                </Button>
                                <Button
                                    variant="danger"
                                    onClick={() =>
                                        confirm({
                                            title: 'Refund the buyer?',
                                            message: `SSLCommerz returns ${amount} to ${order.buyerName}. You cannot undo this.`,
                                            confirmLabel: `Refund ${amount}`,
                                            danger: true,
                                            input: { label: 'Note (optional)' },
                                            method: 'POST',
                                            path: refundPath,
                                            body: (note) => ({ action: 'approve', note }),
                                            done: 'Refund sent.',
                                        })
                                    }
                                >
                                    Refund Buyer
                                </Button>
                            </>
                        )}
                    </>
                )
            }
        >
            {request && (
                <div
                    role="status"
                    className={`mb-lg rounded-card px-lg py-md text-body-md ${isRequested ? 'bg-soft-peach' : 'bg-soft-mint'}`}
                >
                    <p>
                        <strong>
                            {isRequested ? 'The buyer asked for a refund.' : `Refund request ${request.status}.`}
                        </strong>{' '}
                        {request.reason}
                    </p>
                    {request.note && <p className="mt-1">Admin note: {request.note}</p>}
                </div>
            )}
            <div className="grid items-start gap-lg xl:grid-cols-12">
                <Panel title="Order Timeline" className="xl:col-span-12">
                    <OrderTimeline order={order} />
                </Panel>
                <div className="grid gap-lg xl:col-span-8">
                    <Panel
                        title="Order & Escrow Breakdown"
                        action={<StatusBadge status={order.status} />}
                    >
                        <div className="flex flex-wrap items-center gap-md rounded-media border border-border-subtle bg-light-green-surface p-md">
                            <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-soft-mint">
                                <Photo src={order.listingImage} alt="" sizes="80px" />
                            </span>
                            <div className="min-w-0 flex-1 basis-56">
                                <Link
                                    href={`/dashboard/admin/listings/${order.listingId}`}
                                    className="font-title text-title-md hover:text-primary hover:underline"
                                >
                                    {order.listingTitle}
                                </Link>
                                <p className="mt-1 text-label-lg font-normal text-body-muted">
                                    Buyer:{' '}
                                    <Link
                                        href={`/dashboard/admin/users/${order.buyerId}`}
                                        className="text-primary hover:underline"
                                    >
                                        {order.buyerName}
                                    </Link>{' '}
                                    • Seller:{' '}
                                    <Link
                                        href={`/dashboard/admin/users/${order.sellerId}`}
                                        className="text-primary hover:underline"
                                    >
                                        {order.sellerName}
                                    </Link>
                                </p>
                            </div>
                            <span className="font-title text-title-lg text-primary">
                                {money(order.amount)}
                            </span>
                        </div>
                    </Panel>
                    <Panel title="Payment Attempts">
                        {payments.length ? (
                            <ul className="divide-y divide-border-subtle text-body-md">
                                {payments.map((payment) => (
                                    <li
                                        key={payment._id}
                                        className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                                    >
                                        <span className="min-w-0">
                                            <span className="block break-all font-semibold">
                                                {payment.transactionId}
                                            </span>
                                            <span className="text-label-lg font-normal text-body-muted">
                                                {payment.method} · {dateTime(payment.createdAt)}
                                            </span>
                                        </span>
                                        <span className="flex items-center gap-3 tabular-nums">
                                            {money(payment.amount)}
                                            <StatusBadge status={payment.status} />
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-body-md text-body-muted">
                                The buyer has not tried to pay yet.
                            </p>
                        )}
                    </Panel>
                    {order.review && (
                        <Panel title="Buyer’s Review">
                            <Stars rating={order.review.rating} />
                            <p className="mt-2 text-body-md">{order.review.comment}</p>
                        </Panel>
                    )}
                </div>
                <div className="grid gap-lg xl:col-span-4">
                    <Panel title="Escrow & Commission">
                        <Details
                            items={[
                                ['Gross payment', money(order.settlement?.gross)],
                                ['Platform fee (3%)', money(order.settlement?.fee)],
                                [
                                    'Seller payout',
                                    <strong key="payout" className="text-primary">
                                        {money(order.settlement?.payout)}
                                    </strong>,
                                ],
                                [
                                    'Payment status',
                                    <StatusBadge key="payment" status={order.paymentStatus} />,
                                ],
                                [
                                    'Payout status',
                                    <StatusBadge key="settlement" status={paid?.settlementStatus} />,
                                ],
                            ]}
                        />
                    </Panel>
                    <Panel title="Delivery Address">
                        <address className="text-body-md not-italic">
                            <strong>{order.shippingName}</strong>
                            <br />
                            {order.shippingPhone}
                            <br />
                            <span className="text-body-muted">{order.shippingAddress}</span>
                        </address>
                    </Panel>
                </div>
            </div>
            {dialog}
        </DashboardPage>
    );
}
