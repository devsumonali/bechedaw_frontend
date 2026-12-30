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

export function StatTile({
    label,
    value,
    note,
    icon,
    isCoral = false,
}: {
    label: string;
    value?: string;
    note?: string;
    icon: IconName;
    isCoral?: boolean;
}) {
    return (
        <article className="flex items-start justify-between gap-3 rounded-card border border-border-subtle bg-white-surface p-lg">
            <div className="min-w-0">
                <p className="font-label text-label-lg text-body-muted">{label}</p>
                {value === undefined ? (
                    <div aria-hidden="true" className="d-skeleton mt-2 h-8 w-24 bg-soft-mint" />
                ) : (
                    <p className="mt-1 break-words font-headline text-headline-md-mobile text-primary-text">
                        {value}
                    </p>
                )}
                {note && <p className="mt-1 text-label-md font-normal text-body-muted">{note}</p>}
            </div>
            <span
                className={`grid size-11 shrink-0 place-items-center rounded-media ${isCoral ? 'bg-soft-peach text-[#b8543a]' : 'bg-soft-mint text-primary'}`}
            >
                <Icon name={icon} className="size-5" />
            </span>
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
