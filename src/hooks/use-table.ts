'use client';

import { useState } from 'react';
import { useApi } from '@/hooks/use-api';
import type { Page } from '@/lib/types';

/** Server-side filters and paging for a table. Changing a filter returns to the first page. */
export function useTable<T>(endpoint: string, initial: Record<string, string> = {}) {
    const [filters, setFilters] = useState(initial);
    const [page, setPage] = useState(1);
    const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
    query.set('page', String(page));
    const { data, error, loading, reload } = useApi<Page<T>>(`${endpoint}?${query}`);
    return {
        rows: data?.data,
        info: data?.pagination,
        counts: data?.counts,
        error,
        loading,
        reload,
        filters,
        setPage,
        filter(changes: Record<string, string>) {
            setFilters((current) => ({ ...current, ...changes }));
            setPage(1);
        },
    };
}
