'use client';

import { useState } from 'react';
import { ConfirmDialog, type Confirmation } from '@/components/ui/dialog';
import { useAction } from '@/hooks/use-action';
import { apiSend } from '@/services/api';

type AdminAction = Omit<Confirmation, 'onConfirm'> & {
    method: 'POST' | 'PATCH' | 'DELETE';
    path: string;
    body?: (text: string) => unknown;
    done: string;
    onDone?: () => void;
};

/** Asks first, sends the request, and refreshes the screen when it succeeds. */
export function useConfirm(reload: () => void) {
    const { run } = useAction();
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const confirm = ({ method, path, body, done, onDone, ...dialog }: AdminAction) =>
        setConfirmation({
            ...dialog,
            onConfirm: async (text) => {
                const isDone = await run(() => apiSend(method, path, body?.(text)), done);
                if (isDone) (onDone ?? reload)();
                return isDone;
            },
        });
    const dialog = confirmation && (
        <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
    );
    return { confirm, dialog };
}
