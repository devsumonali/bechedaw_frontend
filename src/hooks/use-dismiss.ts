'use client';

import { useEffect, useRef } from 'react';

/** Closes a menu on Escape or on a click outside of it. */
export function useDismiss<T extends HTMLElement>(isOpen: boolean, close: () => void) {
    const ref = useRef<T>(null);
    useEffect(() => {
        if (!isOpen) return;
        const onPointer = (event: PointerEvent) => {
            if (!ref.current?.contains(event.target as Node)) close();
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close();
        };
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [isOpen, close]);
    return ref;
}
