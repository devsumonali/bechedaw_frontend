'use client';

import { useState } from 'react';
import { Icon } from '@/components/shared/icon';

type PasswordFieldProps = {
    name: string;
    autoComplete: string;
    placeholder?: string;
    required?: boolean;
    minLength?: number;
    className?: string;
};

export function PasswordField({
    name,
    autoComplete,
    placeholder,
    required = true,
    minLength,
    className = 'mt-1 h-11 w-full rounded-input border border-border-subtle bg-main-background px-3 pr-11 font-body text-label-md outline-none focus:border-primary focus:ring-2 focus:ring-primary/10',
}: PasswordFieldProps) {
    const [visible, setVisible] = useState(false);
    return (
        <span className="relative mt-1 block">
            <input
                required={required}
                name={name}
                type={visible ? 'text' : 'password'}
                autoComplete={autoComplete}
                placeholder={placeholder}
                minLength={minLength}
                className={className}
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
