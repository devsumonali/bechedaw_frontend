'use client';

import { ButtonLink } from '@/components/ui/button';
import { FilterBar, FilterSelect } from '@/components/ui/filters';
import { Avatar } from '@/components/ui/media';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useTable } from '@/hooks/use-table';
import { count, shortDate } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';

export type AdminUserRow = {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    role: string;
    sellerStatus?: string;
    businessName?: string;
    isBanned?: boolean;
    isSuspended?: boolean;
    orderCount: number;
    listingCount: number;
    createdAt: string;
};

export const roleLabel: Record<string, string> = { user: 'Buyer', seller: 'Seller', admin: 'Admin' };

export const accountStatus = (user: { isBanned?: boolean; isSuspended?: boolean }) =>
    user.isBanned ? 'banned' : user.isSuspended ? 'suspended' : 'active';

export function AdminUsers() {
    const table = useTable<AdminUserRow>('/api/admin/users');
    const active =
        table.filters.status === 'suspended' ? 'suspended' : (table.filters.role ?? '');
    return (
        <DashboardPage
            title="Manage Users"
            trail={[
                ['Admin', '/dashboard/admin'],
                ['Users', '/dashboard/admin/users'],
            ]}
            badge={table.info && `${count(table.info.total)} ${active ? 'Found' : 'Registered'}`}
        >
            <FilterBar
                label="Account type"
                tabs={[
                    { value: '', label: 'All Users' },
                    { value: 'user', label: 'Buyers' },
                    { value: 'seller', label: 'Sellers' },
                    { value: 'suspended', label: 'Banned or Suspended' },
                ]}
                active={active}
                onTab={(tab) =>
                    table.filter(
                        tab === 'suspended' ? { role: '', status: tab } : { role: tab, status: '' },
                    )
                }
                search="Search name, email, or phone"
                onSearch={(q) => table.filter({ q })}
            >
                <FilterSelect
                    label="Sort users"
                    value={table.filters.sort ?? ''}
                    options={[
                        ['', 'Newest first'],
                        ['oldest', 'Oldest first'],
                    ]}
                    onChange={(sort) => table.filter({ sort })}
                />
            </FilterBar>
            <DataTable
                caption="Users"
                rows={table.rows}
                loading={table.loading}
                error={table.error}
                onRetry={table.reload}
                empty={{
                    icon: 'people',
                    title: 'No matching users',
                    message: 'Try another search or tab.',
                }}
                columns={[
                    {
                        header: 'User',
                        primary: true,
                        cell: (user) => (
                            <span className="flex items-center gap-3">
                                <Avatar name={user.name} />
                                <span className="min-w-0">
                                    <span className="block font-semibold">{user.name}</span>
                                    <span className="block break-all text-label-md font-normal text-body-muted">
                                        {user.email}
                                    </span>
                                </span>
                            </span>
                        ),
                    },
                    { header: 'Phone', cell: (user) => user.phone || '—' },
                    { header: 'Role', cell: (user) => roleLabel[user.role] ?? user.role },
                    { header: 'Orders', numeric: true, cell: (user) => count(user.orderCount) },
                    {
                        header: 'Status',
                        cell: (user) => <StatusBadge status={accountStatus(user)} />,
                    },
                    { header: 'Joined', cell: (user) => shortDate(user.createdAt) },
                    {
                        header: 'Actions',
                        isAction: true,
                        cell: (user) => (
                            <ButtonLink
                                href={`/dashboard/admin/users/${user._id}`}
                                variant="secondary"
                                size="sm"
                                aria-label={`View details of ${user.name}`}
                            >
                                View Details
                            </ButtonLink>
                        ),
                    },
                ]}
            />
            <Pagination info={table.info} onChange={table.setPage} />
        </DashboardPage>
    );
}
