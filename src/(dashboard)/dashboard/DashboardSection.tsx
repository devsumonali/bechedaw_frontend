'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { apiRequest } from '@/services/api';
import { Icon } from '@/components/shared/icon';
import { DashboardFrame } from './DashboardFrame';
import { useMemberSession } from '@/hooks/use-member-session';

type Row = {
    [key: string]: unknown;
    _id: string;
    title?: string;
    listingTitle?: string;
    status?: string;
    paymentStatus?: string;
    location?: string;
    price?: number;
    amount?: number;
    createdAt?: string;
    businessName?: string;
    businessDescription?: string;
    payoutMethod?: string;
    name?: string;
    phone?: string;
    address?: string;
    email?: string;
};
type Category = { _id: string; name: string };
const cash = (value: number) => `৳ ${Number(value || 0).toLocaleString('en-BD')}`;

export function DashboardSection({ role }: { role: 'buyer' | 'seller' }) {
    const session = useMemberSession(role);
    const path = usePathname();
    const router = useRouter();
    const section = path.split('/')[3] || '';
    const [rows, setRows] = useState<Row[]>([]);
    const [profile, setProfile] = useState<Partial<Row>>({});
    const [categories, setCategories] = useState<Category[]>([]);
    const [application, setApplication] = useState<Row | null>(null);
    const [editing, setEditing] = useState<Row | null>(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);
    const titleMap: Record<string, string> = {
        orders: 'My Orders',
        wishlist: 'Wishlist',
        reviews: 'My Reviews',
        'become-seller': 'Seller Application',
        profile: 'Profile Settings',
        listings: 'My Listings',
        'create-listing': 'Create Listing',
        sales: 'My Sales',
        purchases: 'My Purchases',
    };
    useEffect(() => {
        if (!session.ready) return;
        const load = async () => {
            try {
                if (section === 'profile') {
                    const r = await apiRequest<{ data: Row }>('/api/dashboard/profile');
                    setProfile(r.data);
                } else if (section === 'wishlist') {
                    const r = await apiRequest<{ data: Row[] }>('/api/dashboard/wishlist');
                    setRows(r.data || []);
                } else if (section === 'orders' || section === 'purchases' || section === 'sales') {
                    const mode = section === 'sales' ? 'sales' : 'purchases';
                    const r = await apiRequest<{ data: Row[] }>(
                        `/api/dashboard/orders?mode=${mode}`,
                    );
                    setRows(r.data || []);
                } else if (section === 'reviews') {
                    const r = await apiRequest<{ data: Row[] }>('/api/dashboard/reviews');
                    setRows(r.data || []);
                } else if (section === 'listings') {
                    const r = await apiRequest<{ data: Row[] }>('/api/dashboard/seller/listings');
                    setRows(r.data || []);
                } else if (section === 'create-listing') {
                    const r = await apiRequest<{ data: Category[] }>('/api/categories');
                    setCategories(r.data || []);
                } else if (section === 'become-seller') {
                    const r = await apiRequest<{ data: Row | null }>('/api/seller-applications/me');
                    setApplication(r.data);
                }
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Unable to load this section.');
            }
        };
        void load();
    }, [section, session.ready]);
    if (!session.ready)
        return (
            <div className="grid min-h-screen place-items-center">
                <div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
            </div>
        );
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formElement = event.currentTarget;
        setBusy(true);
        setError('');
        setMessage('');
        const form = new FormData(formElement);
        const fields = Object.fromEntries(form.entries());
        try {
            if (section === 'profile') {
                await apiRequest('/api/dashboard/profile', {
                    method: 'PATCH',
                    body: JSON.stringify(fields),
                });
                setMessage('Profile updated.');
            } else if (section === 'become-seller') {
                const file = form.get('nid') as File;
                if (!file?.size) throw new Error('Choose your NID image or PDF.');
                const nidOrDocument = await fileData(file);
                await apiRequest('/api/seller-applications', {
                    method: 'POST',
                    body: JSON.stringify({
                        businessName: fields.businessName,
                        businessDescription: fields.businessDescription,
                        payoutMethod: fields.payoutMethod,
                        nidOrDocument,
                    }),
                });
                setMessage('Application submitted. Admin review is pending.');
                const r = await apiRequest<{ data: Row }>('/api/seller-applications/me');
                setApplication(r.data);
            } else if (section === 'create-listing') {
                const fileList = form.getAll('images') as File[];
                const images = await Promise.all(
                    fileList.filter((file) => file.size).map(fileData),
                );
                await apiRequest('/api/dashboard/seller/listings', {
                    method: 'POST',
                    body: JSON.stringify({
                        title: fields.title,
                        description: fields.description,
                        categoryId: fields.categoryId,
                        location: fields.location,
                        price: Number(fields.price),
                        condition: fields.condition,
                        images,
                    }),
                });
                setMessage('Listing submitted for admin review.');
                formElement.reset();
            } else if (section === 'listings' && editing) {
                await apiRequest(`/api/dashboard/seller/listings/${editing._id}`, {
                    method: 'PATCH',
                    body: JSON.stringify({
                        title: fields.title,
                        description: fields.description,
                        location: fields.location,
                        price: Number(fields.price),
                        condition: fields.condition,
                    }),
                });
                setEditing(null);
                setMessage('Listing updated and sent for review.');
                const r = await apiRequest<{ data: Row[] }>('/api/dashboard/seller/listings');
                setRows(r.data || []);
            }
            router.refresh();
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Unable to save these changes.');
        } finally {
            setBusy(false);
        }
    }
    async function action(url: string, method: string, body?: unknown) {
        setBusy(true);
        setError('');
        try {
            await apiRequest(url, { method, ...(body ? { body: JSON.stringify(body) } : {}) });
            setMessage('Updated successfully.');
            const refreshPath =
                section === 'wishlist'
                    ? '/api/dashboard/wishlist'
                    : section === 'listings'
                      ? '/api/dashboard/seller/listings'
                      : `/api/dashboard/orders?mode=${section === 'sales' ? 'sales' : 'purchases'}`;
            const r = await apiRequest<{ data: Row[] }>(refreshPath);
            setRows(r.data || []);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Unable to complete this action.');
        } finally {
            setBusy(false);
        }
    }
    const heading = titleMap[section] || 'Dashboard';
    return (
        <DashboardFrame role={role} name={session.name} logout={session.logout}>
            <div className="mb-5 flex items-end justify-between gap-3">
                <div>
                    <p className="text-xs text-secondary-text">
                        {role === 'seller' ? 'Seller workspace' : 'Buyer account'}
                    </p>
                    <h1 className="text-2xl font-bold">{heading}</h1>
                </div>
                {section === 'listings' && (
                    <Link
                        href="/dashboard/seller/create-listing"
                        className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white"
                    >
                        ＋ New Listing
                    </Link>
                )}
            </div>
            {error && (
                <p role="alert" className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-soft-coral p-3 text-sm">
                    <span>{error}</span>
                    {/sign in|session/i.test(error) && (
                        <Link href="/login" className="font-semibold text-primary underline underline-offset-2">
                            Sign in again
                        </Link>
                    )}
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
            {(section === 'profile' ||
                section === 'create-listing' ||
                (section === 'become-seller' && !application)) && (
                <form
                    onSubmit={submit}
                    className="grid w-full max-w-[52rem] grid-cols-1 gap-4 rounded-2xl border border-border-subtle bg-white p-5 sm:grid-cols-2 sm:p-7"
                >
                    {section === 'profile' && (
                        <>
                            <Field
                                label="Full name"
                                name="name"
                                defaultValue={profile.name || session.name}
                                required
                            />
                            <Field
                                label="Phone number"
                                name="phone"
                                defaultValue={profile.phone || ''}
                            />
                            <Field
                                label="Address"
                                name="address"
                                defaultValue={profile.address || ''}
                            />
                            {role === 'seller' && (
                                <>
                                    <Field
                                        label="Store name"
                                        name="businessName"
                                        defaultValue={profile.businessName || ''}
                                    />
                                    <label className="block text-sm sm:col-span-2">
                                        Store description
                                        <textarea
                                            name="businessDescription"
                                            defaultValue={String(profile.businessDescription || '')}
                                            rows={4}
                                            className="mt-1 w-full rounded-xl border border-border-subtle p-3"
                                        />
                                    </label>
                                </>
                            )}
                        </>
                    )}
                    {section === 'become-seller' && (
                        <>
                            <Field label="Store name" name="businessName" required />
                            <label className="block text-sm sm:col-span-2">
                                Store description
                                <textarea
                                    name="businessDescription"
                                    required
                                    minLength={30}
                                    rows={4}
                                    className="mt-1 w-full rounded-xl border border-border-subtle p-3"
                                />
                            </label>
                            <label className="block text-sm sm:col-span-2">
                                NID document (PDF or image)
                                <input
                                    name="nid"
                                    type="file"
                                    accept="application/pdf,image/png,image/jpeg,image/webp"
                                    required
                                    className="mt-1 block w-full rounded-xl border border-border-subtle p-3"
                                />
                            </label>
                            <p className="text-xs text-secondary-text sm:col-span-2">
                                Seller accounts need admin identity verification before listing
                                products.
                            </p>
                        </>
                    )}
                    {section === 'create-listing' && (
                        <>
                            <div className="sm:col-span-2"><Field label="Listing title" name="title" required minLength={5} /></div>
                            <label className="block text-sm sm:col-span-2">
                                Description
                                <textarea
                                    name="description"
                                    required
                                    minLength={20}
                                    rows={5}
                                    className="mt-1 w-full rounded-xl border border-border-subtle p-3"
                                />
                            </label>
                            <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                                <label className="block text-sm">
                                    Category
                                    <select
                                        name="categoryId"
                                        required
                                        className="mt-1 h-11 w-full rounded-xl border border-border-subtle px-3"
                                    >
                                        {categories.map((x) => (
                                            <option key={x._id} value={x._id}>
                                                {x.name}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <Field
                                    label="Price (BDT)"
                                    name="price"
                                    type="number"
                                    min="1"
                                    required
                                />
                                <Field label="Location" name="location" required />
                                <label className="block text-sm">
                                    Condition
                                    <select
                                        name="condition"
                                        className="mt-1 h-11 w-full rounded-xl border border-border-subtle px-3"
                                    >
                                        <option value="like-new">Like new</option>
                                        <option value="new">New</option>
                                        <option value="used">Used</option>
                                        <option value="refurbished">Refurbished</option>
                                    </select>
                                </label>
                            </div>
                            <label className="block text-sm sm:col-span-2">
                                Product images (up to 8)
                                <input
                                    name="images"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    multiple
                                    required
                                    className="mt-1 block w-full rounded-xl border border-border-subtle p-3"
                                />
                            </label>
                        </>
                    )}
                    {
                        <button
                            disabled={busy}
                            className="w-fit rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
                        >
                            {busy
                                ? 'Saving…'
                                : section === 'profile'
                                  ? 'Save Profile'
                                  : section === 'create-listing'
                                    ? 'Submit Listing'
                                    : 'Submit Application'}
                        </button>
                    }
                </form>
            )}
            {section === 'listings' && editing && (
                <form
                    onSubmit={submit}
                    className="mb-4 grid gap-3 rounded-2xl border border-border-subtle bg-white p-5 sm:grid-cols-2"
                >
                    <h2 className="text-lg font-semibold sm:col-span-2">Edit listing</h2>
                    <Field
                        label="Title"
                        name="title"
                        defaultValue={editing.title || ''}
                        minLength={5}
                        required
                    />
                    <Field
                        label="Price (BDT)"
                        name="price"
                        type="number"
                        defaultValue={String(editing.price || 0)}
                        min="1"
                        required
                    />
                    <Field
                        label="Location"
                        name="location"
                        defaultValue={editing.location || ''}
                        required
                    />
                    <label className="block text-sm">
                        Condition
                        <select
                            name="condition"
                            defaultValue={String(editing.condition || 'used')}
                            className="mt-1 h-11 w-full rounded-xl border border-border-subtle px-3"
                        >
                            {['new', 'like-new', 'used', 'refurbished'].map((x) => (
                                <option key={x} value={x}>
                                    {x}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="block text-sm sm:col-span-2">
                        Description
                        <textarea
                            name="description"
                            defaultValue={String(editing.description || '')}
                            minLength={20}
                            required
                            rows={4}
                            className="mt-1 w-full rounded-xl border border-border-subtle p-3"
                        />
                    </label>
                    <div className="flex gap-2 sm:col-span-2">
                        <button
                            disabled={busy}
                            className="rounded-full bg-primary px-5 py-2.5 text-sm text-white"
                        >
                            Save changes
                        </button>
                        <button
                            type="button"
                            onClick={() => setEditing(null)}
                            className="rounded-full border px-5 py-2.5 text-sm"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
            {section === 'become-seller' && application && (
                <div className="w-full max-w-4xl rounded-2xl border border-border-subtle bg-white p-5 sm:p-7">
                    <div className="rounded-2xl bg-linear-to-r from-soft-mint to-soft-peach p-5">
                        <span className="rounded-full bg-white px-3 py-1 text-xs">
                            ◷{' '}
                            {application.status === 'pending'
                                ? 'Under Review by Trust & Safety'
                                : `Application ${application.status}`}
                        </span>
                        <h2 className="mt-3 text-xl font-bold">
                            Application #{String(application._id).slice(0, 12)}
                        </h2>
                        <p className="mt-1 text-sm text-secondary-text">
                            Submitted{' '}
                            {new Date(application.createdAt || '2020-01-01').toLocaleDateString()} ·
                            seller verification in progress.
                        </p>
                    </div>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <section className="rounded-xl border p-4">
                            <h3 className="font-semibold">Verification Steps</h3>
                            {[
                                'Application submitted',
                                'Phone and email verified',
                                'NID document verification',
                            ].map((x, i) => (
                                <div
                                    key={x}
                                    className="mt-3 rounded-xl bg-surface-container-low p-3 text-sm"
                                >
                                    <b className="text-primary">
                                        <Icon name={i < 2 ? 'check' : 'clock'} className="mr-1 inline size-3.5 align-[-2px]" />{x}
                                    </b>
                                    <p className="mt-1 text-xs text-secondary-text">
                                        {i === 2
                                            ? 'An admin is reviewing the submitted identity document.'
                                            : 'Completed successfully.'}
                                    </p>
                                </div>
                            ))}
                        </section>
                        <section className="rounded-xl border p-4">
                            <h3 className="font-semibold">Submitted Details</h3>
                            <p className="mt-4 border-b py-2 text-sm">
                                Store name <b className="float-right">{application.businessName}</b>
                            </p>
                            <p className="border-b py-2 text-sm">
                                Status{' '}
                                <b className="float-right capitalize">{application.status}</b>
                            </p>
                            <p className="border-b py-2 text-sm">
                                Payout method{' '}
                                <b className="float-right">{application.payoutMethod || '—'}</b>
                            </p>
                            <p className="mt-3 text-sm text-secondary-text">
                                {application.businessDescription}
                            </p>
                            {application.status === 'approved' && (
                                <Link
                                    href="/dashboard/seller"
                                    className="mt-5 inline-block rounded-full bg-primary px-4 py-2 text-sm text-white"
                                >
                                    Open Seller Dashboard <Icon name="arrow" className="ml-1 inline size-4 align-[-3px]" />
                                </Link>
                            )}
                        </section>
                    </div>
                </div>
            )}
            {section === 'profile' && (
                <p className="mt-3 text-xs text-secondary-text">Email: {profile.email || ''}</p>
            )}
            {['orders', 'sales', 'purchases', 'wishlist', 'listings', 'reviews'].includes(
                section,
            ) && (
                <div className="min-w-0 overflow-hidden rounded-2xl border border-border-subtle bg-white">
                    {rows.length ? (
                        <div className="divide-y divide-border-subtle">
                            {rows.map((row) => (
                                <article
                                    key={String(row._id)}
                                    className="flex min-w-0 flex-wrap items-center justify-between gap-3 p-4 transition-colors hover:bg-main-background/60 sm:p-5"
                                >
                                    <div className="min-w-0 flex-1">
                                        <p className="font-semibold">
                                            {section === 'orders' ? (
                                                <Link
                                                    href={`/dashboard/buyer/orders/${row._id}`}
                                                    className="hover:text-primary hover:underline"
                                                >
                                                    {row.listingTitle ||
                                                        `Order #${String(row._id).slice(0, 10)}`}
                                                </Link>
                                            ) : (
                                                row.title ||
                                                row.listingTitle ||
                                                (section === 'wishlist' || section === 'listings'
                                                    ? 'Marketplace listing'
                                                    : `Order #${String(row._id).slice(0, 10)}`)
                                            )}
                                        </p>
                                        <p className="mt-1 text-xs capitalize text-secondary-text">
                                            {section === 'reviews'
                                                ? 'Your review'
                                                : section === 'wishlist' || section === 'listings'
                                                  ? `${row.status || 'Saved'} · ${row.location || ''}`
                                                  : `${row.status || 'pending'} · ${row.paymentStatus || ''}`}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                                        <span className="font-semibold text-primary">
                                            {section === 'reviews'
                                                ? <span className="inline-flex items-center gap-1">{Number(row.rating || 0).toFixed(1)} <Icon name="star-filled" className="size-3.5" /></span>
                                                : cash(row.price ?? row.amount ?? 0)}
                                        </span>
                                        {section === 'wishlist' && (
                                            <button
                                                disabled={busy}
                                                onClick={() =>
                                                    void action(
                                                        `/api/dashboard/wishlist/${row._id}`,
                                                        'DELETE',
                                                    )
                                                }
                                                className="rounded-full border px-3 py-2 text-xs"
                                            >
                                                Remove
                                            </button>
                                        )}
                                        {section === 'listings' && (
                                            <>
                                                <button
                                                    disabled={busy}
                                                    onClick={() => setEditing(row)}
                                                    className="rounded-full border px-3 py-2 text-xs"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    disabled={busy}
                                                    onClick={() =>
                                                        void action(
                                                            `/api/dashboard/seller/listings/${row._id}`,
                                                            'DELETE',
                                                        )
                                                    }
                                                    className="rounded-full border px-3 py-2 text-xs"
                                                >
                                                    Remove
                                                </button>
                                            </>
                                        )}
                                        {section === 'sales' &&
                                            ['pending', 'confirmed'].includes(row.status || '') &&
                                            row.paymentStatus === 'paid' && (
                                                <button
                                                    disabled={busy}
                                                    onClick={() =>
                                                        void action(
                                                            `/api/dashboard/orders/${row._id}/ship`,
                                                            'PATCH',
                                                            { status: 'shipped' },
                                                        )
                                                    }
                                                    className="rounded-full bg-primary px-3 py-2 text-xs text-white"
                                                >
                                                    Mark Shipped
                                                </button>
                                            )}
                                        {section === 'orders' && row.status === 'shipped' && (
                                            <button
                                                disabled={busy}
                                                onClick={() =>
                                                    void action(
                                                        `/api/dashboard/orders/${row._id}/deliver`,
                                                        'PATCH',
                                                        { status: 'delivered' },
                                                    )
                                                }
                                                className="rounded-full bg-primary px-3 py-2 text-xs text-white"
                                            >
                                                Confirm Delivery
                                            </button>
                                        )}
                                        {section === 'orders' &&
                                            row.status === 'delivered' &&
                                            row.paymentStatus === 'paid' &&
                                            !row.reviewSubmitted && (
                                                <ReviewForm
                                                    onSubmit={async (rating, comment) => {
                                                        await apiRequest(
                                                            `/api/dashboard/orders/${row._id}/reviews`,
                                                            {
                                                                method: 'POST',
                                                                body: JSON.stringify({
                                                                    rating,
                                                                    comment,
                                                                }),
                                                            },
                                                        );
                                                        setRows((old) =>
                                                            old.map((x) =>
                                                                x._id === row._id
                                                                    ? {
                                                                          ...x,
                                                                          reviewSubmitted: true,
                                                                      }
                                                                    : x,
                                                            ),
                                                        );
                                                        setMessage(
                                                            'Review submitted successfully.',
                                                        );
                                                    }}
                                                />
                                            )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="p-10 text-center text-sm text-secondary-text">
                            Nothing here yet.{' '}
                            <Link href="/explore" className="text-primary underline">
                                Browse the marketplace
                            </Link>
                        </p>
                    )}
                </div>
            )}
            {!titleMap[section] && (
                <p className="rounded-2xl border bg-white p-8 text-sm text-secondary-text">
                    Choose a dashboard section from the sidebar.
                </p>
            )}
        </DashboardFrame>
    );
}

function Field({
    label,
    name,
    defaultValue = '',
    type = 'text',
    ...props
}: { label: string; name: string; defaultValue?: string; type?: string } & Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'name' | 'defaultValue' | 'type'
>) {
    return (
        <label className="block text-sm">
            {label}
            <input
                name={name}
                type={type}
                defaultValue={defaultValue}
                {...props}
            className="mt-1 h-11 w-full min-w-0 rounded-xl border border-border-subtle px-3 outline-primary"
            />
        </label>
    );
}
function ReviewForm({
    onSubmit,
}: {
    onSubmit: (rating: number, comment: string) => Promise<void>;
}) {
    const [open, setOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    return open ? (
        <form
            className="flex items-center gap-2"
            onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                const form = new FormData(e.currentTarget);
                try {
                    await onSubmit(Number(form.get('rating')), String(form.get('comment')));
                } finally {
                    setBusy(false);
                }
            }}
        >
            <select name="rating" className="rounded-lg border p-2 text-xs">
                {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                        {n} stars
                    </option>
                ))}
            </select>
            <input
                name="comment"
                minLength={8}
                required
                placeholder="Share your experience"
                className="w-36 rounded-lg border p-2 text-xs"
            />
            <button disabled={busy} className="text-xs text-primary">
                Send
            </button>
        </form>
    ) : (
        <button onClick={() => setOpen(true)} className="rounded-full border px-3 py-2 text-xs">
            Review order
        </button>
    );
}
async function fileData(file: File) {
    if (file.size > 1_400_000)
        throw new Error(`${file.name} is too large. Choose a file under 1.4 MB.`);
    return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
            typeof reader.result === 'string'
                ? resolve(reader.result)
                : reject(new Error('Unable to read upload.'));
        reader.onerror = () => reject(new Error('Unable to read upload.'));
        reader.readAsDataURL(file);
    });
}
