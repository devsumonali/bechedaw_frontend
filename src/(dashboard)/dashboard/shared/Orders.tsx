'use client';

import Link from 'next/link';
import { buttonClass, ButtonLink } from '@/components/ui/button';
import { FilterBar } from '@/components/ui/filters';
import { Photo } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useTable } from '@/hooks/use-table';
import { money, orderNumber, shortDate } from '@/lib/format';
import type { Order, Payment } from '@/lib/types';
import { DashboardPage } from './Shell';

const tabs = [
    { value: '', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'refunded', label: 'Refunded' },
];

/** Purchases of a member, or the sales of a seller. */
export function OrdersPage({
    title,
    basePath,
    isSales = false,
}: {
    title: string;
    basePath: string;
    isSales?: boolean;
}) {
    const table = useTable<Order>('/api/orders', isSales ? { mode: 'sales' } : {});
    return (
        <DashboardPage title={title}>
            <FilterBar
                label="Order status"
                // Sellers see an order only after it is paid, so unpaid states never apply.
                tabs={
                    isSales
                        ? tabs.filter((tab) => !['pending', 'cancelled'].includes(tab.value))
                        : tabs
                }
                active={table.filters.status ?? ''}
                onTab={(status) => table.filter({ status })}
            />
            <DataTable
                caption={title}
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'bag',
                    title: table.filters.status ? 'No orders with this status' : 'No orders yet',
                    message: isSales
                        ? 'Paid orders for your items appear here.'
                        : 'Items you buy appear here with their delivery progress.',
                    action:
                        isSales || table.filters.status ? undefined : (
                            <ButtonLink href="/explore">Browse Listings</ButtonLink>
                        ),
                }}
                columns={[
                    {
                        header: 'Item',
                        primary: true,
                        cell: (order) => (
                            <span className="flex items-center gap-3">
                                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-soft-mint">
                                    <Photo src={order.listingImage} alt="" sizes="48px" />
                                </span>
                                <span className="min-w-0">
                                    <span className="line-clamp-1 font-semibold">
                                        {order.listingTitle}
                                    </span>
                                    <span className="text-label-md font-normal text-body-muted">
                                        {orderNumber(order._id)}
                                    </span>
                                </span>
                            </span>
                        ),
                    },
                    {
                        header: isSales ? 'Buyer' : 'Seller',
                        cell: (order) => (isSales ? order.buyerName : order.sellerName),
                    },
                    { header: 'Date', cell: (order) => shortDate(order.createdAt) },
                    { header: 'Amount', numeric: true, cell: (order) => money(order.amount) },
                    {
                        header: 'Payment',
                        cell: (order) => <StatusBadge status={order.paymentStatus} />,
                    },
                    {
                        header: 'Status',
                        cell: (order) => (
                            <StatusBadge
                                status={
                                    order.refundRequest?.status === 'requested'
                                        ? 'requested'
                                        : order.status
                                }
                            />
                        ),
                    },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (order) => (
                            <Link
                                href={`${basePath}/${order._id}`}
                                className={buttonClass({ variant: 'secondary', size: 'sm' })}
                            >
                                View Order
                            </Link>
                        ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}

export function PaymentsPage({ isSeller = false }: { isSeller?: boolean }) {
    const table = useTable<Payment>('/api/payments', isSeller ? { mode: 'sales' } : {});
    const isSales = table.filters.mode === 'sales';
    return (
        <DashboardPage title="Payments">
            {isSeller && (
                <FilterBar
                    label="Payment type"
                    tabs={[
                        { value: 'sales', label: 'Received' },
                        { value: '', label: 'Paid by Me' },
                    ]}
                    active={table.filters.mode}
                    onTab={(mode) => table.filter({ mode })}
                />
            )}
            <DataTable
                caption="Payment history"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'card',
                    title: 'No payments yet',
                    message: isSales
                        ? 'Payments for your sales appear here.'
                        : 'Every payment you make appears here.',
                }}
                columns={[
                    {
                        header: 'Transaction',
                        primary: true,
                        cell: (payment) => (
                            <span className="break-all font-semibold">{payment.transactionId}</span>
                        ),
                    },
                    {
                        header: 'Order',
                        cell: (payment) => (
                            <Link
                                href={
                                    isSales
                                        ? `/dashboard/seller/sales/${payment.orderId}`
                                        : `/dashboard/orders/${payment.orderId}`
                                }
                                className="text-primary hover:underline"
                            >
                                {payment.listingTitle ?? orderNumber(payment.orderId)}
                            </Link>
                        ),
                    },
                    { header: 'Method', cell: (payment) => payment.method },
                    { header: 'Date', cell: (payment) => shortDate(payment.createdAt) },
                    { header: 'Amount', numeric: true, cell: (payment) => money(payment.amount) },
                    {
                        header: 'Status',
                        cell: (payment) => <StatusBadge status={payment.status} />,
                    },
                    ...(isSales
                        ? [
                              {
                                  header: 'Payout',
                                  cell: (payment: Payment) => (
                                      <StatusBadge status={payment.settlementStatus} />
                                  ),
                              },
                          ]
                        : []),
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}
