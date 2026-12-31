'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { BlockSkeleton, ErrorState } from '@/components/ui/feedback';
import { Icon } from '@/components/shared/icon';
import { PasswordField } from '@/components/shared/PasswordField';
import { Avatar } from '@/components/ui/media';
import { Panel } from '@/components/ui/panel';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { passwordProblem, updatePassword } from '@/services/authService';
import { compressImage } from '@/lib/images';
import { useSession } from '@/providers/session';
import { apiSend } from '@/services/api';
import { DashboardPage } from './Shell';

type Profile = {
    name: string;
    email: string;
    image: string | null;
    phone: string;
    address: string;
    role: string;
    businessName: string;
    businessDescription: string;
    sellerStatus?: string;
    payoutMethod: string;
    payoutAccount: string;
    createdAt?: string;
};

export function ProfilePage() {
    const { data, error, reload } = useApi<{ data: Profile }>('/api/profile');
    return (
        <DashboardPage
            title={data?.data.role === 'seller' ? 'Seller Profile Settings' : 'Profile Settings'}
            badge={
                data?.data.sellerStatus === 'approved' && (
                    <>
                        <Icon name="shield" className="size-3.5" />
                        Verified Store
                    </>
                )
            }
        >
            {error ? (
                <ErrorState message={error} onRetry={reload} />
            ) : data ? (
                <ProfileForm profile={data.data} />
            ) : (
                <BlockSkeleton />
            )}
        </DashboardPage>
    );
}

