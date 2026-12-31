'use client';

import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { count, money, monthLabel } from '@/lib/format';

/** Compares this month with the last one. Without an earlier month there is nothing to compare. */
export function monthlyChange(rows: Array<{ revenue: number }>) {
    const [previous, current] = rows.slice(-2).map((row) => row.revenue);
    if (!previous) return `${money(current)} this mo`;
    const change = Math.round(((current - previous) / previous) * 100);
    return `${change > 0 ? '+' : ''}${change}% this mo`;
}

type Series<Key extends string> = { key: Key; label: string; isCoral?: boolean };

/** Monthly bars on one shared axis, with the same numbers available as a table. */
export function MonthlyChart<Key extends string>({
    rows,
    series,
    format = count,
    emptyText,
}: {
    rows: Array<{ month: string } & Partial<Record<Key, number>>>;
    series: Series<Key>[];
    format?: (value: number) => string;
    emptyText: string;
}) {
    const isEmpty = rows.every((row) => series.every(({ key }) => !row[key]));
    if (isEmpty)
        return (
            <p className="grid h-60 place-items-center rounded-media bg-light-green-surface px-6 text-center text-body-md text-body-muted">
                {emptyText}
            </p>
        );
    const data = rows.map((row) => ({ ...row, label: monthLabel(row.month) }));
    const isMoney = format !== count;
    const axis = { fill: '#5a6660', fontSize: 12 };
    return (
        <>
            <div className="h-60" aria-hidden="true">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barGap={2} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
                        <CartesianGrid vertical={false} stroke="#e6e7e2" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={axis} />
                        <YAxis
                            width={isMoney ? 56 : 32}
                            tickLine={false}
                            axisLine={false}
                            allowDecimals={false}
                            tick={axis}
                            tickFormatter={(value: number) =>
                                isMoney && value >= 1000 ? `৳${value / 1000}k` : format(value)
                            }
                        />
                        <Tooltip
                            cursor={{ fill: '#e9f5ef' }}
                            formatter={(value) => format(Number(value))}
                            contentStyle={{
                                borderRadius: 16,
                                border: '1px solid #d1d3cc',
                                color: '#293c35',
                                fontSize: 13,
                            }}
                            itemStyle={{ color: '#293c35' }}
                        />
                        {series.length > 1 && (
                            <Legend
                                iconType="circle"
                                iconSize={9}
                                formatter={(value) => (
                                    <span className="text-label-md text-primary-text">{value}</span>
                                )}
                            />
                        )}
                        {series.map(({ key, label, isCoral }) => (
                            <Bar
                                key={key}
                                dataKey={key}
                                name={label}
                                fill={isCoral ? '#ff8766' : '#16856b'}
                                radius={[4, 4, 0, 0]}
                                maxBarSize={26}
                                isAnimationActive={false}
                            />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <details className="mt-3 text-label-lg">
                <summary className="w-fit cursor-pointer font-normal text-body-muted hover:text-primary">
                    View as table
                </summary>
                <table className="mt-2 w-full text-left font-normal">
                    <thead>
                        <tr className="border-b border-border-subtle text-body-muted">
                            <th className="py-2 font-semibold">Month</th>
                            {series.map(({ key, label }) => (
                                <th key={key} className="py-2 text-right font-semibold">
                                    {label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.month} className="border-b border-border-subtle/60">
                                <td className="py-1.5">{row.label}</td>
                                {series.map(({ key }) => (
                                    <td key={key} className="py-1.5 text-right tabular-nums">
                                        {format(Number(row[key] ?? 0))}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </details>
        </>
    );
}

/** Six months of revenue as plain bars, with the current month highlighted. */
export function RevenueBars({
    rows,
    emptyText,
}: {
    rows: Array<{ month: string; revenue: number }>;
    emptyText: string;
}) {
    const largest = Math.max(...rows.map((row) => row.revenue), 0);
    if (!largest)
        return (
            <p className="grid h-52 place-items-center rounded-media bg-light-green-surface px-6 text-center text-body-md text-body-muted">
                {emptyText}
            </p>
        );
    return (
        <ul aria-label="Revenue by month" className="grid h-60 grid-cols-6 gap-2">
            {rows.map((row, index) => {
                const isCurrent = index === rows.length - 1;
                return (
                    <li
                        key={row.month}
                        tabIndex={0}
                        className="group flex min-w-0 flex-col items-center rounded-lg pt-8"
                    >
                        <div className="flex w-full max-w-9 flex-1 items-end">
                            <div
                                className={`relative min-h-1 w-full rounded-t-lg transition-colors ${isCurrent ? 'bg-primary' : 'bg-soft-mint group-hover:bg-primary/40 group-focus:bg-primary/40'}`}
                                style={{ height: `${(row.revenue / largest) * 100}%` }}
                            >
                                {/* The amount shows for the current month, and for any other on hover or tap. */}
                                <span
                                    className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-white-surface px-1 text-label-sm font-semibold tabular-nums ${isCurrent ? '' : 'z-10 opacity-0 shadow-sm group-hover:opacity-100 group-focus:opacity-100'}`}
                                >
                                    {count(row.revenue)}
                                </span>
                            </div>
                        </div>
                        <span
                            className={`mt-2 text-label-md ${isCurrent ? 'font-semibold' : 'font-normal text-body-muted'}`}
                        >
                            {monthLabel(row.month)}
                        </span>
                    </li>
                );
            })}
        </ul>
    );
}

/** Compares parts of one total. Every bar carries its own label and value. */
export function BarList({
    items,
    emptyText,
}: {
    items: Array<{ label: string; value: number }>;
    emptyText: string;
}) {
    const largest = Math.max(...items.map((item) => item.value), 0);
    if (!largest)
        return (
            <p className="rounded-media bg-light-green-surface px-6 py-10 text-center text-body-md text-body-muted">
                {emptyText}
            </p>
        );
    return (
        <ul className="grid gap-4">
            {items.map((item) => (
                <li key={item.label}>
                    <div className="flex justify-between gap-3 text-body-md">
                        <span>{item.label}</span>
                        <span className="font-semibold tabular-nums">{count(item.value)}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 rounded-full bg-soft-mint">
                        <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${(item.value / largest) * 100}%` }}
                        />
                    </div>
                </li>
            ))}
        </ul>
    );
}
