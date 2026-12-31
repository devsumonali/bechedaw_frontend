'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import type { FormEvent } from 'react';
import { useApi } from '@/hooks/use-api';
import type { ListingCardData, Page } from '@/lib/types';

const PAGE_SIZE = 12;
const filterNames = [
    'q',
    'category',
    'condition',
    'minPrice',
    'maxPrice',
    'location',
    'seller',
] as const;

export const listingSorts: Array<[string, string]> = [
    ['newest', 'Newest listed'],
    ['featured', 'Featured first'],
    ['popular', 'Most viewed'],
    ['price-low', 'Price: low to high'],
    ['price-high', 'Price: high to low'],
];

/** Reads a submitted search or filter form. */
export const readForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    return Object.fromEntries(
        [...new FormData(event.currentTarget)].map(([name, text]) => [name, String(text).trim()]),
    );
};

/**
 * Listing search for one page. The address bar holds every filter, so a search can be shared,
 * refreshed, and undone with Back. `fixed` filters belong to the page and cannot be changed.
 */
export function useListingSearch(path: string, fixed: Record<string, string> = {}) {
    const router = useRouter();
    const params = useSearchParams();
    const value = (name: string) => fixed[name] ?? params.get(name) ?? '';
    const sort = value('sort') || 'newest';
    const page = Math.max(1, Number(value('page')) || 1);
    const query = new URLSearchParams({ sort, page: String(page), limit: String(PAGE_SIZE) });
    for (const name of filterNames) if (value(name)) query.set(name, value(name));
    const { data, error, loading, reload } = useApi<Page<ListingCardData>>(
        `/api/listings?${query}`,
    );
    const info = data?.pagination;
    return {
        value,
        sort,
        listings: data?.data,
        info,
        /** The position of the first and last listing on this page. */
        range: info && [
            (info.page - 1) * PAGE_SIZE + 1,
            Math.min(info.page * PAGE_SIZE, info.total),
        ],
        error,
        loading,
        reload,
        activeFilters: filterNames.filter((name) => !(name in fixed) && value(name)).length,
        update(changes: Record<string, string>) {
            const next = new URLSearchParams(params);
            next.delete('page');
            for (const [name, text] of Object.entries(changes))
                if (text) next.set(name, text);
                else next.delete(name);
            router.push(`${path}${next.size ? `?${next}` : ''}`, { scroll: 'page' in changes });
        },
        clear: () => router.push(path, { scroll: false }),
    };
}

export type ListingSearch = ReturnType<typeof useListingSearch>;
