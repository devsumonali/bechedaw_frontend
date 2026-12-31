import { Icon, type IconName } from '@/components/shared/icon';
import { dateTime } from '@/lib/format';
import type { Order } from '@/lib/types';

type Step = { label: string; icon: IconName; isDone: boolean; date?: string; note?: string };

/** The progress of an order as a row of steps. The latest finished step has a green outline. */
export function OrderTimeline({ order }: { order: Order }) {
    const isPaid = ['paid', 'refunded'].includes(order.paymentStatus);
    const steps: Step[] = [
        { label: 'Order Placed', icon: 'check-circle', isDone: true, date: order.createdAt },
        {
            label: 'Payment Verified',
            icon: 'check-circle',
            isDone: isPaid,
            date: order.paidAt,
            note: order.paymentStatus === 'failed' ? 'The last attempt failed' : 'Waiting for payment',
        },
        { label: 'Shipped', icon: 'truck', isDone: Boolean(order.shippedAt), date: order.shippedAt, note: 'Not yet' },
        {
            label: 'Delivered',
            icon: 'package',
            isDone: Boolean(order.deliveredAt),
            date: order.deliveredAt,
            note: 'Pending confirmation',
        },
    ];
    const isClosed = order.status === 'cancelled' || order.status === 'refunded';
    const shown = isClosed ? steps.filter((step) => step.isDone) : steps;
    if (order.status === 'cancelled')
        shown.push({ label: 'Cancelled', icon: 'close', isDone: true, date: order.cancelledAt });
    if (order.status === 'refunded')
        shown.push({ label: 'Refunded', icon: 'refresh', isDone: true, date: order.refundedAt });
    const latest = shown.findLastIndex((step) => step.isDone);
    return (
        <div className="@container">
            <ol className="grid gap-3 @md:grid-cols-2 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:grid-cols-none">
                {shown.map((step, index) => (
                    <li
                        key={step.label}
                        className={`rounded-media border p-md ${step.isDone ? 'bg-soft-mint' : 'bg-main-background'} ${index === latest ? 'border-primary' : 'border-border-subtle'}`}
                    >
                        <p
                            className={`flex items-center gap-2 font-label text-label-lg ${step.isDone ? 'text-primary-hover' : ''}`}
                        >
                            <Icon name={step.icon} className="size-4 shrink-0" />
                            {step.label}
                        </p>
                        <p className="mt-1 text-label-md font-normal text-body-muted">
                            {step.isDone ? dateTime(step.date) : step.note}
                        </p>
                    </li>
                ))}
            </ol>
            {order.status === 'cancelled' && order.cancelReason && (
                <p className="mt-3 text-label-lg font-normal text-body-muted">{order.cancelReason}</p>
            )}
        </div>
    );
}
