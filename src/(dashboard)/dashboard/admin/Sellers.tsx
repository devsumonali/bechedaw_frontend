'use client';

import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { FilterBar } from '@/components/ui/filters';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useTable } from '@/hooks/use-table';
import { count, shortDate } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';
import { accountStatus, type AdminUserRow } from './Users';

type Tab = 'pending' | 'verified' | 'suspended' | 'rejected';
const tabs: Array<{ value: Tab; label: string }> = [
    { value: 'pending', label: 'Pending Applications' },
    { value: 'verified', label: 'Verified Sellers' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'rejected', label: 'Rejected' },
];

export function AdminSellers() {
    const [tab, setTab] = useState<Tab>('pending');
    // Each tab is its own list, so changing tabs starts with a clear search.
    return tab === 'pending' || tab === 'rejected' ? (
        <Applications key={tab} status={tab} onTab={setTab} />
    ) : (
        <Sellers key={tab} status={tab} onTab={setTab} />
    );
}

const trail: Array<[string, string]> = [
    ['Admin', '/dashboard/admin'],
    ['Sellers', '/dashboard/admin/sellers'],
];

type Application = {
    _id: string;
    businessName: string;
    applicantName: string;
    applicantEmail?: string;
    status: string;
    hasDocument: boolean;
    createdAt: string;
};

function Applications({
    status,
    onTab,
}: {
    status: 'pending' | 'rejected';
    onTab: (tab: Tab) => void;
}) {
    const table = useTable<Application>('/api/admin/applications', { status });
    return (
        <DashboardPage
            title="Manage Sellers & Applications"
            trail={trail}
            badge={
                table.info &&
                `${count(table.info.total)} ${status === 'pending' ? 'Pending Review' : 'Rejected'}`
            }
        >
            <FilterBar
                label="Seller status"
                tabs={tabs}
                active={status}
                onTab={(tab) => onTab(tab as Tab)}
                search="Search store, owner, or email"
                onSearch={(q) => table.filter({ q })}
            />
            <DataTable
                caption="Seller applications"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'badge',
                    title: table.filters.q ? 'No matching applications' : `No ${status} applications`,
                    message:
                        status === 'pending' ? 'New seller applications appear here.' : undefined,
                }}
                columns={[
                    {
                        header: 'Store Name',
                        primary: true,
                        cell: (row) => (
                            <span className="font-semibold">{row.businessName || 'Not named yet'}</span>
                        ),
                    },
                    {
                        header: 'Owner',
                        cell: (row) => (
                            <span>
                                <span className="block">{row.applicantName}</span>
                                <span className="block break-all text-label-md font-normal text-body-muted">
                                    {row.applicantEmail}
                                </span>
                            </span>
                        ),
                    },
                    {
                        header: 'NID Status',
                        cell: (row) =>
                            row.hasDocument ? (
                                <StatusBadge status="confirmed" label="Submitted" />
                            ) : (
                                <StatusBadge status="pending" label="Not submitted" />
                            ),
                    },
                    {
                        header: 'Application Status',
                        cell: (row) => <StatusBadge status={row.status} />,
                    },
                    { header: 'Submitted', cell: (row) => shortDate(row.createdAt) },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (row) => (
                            <ButtonLink
                                href={`/dashboard/admin/sellers/${row._id}`}
                                variant={row.status === 'pending' ? 'primary' : 'secondary'}
                                size="sm"
                            >
                                {row.status === 'pending' ? 'Review Application' : 'View Application'}
                            </ButtonLink>
                        ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}

function Sellers({
    status,
    onTab,
}: {
    status: 'verified' | 'suspended';
    onTab: (tab: Tab) => void;
}) {
    const table = useTable<AdminUserRow>('/api/admin/users', {
        role: 'seller',
        sellerStatus: 'approved',
        status: status === 'suspended' ? 'suspended' : 'active',
    });
    return (
        <DashboardPage
            title="Manage Sellers & Applications"
            trail={trail}
            badge={
                table.info &&
                `${count(table.info.total)} ${status === 'verified' ? 'Verified' : 'Suspended'}`
            }
        >
            <FilterBar
                label="Seller status"
                tabs={tabs}
                active={status}
                onTab={(tab) => onTab(tab as Tab)}
                search="Search store, owner, or email"
                onSearch={(q) => table.filter({ q })}
            />
            <DataTable
                caption="Sellers"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{ icon: 'badge', title: `No ${status} sellers` }}
                columns={[
                    {
                        header: 'Store Name',
                        primary: true,
                        cell: (row) => (
                            <span className="font-semibold">{row.businessName || row.name}</span>
                        ),
                    },
                    {
                        header: 'Owner',
                        cell: (row) => (
                            <span>
                                <span className="block">{row.name}</span>
                                <span className="block break-all text-label-md font-normal text-body-muted">
                                    {row.email}
                                </span>
                            </span>
                        ),
                    },
                    { header: 'Listings', numeric: true, cell: (row) => count(row.listingCount) },
                    {
                        header: 'Status',
                        cell: (row) =>
                            status === 'verified' ? (
                                <StatusBadge status="approved" label="Verified" />
                            ) : (
                                <StatusBadge status={accountStatus(row)} />
                            ),
                    },
                    { header: 'Joined', cell: (row) => shortDate(row.createdAt) },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (row) => (
                            <ButtonLink
                                href={`/dashboard/admin/users/${row._id}`}
                                variant="secondary"
                                size="sm"
                            >
                                View Profile
                            </ButtonLink>
                        ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}
