'use client';

import Link from 'next/link';
import { buttonClass, ButtonLink } from '@/components/ui/button';
import { FilterBar } from '@/components/ui/filters';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useTable } from '@/hooks/use-table';
import { money, orderNumber, shortDate } from '@/lib/format';
import type { Order, Payment } from '@/lib/types';
import { ProductCell } from './ProductCell';
import { DashboardPage } from './Shell';

/** Everything a member has bought. */
export function PurchasesPage({
    title,
    basePath,
    links,
}: {
    title: string;
    basePath: string;
    links?: React.ReactNode;
}) {
    const table = useTable<Order>('/api/orders');
    const isFiltered = Boolean(table.filters.status || table.filters.q);
    const shop = <ButtonLink href="/explore">Shop Marketplace</ButtonLink>;
    return (
        <DashboardPage title={title} action={shop} actions={links}>
            <FilterBar
                label="Order status"
                tabs={[
                    { value: '', label: 'All', count: table.counts?.total },
                    ...['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'].map(
                        (status) => ({
                            value: status,
                            label: status[0].toUpperCase() + status.slice(1),
                            count: table.counts && (table.counts[status] ?? 0),
                        }),
                    ),
                ]}
                active={table.filters.status ?? ''}
                onTab={(status) => table.filter({ status })}
                search="Search order ID or product"
                onSearch={(q) => table.filter({ q })}
            />
            <DataTable
                caption={title}
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'bag',
                    title: isFiltered ? 'No matching orders' : 'No Orders Yet',
                    action: !isFiltered && shop,
                    message: isFiltered
                        ? 'Try another status or search word.'
                        : 'Items you buy appear here with their delivery progress.',
                }}
                columns={[
                    { header: 'Order ID', cell: (order) => <strong className="font-semibold">{orderNumber(order._id)}</strong> },
                    {
                        header: 'Product',
                        primary: true,
                        cell: (order) => <ProductCell image={order.listingImage} title={order.listingTitle} />,
                    },
                    { header: 'Seller', cell: (order) => <span className="line-clamp-2 min-w-28 text-body-muted">{order.sellerName}</span> },
                    { header: 'Amount', cell: (order) => <strong className="whitespace-nowrap font-semibold tabular-nums">{money(order.amount)}</strong> },
                    { header: 'Payment Status', cell: (order) => <StatusBadge status={order.paymentStatus} /> },
                    {
                        header: 'Order Status',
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
                    { header: 'Date', cell: (order) => <span className="text-label-md font-normal text-body-muted">{shortDate(order.createdAt)}</span> },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (order) => (
                            <Link
                                href={`${basePath}/${order._id}`}
                                aria-label={`View order ${orderNumber(order._id)}`}
                                className={buttonClass({ variant: 'soft', size: 'sm' })}
                            >
                                View Details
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
