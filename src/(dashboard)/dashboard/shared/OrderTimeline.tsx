import { Icon } from '@/components/shared/icon';
import { dateTime } from '@/lib/format';
import type { Order } from '@/lib/types';

export function OrderTimeline({ order }: { order: Order }) {
    const ending =
        order.status === 'cancelled'
            ? ['Cancelled', order.cancelledAt, order.cancelReason]
            : order.status === 'refunded'
              ? ['Refunded', order.refundedAt, 'The payment was returned to the buyer.']
              : null;
    const isPaid = ['paid', 'refunded'].includes(order.paymentStatus);
    const steps: Array<{ label: string; isDone: boolean; date?: string; note?: string }> = [
        { label: 'Order placed', isDone: true, date: order.createdAt },
        {
            label: 'Payment confirmed',
            isDone: isPaid,
            date: order.paidAt,
            note: order.paymentStatus === 'failed' ? 'The last payment attempt failed.' : undefined,
        },
        { label: 'Shipped', isDone: Boolean(order.shippedAt), date: order.shippedAt },
        { label: 'Delivered', isDone: Boolean(order.deliveredAt), date: order.deliveredAt },
    ].filter((step) => !ending || step.isDone);
    if (ending) steps.push({ label: ending[0]!, isDone: true, date: ending[1], note: ending[2] });
    return (
        <ol>
            {steps.map((step, index) => (
                <li key={step.label} className="relative flex gap-4 pb-6 last:pb-0">
                    {index < steps.length - 1 && (
                        <span
                            aria-hidden="true"
                            className={`absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 ${steps[index + 1].isDone ? 'bg-primary' : 'bg-border-subtle'}`}
                        />
                    )}
                    <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full text-label-md ${step.isDone ? 'bg-primary text-white' : 'border border-border-subtle bg-white-surface text-body-muted'}`}
                    >
                        {step.isDone ? <Icon name="check" className="size-4" /> : index + 1}
                    </span>
                    <div>
                        <p className="font-title text-title-md">{step.label}</p>
                        <p className="text-label-lg font-normal text-body-muted">
                            {step.isDone ? dateTime(step.date) : 'Not yet'}
                        </p>
                        {step.note && (
                            <p className="text-label-lg font-normal text-body-muted">{step.note}</p>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}
