import Link from 'next/link';
import type { ComponentProps } from 'react';

const variants = {
    primary:
        'bg-linear-to-r from-primary to-primary-hover text-white shadow-sm hover:from-primary-hover hover:to-primary',
    secondary:
        'border border-border-subtle bg-white-surface text-primary-text hover:border-primary hover:bg-soft-mint',
    coral: 'bg-warm-coral text-primary-text shadow-[0_10px_24px_rgba(255,135,102,0.25)] hover:bg-[#ff7852]',
    danger: 'bg-danger text-white hover:bg-danger-hover',
    'danger-outline':
        'border border-danger/40 bg-white-surface text-danger hover:border-danger hover:bg-soft-coral',
    soft: 'bg-light-green-surface text-primary-text hover:bg-soft-mint',
    'soft-danger': 'bg-soft-coral text-primary-text hover:bg-danger hover:text-white',
    ghost: 'text-primary hover:bg-soft-mint',
};
const sizes = {
    sm: 'h-9 px-4 text-label-md',
    md: 'h-11 px-6 text-label-lg',
    lg: 'h-14 px-xl text-label-lg',
    icon: 'size-9',
    'icon-md': 'size-11',
};
type Look = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export const buttonClass = ({ variant = 'primary', size = 'md' }: Look = {}, extra = '') =>
    `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-btn font-label font-semibold transition-colors duration-state-change disabled:cursor-not-allowed disabled:opacity-55 ${variants[variant]} ${sizes[size]} ${extra}`;

type ButtonProps = ComponentProps<'button'> & Look & { busy?: boolean };
export function Button({
    variant,
    size,
    busy = false,
    className,
    children,
    disabled,
    type = 'button',
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled || busy}
            aria-busy={busy || undefined}
            className={buttonClass({ variant, size }, className)}
            {...props}
        >
            {busy && <span aria-hidden="true" className="d-loading d-loading-spinner size-4" />}
            {children}
        </button>
    );
}

export function ButtonLink({
    variant,
    size,
    className,
    ...props
}: ComponentProps<typeof Link> & Look) {
    return <Link className={buttonClass({ variant, size }, className)} {...props} />;
}
