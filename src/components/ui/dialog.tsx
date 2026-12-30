'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/shared/icon';

/** A native dialog: it traps focus, closes with Escape, and returns focus when it closes. */
export function Dialog({
    title,
    children,
    onClose,
}: {
    title: string;
    children: React.ReactNode;
    onClose: () => void;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    useEffect(() => {
        const dialog = ref.current;
        if (dialog && !dialog.open) dialog.showModal();
        return () => dialog?.close();
    }, []);
    return (
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            className="d-modal"
        >
            <div className="d-modal-box max-h-[90vh] overflow-y-auto rounded-card bg-white-surface p-lg text-primary-text">
                <div className="flex items-start justify-between gap-4">
                    <h2 id={titleId} className="font-title text-title-lg">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="-mr-2 -mt-2 grid size-10 shrink-0 place-items-center rounded-full text-secondary-text hover:bg-soft-mint hover:text-primary"
                    >
                        <Icon name="close" className="size-5" />
                    </button>
                </div>
                {children}
            </div>
        </dialog>
    );
}

export type Confirmation = {
    title: string;
    message: React.ReactNode;
    confirmLabel: string;
    danger?: boolean;
    /** Asks for text, such as a rejection reason. */
    input?: { label: string; placeholder?: string; minLength?: number };
    /** Return false to keep the dialog open, for example when the request failed. */
    onConfirm: (text: string) => Promise<boolean | void>;
};

export function ConfirmDialog({
    confirmation,
    onClose,
}: {
    confirmation: Confirmation;
    onClose: () => void;
}) {
    const { title, message, confirmLabel, danger, input, onConfirm } = confirmation;
    const [text, setText] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(event: React.FormEvent) {
        event.preventDefault();
        setBusy(true);
        const isDone = await onConfirm(text.trim());
        setBusy(false);
        if (isDone !== false) onClose();
    }
    return (
        <Dialog title={title} onClose={() => !busy && onClose()}>
            <form onSubmit={submit}>
                <div className="mt-3 text-body-md text-body-muted">{message}</div>
                {input && (
                    <label className="mt-4 block font-label text-label-lg">
                        {input.label}
                        <textarea
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                            required={Boolean(input.minLength)}
                            minLength={input.minLength}
                            maxLength={500}
                            rows={3}
                            placeholder={input.placeholder}
                            className="field mt-2 font-normal"
                        />
                    </label>
                )}
                <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <Button variant="secondary" onClick={onClose} disabled={busy}>
                        Cancel
                    </Button>
                    <Button type="submit" variant={danger ? 'danger' : 'primary'} busy={busy}>
                        {confirmLabel}
                    </Button>
                </div>
            </form>
        </Dialog>
    );
}
