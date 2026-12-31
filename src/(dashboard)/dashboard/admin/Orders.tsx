'use client';

import { ButtonLink } from '@/components/ui/button';
import { FilterBar, FilterSelect } from '@/components/ui/filters';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useTable } from '@/hooks/use-table';
import { count, money, orderNumber, shortDate } from '@/lib/format';
import type { Order } from '@/lib/types';
import { DashboardPage, useAdminCounts } from '../shared/Shell';
import { DateRange } from './DateRange';

export function AdminOrders({ showRefunds = false }: { showRefunds?: boolean }) {
    const table = useTable<Order>('/api/admin/orders', showRefunds ? { refund: 'requested' } : {});
    const { filters } = table;
    const counts = useAdminCounts();
    return (
        <DashboardPage
            title="Manage Orders"
            trail={[
                ['Admin', '/dashboard/admin'],
                ['Orders', '/dashboard/admin/orders'],
            ]}
            badge={table.info && `${count(table.info.total)} ${table.info.total === 1 ? 'Order' : 'Orders'}`}
        >
            <FilterBar
                label="Order status"
                tabs={[
                    { value: '', label: 'All' },
                    { value: 'refund', label: 'Refund Requests', count: counts?.refundRequests },
                    { value: 'pending', label: 'Pending' },
                    { value: 'confirmed', label: 'Confirmed' },
                    { value: 'shipped', label: 'Shipped' },
                    { value: 'delivered', label: 'Delivered' },
                    { value: 'cancelled', label: 'Cancelled' },
                    { value: 'refunded', label: 'Refunded' },
                ]}
                active={filters.refund ? 'refund' : (filters.status ?? '')}
                onTab={(tab) =>
                    table.filter(
                        tab === 'refund'
                            ? { status: '', refund: 'requested' }
                            : { status: tab, refund: '' },
                    )
                }
                search="Search order ID, item, buyer, or seller"
                onSearch={(q) => table.filter({ q })}
            >
                <FilterSelect
                    label="Payment status"
                    value={filters.paymentStatus ?? ''}
                    options={[
                        ['', 'Any payment status'],
                        ['paid', 'Paid'],
                        ['unpaid', 'Unpaid'],
                        ['failed', 'Failed'],
                        ['refunded', 'Refunded'],
                    ]}
                    onChange={(paymentStatus) => table.filter({ paymentStatus })}
                />
                <DateRange from={filters.from} to={filters.to} onChange={table.filter} />
            </FilterBar>
            <DataTable
                caption="Orders"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'bag',
                    title: 'No matching orders',
                    message: 'Try another search, status, or date.',
                }}
                columns={[
                    {
                        header: 'Order ID',
                        primary: true,
                        cell: (order) => (
                            <span>
                                <span className="block font-semibold">{orderNumber(order._id)}</span>
                                <span className="whitespace-nowrap text-label-md font-normal text-body-muted">
                                    {shortDate(order.createdAt)}
                                </span>
                            </span>
                        ),
                    },
                    { header: 'Product', cell: (order) => order.listingTitle },
                    { header: 'Buyer', cell: (order) => order.buyerName },
                    { header: 'Seller', cell: (order) => order.sellerName },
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
                            <ButtonLink
                                href={`/dashboard/admin/orders/${order._id}`}
                                variant="soft"
                                size="sm"
                                aria-label={`Manage order ${orderNumber(order._id)}`}
                            >
                                Manage
                            </ButtonLink>
                        ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}
