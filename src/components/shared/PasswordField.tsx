'use client';

import { useState } from 'react';
import { Icon } from '@/components/shared/icon';

type PasswordFieldProps = {
    name: string;
    autoComplete: string;
    placeholder?: string;
    required?: boolean;
    minLength?: number;
};

export function PasswordField({
    name,
    autoComplete,
    placeholder,
    required = true,
    minLength,
}: PasswordFieldProps) {
    const [visible, setVisible] = useState(false);
    return (
        <span className="relative mt-1.5 block">
            <input
                required={required}
                name={name}
                type={visible ? 'text' : 'password'}
                autoComplete={autoComplete}
                placeholder={placeholder}
                minLength={minLength}
                className="field pr-12! font-normal"
            />
            <button
                type="button"
                aria-label={visible ? 'Hide password' : 'Show password'}
                aria-pressed={visible}
                onClick={() => setVisible((current) => !current)}
                className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-secondary-text transition hover:bg-soft-mint hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
                <Icon name={visible ? 'eye-off' : 'eye'} className="size-4" />
            </button>
        </span>
    );
}
