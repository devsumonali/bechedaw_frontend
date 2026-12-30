'use client';

import type { PageInfo } from '@/lib/types';

/** Shows the first and last page and a window around the current one. */
function visiblePages(page: number, pages: number) {
    const wanted = [1, page - 1, page, page + 1, pages].filter((n) => n >= 1 && n <= pages);
    const numbers = [...new Set(wanted)].sort((a, b) => a - b);
    return numbers.flatMap((number, index) =>
        index && number - numbers[index - 1] > 1 ? [0, number] : [number],
    );
}

export function Pagination({
    info,
    onChange,
}: {
    info?: PageInfo;
    onChange: (page: number) => void;
}) {
    if (!info || info.pages < 2) return null;
    const { page, pages } = info;
    const step =
        'h-10 rounded-btn border border-border-subtle bg-white-surface px-4 font-label text-label-md transition-colors hover:border-primary hover:bg-soft-mint disabled:pointer-events-none disabled:opacity-40';
    return (
        <nav
            aria-label="Pagination"
            className="mt-lg flex flex-wrap items-center justify-center gap-2"
        >
            <button type="button" className={step} disabled={page <= 1} onClick={() => onChange(page - 1)}>
                Previous
            </button>
            {visiblePages(page, pages).map((number, index) =>
                number ? (
                    <button
                        key={number}
                        type="button"
                        aria-label={`Page ${number}`}
                        aria-current={number === page ? 'page' : undefined}
                        onClick={() => onChange(number)}
                        className={`size-10 rounded-full border font-label text-label-md tabular-nums transition-colors ${number === page ? 'border-primary bg-primary font-semibold text-white' : 'border-border-subtle bg-white-surface hover:border-primary hover:bg-soft-mint'}`}
                    >
                        {number}
                    </button>
                ) : (
                    <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-secondary-text">
                        …
                    </span>
                ),
            )}
            <button type="button" className={step} disabled={page >= pages} onClick={() => onChange(page + 1)}>
                Next
            </button>
        </nav>
    );
}