function ProfileForm({ profile }: { profile: Profile }) {
    const { refresh } = useSession();
    const { busy, run } = useAction();
    const [image, setImage] = useState(profile.image);
    const [name, setName] = useState(profile.name);
    const isSeller = profile.role === 'seller';
    const [payoutMethod, setPayoutMethod] = useState(profile.payoutMethod);
    const label = 'font-label text-label-lg';
    const field = 'field mt-1.5 bg-main-background! font-normal';
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const fields = Object.fromEntries(new FormData(event.currentTarget));
        await run(async () => {
            await apiSend('PUT', '/api/profile', {
                ...fields,
                // Send the picture only when it changed.
                ...(image === profile.image ? {} : { image: image ?? '' }),
            });
            await refresh();
        }, 'Profile saved.');
    }
    const contact = (
        <>
            <label className={label}>
                {isSeller ? 'Business Phone' : 'Phone Number'}
                <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    defaultValue={profile.phone}
                    placeholder="01XXXXXXXXX"
                    className={field}
                />
            </label>
            <label className={`${label} order-last sm:col-span-2`}>
                {isSeller ? 'Pickup Address' : 'Default Delivery Address'}
                <input
                    name="address"
                    autoComplete="street-address"
                    maxLength={250}
                    defaultValue={profile.address}
                    placeholder="House, road, area, city"
                    className={field}
                />
            </label>
        </>
    );
    const personal = (
        <Panel title={isSeller ? 'Personal Details' : undefined}>
                <div className="flex flex-wrap items-center gap-md border-b border-border-subtle pb-lg">
                    <Avatar name={name} image={image} className="size-20 text-headline-md-mobile" />
                    <div className="min-w-0">
                        <p className="truncate font-title text-title-lg">{name}</p>
                        {profile.createdAt && (
                            <p className="text-label-lg font-normal text-body-muted">
                                Member since{' '}
                                {new Date(profile.createdAt).toLocaleDateString('en-GB', {
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </p>
                        )}
                        <div className="mt-2 flex flex-wrap gap-2">
                            <label className="inline-flex h-9 cursor-pointer items-center rounded-btn border border-transparent bg-soft-mint px-4 font-label text-label-md font-semibold transition-colors has-[:focus-visible]:border-primary hover:border-primary">
                                Upload New Photo
                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    className="sr-only"
                                    onChange={(event) => {
                                        const file = event.target.files?.[0];
                                        event.target.value = '';
                                        if (file)
                                            void run(async () =>
                                                setImage(await compressImage(file, 400, 200_000)),
                                            );
                                    }}
                                />
                            </label>
                            {image && (
                                <Button variant="secondary" size="sm" onClick={() => setImage(null)}>
                                    Remove
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
                <div className={`mt-lg grid gap-md ${isSeller ? '' : 'sm:grid-cols-2'}`}>
                    <label className={label}>
                        Full Name
                        <input
                            required
                            name="name"
                            minLength={2}
                            maxLength={100}
                            autoComplete="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            className={field}
                        />
                    </label>
                    <label className={label}>
                        Email Address
                        <input disabled value={profile.email} className="field mt-1.5 font-normal" />
                    </label>
                    {!isSeller && contact}
                </div>
                {!isSeller && (
                    <div className="mt-lg flex justify-end border-t border-border-subtle pt-lg">
                        <Button type="submit" busy={busy}>
                            Save Changes
                        </Button>
                    </div>
                )}
        </Panel>
    );
    if (!isSeller)
        return (
            <div className="grid items-start gap-lg xl:grid-cols-12">
                <form onSubmit={submit} className="xl:col-span-8">
                    {personal}
                </form>
                <div className="grid gap-lg xl:col-span-4">
                    <SecurityPanel />
                    <section className="rounded-card border border-border-subtle bg-light-green-surface p-lg">
                        <h2 className="font-title text-title-lg">Notifications</h2>
                        <p className="mt-1 text-label-lg font-normal text-body-muted">
                            Bechedaw tells you about:
                        </p>
                        <ul className="mt-md grid gap-3 text-body-md">
                            {['Payments and refunds', 'Shipping and delivery', 'Wishlist price drops'].map(
                                (item) => (
                                    <li key={item} className="flex items-center justify-between gap-3">
                                        {item}
                                        <Icon name="check-circle" className="size-5 text-primary" />
                                    </li>
                                ),
                            )}
                        </ul>
                    </section>
                </div>
            </div>
        );
    return (
        <div className="grid gap-lg">
        <form onSubmit={submit} className="grid items-start gap-lg xl:grid-cols-12">
            <Panel
                title="Storefront Information"
                description="Buyers see the name and bio on your listings."
                className="xl:col-span-8"
            >
                <div className="grid gap-md sm:grid-cols-2">
                    <label className={label}>
                        Store / Business Name
                        <input
                            required
                            name="businessName"
                            minLength={2}
                            maxLength={120}
                            defaultValue={profile.businessName || profile.name}
                            className={field}
                        />
                    </label>
                    {contact}
                    <label className={`${label} sm:col-span-2`}>
                        Store Bio
                        <textarea
                            name="businessDescription"
                            maxLength={1500}
                            rows={4}
                            defaultValue={profile.businessDescription}
                            placeholder="What do you sell, and how do you check each item?"
                            className={field}
                        />
                    </label>
                </div>
                <div className="mt-lg flex justify-end border-t border-border-subtle pt-md">
                    <Button type="submit" busy={busy}>
                        Update Storefront
                    </Button>
                </div>
            </Panel>
            <div className="grid gap-lg xl:col-span-4">
                <Panel
                    title="Payout Account"
                    description="The admin team sends your released payouts here."
                >
                    <div className="grid gap-md">
                        <label className={label}>
                            Payout Method
                            <select
                                name="payoutMethod"
                                value={payoutMethod}
                                onChange={(event) => setPayoutMethod(event.target.value)}
                                className={field}
                            >
                                <option value="">Not set</option>
                                <option>bKash</option>
                                <option>Nagad</option>
                                <option value="Bank">Bank account</option>
                            </select>
                        </label>
                        {payoutMethod && (
                            <label className={label}>
                                {payoutMethod === 'Bank' ? 'Bank Details' : `${payoutMethod} Number`}
                                <input
                                    key={payoutMethod}
                                    required
                                    name="payoutAccount"
                                    maxLength={160}
                                    autoComplete="off"
                                    defaultValue={
                                        payoutMethod === profile.payoutMethod
                                            ? profile.payoutAccount
                                            : ''
                                    }
                                    placeholder={
                                        payoutMethod === 'Bank'
                                            ? 'Bank, branch, account name and number'
                                            : '01XXXXXXXXX'
                                    }
                                    className={field}
                                />
                            </label>
                        )}
                        <Button type="submit" variant="secondary" busy={busy}>
                            Save Payout Method
                        </Button>
                    </div>
                </Panel>
                {personal}
            </div>
        </form>
            <div className="grid gap-lg xl:grid-cols-12">
                <div className="xl:col-span-8">
                    <SecurityPanel />
                </div>
            </div>
        </div>
    );
}

function SecurityPanel() {
    const { busy, run } = useAction();
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const fields = new FormData(form);
        const next = String(fields.get('newPassword'));
        const isSaved = await run(async () => {
            const problem = passwordProblem(next);
            if (problem) throw new Error(problem);
            await updatePassword(String(fields.get('currentPassword')), next);
        }, 'Password updated. Other devices are signed out.');
        if (isSaved) form.reset();
    }
    return (
        <Panel title="Security">
            <form onSubmit={submit} className="grid gap-md">
                <label className="font-label text-label-lg">
                    Current Password
                    <PasswordField
                        name="currentPassword"
                        autoComplete="current-password"
                        placeholder="Your current password"
                    />
                </label>
                <label className="font-label text-label-lg">
                    New Password
                    <PasswordField
                        name="newPassword"
                        minLength={6}
                        autoComplete="new-password"
                        placeholder="6+ characters, Aa"
                    />
                </label>
                <Button type="submit" variant="secondary" busy={busy}>
                    Update Password
                </Button>
            </form>
        </Panel>
    );
}
