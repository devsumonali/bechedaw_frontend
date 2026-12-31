'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button } from '@/components/ui/button';
import { Details, Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { dateTime, shortDate } from '@/lib/format';
import { DashboardPage } from '../shared/Shell';
import { RecordPlaceholder } from './RecordPage';
import { useConfirm } from './use-confirm';

type Application = {
    _id: string;
    userId: string;
    businessName?: string;
    businessDescription?: string;
    nidOrDocument?: string;
    status: 'pending' | 'approved' | 'rejected';
    reviewNote?: string;
    reviewedAt?: string;
    createdAt: string;
    applicant?: {
        name?: string;
        email?: string;
        phone?: string;
        address?: string;
        createdAt?: string;
    };
};

export function AdminApplicationDetails({ id }: { id: string }) {
    const path = `/api/admin/applications/${encodeURIComponent(id)}`;
    const { data, error, reload } = useApi<{ data: Application }>(path);
    const { confirm, dialog } = useConfirm(reload);
    const [note, setNote] = useState('');
    const list: [string, string] = ['Sellers', '/dashboard/admin/sellers'];
    if (!data || error)
        return <RecordPlaceholder title="Seller Application" list={list} error={error} />;
    const application = data.data;
    const name = application.businessName || application.applicant?.name || 'Seller application';
    const isPending = application.status === 'pending';
    const decide = (status: 'approved' | 'rejected') =>
        confirm({
            title: status === 'approved' ? 'Approve this seller?' : 'Reject this application?',
            message:
                status === 'approved'
                    ? `${name} can start listing items. ${application.nidOrDocument ? '' : 'No identity document has been submitted. '}The applicant gets a notification.`
                    : note.trim()
                      ? 'The applicant gets a notification with your review note, and can apply again.'
                      : 'The applicant gets a notification and can apply again. Add a review note first if you want to give a reason.',
            confirmLabel: status === 'approved' ? 'Approve Seller' : 'Reject Application',
            danger: status === 'rejected',
            method: 'PATCH',
            path,
            body: () => ({ status, note: note.trim() }),
            done: status === 'approved' ? 'Seller approved.' : 'Application rejected.',
        });
    return (
        <DashboardPage
            title={name}
            trail={[['Admin', '/dashboard/admin'], list]}
            reference={`#APP-${application._id.slice(0, 6).toUpperCase()}`}
            actions={
                isPending && (
                    <>
                        <Button variant="soft-danger" onClick={() => decide('rejected')}>
                            Reject
                        </Button>
                        <Button onClick={() => decide('approved')}>Approve Seller</Button>
                    </>
                )
            }
        >
            <div className="grid items-start gap-lg xl:grid-cols-12">
                <div className="grid gap-lg xl:col-span-8">
                    <Panel title="NID & Identity Verification">
                        <IdentityDocument document={application.nidOrDocument} />
                    </Panel>
                    <Panel title="Business Description">
                        <p className="whitespace-pre-line text-body-md">
                            {application.businessDescription || 'The applicant has not added one yet.'}
                        </p>
                    </Panel>
                    <Panel title="Admin Review Notes">
                        {isPending ? (
                            <label className="text-label-lg font-normal text-body-muted">
                                The applicant sees this note with your decision.
                                <textarea
                                    value={note}
                                    onChange={(event) => setNote(event.target.value)}
                                    maxLength={500}
                                    rows={4}
                                    placeholder="For example: the document is not readable."
                                    className="field mt-2 text-primary-text"
                                />
                            </label>
                        ) : (
                            <p className="text-body-md">{application.reviewNote || 'No note was added.'}</p>
                        )}
                    </Panel>
                </div>
                <Panel
                    title="Applicant Profile"
                    action={<StatusBadge status={application.status} />}
                    className="xl:col-span-4"
                >
                    <Details
                        items={[
                            ['Business name', application.businessName || 'Not provided'],
                            [
                                'Applicant',
                                <Link
                                    key="user"
                                    href={`/dashboard/admin/users/${application.userId}`}
                                    className="text-primary hover:underline"
                                >
                                    {application.applicant?.name ?? 'Former member'}
                                </Link>,
                            ],
                            [
                                'Email',
                                <span key="email" className="break-all">
                                    {application.applicant?.email ?? '—'}
                                </span>,
                            ],
                            ['Phone', application.applicant?.phone || 'Not provided'],
                            ['Location', application.applicant?.address || 'Not provided'],
                            ['Member since', shortDate(application.applicant?.createdAt)],
                            ['Submitted', dateTime(application.createdAt)],
                            ...((application.reviewedAt
                                ? [['Reviewed', dateTime(application.reviewedAt)]]
                                : []) as Array<[string, string]>),
                        ]}
                    />
                </Panel>
            </div>
            {dialog}
        </DashboardPage>
    );
}

function IdentityDocument({ document }: { document?: string }) {
    const { run } = useAction();
    if (!document)
        return (
            <p className="rounded-media bg-soft-peach px-5 py-4 text-body-md">
                The applicant has not submitted a document yet.
            </p>
        );
    if (document.startsWith('data:image/') || document.startsWith('/images/'))
        return (
            <div className="relative h-96 overflow-hidden rounded-media border border-border-subtle bg-light-green-surface">
                <Image
                    src={document}
                    alt="Identity document from the applicant"
                    fill
                    unoptimized
                    className="object-contain"
                />
            </div>
        );
    // Browsers block data URLs in new tabs, so a PDF opens from a temporary local address.
    const open = () =>
        run(async () => {
            const file = await (await fetch(document)).blob();
            const url = URL.createObjectURL(file);
            window.open(url, '_blank', 'noopener');
            setTimeout(() => URL.revokeObjectURL(url), 60_000);
        });
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-media bg-light-green-surface p-5">
            <span className="flex items-center gap-3 text-body-md">
                <Icon name="file" className="size-6 text-primary" />
                PDF document
            </span>
            <Button variant="secondary" onClick={() => void open()}>
                Open Document
            </Button>
        </div>
    );
}
