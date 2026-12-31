'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Icon, type IconName } from '@/components/shared/icon';
import { Button } from '@/components/ui/button';
import { BlockSkeleton, ErrorState } from '@/components/ui/feedback';
import { Details, Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { shortDate } from '@/lib/format';
import { readDocument } from '@/lib/images';
import { useSession } from '@/providers/session';
import { apiSend } from '@/services/api';

type Application = {
    data: {
        _id: string;
        businessName: string;
        businessDescription: string;
        status: 'pending' | 'approved' | 'rejected';
        reviewNote?: string;
        reviewedAt?: string;
        createdAt: string;
        hasDocument: boolean;
    } | null;
    role: string;
    sellerStatus?: string;
};

/** Shows the application form, or its status when an admin still has to review it. */
export function SellerApplication() {
    const router = useRouter();
    const { user, refresh } = useSession();
    const { data, error, reload } = useApi<Application>('/api/seller-application');
    const profile = useApi<{ data: { phone: string; address: string } }>('/api/profile');
    const { busy, run } = useAction();
    const [documentName, setDocumentName] = useState('');
    const [isEditing, setEditing] = useState(false);
    const isApproved = data?.role === 'seller' && data.sellerStatus === 'approved';

    useEffect(() => {
        if (!isApproved) return;
        // The role changed on the server, so load it before opening the seller dashboard.
        if (user?.sellerStatus === 'approved') router.replace('/dashboard/seller');
        else void refresh();
    }, [isApproved, user, refresh, router]);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const isSent = await run(async () => {
            const file = form.get('document');
            const upload = file instanceof File && file.size ? file : null;
            if (!upload && !isWaiting)
                throw new Error('Upload your NID or business document.');
            await apiSend('POST', '/api/seller-application', {
                businessName: form.get('businessName'),
                businessDescription: form.get('businessDescription'),
                phone: form.get('phone'),
                address: form.get('address'),
                ...(upload ? { nidOrDocument: await readDocument(upload) } : {}),
            });
            await refresh();
        }, isWaiting ? 'Application updated.' : 'Application sent. We will notify you after the review.');
        if (isSent) {
            setEditing(false);
            setDocumentName('');
            reload();
        }
    }

    const application = data?.data;
    const isWaiting = application?.status === 'pending' && application.hasDocument;

    if (error) return <ErrorState message={error} onRetry={reload} />;
    if (!data || isApproved || (!profile.data && !profile.error)) return <BlockSkeleton />;
    if (isWaiting && !isEditing)
        return <ApplicationStatus application={application} onEdit={() => setEditing(true)} />;
    const isRejected = application?.status === 'rejected';
    return (
        <Panel
            title={isWaiting ? 'Edit Application' : isRejected ? 'Apply Again' : 'Seller Verification Application'}
            description="An admin reviews every application before a store can open."
            action={isRejected && <StatusBadge status="rejected" />}
            className="max-w-3xl lg:p-xl"
        >
            {isRejected && (
                <p role="status" className="mb-5 rounded-media bg-soft-coral p-4 text-body-md">
                    <strong className="block">Your last application was not approved.</strong>
                    {application.reviewNote || 'Check your details and document, then apply again.'}
                </p>
            )}
            <form onSubmit={submit} className="grid gap-md">
                <label className="font-label text-label-lg">
                    Business / Store Name
                    <input
                        required
                        name="businessName"
                        minLength={2}
                        maxLength={120}
                        defaultValue={application?.businessName}
                        placeholder="e.g. Dhaka Pre-Loved Tech"
                        className="field mt-1.5 font-normal"
                    />
                </label>
                <label className="font-label text-label-lg">
                    Business Description
                    <textarea
                        required
                        name="businessDescription"
                        minLength={30}
                        maxLength={1500}
                        rows={5}
                        defaultValue={application?.businessDescription}
                        placeholder="What do you sell, and how do you check each item? (30 characters or more)"
                        className="field mt-1.5 font-normal"
                    />
                </label>
                <div className="grid gap-md sm:grid-cols-2">
                    <label className="font-label text-label-lg">
                        Contact Phone
                        <input
                            required
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            defaultValue={profile.data?.data.phone}
                            placeholder="01XXXXXXXXX"
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className="font-label text-label-lg">
                        City / Area
                        <input
                            required
                            name="address"
                            minLength={2}
                            maxLength={250}
                            autoComplete="street-address"
                            defaultValue={profile.data?.data.address}
                            placeholder="Dhanmondi, Dhaka"
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                </div>
                <label className="font-label text-label-lg">
                    NID / Verification Document Upload
                    <span className="mt-1.5 flex cursor-pointer flex-col items-center gap-1.5 rounded-input border-2 border-dashed border-border-subtle bg-main-background p-lg text-center transition-colors has-[:focus-visible]:border-primary hover:border-primary hover:bg-soft-mint">
                        <Icon name="upload-cloud" className="size-6 shrink-0 text-primary" />
                        <span>Upload your National ID or trade licence</span>
                        <span className="max-w-full truncate text-label-md font-normal text-body-muted">
                            {documentName ||
                                (isWaiting
                                    ? 'Keep the document you sent, or choose a new one'
                                    : 'Choose a PDF or picture, up to 2 MB')}
                        </span>
                        <input
                            required={!isWaiting}
                            name="document"
                            type="file"
                            accept="application/pdf,image/png,image/jpeg,image/webp"
                            onChange={(event) =>
                                setDocumentName(event.target.files?.[0]?.name ?? '')
                            }
                            className="sr-only"
                        />
                    </span>
                    <span className="mt-1.5 block text-label-md font-normal text-body-muted">
                        Only admins who review applications can open this file.
                    </span>
                </label>
                <div className="flex flex-wrap gap-3">
                    <Button type="submit" busy={busy}>
                        {isWaiting ? 'Save Changes' : 'Submit Seller Application'}
                    </Button>
                    {isWaiting && (
                        <Button variant="secondary" onClick={() => setEditing(false)}>
                            Cancel
                        </Button>
                    )}
                </div>
            </form>
        </Panel>
    );
}

