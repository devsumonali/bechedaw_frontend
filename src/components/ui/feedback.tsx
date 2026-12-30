import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/shared/icon';

export function EmptyState({
    icon = 'search',
    title,
    children,
    action,
}: {
    icon?: IconName;
    title: string;
    children?: React.ReactNode;
    action?: React.ReactNode;
}) {
    return (
        <div className="rounded-card border border-border-subtle bg-white-surface px-6 py-14 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-soft-mint text-primary">
                <Icon name={icon} className="size-6" />
            </span>
            <h2 className="mt-4 font-title text-title-lg text-primary-text">{title}</h2>
            {children && (
                <div className="mx-auto mt-2 max-w-md text-body-md text-body-muted">{children}</div>
            )}
            {action && <div className="mt-5 flex justify-center">{action}</div>}
        </div>
    );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
    return (
        <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-danger/25 bg-soft-coral px-5 py-4"
        >
            <p className="flex items-center gap-2 text-body-md text-primary-text">
                <Icon name="alert" className="size-5 shrink-0 text-danger" />
                {message}
            </p>
            {onRetry && (
                <Button variant="secondary" size="sm" onClick={onRetry}>
                    Try again
                </Button>
            )}
        </div>
    );
}

export const Skeleton = ({ className = '' }: { className?: string }) => (
    <div aria-hidden="true" className={`d-skeleton rounded-xl bg-soft-mint ${className}`} />
);

export function ListingGridSkeleton({ count = 8, className = 'sm:grid-cols-2 lg:grid-cols-4' }) {
    return (
        <div role="status" aria-label="Loading listings" className={`grid gap-lg ${className}`}>
            {Array.from({ length: count }, (_, index) => (
                <div
                    key={index}
                    className="rounded-card border border-border-subtle bg-white-surface p-md"
                >
                    <Skeleton className="aspect-4/3 rounded-media" />
                    <Skeleton className="mt-md h-5 w-24" />
                    <Skeleton className="mt-sm h-5 w-4/5" />
                    <Skeleton className="mt-sm h-10 w-full" />
                    <Skeleton className="mt-md h-6 w-1/2" />
                    <Skeleton className="mt-md h-11 w-full rounded-btn" />
                </div>
            ))}
        </div>
    );
}

export function BlockSkeleton({ blocks = 2 }: { blocks?: number }) {
    return (
        <div role="status" aria-label="Loading" className="grid gap-lg">
            {Array.from({ length: blocks }, (_, index) => (
                <div
                    key={index}
                    className="rounded-card border border-border-subtle bg-white-surface p-lg"
                >
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="mt-4 h-4 w-full" />
                    <Skeleton className="mt-3 h-4 w-5/6" />
                    <Skeleton className="mt-3 h-4 w-2/3" />
                </div>
            ))}
        </div>
    );
}

export function FullPageSpinner({ label }: { label: string }) {
    return (
        <div role="status" className="grid min-h-[60vh] place-items-center">
            <span className="flex flex-col items-center gap-3 text-label-lg text-body-muted">
                <span
                    aria-hidden="true"
                    className="d-loading d-loading-spinner size-9 text-primary"
                />
                {label}
            </span>
        </div>
    );
}
