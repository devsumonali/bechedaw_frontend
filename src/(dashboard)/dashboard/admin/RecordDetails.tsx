'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';
import { Icon } from '@/components/shared/icon';

type RecordRow = { [key: string]: unknown; _id?: string };
const detailFields: Record<string, string[]> = {
    users: ['name', 'email', 'phone', 'role', 'sellerStatus', 'isBanned', 'createdAt'],
    orders: ['listingTitle', 'buyerName', 'sellerName', 'amount', 'status', 'paymentStatus', 'shippingAddress', 'createdAt'],
    listings: ['title', 'description', 'price', 'condition', 'location', 'status', 'isFeatured', 'createdAt'],
};
const labels: Record<string, string> = { users: 'User', orders: 'Order', listings: 'Listing' };

function pretty(value: unknown) {
    if (value == null || value === '') return 'Not provided';
    if (value instanceof Date || typeof value === 'string') {
        const date = new Date(value);
        if (!Number.isNaN(date.valueOf()) && typeof value === 'string' && value.includes('T')) return date.toLocaleString();
    }
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'object') return '—';
    return String(value);
}

export function AdminRecordDetails({ resource, id }: { resource: string; id: string }) {
    const [record, setRecord] = useState<RecordRow | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        let active = true;
        apiRequest<{ data: RecordRow[] }>(`/api/admin/${resource}`)
            .then((result) => {
                if (active) setRecord((result.data || []).find((item) => item._id === id) || null);
            })
            .catch((e: Error) => { if (active) setError(e.message); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [id, resource]);
    const fields = detailFields[resource] || [];
    const heading = typeof record?.name === 'string' ? record.name : typeof record?.title === 'string' ? record.title : record ? `${labels[resource]} #${id.slice(0, 10)}` : `${labels[resource] || 'Record'} details`;
    return (
        <main className="mx-auto max-w-5xl">
            <Link href={`/dashboard/admin/${resource}`} className="inline-flex items-center text-sm font-semibold text-primary hover:underline"><Icon name="back" className="mr-1 size-4" />Back to records</Link>
            <div className="mt-4 rounded-card border border-border-subtle bg-white p-5 sm:p-7">
                <div className="border-b border-border-subtle pb-5">
                    <p className="font-label text-label-sm uppercase tracking-wider text-secondary-text">Admin Console · {labels[resource] || 'Record'} details</p>
                    <h1 className="mt-2 font-headline text-headline-md-mobile sm:text-headline-md">{heading}</h1>
                    {record && <p className="mt-1 break-all text-xs text-secondary-text">Record ID: {id}</p>}
                </div>
                {loading ? <div className="mt-6 grid gap-3 sm:grid-cols-2">{Array.from({ length: 6 }, (_, index) => <div key={index} className="h-16 animate-pulse rounded-xl bg-light-green-surface" />)}</div> : error ? <p role="alert" className="mt-5 rounded-xl bg-soft-peach p-4 text-sm">{error}</p> : !record ? <p className="mt-5 rounded-xl bg-main-background p-5 text-sm text-secondary-text">This record is no longer available.</p> : <dl className="mt-5 grid gap-3 sm:grid-cols-2">{fields.map((field) => <div key={field} className="rounded-xl border border-border-subtle bg-main-background p-4"><dt className="text-xs capitalize text-secondary-text">{field.replace(/([A-Z])/g, ' $1')}</dt><dd className="mt-1 break-words text-sm font-semibold">{pretty(record[field])}</dd></div>)}</dl>}
            </div>
        </main>
    );
}