function ApplicationStatus({
    application,
    onEdit,
}: {
    application: NonNullable<Application['data']>;
    onEdit: () => void;
}) {
    const steps: Array<{ icon: IconName; title: string; text: string; isDone: boolean }> = [
        {
            icon: 'check-circle',
            title: 'Application Submitted',
            text: `Business profile “${application.businessName}” received.`,
            isDone: true,
        },
        {
            icon: 'check-circle',
            title: 'NID or Business Document Received',
            text: 'Only the admins who review applications can open it.',
            isDone: true,
        },
        {
            icon: 'progress',
            title: 'Document Verification',
            text: 'The admin team is checking your details. You will get a notification with the decision.',
            isDone: false,
        },
    ];
    return (
        <div className="@container grid gap-lg">
            <section className="flex flex-wrap items-center justify-between gap-md rounded-card border border-border-subtle bg-linear-to-r from-soft-mint via-light-green-surface to-soft-peach p-lg">
                <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white-surface px-3 py-1 font-label text-label-md font-semibold">
                        <Icon name="clock" className="size-4 text-[#b8543a]" />
                        Under Review
                    </span>
                    <h2 className="mt-2 font-headline text-headline-md-mobile">
                        Application #APP-{application._id.slice(0, 6).toUpperCase()}
                    </h2>
                    <p className="mt-1 text-body-md text-body-muted">
                        Submitted on {shortDate(application.createdAt)}
                    </p>
                </div>
                <Button variant="secondary" onClick={onEdit}>
                    <Icon name="edit" className="size-4" />
                    Edit Application
                </Button>
            </section>
            <div className="grid items-start gap-lg @3xl:grid-cols-12">
                <Panel title="Verification Steps" className="@3xl:col-span-7">
                    <ol className="grid gap-md">
                        {steps.map((step) => (
                            <li
                                key={step.title}
                                className={`flex gap-3 rounded-input border border-border-subtle p-md ${step.isDone ? 'bg-soft-mint' : 'bg-soft-peach'}`}
                            >
                                <Icon
                                    name={step.icon}
                                    className={`mt-0.5 size-5 shrink-0 ${step.isDone ? 'text-primary' : 'text-[#b8543a]'}`}
                                />
                                <div>
                                    <p className="font-label text-label-lg">{step.title}</p>
                                    <p className="text-body-md text-body-muted">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Panel>
                <Panel title="Submitted Details" className="@3xl:col-span-5">
                    <Details
                        items={[
                            ['Store name', application.businessName],
                            ['Document', <StatusBadge key="document" status="approved" label="Uploaded" />],
                            ['Status', <StatusBadge key="status" status="pending" />],
                        ]}
                    />
                    <p className="mt-3 whitespace-pre-line border-t border-border-subtle pt-3 text-body-md text-body-muted">
                        {application.businessDescription}
                    </p>
                </Panel>
            </div>
        </div>
    );
}
