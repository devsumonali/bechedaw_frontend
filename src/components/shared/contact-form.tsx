'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { useAction } from '@/hooks/use-action';
import { apiSend } from '@/services/api';

const label = 'font-label text-label-lg';

export function ContactForm() {
    const { busy, run } = useAction();
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const isSent = await run(
            () => apiSend('POST', '/api/contact', Object.fromEntries(new FormData(form))),
            'Message sent. We will reply by email.',
        );
        if (isSent) form.reset();
    }
    return (
        <form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
            <label className={label}>
                Full name
                <input name="name" required minLength={2} autoComplete="name" className="field mt-1.5 font-normal" />
            </label>
            <label className={label}>
                Email address
                <input name="email" type="email" required autoComplete="email" className="field mt-1.5 font-normal" />
            </label>
            <label className={`${label} sm:col-span-2`}>
                Subject
                <input name="subject" required minLength={3} maxLength={160} className="field mt-1.5 font-normal" />
            </label>
            <label className={`${label} sm:col-span-2`}>
                Message
                <textarea name="message" required minLength={10} maxLength={4000} rows={6} className="field mt-1.5 font-normal" />
            </label>
            <Button type="submit" busy={busy} className="justify-self-start">
                Send Message
            </Button>
        </form>
    );
}
