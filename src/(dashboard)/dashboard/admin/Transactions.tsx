'use client';

import Link from 'next/link';
import { FilterBar } from '@/components/ui/filters';
import { Pagination } from '@/components/ui/pagination';
import { StatTile } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useApi } from '@/hooks/use-api';
import { useTable } from '@/hooks/use-table';
import { count, dateTime, money, orderNumber } from '@/lib/format';
import type { Payment } from '@/lib/types';
import { DashboardPage } from '../shared/Shell';
import { DateRange } from './DateRange';

type Revenue = { revenue: { total: number; refunded: number; platformFees: number } };

export function AdminTransactions() {
    const table = useTable<Payment>('/api/admin/transactions');
    const { data } = useApi<{ data: Revenue }>('/api/admin/dashboard');
    const revenue = data?.data.revenue;
    return (
        <DashboardPage
            title="Manage Transactions"
            trail={[
                ['Admin', '/dashboard/admin'],
                ['Transactions', '/dashboard/admin/transactions'],
            ]}
            badge={
                table.info &&
                `${count(table.info.total)} ${table.info.total === 1 ? 'Transaction' : 'Transactions'}`
            }
        >
            <div className="mb-lg grid gap-md md:grid-cols-3">
                <StatTile label="Paid by Buyers" value={revenue && money(revenue.total)} icon="card">
                    Without refunds
                </StatTile>
                <StatTile label="Platform Revenue" value={revenue && money(revenue.platformFees)} icon="chart" isPeach>
                    3% of paid orders
                </StatTile>
                <StatTile label="Refunded" value={revenue && money(revenue.refunded)} icon="refresh">
                    Returned to buyers
                </StatTile>
            </div>
            <FilterBar
                label="Payment status"
                tabs={[
                    { value: '', label: 'All' },
                    { value: 'paid', label: 'Paid' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'failed', label: 'Failed' },
                    { value: 'refunded', label: 'Refunded' },
                ]}
                active={table.filters.status ?? ''}
                onTab={(status) => table.filter({ status })}
                search="Search transaction, order, buyer, or seller"
                onSearch={(q) => table.filter({ q })}
            >
                <DateRange from={table.filters.from} to={table.filters.to} onChange={table.filter} />
            </FilterBar>
            <DataTable
                caption="Transactions"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'card',
                    title: 'No matching transactions',
                    message: 'Payments appear here when buyers check out.',
                }}
                columns={[
                    {
                        header: 'Txn ID',
                        primary: true,
                        cell: (row) => (
                            <span>
                                <span className="block break-all font-semibold">{row.transactionId}</span>
                                <span className="text-label-md font-normal text-body-muted">
                                    {dateTime(row.createdAt)}
                                </span>
                            </span>
                        ),
                    },
                    {
                        header: 'Order',
                        cell: (row) => (
                            <Link
                                href={`/dashboard/admin/orders/${row.orderId}`}
                                className="text-primary hover:underline"
                            >
                                {orderNumber(row.orderId)}
                            </Link>
                        ),
                    },
                    { header: 'Buyer', cell: (row) => row.buyerName },
                    { header: 'Seller', cell: (row) => row.sellerName },
                    { header: 'Method', cell: (row) => row.method },
                    { header: 'Amount', numeric: true, cell: (row) => money(row.amount) },
                    { header: 'Status', cell: (row) => <StatusBadge status={row.status} /> },
                    {
                        header: 'Payout',
                        cell: (row) =>
                            row.status === 'paid' ? (
                                <StatusBadge status={row.settlementStatus} />
                            ) : (
                                '—'
                            ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}
