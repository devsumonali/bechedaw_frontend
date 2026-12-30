'use client';

import type { FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';

export type Tab = { value: string; label: string; count?: number };

/** The white filter card from the design: pill tabs, a search box, and optional extra controls. */
export function FilterBar({
    label,
    tabs,
    active = '',
    onTab,
    search,
    onSearch,
    children,
}: {
    label: string;
    tabs?: Tab[];
    active?: string;
    onTab?: (value: string) => void;
    search?: string;
    onSearch?: (value: string) => void;
    children?: React.ReactNode;
}) {
    return (
        <div className="mb-lg flex flex-wrap items-center gap-3 rounded-card border border-border-subtle bg-white-surface p-md">
            {tabs && (
                <div
                    role="group"
                    aria-label={label}
                    className="flex max-w-full gap-1.5 overflow-x-auto"
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.value}
                            type="button"
                            aria-pressed={tab.value === active}
                            onClick={() => onTab?.(tab.value)}
                            className={`h-10 shrink-0 rounded-btn px-4 font-label text-label-lg transition-colors ${tab.value === active ? 'bg-primary text-white' : 'bg-light-green-surface text-primary-text hover:bg-soft-mint'}`}
                        >
                            {tab.label}
                            {tab.count !== undefined && ` (${tab.count})`}
                        </button>
                    ))}
                </div>
            )}
            {onSearch && (
                <form
                    role="search"
                    onSubmit={(event: FormEvent<HTMLFormElement>) => {
                        event.preventDefault();
                        onSearch(String(new FormData(event.currentTarget).get('q') ?? '').trim());
                    }}
                    className="flex h-11 min-w-0 flex-1 basis-64 items-center rounded-btn border border-border-subtle bg-main-background pl-4 pr-1 focus-within:border-primary sm:ml-auto sm:max-w-sm"
                >
                    <input
                        name="q"
                        type="search"
                        aria-label={search}
                        placeholder={search}
                        onChange={(event) => {
                            // Clearing the box shows everything again without another click.
                            if (!event.target.value) onSearch('');
                        }}
                        className="min-w-0 flex-1 bg-transparent text-body-md outline-none placeholder:text-body-muted"
                    />
                    <button
                        type="submit"
                        aria-label="Search"
                        className="grid size-9 shrink-0 place-items-center rounded-full text-primary hover:bg-soft-mint"
                    >
                        <Icon name="search" className="size-4" />
                    </button>
                </form>
            )}
            {children}
        </div>
    );
}

export function FilterSelect({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: string;
    options: Array<[string, string]>;
    onChange: (value: string) => void;
}) {
    return (
        <select
            aria-label={label}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="h-11 rounded-btn border border-border-subtle bg-white-surface px-4 font-label text-label-lg"
        >
            {options.map(([id, text]) => (
                <option key={id} value={id}>
                    {text}
                </option>
            ))}
        </select>
    );
}
