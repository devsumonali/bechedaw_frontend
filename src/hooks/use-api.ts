'use client';

import { useCallback, useEffect, useState } from 'react';
import { errorMessage } from '@/lib/format';
import { apiRequest } from '@/services/api';

/** Loads JSON from the API. The previous data stays on screen while a new page is loading. */
export function useApi<T>(path: string | null) {
    const [version, setVersion] = useState(0);
    const key = path ? `${version}:${path}` : '';
    const [result, setResult] = useState<{ key: string; data?: T; error?: string }>({ key: '' });
    useEffect(() => {
        if (!path) return;
        let active = true;
        apiRequest<T>(path)
            .then((data) => {
                if (active) setResult({ key, data });
            })
            .catch((error: unknown) => {
                if (active)
                    setResult((current) => ({
                        key,
                        data: current.data,
                        error: errorMessage(error),
                    }));
            });
        return () => {
            active = false;
        };
    }, [path, key]);
    const reload = useCallback(() => setVersion((value) => value + 1), []);
    const loading = Boolean(path) && result.key !== key;
    return { data: result.data, error: loading ? '' : (result.error ?? ''), loading, reload };
}
