'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, buttonClass, ButtonLink } from '@/components/ui/button';
import { ConfirmDialog, type Confirmation } from '@/components/ui/dialog';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useAction } from '@/hooks/use-action';
import { useTable } from '@/hooks/use-table';
import { count, money, orderNumber } from '@/lib/format';
import type { Order } from '@/lib/types';
import { apiSend } from '@/services/api';
import { ProductCell } from '../shared/ProductCell';
import { DashboardPage } from '../shared/Shell';

const stages = [
    ['confirmed', 'Awaiting Shipment'],
    ['shipped', 'In Transit'],
    ['delivered', 'Completed Sales'],
];

const paymentState = (order: Order) => {
    if (order.paymentStatus !== 'paid') return order.paymentStatus;
    const payout = order.payments?.find((payment) => payment.status === 'paid')?.settlementStatus;
    return payout === 'settled' ? 'released' : payout === 'ready_for_payout' ? payout : 'escrow';
};
const orderState = (order: Order) => {
    if (order.refundRequest?.status === 'requested') return 'requested';
    return order.status === 'confirmed' ? 'to_ship' : order.status;
};

export function SellerSales() {
    const table = useTable<Order>('/api/orders', { mode: 'sales' });
    const { run } = useAction();
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const stage = table.filters.status ?? '';

    const move = (order: Order, action: 'ship' | 'deliver') =>
        setConfirmation({
            title: `Mark this order as ${action === 'ship' ? 'shipped' : 'delivered'}?`,
            message:
                action === 'ship'
                    ? 'Do this after you hand the item to the courier. The buyer gets a notification.'
                    : 'Confirm only after the buyer receives the item. The buyer gets a notification.',
            confirmLabel: action === 'ship' ? 'Mark as Shipped' : 'Mark as Delivered',
            onConfirm: async () => {
                const isDone = await run(
                    () => apiSend('PATCH', `/api/orders/${order._id}/${action}`),
                    `Order marked as ${action === 'ship' ? 'shipped' : 'delivered'}.`,
                );
                if (isDone) table.reload();
                return isDone;
            },
        });

    return (
        <DashboardPage
            title="My Sales"
            badge={`Available Payout: ${money(table.counts?.availablePayout)}`}
            action={
                <ButtonLink href="/dashboard/seller/payments" variant="secondary">
                    Payments
                </ButtonLink>
            }
        >
            <div role="group" aria-label="Filter by stage" className="mb-lg grid gap-md sm:grid-cols-3">
                {stages.map(([status, label]) => {
                    const total = table.counts?.[status];
                    return (
                        <button
                            key={status}
                            type="button"
                            aria-pressed={stage === status}
                            onClick={() => table.filter({ status: stage === status ? '' : status })}
                            className={`rounded-card border p-lg text-left transition-colors hover:border-primary ${stage === status ? 'border-primary bg-light-green-surface' : 'border-border-subtle bg-white-surface'}`}
                        >
                            <span className="block font-label text-label-lg font-medium text-body-muted">
                                {label}
                            </span>
                            <span className="mt-1 block font-headline text-headline-md-mobile tabular-nums">
                                {total === undefined
                                    ? '…'
                                    : `${count(total)} ${total === 1 ? 'Order' : 'Orders'}`}
                            </span>
                        </button>
                    );
                })}
            </div>
            <DataTable
                caption="My sales"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'trend',
                    title: stage ? 'No orders at this stage' : 'No sales yet',
                    message: 'Paid orders for your items appear here.',
                }}
                columns={[
                    {
                        header: 'Order ID',
                        cell: (order) => (
                            <Link
                                href={`/dashboard/seller/sales/${order._id}`}
                                className="font-semibold hover:text-primary hover:underline"
                            >
                                {orderNumber(order._id)}
                            </Link>
                        ),
                    },
                    {
                        header: 'Product',
                        primary: true,
                        cell: (order) => (
                            <ProductCell image={order.listingImage} title={order.listingTitle} />
                        ),
                    },
                    {
                        header: 'Buyer',
                        cell: (order) => (
                            <span className="block min-w-28 text-body-muted">
                                {order.buyerName}
                                {order.shippingCity && (
                                    <span className="block text-label-md font-normal">
                                        {order.shippingCity}
                                    </span>
                                )}
                            </span>
                        ),
                    },
                    {
                        header: 'Amount',
                        cell: (order) => (
                            <strong className="whitespace-nowrap font-semibold tabular-nums">
                                {money(order.amount)}
                            </strong>
                        ),
                    },
                    {
                        header: 'Payment Status',
                        cell: (order) => <StatusBadge status={paymentState(order)} />,
                    },
                    {
                        header: 'Order Status',
                        cell: (order) => <StatusBadge status={orderState(order)} />,
                    },
                    {
                        header: 'Shipping Actions',
                        isAction: true,
                        cell: (order) => {
                            const state = orderState(order);
                            if (state === 'to_ship')
                                return (
                                    <Button size="sm" onClick={() => move(order, 'ship')}>
                                        <Icon name="truck" className="size-3.5" />
                                        Mark Shipped
                                    </Button>
                                );
                            if (state === 'shipped')
                                return (
                                    <Button
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => move(order, 'deliver')}
                                    >
                                        Mark Delivered
                                    </Button>
                                );
                            return (
                                <Link
                                    href={`/dashboard/seller/sales/${order._id}`}
                                    className={buttonClass({ variant: 'soft', size: 'sm' })}
                                >
                                    View Order
                                </Link>
                            );
                        },
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
            {confirmation && (
                <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            )}
        </DashboardPage>
    );
}
