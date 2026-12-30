'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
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
    const { busy, run } = useAction();
    const [documentName, setDocumentName] = useState('');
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
            if (!(file instanceof File) || !file.size)
                throw new Error('Upload your NID or business document.');
            await apiSend('POST', '/api/seller-application', {
                businessName: form.get('businessName'),
                businessDescription: form.get('businessDescription'),
                nidOrDocument: await readDocument(file),
            });
            await refresh();
        }, 'Application sent. We will notify you after the review.');
        if (isSent) reload();
    }

    if (error) return <ErrorState message={error} onRetry={reload} />;
    if (!data || isApproved) return <BlockSkeleton />;
    const application = data.data;
    if (application?.status === 'pending' && application.hasDocument)
        return (
            <Panel title="Application Under Review" action={<StatusBadge status="pending" />}>
                <p className="flex gap-3 rounded-media bg-soft-mint p-4 text-body-md">
                    <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-primary" />
                    An admin is checking your details. You will get a notification with the decision.
                </p>
                <div className="mt-3">
                    <Details
                        items={[
                            ['Business name', application.businessName],
                            ['Submitted', shortDate(application.createdAt)],
                            ['Document', 'Received'],
                        ]}
                    />
                </div>
            </Panel>
        );
    const isRejected = application?.status === 'rejected';
    return (
        <Panel
            title={isRejected ? 'Apply Again' : 'Seller Application'}
            description="An admin reviews every application before a store can open."
            action={isRejected && <StatusBadge status="rejected" />}
        >
            {isRejected && (
                <p role="status" className="mb-5 rounded-media bg-soft-coral p-4 text-body-md">
                    <strong className="block">Your last application was not approved.</strong>
                    {application.reviewNote || 'Check your details and document, then apply again.'}
                </p>
            )}
            <form onSubmit={submit} className="grid gap-md">
                <label className="font-label text-label-lg">
                    Business name
                    <input
                        required
                        name="businessName"
                        minLength={2}
                        maxLength={120}
                        defaultValue={application?.businessName}
                        placeholder="The name buyers will see"
                        className="field mt-1.5 font-normal"
                    />
                </label>
                <label className="font-label text-label-lg">
                    Business description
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
                <label className="font-label text-label-lg">
                    NID or business document
                    <span className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-input border border-dashed border-primary/50 bg-light-green-surface p-4 transition-colors focus-within:border-primary hover:bg-soft-mint">
                        <Icon name="upload" className="size-5 shrink-0 text-primary" />
                        <span className="min-w-0 truncate font-normal text-body-muted">
                            {documentName || 'Choose a PDF or picture, up to 2 MB'}
                        </span>
                        <input
                            required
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
                <Button type="submit" busy={busy} className="justify-self-start">
                    Submit Application
                </Button>
            </form>
        </Panel>
    );
}
