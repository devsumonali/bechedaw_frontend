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
                Your Name
                <input name="name" placeholder="Your full name" required minLength={2} autoComplete="name" className="field mt-1.5 font-normal" />
            </label>
            <label className={label}>
                Email Address
                <input name="email" placeholder="you@example.com" type="email" required autoComplete="email" className="field mt-1.5 font-normal" />
            </label>
            <label className={`${label} sm:col-span-2`}>
                Subject
                <input name="subject" placeholder="Order #9A4C1F27 delivery inquiry" required minLength={3} maxLength={160} className="field mt-1.5 font-normal" />
            </label>
            <label className={`${label} sm:col-span-2`}>
                Message
                <textarea name="message" placeholder="Tell us how we can help…" required minLength={10} maxLength={4000} rows={6} className="field mt-1.5 font-normal" />
            </label>
            <Button type="submit" size="lg" busy={busy} className="justify-self-start">
                Send Message
            </Button>
        </form>
    );
}
