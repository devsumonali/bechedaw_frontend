import { EmptyState, ErrorState, Skeleton } from '@/components/ui/feedback';
import type { IconName } from '@/components/shared/icon';

export type Column<T> = {
    header: string;
    cell: (row: T) => React.ReactNode;
    /** Aligns numbers so that their digits line up. */
    numeric?: boolean;
    /** Marks the column that names the row. It becomes the heading of the card on phones. */
    primary?: boolean;
    /** Marks a column that holds only buttons. */
    isAction?: boolean;
};

/** A table where its columns fit and a list of cards where they do not, whatever the screen size. */
export function DataTable<T extends { _id: string }>({
    caption,
    columns,
    rows,
    loading,
    error,
    onRetry,
    empty,
}: {
    caption: string;
    columns: Column<T>[];
    rows?: T[];
    loading: boolean;
    error?: string;
    onRetry?: () => void;
    empty: { title: string; message?: string; icon?: IconName; action?: React.ReactNode };
}) {
    if (error) return <ErrorState message={error} onRetry={onRetry} />;
    if (!rows)
        return (
            <div
                role="status"
                aria-label={`Loading ${caption.toLowerCase()}`}
                className="space-y-3 rounded-card border border-border-subtle bg-white-surface p-lg"
            >
                {Array.from({ length: 6 }, (_, index) => (
                    <Skeleton key={index} className="h-11 w-full" />
                ))}
            </div>
        );
    if (!rows.length)
        return (
            <EmptyState icon={empty.icon} title={empty.title} action={empty.action}>
                {empty.message}
            </EmptyState>
        );
    const heading = columns.find((column) => column.primary) ?? columns[0];
    const details = columns.filter((column) => column !== heading && !column.isAction);
    const actions = columns.filter((column) => column.isAction);
    const [asTable, asCards] =
        columns.length > 6
            ? ['@5xl:block', '@5xl:hidden']
            : columns.length > 5
              ? ['@4xl:block', '@4xl:hidden']
              : ['@2xl:block', '@2xl:hidden'];
    return (
        <div
            aria-busy={loading}
            className={`@container ${loading ? 'opacity-60 transition-opacity' : ''}`}
        >
            <div className={`hidden overflow-x-auto rounded-card border border-border-subtle bg-white-surface p-sm ${asTable}`}>
                <table className="w-full text-left font-body text-body-md">
                    <caption className="sr-only">{caption}</caption>
                    <thead>
                        <tr className="border-b border-border-subtle font-label text-label-md text-body-muted">
                            {columns.map((column) => (
                                <th
                                    key={column.header}
                                    scope="col"
                                    className={`whitespace-nowrap px-4 py-3 font-semibold ${column.numeric || column.isAction ? 'text-right' : ''}`}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                        {rows.map((row) => (
                            <tr key={row._id} className="transition-colors hover:bg-main-background">
                                {columns.map((column) => (
                                    <td
                                        key={column.header}
                                        className={`px-4 py-3.5 align-middle ${column.numeric ? 'whitespace-nowrap text-right tabular-nums' : ''} ${column.isAction ? 'text-right' : ''}`}
                                    >
                                        {column.cell(row)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <ul aria-label={caption} className={`grid gap-md @xl:grid-cols-2 ${asCards}`}>
                {rows.map((row) => (
                    <li
                        key={row._id}
                        className="rounded-card border border-border-subtle bg-white-surface p-md"
                    >
                        <div className="text-body-md">{heading.cell(row)}</div>
                        <dl className="mt-3 divide-y divide-border-subtle border-t border-border-subtle text-label-lg">
                            {details.map((column) => (
                                <div
                                    key={column.header}
                                    className="flex items-center justify-between gap-4 py-2.5"
                                >
                                    <dt className="shrink-0 text-body-muted">{column.header}</dt>
                                    <dd className="min-w-0 text-right font-normal tabular-nums">
                                        {column.cell(row)}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        {actions.map((column) => (
                            <div key={column.header} className="mt-2 flex justify-end">
                                {column.cell(row)}
                            </div>
                        ))}
                    </li>
                ))}
            </ul>
        </div>
    );
}
