'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

type RecordRow = {
    [key: string]: unknown;
    _id?: string;
    id?: string;
    name?: string;
    title?: string;
    email?: string;
    role?: string;
    status?: string;
    isBanned?: boolean;
    isFeatured?: boolean;
    isActive?: boolean;
    price?: number;
    amount?: number;
};
const titles: Record<string, string> = {
    users: 'Users',
    sellers: 'Sellers',
    applications: 'Seller Applications',
    listings: 'Listings',
    categories: 'Categories',
    orders: 'Orders',
    transactions: 'Transactions',
    reviews: 'Reviews',
};
const columns: Record<string, string[]> = {
    users: ['name', 'email', 'role', 'isBanned', 'createdAt'],
    sellers: ['name', 'email', 'sellerStatus', 'createdAt'],
    applications: ['businessName', 'businessDescription', 'status', 'createdAt'],
    listings: ['title', 'price', 'status', 'isFeatured', 'createdAt'],
    categories: ['name', 'description', 'isActive', 'createdAt'],
    orders: ['_id', 'status', 'amount', 'paymentStatus', 'createdAt'],
    transactions: ['transactionId', 'status', 'amount', 'currency', 'createdAt'],
    reviews: ['reviewerName', 'rating', 'comment', 'createdAt'],
};
const statusOptions: Record<string, Array<[string, string]>> = {
    users: [['active', 'Active accounts'], ['banned', 'Banned accounts']],
    sellers: [['pending', 'Pending verification'], ['approved', 'Approved'], ['rejected', 'Rejected']],
    applications: [['pending', 'Pending review'], ['approved', 'Approved'], ['rejected', 'Rejected']],
    listings: [['pending', 'Pending review'], ['approved', 'Approved'], ['rejected', 'Rejected']],
    orders: [['pending', 'Pending'], ['confirmed', 'Confirmed'], ['shipped', 'Shipped'], ['delivered', 'Delivered'], ['cancelled', 'Cancelled']],
    transactions: [['pending', 'Pending'], ['paid', 'Paid'], ['failed', 'Failed'], ['refunded', 'Refunded']],
    categories: [['active', 'Active'], ['inactive', 'Inactive']],
};
function display(value: unknown) {
    if (value == null || value === '') return '—';
    if (typeof value === 'object') return '…';
    const text = String(value);
    return text.length > 72 ? `${text.slice(0, 69)}…` : text;
}
function resourceUrl(resource: string, search: string, status: string, role: string) {
    const params = new URLSearchParams();
    if (search.trim()) params.set('q', search.trim());
    if (status) params.set('status', status);
    if (role) params.set('role', role);
    return `/api/admin/${resource}?${params.toString()}`;
}

