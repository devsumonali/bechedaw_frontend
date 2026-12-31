'use client';

import Link from 'next/link';
import { Button, ButtonLink } from '@/components/ui/button';
import { Avatar } from '@/components/ui/media';
import { Details, Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { DataTable } from '@/components/ui/table';
import { useApi } from '@/hooks/use-api';
import { count, money, orderNumber, shortDate } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';
import { RecordPlaceholder } from './RecordPage';
import { useConfirm } from './use-confirm';
import { accountStatus, roleLabel, type AdminUserRow } from './Users';

type OrderRow = {
    _id: string;
    listingTitle: string;
    amount: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
};
type Data = {
    user: AdminUserRow & { image?: string; address?: string; businessDescription?: string; payoutMethod?: string; payoutAccount?: string; };
    purchases: OrderRow[];
    sales: OrderRow[];
    listings: Array<{
        _id: string;
        title: string;
        price: number;
        status: string;
        views: number;
        createdAt: string;
    }>;
    totalSpent: number;
    totalSales: number;
    salesCount: number;
    application: { _id: string; status: string } | null;
};

export function AdminUserDetails({ id }: { id: string }) {
    const path = `/api/admin/users/${encodeURIComponent(id)}`;
    const { data, error, reload } = useApi<{ data: Data }>(path);
    const { confirm, dialog } = useConfirm(reload);
    const list: [string, string] = ['Users', '/dashboard/admin/users'];
    if (!data || error) return <RecordPlaceholder title="User" list={list} error={error} />;
    const { user, purchases, sales, listings, totalSpent, totalSales, salesCount, application } =
        data.data;
    const isSeller = user.role === 'seller';
    const sellerPath = `/api/admin/sellers/${encodeURIComponent(id)}/suspend`;
    return (
        <DashboardPage
            title={user.name}
            trail={[['Admin', '/dashboard/admin'], list]}
            badge={roleLabel[user.role]}
            actions={
                user.role !== 'admin' && (
                    <>
                        {user.role === 'user' && !user.isBanned && (
                            <Button
                                onClick={() =>
                                    confirm({
                                        title: 'Promote this buyer to seller?',
                                        message: `${user.name} can list items right away, without an application review.`,
                                        confirmLabel: 'Promote to Seller',
                                        method: 'PATCH',
                                        path: `${path}/promote`,
                                        done: 'Account promoted to seller.',
                                    })
                                }
                            >
                                Promote to Seller
                            </Button>
                        )}
                        {isSeller && user.sellerStatus === 'approved' && (
                            <Button
                                variant={user.isSuspended ? 'primary' : 'soft-danger'}
                                onClick={() =>
                                    confirm(
                                        user.isSuspended
                                            ? {
                                                  title: 'Restore this seller?',
                                                  message:
                                                      'Their listings become visible again, and they can sell.',
                                                  confirmLabel: 'Restore Seller',
                                                  method: 'PATCH',
                                                  path: sellerPath,
                                                  body: () => ({ isSuspended: false }),
                                                  done: 'Seller restored.',
                                              }
                                            : {
                                                  title: 'Suspend this seller?',
                                                  message:
                                                      'Their listings are hidden and they cannot sell. They can still sign in and buy.',
                                                  confirmLabel: 'Suspend Seller',
                                                  danger: true,
                                                  method: 'PATCH',
                                                  path: sellerPath,
                                                  body: () => ({ isSuspended: true }),
                                                  done: 'Seller suspended.',
                                              },
                                    )
                                }
                            >
                                {user.isSuspended ? 'Restore Seller' : 'Suspend Seller'}
                            </Button>
                        )}
                        <Button
                            variant={user.isBanned ? 'primary' : 'danger'}
                            onClick={() =>
                                confirm(
                                    user.isBanned
                                        ? {
                                              title: 'Unban this account?',
                                              message: `${user.name} can sign in and use Bechedaw again.`,
                                              confirmLabel: 'Unban Account',
                                              method: 'PATCH',
                                              path: `${path}/ban`,
                                              body: () => ({ isBanned: false }),
                                              done: 'Account unbanned.',
                                          }
                                        : {
                                              title: 'Ban this account?',
                                              message: `${user.name} will not be able to use the account, and any listings are hidden.`,
                                              confirmLabel: 'Ban Account',
                                              danger: true,
                                              method: 'PATCH',
                                              path: `${path}/ban`,
                                              body: () => ({ isBanned: true }),
                                              done: 'Account banned.',
                                          },
                                )
                            }
                        >
                            {user.isBanned ? 'Unban Account' : 'Ban Account'}
                        </Button>
                    </>
                )
            }
        >
            <div className="grid items-start gap-lg xl:grid-cols-12">
                <Panel className="xl:col-span-4">
                    <div className="mb-4 flex flex-col items-center text-center">
                        <Avatar
                            name={user.name}
                            image={user.image}
                            className="size-20 text-headline-md-mobile"
                        />
                        <h2 className="mt-3 font-title text-title-lg">{user.name}</h2>
                        <div className="mt-2">
                            <StatusBadge status={accountStatus(user)} />
                        </div>
                    </div>
                    <Details
                        items={[
                            [
                                'Email',
                                <span key="email" className="break-all">
                                    {user.email}
                                </span>,
                            ],
                            ['Phone', user.phone || 'Not provided'],
                            ['Address', user.address || 'Not provided'],
                            ['Joined', shortDate(user.createdAt)],
                            ['Total spent', money(totalSpent)],
                            ...((isSeller
                                ? [
                                      ['Business', user.businessName || 'Not provided'],
                                      ['Seller status', <StatusBadge key="s" status={user.sellerStatus} />],
                                      [
                                          'Payout account',
                                          user.payoutMethod
                                              ? `${user.payoutMethod}: ${user.payoutAccount}`
                                              : 'Not provided',
                                      ],
                                      ['Total sales', `${money(totalSales)} (${count(salesCount)})`],
                                  ]
                                : []) as Array<[string, React.ReactNode]>),
                        ]}
                    />
                    {application && (
                        <ButtonLink
                            href={`/dashboard/admin/sellers/${application._id}`}
                            variant="secondary"
                            className="mt-3 w-full"
                        >
                            View Seller Application
                        </ButtonLink>
                    )}
                </Panel>
                <div className="grid gap-lg xl:col-span-8">
                    {isSeller && (
                        <>
                            <OrderTable title="Recent Sales" rows={sales} empty="No sales yet" />
                            <section>
                                <h2 className="mb-md font-title text-title-lg">Listings</h2>
                                <DataTable
                                    caption="Listings"
                                    rows={listings}
                                    loading={false}
                                    empty={{ icon: 'tag', title: 'No listings yet' }}
                                    columns={[
                                        {
                                            header: 'Item',
                                            primary: true,
                                            cell: (listing) => (
                                                <Link
                                                    href={`/dashboard/admin/listings/${listing._id}`}
                                                    className="font-semibold hover:text-primary hover:underline"
                                                >
                                                    {listing.title}
                                                </Link>
                                            ),
                                        },
                                        { header: 'Price', numeric: true, cell: (listing) => money(listing.price) },
                                        { header: 'Views', numeric: true, cell: (listing) => count(listing.views) },
                                        {
                                            header: 'Status',
                                            cell: (listing) => (
                                                <StatusBadge
                                                    status={
                                                        listing.status === 'approved'
                                                            ? 'active'
                                                            : listing.status
                                                    }
                                                />
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                        </>
                    )}
                    <OrderTable title="Recent Purchases" rows={purchases} empty="No purchases yet" />
                </div>
            </div>
            {dialog}
        </DashboardPage>
    );
}

function OrderTable({ title, rows, empty }: { title: string; rows: OrderRow[]; empty: string }) {
    return (
        <section>
            <h2 className="mb-md font-title text-title-lg">{title}</h2>
            <DataTable
                caption={title}
                rows={rows}
                loading={false}
                empty={{ icon: 'bag', title: empty }}
                columns={[
                    {
                        header: 'Order ID',
                        primary: true,
                        cell: (order) => (
                            <Link
                                href={`/dashboard/admin/orders/${order._id}`}
                                className="font-semibold text-primary hover:underline"
                            >
                                {orderNumber(order._id)}
                            </Link>
                        ),
                    },
                    { header: 'Product', cell: (order) => order.listingTitle },
                    { header: 'Amount', numeric: true, cell: (order) => money(order.amount) },
                    { header: 'Status', cell: (order) => <StatusBadge status={order.status} /> },
                    { header: 'Date', cell: (order) => shortDate(order.createdAt) },
                ]}
            />
        </section>
    );
}
