'use client';

import { useApi } from '@/hooks/use-api';
import { money, orderNumber } from '@/lib/format';
import type { Order } from '@/lib/types';

/** The order, amount, and payment method under a payment result. Shows nothing until it is loaded. */
export function PaidSummary({ orderId }: { orderId: string }) {
    const { data } = useApi<{ data: Order }>(`/api/orders/${encodeURIComponent(orderId)}`);
    const order = data?.data;
    if (!order) return null;
    const method = order.payments?.find((payment) => payment.status === 'paid')?.method;
    const rows = [
        ['Order', orderNumber(order._id)],
        ['Item', order.listingTitle],
        [order.paymentStatus === 'paid' ? 'Amount Paid' : 'Amount', money(order.amount)],
        ...(method ? [['Method', method]] : []),
    ];
    return (
        <dl className="mt-lg grid gap-2 rounded-media border border-border-subtle bg-light-green-surface p-md text-left text-body-md">
            {rows.map(([label, text]) => (
                <div key={label} className="flex justify-between gap-md">
                    <dt className="shrink-0 text-body-muted">{label}</dt>
                    <dd className="min-w-0 truncate font-semibold tabular-nums">{text}</dd>
                </div>
            ))}
        </dl>
    );
}
