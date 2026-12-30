import Link from 'next/link';
import { Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { money, shortDate } from '@/lib/format';

export type RecentOrder = {
    _id: string;
    listingTitle: string;
    buyerName: string;
    amount: number;
    status: string;
    createdAt: string;
};

export function RecentOrders({
    title,
    orders,
    basePath,
    emptyText,
    showBuyer = false,
}: {
    title: string;
    orders: RecentOrder[];
    basePath: string;
    emptyText: string;
    showBuyer?: boolean;
}) {
    return (
        <Panel
            title={title}
            action={
                <Link href={basePath} className="font-label text-label-lg text-primary hover:underline">
                    View all
                </Link>
            }
        >
            {orders.length ? (
                <ul className="divide-y divide-border-subtle">
                    {orders.map((order) => (
                        <li key={order._id}>
                            <Link
                                href={`${basePath}/${order._id}`}
                                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg py-3 hover:text-primary"
                            >
                                <span className="min-w-0 flex-1 basis-48">
                                    <span className="block truncate text-body-md font-semibold">
                                        {order.listingTitle}
                                    </span>
                                    <span className="text-label-md font-normal text-body-muted">
                                        {showBuyer && `${order.buyerName} · `}
                                        {shortDate(order.createdAt)}
                                    </span>
                                </span>
                                <span className="text-body-md font-semibold tabular-nums">
                                    {money(order.amount)}
                                </span>
                                <StatusBadge status={order.status} />
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="rounded-media bg-light-green-surface px-6 py-10 text-center text-body-md text-body-muted">
                    {emptyText}
                </p>
            )}
        </Panel>
    );
}
