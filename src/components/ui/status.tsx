const tones = {
    success: 'bg-soft-mint text-primary-hover',
    waiting: 'bg-[#fbf1dd] text-[#7a5520]',
    danger: 'bg-soft-coral text-[#94403a]',
    neutral: 'bg-light-green-surface text-body-muted',
};
type Tone = keyof typeof tones;

const statuses: Record<string, [string, Tone]> = {
    approved: ['Approved', 'success'],
    active: ['Active', 'success'],
    pending: ['Pending', 'waiting'],
    rejected: ['Rejected', 'danger'],
    sold: ['Sold', 'neutral'],
    confirmed: ['Confirmed', 'success'],
    shipped: ['Shipped', 'waiting'],
    delivered: ['Delivered', 'success'],
    cancelled: ['Cancelled', 'neutral'],
    refunded: ['Refunded', 'neutral'],
    paid: ['Paid', 'success'],
    unpaid: ['Unpaid', 'waiting'],
    failed: ['Failed', 'danger'],
    banned: ['Banned', 'danger'],
    suspended: ['Suspended', 'danger'],
    held: ['Payment held', 'waiting'],
    ready_for_payout: ['Ready to release', 'waiting'],
    settled: ['Settled', 'success'],
    requested: ['Refund requested', 'waiting'],
    hidden: ['Hidden', 'neutral'],
};

export function StatusBadge({ status, label }: { status?: string | null; label?: string }) {
    if (!status) return <span className="text-secondary-text">—</span>;
    const [text, tone] = statuses[status] ?? [status.replaceAll('_', ' '), 'neutral'];
    return (
        <span
            className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 font-label text-label-sm font-semibold ${tones[tone]}`}
        >
            {label ?? text}
        </span>
    );
}
