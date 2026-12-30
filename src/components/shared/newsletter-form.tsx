'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { useAction } from '@/hooks/use-action';
import { apiSend } from '@/services/api';

export function NewsletterForm() {
    const { busy, run } = useAction();
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const email = new FormData(form).get('email');
        const isSaved = await run(
            () => apiSend('POST', '/api/newsletter', { email }),
            'You’re subscribed to Bechedaw updates.',
        );
        if (isSaved) form.reset();
    }
    return (
        <form
            onSubmit={submit}
            className="flex items-center rounded-btn border border-border-subtle bg-main-background p-1 focus-within:border-primary"
        >
            <input
                name="email"
                type="email"
                required
                autoComplete="email"
                aria-label="Email address for updates"
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-3 text-label-lg font-normal outline-none placeholder:text-body-muted"
            />
            <Button type="submit" size="sm" busy={busy}>
                Subscribe
            </Button>
        </form>
    );
}
