'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { errorMessage } from '@/lib/format';

/** Runs one request at a time and reports the outcome as a toast. Resolves to true on success. */
export function useAction() {
    const [busy, setBusy] = useState(false);
    async function run(action: () => Promise<unknown>, success?: string) {
        if (busy) return false;
        setBusy(true);
        try {
            await action();
            if (success) toast.success(success);
            return true;
        } catch (error) {
            toast.error(errorMessage(error));
            return false;
        } finally {
            setBusy(false);
        }
    }
    return { busy, run };
}
