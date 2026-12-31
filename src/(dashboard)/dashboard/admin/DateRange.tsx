'use client';

export function DateRange({
    from = '',
    to = '',
    onChange,
}: {
    from?: string;
    to?: string;
    onChange: (range: { from?: string; to?: string }) => void;
}) {
    const input =
        'h-11 rounded-btn border border-border-subtle bg-white-surface px-4 text-label-lg font-normal text-primary-text';
    return (
        <div className="flex flex-wrap items-center gap-3 font-label text-label-lg text-body-muted">
            <label className="flex items-center gap-2">
                <span className="w-10 sm:w-auto">From</span>
                <input
                    type="date"
                    value={from}
                    max={to || undefined}
                    onChange={(event) => onChange({ from: event.target.value })}
                    className={input}
                />
            </label>
            <label className="flex items-center gap-2">
                <span className="w-10 sm:w-auto">To</span>
                <input
                    type="date"
                    value={to}
                    min={from || undefined}
                    onChange={(event) => onChange({ to: event.target.value })}
                    className={input}
                />
            </label>
        </div>
    );
}
