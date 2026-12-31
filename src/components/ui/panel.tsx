import { Icon, type IconName } from '@/components/shared/icon';

export function Panel({
    title,
    description,
    action,
    children,
    className = '',
}: {
    title?: string;
    description?: string;
    action?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section
            className={`rounded-card border border-border-subtle bg-white-surface p-lg ${className}`}
        >
            {(title || action) && (
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h2 className="font-title text-title-lg text-primary-text">{title}</h2>
                        {description && (
                            <p className="mt-0.5 text-label-lg font-normal text-body-muted">
                                {description}
                            </p>
                        )}
                    </div>
                    {action}
                </div>
            )}
            {children}
        </section>
    );
}

export function Pill({ children, isPeach = false }: { children: React.ReactNode; isPeach?: boolean }) {
    return (
        <span
            className={`inline-block whitespace-nowrap rounded-full px-3 py-1 font-label text-label-sm font-semibold text-primary-text ${isPeach ? 'bg-soft-peach' : 'bg-soft-mint'}`}
        >
            {children}
        </span>
    );
}

/** One number on a dashboard. The children are a short note beside it. */
export function StatTile({
    label,
    icon,
    value,
    isPeach = false,
    className = '',
    children,
}: {
    label: string;
    icon: IconName;
    value?: string;
    isPeach?: boolean;
    className?: string;
    children?: React.ReactNode;
}) {
    return (
        <article
            className={`grid content-between gap-2 rounded-card border border-border-subtle bg-white-surface p-lg ${className}`}
        >
            <div className="flex items-center justify-between gap-3">
                <h2 className="font-label text-label-lg font-medium text-body-muted">{label}</h2>
                <span
                    className={`grid size-10 shrink-0 place-items-center rounded-media ${isPeach ? 'bg-soft-peach text-[#b8543a]' : 'bg-soft-mint text-primary'}`}
                >
                    <Icon name={icon} className="size-5" />
                </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                {value === undefined ? (
                    <span aria-hidden="true" className="d-skeleton h-9 w-24 bg-soft-mint" />
                ) : (
                    <p className="font-headline text-headline-md-mobile tabular-nums">{value}</p>
                )}
                {children && (
                    <div className="text-label-md font-normal text-body-muted">{children}</div>
                )}
            </div>
        </article>
    );
}

export function Details({ items }: { items: Array<[string, React.ReactNode]> }) {
    return (
        <dl className="divide-y divide-border-subtle text-body-md">
            {items.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="shrink-0 text-body-muted">{label}</dt>
                    <dd className="min-w-0 break-words text-right font-medium">{value}</dd>
                </div>
            ))}
        </dl>
    );
}

export function Stars({ rating, className = 'size-4' }: { rating: number; className?: string }) {
    return (
        <span
            role="img"
            aria-label={`${rating} out of 5 stars`}
            className="inline-flex gap-0.5 text-warm-coral"
        >
            {Array.from({ length: 5 }, (_, index) => (
                <Icon
                    key={index}
                    name={index < Math.round(rating) ? 'star-filled' : 'star'}
                    className={className}
                />
            ))}
        </span>
    );
}
