'use client';

import { ButtonLink } from '@/components/ui/button';
import { BlockSkeleton, EmptyState } from '@/components/ui/feedback';
import { DashboardPage } from '../shared/Shell';

/** The frame of a detail screen while its record is loading, or when it cannot be opened. */
export function RecordPlaceholder({
    title,
    list,
    error,
}: {
    title: string;
    list: [string, string];
    error?: string;
}) {
    return (
        <DashboardPage title={title} trail={[list]}>
            {error ? (
                <EmptyState
                    title={`${title} unavailable`}
                    action={<ButtonLink href={list[1]}>Back to {list[0]}</ButtonLink>}
                >
                    {error}
                </EmptyState>
            ) : (
                <BlockSkeleton blocks={3} />
            )}
        </DashboardPage>
    );
}