export function ResourcePage({ resource }: { resource: string }) {
    const [rows, setRows] = useState<RecordRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [working, setWorking] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterRole, setFilterRole] = useState('');
    const title = titles[resource] || 'Admin section';
    const fields = columns[resource] || [];
    async function reload() {
        const result = await apiRequest<{ data: RecordRow[] }>(resourceUrl(resource, search, filterStatus, filterRole));
        setRows(result.data || []);
    }
    useEffect(() => {
        let live = true;
        const timer = window.setTimeout(() => {
            setLoading(true);
            setError('');
            apiRequest<{ data: RecordRow[] }>(resourceUrl(resource, search, filterStatus, filterRole))
                .then((result) => {
                    if (live) setRows(result.data || []);
                })
                .catch((e: Error) => {
                    if (live) setError(e.message);
                })
                .finally(() => {
                    if (live) setLoading(false);
                });
        }, search.trim() ? 250 : 0);
        return () => {
            live = false;
            window.clearTimeout(timer);
        };
    }, [resource, search, filterStatus, filterRole]);
    async function action(path: string, method: string, body?: unknown) {
        setWorking(true);
        setError('');
        setMessage('');
        try {
            await apiRequest(path, { method, ...(body ? { body: JSON.stringify(body) } : {}) });
            await reload();
            setMessage('The change was saved.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not save this change.');
        } finally {
            setWorking(false);
        }
    }
    async function createCategory(event: React.FormEvent) {
        event.preventDefault();
        await action('/api/admin/categories', 'POST', { name, description });
        setName('');
        setDescription('');
    }
    return (
        <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                <p className="text-xs text-secondary-text">Platform operations</p>
                <h1 className="font-headline text-headline-md">{title}</h1>
                <p className="mt-1 font-body text-body-md text-body-muted">
                    Manage marketplace {title.toLowerCase()} and review status.
                </p>
                </div>
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <label className="w-full sm:w-72">
                        <span className="sr-only">Search {title.toLowerCase()}</span>
                        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}…`} className="h-11 w-full rounded-full border border-border-subtle bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" />
                    </label>
                    {statusOptions[resource] && <label>
                        <span className="sr-only">Filter {title.toLowerCase()} by status</span>
                        <select value={filterStatus} onChange={(event) => setFilterStatus(event.target.value)} className="h-11 w-full rounded-full border border-border-subtle bg-white px-4 text-sm outline-none transition focus:border-primary sm:w-52">
                            <option value="">All statuses</option>
                            {statusOptions[resource].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                    </label>}
                    {resource === 'users' && <label>
                        <span className="sr-only">Filter users by role</span>
                        <select value={filterRole} onChange={(event) => setFilterRole(event.target.value)} className="h-11 w-full rounded-full border border-border-subtle bg-white px-4 text-sm outline-none transition focus:border-primary sm:w-40">
                            <option value="">All roles</option><option value="buyer">Buyers</option><option value="seller">Sellers</option><option value="admin">Admins</option>
                        </select>
                    </label>}
                </div>
            </div>
            {error && (
                <p role="alert" className="mb-4 rounded-xl bg-soft-coral p-4 text-sm">
                    {error}
                </p>
            )}
            {message && (
                <p
                    role="status"
                    className="mb-4 rounded-xl bg-soft-mint p-3 text-sm text-primary-hover"
                >
                    {message}
                </p>
            )}
            {resource === 'categories' && (
                <form
                    onSubmit={createCategory}
                    className="mb-4 grid gap-3 rounded-2xl border border-border-subtle bg-white p-4 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end sm:p-5"
                >
                    <label className="min-w-48 flex-1 text-xs">
                        New category
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            minLength={2}
                            className="mt-1 h-11 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-primary"
                        />
                    </label>
                    <label className="min-w-48 flex-1 text-xs">
                        Description
                        <input
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="mt-1 h-11 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-primary"
                        />
                    </label>
                    <button
                        disabled={working}
                        className="h-11 cursor-pointer rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
                    >
                        Add Category
                    </button>
                </form>
            )}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-border-subtle bg-white">
                <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
                    <h2 className="font-title text-title-md">All {title.toLowerCase()}</h2>
                    <span className="rounded-full bg-light-green-surface px-3 py-1 text-xs text-primary-hover">
                        {loading ? 'Loading…' : `${rows.length} records`}
                    </span>
                </div>
                {fields.length > 0 && (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left">
                            <thead className="bg-main-background">
                                <tr>
                                    {[...fields, 'Actions'].map((field) => (
                                        <th
                                            key={field}
                                            className="px-4 py-3 text-xs font-semibold capitalize text-secondary-text"
                                        >
                                            {field.replace(/([A-Z])/g, ' $1')}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-subtle">
                                {rows.map((row, index) => (
                                    <tr
                                        key={String(row._id || row.id || index)}
                                        className="transition-colors hover:bg-main-background/70"
                                    >
                                        {fields.map((field) => (
                                            <td
                                                key={field}
                                                className="max-w-[280px] truncate px-4 py-3 text-xs"
                                                title={String(row[field] ?? '')}
                                            >
                                                {display(
                                                    row[field] ??
                                                        (field === 'title' ? row.name : undefined),
                                                )}
                                            </td>
                                        ))}
                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap gap-2">
                                                {['users', 'orders', 'listings'].includes(
                                                    resource,
                                                ) &&
                                                    row._id && (
                                                        <Link
                                                            href={`/dashboard/admin/${resource}/${row._id}`}
                                                            className="rounded-full border border-border-subtle px-3 py-1.5 text-xs hover:border-primary hover:bg-soft-mint"
                                                        >
                                                            Details
                                                        </Link>
                                                    )}
                                                {resource === 'users' && row.role !== 'admin' && (
                                                    <button
                                                        disabled={working}
                                                        onClick={() =>
                                                            void action(
                                                                `/api/admin/users/${row._id}/ban`,
                                                                'PATCH',
                                                                { isBanned: !row.isBanned },
                                                            )
                                                        }
                                                        className="rounded-full border px-3 py-1.5 text-xs"
                                                    >
                                                        {row.isBanned ? 'Unban' : 'Ban'}
                                                    </button>
                                                )}
                                                {resource === 'applications' &&
                                                    typeof row.nidOrDocument === 'string' && (
                                                        <a
                                                            href={row.nidOrDocument}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="rounded-full border px-3 py-1.5 text-xs"
                                                        >
                                                            View NID
                                                        </a>
                                                    )}
                                                {resource === 'applications' &&
                                                    row.status === 'pending' && (
                                                        <>
                                                            <button
                                                                disabled={working}
                                                                onClick={() =>
                                                                    void action(
                                                                        `/api/admin/applications/${row._id}/review`,
                                                                        'PATCH',
                                                                        { status: 'approved' },
                                                                    )
                                                                }
                                                                className="rounded-full bg-primary px-3 py-1.5 text-xs text-white"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                disabled={working}
                                                                onClick={() =>
                                                                    void action(
                                                                        `/api/admin/applications/${row._id}/review`,
                                                                        'PATCH',
                                                                        { status: 'rejected' },
                                                                    )
                                                                }
                                                                className="rounded-full border px-3 py-1.5 text-xs"
                                                            >
                                                                Reject
                                                            </button>
                                                        </>
                                                    )}
                                                {resource === 'listings' && (
                                                    <>
                                                        <button
                                                            disabled={working}
                                                            onClick={() =>
                                                                void action(
                                                                    `/api/admin/listings/${row._id}/moderate`,
                                                                    'PATCH',
                                                                    { status: 'approved' },
                                                                )
                                                            }
                                                            className="rounded-full bg-primary px-3 py-1.5 text-xs text-white"
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            disabled={working}
                                                            onClick={() =>
                                                                void action(
                                                                    `/api/admin/listings/${row._id}/moderate`,
                                                                    'PATCH',
                                                                    { status: 'rejected' },
                                                                )
                                                            }
                                                            className="rounded-full border px-3 py-1.5 text-xs"
                                                        >
                                                            Reject
                                                        </button>
                                                        <button
                                                            disabled={working}
                                                            onClick={() =>
                                                                void action(
                                                                    `/api/admin/listings/${row._id}/moderate`,
                                                                    'PATCH',
                                                                    {
                                                                        status: row.status,
                                                                        isFeatured: !row.isFeatured,
                                                                    },
                                                                )
                                                            }
                                                            className="rounded-full border px-3 py-1.5 text-xs"
                                                        >
                                                            {row.isFeatured
                                                                ? 'Unfeature'
                                                                : 'Feature'}
                                                        </button>
                                                    </>
                                                )}
                                                {resource === 'categories' && (
                                                    <button
                                                        disabled={working}
                                                        onClick={() =>
                                                            void action(
                                                                `/api/admin/categories/${row._id}`,
                                                                'PUT',
                                                                {
                                                                    name: row.name,
                                                                    description: row.description,
                                                                    isActive: !row.isActive,
                                                                },
                                                            )
                                                        }
                                                        className="rounded-full border px-3 py-1.5 text-xs"
                                                    >
                                                        {row.isActive ? 'Deactivate' : 'Activate'}
                                                    </button>
                                                )}
                                                {resource === 'reviews' && (
                                                    <button
                                                        disabled={working}
                                                        onClick={() =>
                                                            void action(
                                                                `/api/admin/reviews/${row._id}`,
                                                                'DELETE',
                                                            )
                                                        }
                                                        className="rounded-full border px-3 py-1.5 text-xs"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {!loading && !error && rows.length === 0 && (
                    <p className="px-5 py-12 text-center text-sm text-secondary-text">
                        {search || filterStatus || filterRole ? 'No records match these search filters.' : `No ${title.toLowerCase()} in the database yet.`}
                    </p>
                )}
            </section>
        </div>
    );
}
